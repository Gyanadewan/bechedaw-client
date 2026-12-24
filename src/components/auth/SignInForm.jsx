'use client';

import { useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  FiAlertCircle,
  FiArrowRight,
  FiCheckCircle,
  FiEye,
  FiEyeOff,
  FiLoader,
  FiLock,
  FiMail,
  FiShoppingBag,
} from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { getDashboardPathForRole, signIn } from '@/lib/auth-client';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
// Only the email (never the password) is remembered, and only after a
// verified successful sign-in.
const REMEMBERED_EMAIL_KEY = 'bechedaw:remembered-email';

const inputClassName = (hasError) =>
  `w-full rounded-xl border bg-white py-3 pr-4 pl-11 text-[15px] text-gray-900 shadow-sm transition outline-none placeholder:text-gray-400 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 ${
    hasError
      ? 'border-rose-300 focus:border-rose-400 focus:ring-4 focus:ring-rose-500/10'
      : 'border-gray-200 focus:border-[#16A34A]/50 focus:ring-4 focus:ring-[#16A34A]/10'
  }`;

const focusRingClassName =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40';

function validateField(name, value) {
  if (name === 'email') {
    if (!value.trim()) {
      return 'Please enter your email address.';
    }
    if (!EMAIL_PATTERN.test(value.trim())) {
      return 'Please enter a valid email address.';
    }
  }

  if (name === 'password') {
    if (!value) {
      return 'Please enter your password.';
    }
    if (value.length < MIN_PASSWORD_LENGTH) {
      return `Your password must be at least ${MIN_PASSWORD_LENGTH} characters long.`;
    }
  }

  return '';
}

function validateForm(email, password) {
  return {
    email: validateField('email', email),
    password: validateField('password', password),
  };
}

/**
 * Maps provider/auth errors to friendly, non-technical messages.
 * No toast/notification library is installed in this project, so feedback
 * is shown inline (see the `role="alert"` / `role="status"` regions below).
 */
function getFriendlyAuthError(error) {
  if (error?.code === 'INVALID_EMAIL_OR_PASSWORD' || error?.status === 401 || error?.status === 403) {
    return 'Incorrect email or password. Please check your details and try again.';
  }

  if (error?.status === 400) {
    return 'Please check your email and password, then try again.';
  }

  if (error?.status === 429) {
    return 'Too many sign-in attempts. Please wait a moment and try again.';
  }

  return 'We could not sign you in right now. Please try again in a moment.';
}

// localStorage as an external store: empty on the server, so the first
// client render matches the server HTML (no hydration mismatch).
function subscribeRememberedEmail(onStoreChange) {
  window.addEventListener('storage', onStoreChange);
  return () => window.removeEventListener('storage', onStoreChange);
}

function getRememberedEmailSnapshot() {
  try {
    return window.localStorage.getItem(REMEMBERED_EMAIL_KEY) ?? '';
  } catch {
    return '';
  }
}

function getServerRememberedEmailSnapshot() {
  return '';
}

function FieldError({ id, message }) {
  if (!message) {
    return null;
  }

  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-sm text-rose-600">
      <FiAlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
      {message}
    </p>
  );
}

