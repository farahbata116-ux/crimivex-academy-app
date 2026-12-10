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
  CADET_BADGES, 
  UPCOMING_WORKSHOPS 
} from './data/academyData';
import { Header, ThemeMode } from './components/Header';
import { CoursesView } from './components/CoursesView';
import { ForensicLabView } from './components/ForensicLabView';
import { ColdCasesView } from './components/ColdCasesView';
import { CrimivexAIView } from './components/CrimivexAIView';
import { CadetDossierView } from './components/CadetDossierView';
import { WorkshopsView } from './components/WorkshopsView';
import { InstructorDashboardView } from './components/InstructorDashboardView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { AboutView } from './components/AboutView';
import { AdmissionAidView } from './components/AdmissionAidView';
import { VerifyCertificateView } from './components/VerifyCertificateView';
import { ContactView } from './components/ContactView';
import { PublicHomepageView } from './components/PublicHomepageView';
import { StudentSuccessNewsView } from './components/StudentSuccessNewsView';
import { SecurityPrivacyView } from './components/SecurityPrivacyView';
import { PublicationsView } from './components/PublicationsView';
import { RegistrationModal } from './components/RegistrationModal';
import { PromoCampaignLanding } from './components/PromoCampaignLanding';
import { SponsorshipAdminView } from './components/SponsorshipAdminView';
import { EnrollmentCheckoutModal } from './components/EnrollmentCheckoutModal';
import { FinancialAidModal } from './components/FinancialAidModal';
import { MobileAppModal } from './components/MobileAppModal';
import { LawfulNoticeBanner } from './components/LawfulNoticeBanner';
import { LearnerAccessModal } from './components/LearnerAccessModal';
import { authClient } from './auth-client';
import { Shield, Sparkles, Smartphone, Monitor } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<AcademyTab>('home');
  const [isLearnerAccessOpen, setIsLearnerAccessOpen] = useState(false);
  const [learnerSessionUser, setLearnerSessionUser] = useState<{ id: string; email: string; name: string } | null>(null);
  const [learnerProfile, setLearnerProfile] = useState<{ user_id: string; display_name: string; badge_number: string; financial_status: string; role: string } | null>(null);
  const [themeMode, setThemeMode] = useState<ThemeMode>('dark');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [cadet, setCadet] = useState<CadetProfile>(INITIAL_CADET_PROFILE);
  const [courses, setCourses] = useState<Course[]>(ACADEMY_COURSES);
  const [cases, setCases] = useState<CaseFile[]>(COLD_CASES);
  const [interrogationTarget, setInterrogationTarget] = useState<{ suspect: Suspect; caseFile: CaseFile } | null>(null);
  const [isGeneratingAiCase, setIsGeneratingAiCase] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modal States
  const isPromoCampaign = new URLSearchParams(window.location.search).get('promo')?.trim().toUpperCase() === 'CRIMIDEC26';
  const [isRegistrationOpen, setIsRegistrationOpen] = useState<boolean>(false);
  const [isMobileAppModalOpen, setIsMobileAppModalOpen] = useState<boolean>(false);
  const [isMobileSimulator, setIsMobileSimulator] = useState<boolean>(false);
  const [selectedCourseForEnrollment, setSelectedCourseForEnrollment] = useState<Course | null>(null);
  const [selectedCourseForFinancialAid, setSelectedCourseForFinancialAid] = useState<Course | null>(null);

  const loadLearnerRecords = async (token: string) => {
    const [enrolmentsResponse, progressResponse] = await Promise.all([
      fetch('/api/learner/enrolments', { headers: { Authorization: `Bearer ${token}` } }),
      fetch('/api/learner/progress', { headers: { Authorization: `Bearer ${token}` } }),
    ]);
    const enrolmentsResult = enrolmentsResponse.ok ? await enrolmentsResponse.json() : { enrolments: [] };
    const progressResult = progressResponse.ok ? await progressResponse.json() : { progress: [] };
    const savedEnrolments = Array.isArray(enrolmentsResult.enrolments) ? enrolmentsResult.enrolments : [];
    const savedProgress = Array.isArray(progressResult.progress) ? progressResult.progress : [];
    const savedXp = savedProgress.reduce((total: number, item: { xp_awarded?: number }) => total + (Number(item.xp_awarded) || 0), 0);

    setCourses((previous) => previous.map((course) => {
      const enrolment = savedEnrolments.find((item: { course_id: string; status: string }) =>
        item.course_id === course.id && ['enrolled', 'completed'].includes(item.status)
      );
      const courseProgress = savedProgress.filter((item: { course_id: string }) => item.course_id === course.id);
      const completedIds = new Set(courseProgress.map((item: { lesson_id: string }) => item.lesson_id));
      const totalLessons = course.modules.reduce((total, module) => total + module.lessons.length, 0);
      return {
        ...course,
        isEnrolled: Boolean(enrolment),
        enrollmentType: enrolment?.enrolment_type === 'financial_aid' ? 'financial_aid' : enrolment?.enrolment_type === 'paid' ? 'paid' : undefined,
        modules: course.modules.map((module) => ({
          ...module,
          lessons: module.lessons.map((lesson) => ({ ...lesson, isCompleted: completedIds.has(lesson.id) })),
        })),
        progressPercent: totalLessons ? Math.round((courseProgress.length / totalLessons) * 100) : 0,
      };
    }));
    setCadet((previous) => ({
      ...previous,
      xp: savedXp,
      completedLessonsCount: savedProgress.length,
    }));
  };

  useEffect(() => {
    let active = true;
    const restoreLearnerSession = async () => {
      if (!authClient) return;
      try {
        const sessionResult = await authClient.getSession();
        if (!active || sessionResult.error || !sessionResult.data?.session || !sessionResult.data?.user) return;
        const user = {
          id: sessionResult.data.user.id,
          email: sessionResult.data.user.email,
          name: sessionResult.data.user.name || sessionResult.data.user.email.split('@')[0],
        };
        const tokenResult = await authClient.token();
        if (!active || tokenResult.error || !tokenResult.data?.token) return;
        const response = await fetch('/api/learner/me', {
          headers: { Authorization: `Bearer ${tokenResult.data.token}` },
        });
        if (!active) return;
        if (response.ok) {
          const result = await response.json();
          setLearnerSessionUser(user);
          setLearnerProfile(result.profile);
          await loadLearnerRecords(tokenResult.data.token);
        }
      } catch (error) {
        console.warn('Learner session restoration unavailable:', error);
      }
    };
    void restoreLearnerSession();
    return () => { active = false; };
  }, []);

  const handleLearnerAuthenticated = (
    _token: string,
    user: { id: string; email: string; name: string },
    profile: { user_id: string; display_name: string; badge_number: string; financial_status: string; role: string }
  ) => {
    setLearnerSessionUser(user);
    setLearnerProfile(profile);
    void loadLearnerRecords(_token);
    setCadet((previous) => ({
      ...previous,
      name: profile.display_name,
      email: user.email,
      badgeNumber: profile.badge_number,
      financialStatus: profile.financial_status,
      isRegistered: true,
      registrationDate: previous.registrationDate || new Date().toISOString().slice(0, 10),
    }));
    showToast('CRIMIVEX learner account connected.');
  };

  const handleLearnerSignedOut = () => {
    setLearnerSessionUser(null);
    setLearnerProfile(null);
    setCourses(ACADEMY_COURSES);
    setActiveTab('home');
    setCadet((previous) => ({ ...INITIAL_CADET_PROFILE, uploadedVerificationDocs: previous.uploadedVerificationDocs }));
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const getFreshLearnerToken = async (): Promise<string | null> => {
    if (!authClient) return null;
    try {
      const result = await authClient.token();
      return result.error || !result.data?.token ? null : result.data.token;
    } catch {
      return null;
    }
  };

  // Handle Course Enrollment Confirmation
  const handleConfirmEnrollment = (courseId: string, withCertificate: boolean, isFreeAid: boolean) => {
    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId
          ? {
              ...c,
              isEnrolled: true,
              certificatePaid: withCertificate || isFreeAid,
              enrollmentType: isFreeAid ? 'financial_aid' : 'paid',
            }
          : c
      )
    );
    showToast('🎓 Course enrollment confirmed! Access granted to full syllabus.');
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

  // Handle lesson completion & XP award
  const handleSubmitAssessment = async (
    courseId: string,
    lessonId: string,
    answers: Record<string, number>
  ): Promise<{ scorePercent: number; passed: boolean; correctAnswers: number; totalQuestions: number; isPreview?: boolean; error?: string }> => {
    if (!learnerSessionUser) {
      const course = courses.find((item) => item.id === courseId);
      const lesson = course?.modules.flatMap((module) => module.lessons).find((item) => item.id === lessonId);
      const questions = lesson?.quiz || [];
      if (!questions.length) return { scorePercent: 0, passed: false, correctAnswers: 0, totalQuestions: 0, error: 'This lesson has no assessment.' };
      const correctAnswers = questions.filter((question) => answers[question.id] === question.correctAnswer).length;
      const scorePercent = Math.round((correctAnswers / questions.length) * 10000) / 100;
      return { scorePercent, passed: scorePercent >= 80, correctAnswers, totalQuestions: questions.length, isPreview: true };
    }
    const activeToken = await getFreshLearnerToken();
    if (!activeToken) return { scorePercent: 0, passed: false, correctAnswers: 0, totalQuestions: 0, error: 'Your sign-in has expired. Please sign in again.' };
    try {
      const response = await fetch('/api/learner/assessments/attempts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${activeToken}` },
        body: JSON.stringify({ courseId, lessonId, answers }),
      });
      const result = await response.json();
      if (!response.ok) return { scorePercent: 0, passed: false, correctAnswers: 0, totalQuestions: 0, error: result.error || 'Assessment submission failed.' };
      return {
        scorePercent: Number(result.attempt?.score_percent) || 0,
        passed: result.attempt?.passed === true,
        correctAnswers: Number(result.correctAnswers) || 0,
        totalQuestions: Number(result.totalQuestions) || 0,
      };
    } catch {
      return { scorePercent: 0, passed: false, correctAnswers: 0, totalQuestions: 0, error: 'Connection problem: assessment was not recorded.' };
    }
  };

  const handleCompleteLesson = async (courseId: string, lessonId: string) => {
    let awardXp = true;
    if (learnerSessionUser) {
      const activeToken = await getFreshLearnerToken();
      if (!activeToken) {
        showToast('Your sign-in has expired. Please sign in again; progress was not saved.');
        return;
      }
      try {
        const response = await fetch('/api/learner/progress', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${activeToken}` },
          body: JSON.stringify({ courseId, lessonId }),
        });
        const result = await response.json();
        if (!response.ok) {
          showToast(result.error || 'Your progress could not be saved.');
          return;
        }
        awardXp = !result.alreadyCompleted;
      } catch {
        showToast('Connection problem: lesson progress was not saved.');
        return;
      }
    } else {
      showToast('Guest preview: sign in and enrol to save lesson progress.');
    }

    setCourses((prev) =>
      prev.map((c) => {
        if (c.id === courseId) {
          const updatedModules = c.modules.map((m) => ({
            ...m,
            lessons: m.lessons.map((l) => (l.id === lessonId ? { ...l, isCompleted: true } : l)),
          }));
          const total = updatedModules.reduce((count, module) => count + module.lessons.length, 0);
          const completed = updatedModules.reduce((count, module) => count + module.lessons.filter((lesson) => lesson.isCompleted).length, 0);
          return { ...c, modules: updatedModules, progressPercent: total ? Math.round((completed / total) * 100) : 0 };
        }
        return c;
      })
    );

    if (!awardXp) {
      showToast('This lesson was already saved to your learner record.');
      return;
    }
    const xpEarned = 150;
    setCadet((prev) => {
      const newXp = prev.xp + xpEarned;
      const newLevel = newXp >= prev.nextRankXp ? prev.level + 1 : prev.level;
      const newNextRankXp = newXp >= prev.nextRankXp ? prev.nextRankXp + 2500 : prev.nextRankXp;
      showToast(`🎉 Lesson Completed! +${xpEarned} XP Earned.`);
      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        nextRankXp: newNextRankXp,
        completedLessonsCount: prev.completedLessonsCount + 1,
        recentActivity: [
          { id: `act-${Date.now()}`, action: 'Completed lesson in course', timestamp: 'Just now', xpGained: xpEarned },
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
        showToast(`✨ Gemini Generated New Training Case: ${newCase.title}`);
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
        <LearnerAccessModal
        isOpen={isLearnerAccessOpen}
        onClose={() => setIsLearnerAccessOpen(false)}
        sessionUser={learnerSessionUser}
        profile={learnerProfile}
        onAuthenticated={handleLearnerAuthenticated}
        onSignedOut={handleLearnerSignedOut}
      />

      <RegistrationModal
          isOpen={isRegistrationOpen}
          onClose={() => setIsRegistrationOpen(false)}
          cadet={cadet}
        />
      </div>
    );
  }

  return (
    <div className={`min-h-screen font-sans flex flex-col justify-between transition-colors duration-200 ${
      themeMode === 'light'
        ? 'bg-slate-200 text-slate-900 selection:bg-cyan-500 selection:text-black'
        : 'bg-[#0A0A0A] text-zinc-100 selection:bg-cyan-500 selection:text-black'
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
          cadet={cadet}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onOpenLearnerAccess={() => setIsLearnerAccessOpen(true)}
          learnerEmail={learnerSessionUser?.email || null}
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
              key={learnerSessionUser?.id || 'guest'}
              courses={courses}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              cadet={cadet}
              onCompleteLesson={handleCompleteLesson}
              onSubmitAssessment={handleSubmitAssessment}
              onEnrollClick={(course) => setSelectedCourseForEnrollment(course)}
              onFinancialAidClick={(course) => setSelectedCourseForFinancialAid(course)}
              onOpenRegistration={() => setIsRegistrationOpen(true)}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'about' && <AboutView />}

          {activeTab === 'publications' && <PublicationsView />}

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
            <CrimivexAIView initialInterrogationTarget={interrogationTarget} />
          )}

          {activeTab === 'cadet-dossier' && (
            <CadetDossierView cadet={cadet} badges={CADET_BADGES} />
          )}

          {activeTab === 'instructor-dashboard' && (
            learnerProfile?.role === 'instructor' || learnerProfile?.role === 'administrator' ? (
              <InstructorDashboardView
                courses={courses}
                onAddCourse={(newC) => setCourses([newC, ...courses])}
              />
            ) : (
              <section className="mx-auto max-w-3xl border border-amber-500/40 bg-amber-950/20 p-6 text-amber-100">
                <h2 className="text-lg font-black uppercase tracking-wide">Instructor access restricted</h2>
                <p className="mt-3 text-sm leading-6">
                  This portal is reserved for accounts with an authorised instructor or administrator role.
                  Signing in as a learner does not grant teaching or administrative permissions.
                </p>
                <p className="mt-2 text-xs text-amber-200/80">
                  Role assignment and the remaining privileged dashboard controls are not yet enabled.
                  Contact the Academy administrator for an authorised review.
                </p>
              </section>
            )
          )}

          {activeTab === 'admin-dashboard' && (
            <SponsorshipAdminView />
          )}

          {activeTab === 'workshops' && (
            <WorkshopsView workshops={UPCOMING_WORKSHOPS} />
          )}
        </main>
      </div>

      {/* Modals */}
      <RegistrationModal
        isOpen={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
        cadet={cadet}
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
      <footer className="bg-red-600 py-3 overflow-hidden border-t border-white/10 select-none">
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