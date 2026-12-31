import React, { useMemo, useState } from "react";

type Props = {
  labId: string;
  onAppendReport: (text: string, practical: 1 | 2 | 3) => void;
};

const sealChecks = [
  "Exhibit reference matches the fictional custody register.",
  "Package type is appropriate for the fictional item and stated risks.",
  "Seal number is legible and recorded before transfer.",
  "Seal condition is inspected and any damage or discrepancy is documented.",
  "Handler, date, local time and time zone are recorded.",
  "Transfer purpose and receiving handler are recorded."
];

export const LabMeasurementTools: React.FC<Props> = ({ labId, onAppendReport }) => {
  const [baseline, setBaseline] = useState("10");
  const [distanceA, setDistanceA] = useState("6");
  const [distanceB, setDistanceB] = useState("8");
  const [exhibitRef, setExhibitRef] = useState("SIM-EX-001");
  const [packageType, setPackageType] = useState("Paper evidence envelope");
  const [sealNumber, setSealNumber] = useState("");
  const [sealCondition, setSealCondition] = useState("intact");
  const [handler, setHandler] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [timeZone, setTimeZone] = useState("Africa/Nairobi");
  const [transferPurpose, setTransferPurpose] = useState("Initial packaging");
  const [notes, setNotes] = useState("");
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const calculation = useMemo(() => {
    const base = Number(baseline);
    const rA = Number(distanceA);
    const rB = Number(distanceB);
    const triangleValid = Number.isFinite(base) && Number.isFinite(rA) && Number.isFinite(rB)
      && base > 0 && rA > 0 && rB > 0
      && rA + rB >= base && rA + base >= rB && rB + base >= rA;
    if (!triangleValid) return null;
    const x = (rA * rA - rB * rB + base * base) / (2 * base);
    const ySquared = rA * rA - x * x;
    if (ySquared < -0.000001) return null;
    return { x, y: Math.sqrt(Math.max(0, ySquared)) };
  }, [baseline, distanceA, distanceB]);

  if (labId === "scene") {
    return (
      <section className="mt-5 space-y-4 rounded-xl border border-[#009EDB]/40 bg-[#009EDB]/5 p-4" data-testid="scene-triangulation-tool">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Interactive measurement exercise</p>
          <h4 className="mt-1 text-lg font-black text-[#009EDB]">Distance-based scene localisation (trilateration)</h4>
          <p className="mt-1 text-sm text-slate-700">Use two fixed teaching reference points, A and B, separated by a measured baseline. Enter the distance from each reference point to a fictional target P. This is distance-based trilateration; angle-based triangulation uses measured bearings. All values are synthetic and expressed in metres.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="block text-xs font-bold text-slate-700">Baseline A–B (m)
            <input aria-label="Baseline A to B metres" type="number" min="0.1" step="0.1" value={baseline} onChange={event => setBaseline(event.target.value)} className="mt-1 w-full border border-slate-300 bg-white p-3 text-base text-slate-900"/>
          </label>
          <label className="block text-xs font-bold text-slate-700">Distance A–P (m)
            <input aria-label="Distance A to P metres" type="number" min="0.1" step="0.1" value={distanceA} onChange={event => setDistanceA(event.target.value)} className="mt-1 w-full border border-slate-300 bg-white p-3 text-base text-slate-900"/>
          </label>
          <label className="block text-xs font-bold text-slate-700">Distance B–P (m)
            <input aria-label="Distance B to P metres" type="number" min="0.1" step="0.1" value={distanceB} onChange={event => setDistanceB(event.target.value)} className="mt-1 w-full border border-slate-300 bg-white p-3 text-base text-slate-900"/>
          </label>
        </div>
        {calculation ? (
          <div className="rounded-lg border border-[#D4AF37]/50 bg-white p-4" role="status">
            <p className="text-xs font-bold uppercase tracking-widest text-[#009EDB]">Calculated teaching coordinates relative to A</p>
            <p className="mt-2 text-lg font-black text-slate-900">x = {calculation.x.toFixed(2)} m · y = ±{calculation.y.toFixed(2)} m</p>
            <p className="mt-1 text-sm text-slate-600">Possible points: P₁ ({calculation.x.toFixed(2)}, {calculation.y.toFixed(2)}) m and P₂ ({calculation.x.toFixed(2)}, -{calculation.y.toFixed(2)}) m. A third reference, bearing or documented side-of-baseline observation is needed to resolve the mirror ambiguity.</p>
            <button type="button" onClick={() => onAppendReport("TRIANGULATION EXERCISE — SYNTHETIC DATA ONLY\nBaseline A–B: " + baseline + " m\nDistance A–P: " + distanceA + " m\nDistance B–P: " + distanceB + " m\nCalculated x: " + calculation.x.toFixed(2) + " m\nCalculated y: ±" + calculation.y.toFixed(2) + " m\nLimitation: two-circle intersection has a mirror ambiguity; a third reference or bearing is required. Measurement uncertainty and instrument error were not modelled.", 2)} className="mt-3 bg-[#009EDB] px-4 py-2 text-sm font-bold text-white">Add calculation to Practical 2 report</button>
          </div>
        ) : (
          <p role="alert" className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">These distances do not form a valid triangle. Check that all measurements are positive and satisfy the triangle inequality.</p>
        )}
        <p className="rounded-lg bg-[#FFD700]/20 p-3 text-xs text-slate-700">Training limitation: this calculator demonstrates geometry only. It is not a survey instrument, does not establish a real scene position and does not account for measurement uncertainty, terrain, instrument calibration or scene conditions. Record the reference points, instrument, units, date/time and limitations in every practical report.</p>
      </section>
    );
  }

  if (labId === "evidence") {
    const completed = sealChecks.filter((_, index) => checked[index]).length;
    const canAdd = exhibitRef.trim().length > 0 && sealNumber.trim().length > 0 && handler.trim().length > 0 && dateTime.trim().length > 0;
    const report = [
      "EVIDENCE PACKAGING AND TAMPER-SEAL INSPECTION — SYNTHETIC TRAINING RECORD",
      "Exhibit reference: " + exhibitRef,
      "Package type: " + packageType,
      "Seal number: " + sealNumber,
      "Seal condition: " + sealCondition,
      "Handler: " + handler,
      "Date/local time: " + dateTime,
      "Time zone: " + timeZone,
      "Transfer purpose: " + transferPurpose,
      "Checklist: " + completed + "/" + sealChecks.length + " completed",
      ...sealChecks.map((label, index) => (checked[index] ? "[x] " : "[ ] ") + label),
      "Observations/discrepancies: " + (notes.trim() || "None recorded"),
      "Training limitation: a checklist does not prove integrity or authenticity. Any discrepancy must be documented and escalated under the applicable SOP; do not repair or reseal real evidence as part of this exercise."
    ].join("\n");

    return (
      <section className="mt-5 space-y-4 rounded-xl border border-[#D4AF37]/50 bg-[#FFD700]/10 p-4" data-testid="evidence-seal-checklist">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Interactive evidence-handling exercise</p>
          <h4 className="mt-1 text-lg font-black text-[#009EDB]">Packaging and tamper-evident seal inspection</h4>
          <p className="mt-1 text-sm text-slate-700">Complete this checklist using a fictional exhibit only. Record the package, seal, handler, time and any discrepancy before describing a transfer.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-xs font-bold text-slate-700">Synthetic exhibit reference
            <input value={exhibitRef} onChange={event => setExhibitRef(event.target.value)} maxLength={40} className="mt-1 w-full border border-slate-300 bg-white p-2 text-sm font-normal text-slate-900"/>
          </label>
          <label className="block text-xs font-bold text-slate-700">Packaging type
            <select value={packageType} onChange={event => setPackageType(event.target.value)} className="mt-1 w-full border border-slate-300 bg-white p-2 text-sm font-normal text-slate-900">
              <option>Paper evidence envelope</option><option>Rigid evidence box</option><option>Sealed specimen pouch</option><option>Protective digital-media case</option><option>Other approved training package</option>
            </select>
          </label>
          <label className="block text-xs font-bold text-slate-700">Tamper-evident seal number
            <input value={sealNumber} onChange={event => setSealNumber(event.target.value)} maxLength={40} placeholder="e.g. SIM-SEAL-001" className="mt-1 w-full border border-slate-300 bg-white p-2 text-sm font-normal text-slate-900"/>
          </label>
          <label className="block text-xs font-bold text-slate-700">Seal condition
            <select value={sealCondition} onChange={event => setSealCondition(event.target.value)} className="mt-1 w-full border border-slate-300 bg-white p-2 text-sm font-normal text-slate-900">
              <option value="intact">Intact</option><option value="damaged">Damaged</option><option value="broken">Broken</option><option value="missing">Missing</option><option value="uncertain">Uncertain / unable to assess</option>
            </select>
          </label>
          <label className="block text-xs font-bold text-slate-700">Handler name / training role
            <input value={handler} onChange={event => setHandler(event.target.value)} maxLength={80} placeholder="Synthetic handler label" className="mt-1 w-full border border-slate-300 bg-white p-2 text-sm font-normal text-slate-900"/>
          </label>
          <label className="block text-xs font-bold text-slate-700">Date and local time
            <input type="datetime-local" value={dateTime} onChange={event => setDateTime(event.target.value)} className="mt-1 w-full border border-slate-300 bg-white p-2 text-sm font-normal text-slate-900"/>
          </label>
          <label className="block text-xs font-bold text-slate-700">Time zone
            <input value={timeZone} onChange={event => setTimeZone(event.target.value)} maxLength={60} className="mt-1 w-full border border-slate-300 bg-white p-2 text-sm font-normal text-slate-900"/>
          </label>
          <label className="block text-xs font-bold text-slate-700">Transfer purpose
            <select value={transferPurpose} onChange={event => setTransferPurpose(event.target.value)} className="mt-1 w-full border border-slate-300 bg-white p-2 text-sm font-normal text-slate-900">
              <option>Initial packaging</option><option>Transfer to secure storage</option><option>Transfer to examiner</option><option>Return to secure storage</option><option>Opening for authorised examination</option>
            </select>
          </label>
        </div>
        {sealCondition !== "intact" && <p role="alert" className="rounded-lg border border-amber-400 bg-amber-50 p-3 text-sm font-semibold text-amber-900">Discrepancy selected: {sealCondition}. In a real case, do not repair, replace or reseal the package as part of this exercise. Photograph and document the condition, preserve the original state and follow the authorised SOP.</p>}
        <div className="rounded-lg border border-slate-200 bg-white p-3">
          <div className="flex items-center justify-between gap-2"><h5 className="font-bold text-slate-900">Inspection checklist</h5><span className="text-xs font-bold text-[#009EDB]">{completed}/{sealChecks.length} checked</span></div>
          {sealChecks.map((label, index) => <label key={label} className="mt-3 flex items-start gap-2 text-sm text-slate-700"><input type="checkbox" checked={!!checked[index]} onChange={event => setChecked(current => ({ ...current, [index]: event.target.checked }))} className="mt-1 accent-[#009EDB]"/><span>{label}</span></label>)}
        </div>
        <label className="block text-xs font-bold text-slate-700">Observations and discrepancies
          <textarea value={notes} onChange={event => setNotes(event.target.value)} rows={3} maxLength={2000} placeholder="Record visible damage, missing signatures, inconsistent references or other synthetic observations…" className="mt-1 w-full border border-slate-300 bg-white p-3 text-sm font-normal text-slate-900"/>
        </label>
        <button type="button" disabled={!canAdd} onClick={() => onAppendReport(report, 3)} className="bg-[#009EDB] px-4 py-2 text-sm font-bold text-white disabled:opacity-40">Add seal inspection to Practical 3 report</button>
        <p className="rounded-lg bg-white/80 p-3 text-xs text-slate-700">Training-only worksheet. It is not a chain-of-custody record for real evidence, does not prove package integrity and is not saved permanently until the practical report is submitted by an authenticated learner. Never enter real case details or personal information.</p>
      </section>
    );
  }

  return null;
};
