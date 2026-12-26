import React, { useEffect, useState } from "react";

type Staff = { user_id: string; display_name: string; email: string; role: string };
type Course = { course_id: string; title: string };
type Assignment = { user_id: string; display_name: string; email: string; course_id: string; course_title: string; staff_role: string; is_active: boolean; assigned_at: string };

export const CourseStaffAdminView: React.FC = () => {
  const [staff, setStaff] = useState<Staff[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [userId, setUserId] = useState("");
  const [courseId, setCourseId] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const load = async () => {
    const response = await fetch("/api/admin/course-staff", { credentials: "same-origin", cache: "no-store" });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || "Could not load course staff.");
    setStaff(body.staff || []); setCourses(body.courses || []); setAssignments(body.assignments || []);
    if (!userId && body.staff?.[0]) setUserId(body.staff[0].user_id);
    if (!courseId && body.courses?.[0]) setCourseId(body.courses[0].course_id);
  };

  useEffect(() => { void load().catch(e => setError(e.message || "Course staff service unavailable.")); }, []);

  const changeAssignment = async (method: "POST" | "DELETE", user: string, course: string, role: string) => {
    setBusy(true); setError(""); setMessage("");
    try {
      const response = await fetch("/api/admin/course-staff", {
        method, credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user, courseId: course, staffRole: role }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Course assignment could not be saved.");
      setMessage(method === "POST" ? "Course staff access assigned." : "Course staff access deactivated.");
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Course assignment could not be saved.");
    } finally { setBusy(false); }
  };

  const selected = staff.find(item => item.user_id === userId);

  return (
    <section className="border border-[#009EDB]/30 bg-white p-5 space-y-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#009EDB]">Access control</p>
        <h2 className="text-xl font-black text-slate-900">Assign instructors and examiners to courses</h2>
        <p className="text-sm text-slate-600">Staff can review written assessments only for courses to which an administrator has assigned them. Administrators retain full review access.</p>
      </div>
      {error && <p role="alert" className="border border-red-300 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {message && <p role="status" className="border border-[#D4AF37] bg-[#FFD700]/20 p-3 text-sm text-slate-800">{message}</p>}
      {staff.length === 0 ? <p className="text-sm text-slate-500">No active instructor, examiner or lab-technician profiles are available to assign yet.</p> : (
        <div className="grid gap-3 md:grid-cols-[1fr_1fr_auto] md:items-end">
          <label className="block text-xs font-semibold text-slate-700">Staff account
            <select value={userId} onChange={e => setUserId(e.target.value)} className="mt-1 w-full border border-slate-300 bg-white p-3 text-sm text-slate-900">
              {staff.map(item => <option key={item.user_id} value={item.user_id}>{item.display_name} · {item.email} · {item.role.replaceAll("_"," ")}</option>)}
            </select>
          </label>
          <label className="block text-xs font-semibold text-slate-700">Course
            <select value={courseId} onChange={e => setCourseId(e.target.value)} className="mt-1 w-full border border-slate-300 bg-white p-3 text-sm text-slate-900">
              {courses.map(item => <option key={item.course_id} value={item.course_id}>{item.title}</option>)}
            </select>
          </label>
          <button disabled={busy || !selected || !courseId} onClick={() => selected && void changeAssignment("POST", selected.user_id, courseId, selected.role)} className="bg-[#009EDB] px-5 py-3 text-sm font-bold text-white disabled:opacity-50">{busy ? "Saving…" : "Assign course"}</button>
        </div>
      )}
      <div className="space-y-2">
        <h3 className="text-sm font-bold text-slate-900">Current course assignments</h3>
        {assignments.length === 0 ? <p className="text-xs text-slate-500">No course-level staff assignments have been made.</p> : assignments.map(item => (
          <div key={item.user_id + item.course_id + item.staff_role} className="flex flex-col gap-2 border border-[#E5E7EB] p-3 sm:flex-row sm:items-center sm:justify-between">
            <div><p className="text-sm font-semibold text-slate-900">{item.display_name} · {item.course_title}</p><p className="text-xs text-slate-500">{item.email} · {item.staff_role.replaceAll("_"," ")} · {item.is_active ? "Active" : "Inactive"}</p></div>
            {item.is_active && <button disabled={busy} onClick={() => void changeAssignment("DELETE", item.user_id, item.course_id, item.staff_role)} className="border border-red-300 px-3 py-2 text-xs font-bold text-red-700 disabled:opacity-50">Deactivate access</button>}
          </div>
        ))}
      </div>
    </section>
  );
};
