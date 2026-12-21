import React, { useState } from 'react';
import {
  FileText, Microscope, FlaskConical, Camera, Smartphone, Network,
  ShieldCheck, CheckCircle2, RotateCcw, Hash, AlertTriangle
} from 'lucide-react';

export type SupplementaryLabId =
  | 'document'
  | 'trace'
  | 'toxicology'
  | 'photography'
  | 'mobile'
  | 'osint'
  | 'hash';

interface Props {
  labId: SupplementaryLabId;
}

const shell = "bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-2xl";
const card = "bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3";
const button = "px-4 py-2.5 rounded-lg bg-[#009EDB] text-white text-xs font-black uppercase tracking-wide hover:bg-sky-600 disabled:opacity-40";
const selectClass = "w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100";
const note = "text-[11px] leading-relaxed text-amber-200 bg-amber-950/40 border border-amber-500/30 rounded-lg p-3";

export const SupplementaryForensicLabPanel: React.FC<Props> = ({ labId }) => {
  const [documentObservations, setDocumentObservations] = useState<string[]>([]);
  const [documentResult, setDocumentResult] = useState<string | null>(null);
  const [traceAnswer, setTraceAnswer] = useState("");
  const [traceResult, setTraceResult] = useState<string | null>(null);
  const [toxicologyAnswer, setToxicologyAnswer] = useState("");
  const [toxicologyResult, setToxicologyResult] = useState<string | null>(null);
  const [photoChecklist, setPhotoChecklist] = useState<string[]>([]);
  const [photoResult, setPhotoResult] = useState<string | null>(null);
  const [mobileAnswer, setMobileAnswer] = useState("");
  const [mobileResult, setMobileResult] = useState<string | null>(null);
  const [osintAnswer, setOsintAnswer] = useState("");
  const [osintResult, setOsintResult] = useState<string | null>(null);
  const [hashInput, setHashInput] = useState("CRIMIVEX SYNTHETIC TRAINING RECORD | CASE-DEMO-001");
  const [hashResult, setHashResult] = useState<string | null>(null);
  const [hashError, setHashError] = useState<string | null>(null);
  const [hashBusy, setHashBusy] = useState(false);

  const toggle = (values: string[], setValues: (next: string[]) => void, value: string) => {
    setValues(values.includes(value) ? values.filter((item) => item !== value) : [...values, value]);
  };

  const calculateHash = async () => {
    setHashBusy(true);
    setHashError(null);
    setHashResult(null);
    try {
      if (!globalThis.crypto?.subtle) throw new Error("Web Crypto is unavailable in this browser context.");
      const bytes = new TextEncoder().encode(hashInput);
      const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
      const hex = Array.from(new Uint8Array(digest)).map((value) => value.toString(16).padStart(2, "0")).join("");
      setHashResult(hex);
    } catch (error) {
      setHashError(error instanceof Error ? error.message : "Hash calculation failed.");
    } finally {
      setHashBusy(false);
    }
  };

  const heading = {
    document: "Forensic Document Examination",
    trace: "Trace Evidence Comparison",
    toxicology: "Forensic Toxicology Report Interpretation",
    photography: "Crime Scene Photography & Evidence Mapping",
    mobile: "Mobile Device Evidence Manifest Review",
    osint: "OSINT Link Analysis",
    hash: "Digital Evidence Hash Verification"
  }[labId];

  const icon = {
    document: <FileText className="w-5 h-5 text-[#D4AF37]" />,
    trace: <Microscope className="w-5 h-5 text-[#D4AF37]" />,
    toxicology: <FlaskConical className="w-5 h-5 text-[#D4AF37]" />,
    photography: <Camera className="w-5 h-5 text-[#D4AF37]" />,
    mobile: <Smartphone className="w-5 h-5 text-[#D4AF37]" />,
    osint: <Network className="w-5 h-5 text-[#D4AF37]" />,
    hash: <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
  }[labId];

  return (
    <section className={shell}>
      <header className="border-b border-slate-800 pb-4 space-y-2">
        <div className="flex items-center gap-2">{icon}<h3 className="text-base font-bold text-slate-100">{heading}</h3></div>
        <p className="text-xs text-slate-400">Interactive educational exercise using fictional records and synthetic observations. No real case material is required.</p>
        <div className={note}><AlertTriangle className="inline w-3.5 h-3.5 mr-1" />Training simulation only. Do not enter real case evidence, personal information or confidential investigation material. Results are not forensic findings or legal evidence.</div>
      </header>

      {labId === 'document' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className={card}>
            <h4 className="text-xs font-black uppercase text-[#D4AF37]">Synthetic document sample DOC-DEMO-04</h4>
            <div className="bg-white text-slate-800 rounded-lg p-5 min-h-52 font-serif text-sm leading-7 shadow-inner">
              <p className="text-center font-bold tracking-wide">TRAINING COPY — NOT A REAL DOCUMENT</p>
              <p className="mt-4">This fictional form is provided for observation practice. Compare line spacing, alignment, stroke quality and visible reproduction artefacts without inferring authorship.</p>
              <div className="border-t border-dashed border-slate-400 mt-4 pt-3 text-xs text-slate-500">Synthetic scan • no original signature • no personal data</div>
            </div>
          </div>
          <div className={card}>
            <h4 className="text-xs font-black uppercase text-[#D4AF37]">Record observable features</h4>
            {["Line alignment and spacing","Stroke continuity and line quality","Ink or toner distribution","Paper dimensions and visible condition"].map((item) => (
              <label key={item} className="flex gap-2 items-start text-xs text-slate-200">
                <input type="checkbox" checked={documentObservations.includes(item)} onChange={() => toggle(documentObservations, setDocumentObservations, item)} className="mt-0.5 accent-sky-500" />
                {item}
              </label>
            ))}
            <button className={button} onClick={() => setDocumentResult(documentObservations.length >= 2 ? "Observation log prepared. These features describe the submitted image only. Any authorship or alteration opinion would require appropriate originals, suitable comparison material, validated methods and a qualified examiner." : "Record at least two observable features before completing the observation log.")}>Review observation log</button>
            {documentResult && <p className="text-xs text-sky-200 bg-sky-950/40 border border-sky-500/30 rounded-lg p-3">{documentResult}</p>}
          </div>
        </div>
      )}

      {labId === 'trace' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className={card}>
            <h4 className="text-xs font-black uppercase text-[#D4AF37]">Fictional comparison table</h4>
            <table className="w-full text-xs text-left">
              <thead className="text-slate-400"><tr><th className="p-2">Feature</th><th className="p-2">Sample A</th><th className="p-2">Reference B</th><th className="p-2">Reference C</th></tr></thead>
              <tbody className="text-slate-200">
                <tr className="border-t border-slate-800"><td className="p-2">Colour</td><td className="p-2">Blue</td><td className="p-2">Blue</td><td className="p-2">Red</td></tr>
                <tr className="border-t border-slate-800"><td className="p-2">Fibre class</td><td className="p-2">Synthetic</td><td className="p-2">Synthetic</td><td className="p-2">Natural</td></tr>
                <tr className="border-t border-slate-800"><td className="p-2">Cross-section</td><td className="p-2">Trilobal</td><td className="p-2">Trilobal</td><td className="p-2">Round</td></tr>
                <tr className="border-t border-slate-800"><td className="p-2">Diameter</td><td className="p-2">12 µm</td><td className="p-2">12 µm</td><td className="p-2">18 µm</td></tr>
              </tbody>
            </table>
            <p className="text-[10px] text-slate-500">All values are invented for this exercise and are not reference ranges.</p>
          </div>
          <div className={card}>
            <h4 className="text-xs font-black uppercase text-[#D4AF37]">Interpret the observations</h4>
            <select className={selectClass} value={traceAnswer} onChange={(e) => { setTraceAnswer(e.target.value); setTraceResult(null); }}>
              <option value="">Choose the most defensible statement</option>
              <option value="consistent">Sample A is consistent with Reference B in this synthetic dataset, but the features are not individualising.</option>
              <option value="unique">The shared features prove Sample A came from Reference B alone.</option>
              <option value="exclude">The differences exclude every other possible source.</option>
            </select>
            <button className={button} disabled={!traceAnswer} onClick={() => setTraceResult(traceAnswer === "consistent" ? "Correct. Similar class characteristics may support consistency, but they do not uniquely identify a source. Consider transfer, persistence, contamination and alternative sources." : "Not supported. Shared class characteristics do not prove a unique source, and this limited synthetic comparison cannot exclude all alternatives.")}>Check interpretation</button>
            {traceResult && <p className="text-xs text-sky-200 bg-sky-950/40 border border-sky-500/30 rounded-lg p-3">{traceResult}</p>}
          </div>
        </div>
      )}

      {labId === 'toxicology' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className={card}>
            <h4 className="text-xs font-black uppercase text-[#D4AF37]">Synthetic laboratory report TOX-DEMO-02</h4>
            <dl className="grid grid-cols-2 gap-2 text-xs">
              <dt className="text-slate-500">Specimen</dt><dd className="text-slate-200">Fictional sample S-02</dd>
              <dt className="text-slate-500">Initial screen</dt><dd className="text-amber-200">Presumptive response recorded</dd>
              <dt className="text-slate-500">Confirmatory analysis</dt><dd className="text-rose-200">Not performed</dd>
              <dt className="text-slate-500">Collection history</dt><dd className="text-slate-200">Not supplied</dd>
              <dt className="text-slate-500">Interpretive limitation</dt><dd className="text-slate-200">No concentration or timing conclusion</dd>
            </dl>
          </div>
          <div className={card}>
            <h4 className="text-xs font-black uppercase text-[#D4AF37]">Choose a defensible conclusion</h4>
            <select className={selectClass} value={toxicologyAnswer} onChange={(e) => { setToxicologyAnswer(e.target.value); setToxicologyResult(null); }}>
              <option value="">Select an interpretation</option>
              <option value="presumptive">The report records a presumptive screen only; confirmation and context are required.</option>
              <option value="impairment">The person was impaired at the relevant time.</option>
              <option value="source">The screen identifies a unique source and proves exposure.</option>
            </select>
            <button className={button} disabled={!toxicologyAnswer} onClick={() => setToxicologyResult(toxicologyAnswer === "presumptive" ? "Correct. A presumptive screening result is not a confirmed identification and does not by itself establish impairment, timing, dose or source." : "Not supported. A screening result without confirmation and case context cannot establish impairment, timing, dose or source.")}>Check report reading</button>
            {toxicologyResult && <p className="text-xs text-sky-200 bg-sky-950/40 border border-sky-500/30 rounded-lg p-3">{toxicologyResult}</p>}
          </div>
        </div>
      )}

      {labId === 'photography' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className={card}>
            <h4 className="text-xs font-black uppercase text-[#D4AF37]">Scene documentation sequence</h4>
            {["Overall views showing the scene context","Mid-range views linking items to fixed features","Close-up views with and without a scale","Orientation and photo-number markers","Photo log, original-file preservation and metadata record"].map((item) => (
              <label key={item} className="flex gap-2 items-start text-xs text-slate-200">
                <input type="checkbox" checked={photoChecklist.includes(item)} onChange={() => toggle(photoChecklist, setPhotoChecklist, item)} className="mt-0.5 accent-sky-500" />
                {item}
              </label>
            ))}
            <div className="text-[10px] text-slate-500">Practice scenario: a fictional indoor scene with three numbered training markers.</div>
          </div>
          <div className={card}>
            <h4 className="text-xs font-black uppercase text-[#D4AF37]">Documentation audit</h4>
            <p className="text-3xl font-black text-white">{photoChecklist.length}/5</p>
            <p className="text-xs text-slate-400">Documentation elements recorded in this exercise.</p>
            <button className={button} onClick={() => setPhotoResult(photoChecklist.length === 5 ? "All five documentation categories are checked. In practice, each image must still be authentic, correctly sequenced, accurately logged and preserved in its original form." : `The training checklist has ${5-photoChecklist.length} unmarked categories. Record the missing views or preservation details before closing the exercise.`)}>Audit sequence</button>
            {photoResult && <p className="text-xs text-sky-200 bg-sky-950/40 border border-sky-500/30 rounded-lg p-3">{photoResult}</p>}
          </div>
        </div>
      )}

      {labId === 'mobile' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className={card}>
            <h4 className="text-xs font-black uppercase text-[#D4AF37]">Synthetic acquisition manifest MOB-DEMO-07</h4>
            <dl className="grid grid-cols-2 gap-2 text-xs">
              <dt className="text-slate-500">Device label</dt><dd className="text-slate-200">DEMO-MOB-01</dd>
              <dt className="text-slate-500">Acquisition type</dt><dd className="text-slate-200">Logical manifest simulation</dd>
              <dt className="text-slate-500">Recorded items</dt><dd className="text-slate-200">14 metadata entries</dd>
              <dt className="text-slate-500">Manifest status</dt><dd className="text-amber-200">Training example</dd>
              <dt className="text-slate-500">Content validation</dt><dd className="text-rose-200">Not performed</dd>
            </dl>
            <p className="text-[10px] text-slate-500">No device is connected. No security controls are bypassed and no data is extracted.</p>
          </div>
          <div className={card}>
            <h4 className="text-xs font-black uppercase text-[#D4AF37]">What does a manifest establish?</h4>
            <select className={selectClass} value={mobileAnswer} onChange={(e) => { setMobileAnswer(e.target.value); setMobileResult(null); }}>
              <option value="">Select a conclusion</option>
              <option value="scope">It documents the declared acquisition scope and recorded metadata; content and process require separate verification.</option>
              <option value="complete">It proves every item on the device was recovered.</option>
              <option value="owner">It proves who owned or used the device.</option>
            </select>
            <button className={button} disabled={!mobileAnswer} onClick={() => setMobileResult(mobileAnswer === "scope" ? "Correct. A manifest is a record of declared scope and metadata, not proof of completeness, authorship, ownership or the truth of file contents." : "Not supported. A manifest alone cannot prove completeness, ownership, user identity or the contents of every item.")}>Check interpretation</button>
            {mobileResult && <p className="text-xs text-sky-200 bg-sky-950/40 border border-sky-500/30 rounded-lg p-3">{mobileResult}</p>}
          </div>
        </div>
      )}

      {labId === 'osint' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className={card}>
            <h4 className="text-xs font-black uppercase text-[#D4AF37]">Fictional public-source link graph</h4>
            <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
              <div className="border border-sky-500/40 rounded-lg p-3 text-sky-200">Profile<br/>SYN-ALPHA</div>
              <div className="border border-[#D4AF37]/40 rounded-lg p-3 text-amber-200">Handle<br/>@sample-01</div>
              <div className="border border-slate-600 rounded-lg p-3 text-slate-200">Event page<br/>EVT-DEMO</div>
            </div>
            <div className="text-[10px] text-slate-400 space-y-1">
              <p>Source A: fictional public event listing.</p><p>Source B: fictional profile using a similar handle.</p><p>Source C: fictional post with no independent identity verification.</p>
            </div>
          </div>
          <div className={card}>
            <h4 className="text-xs font-black uppercase text-[#D4AF37]">Assess the association</h4>
            <select className={selectClass} value={osintAnswer} onChange={(e) => { setOsintAnswer(e.target.value); setOsintResult(null); }}>
              <option value="">Select a conclusion</option>
              <option value="hypothesis">The links form a hypothesis requiring provenance checks and independent corroboration.</option>
              <option value="identity">A shared or similar username proves the accounts belong to one person.</option>
              <option value="affiliation">One event listing proves a person's membership or affiliation.</option>
            </select>
            <button className={button} disabled={!osintAnswer} onClick={() => setOsintResult(osintAnswer === "hypothesis" ? "Correct. Record source URLs, collection time, provenance and alternative explanations. Similar handles or co-appearance do not establish identity or affiliation." : "Not supported. A single public reference or similar username cannot establish identity, ownership or affiliation.")}>Check analytical standard</button>
            {osintResult && <p className="text-xs text-sky-200 bg-sky-950/40 border border-sky-500/30 rounded-lg p-3">{osintResult}</p>}
          </div>
        </div>
      )}

      {labId === 'hash' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className={card}>
            <h4 className="text-xs font-black uppercase text-[#D4AF37] flex items-center gap-2"><Hash className="w-4 h-4" /> SHA-256 text demonstration</h4>
            <label className="text-xs text-slate-300" htmlFor="synthetic-hash-input">Synthetic training note</label>
            <textarea id="synthetic-hash-input" rows={5} className={selectClass} value={hashInput} onChange={(e) => { setHashInput(e.target.value); setHashResult(null); }} />
            <button className={button} onClick={calculateHash} disabled={hashBusy || !hashInput.trim()}>{hashBusy ? "Calculating…" : "Calculate SHA-256"}</button>
            {hashError && <p className="text-xs text-rose-200">{hashError}</p>}
            {hashResult && <div className="break-all font-mono text-[11px] text-emerald-200 bg-emerald-950/40 border border-emerald-500/30 rounded-lg p-3">{hashResult}</div>}
          </div>
          <div className={card}>
            <h4 className="text-xs font-black uppercase text-[#D4AF37]">Interpretation and limits</h4>
            <p className="text-xs text-slate-300">A cryptographic hash is a fixed-length digest of the exact input bytes. A changed input normally produces a different digest. Matching hashes support an integrity comparison only when the acquisition, algorithm, input bytes and records are trustworthy.</p>
            <p className={note}>This browser exercise hashes text locally. It does not upload, preserve, timestamp, sign or register an evidence item in the CRIMIVEX Evidence Ledger. Do not enter real case data.</p>
            <button className="inline-flex items-center gap-2 text-xs text-slate-300 hover:text-white" onClick={() => { setHashInput("CRIMIVEX SYNTHETIC TRAINING RECORD | CASE-DEMO-001"); setHashResult(null); setHashError(null); }}><RotateCcw className="w-3.5 h-3.5" />Reset sample</button>
          </div>
        </div>
      )}

      <div className="flex items-start gap-2 text-[10px] text-slate-500 border-t border-slate-800 pt-4">
        <CheckCircle2 className="w-4 h-4 text-[#009EDB] shrink-0" />
        <p>Learning outcomes are limited to observation, documentation, interpretation and recognition of uncertainty. These simulations do not replace accredited laboratory training, validated methods, qualified examination or legal review.</p>
      </div>
    </section>
  );
};
