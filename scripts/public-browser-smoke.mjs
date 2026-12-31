import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = (process.env.ACADEMY_BASE_URL || "https://crimivex-academy.onrender.com").replace(/\/$/, "");
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const pageErrors = [];
const consoleErrors = [];
const httpErrors = [];
const failedRequests = [];
page.on("pageerror", error => pageErrors.push(error.message));
page.on("response", response => { if (response.status() >= 400) httpErrors.push({ status: response.status(), url: response.url() }); });
page.on("requestfailed", request => failedRequests.push({ url: request.url(), error: request.failure()?.errorText || "request failed" }));
page.on("console", message => {
  if (message.type() === "error") consoleErrors.push(message.text());
});

try {
  const homeResponse = await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
  assert.equal(homeResponse?.status(), 200, "Public homepage should return HTTP 200");
  await page.locator("body").waitFor();
  assert.match(await page.locator("body").innerText(), /CRIMIVEX Academy/i, "Academy brand should render");

  const health = await page.request.get(base + "/api/health");
  assert.equal(health.status(), 200, "Basic health endpoint should return HTTP 200");
  const healthBody = await health.json();
  assert.equal(healthBody.status, "ok");

  const deepHealth = await page.request.get(base + "/api/health?deep=1");
  assert.equal(deepHealth.status(), 200, "Deep health should confirm the database connection");
  const deepBody = await deepHealth.json();
  assert.equal(deepBody.database, "connected");

  const protectedChecks = [
    ["/api/academy/admin/support", 401],
    ["/api/academy/admin/email-outbox", 401],
    ["/api/academy/admin/governance", 403],
    ["/api/academy/admin/enrollments", 401],
    ["/api/academy/enrollments", 401],
    ["/api/academy/progress", 401],
  ];
  for (const [path, expectedStatus] of protectedChecks) {
    const response = await page.request.get(base + path);
    assert.equal(response.status(), expectedStatus, path + " should reject unauthenticated access");
  }
  const unauthenticatedAi = await page.request.post(base + "/api/ai/tutor", { data: { question: "read-only smoke check" } });
  assert.equal(unauthenticatedAi.status(), 401, "Student AI tutoring should require an authenticated account");
  const invalidSupport = await page.request.post(base + "/api/academy/support", {
    data: { name: "", email: "invalid", subject: "General Inquiry", message: "invalid test payload" },
  });
  assert.equal(invalidSupport.status(), 400, "Invalid support payload should be rejected before any ticket is stored");

  await page.getByRole("button", { name: "Training Programs", exact: true }).click();
  const courseText = await page.locator("body").innerText();
  const courseIds = ["CRIM-101", "CSI-101", "CYBER-301", "CYBER-302", "FOR-401", "CRIM-202", "CRIM-203", "CSI-202", "FOR-402", "FOR-403", "PSY-301", "OSINT-401", "FIN-401"];
  for (const id of courseIds) assert.ok(courseText.includes(id), "Course catalogue should display " + id);

  const labApi = await page.request.get(base + "/api/academy/labs");
  assert.equal(labApi.status(), 200, "Virtual laboratory catalogue should load");
  const labBody = await labApi.json();
  assert.equal(labBody.labs?.length, 12, "Exactly 12 virtual laboratories should be published");
  assert.ok(labBody.labs.every(item => item.lab_status === "published"), "All 12 catalogue labs should be published");
  await page.getByRole("button", { name: /Forensic Lab/ }).click();
  await page.getByText(/CRIMIBASE CATALOGUE CONNECTED.*12 PUBLISHED SIMULATIONS/).waitFor({ timeout: 15000 });
  await page.getByRole("button", { name: /Crime Scene Documentation/ }).click();
  await page.getByRole("button", { name: "Measurements", exact: true }).click();
  assert.ok(await page.getByTestId("scene-triangulation-tool").isVisible(), "Scene documentation should expose the distance-based trilateration tool");
  await page.getByLabel("Baseline A to B metres").fill("10");
  await page.getByLabel("Distance A to P metres").fill("6");
  await page.getByLabel("Distance B to P metres").fill("8");
  await page.getByText(/x = 3\.60 m · y = ±4\.80 m/).waitFor({ timeout: 5000 });

  await page.getByRole("button", { name: /Evidence Management/ }).click();
  await page.getByRole("button", { name: "Measurements", exact: true }).click();
  assert.ok(await page.getByTestId("evidence-seal-checklist").isVisible(), "Evidence management should expose the packaging and tamper-seal checklist");
  await page.getByLabel("Tamper-evident seal number").fill("SIM-SEAL-001");
  await page.getByLabel("Handler name / training role").fill("Synthetic Handler");
  await page.getByLabel("Date and local time").fill("2026-12-31T12:00");
  await page.getByTestId("evidence-seal-checklist").locator("select").nth(1).selectOption("damaged");
  await page.getByText(/Discrepancy selected: damaged/).waitFor({ timeout: 5000 });
  await page.getByRole("button", { name: "Add seal inspection to Practical 3 report" }).click();
  const practicalReport = page.getByPlaceholder("Write your laboratory response or report here…");
  assert.ok((await practicalReport.inputValue()).includes("EVIDENCE PACKAGING AND TAMPER-SEAL INSPECTION"), "Seal checklist should hand off a synthetic report without submitting it");

  await page.getByRole("button", { name: "Contact & Support", exact: true }).click();
  assert.ok(await page.getByPlaceholder("E.G. FARAH ABDI").isVisible(), "Contact form should be visible");
  assert.ok(await page.getByPlaceholder("E.G. CADET@EXAMPLE.COM").isVisible(), "Contact email field should be visible");
  assert.ok(await page.getByPlaceholder("PLEASE DESCRIBE YOUR INQUIRY IN DETAIL...").isVisible(), "Contact message field should be visible");

  await page.getByRole("button", { name: "Verify Certificate", exact: true }).click();
  const certificateInput = page.getByLabel("Certificate ID");
  assert.ok(await certificateInput.isVisible(), "Certificate verification input should be visible");
  await certificateInput.fill("CRV-2026-NO-SUCH-RECORD");
  await page.locator("main").getByRole("button", { name: "Verify certificate", exact: true }).click();
  await page.getByText("No matching certificate record").waitFor({ timeout: 15000 });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(300);
  const diagnostics = await page.evaluate(() => {
    const viewport = document.documentElement.clientWidth;
    const offenders = Array.from(document.querySelectorAll("body *")).map(element => {
      const rect = element.getBoundingClientRect();
      return {
        tag: element.tagName,
        className: typeof element.className === "string" ? element.className.slice(0, 180) : "",
        text: (element.textContent || "").trim().slice(0, 80),
        left: Math.round(rect.left),
        right: Math.round(rect.right),
        width: Math.round(rect.width),
        scrollWidth: element.scrollWidth,
        clientWidth: element.clientWidth,
      };
    }).filter(item => item.right > viewport + 1 || item.left < -1)
      .sort((a, b) => b.right - a.right)
      .slice(0, 12);
    return { viewport, content: document.documentElement.scrollWidth, offenders };
  });
  const dimensions = { viewport: diagnostics.viewport, content: diagnostics.content };
  if (dimensions.content > dimensions.viewport + 1) {
    console.log("MOBILE_OVERFLOW_DIAGNOSTICS", JSON.stringify(diagnostics, null, 2));
  }
  assert.ok(dimensions.content <= dimensions.viewport + 1, "Mobile layout should not overflow horizontally: " + JSON.stringify(dimensions));

  console.log("BROWSER_DIAGNOSTICS", JSON.stringify({ pageErrors, consoleErrors, httpErrors, failedRequests }, null, 2));
  assert.deepEqual(pageErrors, [], "Browser should not produce uncaught page errors");
  assert.deepEqual(consoleErrors, [], "Browser console should not contain errors");
  console.log(JSON.stringify({
    result: "passed",
    testedUrl: base,
    health: healthBody,
    deepHealth: deepBody,
    unauthenticatedSecurityChecks: "passed",
    invalidSupportPayload: "rejected without creating a ticket",
    virtualLabs: "12 published; scene trilateration and evidence seal checklist visible",
    coursesVerified: courseIds.length,
    contactForm: "visible; not submitted",
    certificateVerification: "read-only unknown reference returned no matching record",
    mobileViewport: dimensions,
    pageErrors,
    consoleErrors,
    httpErrors,
    failedRequests,
  }, null, 2));
} finally {
  await browser.close();
}
