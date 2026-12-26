import React, { useEffect, useState } from "react";
import { authClient } from "../lib/authClient";

type AccountProfile = { display_name: string; email: string; role: string; badge_number: string | null; account_status: string };
type AcademicRecord = {
  enrollments: any[];
  assessmentAttempts: any[];
  assignmentSubmissions: any[];
  certificates: any[];
};
type AdmissionPathway = "standard" | "financial_aid" | "disability_support";
interface AccountAccessViewProps { initialCourseId?: string; initialPathway?: AdmissionPathway; initialCampaignCode?: string; }

export const AccountAccessView: React.FC<AccountAccessViewProps> = ({ initialCourseId, initialPathway, initialCampaignCode }) => {
  if (!authClient) {
    return <section className="max-w-2xl mx-auto bg-white border border-[#009EDB]/30 p-6 space-y-3"><h1 className="text-2xl font-black text-[#009EDB]">Academy account access</h1><p className="text-sm text-slate-700">Account access is not configured in this preview. Public course information remains available.</p></section>;
  }
  return <ConnectedAccountAccessView initialCourseId={initialCourseId} initialPathway={initialPathway} initialCampaignCode={initialCampaignCode} />;
};

const ConnectedAccountAccessView: React.FC<AccountAccessViewProps> = ({ initialCourseId, initialPathway, initialCampaignCode }) => {
  const client = authClient!;
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profile, setProfile] = useState<AccountProfile | null>(null);
  const [academicRecord, setAcademicRecord] = useState<AcademicRecord | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const loadProfile = async (): Promise<boolean> => {
    const sessionResult = await client.getSession({ query: {} });
    if (!sessionResult.data?.user) { setProfile(null); setAcademicRecord(null); return false; }
    const tokenResult = await client.token({ query: {} });
    const token = tokenResult.data?.token;
    if (!token) throw new Error("Your session is not ready. Verify your email if requested, then sign in again.");
    const response = await fetch("/api/academy/me", { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || "Could not load your Academy account.");
    setProfile(body.profile);
    setAcademicRecord(body.academicRecord || { enrollments: [], assessmentAttempts: [], assignmentSubmissions: [], certificates: [] });
    window.dispatchEvent(new Event("crimivex-auth-updated"));
    return true;
  };

  useEffect(() => { void loadProfile().catch(() => setProfile(null)); }, []);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      const result = mode === "signup"
        ? await client.signUp.email({ name: name.trim(), email: email.trim(), password })
        : await client.signIn.email({ email: email.trim(), password });
      if (result.error) throw new Error(result.error.message || "Account request was not accepted.");
      const profileReady = await loadProfile();
      setPassword("");
      setMessage(mode === "signup" && !profileReady ? "Account created. Verify your email if requested, then sign in to activate your Academy profile." : mode === "signup" ? "Account created. Your Academy profile is ready." : "You are signed in.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Account access failed. Please try again.");
    } finally { setBusy(false); }
  };

  const signOut = async () => {
    setBusy(true); setMessage("");
    try { await client.signOut({}); setProfile(null); setAcademicRecord(null); window.dispatchEvent(new Event("crimivex-auth-updated")); setMessage("You have signed out."); }
    catch { setMessage("Sign-out could not be completed. Please retry."); }
    finally { setBusy(false); }
  };

  return (
    <section className="max-w-2xl mx-auto bg-white border border-[#009EDB]/30 p-6 md:p-8 space-y-6 shadow-sm">
      <div className="space-y-2"><p className="text-xs font-bold uppercase tracking-widest text-[#009EDB]">CRIMIVEX Academy • Secure access</p><h1 className="text-2xl md:text-3xl font-black text-slate-900">Academy account</h1><p className="text-sm text-slate-600">Create an account or sign in to access your personal Academy profile. Sponsorship applications are reviewed separately and do not automatically grant course access.</p></div>
      {profile ? (
        <div className="space-y-5">
          <div className="border border-[#E5E7EB] bg-[#E5E7EB]/40 p-4 space-y-1">
            <p className="font-bold text-slate-900">{profile.display_name}</p>
            <p className="text-sm text-slate-600">{profile.email}</p>
            <p className="text-xs uppercase tracking-wider text-[#009EDB]">Role: {profile.role.replaceAll("_", " ")}</p>
            {profile.badge_number && <p className="text-xs text-slate-600">Badge: {profile.badge_number}</p>}
          </div>
          <AcademicRecordPanel record={academicRecord} />
          <AdmissionApplicationsPanel initialCourseId={initialCourseId} initialPathway={initialPathway} initialCampaignCode={initialCampaignCode} />
          <button onClick={signOut} disabled={busy} className="px-5 py-3 bg-[#009EDB] text-white font-bold text-sm disabled:opacity-50">{busy ? "Please wait…" : "Sign out"}</button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <div className="flex gap-2"><button type="button" onClick={() => setMode("signup")} className={`px-4 py-2 text-sm font-bold ${mode === "signup" ? "bg-[#009EDB] text-white" : "bg-[#E5E7EB] text-slate-700"}`}>Create account</button><button type="button" onClick={() => setMode("signin")} className={`px-4 py-2 text-sm font-bold ${mode === "signin" ? "bg-[#009EDB] text-white" : "bg-[#E5E7EB] text-slate-700"}`}>Sign in</button></div>
          {mode === "signup" && <label className="block text-sm font-semibold text-slate-700">Full name<input required minLength={2} maxLength={120} autoComplete="name" value={name} onChange={e => setName(e.target.value)} className="mt-1 w-full border border-slate-300 p-3 text-slate-900"/></label>}
          <label className="block text-sm font-semibold text-slate-700">Email<input required type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 w-full border border-slate-300 p-3 text-slate-900"/></label>
          <label className="block text-sm font-semibold text-slate-700">Password<input required type="password" minLength={8} autoComplete={mode === "signup" ? "new-password" : "current-password"} value={password} onChange={e => setPassword(e.target.value)} className="mt-1 w-full border border-slate-300 p-3 text-slate-900"/></label>
          <button type="submit" disabled={busy} className="w-full px-5 py-3 bg-[#009EDB] text-white font-bold text-sm disabled:opacity-50">{busy ? "Please wait…" : mode === "signup" ? "Create Academy account" : "Sign in"}</button>
        </form>
      )}
      {message && <p role="status" className="border border-[#D4AF37] bg-[#FFD700]/20 p-3 text-sm text-slate-800">{message}</p>}
      <p className="text-xs text-slate-500">Your account is managed through CRIMIVEX Academy's connected authentication service. Staff roles are assigned by an authorised administrator; they cannot be selected from this screen.</p>
    </section>
  );
};


