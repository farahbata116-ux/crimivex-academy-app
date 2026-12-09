import { createHash } from "node:crypto";

const MAX_BYTES = 5 * 1024 * 1024;

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = req.body ?? {};
  let bytes: Buffer;

  if (typeof body.content === "string") {
    bytes = Buffer.from(body.content, "utf8");
  } else if (typeof body.contentBase64 === "string") {
    const encoded = body.contentBase64;
    if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(encoded)) {
      return res.status(400).json({ error: "Invalid base64 content" });
    }
    bytes = Buffer.from(encoded, "base64");
    if (bytes.toString("base64") !== encoded) {
      return res.status(400).json({ error: "Invalid base64 content" });
    }
  } else {
    return res.status(400).json({ error: "Provide content or contentBase64" });
  }

  if (bytes.length === 0) return res.status(400).json({ error: "Evidence content is empty" });
  if (bytes.length > MAX_BYTES) return res.status(413).json({ error: "Maximum content size is 5 MB" });

  const sha256 = createHash("sha256").update(bytes).digest("hex");
  return res.status(200).json({
    algorithm: "SHA-256",
    sha256,
    byteLength: bytes.length,
    note: "This digest supports integrity comparison; it does not establish who created the evidence, when it was created, or whether it is authentic.",
  });
}
