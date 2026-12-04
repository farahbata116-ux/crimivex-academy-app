import React, { Suspense, useState } from 'react';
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
import { RegistrationModal } from './components/RegistrationModal';
import { EnrollmentCheckoutModal } from './components/EnrollmentCheckoutModal';
import { FinancialAidModal } from './components/FinancialAidModal';
import { MobileAppModal } from './components/MobileAppModal';
import { LawfulNoticeBanner } from './components/LawfulNoticeBanner';
import { Shield, Sparkles, Smartphone, Monitor } from 'lucide-react';

const CoursesView = React.lazy(() => import('./components/CoursesView').then((m) => ({ default: m.CoursesView })));
const ForensicLabView = React.lazy(() => import('./components/ForensicLabView').then((m) => ({ default: m.ForensicLabView })));
const ColdCasesView = React.lazy(() => import('./components/ColdCasesView').then((m) => ({ default: m.ColdCasesView })));
const CrimivexAIView = React.lazy(() => import('./components/CrimivexAIView').then((m) => ({ default: m.CrimivexAIView })));
const CadetDossierView = React.lazy(() => import('./components/CadetDossierView').then((m) => ({ default: m.CadetDossierView })));
const WorkshopsView = React.lazy(() => import('./components/WorkshopsView').then((m) => ({ default: m.WorkshopsView })));
const InstructorDashboardView = React.lazy(() => import('./components/InstructorDashboardView').then((m) => ({ default: m.InstructorDashboardView })));
const AboutView = React.lazy(() => import('./components/AboutView').then((m) => ({ default: m.AboutView })));
const AdmissionAidView = React.lazy(() => import('./components/AdmissionAidView').then((m) => ({ default: m.AdmissionAidView })));
const VerifyCertificateView = React.lazy(() => import('./components/VerifyCertificateView').then((m) => ({ default: m.VerifyCertificateView })));
const ContactView = React.lazy(() => import('./components/ContactView').then((m) => ({ default: m.ContactView })));
const PublicHomepageView = React.lazy(() => import('./components/PublicHomepageView').then((m) => ({ default: m.PublicHomepageView })));
const StudentSuccessNewsView = React.lazy(() => import('./components/StudentSuccessNewsView').then((m) => ({ default: m.StudentSuccessNewsView })));
const SecurityPrivacyView = React.lazy(() => import('./components/SecurityPrivacyView').then((m) => ({ default: m.SecurityPrivacyView })));
const SponsorshipAdminView = React.lazy(() => import('./components/SponsorshipAdminView').then((m) => ({ default: m.SponsorshipAdminView })));
const PromoCampaignLanding = React.lazy(() => import('./components/PromoCampaignLanding').then((m) => ({ default: m.PromoCampaignLanding })));


