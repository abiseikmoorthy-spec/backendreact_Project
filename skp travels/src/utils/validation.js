const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

export const normalizeMobile = (value = '') =>
  value.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');

export const validateFullName = (value = '') => {
  const trimmed = value.trim();
  if (!trimmed) return 'Full name is required.';
  if (trimmed.length < 3) return 'Full name must be at least 3 characters.';
  return '';
};

export const validateEmail = (value = '') => {
  const trimmed = value.trim();
  if (!trimmed) return 'Email address is required.';
  return EMAIL_REGEX.test(trimmed) ? '' : 'Please enter a valid email address.';
};

export const validateMobile = (value = '') => {
  const normalized = normalizeMobile(value);
  if (!normalized) return 'Mobile number is required.';
  return INDIAN_MOBILE_REGEX.test(normalized)
    ? ''
    : 'Enter a valid 10-digit Indian mobile number.';
};

export const validateIdentifier = (value = '') => {
  const trimmed = value.trim();
  if (!trimmed) return 'Email or mobile number is required.';
  if (trimmed.includes('@')) {
    return EMAIL_REGEX.test(trimmed) ? '' : 'Please enter a valid email address.';
  }
  const normalized = normalizeMobile(trimmed);
  return INDIAN_MOBILE_REGEX.test(normalized)
    ? ''
    : 'Enter a valid email or 10-digit mobile number.';
};

export const getPasswordStrength = (password = '') => {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (!password) return { score: 0, label: '' };
  if (score <= 1) return { score, label: 'Weak' };
  if (score === 2) return { score, label: 'Fair' };
  if (score === 3) return { score, label: 'Strong' };
  return { score, label: 'Very Strong' };
};

export const validatePassword = (password = '') => {
  if (!password) return 'Password is required.';
  if (password.length < 8) return 'Password must be at least 8 characters.';
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
    return 'Include both uppercase and lowercase letters.';
  }
  if (!/\d/.test(password)) return 'Include at least one number.';
  return '';
};

export const validateConfirmPassword = (password = '', confirmPassword = '') => {
  if (!confirmPassword) return 'Please confirm your password.';
  return password !== confirmPassword ? 'Passwords do not match.' : '';
};
