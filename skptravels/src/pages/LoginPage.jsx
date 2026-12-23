import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CircleAlert,
  CircleCheck,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  X,
} from 'lucide-react';
import { ROLES, useAuth } from '../context/AuthContext';
import { authApi } from '../services/api';
import { validateIdentifier } from '../utils/validation';
import { Badge } from '../components/common/Badge';
import { BrandLogo } from '../components/common/BrandLogo';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { FormInput } from '../components/common/FormInput';

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const fromPath = useLocation().state?.from?.pathname || null;

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotIdentifier, setForgotIdentifier] = useState('');
  const [forgotStatus, setForgotStatus] = useState({ type: '', message: '' });
  const [forgotBusy, setForgotBusy] = useState(false);

  const validate = () => {
    const nextErrors = {};
    const idErr = validateIdentifier(identifier);
    if (idErr) nextErrors.identifier = idErr;
    if (!password) nextErrors.password = 'Password is required.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    setSuccessMsg('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await login({
        identifier: identifier.trim(),
        password,
        rememberMe,
      });
      const role = res?.user?.role;
      setSuccessMsg('Signed in successfully. Redirecting to your account...');
      setTimeout(() => {
        if (fromPath) {
          navigate(fromPath, { replace: true });
        } else if (role === ROLES.ADMIN) {
          navigate('/admin', { replace: true });
        } else if (role === ROLES.DRIVER) {
          navigate('/driver', { replace: true });
        } else {
          navigate('/profile', { replace: true });
        }
      }, 650);
    } catch (err) {
      setServerError(
        err.message || 'Unable to sign in. Please verify your credentials.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    const idErr = validateIdentifier(forgotIdentifier);
    if (idErr) {
      setForgotStatus({ type: 'error', message: idErr });
      return;
    }

    setForgotBusy(true);
    setForgotStatus({ type: '', message: '' });
    try {
      const res = await authApi.forgotPassword({
        identifier: forgotIdentifier.trim(),
      });
      setForgotStatus({
        type: 'success',
        message:
          res?.message ||
          'If an account matches those details, a password reset link/OTP has been dispatched.',
      });
    } catch (err) {
      setForgotStatus({
        type: 'error',
        message: err.message || 'Could not process password reset request.',
      });
    } finally {
      setForgotBusy(false);
    }
  };

  return (
    <section className="relative min-h-screen bg-navy-950 pb-20 pt-32 lg:pt-40">
      <div className="container-luxury">
        <div className="mx-auto grid max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-gold-300/25 bg-white shadow-2xl lg:grid-cols-12">
          <div className="flex flex-col justify-between bg-navy-900 p-8 text-white sm:p-10 lg:col-span-5">
            <div>
              <BrandLogo variant="light" size="md" showTagline />
              <Badge
                variant="outline"
                icon={ShieldCheck}
                className="mt-8"
              >
                Secure Member Access
              </Badge>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-white">
                Welcome Back to SKP Travels
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-navy-200">
                Access your reserved cars, tourist coach tickets, Tamil Nadu
                tour itineraries, and role-specific portals for Travellers,
                Drivers, and Administrators.
              </p>
            </div>

            <div className="mt-10 space-y-3 rounded-2xl border border-navy-700 bg-navy-950/75 p-4 text-xs text-navy-200">
              <p className="font-semibold uppercase tracking-wider text-gold-300">
                Role-Based Security
              </p>
              <p>
                Authentication runs against our Express.js &amp; MongoDB backend
                using bcrypt password hashing and signed JWT sessions.
              </p>
            </div>
          </div>

          <div className="p-8 sm:p-10 lg:col-span-7">
            <h2 className="font-display text-3xl font-bold text-navy-900">
              Sign In
            </h2>
            <p className="mt-1 text-sm text-navy-600">
              New to SKP Travels?{' '}
              <Link
                to="/register"
                className="font-semibold text-gold-700 hover:text-navy-950"
              >
                Create an account
              </Link>
            </p>

            {serverError && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
              >
                <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{serverError}</span>
              </div>
            )}

            {successMsg && (
              <div
                role="status"
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800"
              >
                <CircleCheck className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="mt-6 space-y-5"
              noValidate
            >
              <FormInput
                id="login-identifier"
                label="Email or Mobile Number"
                type="text"
                required
                icon={Mail}
                placeholder="you@example.com or 9840012345"
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  if (errors.identifier) {
                    setErrors((prev) => ({ ...prev, identifier: '' }));
                  }
                }}
                error={errors.identifier}
                autoComplete="username"
              />

              <FormInput
                id="login-password"
                label="Password"
                type="password"
                required
                icon={Lock}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) {
                    setErrors((prev) => ({ ...prev, password: '' }));
                  }
                }}
                error={errors.password}
                autoComplete="current-password"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-navy-700">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-navy-300 accent-navy-900"
                  />
                  Remember Me
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setForgotOpen(true);
                    setForgotIdentifier(identifier);
                    setForgotStatus({ type: '', message: '' });
                  }}
                  className="text-xs font-semibold text-gold-700 transition-colors hover:text-navy-950"
                >
                  Forgot Password?
                </button>
              </div>

              <Button
                type="submit"
                variant="gold"
                size="lg"
                fullWidth
                disabled={submitting}
                rightIcon={ArrowRight}
              >
                {submitting ? 'Signing In...' : 'Sign In Securely'}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {forgotOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="forgot-title"
        >
          <div
            className="absolute inset-0 bg-navy-950/75 backdrop-blur-sm"
            onClick={() => setForgotOpen(false)}
          />
          <Card
            hoverable={false}
            className="relative z-10 w-full max-w-md border-gold-300/40 bg-white p-6 shadow-2xl sm:p-7"
          >
            <button
              type="button"
              onClick={() => setForgotOpen(false)}
              aria-label="Close forgot password dialog"
              className="absolute right-4 top-4 rounded-full p-1.5 text-navy-500 hover:bg-navy-50 hover:text-navy-900"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-300">
              <KeyRound className="h-5 w-5" />
            </div>

            <h3
              id="forgot-title"
              className="mt-4 font-display text-2xl font-bold text-navy-900"
            >
              Reset Your Password
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-navy-600">
              Enter your registered email address or mobile number to request
              password reset instructions.
            </p>

            {forgotStatus.message && (
              <div
                className={`mt-4 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                  forgotStatus.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-red-200 bg-red-50 text-red-700'
                }`}
              >
                {forgotStatus.message}
              </div>
            )}

            <form onSubmit={handleForgotSubmit} className="mt-5 space-y-4">
              <FormInput
                id="forgot-identifier"
                label="Email or Mobile Number"
                value={forgotIdentifier}
                onChange={(e) => setForgotIdentifier(e.target.value)}
                placeholder="you@example.com or 9840012345"
                required
              />
              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setForgotOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="gold"
                  size="sm"
                  fullWidth
                  disabled={forgotBusy}
                >
                  {forgotBusy ? 'Sending...' : 'Send Reset Request'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </section>
  );
};
