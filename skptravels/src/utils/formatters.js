export const formatINR = (amount = 0) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export const getOffsetDateISO = (offsetDays = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().split('T')[0];
};

export const ACTIVE_COUPONS = [
  {
    code: 'SKPNEW15',
    discountPercent: 15,
    title: 'First Booking — 15% OFF',
    minAmount: 3000,
    expiresAt: '2027-12-31',
    description: '15% off on your first booking of ₹3,000 or more.',
  },
  {
    code: 'FAMILY20',
    discountPercent: 20,
    title: 'Family Trip — 20% OFF',
    minAmount: 15000,
    expiresAt: '2027-12-31',
    description: '20% off on family packages & coaches of ₹15,000+.',
  },
  {
    code: 'WEEKEND10',
    discountPercent: 10,
    title: 'Weekend Special — 10% OFF',
    minAmount: 2500,
    expiresAt: '2027-12-31',
    description: '10% off on weekend hill-station & coastal getaways of ₹2,500+.',
  },
  {
    code: 'FESTIVAL15',
    discountPercent: 15,
    title: 'Festival Offer — 15% OFF',
    minAmount: 5000,
    expiresAt: '2027-12-31',
    description: '15% off on Pongal, Deepavali & temple circuit bookings of ₹5,000+.',
  },
  {
    code: 'EARLYBIRD12',
    discountPercent: 12,
    title: 'Early Bird Discount — 12% OFF',
    minAmount: 4000,
    expiresAt: '2027-12-31',
    description: '12% off when planning your Tamil Nadu journey in advance (₹4,000+).',
  },
  {
    code: 'TRAVEL10',
    discountPercent: 10,
    title: '10% OFF — Tamil Nadu Traveller Deal',
    minAmount: 2000,
    expiresAt: '2027-12-31',
    description: '10% off on bookings of ₹2,000 or more.',
  },
  {
    code: 'WEEKEND5',
    discountPercent: 5,
    title: '5% OFF — Quick Escape Saver',
    minAmount: 1500,
    expiresAt: '2027-12-31',
    description: '5% off on quick weekend escapes of ₹1,500+.',
  },
];

const EXPIRED_COUPONS = [
  {
    code: 'SKPOLD10',
    discountPercent: 10,
    minAmount: 1000,
    expiresAt: '2025-05-01',
  },
];

const ALL_COUPONS = [...ACTIVE_COUPONS, ...EXPIRED_COUPONS];

export const validateCouponCode = (rawCode, subtotal) => {
  const code = (rawCode || '').trim().toUpperCase();
  if (!code) {
    return { valid: false, error: 'Please enter a coupon code.' };
  }

  const coupon = ALL_COUPONS.find((item) => item.code === code);
  if (!coupon) {
    return {
      valid: false,
      error: `Coupon "${code}" is invalid. Try SKPNEW15, FAMILY20, WEEKEND10, TRAVEL10, or WEEKEND5.`,
    };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(`${coupon.expiresAt}T23:59:59`);
  if (today > expiry) {
    return {
      valid: false,
      error: `Coupon "${coupon.code}" expired on ${coupon.expiresAt}.`,
    };
  }

  if (subtotal < coupon.minAmount) {
    const remaining = coupon.minAmount - subtotal;
    return {
      valid: false,
      error: `Minimum booking amount of ${formatINR(coupon.minAmount)} is required for ${coupon.code} (add ${formatINR(remaining)} more).`,
    };
  }

  const discountAmount = Math.round((subtotal * coupon.discountPercent) / 100);
  return { valid: true, coupon, discountAmount, error: '' };
};
