import React, { useState } from "react";
import { Search, ShieldCheck, AlertTriangle, FileText, Info, CheckCircle2 } from "lucide-react";

type VerificationResult = {
  verified: boolean;
  status: "valid" | "revoked" | "not_found";
  issuedAt?: string;
};

export const VerifyCertificateView: React.FC = () => {
  const [certIdInput, setCertIdInput] = useState("");
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState("");

  const handleVerify = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const certificateId = certIdInput.trim().toUpperCase();
    if (!certificateId) return;
    setIsVerifying(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch("/api/academy/certificates/verify?certificateId=" + encodeURIComponent(certificateId), { cache: "no-store" });
      const body = await response.json();
      if (response.status === 404 && body.status === "not_found") {
        setResult({ verified: false, status: "not_found" });
      } else if (!response.ok) {
        throw new Error(body.error || "The certificate registry is temporarily unavailable.");
      } else {
        setResult({ verified: body.verified === true, status: body.status, issuedAt: body.issuedAt });
      }
    } catch (verificationError) {
      setError(verificationError instanceof Error ? verificationError.message : "The certificate registry is temporarily unavailable.");
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <section className="bg-[#111111] border border-white/10 p-6 md:p-8">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-widest mb-3">
          <ShieldCheck className="w-4 h-4" />
          <span>CRIMIVEX Academy • Credential information</span>
        </div>
        <h1 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">Certificate Verification</h1>
        <p className="text-zinc-400 text-sm mt-3 max-w-3xl leading-relaxed">
          Check a certificate reference against the Academy's issuer registry. The public result reveals only the registry status and issue date, not the learner's personal information.
        </p>
      </section>

      <section className="bg-[#111111] border border-white/10 p-6 md:p-8 space-y-5">
        <form onSubmit={handleVerify} className="max-w-2xl space-y-3">
          <label htmlFor="certificate-id" className="block text-xs font-mono font-bold text-zinc-300 uppercase tracking-wider">Certificate ID</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id="certificate-id"
              type="text"
              value={certIdInput}
              onChange={event => { setCertIdInput(event.target.value); setResult(null); setError(""); }}
              placeholder="e.g. CRV-2026-0001"
              autoComplete="off"
              spellCheck={false}
              maxLength={64}
              className="min-w-0 flex-1 bg-zinc-900 border border-white/20 px-4 py-3 text-sm font-mono text-white placeholder-zinc-600 uppercase focus:outline-none focus:border-cyan-500"
            />
            <button type="submit" disabled={!certIdInput.trim() || isVerifying} className="bg-cyan-600 hover:bg-cyan-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-black text-xs uppercase tracking-widest px-7 py-3 transition flex items-center justify-center gap-2">
              <Search className="w-4 h-4" />{isVerifying ? "Checking…" : "Verify certificate"}
            </button>
          </div>
        </form>

        {error && <div role="alert" className="border border-amber-500/40 bg-amber-950/20 p-5 text-sm text-amber-200">{error}</div>}
        {result?.status === "valid" && result.verified && (
          <div role="status" className="border border-emerald-500/40 bg-emerald-950/20 p-5 space-y-2">
            <div className="flex items-center gap-3"><CheckCircle2 className="w-6 h-6 text-emerald-400"/><h2 className="text-lg font-black text-emerald-300 uppercase">Valid Academy record found</h2></div>
            <p className="text-sm text-zinc-300">The certificate reference matches an active record in the CRIMIVEX Academy registry.</p>
            {result.issuedAt && <p className="text-xs text-zinc-400">Issue date: {new Date(result.issuedAt).toLocaleDateString()}</p>}
          </div>
        )}
        {result?.status === "revoked" && (
          <div role="status" className="border border-red-500/40 bg-red-950/20 p-5 space-y-2">
            <div className="flex items-center gap-3"><AlertTriangle className="w-6 h-6 text-red-400"/><h2 className="text-lg font-black text-red-300 uppercase">Certificate record revoked</h2></div>
            <p className="text-sm text-zinc-300">The issuer registry records this certificate as revoked. Contact the Academy for clarification.</p>
          </div>
        )}
        {result?.status === "not_found" && (
          <div role="status" className="border border-amber-500/40 bg-amber-950/20 p-5 space-y-2">
            <div className="flex items-center gap-3"><AlertTriangle className="w-6 h-6 text-amber-400"/><h2 className="text-lg font-black text-amber-300 uppercase">No matching certificate record</h2></div>
            <p className="text-sm text-zinc-300">No record with that reference was found in the Academy issuer registry. This does not establish why the record is absent.</p>
          </div>
        )}
        <div className="border-t border-white/10 pt-5 flex gap-3 text-zinc-400">
          <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5"/>
          <p className="text-xs leading-relaxed">Verification is based on the issuer registry only. A printed or downloaded draft is not proof of completion or issuance. The registry currently contains no issued certificates.</p>
        </div>
      </section>

      <section className="bg-[#111111] border border-white/10 p-6 flex items-start gap-3">
        <FileText className="w-5 h-5 text-zinc-400 shrink-0 mt-1"/>
        <div>
          <h3 className="text-sm font-bold text-white uppercase">For certificate holders and employers</h3>
          <p className="text-xs text-zinc-400 mt-2 leading-relaxed">If you believe a reference should be present, contact CRIMIVEX Academy directly while the issuer record is reviewed.</p>
          <a href="mailto:farahbata116@gmail.com" className="inline-block mt-3 text-xs font-bold text-cyan-400 hover:text-cyan-300">farahbata116@gmail.com</a>
        </div>
      </section>
    </div>
  );
};
