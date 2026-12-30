import React, { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ASSETS, BRAND } from '../data/siteData';
import { NovaLogoIcon } from '../components/NovaLogoIcon';

type AuthMode = 'signin' | 'signup' | 'forgot';

export function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { signIn, signUp, resetPassword } = useAuth();

  const mode: AuthMode = location.pathname.includes('sign-up')
    ? 'signup'
    : location.pathname.includes('forgot-password')
    ? 'forgot'
    : 'signin';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const passwordRules = useMemo(
    () => [
      { label: 'At least 8 characters', met: password.length >= 8 },
      { label: 'Contains uppercase letter', met: /[A-Z]/.test(password) },
      { label: 'Contains a number', met: /\d/.test(password) },
    ],
    [password]
  );

  const switchMode = (_next: AuthMode, path: string) => {
    navigate(path, { replace: true });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'signin') {
      const res = signIn(email, password, rememberMe);
      if (res.success) navigate('/profile');
      return;
    }
    if (mode === 'signup') {
      if (!fullName.trim()) return;
      const res = signUp(fullName, email, password);
      if (res.success) navigate('/profile');
      return;
    }
    const res = resetPassword(email, password);
    if (res.success) switchMode('signin', '/account/sign-in');
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <div className="grid overflow-hidden rounded-lg border border-mist bg-white lg:grid-cols-2">
        {/* Left Dark Brand Panel */}
        <div className="flex min-w-0 flex-col justify-between bg-ink p-8 text-white sm:p-10">
          <div>
            <Link to="/" className="group inline-flex items-center gap-3">
              <NovaLogoIcon size={36} fireworks darkBorder />
              <span className="font-heading text-lg font-extrabold uppercase tracking-[0.1em] text-white">
                {BRAND.shortName}{' '}
                <span className="text-brand-red">{BRAND.accentName}</span>
              </span>
            </Link>
            <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-red">
              Customer Account
            </p>
            <h1 className="mt-2 font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Orders, saved items, and faster checkout.
            </h1>
            <p className="mt-4 max-w-md text-xs leading-6 text-white/75 sm:text-sm">
              Sign in to manage your delivery address, review order references, and keep track of
              saved phones, laptops, and accessories.
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-md border border-white/10">
            <img
              src={ASSETS.laptop}
              alt={`${BRAND.name} laptop desk setup`}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <p className="mt-4 text-[11px] text-white/60">
            {BRAND.addressShort} · {BRAND.phoneDisplay}
          </p>
        </div>

        {/* Right Form Panel */}
        <div className="p-8 sm:p-10">
          <div className="flex flex-wrap items-center gap-2 border-b border-mist pb-5">
            <button
              type="button"
              onClick={() => switchMode('signin', '/account/sign-in')}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                mode === 'signin'
                  ? 'bg-ink text-white'
                  : 'border border-mist bg-white text-muted hover:border-ink hover:text-ink'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup', '/account/sign-up')}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                mode === 'signup'
                  ? 'bg-ink text-white'
                  : 'border border-mist bg-white text-muted hover:border-ink hover:text-ink'
              }`}
            >
              Create Account
            </button>
            <button
              type="button"
              onClick={() => switchMode('forgot', '/account/forgot-password')}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                mode === 'forgot'
                  ? 'bg-ink text-white'
                  : 'border border-mist bg-white text-muted hover:border-ink hover:text-ink'
              }`}
            >
              Reset Password
            </button>
          </div>

          <div className="mt-7">
            <h2 className="font-heading text-2xl font-bold text-ink">
              {mode === 'signin'
                ? 'Welcome back'
                : mode === 'signup'
                ? `Create your ${BRAND.name} account`
                : 'Reset your password'}
            </h2>
            <p className="mt-1.5 text-xs text-muted">
              {mode === 'signin'
                ? 'Enter your email and password to open your account.'
                : mode === 'signup'
                ? 'Save your delivery details and order history in one place.'
                : 'Enter your account email and choose a new password.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'signup' && (
              <label className="block">
                <span className="text-xs font-semibold text-ink">Full Name</span>
                <div className="mt-1.5 flex items-center gap-2.5 rounded-md border border-mist bg-white px-3.5 py-2.5 transition-colors focus-within:border-ink">
                  <User size={15} className="text-muted" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Daniel Okafor"
                    className="w-full min-w-0 bg-transparent text-sm text-ink outline-none"
                  />
                </div>
              </label>
            )}

            <label className="block">
              <span className="text-xs font-semibold text-ink">Email Address</span>
              <div className="mt-1.5 flex items-center gap-2.5 rounded-md border border-mist bg-white px-3.5 py-2.5 transition-colors focus-within:border-ink">
                <Mail size={15} className="text-muted" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full min-w-0 bg-transparent text-sm text-ink outline-none"
                />
              </div>
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-ink">
                {mode === 'forgot' ? 'New Password' : 'Password'}
              </span>
              <div className="mt-1.5 flex items-center gap-2.5 rounded-md border border-mist bg-white px-3.5 py-2.5 transition-colors focus-within:border-ink">
                <Lock size={15} className="text-muted" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={mode === 'signin' ? 1 : 8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full min-w-0 bg-transparent text-sm text-ink outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="text-muted transition-colors hover:text-ink"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </label>

            {mode !== 'signin' && (
              <div className="rounded-md border border-mist bg-cloud p-3.5">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
                  Password Requirements
                </p>
                <ul className="space-y-1.5">
                  {passwordRules.map((rule) => (
                    <li
                      key={rule.label}
                      className={`flex items-center gap-2 text-xs ${
                        rule.met ? 'font-semibold text-ink' : 'text-muted'
                      }`}
                    >
                      <Check
                        size={13}
                        className={rule.met ? 'text-brand-red' : 'text-muted/40'}
                      />
                      {rule.label}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {mode === 'signin' && (
              <div className="flex items-center justify-between text-xs">
                <label className="flex cursor-pointer items-center gap-2 text-muted">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-3.5 w-3.5 rounded-sm accent-[#C8102E]"
                  />
                  <span>Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={() => switchMode('forgot', '/account/forgot-password')}
                  className="font-semibold text-brand-red hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-md bg-ink px-5 py-3.5 text-xs font-semibold text-white transition-colors hover:bg-brand-red"
            >
              <span>
                {mode === 'signin'
                  ? 'Sign In'
                  : mode === 'signup'
                  ? 'Create Account'
                  : 'Update Password'}
              </span>
              <ArrowRight size={14} />
            </button>
          </form>

          <p className="mt-6 text-center text-[11px] text-muted">
            By continuing, you agree to our{' '}
            <Link to="/terms" className="font-semibold text-ink hover:text-brand-red">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link to="/privacy-policy" className="font-semibold text-ink hover:text-brand-red">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