type AdmissionCourse = { course_id: string; title: string };
type AdmissionApplication = {
  application_id: string;
  course_id: string;
  course_title: string;
  pathway: "standard" | "financial_aid" | "disability_support";
  status: string;
  payment_status: string;
  aid_award_type?: string;
  campaign_code?: string | null;
  campaign_award_slot?: number | null;
  approved_tuition_fee_kes?: number | null;
  approved_certificate_fee_kes?: number | null;
  submitted_at: string;
};

const pathwayLabels: Record<AdmissionApplication["pathway"], string> = {
  standard: "Standard registration",
  financial_aid: "Financial aid / sponsorship",
  disability_support: "Disability support",
};

const applicationStatusLabels: Record<string, string> = {
  submitted: "Submitted",
  under_review: "Under review",
  more_information_required: "More information required",
  approved: "Approved",
  declined: "Declined",
  waitlisted: "Waitlisted",
  withdrawn: "Withdrawn",
};

const AcademicRecordPanel: React.FC<{ record: AcademicRecord | null }> = ({ record }) => (
  <section className="border border-[#009EDB]/30 bg-white p-4 md:p-5 space-y-4">
    <div>
      <p className="text-xs font-bold uppercase tracking-widest text-[#009EDB]">Personal academic record</p>
      <h2 className="text-xl font-black text-slate-900">My learning record</h2>
      <p className="text-xs text-slate-500">Enrolments, assessment results, assignments and issued certificates attached to this Academy account.</p>
    </div>
    {!record ? <p className="text-sm text-slate-500">Loading your academic record…</p> : (
      <>
        <div className="grid gap-2 sm:grid-cols-4">
          <div className="border border-[#E5E7EB] bg-[#E5E7EB]/40 p-3"><p className="text-xl font-black text-[#009EDB]">{record.enrollments.length}</p><p className="text-[10px] uppercase text-slate-600">Enrolments</p></div>
          <div className="border border-[#E5E7EB] bg-[#E5E7EB]/40 p-3"><p className="text-xl font-black text-[#009EDB]">{record.assessmentAttempts.length}</p><p className="text-[10px] uppercase text-slate-600">Quiz attempts</p></div>
          <div className="border border-[#E5E7EB] bg-[#E5E7EB]/40 p-3"><p className="text-xl font-black text-[#009EDB]">{record.assignmentSubmissions.length}</p><p className="text-[10px] uppercase text-slate-600">Assignments</p></div>
          <div className="border border-[#E5E7EB] bg-[#E5E7EB]/40 p-3"><p className="text-xl font-black text-[#009EDB]">{record.certificates.length}</p><p className="text-[10px] uppercase text-slate-600">Certificates</p></div>
        </div>
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-slate-900">Course enrolments</h3>
          {record.enrollments.length === 0 ? <p className="text-xs text-slate-500">No approved course enrolments yet.</p> : record.enrollments.map(item => (
            <div key={item.enrollment_id} className="flex flex-col gap-1 border border-[#E5E7EB] p-3 sm:flex-row sm:justify-between">
              <div><p className="text-sm font-semibold text-slate-900">{item.course_title}</p><p className="text-xs text-slate-500">{item.enrollment_type.replaceAll("_", " ")} · {item.enrollment_status}</p></div>
              <div className="text-xs text-slate-600 sm:text-right"><p>{item.lessons_completed} lesson records completed</p><p>Tuition KSh {item.tuition_fee_kes} · Certificate KSh {item.certificate_fee_kes}</p></div>
            </div>
          ))}
        </div>
        {record.assessmentAttempts.length > 0 && <div className="space-y-2"><h3 className="text-sm font-bold text-slate-900">Knowledge-check results</h3>{record.assessmentAttempts.map(item => <div key={item.attempt_id} className="flex justify-between border-b border-[#E5E7EB] py-2 text-xs"><span className="text-slate-700">{item.assessment_title || item.assessment_id}</span><span className="font-bold text-slate-900">{item.score}/{item.max_score} · {item.passed ? "Passed" : "Not passed"}</span></div>)}</div>}
        {record.assignmentSubmissions.length > 0 && <div className="space-y-2"><h3 className="text-sm font-bold text-slate-900">Assignment status</h3>{record.assignmentSubmissions.map(item => <div key={item.submission_id} className="flex justify-between border-b border-[#E5E7EB] py-2 text-xs"><span className="text-slate-700">{item.assessment_title || item.assessment_id}</span><span className="font-bold text-[#009EDB]">{item.status.replaceAll("_", " ")}{item.score !== null ? ` · ${item.score}/${item.max_score}` : ""}</span></div>)}</div>}
        {record.certificates.length > 0 && <div className="space-y-2"><h3 className="text-sm font-bold text-slate-900">Certificates</h3>{record.certificates.map(item => <div key={item.certificate_id} className="flex justify-between border-b border-[#E5E7EB] py-2 text-xs"><span className="text-slate-700">{item.course_title} · {item.certificate_id}</span><span className="font-bold text-[#009EDB]">{item.certificate_status}</span></div>)}</div>}
      </>
    )}
  </section>
);

