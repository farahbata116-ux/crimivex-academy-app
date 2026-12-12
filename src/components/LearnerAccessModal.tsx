import React, { useState } from 'react';
import { X, ShieldCheck, User, Mail, Lock, LogOut, Loader2 } from 'lucide-react';
import { authClient } from '../auth-client';

type SessionUser = { id: string; email: string; name: string };
type LearnerProfile = { user_id: string; display_name: string; badge_number: string; financial_status: string; role: string };

interface LearnerAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessionUser: SessionUser | null;
  profile: LearnerProfile | null;
  onAuthenticated: (token: string, user: SessionUser, profile: LearnerProfile) => void;
  onSignedOut: () => void;
}

export const LearnerAccessModal: React.FC<LearnerAccessModalProps> = ({
  isOpen, onClose, sessionUser, profile, onAuthenticated, onSignedOut,
}) => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [financialStatus, setFinancialStatus] = useState('Standard Cadet');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const completeProfile = async (token: string, user: SessionUser, displayName: string) => {
    const response = await fetch('/api/learner/me', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ displayName: displayName || user.name || user.email.split('@')[0], financialStatus }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Unable to save your learner profile.');
    onAuthenticated(token, user, result.profile);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!authClient) {
      setMessage('Learner sign-in is not configured for this preview. Please try again later.');
      return;
    }
    setBusy(true);
    setMessage('');
    try {
      if (mode === 'signup') {
        const created = await authClient.signUp.email({ name: name.trim(), email: email.trim().toLowerCase(), password });
        if (created.error) throw new Error(created.error.message || 'Account creation failed.');
      } else {
        const signedIn = await authClient.signIn.email({ email: email.trim().toLowerCase(), password });
        if (signedIn.error) throw new Error(signedIn.error.message || 'Sign-in failed.');
      }
      const sessionResult = await authClient.getSession();
      if (sessionResult.error || !sessionResult.data?.session || !sessionResult.data?.user) {
        throw new Error(sessionResult.error?.message || 'Your account was created, but a session could not be confirmed. Sign in to continue.');
      }
      const user = {
        id: sessionResult.data.user.id,
        email: sessionResult.data.user.email,
        name: sessionResult.data.user.name || name.trim() || sessionResult.data.user.email.split('@')[0],
      };
      const tokenResult = await authClient.token();
      if (tokenResult.error || !tokenResult.data?.token) {
        throw new Error(tokenResult.error?.message || 'Could not obtain a secure learner access token.');
      }
      await completeProfile(tokenResult.data.token, user, name.trim() || user.name);
      setPassword('');
      setMessage('Your CRIMIVEX learner profile is ready.');
      onClose();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to complete sign-in.');
    } finally {
      setBusy(false);
    }
  };

  const signOut = async () => {
    if (!authClient) return;
    setBusy(true);
    try {
      const result = await authClient.signOut();
      if (result.error) throw new Error(result.error.message || 'Sign-out failed.');
      onSignedOut();
      setMessage('You have signed out.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to sign out.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" role="dialog" aria-modal="true" aria-label="CRIMIVEX learner account">
      <section className="relative w-full max-w-md bg-zinc-950 border border-[#009EDB]/50 p-6 md:p-8 shadow-2xl text-white">
        <button onClick={onClose} className="absolute right-4 top-4 text-zinc-400 hover:text-white" aria-label="Close"><X className="w-5 h-5" /></button>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 border border-[#009EDB]/50 bg-[#009EDB]/10 text-[#009EDB] flex items-center justify-center"><ShieldCheck className="w-6 h-6" /></div>
          <div><p className="text-[10px] tracking-widest text-[#009EDB] font-bold uppercase">CRIMIVEX Academy</p><h2 className="text-xl font-black uppercase">Learner Account</h2></div>
        </div>

        {sessionUser && profile ? (
          <div className="space-y-4">
            <div className="bg-zinc-900 border border-white/10 p-4">
              <p className="text-xs text-zinc-400">Signed in as</p>
              <p className="font-bold break-all">{sessionUser.name}</p>
              <p className="text-sm text-zinc-300 break-all">{sessionUser.email}</p>
              <p className="text-xs text-[#D4AF37] mt-2">Learner ID: {profile.badge_number}</p>
              <p className="text-xs text-zinc-400 mt-1">Account role: {profile.role}</p>
            </div>
            <button disabled={busy} onClick={signOut} className="w-full flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50 px-4 py-3 text-sm font-bold"><LogOut className="w-4 h-4" />{busy ? 'Signing out…' : 'Sign out'}</button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <p className="text-xs text-zinc-400 leading-relaxed">Create a learner account or sign in. Your account is separate from financial-assistance applications and does not automatically enrol you in paid courses.</p>
            {mode === 'signup' && (
              <label className="block space-y-1"><span className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Full name</span><span className="relative block"><User className="absolute left-3 top-3 w-4 h-4 text-zinc-500" /><input required minLength={2} maxLength={120} value={name} onChange={e=>setName(e.target.value)} className="w-full bg-black border border-white/15 py-3 pl-10 pr-3 text-sm outline-none focus:border-[#009EDB]" placeholder="Your full name" /></span></label>
            )}
            <label className="block space-y-1"><span className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Email</span><span className="relative block"><Mail className="absolute left-3 top-3 w-4 h-4 text-zinc-500" /><input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full bg-black border border-white/15 py-3 pl-10 pr-3 text-sm outline-none focus:border-[#009EDB]" placeholder="you@example.com" /></span></label>
            <label className="block space-y-1"><span className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Password</span><span className="relative block"><Lock className="absolute left-3 top-3 w-4 h-4 text-zinc-500" /><input required type="password" minLength={8} autoComplete={mode==='signup'?'new-password':'current-password'} value={password} onChange={e=>setPassword(e.target.value)} className="w-full bg-black border border-white/15 py-3 pl-10 pr-3 text-sm outline-none focus:border-[#009EDB]" placeholder="At least 8 characters" /></span></label>
            {mode === 'signup' && (
              <label className="block space-y-1"><span className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Financial category (optional)</span><select value={financialStatus} onChange={e=>setFinancialStatus(e.target.value)} className="w-full bg-black border border-white/15 px-3 py-3 text-sm"><option>Standard Cadet</option><option>Orphan Student</option><option>Person with Disability (PWD)</option><option>Financially Disadvantaged</option></select></label>
            )}
            {message && <p role="alert" className="text-xs text-amber-300 bg-amber-950/30 border border-amber-700/40 p-3">{message}</p>}
            <button disabled={busy} type="submit" className="w-full bg-[#009EDB] text-black px-4 py-3 font-black uppercase tracking-wider text-sm disabled:opacity-50 flex items-center justify-center gap-2">{busy && <Loader2 className="w-4 h-4 animate-spin" />}{busy ? 'Please wait…' : mode==='signup'?'Create learner account':'Sign in'}</button>
            <button type="button" onClick={()=>{setMode(mode==='signup'?'signin':'signup');setMessage('');}} className="w-full text-xs text-[#009EDB] underline underline-offset-4">{mode==='signup'?'Already have an account? Sign in':'New to CRIMIVEX? Create an account'}</button>
          </form>
        )}
        {message && sessionUser && <p role="status" className="text-xs text-amber-300 mt-4">{message}</p>}
        <p className="text-[10px] text-zinc-500 mt-6 leading-relaxed">CRIMIVEX Academy is an independent educational initiative. Account creation does not represent accreditation or paid-course access.</p>
      </section>
    </div>
  );
};
