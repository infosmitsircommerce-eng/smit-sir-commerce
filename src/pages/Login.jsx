import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Bookmark, BarChart3, Eye, EyeOff, Loader2, MailCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const COPY = {
  login: ['Sign in', 'Open your dashboard and pick up where you left off.', 'Sign in'],
  signup: ['Create your account', 'Use your email to set up your free student account.', 'Create account'],
  confirm: ['Check your email', '', 'Verify code'],
  forgot: ['Forgot your password?', 'Enter your email and we’ll send you a reset link.', 'Send reset link'],
  reset: ['Set a new password', 'Choose a password you can remember.', 'Save new password'],
};
const field = 'mt-1.5 min-h-12 w-full rounded-xl border border-[#bac8bf] bg-white px-3.5 text-base text-[#173931] placeholder:text-[#62746c] focus:border-[#28614f] focus:outline-none focus:ring-2 focus:ring-[#28614f]/30';
const action = 'inline-flex min-h-11 items-center rounded-md font-semibold text-[#235846] underline decoration-[#8ba49a] underline-offset-4 hover:text-[#173931] focus-visible:outline focus-visible:outline-offset-2 disabled:opacity-50';

function safeNextPath(value) {
  if (!value?.startsWith('/') || /^\/[\/\\]/.test(value)) return '';
  const url = new URL(value, window.location.origin);
  if (url.origin !== window.location.origin || /^\/(login|reset-password)\/?$/.test(url.pathname)) return '';
  return `${url.pathname}${url.search}${url.hash}`;
}

function friendlyError(error, fallback) {
  switch (error?.code) {
    case 'invalid_credentials': return 'That email and password don’t match. Check them or reset your password.';
    case 'otp_expired': return 'That code has expired or is incorrect. Request a new email and try again.';
    case 'weak_password': return 'Choose a stronger password with at least 6 characters.';
    case 'over_email_send_rate_limit': return 'Please wait a minute before requesting another email.';
    case 'over_request_rate_limit': return 'Too many attempts. Wait a moment and try again.';
    case 'same_password': return 'Choose a password different from your current one.';
    default: return fallback;
  }
}

