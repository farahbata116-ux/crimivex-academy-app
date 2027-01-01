import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const homepage = await readFile(new URL('../src/components/PublicHomepageView.tsx', import.meta.url), 'utf8');
const security = await readFile(new URL('../src/components/SecurityPrivacyView.tsx', import.meta.url), 'utf8');
const labs = await readFile(new URL('../src/components/ForensicLabView.tsx', import.meta.url), 'utf8');
const registration = await readFile(new URL('../src/components/RegistrationModal.tsx', import.meta.url), 'utf8');
const coursesView = await readFile(new URL('../src/components/CoursesView.tsx', import.meta.url), 'utf8');
const aiView = await readFile(new URL('../src/components/CrimivexAIView.tsx', import.meta.url), 'utf8');
const aiHelper = await readFile(new URL('../api/_lib/ai.ts', import.meta.url), 'utf8');
const aiMigration = await readFile(new URL('../db/migrations/20261221_ai_rate_limits.sql', import.meta.url), 'utf8');
const aiInterrogate = await readFile(new URL('../api/ai/interrogate-suspect.ts', import.meta.url), 'utf8');
const aiTutor = await readFile(new URL('../api/ai/tutor.ts', import.meta.url), 'utf8');
const aiGenerate = await readFile(new URL('../api/ai/generate-case.ts', import.meta.url), 'utf8');
const aiAnalyze = await readFile(new URL('../api/ai/analyze-case.ts', import.meta.url), 'utf8');
const server = await readFile(new URL('../server.ts', import.meta.url), 'utf8');
const coldCases = await readFile(new URL('../src/components/ColdCasesView.tsx', import.meta.url), 'utf8');
const header = await readFile(new URL('../src/components/Header.tsx', import.meta.url), 'utf8');
const adminDashboard = await readFile(new URL('../src/components/AdminDashboardView.tsx', import.meta.url), 'utf8');
const accountView = await readFile(new URL('../src/components/AccountAccessView.tsx', import.meta.url), 'utf8');
const rolePanel = await readFile(new URL('../src/components/RoleManagementPanel.tsx', import.meta.url), 'utf8');
const authHelper = await readFile(new URL('../api/_lib/auth.ts', import.meta.url), 'utf8');
const academyMe = await readFile(new URL('../api/academy/me.ts', import.meta.url), 'utf8');
const roleApi = await readFile(new URL('../api/academy/admin/roles.ts', import.meta.url), 'utf8');
const lmsMigration = await readFile(new URL('../db/migrations/20261217_academy_lms_foundation.sql', import.meta.url), 'utf8');
const academyTypes = await readFile(new URL('../src/types.ts', import.meta.url), 'utf8');
const academyApp = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8');
const forensicLabs = await readFile(new URL('../src/components/ForensicLabView.tsx', import.meta.url), 'utf8');
const supplementaryLabs = await readFile(new URL('../src/components/SupplementaryForensicLabs.tsx', import.meta.url), 'utf8');
const virtualLabMigration = await readFile(new URL('../db/migrations/20261221_virtual_lab_catalog.sql', import.meta.url), 'utf8');
const labApi = await readFile(new URL('../api/academy/labs.ts', import.meta.url), 'utf8');
const expressServer = await readFile(new URL('../server.ts', import.meta.url), 'utf8');
const renderBlueprint = await readFile(new URL('../render.yaml', import.meta.url), 'utf8');
const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8');

test('homepage does not claim an active public certificate verification ledger', () => {
  assert.doesNotMatch(homepage, /Public QR verification ledger preventing transcript fraud/i);
  assert.doesNotMatch(homepage, /cryptographic hashes for instant employer verification/i);
  assert.match(homepage, /Public certificate verification is not yet connected/i);
});

test('security preview does not claim unsupported active controls', () => {
  assert.doesNotMatch(security, /BACKUP ENGINE: ACTIVE/i);
  assert.doesNotMatch(security, /hashed SHA-256 storage/i);
  assert.doesNotMatch(security, /10,000\+/);
  assert.match(security, /No password-reset email was sent/i);
  assert.match(security, /not saved or transmitted/i);
});


test('homepage labels certificate verification, support, labs and newsletter honestly', () => {
  assert.match(homepage, /Public Verification Not Connected/);
  assert.match(homepage, /Support Requests Reviewed/);
  assert.doesNotMatch(homepage, /Secure Verification System|100% Support Program|Official Digital Credential of Completion|Free with Support/);
  assert.match(homepage, /not validated forensic examinations/);
  assert.match(homepage, /no subscription was saved and no email was sent/);
});

