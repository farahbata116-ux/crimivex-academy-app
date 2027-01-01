import React, { useEffect, useState } from 'react';
import { 
  AcademyTab, 
  Course, 
  CaseFile, 
  CadetProfile, 
  Suspect,
  FinancialStatusCategory
} from './types';
import { 
  INITIAL_CADET_PROFILE, 
  ACADEMY_COURSES, 
  COLD_CASES, 
  UPCOMING_WORKSHOPS 
} from './data/academyData';
import { Header, ThemeMode } from './components/Header';
import { CoursesView } from './components/CoursesView';
import { ForensicLabView } from './components/ForensicLabView';
import { ColdCasesView } from './components/ColdCasesView';
import { VeritasAIWorkspace } from './components/VeritasAIWorkspace';
import { WorkshopsView } from './components/WorkshopsView';
import { UserRole } from './types';
import { InstructorDashboardView } from './components/InstructorDashboardView';
import { AboutView } from './components/AboutView';
import { AdmissionAidView } from './components/AdmissionAidView';
import { VerifyCertificateView } from './components/VerifyCertificateView';
import { ContactView } from './components/ContactView';
import { FaqSection } from './components/FaqSection';
import { AcademyDictionaryView } from './components/AcademyDictionaryView';
import { PublicHomepageView } from './components/PublicHomepageView';
import { StudentSuccessNewsView } from './components/StudentSuccessNewsView';
import { SecurityPrivacyView } from './components/SecurityPrivacyView';
import { RegistrationModal } from './components/RegistrationModal';
import { PromoCampaignLanding } from './components/PromoCampaignLanding';
import { SponsorshipAdminView } from './components/SponsorshipAdminView';
import { EnrollmentCheckoutModal } from './components/EnrollmentCheckoutModal';
import { FinancialAidModal } from './components/FinancialAidModal';
import { MobileAppModal } from './components/MobileAppModal';
import { LawfulNoticeBanner } from './components/LawfulNoticeBanner';
import { TinyFishDashboard } from './components/TinyFishDashboard';
import { PublisherView } from './components/PublisherView';
import { PublicationsView } from './components/PublicationsView';
import { Shield, Sparkles, Smartphone, Monitor } from 'lucide-react';
import { AccountAccessView } from './components/AccountAccessView';
import { RoleManagementPanel } from './components/RoleManagementPanel';
import { SupportInboxPanel } from './components/SupportInboxPanel';
import { FounderGovernancePanel } from './components/FounderGovernancePanel';
import { EmailRetryQueuePanel } from './components/EmailRetryQueuePanel';
import { EnrollmentRequestsPanel } from './components/EnrollmentRequestsPanel';
import { FounderCertificateReviewPanel } from './components/FounderCertificateReviewPanel';
import { authClient } from './lib/authClient';
import { FinalAssessmentPanel } from './components/FinalAssessmentPanel';