export default function SignInForm() {
  const router = useRouter();
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const rememberedEmail = useSyncExternalStore(
    subscribeRememberedEmail,
    getRememberedEmailSnapshot,
    getServerRememberedEmailSnapshot,
  );
  // Local edits override the remembered values; null means "not edited yet".
  const [emailOverride, setEmailOverride] = useState(null);
  const [rememberMeOverride, setRememberMeOverride] = useState(null);
  const email = emailOverride ?? rememberedEmail;
  const rememberMe = rememberMeOverride ?? Boolean(rememberedEmail);
  const setEmail = (value) => setEmailOverride(value);
  const setRememberMe = (value) => setRememberMeOverride(value);

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);

  const isBusy = isSubmitting || isGoogleSubmitting;

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === 'email') {
      setEmail(value);
    } else if (name === 'password') {
      setPassword(value);
    }

    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: '' }));
    }
    setFormError('');
    setSuccessMessage('');
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setErrors((current) => ({ ...current, [name]: validateField(name, value) }));
  };

  const focusFirstError = (nextErrors) => {
    if (nextErrors.email) {
      emailRef.current?.focus();
    } else if (nextErrors.password) {
      passwordRef.current?.focus();
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validateForm(email, password);
    setErrors(nextErrors);

    if (nextErrors.email || nextErrors.password) {
      focusFirstError(nextErrors);
      return;
    }

    setIsSubmitting(true);
    setFormError('');
    setSuccessMessage('');

    try {
      const { data, error } = await signIn.email({
        email: email.trim(),
        password,
        rememberMe,
      });

      if (error || !data?.user) {
        setFormError(getFriendlyAuthError(error));
        return;
      }

      // Reached only after Better Auth verifies the credentials.
      try {
        if (rememberMe) {
          window.localStorage.setItem(REMEMBERED_EMAIL_KEY, email.trim());
        } else {
          window.localStorage.removeItem(REMEMBERED_EMAIL_KEY);
        }
      } catch {
        // Non-critical: failing to remember the email must not block sign-in.
      }

      setSuccessMessage('Signed in successfully. Redirecting…');
      // Redirect by the saved role/status returned in the verified
      // session (never by any frontend selection). Pending sellers go
      // to the pending-status page; the dashboard pages re-verify the
      // role on the server.
      router.replace(
        getDashboardPathForRole(
          data.user.role,
          data.user.sellerStatus,
          data.user.sellerApplicationStatus,
        ),
      );
      router.refresh();
    } catch (error) {
      setFormError(getFriendlyAuthError(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleSubmitting(true);
    setFormError('');
    setSuccessMessage('');

    try {
      const { error } = await signIn.social({
        provider: 'google',
        callbackURL: '/',
      });

      if (error) {
        setFormError(
          "Google sign-in isn't available yet. Please sign in with your email and password instead.",
        );
      }
    } catch {
      setFormError(
        "Google sign-in isn't available yet. Please sign in with your email and password instead.",
      );
    } finally {
      setIsGoogleSubmitting(false);
    }
  };

  return (
    <article className="w-full max-w-md rounded-[1.75rem] border border-gray-100 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.25)] sm:p-8">
      {/* Card header */}
      <div className="text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16A34A] text-white shadow-sm shadow-emerald-600/25">
          <FiShoppingBag className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1
          id="sign-in-heading"
          className="mt-5 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl"
        >
          Welcome back
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-gray-600">
          Sign in to your BecheDaw account to buy, sell and manage your
          listings.
        </p>
      </div>

      {/* Form-level feedback (no notification library is installed) */}
      {formError && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-2.5 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm leading-relaxed text-rose-700"
        >
          <FiAlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{formError}</p>
        </div>
      )}
      {successMessage && !formError && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 flex items-start gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-[#15803D]"
        >
          <FiCheckCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{successMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6">
        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-semibold text-gray-900"
          >
            Email address
          </label>
          <div className="relative">
            <FiMail
              aria-hidden="true"
              className={`pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 ${
                errors.email ? 'text-rose-400' : 'text-gray-400'
              }`}
            />
            <input
              ref={emailRef}
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="you@example.com"
              value={email}
              disabled={isBusy}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={inputClassName(errors.email)}
            />
          </div>
          <FieldError id="email-error" message={errors.email} />
        </div>

        {/* Password */}
        <div className="mt-4">
          <label
            htmlFor="password"
            className="mb-1.5 block text-sm font-semibold text-gray-900"
          >
            Password
          </label>
          <div className="relative">
            <FiLock
              aria-hidden="true"
              className={`pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 ${
                errors.password ? 'text-rose-400' : 'text-gray-400'
              }`}
            />
            <input
              ref={passwordRef}
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              disabled={isBusy}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={errors.password ? true : undefined}
              aria-describedby={errors.password ? 'password-error' : undefined}
              className={`${inputClassName(errors.password)} pr-12`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              disabled={isBusy}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
              className={`absolute top-1/2 right-1.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-gray-500 transition-colors duration-200 hover:bg-emerald-50 hover:text-[#16A34A] disabled:cursor-not-allowed disabled:hover:bg-transparent ${focusRingClassName}`}
            >
              {showPassword ? (
                <FiEyeOff aria-hidden="true" className="h-5 w-5" />
              ) : (
                <FiEye aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          </div>
          <FieldError id="password-error" message={errors.password} />
        </div>

        {/* Remember me / Forgot password */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <label
            htmlFor="remember-me"
            className="flex cursor-pointer items-center gap-2.5 text-sm text-gray-700 select-none"
          >
            <input
              id="remember-me"
              name="rememberMe"
              type="checkbox"
              checked={rememberMe}
              disabled={isBusy}
              onChange={(event) => setRememberMe(event.target.checked)}
              className={`h-4 w-4 shrink-0 cursor-pointer rounded accent-[#16A34A] disabled:cursor-not-allowed ${focusRingClassName}`}
            />
            Remember me
          </label>
          <Link
            href="/forgot-password"
            className={`rounded text-sm font-semibold text-[#16A34A] transition-colors duration-200 hover:text-[#15803D] hover:underline hover:underline-offset-4 ${focusRingClassName}`}
          >
            Forgot password?
          </Link>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isBusy}
          aria-busy={isSubmitting}
          className={`group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#16A34A] px-6 py-3.5 text-[15px] font-semibold whitespace-nowrap text-white shadow-md shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] hover:shadow-lg hover:shadow-emerald-600/25 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-md ${focusRingClassName}`}
        >
          {isSubmitting ? (
            <>
              <FiLoader aria-hidden="true" className="h-5 w-5 animate-spin" />
              Signing in…
            </>
          ) : (
            <>
              Sign In
              <FiArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </>
          )}
        </button>
      </form>

      {/* Divider */}
      <div aria-hidden="true" className="mt-6 flex items-center gap-4">
        <span className="h-px flex-1 bg-gray-200" />
        <span className="text-xs font-medium tracking-wide text-gray-400 uppercase">
          or continue with
        </span>
        <span className="h-px flex-1 bg-gray-200" />
      </div>

      {/* Google sign-in — active once the Better Auth Google provider is configured */}
      <button
        type="button"
        onClick={handleGoogleSignIn}
        disabled={isBusy}
        aria-busy={isGoogleSubmitting}
        className={`mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-gray-200 bg-white px-6 py-3.5 text-sm font-semibold whitespace-nowrap text-gray-800 shadow-sm transition-all duration-200 hover:-translate-y-px hover:border-emerald-200 hover:bg-emerald-50 hover:text-[#16A34A] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-sm ${focusRingClassName}`}
      >
        {isGoogleSubmitting ? (
          <FiLoader aria-hidden="true" className="h-5 w-5 animate-spin" />
        ) : (
          <FcGoogle aria-hidden="true" className="h-5 w-5 shrink-0" />
        )}
        {isGoogleSubmitting ? 'Connecting to Google…' : 'Continue with Google'}
      </button>

      {/* Sign up link */}
      <p className="mt-6 border-t border-gray-100 pt-5 text-center text-sm text-gray-600">
        New to BecheDaw?{' '}
        <Link
          href="/sign-up"
          className={`rounded font-semibold text-[#16A34A] transition-colors duration-200 hover:text-[#15803D] hover:underline hover:underline-offset-4 ${focusRingClassName}`}
        >
          Create an account
        </Link>
      </p>
    </article>
  );
}
