import React from 'react';
import { AcademyTab, UserRole } from '../types';
import { 
  GraduationCap, 
  FlaskConical, 
  FolderGit2, 
  Bot, 
  Award, 
  Calendar, 
  Shield, 
  Search,
  Bell,
  Info,
  CreditCard,
  ShieldCheck,
  Mail,
  UserCheck,
  UserCog,
  BookOpen,
  FileText,
  LibraryBig,
  QrCode,
  Newspaper,
  Lock,
  Sun,
  Moon,
  Smartphone,
  Monitor,
  HelpCircle,
  BookA,
  Settings2,
  LifeBuoy
} from 'lucide-react';

export type ThemeMode = 'dark' | 'light' | 'system';

interface HeaderProps {
  activeTab: AcademyTab;
  setActiveTab: (tab: AcademyTab) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  userRole?: UserRole;
  isAuthenticated?: boolean;
  themeMode?: ThemeMode;
  setThemeMode?: (theme: ThemeMode) => void;
  onOpenMobileApp?: () => void;
  isMobileSimulatorActive?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  userRole = 'student',
  isAuthenticated = false,
  themeMode = 'light',
  setThemeMode,
  onOpenMobileApp,
  isMobileSimulatorActive = false
}) => {
  const tabs: { id: AcademyTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'home', label: 'App Home', icon: <Shield className="w-4 h-4" /> },
    { id: 'courses', label: 'Training Programs', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'about', label: 'About & Founder', icon: <Info className="w-4 h-4" /> },
    { id: 'admission-aid', label: 'Admission & Support', icon: <CreditCard className="w-4 h-4" />, badge: 'Limited Support' },
    { id: 'success-news', label: 'Success & News', icon: <Newspaper className="w-4 h-4" /> },
    { id: 'verify-cert', label: 'Verify Certificate', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'faq', label: 'Frequently Asked Questions', icon: <HelpCircle className="w-4 h-4" /> },
    { id: 'dictionary', label: 'Dictionary & Glossary', icon: <BookA className="w-4 h-4" /> },
    { id: 'contact', label: 'Contact & Support', icon: <Mail className="w-4 h-4" /> },
    { id: 'student-support', label: 'Registration & Application Help', icon: <LifeBuoy className="w-4 h-4" />, badge: 'Help Desk' },
    { id: 'account-access', label: 'Account Access', icon: <UserCog className="w-4 h-4" /> },
    { id: 'security-privacy', label: 'Security & Backup', icon: <Lock className="w-4 h-4" /> },
    { id: 'forensic-lab', label: 'Forensic Lab', icon: <FlaskConical className="w-4 h-4" />, badge: 'Interactive' },
    { id: 'cold-cases', label: 'Cold Cases', icon: <FolderGit2 className="w-4 h-4" /> },
    { id: 'crimivex-ai', label: 'VERITAS AI', icon: <Bot className="w-4 h-4" />, badge: 'Gemini 3.8' },
    { id: 'cadet-dossier', label: 'Learner Dashboard', icon: <Award className="w-4 h-4" /> },
    { id: 'instructor-dashboard', label: 'Instructor Portal', icon: <UserCheck className="w-4 h-4" />, badge: 'Farah Abdi' },
    { id: 'admin-dashboard', label: 'Admin Dashboard', icon: <UserCog className="w-4 h-4" />, badge: 'System' },
    { id: 'infrastructure-setup', label: 'Setup & Operations', icon: <Settings2 className="w-4 h-4" />, badge: 'Admin' },
    { id: 'tinyfish-dashboard', label: 'CRIMIVEX TinyFish', icon: <Bot className="w-4 h-4" />, badge: 'Technology' },
    { id: 'publications', label: 'CRIMIVEX Publications', icon: <LibraryBig className="w-4 h-4" />, badge: 'Public' },
    { id: 'publisher', label: 'CRIMIVEX Publisher', icon: <FileText className="w-4 h-4" />, badge: 'Editorial' },
    { id: 'workshops', label: 'Masterclasses', icon: <Calendar className="w-4 h-4" />, badge: 'LIVE' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#009EDB]/30 text-slate-900 shadow-md">
      {/* Top Banner / Announcement Ticker */}
      <div className="bg-[#E5E7EB] border-b border-[#009EDB]/30 px-4 py-1.5 text-xs text-slate-800 font-mono font-bold uppercase tracking-wider flex justify-between items-center overflow-hidden">
        <div className="flex items-center space-x-3 text-[11px] truncate">
          <span className="bg-[#009EDB]/10/80 text-[#009EDB] border border-cyan-500/40 px-2 py-0.5 text-[9px] font-mono tracking-widest font-black">
            CRIMIVEX ACADEMY • INDEPENDENT FORENSIC LEARNING
          </span>
          <span className="truncate text-slate-700">
            Criminology • Criminal Justice • Forensic Science • Cybersecurity • FOUNDER & INSTRUCTOR: FARAH ABDI HASSAN
          </span>
        </div>
        <div className="flex items-center space-x-1.5 text-[9px] sm:text-[11px] font-mono font-bold tracking-widest text-slate-600 shrink-0">
          <button
            onClick={() => setActiveTab('account-access')}
            className="flex items-center gap-2 border border-[#009EDB]/40 bg-white px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-[#009EDB] hover:bg-[#E5E7EB]"
            aria-label="Open Academy account access"
          >
            <UserCog className="w-4 h-4" />
            <span>{isAuthenticated ? userRole.replaceAll('_', ' ').toUpperCase() : 'SIGN IN'}</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4 border-b border-[#E5E7EB]">
          
          {/* Brand & Logo */}
          <div className="flex items-center space-x-3 cursor-pointer select-none" onClick={() => setActiveTab('home')}>
            <div className="flex flex-col justify-center min-w-0">
              <div className="flex items-baseline space-x-1.5">
                <span className="font-black text-2xl tracking-tighter uppercase text-slate-900">
                  CRIMIVEX<span className="text-[#009EDB]">.</span>
                </span>
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-[#009EDB] bg-[#E5E7EB] border border-[#009EDB]/30 px-2 py-0.5">
                  ACADEMY
                </span>
              </div>
              <p className="text-[9px] text-[#009EDB] font-mono tracking-wider uppercase font-bold">
                Criminology • Criminal Justice • Forensic Science • Cybersecurity
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
            <input
              type="text"
              placeholder="SEARCH CURRICULUM, FORENSIC LABS, CASE FILES..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-white/10 rounded-none pl-10 pr-4 py-2 text-xs font-mono text-slate-900 placeholder-zinc-600 uppercase focus:outline-none focus:border-cyan-500 transition"
            />
          </div>

          {/* Cadet Status & Theme & Mobile App Launcher */}
          <div className="flex items-center space-x-3">
            
            {/* Mobile App Modal Button */}
            <button
              onClick={onOpenMobileApp}
              className={`px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider border flex items-center space-x-1.5 transition ${
                isMobileSimulatorActive 
                  ? 'bg-cyan-500 text-black border-[#009EDB]'
                  : 'bg-zinc-900 text-[#009EDB] border-cyan-500/40 hover:bg-[#E5E7EB]'
              }`}
              title="Download Smartphone App (Android APK / iOS PWA)"
            >
              <Smartphone className="w-4 h-4" />
              <span className="hidden sm:inline">MOBILE APP</span>
              <span className="bg-[#E5E7EB] text-[#009EDB] border border-cyan-500/50 px-1 py-0.2 text-[9px]">APK</span>
            </button>

            {/* Dark / Light Theme Toggle */}
            <div className="flex items-center bg-zinc-900 border border-[#E5E7EB] p-0.5 font-mono text-[10px]">
              <button
                onClick={() => setThemeMode?.('dark')}
                className={`p-1.5 transition ${themeMode === 'dark' ? 'bg-cyan-500 text-black font-bold' : 'text-slate-400 hover:text-white'}`}
                title="Dark Theme (Obsidian Black & Aurora Cyan)"
              >
                <Moon className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setThemeMode?.('light')}
                className={`p-1.5 transition ${themeMode === 'light' ? 'bg-cyan-500 text-black font-bold' : 'text-slate-400 hover:text-white'}`}
                title="Light Theme"
              >
                <Sun className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Public QR/share shortcut — shown to every visitor */}
            <button
              type="button"
              onClick={() => {
                const shareUrl = window.location.origin + window.location.pathname;
                if (navigator.clipboard?.writeText) {
                  navigator.clipboard.writeText(shareUrl).catch(() => window.prompt('Copy the official CRIMIVEX Academy link:', shareUrl));
                } else {
                  window.prompt('Copy the official CRIMIVEX Academy link:', shareUrl);
                }
              }}
              className="relative p-2.5 bg-white border border-[#009EDB]/40 text-[#009EDB] hover:bg-[#E5E7EB] transition"
              title="CRIMIVEX QR code and share link"
              aria-label="Copy CRIMIVEX Academy link for QR sharing"
            >
              <QrCode className="w-5 h-5" />
            </button>

            {/* Notifications Button */}
            <button 
              onClick={() => setActiveTab('workshops')}
              className="relative p-2.5 bg-zinc-900 border border-white/10 text-slate-600 hover:text-white hover:border-cyan-500 transition"
              title="Academy Alerts & Masterclasses"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
            </button>
          </div>

        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="bg-white px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center space-x-2 overflow-x-auto py-2 no-scrollbar">
          {tabs.filter((tab) => {
            if (tab.id === 'cadet-dossier') return isAuthenticated;
            if (tab.id === 'publisher' || tab.id === 'instructor-dashboard') return userRole === 'instructor' || userRole === 'administrator';
            if (tab.id === 'admin-dashboard' || tab.id === 'tinyfish-dashboard' || tab.id === 'infrastructure-setup') return userRole === 'administrator';
            return true;
          }).map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2.5 text-xs font-black uppercase tracking-widest whitespace-nowrap transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#009EDB] text-white shadow-lg font-black'
                    : 'text-zinc-400 hover:text-white hover:bg-[#E5E7EB]'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[9px] px-1.5 py-0.2 font-mono uppercase tracking-widest ${
                    isActive
                      ? 'bg-[#D4AF37] text-[#222222]'
                      : 'bg-[#E5E7EB] text-[#009EDB] border border-[#009EDB]/30'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