export default function App() {
  const [activeTab, setActiveTab] = useState<AcademyTab>(() => window.location.pathname === '/register' ? 'account-access' : 'home');
  const [userRole, setUserRole] = useState<UserRole>('student');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [cadet, setCadet] = useState<CadetProfile>(INITIAL_CADET_PROFILE);
  const [courses, setCourses] = useState<Course[]>(ACADEMY_COURSES);
  const [cases, setCases] = useState<CaseFile[]>(COLD_CASES);
  const [interrogationTarget, setInterrogationTarget] = useState<{ suspect: Suspect; caseFile: CaseFile } | null>(null);
  const [isGeneratingAiCase, setIsGeneratingAiCase] = useState<boolean>(false);
  const [veritasInitialContext, setVeritasInitialContext] = useState<any>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const resetLearnerData = () => {
    setCourses(ACADEMY_COURSES.map(course => ({
      ...course,
      isEnrolled: false,
      enrollmentStatus: undefined,
      progressPercent: 0,
      modules: course.modules.map(module => ({
        ...module,
        lessons: module.lessons.map(lesson => ({ ...lesson, isCompleted: false }))
      }))
    })));
    setCadet(INITIAL_CADET_PROFILE);
  };

  useEffect(() => {
    let cancelled = false;
    const syncRole = async () => {
      if (!cancelled) resetLearnerData();
      if (!authClient) {
        if (!cancelled) { setIsAuthenticated(false); setUserRole('student'); resetLearnerData(); }
        return;
      }
      try {
        const sessionResult = await authClient.getSession({ query: {} });
        if (cancelled) return;
        if (!sessionResult.data?.user) {
          setIsAuthenticated(false);
          setUserRole('student');
          resetLearnerData();
          return;
        }
        const tokenResult = await authClient.token({ query: {} });
        const token = tokenResult.data?.token;
        if (!token) {
          setIsAuthenticated(false);
          setUserRole('student');
          resetLearnerData();
          return;
        }
        const response = await fetch('/api/academy/me', {
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store'
        });
        const body = await response.json().catch(() => ({}));
        if (cancelled) return;
        const allowedRoles: UserRole[] = ['student', 'instructor', 'examiner', 'lab_technician', 'administrator'];
        const role = body?.profile?.role as UserRole | undefined;
        if (!response.ok || !role || !allowedRoles.includes(role)) {
          setIsAuthenticated(false);
          setUserRole('student');
          resetLearnerData();
          return;
        }
        setUserRole(role);
        setIsAuthenticated(true);
        if (role !== 'student') resetLearnerData();
        if (role === 'student') {
          try {
            const [enrollmentResponse, progressResponse] = await Promise.all([
              fetch('/api/academy/enrollments', { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' }),
              fetch('/api/academy/progress', { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' })
            ]);
            const enrollmentBody = await enrollmentResponse.json().catch(() => ({}));
            const progressBody = await progressResponse.json().catch(() => ({}));
            if (!cancelled && enrollmentResponse.ok && progressResponse.ok) {
              const enrollments = enrollmentBody.enrollments || [];
              const progress = progressBody.progress || [];
              setCourses(current => current.map(course => {
                const enrollment = enrollments.find((item: any) => item.course_id === course.id);
                const completedIds = new Set(progress.filter((item: any) => item.course_id === course.id && item.completed).map((item: any) => item.lesson_id));
                const modules = course.modules.map(module => ({
                  ...module,
                  lessons: module.lessons.map(lesson => ({ ...lesson, isCompleted: completedIds.has(lesson.id) }))
                }));
                const totalLessons = modules.reduce((sum, module) => sum + module.lessons.length, 0);
                const completedLessons = modules.reduce((sum, module) => sum + module.lessons.filter(lesson => lesson.isCompleted).length, 0);
                const status = enrollment?.enrollment_status;
                return {
                  ...course,
                  enrollmentStatus: status,
                  isEnrolled: status === 'active' || status === 'completed',
                  modules,
                  progressPercent: totalLessons > 0 ? Math.round(completedLessons / totalLessons * 100) : 0
                };
              }));
              setCadet(current => ({ ...current, completedLessonsCount: progress.filter((item: any) => item.completed).length }));
            }
          } catch {
            // Authentication remains valid even if the learner data service is temporarily unavailable.
          }
        }
      } catch {
        if (!cancelled) {
          setIsAuthenticated(false);
          setUserRole('student');
          resetLearnerData();
        }
      }
    };
    const handleAuthUpdated = () => { void syncRole(); };
    window.addEventListener('crimivex-auth-updated', handleAuthUpdated);
    void syncRole();
    return () => {
      cancelled = true;
      window.removeEventListener('crimivex-auth-updated', handleAuthUpdated);
    };
  }, []);

  // Modal States
  const isPromoCampaign = new URLSearchParams(window.location.search).get('promo')?.trim().toUpperCase() === 'CRIMIDEC26';
  const [isRegistrationOpen, setIsRegistrationOpen] = useState<boolean>(false);
  const [isMobileAppModalOpen, setIsMobileAppModalOpen] = useState<boolean>(false);
  const [isMobileSimulator, setIsMobileSimulator] = useState<boolean>(false);
  const [selectedCourseForEnrollment, setSelectedCourseForEnrollment] = useState<Course | null>(null);
  const [selectedCourseForFinancialAid, setSelectedCourseForFinancialAid] = useState<Course | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Enrollment requests are persisted as pending. They never grant access or collect payment.
  const handleConfirmEnrollment = async (courseId: string, withCertificate: boolean, _isFreeAid: boolean) => {
    if (!isAuthenticated || !authClient) {
      setSelectedCourseForEnrollment(null);
      setActiveTab('account-access');
      showToast('Sign in with your Academy student account before requesting enrollment.');
      return;
    }
    try {
      const tokenResult = await authClient.token({ query: {} });
      const token = tokenResult.data?.token;
      if (!token) throw new Error('Your Academy session token is unavailable.');
      const response = await fetch('/api/academy/enrollments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ courseId, withCertificate }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || 'Enrollment request could not be saved.');
      setCourses(current => current.map(course => course.id === courseId ? {
        ...course,
        enrollmentStatus: body.enrollment.enrollment_status,
        isEnrolled: body.accessGranted === true
      } : course));
      setSelectedCourseForEnrollment(null);
      showToast(body.message || 'Enrollment request saved as pending manual review.');
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Enrollment request failed. Please retry.');
    }
  };

  // Handle Financial Aid Sponsorship Request
  const handleApplyAid = (
    courseId: string,
    status: FinancialStatusCategory,
    _docName: string,
    _docType: string,
    reason: string
  ) => {
    // A front-end request is not an approval. Do not unlock courses or mark documents verified.
    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId
          ? { ...c, financialAidStatus: 'pending', financialAidReason: reason }
          : c
      )
    );

    setCadet((prev) => ({
      ...prev,
      financialStatus: status,
      recentActivity: [
        {
          id: `act-${Date.now()}`,
          action: 'Submitted a financial-assistance request for review',
          timestamp: 'Just now',
          xpGained: 0,
        },
        ...prev.recentActivity,
      ],
    }));

    showToast('Assistance request noted in this session — pending manual review. No waiver or course access has been granted.');
  };

  // Handle lesson completion & XP award. Progress is derived from completed lessons,
  // not an arbitrary fixed increment, and repeat submissions do not award XP twice.
  const handleCompleteLesson = async (courseId: string, lessonId: string, answerIndex: number | null) => {
    const course = courses.find((item) => item.id === courseId);
    const targetLesson = course?.modules.flatMap((module) => module.lessons).find((lesson) => lesson.id === lessonId);
    if (!course || !targetLesson || targetLesson.isCompleted) return;
    if (!isAuthenticated || !authClient) {
      showToast('Sign in to save lesson progress.');
      return;
    }
    try {
      const tokenResult = await authClient.token({ query: {} });
      const token = tokenResult.data?.token;
      if (!token) throw new Error('Your Academy session token is unavailable.');
      const response = await fetch('/api/academy/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ courseId, lessonId, completed: true, answerIndex }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || 'Lesson progress could not be saved.');
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Lesson progress could not be saved.');
      return;
    }

    const xpEarned = 150;
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id !== courseId) return c;
        const updatedModules = c.modules.map((m) => ({
          ...m,
          lessons: m.lessons.map((l) => (l.id === lessonId ? { ...l, isCompleted: true } : l)),
        }));
        const totalLessons = updatedModules.reduce((total, module) => total + module.lessons.length, 0);
        const completedLessons = updatedModules.reduce(
          (total, module) => total + module.lessons.filter((lesson) => lesson.isCompleted).length,
          0
        );
        const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
        return { ...c, modules: updatedModules, progressPercent };
      })
    );

    setCadet((prev) => {
      const newXp = prev.xp + xpEarned;
      let newLevel = prev.level;
      let newNextRankXp = prev.nextRankXp;
      while (newXp >= newNextRankXp) {
        newLevel += 1;
        newNextRankXp += 2500;
      }

      showToast(`🎉 Lesson Completed! +${xpEarned} XP Earned.`);

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        nextRankXp: newNextRankXp,
        completedLessonsCount: prev.completedLessonsCount + 1,
        recentActivity: [
          {
            id: `act-${Date.now()}`,
            action: `Completed lesson in ${course.title}`,
            timestamp: 'Just now',
            xpGained: xpEarned,
          },
          ...prev.recentActivity,
        ],
      };
    });
  };

  // Handle Cold Case solution deduction
  const handleSolveCase = (caseId: string, isCorrect: boolean, selectedIndex: number) => {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id === caseId) {
          return {
            ...c,
            status: isCorrect ? 'Solved' : 'Open Cold Case',
            solutionSubmitted: true,
            userAnswerIndex: selectedIndex,
            isCorrect,
          };
        }
        return c;
      })
    );

    if (isCorrect) {
      setCadet((prev) => ({
        ...prev,
        xp: prev.xp + 500,
        solvedCasesCount: prev.solvedCasesCount + 1,
        recentActivity: [
          {
            id: `act-${Date.now()}`,
            action: `Solved Case File #${caseId}`,
            timestamp: 'Just now',
            xpGained: 500,
          },
          ...prev.recentActivity,
        ],
      }));
      showToast('🏆 Case Solved! +500 XP & Investigator Merit Awarded.');
    } else {
      showToast('❌ Incorrect deduction. Re-evaluate evidence items & suspect statements.');
    }
  };

  // Open suspect interrogation in Crimivex AI tab
  const handleOpenInterrogation = (suspect: Suspect, caseFile: CaseFile) => {
    setInterrogationTarget({ suspect, caseFile });
    setActiveTab('crimivex-ai');
  };

  // Generate dynamic case using Gemini backend
  const handleGenerateAiCase = async (difficulty: string, track: string) => {
    setIsGeneratingAiCase(true);
    try {
      const res = await fetch('/api/ai/generate-case', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ difficulty, track }),
      });

      const data = await res.json();
      if (res.ok && data.caseData && data.caseData.title) {
        const newCase: CaseFile = {
          ...data.caseData,
          status: 'Open Cold Case',
          coverImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
        };
        setCases((prev) => [newCase, ...prev]);
        showToast(`✨ VERITAS AI generated a new training case: ${newCase.title}`);
      } else {
        showToast(`Error generating case: ${data.error || 'Server error'}`);
      }
    } catch (e: any) {
      showToast(`Error: ${e.message}`);
    } finally {
      setIsGeneratingAiCase(false);
    }
  };

  if (isPromoCampaign) {
    return (
      <div className="min-h-screen bg-[#080d14]">
        <PromoCampaignLanding onApply={() => setIsRegistrationOpen(true)} />
        <RegistrationModal
          isOpen={isRegistrationOpen}
          onClose={() => setIsRegistrationOpen(false)}
        />
      </div>
    );
  }

  return (
    <div className={`min-h-screen font-sans flex flex-col justify-between transition-colors duration-200 ${
      themeMode === 'light'
        ? 'bg-white text-slate-900 selection:bg-[#009EDB] selection:text-white'
        : 'bg-[#0A0A0A] text-zinc-100 selection:bg-[#009EDB] selection:text-white'
    }`}>
      
      <div>
        {/* Toast Alert Banner */}
        {toastMessage && (
          <div className="fixed top-24 right-6 z-50 bg-cyan-500 text-black px-6 py-3 shadow-2xl font-black text-xs uppercase tracking-widest flex items-center space-x-3 border border-black/20 animate-bounce">
            <Sparkles className="w-4 h-4 fill-black" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Main Header */}
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          userRole={userRole}
          isAuthenticated={isAuthenticated}
          themeMode={themeMode}
          setThemeMode={setThemeMode}
          onOpenMobileApp={() => setIsMobileAppModalOpen(true)}
          isMobileSimulatorActive={isMobileSimulator}
        />

        {/* Lawful Notice Banner */}
        <LawfulNoticeBanner />

        {/* Primary Main Content Area */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === 'home' && (
            <PublicHomepageView
              courses={courses}
              onNavigateTab={setActiveTab}
              onOpenRegister={() => setIsRegistrationOpen(true)}
              onSelectCourseEnroll={(course) => setSelectedCourseForEnrollment(course)}
              onSelectCourseAid={(course) => setSelectedCourseForFinancialAid(course)}
            />
          )}

          {activeTab === 'courses' && (
            <CoursesView
              courses={courses}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              cadet={cadet}
              onCompleteLesson={handleCompleteLesson}
              onEnrollClick={(course) => setSelectedCourseForEnrollment(course)}
              onFinancialAidClick={(course) => setSelectedCourseForFinancialAid(course)}
              onOpenRegistration={() => setIsRegistrationOpen(true)}
              setActiveTab={setActiveTab}
              onOpenVeritasContext={(context) => { setVeritasInitialContext(context); setActiveTab('crimivex-ai'); }}
            />
          )}

          {activeTab === 'account-access' && <AccountAccessView />}

          {activeTab === 'about' && <AboutView />}

          {activeTab === 'admission-aid' && (
            <AdmissionAidView
              cadet={cadet}
              courses={courses}
              onOpenFinancialAid={(course) => setSelectedCourseForFinancialAid(course)}
              onOpenEnrollment={(course) => setSelectedCourseForEnrollment(course)}
              onOpenRegistration={() => setIsRegistrationOpen(true)}
            />
          )}

          {activeTab === 'success-news' && <StudentSuccessNewsView />}

          {activeTab === 'verify-cert' && <VerifyCertificateView />}

          {activeTab === 'faq' && <FaqSection />}

          {activeTab === 'dictionary' && <AcademyDictionaryView />}

          {activeTab === 'contact' && <ContactView />}

          {activeTab === 'security-privacy' && (
            <SecurityPrivacyView cadet={cadet} courses={courses} />
          )}

          {activeTab === 'forensic-lab' && <ForensicLabView />}

          {activeTab === 'cold-cases' && (
            <ColdCasesView
              cases={cases}
              searchQuery={searchQuery}
              onSolveCase={handleSolveCase}
              onOpenInterrogation={handleOpenInterrogation}
              onGenerateAiCase={handleGenerateAiCase}
              isGeneratingAiCase={isGeneratingAiCase}
            />
          )}

          {activeTab === 'crimivex-ai' && (
            <VeritasAIWorkspace initialInterrogationTarget={interrogationTarget} initialContext={veritasInitialContext} />
          )}

          {activeTab === 'cadet-dossier' && isAuthenticated && userRole === 'student' && (
            <section className="max-w-5xl mx-auto border border-[#009EDB]/30 bg-white p-6 space-y-5">
              <div><p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">CRIMIVEX Academy • Student record</p><h2 className="text-xl font-black text-[#009EDB]">LEARNER DASHBOARD</h2><p className="mt-1 text-sm text-slate-600">Your enrollment and completed lesson records are retrieved from the Academy database.</p></div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="border border-slate-200 p-4"><p className="text-xs uppercase text-slate-500">Active courses</p><p className="text-2xl font-black text-[#009EDB]">{courses.filter(course => course.enrollmentStatus === 'active' || course.enrollmentStatus === 'completed').length}</p></div>
                <div className="border border-slate-200 p-4"><p className="text-xs uppercase text-slate-500">Pending requests</p><p className="text-2xl font-black text-[#D4AF37]">{courses.filter(course => course.enrollmentStatus === 'pending').length}</p></div>
                <div className="border border-slate-200 p-4"><p className="text-xs uppercase text-slate-500">Completed lessons</p><p className="text-2xl font-black text-[#009EDB]">{courses.reduce((sum, course) => sum + course.modules.reduce((count, module) => count + module.lessons.filter(lesson => lesson.isCompleted).length, 0), 0)}</p></div>
              </div>
              <div className="space-y-3">{courses.filter(course => course.enrollmentStatus || course.isEnrolled).map(course => (
                <article key={course.id} className="border border-slate-200 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-bold text-slate-900">{course.title}</h3><span className="bg-[#E5E7EB] px-2 py-1 text-xs font-bold text-slate-700">{course.enrollmentStatus || 'active'}</span></div>
                  <p className="mt-1 text-xs text-slate-600">{course.progressPercent || 0}% lesson progress</p>
                  <div className="mt-2 h-2 overflow-hidden rounded bg-slate-100"><div className="h-full bg-[#009EDB]" style={{ width: (course.progressPercent || 0) + '%' }}/></div>
                  {course.enrollmentStatus === 'pending' && <p className="mt-2 text-xs text-amber-800">Awaiting manual payment or financial-aid verification. Course access is not yet granted.</p>}
                  {(course.enrollmentStatus === 'active' || course.enrollmentStatus === 'completed') && course.progressPercent === 100 && <FinalAssessmentPanel courseId={course.id} />}
                </article>
              ))}</div>
              {courses.every(course => !course.enrollmentStatus && !course.isEnrolled) && <p className="border border-slate-200 p-4 text-sm text-slate-600">No course enrollment requests or active courses are recorded yet. Open the course catalogue to request enrollment in an available published course.</p>}
              <p className="text-xs text-slate-500">Assessment attempts, final completion and certificate issuance remain separate controlled workflows and are not counted here.</p>
            </section>
          )}

          {activeTab === 'instructor-dashboard' && (userRole === 'instructor' || userRole === 'administrator') && (
            <InstructorDashboardView
              courses={courses}
              onAddCourse={(newC) => setCourses([newC, ...courses])}
            />
          )}

          {activeTab === 'tinyfish-dashboard' && userRole === 'administrator' && <TinyFishDashboard />}

          {activeTab === 'publications' && <PublicationsView />}

          {activeTab === 'publisher' && (userRole === 'instructor' || userRole === 'administrator') && <PublisherView />}

          {activeTab === 'publisher' && userRole !== 'instructor' && userRole !== 'administrator' && <div className='rounded border border-[#D4AF37] bg-[#FFD700]/20 p-6 text-sm text-slate-900'>Publisher access is intended for authorised editorial and administration staff.</div>}

          {activeTab === 'admin-dashboard' && userRole === 'administrator' && (
            <div className="space-y-8"><SponsorshipAdminView /><RoleManagementPanel /><SupportInboxPanel /><EmailRetryQueuePanel /><EnrollmentRequestsPanel /><FounderCertificateReviewPanel /><FounderGovernancePanel /></div>
          )}

          {activeTab === 'admin-dashboard' && userRole !== 'administrator' && <div className="border border-[#D4AF37] bg-[#FFD700]/20 p-6 text-sm text-slate-900">Administrator access is restricted to an authenticated Academy administrator.</div>}

          {activeTab === 'workshops' && (
            <WorkshopsView workshops={UPCOMING_WORKSHOPS} />
          )}
        </main>
      </div>

      {/* Modals */}
      <RegistrationModal
        isOpen={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
      />

      <EnrollmentCheckoutModal
        isOpen={!!selectedCourseForEnrollment}
        onClose={() => setSelectedCourseForEnrollment(null)}
        course={selectedCourseForEnrollment}
        cadet={cadet}
        onConfirmEnrollment={handleConfirmEnrollment}
        onOpenFinancialAid={() => {
          setSelectedCourseForFinancialAid(selectedCourseForEnrollment);
          setSelectedCourseForEnrollment(null);
        }}
      />

      <FinancialAidModal
        isOpen={!!selectedCourseForFinancialAid}
        onClose={() => setSelectedCourseForFinancialAid(null)}
        course={selectedCourseForFinancialAid}
        cadet={cadet}
        onApplyAid={handleApplyAid}
      />

      <MobileAppModal
        isOpen={isMobileAppModalOpen}
        onClose={() => setIsMobileAppModalOpen(false)}
      />

      {/* Ticker & Disclaimer Footer */}
      <footer className="bg-[#009EDB] py-3 overflow-hidden border-t border-white/10 select-none">
        <div className="flex whitespace-nowrap text-white font-black text-xs uppercase tracking-wider space-x-8 animate-pulse">
          <span className="flex items-center space-x-2">
            <Shield className="w-4 h-4" />
            <span>CRIMIVEX ACADEMY • FOUNDER & INSTRUCTOR: FARAH ABDI HASSAN</span>
          </span>
          <span>•</span>
          <span>MAIN COURSE: CRIM101 – INTRODUCTION TO CRIMINOLOGY AND CRIMINAL JUSTICE</span>
          <span>•</span>
          <span>REGISTRATION: FREE | COURSE TUITION: KSH 3,000 | CERTIFICATE: KSH 2,000</span>
          <span>•</span>
          <span>FINANCIAL ASSISTANCE REQUESTS SUBJECT TO ELIGIBILITY REVIEW AND WRITTEN CONFIRMATION</span>
          <span>•</span>
          <span>VERITAS • SCIENTIA • JUSTITIA</span>
        </div>
      </footer>
    </div>
  );
}