export default function App() {
  const [activeTab, setActiveTab] = useState<AcademyTab>('home');
  const [userRole, setUserRole] = useState<UserRole>('student');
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

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Handle Cadet Registration
  const handleRegister = (updatedProfile: Partial<CadetProfile>) => {
    setCadet((prev) => ({
      ...prev,
      ...updatedProfile,
      uploadedVerificationDocs: prev.uploadedVerificationDocs,
    }));
    showToast('Profile details updated in this browser session only. Permanent account registration is not connected.');
  };

  // Handle Course Enrollment Confirmation
  const handleConfirmEnrollment = (courseId: string, withCertificate: boolean, isFreeAid: boolean) => {
    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId
          ? {
              ...c,
              isEnrolled: true,
              certificatePaid: false,
              enrollmentType: isFreeAid ? 'financial_aid' : 'paid',
            }
          : c
      )
    );
    showToast('Course access is available in this browser session only. No payment or permanent enrolment record was created.');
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

  // Handle lesson completion & XP award (session-only prototype progress).
  const handleCompleteLesson = (courseId: string, lessonId: string, xpEarned = 150) => {
    const existingCourse = courses.find((course) => course.id === courseId);
    const existingLesson = existingCourse?.modules.flatMap((module) => module.lessons).find((lesson) => lesson.id === lessonId);
    if (!existingCourse || !existingLesson || existingLesson.isCompleted) return;

    setCourses((prev) =>
      prev.map((course) => {
        if (course.id !== courseId) return course;
        const updatedModules = course.modules.map((module) => ({
          ...module,
          lessons: module.lessons.map((lesson) =>
            lesson.id === lessonId ? { ...lesson, isCompleted: true } : lesson
          ),
        }));
        const totalLessons = updatedModules.reduce((total, module) => total + module.lessons.length, 0);
        const completedLessons = updatedModules.reduce(
          (total, module) => total + module.lessons.filter((lesson) => lesson.isCompleted).length,
          0
        );
        const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
        return { ...course, modules: updatedModules, progressPercent };
      })
    );

    setCadet((prev) => {
      const newXp = prev.xp + xpEarned;
      const newLevel = newXp >= prev.nextRankXp ? prev.level + 1 : prev.level;
      const newNextRankXp = newXp >= prev.nextRankXp ? prev.nextRankXp + 2500 : prev.nextRankXp;
      showToast(`Lesson marked complete in this session. +${xpEarned} XP.`);
      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        nextRankXp: newNextRankXp,
        completedLessonsCount: prev.completedLessonsCount + 1,
        recentActivity: [
          {
            id: `act-${Date.now()}`,
            action: 'Completed a lesson in the current session',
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
        <Suspense fallback={<div className="p-8 text-cyan-300 font-mono">Loading campaign page…</div>}><PromoCampaignLanding onApply={() => setIsRegistrationOpen(true)} /></Suspense>
        <RegistrationModal
          isOpen={isRegistrationOpen}
          onClose={() => setIsRegistrationOpen(false)}
          cadet={cadet}
          onRegister={handleRegister}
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
          userRole={userRole}
          setUserRole={setUserRole}
          themeMode={themeMode}
          setThemeMode={setThemeMode}
          onOpenMobileApp={() => setIsMobileAppModalOpen(true)}
          isMobileSimulatorActive={isMobileSimulator}
        />

        {/* Lawful Notice Banner */}
        <LawfulNoticeBanner />

        {/* Primary Main Content Area */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Suspense fallback={<div className="min-h-[40vh] flex items-center justify-center text-cyan-300 font-mono text-xs uppercase tracking-widest">Loading Academy section…</div>}>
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
            />
          )}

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
            <InstructorDashboardView
              courses={courses}
              onAddCourse={(newC) => setCourses([newC, ...courses])}
            />
          )}

          {activeTab === 'admin-dashboard' && (
            <SponsorshipAdminView />
          )}

          {activeTab === 'workshops' && (
            <WorkshopsView workshops={UPCOMING_WORKSHOPS} />
          )}
          </Suspense>
        </main>
      </div>

      {/* Modals */}
      <RegistrationModal
        isOpen={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
        cadet={cadet}
        onRegister={handleRegister}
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
            <span>CRIMIVEX ACADEMY • FOUNDER & CURRICULUM DIRECTOR: FARAH ABDI HASSAN</span>
          </span>
          <span>•</span>
          <span>MAIN COURSE: CRIM101 – INTRODUCTION TO CRIMINOLOGY AND CRIMINAL JUSTICE</span>
          <span>•</span>
          <span>APPLICATION INTAKE: PAUSED | COURSE TUITION LISTED: KSH 3,000 | PAYMENT DISABLED | CERTIFICATE SERVICE: NOT AVAILABLE</span>
          <span>•</span>
          <span>FINANCIAL ASSISTANCE REQUESTS SUBJECT TO ELIGIBILITY REVIEW AND WRITTEN CONFIRMATION</span>
          <span>•</span>
          <span>LEARN. INVESTIGATE. LEAD.</span>
        </div>
      </footer>
    </div>
  );
}