test('security page does not claim unverified backups, encryption, recovery or uptime', () => {
  assert.match(security, /Not configured or verified/);
  assert.match(security, /Not independently verified/);
  assert.match(security, /Not established/);
  assert.match(security, /No production latency benchmark has been completed/);
  assert.match(security, /No uptime SLA or availability percentage is currently published/);
  assert.doesNotMatch(security, /Every 24 Hours|AES-256 Storage Hash|99\.98%|< 15 Minute RTO|48 ms/);
});


test('forensic labs clearly identify synthetic training outputs and avoid false identification claims', () => {
  assert.match(labs, /All outputs are educational exercises, not forensic findings or legal evidence/);
  assert.match(labs, /not an identification or probability statement/);
  assert.match(labs, /No STR interpretation, source attribution or match probability is calculated/);
  assert.match(labs, /not a firearm identification or source-attribution conclusion/);
  assert.match(labs, /does not establish file integrity, benign status or file safety/);
  assert.doesNotMatch(labs, /99\.98%|1 in 4\.2 Billion|STRIATION MATCH CONFIRMED|POSITIVE MATCH:/i);
});


test('application form does not pretend to create a learner account or collect national IDs', () => {
  assert.match(registration, /APPLICATION INTEREST FORM/);
  assert.match(registration, /does not create a student account/);
  assert.match(registration, /no student ID or badge has been issued/);
  assert.doesNotMatch(registration, /NATIONAL ID \/ STUDENT NO\.|isRegistered:\s*true|badgeNumber:/);
  assert.doesNotMatch(app, /handleRegister|Registration successful! Welcome to CRIMIVEX Academy/);
});


test('courses without published modules are not presented as open for enrolment', () => {
  assert.match(homepage, /published \/ .*planned/);
  assert.match(homepage, /Content in development — enrolment not open/);
  assert.match(homepage, /course\.modules\.length > 0/);
  assert.match(coursesView, /COURSE CONTENT IS IN DEVELOPMENT/);
  assert.match(coursesView, /CONTENT IN DEVELOPMENT — ENROLMENT NOT OPEN/);
});


