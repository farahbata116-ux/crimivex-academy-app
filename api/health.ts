export default async function handler(req: any, res: any) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ status: "error", error: "Method not allowed" });
  }

  return res.status(200).json({
    status: "ok",
    service: "CRIMIVEX Academy API",
    version: "1.0.0",
    database: process.env.DATABASE_URL ? "configured" : "not_configured",
    timestamp: new Date().toISOString(),
  });
}