const AdmissionApplicationsPanel: React.FC<AccountAccessViewProps> = ({ initialCourseId, initialPathway, initialCampaignCode }) => {
  const [courses, setCourses] = useState<AdmissionCourse[]>([]);
  const [applications, setApplications] = useState<AdmissionApplication[]>([]);
  const [courseId, setCourseId] = useState(initialCourseId || "");
  const [pathway, setPathway] = useState<AdmissionApplication["pathway"]>(initialPathway || "standard");
  const [authority, setAuthority] = useState("");
  const [letterReference, setLetterReference] = useState("");
  const [campaignCode, setCampaignCode] = useState(initialCampaignCode || "");
  const [statement, setStatement] = useState("");
  const [accommodation, setAccommodation] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const getToken = async () => {
    const result = await authClient!.token({ query: {} });
    if (result.error || !result.data?.token) throw new Error("Your secure session is not ready. Sign in again and retry.");
    return result.data.token;
  };

  const loadApplications = async () => {
    const token = await getToken();
    const response = await fetch("/api/academy/admissions", {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || "Could not load your admission records.");
    setApplications(body.applications || []);
    setCourses(body.courses || []);
    if (body.courses?.length && !body.courses.some((course: AdmissionCourse) => course.course_id === courseId)) {
      setCourseId(body.courses[0].course_id);
    }
  };

  useEffect(() => { void loadApplications().catch(e => setError(e.message || "Admission records are unavailable.")); }, []);

  const submitApplication = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true); setError(""); setMessage("");
    try {
      const token = await getToken();
      const response = await fetch("/api/academy/admissions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          courseId, pathway, supportingAuthority: authority,
          supportingLetterReference: letterReference, campaignCode,
          applicantStatement: statement, accommodationRequest: accommodation,
          applicantConsent: consent,
        }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Your application could not be submitted.");
      setMessage(body.message || "Your application has been received.");
      setAuthority(""); setLetterReference(""); setCampaignCode(""); setStatement(""); setAccommodation(""); setConsent(false);
      await loadApplications();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Your application could not be submitted.");
    } finally { setBusy(false); }
  };

  return (
    <section className="border border-[#009EDB]/30 bg-white p-4 md:p-5 space-y-5">
      <div className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-widest text-[#009EDB]">Admission and enrolment</p>
        <h2 className="text-xl font-black text-slate-900">Choose your registration pathway</h2>
        <p className="text-sm text-slate-600">Your applications are linked to this CRIMIVEX account. Each pathway has its own review and payment rules; submitting an application does not itself approve admission.</p>
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        <div className={`border p-3 ${pathway === "standard" ? "border-[#009EDB] bg-[#009EDB]/5" : "border-[#E5E7EB]"}`}>
          <p className="font-bold text-sm text-slate-900">Standard</p><p className="text-xs text-slate-600 mt-1">Course fees apply. Payment must be verified before approval.</p>
        </div>
        <div className={`border p-3 ${pathway === "financial_aid" ? "border-[#D4AF37] bg-[#FFD700]/10" : "border-[#E5E7EB]"}`}>
          <p className="font-bold text-sm text-slate-900">Financial aid</p><p className="text-xs text-slate-600 mt-1">Supporting authority letter and administrator review required.</p>
        </div>
        <div className={`border p-3 ${pathway === "disability_support" ? "border-[#D4AF37] bg-[#FFD700]/10" : "border-[#E5E7EB]"}`}>
          <p className="font-bold text-sm text-slate-900">Disability support</p><p className="text-xs text-slate-600 mt-1">Confidential application for free study and certification, subject to approval.</p>
        </div>
      </div>

      <form onSubmit={submitApplication} className="space-y-3">
        <label className="block text-sm font-semibold text-slate-700">Course
          <select required value={courseId} onChange={e => setCourseId(e.target.value)} className="mt-1 w-full border border-slate-300 bg-white p-3 text-slate-900">
            {courses.length === 0 && <option value="">No published courses currently open</option>}
            {courses.map(course => <option key={course.course_id} value={course.course_id}>{course.title}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold text-slate-700">Registration pathway
          <select value={pathway} onChange={e => { setPathway(e.target.value as AdmissionApplication["pathway"]); setAuthority(""); setLetterReference(""); setAccommodation(""); if (e.target.value !== "financial_aid") setCampaignCode(""); else if (initialCampaignCode) setCampaignCode(initialCampaignCode); }} className="mt-1 w-full border border-slate-300 bg-white p-3 text-slate-900">
            <option value="standard">Standard registration — paid</option>
            <option value="financial_aid">Financial aid / sponsorship — review required</option>
            <option value="disability_support">Disability support — confidential review</option>
          </select>
        </label>

        {pathway === "financial_aid" && (
          <div className="border border-[#D4AF37] bg-[#FFD700]/10 p-3 space-y-3">
            <p className="text-sm font-bold text-slate-900">Supporting letter details</p>
            <label className="block text-sm font-semibold text-slate-700">Issuing authority
              <select required value={authority} onChange={e => setAuthority(e.target.value)} className="mt-1 w-full border border-slate-300 bg-white p-3 text-slate-900">
                <option value="">Select authority</option>
                {["Area Chief","Assistant Chief","Mosque Imam","Pastor","County Commissioner","County Commander","OScPd","Other accepted authority"].map(item => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <label className="block text-sm font-semibold text-slate-700">Letter reference / identifying details
              <input required minLength={4} maxLength={160} value={letterReference} onChange={e => setLetterReference(e.target.value)} className="mt-1 w-full border border-slate-300 p-3 text-slate-900" placeholder="Enter the letter reference"/>
            </label>
            <label className="block text-sm font-semibold text-slate-700">Campaign code (optional)
              <input value={campaignCode} onChange={e => setCampaignCode(e.target.value.toUpperCase().slice(0,20))} maxLength={20} className="mt-1 w-full border border-slate-300 bg-white p-3 text-slate-900" placeholder="CRIMIDEC26"/>
            </label>
            {campaignCode === "CRIMIDEC26" && <p className="text-xs text-slate-600">This campaign has a maximum of 10 awards. Entering the code does not guarantee a place; an administrator must approve and allocate an available slot.</p>}
            <p className="text-xs text-slate-600">This form records the letter details only. Secure document upload is not enabled yet; do not paste identity numbers or sensitive documents here. The Academy may request the letter through a secure channel.</p>
          </div>
        )}

        {pathway === "disability_support" && (
          <div className="border border-[#D4AF37] bg-[#FFD700]/10 p-3 space-y-2">
            <p className="text-sm font-bold text-slate-900">Private learning accommodation request (optional)</p>
            <textarea maxLength={1500} value={accommodation} onChange={e => setAccommodation(e.target.value)} className="w-full border border-slate-300 bg-white p-3 text-sm text-slate-900" rows={3} placeholder="Describe only the learning adjustment you need. Do not include a diagnosis or medical history."/>
            <p className="text-xs text-slate-600">Only information needed to consider a learning adjustment should be supplied. Disability support is free only after approval; the request is kept within authorised review.</p>
          </div>
        )}

        <label className="block text-sm font-semibold text-slate-700">Additional statement (optional)
          <textarea maxLength={3000} value={statement} onChange={e => setStatement(e.target.value)} className="mt-1 w-full border border-slate-300 p-3 text-sm text-slate-900" rows={3} placeholder="Add relevant information for the admissions reviewer."/>
        </label>
        <label className="flex items-start gap-2 text-xs text-slate-700">
          <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} required className="mt-0.5"/>
          <span>I confirm that the information supplied is accurate and understand that this application is subject to review. No fee waiver or enrolment is granted until written approval.</span>
        </label>
        <button type="submit" disabled={busy || !courseId || courses.length === 0} className="w-full bg-[#009EDB] px-5 py-3 text-sm font-bold text-white disabled:opacity-50">
          {busy ? "Submitting application…" : "Submit admission application"}
        </button>
      </form>

      {error && <p role="alert" className="border border-red-300 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {message && <p role="status" className="border border-[#D4AF37] bg-[#FFD700]/20 p-3 text-sm text-slate-800">{message}</p>}

      <div className="border-t border-[#E5E7EB] pt-4 space-y-2">
        <h3 className="font-bold text-slate-900">Your admission applications</h3>
        {applications.length === 0 ? <p className="text-sm text-slate-500">No admission applications have been submitted from this account.</p> : applications.map(app => (
          <div key={app.application_id} className="flex flex-col gap-1 border border-[#E5E7EB] p-3 sm:flex-row sm:items-center sm:justify-between">
            <div><p className="text-sm font-semibold text-slate-900">{app.course_title}</p><p className="text-xs text-slate-500">{pathwayLabels[app.pathway]} · {new Date(app.submitted_at).toLocaleDateString()}</p></div>
            <div className="text-left sm:text-right">
              <p className="text-sm font-bold text-[#009EDB]">{applicationStatusLabels[app.status] || app.status}</p>
              {app.pathway === "standard" && <p className="text-xs text-slate-500">Payment: {app.payment_status.replaceAll("_", " ")}</p>}
              {app.pathway === "financial_aid" && app.status === "approved" && <p className="text-xs text-slate-600">{app.aid_award_type === "partial" ? `Partial support · Tuition KSh ${app.approved_tuition_fee_kes} · Certificate KSh ${app.approved_certificate_fee_kes}` : "Full financial support approved"}</p>}
              {app.campaign_code === "CRIMIDEC26" && <p className="text-xs text-[#D4AF37]">{app.campaign_award_slot ? `CRIMIDEC26 award place #${app.campaign_award_slot} allocated` : "CRIMIDEC26 place not yet allocated"}</p>}
              {app.pathway === "disability_support" && app.status === "approved" && <p className="text-xs text-slate-600">Free study and certification approved</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