export default function Login({ recovery = false }) {
  const { user, profile, loading, emailLinkError, isRecoveryLink, signIn, signUp, verifySignUp, resendSignUp, resetPassword, updatePassword } = useAuth();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const routeMode = params.get('mode');
  const mode = recovery ? 'reset' : (['signup', 'forgot', 'confirm'].includes(routeMode) ? routeMode : 'login');
  const nextPath = safeNextPath(params.get('next') || params.get('redirect'));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(emailLinkError && !recovery ? 'That email link has expired or is invalid. Enter your details to request a new email.' : '');
  const [notice, setNotice] = useState('');
  const [email, setEmail] = useState('');
  const [confirmationEmail, setConfirmationEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [code, setCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const heading = useRef(null);
  const lastMode = useRef(mode);

  useEffect(() => {
    if (mode === lastMode.current) return;
    lastMode.current = mode;
    heading.current?.focus();
  }, [mode]);

  useEffect(() => {
    if (loading || !user || mode === 'reset') return;
    const owner = profile?.is_admin === true || profile?.role === 'admin';
    const destination = owner ? '/admin' : profile?.onboarding_completed ? '/dashboard' : '/onboarding';
    navigate(nextPath || destination, { replace: true });
  }, [loading, mode, navigate, nextPath, profile, user]);

  function changeMode(next, message = '') {
    setError('');
    setNotice(message);
    setCode('');
    setShowCode(false);
    setShowPassword(false);
    setPassword('');
    const updated = new URLSearchParams();
    if (next !== 'login') updated.set('mode', next);
    if (nextPath) updated.set('next', nextPath);
    setParams(updated, { replace: true });
  }

  async function sendConfirmation(address) {
    const { error: resendError } = await resendSignUp(address);
    if (resendError) {
      setError(friendlyError(resendError, 'We couldn’t send another verification email. Check the address or try again in a moment.'));
      return;
    }
    setConfirmationEmail(address);
    setNotice('Verification email requested. Check your inbox and spam folder.');
  }

  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    setError('');
    setNotice('');
    setPending(true);
    const address = email.trim();
    try {
      if (mode === 'signup') {
        if (!name.trim()) {
          setError('Enter your name.');
          return;
        }
        const { data, error: signupError } = await signUp(address, password, name.trim());
        if (signupError) {
          setError(friendlyError(signupError, 'We couldn’t create your account. Check your details and try again.'));
        } else if (!data?.session) {
          setConfirmationEmail(address);
          changeMode('confirm');
        }
      } else if (mode === 'login') {
        const { error: loginError } = await signIn(address, password);
        if (loginError?.code === 'email_not_confirmed') {
          setConfirmationEmail(address);
          changeMode('confirm', 'Verify your email to sign in. You can request a new email below.');
        } else if (loginError) {
          setError(friendlyError(loginError, 'We couldn’t sign you in. Please try again.'));
        }
      } else if (mode === 'confirm') {
        if (!showCode) {
          await sendConfirmation(address);
        } else {
          const { error: verificationError } = await verifySignUp(address, code.trim());
          if (verificationError) setError(friendlyError(verificationError, 'We couldn’t verify that code. Check it or request a new email.'));
        }
      } else if (mode === 'forgot') {
        const { error: resetError } = await resetPassword(address);
        if (resetError) {
          setError(friendlyError(resetError, 'We couldn’t send a reset email. Please try again.'));
        } else {
          setNotice('If an account uses this address, a reset link will arrive by email. Check your spam folder too.');
        }
      } else if (isRecoveryLink && user) {
        const { error: updateError } = await updatePassword(password);
        if (updateError) {
          setError(friendlyError(updateError, 'We couldn’t save your password. Request a fresh reset link and try again.'));
        } else {
          navigate(profile?.onboarding_completed ? '/dashboard' : '/onboarding', { replace: true });
        }
      }
    } catch {
      setError('We couldn’t connect. Check your internet connection and try again.');
    } finally {
      setPending(false);
    }
  }

  const [title, description, buttonText] = COPY[mode];
  const hasPassword = mode === 'login' || mode === 'signup' || mode === 'reset';
  const invalidRecovery = recovery && !loading && (!isRecoveryLink || !user || emailLinkError);
  const showEmail = mode !== 'reset' && (mode !== 'confirm' || !confirmationEmail || showCode);

  return (
    <main className="min-h-screen bg-[#f7f5ee] text-[#173931]">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-5 py-3.5 sm:px-8">
        <Link to="/" className="flex min-h-11 items-center gap-2.5 rounded-md font-bold focus-visible:outline focus-visible:outline-offset-2">
          <img width="36" height="36" src="/favicon-96.png" alt="" className="rounded-lg" />
          Smit Sir Commerce
        </Link>
        <Link to="/study-material" className={`${action} gap-2 text-sm no-underline`}>
          <ArrowLeft size={15} aria-hidden="true" /> Browse free notes
        </Link>
      </header>

      <div className="mx-auto max-w-[65rem] px-4 pb-8 pt-2 sm:px-8 sm:pt-8">
        <div className="grid overflow-hidden rounded-3xl border border-[#dbe3dc] bg-white shadow-[0_18px_60px_-40px_#123628] md:grid-cols-[0.9fr_1.1fr]">
          <aside className="hidden flex-col justify-center overflow-hidden bg-[#173d33] p-10 text-[#f7f5ee] md:flex lg:p-14">
            <BookOpen className="mb-6 h-11 w-11 text-[#f5d189]" strokeWidth={1.6} aria-hidden="true" />
            <h2 className="font-serif text-4xl leading-tight lg:text-5xl">Your Commerce<br />study dashboard</h2>
            <p className="mt-4 max-w-[23ch] leading-7 text-[#d6e5db]">For Class 11 and 12 students from CBSE and GSEB.</p>
            <ul className="mt-9 space-y-4 border-t border-[#719389]/60 pt-6 text-sm font-semibold">
              <li className="flex items-center gap-3"><BarChart3 size={18} className="text-[#f5d189]" aria-hidden="true" />Track your quiz and test progress</li>
              <li className="flex items-center gap-3"><Bookmark size={18} className="text-[#f5d189]" aria-hidden="true" />Find your Premium purchases</li>
            </ul>
          </aside>

          <section className="flex min-w-0 flex-col justify-center p-5 sm:p-10 lg:px-16 lg:py-12" aria-labelledby="account-heading">
            {mode === 'confirm' && <MailCheck size={36} strokeWidth={1.55} className="mb-4" aria-hidden="true" />}
            <h1 ref={heading} id="account-heading" tabIndex={-1} className="font-serif text-3xl leading-tight outline-none sm:text-4xl">{title}</h1>
            {description && <p className="mt-2 text-sm leading-relaxed text-[#486158]">{description}</p>}
            {mode === 'confirm' && (
              <p className="mt-2 break-words text-sm leading-relaxed text-[#486158]">
                Open the verification link in your email{confirmationEmail && <> to <strong>{confirmationEmail}</strong></>}. Check your spam folder if it’s missing.
              </p>
            )}
            {error && <p role="alert" className="mt-4 rounded-xl border border-[#ebc9c3] bg-[#fff4f1] p-3 text-sm leading-relaxed text-[#922d27]">{error}</p>}
            {notice && <p role="status" className="mt-4 rounded-xl border border-[#cae1d4] bg-[#edf7ef] p-3 text-sm leading-relaxed text-[#23513d]">{notice}</p>}
            {recovery && loading ? <p role="status" className="mt-5 text-sm">Checking your reset link…</p> : invalidRecovery ? (
              <div className="mt-5 text-sm">
                <p role="alert">This reset link is invalid or has expired.</p>
                <Link className={action} to="/login?mode=forgot">Request a new link</Link>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-5 space-y-3.5" aria-busy={pending}>
                {mode === 'signup' && (
                  <label className="block text-sm font-semibold">Full name
                    <input className={field} name="name" autoComplete="name" maxLength={100} value={name} onChange={(event) => setName(event.target.value)} required />
                  </label>
                )}
                {showEmail && (
                  <label className="block text-sm font-semibold">Email address
                    <input className={field} name="email" type="email" autoComplete="email" autoCapitalize="none" spellCheck={false} value={email} onChange={(event) => setEmail(event.target.value)} required />
                  </label>
                )}
                {hasPassword && (
                  <div>
                    <label htmlFor="account-password" className="text-sm font-semibold">{mode === 'reset' ? 'New password' : 'Password'}</label>
                    <div className="relative">
                      <input id="account-password" className={`${field} pr-12`} name="password" type={showPassword ? 'text' : 'password'} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={(event) => setPassword(event.target.value)} minLength={mode === 'login' ? undefined : 6} aria-describedby={mode === 'login' ? undefined : 'password-hint'} required />
                      <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} className="absolute bottom-0.5 right-0.5 grid h-11 w-11 place-items-center rounded-lg text-[#486158] focus-visible:outline" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <EyeOff size={19} aria-hidden="true" /> : <Eye size={19} aria-hidden="true" />}
                      </button>
                    </div>
                    {mode !== 'login' && <p id="password-hint" className="mt-1.5 text-xs text-[#486158]">At least 6 characters.</p>}
                  </div>
                )}
                {mode === 'login' && (
                  <div className="flex justify-end">
                    <button type="button" disabled={pending} className={`${action} -my-2 text-sm`} onClick={() => changeMode('forgot')}>Forgot password?</button>
                  </div>
                )}
                {mode === 'confirm' && showCode && (
                  <label className="block text-sm font-semibold">Verification code
                    <input className={field} name="otp" autoComplete="one-time-code" inputMode="numeric" pattern="[0-9]{6,10}" maxLength={10} value={code} onChange={(event) => setCode(event.target.value)} required />
                  </label>
                )}
                <button type="submit" disabled={pending || loading} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1e503f] px-4 text-sm font-bold text-white hover:bg-[#173d33] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60">
                  {pending ? <><Loader2 size={18} className="motion-safe:animate-spin" aria-hidden="true" /> Please wait…</> : <>{mode === 'confirm' && !showCode ? 'Resend verification email' : buttonText}<ArrowRight size={17} aria-hidden="true" /></>}
                </button>
              </form>
            )}
            {mode === 'confirm' && (
              <div className="mt-1 flex flex-wrap gap-x-4 text-sm">
                <button type="button" className={action} disabled={pending} onClick={() => setShowCode(!showCode)}>{showCode ? 'Resend email instead' : 'I received a code'}</button>
                {confirmationEmail && !showCode && <button type="button" className={action} disabled={pending} onClick={() => changeMode('signup')}>Change email address</button>}
              </div>
            )}
            {!recovery && (
              <p className="mt-4 border-t border-[#dde7de] pt-2 text-sm text-[#486158]">
                {mode === 'login' ? 'New here? ' : mode === 'signup' ? 'Already have an account? ' : ''}
                <button type="button" className={action} disabled={pending} onClick={() => changeMode(mode === 'login' ? 'signup' : 'login')}>
                  {mode === 'login' ? 'Create an account' : mode === 'signup' ? 'Sign in' : 'Back to sign in'}
                </button>
              </p>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
