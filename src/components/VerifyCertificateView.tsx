
import React, { useState } from 'react';
import {
  Search,
  ShieldCheck,
  AlertTriangle,
  FileText,
  Info
} from 'lucide-react';

export const VerifyCertificateView: React.FC = () => {
  const [certIdInput, setCertIdInput] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const handleVerify = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    if (!certIdInput.trim()) return;
    setHasSearched(true);
  };

  const normalizedId = certIdInput.trim().toUpperCase();

  return (
    <div className="space-y-8 animate-fadeIn">

      <section className="bg-[#111111] border border-white/10 p-6 md:p-8">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-widest mb-3">
          <ShieldCheck className="w-4 h-4" />
          <span>CRIMIVEX Academy • Credential information</span>
        </div>

        <h1 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">
          Certificate Verification
        </h1>

        <p className="text-zinc-400 text-sm mt-3 max-w-3xl leading-relaxed">
          Enter the Certificate ID printed on a CRIMIVEX Academy certificate.
          A certificate can only be confirmed when its record has been entered
          into an operational, authorized registry.
        </p>
      </section>

      <section className="bg-[#111111] border border-white/10 p-6 md:p-8 space-y-5">

        <form onSubmit={handleVerify} className="max-w-2xl space-y-3">

          <label htmlFor="certificate-id" className="block text-xs font-mono font-bold text-zinc-300 uppercase tracking-wider">
            Certificate ID
          </label>

          <div className="flex flex-col sm:flex-row gap-3">

            <input
              id="certificate-id"
              type="text"
              value={certIdInput}
              onChange={(event) => {
                setCertIdInput(event.target.value);
                setHasSearched(false);
              }}
              placeholder="e.g. CRIM-2026-0001"
              autoComplete="off"
              spellCheck={false}
              className="min-w-0 flex-1 bg-zinc-900 border border-white/20 px-4 py-3 text-sm font-mono text-white placeholder-zinc-600 uppercase focus:outline-none focus:border-cyan-500"
            />

            <button
              type="submit"
              disabled={!certIdInput.trim()}
              className="bg-cyan-600 hover:bg-cyan-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-black text-xs uppercase tracking-widest px-7 py-3 transition flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              Verify certificate
            </button>

          </div>
        </form>

        {hasSearched && (
          <div
            role="status"
            aria-live="polite"
            className="border border-amber-500/40 bg-amber-950/20 p-5 space-y-3"
          >

            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0" />

              <h2 className="text-base md:text-lg font-black text-amber-300 uppercase">
                Verification is not currently available
              </h2>
            </div>

            <p className="text-sm text-zinc-300">
              Reference entered:
              <span className="font-mono font-bold text-white">
                {' '}{normalizedId}
              </span>
            </p>

            <p className="text-sm text-zinc-400 leading-relaxed">
              The CRIMIVEX Academy certificate registry has not yet been
              connected to an authorized certificate database.
              This reference has not been verified.
              Do not treat this screen as proof that a certificate is valid or invalid.
            </p>

          </div>
        )}

        <div className="border-t border-white/10 pt-5 flex gap-3 text-zinc-400">
          <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />

          <p className="text-xs leading-relaxed">
            Registry status: not yet connected. No sample identities,
            invented certificate records, or automatic verified results
            are displayed. Verification will become available after genuine
            certificate records and secure issuer controls are implemented.
          </p>
        </div>

      </section>

      <section className="bg-[#111111] border border-white/10 p-6 flex items-start gap-3">

        <FileText className="w-5 h-5 text-zinc-400 shrink-0 mt-1" />

        <div>
          <h3 className="text-sm font-bold text-white uppercase">
            For certificate holders and employers
          </h3>

          <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
            Please retain the original certificate and contact CRIMIVEX
            Academy directly while the online registry is being developed.
            A future verification result will be based only on a record
            issued and maintained by the Academy.
          </p>

          <a
            href="mailto:farahbata116@gmail.com"
            className="inline-block mt-3 text-xs font-bold text-cyan-400 hover:text-cyan-300"
          >
            Contact the Academy: farahbata116@gmail.com
          </a>
        </div>

      </section>

    </div>
  );
};