test('AI learning interface does not claim lie detection or impersonate the founder', () => {
  assert.match(aiView, /TRAINING SAFEGUARDS/);
  assert.match(aiView, /VERITAS AI — CRIMIVEX LEARNING ASSISTANT/);
  assert.match(aiView, /not expert findings, forensic reports, legal advice, or lie detection/);
  assert.doesNotMatch(aiView, /deceptionScore|Deception Prob|Micro-expression|OFFICIAL FORENSIC EVALUATION REPORT|INSTRUCTOR FARAH ABDI HASSAN'S LECTURE/);
});


test('Academy primary screens use the official blue, gold and yellow palette', () => {
  for (const view of [homepage, coursesView, labs, coldCases, aiView, header]) {
    assert.doesNotMatch(view, /red-(?:500|600)/);
  }
  assert.match(coldCases, /#FFD700/);
  assert.match(homepage, /#009EDB/);
  assert.match(aiView, /#009EDB/);
  assert.match(aiView, /#D4AF37/);
});


test('AI learning routes are deployed, rate-limited and use the current safe model', () => {
  assert.match(aiHelper, /GEMINI_API_KEY/);
  assert.match(aiHelper, /MAX_REQUESTS/);
  assert.match(aiHelper, /DATABASE_URL/);
  assert.match(aiHelper, /SESSION_SECRET/);
  assert.match(aiHelper, /createHmac/);
  assert.match(aiMigration, /CREATE TABLE IF NOT EXISTS public\.ai_rate_limits/);
  assert.match(aiHelper, /429/);
  assert.match(aiHelper, /gemini-3\.8-flash/);
  assert.match(aiInterrogate, /Fictional role-play only/);
  assert.doesNotMatch(aiInterrogate, /deceptionScore|microExpression|stressLevel/);
  assert.match(aiGenerate, /wholly fictional, non-operational/);
  assert.match(aiAnalyze, /Analyze ONLY this fictional educational scenario/);
  assert.match(aiTutor, /not Farah Abdi Hassan/);
  assert.ok(server.includes('app.post("/api/ai/tutor"'));
  assert.ok(server.includes('app.post("/api/ai-chat"'));
  assert.match(header, /VERITAS AI/);
  assert.ok(header.includes('Gemini 3.8'));
  assert.ok(!header.includes('Gemini 3.6'));
});


test('public application labels and admin dashboard do not fabricate enrolment, revenue, analytics or security claims', () => {
  assert.match(homepage, /SUBMIT APPLICATION/);
  assert.match(homepage, /ENROLLMENT INFORMATION/);
  assert.match(homepage, /REQUEST SUPPORT/);
  assert.doesNotMatch(homepage, /ENROLL NOW|APPLY AID/);
  assert.doesNotMatch(homepage, /CREATE ACCOUNT \/ ENROLL|CERTIFICATE VERIFICATION/);
  assert.match(header, /Limited Support/);
  assert.doesNotMatch(header, /100% Free Support/);
  assert.match(adminDashboard, /No live enrolment, lesson-progress, assessment, completion, retention or certificate data/);
  assert.match(adminDashboard, /Download only the records currently held in this browser session/);
  assert.match(adminDashboard, /Not independently verified/);
  assert.match(adminDashboard, /no admission, sponsorship award, or fee waiver can be approved from this screen/i);
  assert.doesNotMatch(adminDashboard, /APPROVE ADMISSION|100% AID WAIVER|EXPORT BACKUP SNAPSHOT|ACTIVE ANNOUNCEMENTS/);
  assert.doesNotMatch(adminDashboard, /1,420 Cadets|1420|980 Cadets|650 Cadets|92\.4% Active|78% Rate|65% Rate|52% Rate|4260000|2050000|AES-256 \/ SHA-256|encrypted snapshot|EXPORT FINANCIAL AUDIT REPORT/);
});


test('Academy accounts use verified authentication and five server-assigned roles', () => {
  assert.match(academyTypes, /'student' \| 'instructor' \| 'examiner' \| 'lab_technician' \| 'administrator'/);
  assert.match(authHelper, /jwtVerify/);
  assert.match(academyMe, /emailVerified/);
  assert.match(academyMe, /CRIMIVEX_ADMIN_EMAIL/);
  assert.match(academyMe, /Verified founder email bootstrap/);
  assert.match(roleApi, /ALLOWED_ROLES/);
  assert.match(roleApi, /last active administrator/i);
  assert.match(accountView, /Staff roles are assigned by an authorised administrator/);
  assert.match(rolePanel, /lab_technician/);
  assert.match(lmsMigration, /CREATE TABLE IF NOT EXISTS public.academy_profiles/);
  assert.match(lmsMigration, /CREATE TABLE IF NOT EXISTS public.course_catalog/);
  assert.match(lmsMigration, /INSERT INTO public.course_catalog/);
  assert.match(academyApp, /RoleManagementPanel/);
  assert.match(academyApp, /account-access/);
  assert.match(academyApp, /window.location.pathname === '\/register'/);
  assert.doesNotMatch(header, /Quick Role Switcher|setUserRole|CADET #|XP/);
});


test('Render fallback keeps both AI and administrator signing secrets external', () => {
  assert.match(renderBlueprint, /plan: free/);
  assert.match(renderBlueprint, /npm run build/);
  assert.match(renderBlueprint, /npm start/);
  assert.match(renderBlueprint, /healthCheckPath: \/api\/health/);
  assert.match(renderBlueprint, /key: DATABASE_URL\n\s+sync: false/);
  assert.match(renderBlueprint, /key: SESSION_SECRET\n\s+sync: false/);
  assert.match(renderBlueprint, /key: CRIMIVEX_SESSION_SECRET\n\s+sync: false/);
  assert.match(renderBlueprint, /key: GEMINI_API_KEY\n\s+sync: false/);
  assert.match(renderBlueprint, /key: NEON_AUTH_JWKS_URL\n\s+sync: false/);
  assert.match(renderBlueprint, /key: VITE_NEON_AUTH_URL\n\s+sync: false/);
  assert.match(renderBlueprint, /key: CRIMIVEX_ADMIN_PASSWORD_HASH\n\s+sync: false/);
  assert.doesNotMatch(renderBlueprint, /postgresql:\/\/|AIza[A-Za-z0-9_-]{20,}/);
});


test('CRIMIVEX provides twelve synthetic forensic learning simulations', () => {
  const ids = ['fingerprint','dna','ballistics','hexdump','bloodstain','document','trace','toxicology','photography','mobile','osint','hash'];
  for (const id of ids) {
    assert.match(forensicLabs, new RegExp(`id: '${id}'`));
    assert.match(virtualLabMigration, new RegExp(`\\('${id}'`));
  }
  assert.match(forensicLabs, /SupplementaryForensicLabPanel/);
  assert.match(forensicLabs, /CRIMIBASE CATALOGUE CONNECTED/);
  assert.match(supplementaryLabs, /crypto\.subtle\.digest\([\"']SHA-256[\"']/);
  assert.match(supplementaryLabs, /Do not enter real case evidence/);
  assert.match(virtualLabMigration, /CREATE TABLE IF NOT EXISTS public\.virtual_lab_catalog/);
  assert.match(labApi, /lab_status = 'published'/);
  assert.match(expressServer, /api\/academy\/labs/);
  assert.doesNotMatch(forensicLabs, /STEGANOGRAPHY DETECTED|high-velocity perpendicular impact/);
});


test('the preserved 13-course curriculum is present and unfinished courses remain closed', async () => {
  const academyData = await readFile(new URL('../src/data/academyData.ts', import.meta.url), 'utf8');
  const courseModules = await readFile(new URL('../src/data/courseModules.ts', import.meta.url), 'utf8');
  const start = academyData.indexOf('export const ACADEMY_COURSES: Course[] = [');
  const end = academyData.indexOf('\n];', start);
  const courseArray = academyData.slice(start, end);
  const courseIds = [...courseArray.matchAll(/^ {4}id: '([^']+)'/gm)].map((match) => match[1]);
  const expected = ['CRIM-101','CSI-101','CYBER-301','CYBER-302','FOR-401','CRIM-202','CRIM-203','CSI-202','FOR-402','FOR-403','ETH-101','OSINT-401','FIN-401'];
  assert.deepEqual(courseIds, expected);
  for (const id of expected.slice(6)) {
    const marker = "id: '" + id + "'";
    const position = courseArray.indexOf(marker);
    assert.notEqual(position, -1, 'Missing course object: ' + id);
    const next = courseArray.indexOf('\n  {', position + marker.length);
    const course = courseArray.slice(position, next < 0 ? undefined : next);
    if (id === 'ETH-101') assert.match(course, /modules:\s*\[\s*\]/);
    else assert.match(course, /modules:\s*COURSE_MODULES\[/);
  }
  const ethics = courseArray.slice(courseArray.indexOf("id: 'ETH-101'"));
  assert.match(ethics, /Foundations of Forensic Ethics/);
  assert.match(ethics, /modules:\s*\[\s*\]/);
  assert.match(courseModules, /'ETH-101': build\('ETH-101'/);
  assert.match(ethics, /8 Modules/);
});

test('practical submission role identifiers match the twelve teaching-lab IDs', async () => {
  const framework = await readFile(new URL('../src/components/ForensicLabLearningFramework.tsx', import.meta.url), 'utf8');
  const api = await readFile(new URL('../api/academy/lab-submissions.ts', import.meta.url), 'utf8');
  const frameworkIds = [...framework.matchAll(/\bid:'([^']+)'/g)].map((match) => match[1]).sort();
  const start = api.indexOf('const ALLOWED_LABS = new Set([');
  const end = api.indexOf(']);', start);
  const allowedBlock = api.slice(start, end);
  const allowedIds = [...allowedBlock.matchAll(/"([^"]+)"/g)].map((match) => match[1]).sort();
  assert.equal(frameworkIds.length, 12);
  assert.deepEqual(allowedIds, frameworkIds);
});


test('public support messages are saved to a persistent ticket queue and admin access is protected', async () => {
  const supportApi = await readFile(new URL('../api/academy/support.ts', import.meta.url), 'utf8');
  const adminSupportApi = await readFile(new URL('../api/academy/admin/support.ts', import.meta.url), 'utf8');
  const contactView = await readFile(new URL('../src/components/ContactView.tsx', import.meta.url), 'utf8');
  const expressServer = await readFile(new URL('../server.ts', import.meta.url), 'utf8');
  assert.match(supportApi, /INSERT INTO public\.academy_support_tickets/);
  assert.match(supportApi, /ticketReference/);
  assert.match(adminSupportApi, /role = 'administrator'/);
  assert.match(adminSupportApi, /UPDATE public\.academy_support_tickets/);
  assert.match(expressServer, /app\.post\("\/api\/academy\/support"/);
  assert.match(expressServer, /app\.get\("\/api\/academy\/admin\/support"/);
  assert.match(contactView, /SUPPORT REQUEST SAVED/);
  assert.doesNotMatch(contactView, /within 24 hours|MESSAGE RECEIVED BY ACADEMY SECRETARIAT/i);
});

test('public certificate verification reads only minimal status from the issuer registry', async () => {
  const verifyApi = await readFile(new URL('../api/academy/certificates/verify.ts', import.meta.url), 'utf8');
  const verifyView = await readFile(new URL('../src/components/VerifyCertificateView.tsx', import.meta.url), 'utf8');
  const expressServer = await readFile(new URL('../server.ts', import.meta.url), 'utf8');
  assert.match(verifyApi, /FROM public\.certificate_registry/);
  assert.match(verifyApi, /certificate_status, issued_at, revoked_at/);
  assert.doesNotMatch(verifyApi, /student_name|contact_email|verification_hash/);
  assert.match(expressServer, /app\.get\("\/api\/academy\/certificates\/verify"/);
  assert.match(verifyView, /Valid Academy record found/);
  assert.match(verifyView, /No matching certificate record/);
});


test('Founder governance gates are seeded locked and only the configured Founder can change them', async () => {
  const migration = await readFile(new URL('../db/migrations/20261231_founder_governance_gates.sql', import.meta.url), 'utf8');
  const api = await readFile(new URL('../api/academy/admin/governance.ts', import.meta.url), 'utf8');
  const server = await readFile(new URL('../server.ts', import.meta.url), 'utf8');
  const panel = await readFile(new URL('../src/components/FounderGovernancePanel.tsx', import.meta.url), 'utf8');
  assert.match(migration, /CREATE TABLE IF NOT EXISTS public\.academy_governance_gates/);
  assert.match(migration, /academy_governance_audit/);
  assert.equal((migration.match(/, false\)/g) || []).length, 8);
  assert.match(api, /actor\.email\.toLowerCase\(\) !== founderEmail/);
  assert.match(api, /approvalNote\.length < 10/);
  assert.match(api, /INSERT INTO public\.academy_governance_audit/);
  assert.match(server, /app\.patch\("\/api\/academy\/admin\/governance"/);
  assert.match(panel, /All gates start locked/);
  assert.match(panel, /Approve & enable/);
});


test('Wave 1 gates block staff role assignment and student AI tutoring until Founder approval', async () => {
  const rolesApi = await readFile(new URL('../api/academy/admin/roles.ts', import.meta.url), 'utf8');
  const tutorApi = await readFile(new URL('../api/ai/tutor.ts', import.meta.url), 'utf8');
  assert.match(rolesApi, /Only the configured Founder can assign administrator access/);
  assert.match(rolesApi, /wave1_human_recruitment/);
  assert.match(rolesApi, /non_admin_staff_invitations/);
  assert.match(rolesApi, /status\(423\)/);
  assert.match(tutorApi, /student_ai_tutoring/);
  assert.match(tutorApi, /Student AI tutoring remains locked/);
  assert.match(tutorApi, /getAcademyAuthUser/);
});


test('support notifications enter a redacted retry queue without storing raw recipient addresses', async () => {
  const migration = await readFile(new URL('../db/migrations/20261231_redacted_email_retry_queue.sql', import.meta.url), 'utf8');
  const supportApi = await readFile(new URL('../api/academy/support.ts', import.meta.url), 'utf8');
  const retryApi = await readFile(new URL('../api/academy/admin/email-outbox.ts', import.meta.url), 'utf8');
  const server = await readFile(new URL('../server.ts', import.meta.url), 'utf8');
  const panel = await readFile(new URL('../src/components/EmailRetryQueuePanel.tsx', import.meta.url), 'utf8');
  assert.match(migration, /recipient_redacted/);
  assert.doesNotMatch(migration, /recipient_email|contact_email/);
  assert.match(supportApi, /INSERT INTO public\.academy_email_outbox/);
  assert.match(supportApi, /recipientRedacted/);
  assert.match(retryApi, /RESEND_API_KEY/);
  assert.match(retryApi, /CRIMIVEX_EMAIL_FROM/);
  assert.match(retryApi, /last_error_redacted/);
  assert.match(retryApi, /attempt_count < 5/);
  assert.match(server, /app\.post\("\/api\/academy\/admin\/email-outbox"/);
  assert.match(panel, /Retry pending emails/);
});


test('mobile header hides secondary controls that previously widened the page', async () => {
  const header = await readFile(new URL('../src/components/Header.tsx', import.meta.url), 'utf8');
  assert.match(header, /hidden sm:flex px-3/);
  assert.match(header, /hidden sm:block relative p-2\.5 bg-white/);
  assert.match(header, /hidden sm:block relative p-2\.5 bg-zinc-900/);
  assert.match(header, /w-full min-w-0 max-w-7xl mx-auto flex items-center space-x-2 overflow-x-auto/);
});


test('student enrollment is persisted as pending and never grants unpaid access', async () => {
  const enrollmentApi = await readFile(new URL('../api/academy/enrollments.ts', import.meta.url), 'utf8');
  const modal = await readFile(new URL('../src/components/EnrollmentCheckoutModal.tsx', import.meta.url), 'utf8');
  const courseView = await readFile(new URL('../src/components/CoursesView.tsx', import.meta.url), 'utf8');
  assert.ok(enrollmentApi.includes("INSERT INTO public.student_enrollments"));
  assert.ok(enrollmentApi.includes('course_status !== "published"'));
  assert.ok(enrollmentApi.includes("paymentProcessingEnabled: false"));
  assert.ok(enrollmentApi.includes('enrollment_status === "active"'));
  assert.ok(modal.includes("No money is collected"));
  assert.ok(modal.includes("onConfirmEnrollment(course.id, false, false)"));
  assert.ok(courseView.includes("ENROLMENT REQUEST PENDING"));
});

test('lesson progress is persisted only for valid lessons in an active student enrollment', async () => {
  const progressApi = await readFile(new URL('../api/academy/progress.ts', import.meta.url), 'utf8');
  const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8');
  assert.ok(progressApi.includes("ACADEMY_COURSES.find"));
  assert.ok(progressApi.includes("enrollment_status = 'active'"));
  assert.ok(progressApi.includes("INSERT INTO public.lesson_progress"));
  assert.ok(progressApi.includes("ON CONFLICT (enrollment_id, lesson_id)"));
  assert.ok(app.includes("fetch('/api/academy/progress'"));
  assert.ok(!app.includes("PROGRESS SERVICE NOT CONNECTED"));
});

test('administrator enrollment activation requires manual verification and creates an audit record', async () => {
  const adminApi = await readFile(new URL('../api/academy/admin/enrollments.ts', import.meta.url), 'utf8');
  const migration = await readFile(new URL('../db/migrations/20261231_enrollment_audit.sql', import.meta.url), 'utf8');
  const panel = await readFile(new URL('../src/components/EnrollmentRequestsPanel.tsx', import.meta.url), 'utf8');
  assert.ok(adminApi.includes("offline_payment_verified"));
  assert.ok(adminApi.includes("financial_aid_awarded"));
  assert.ok(adminApi.includes("academy_enrollment_audit"));
  assert.ok(adminApi.includes("approvalNote.length < 10"));
  assert.ok(migration.includes("CREATE TABLE IF NOT EXISTS public.academy_enrollment_audit"));
  assert.ok(panel.includes("No payment is collected here"));
});


test('unknown public certificate references return a normal non-verified result without an HTTP error', async () => {
  const verifyApi = await readFile(new URL('../api/academy/certificates/verify.ts', import.meta.url), 'utf8');
  assert.ok(verifyApi.includes('res.status(200).json({ verified: false, status: "not_found" })'));
});


test('scene localisation and evidence packaging tools are present in their relevant virtual labs', async () => {
  const tools = await readFile(new URL('../src/components/LabMeasurementTools.tsx', import.meta.url), 'utf8');
  const framework = await readFile(new URL('../src/components/ForensicLabLearningFramework.tsx', import.meta.url), 'utf8');
  assert.ok(tools.includes('Distance-based scene localisation (trilateration)'));
  assert.ok(tools.includes('triangleValid'));
  assert.ok(tools.includes('tamper-evident seal inspection'));
  assert.ok(tools.includes('do not repair, replace or reseal'));
  assert.ok(tools.includes('SIM-SEAL-001'));
  assert.ok(framework.includes('<LabMeasurementTools'));
});


test('public virtual lab catalogue exposes only published lab records and their status', async () => {
  const labsApi = await readFile(new URL('../api/academy/labs.ts', import.meta.url), 'utf8');
  assert.ok(labsApi.includes("WHERE lab_status = 'published'"));
  assert.ok(labsApi.includes("learning_outcomes, lab_status"));
});


test('administrator email queue UI remains provider-neutral', async () => {
  const panel = await readFile(new URL('../src/components/EmailRetryQueuePanel.tsx', import.meta.url), 'utf8');
  assert.ok(!panel.includes('Resend'));
  assert.ok(panel.includes('email-provider credential'));
});
