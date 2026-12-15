import React, { useState } from 'react';
import { X, ShieldCheck, Mail, Lock, LogOut, Loader2, UserRound, Eye, EyeOff } from 'lucide-react';
import { authClient } from '../auth-client';

type SessionUser = { id: string; email: string; name: string };
type LearnerProfile = { user_id: string; display_name: string; badge_number: string; financial_status: string; role: string };
type AccessMode = 'signin' | 'signup';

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
  const [mode, setMode] = useState<AccessMode>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const completeProfile = async (token: string, user: SessionUser, displayName?: string) => {
    const response = await fetch('/api/learner/me', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        displayName: displayName?.trim() || user.name || user.email.split('@')[0],
        financialStatus: 'Standard Cadet',
      }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Unable to save your learner profile.');
    onAuthenticated(token, user, result.profile);
  };

  const finishAuthenticatedAccess = async (fallbackName?: string) => {
    const sessionResult = await authClient!.getSession();
    if (sessionResult.error || !sessionResult.data?.session || !sessionResult.data?.user) {
      throw new Error(sessionResult.error?.message || 'Your account was created, but a session could not be confirmed. Please sign in.');
    }
    const user: SessionUser = {
      id: sessionResult.data.user.id,
      email: sessionResult.data.user.email,
      name: sessionResult.data.user.name || fallbackName || sessionResult.data.user.email.split('@')[0],
    };
    const tokenResult = await authClient!.token();
    if (tokenResult.error || !tokenResult.data?.token) {
      throw new Error(tokenResult.error?.message || 'Could not obtain a secure learner access token. Please sign in again.');
    }
    await completeProfile(tokenResult.data.token, user, fallbackName);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!authClient) {
      setMessage('Learner accounts are not configured in this deployment. Please contact Academy support.');
      return;
    }
    if (mode === 'signup') {
      if (name.trim().length < 2 || name.trim().length > 120) {
        setMessage('Enter your full name (2–120 characters).');
        return;
      }
      if (password.length < 8) {
        setMessage('Use a password with at least 8 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setMessage('The passwords do not match.');
        return;
      }
      if (!privacyAccepted) {
        setMessage('Please acknowledge the Academy privacy notice before creating an account.');
        return;
      }
    }

    setBusy(true);
    setMessage('');
    try {
      const normalizedEmail = email.trim().toLowerCase();
      if (mode === 'signup') {
        const created = await authClient.signUp.email({
          name: name.trim(),
          email: normalizedEmail,
          password,
        });
        if (created.error) throw new Error(created.error.message || 'Account creation failed.');
        await finishAuthenticatedAccess(name.trim());
        setMessage('Your CRIMIVEX learner account is ready.');
      } else {
        const signedIn = await authClient.signIn.email({ email: normalizedEmail, password });
        if (signedIn.error) throw new Error(signedIn.error.message || 'Sign-in failed.');
        await finishAuthenticatedAccess();
        setMessage('You are signed in to CRIMIVEX Academy.');
      }
      setPassword('');
      setConfirmPassword('');
      setPrivacyAccepted(false);
      onClose();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to complete account access.');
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

  const switchMode = (next: AccessMode) => {
    setMode(next);
    setMessage('');
    setPassword('');
    setConfirmPassword('');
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
          <>
            <div className="grid grid-cols-2 gap-2 mb-4" role="tablist" aria-label="Account access">
              <button type="button" role="tab" aria-selected={mode === 'signup'} onClick={() => switchMode('signup')} className={`px-3 py-2 text-xs font-black uppercase tracking-wider border ${mode === 'signup' ? 'bg-[#009EDB] text-black border-[#009EDB]' : 'bg-zinc-900 text-zinc-300 border-white/10'}`}>Create account</button>
              <button type="button" role="tab" aria-selected={mode === 'signin'} onClick={() => switchMode('signin')} className={`px-3 py-2 text-xs font-black uppercase tracking-wider border ${mode === 'signin' ? 'bg-[#009EDB] text-black border-[#009EDB]' : 'bg-zinc-900 text-zinc-300 border-white/10'}`}>Sign in</button>
            </div>
            <form onSubmit={submit} className="space-y-4">
              <p className="text-xs text-zinc-400 leading-relaxed">
                {mode === 'signup'
                  ? 'Create your own learner account to access your personal Academy dashboard. Account creation does not automatically enrol you in a paid course, approve financial assistance or issue a certificate.'
                  : 'Sign in to continue to your saved learner profile, course enrolments and learning progress.'}
              </p>
              {mode === 'signup' && (
                <label className="block space-y-1"><span className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Full name</span><span className="relative block"><UserRound className="absolute left-3 top-3 w-4 h-4 text-zinc-500" /><input required minLength={2} maxLength={120} autoComplete="name" value={name} onChange={e=>setName(e.target.value)} className="w-full bg-black border border-white/15 py-3 pl-10 pr-3 text-sm outline-none focus:border-[#009EDB]" placeholder="Your full name" /></span></label>
              )}
              <label className="block space-y-1"><span className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Email address</span><span className="relative block"><Mail className="absolute left-3 top-3 w-4 h-4 text-zinc-500" /><input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full bg-black border border-white/15 py-3 pl-10 pr-3 text-sm outline-none focus:border-[#009EDB]" placeholder="you@example.com" /></span></label>
              <label className="block space-y-1"><span className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Password</span><span className="relative block"><Lock className="absolute left-3 top-3 w-4 h-4 text-zinc-500" /><input required minLength={mode === 'signup' ? 8 : 1} type={showPassword ? 'text' : 'password'} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} value={password} onChange={e=>setPassword(e.target.value)} className="w-full bg-black border border-white/15 py-3 pl-10 pr-11 text-sm outline-none focus:border-[#009EDB]" placeholder={mode === 'signup' ? 'At least 8 characters' : 'Your password'} /><button type="button" onClick={()=>setShowPassword(value=>!value)} className="absolute right-3 top-3 text-zinc-500 hover:text-white" aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button></span></label>
              {mode === 'signup' && (
                <>
                  <label className="block space-y-1"><span className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Confirm password</span><span className="relative block"><Lock className="absolute left-3 top-3 w-4 h-4 text-zinc-500" /><input required type={showPassword ? 'text' : 'password'} autoComplete="new-password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} className="w-full bg-black border border-white/15 py-3 pl-10 pr-3 text-sm outline-none focus:border-[#009EDB]" placeholder="Re-enter your password" /></span></label>
                  <label className="flex items-start gap-2 text-[11px] text-zinc-300 leading-relaxed"><input type="checkbox" required checked={privacyAccepted} onChange={e=>setPrivacyAccepted(e.target.checked)} className="mt-0.5 accent-[#009EDB]" /><span>I have read the Academy's Security &amp; Privacy notice and agree that my name and email may be processed to create and manage my learner account. I will not submit national ID numbers, medical information or sensitive documents in this registration form.</span></label>
                </>
              )}
              {message && <p role="alert" className="text-xs text-amber-300 bg-amber-950/30 border border-amber-700/40 p-3">{message}</p>}
              <button disabled={busy} type="submit" className="w-full bg-[#009EDB] text-black px-4 py-3 font-black uppercase tracking-wider text-sm disabled:opacity-50 flex items-center justify-center gap-2">{busy && <Loader2 className="w-4 h-4 animate-spin" />}{busy ? 'Please wait…' : mode === 'signup' ? 'Create learner account' : 'Sign in'}</button>
              <p className="text-center text-[11px] text-zinc-400">{mode === 'signup' ? 'Already registered?' : 'New to CRIMIVEX Academy?'} <button type="button" onClick={()=>switchMode(mode === 'signup' ? 'signin' : 'signup')} className="text-[#009EDB] font-bold underline underline-offset-2">{mode === 'signup' ? 'Sign in' : 'Create an account'}</button></p>
            </form>
          </>
        )}
        {message && sessionUser && <p role="status" className="text-xs text-amber-300 mt-4">{message}</p>}
        <p className="text-[10px] text-zinc-500 mt-6 leading-relaxed">CRIMIVEX Academy is an independent educational initiative. Account access does not represent accreditation, paid-course access or a certificate award.</p>
      </section>
    </div>
  );
};
