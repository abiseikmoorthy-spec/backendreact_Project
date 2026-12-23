import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CarFront,
  CircleAlert,
  CircleCheck,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import { ROLES, useAuth } from '../context/AuthContext';
import {
  getPasswordStrength,
  normalizeMobile,
  validateConfirmPassword,
  validateEmail,
  validateFullName,
  validateMobile,
  validatePassword,
} from '../utils/validation';
import { Badge } from '../components/common/Badge';
import { BrandLogo } from '../components/common/BrandLogo';
import { Button } from '../components/common/Button';
import { FormInput } from '../components/common/FormInput';

const STRENGTH_COLORS = [
  'bg-navy-200',
  'bg-red-500',
  'bg-amber-500',
  'bg-gold-500',
  'bg-emerald-600',
];

export const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    role: ROLES.USER,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const strength = getPasswordStrength(form.password);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }));
    }
  };

  const validate = () => {
    const checks = {
      fullName: validateFullName(form.fullName),
      email: validateEmail(form.email),
      mobile: validateMobile(form.mobile),
      password: validatePassword(form.password),
      confirmPassword: validateConfirmPassword(
        form.password,
        form.confirmPassword
      ),
    };
    const nextErrors = Object.fromEntries(
      Object.entries(checks).filter(([, msg]) => !!msg)
    );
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
      const res = await register({
        fullName: form.fullName.trim(),
        email: form.email.trim().toLowerCase(),
        mobile: normalizeMobile(form.mobile),
        password: form.password,
        confirmPassword: form.confirmPassword,
        role: form.role,
      });
      setSuccessMsg(
        res?.message ||
          'Account created successfully! Redirecting to your profile...'
      );
      setTimeout(() => {
        navigate(form.role === ROLES.DRIVER ? '/driver' : '/profile', {
          replace: true,
        });
      }, 800);
    } catch (err) {
      setServerError(
        err.message || 'Registration failed. Please check your details.'
      );
    } finally {
      setSubmitting(false);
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
                Create Account
              </Badge>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-white">
                Begin Your Journey With SKP Travels
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-navy-200">
                Register as a Traveller or verified Chauffeur partner to manage
                Tamil Nadu tour packages, car rentals, and coach reservations
                seamlessly.
              </p>
            </div>
          </div>

          <div className="p-8 sm:p-10 lg:col-span-7">
            <h2 className="font-display text-3xl font-bold text-navy-900">
              Register
            </h2>
            <p className="mt-1 text-sm text-navy-600">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-semibold text-gold-700 hover:text-navy-950"
              >
                Sign in here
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
              className="mt-6 space-y-4"
              noValidate
            >
              <div>
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-navy-600">
                  Account Role
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: ROLES.USER, label: 'Traveller (User)', icon: User },
                    {
                      id: ROLES.DRIVER,
                      label: 'Chauffeur (Driver)',
                      icon: CarFront,
                    },
                  ].map(({ id, label, icon: Icon }) => {
                    const active = form.role === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => updateField('role', id)}
                        className={`flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-all ${
                          active
                            ? 'border-gold-500 bg-navy-900 text-gold-300 shadow-sm'
                            : 'border-navy-200 bg-ivory-100 text-navy-700 hover:border-gold-400'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        {label}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-1 text-[11px] text-navy-400">
                  Admin accounts are provisioned exclusively through secure
                  backend administration.
                </p>
              </div>

              <FormInput
                id="reg-name"
                label="Full Name"
                type="text"
                required
                icon={User}
                placeholder="e.g. Karthik Subramanian"
                value={form.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                error={errors.fullName}
                autoComplete="name"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormInput
                  id="reg-email"
                  label="Email"
                  type="email"
                  required
                  icon={Mail}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  error={errors.email}
                  autoComplete="email"
                />
                <FormInput
                  id="reg-mobile"
                  label="Mobile Number"
                  type="tel"
                  required
                  icon={Phone}
                  placeholder="98400 12345"
                  value={form.mobile}
                  onChange={(e) => updateField('mobile', e.target.value)}
                  error={errors.mobile}
                  autoComplete="tel"
                />
              </div>

              <div>
                <FormInput
                  id="reg-password"
                  label="Password"
                  type="password"
                  required
                  icon={Lock}
                  placeholder="Min 8 chars, upper, lower & digit"
                  value={form.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  error={errors.password}
                  autoComplete="new-password"
                />

                {form.password && (
                  <div className="mt-2">
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4].map((step) => (
                        <span
                          key={step}
                          className={`h-1.5 flex-1 rounded-full transition-colors ${
                            strength.score >= step
                              ? STRENGTH_COLORS[strength.score]
                              : 'bg-navy-100'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="mt-1 text-[11px] font-medium text-navy-500">
                      Password strength:{' '}
                      <span className="font-semibold text-navy-800">
                        {strength.label}
                      </span>
                    </p>
                  </div>
                )}
              </div>

              <FormInput
                id="reg-confirm-password"
                label="Confirm Password"
                type="password"
                required
                icon={Lock}
                placeholder="Re-enter your password"
                value={form.confirmPassword}
                onChange={(e) => updateField('confirmPassword', e.target.value)}
                error={errors.confirmPassword}
                autoComplete="new-password"
              />

              <Button
                type="submit"
                variant="gold"
                size="lg"
                fullWidth
                disabled={submitting}
                rightIcon={ArrowRight}
              >
                {submitting
                  ? 'Creating Account...'
                  : 'Create SKP Travels Account'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
