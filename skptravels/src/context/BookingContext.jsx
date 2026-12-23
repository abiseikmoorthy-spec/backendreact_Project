import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { bookingsApi } from '../services/api';
import { validateCouponCode } from '../utils/formatters';

const BookingContext = createContext(null);

const DRAFT_STORAGE_KEY = 'skp_booking_draft';
const CONFIRMED_STORAGE_KEY = 'skp_confirmed_booking';

const readSessionJson = (key) => {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const generateBookingId = (serviceType = 'TRIP') => {
  const prefixMap = {
    'Car Rental': 'CAR',
    'Tourist Bus': 'BUS',
    'Tour Package': 'PKG',
    'Custom Tour Package': 'CST',
  };
  const code = prefixMap[serviceType] || 'TRV';
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `SKP-${code}-${datePart}-${randomPart}`;
};

export const BookingProvider = ({ children }) => {
  const [bookingDraft, setBookingDraft] = useState(() =>
    readSessionJson(DRAFT_STORAGE_KEY)
  );
  const [confirmedBooking, setConfirmedBooking] = useState(() =>
    readSessionJson(CONFIRMED_STORAGE_KEY)
  );
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [pendingCouponCode, setPendingCouponCode] = useState(null);
  const [redeemedPointsRequested, setRedeemedPointsRequested] = useState(0);

  useEffect(() => {
    try {
      if (bookingDraft) {
        sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(bookingDraft));
      } else {
        sessionStorage.removeItem(DRAFT_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [bookingDraft]);

  useEffect(() => {
    try {
      if (confirmedBooking) {
        sessionStorage.setItem(
          CONFIRMED_STORAGE_KEY,
          JSON.stringify(confirmedBooking)
        );
      } else {
        sessionStorage.removeItem(CONFIRMED_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [confirmedBooking]);

  const startCheckout = useCallback((draft) => {
    setBookingDraft(draft);
    setAppliedCoupon(null);
    setRedeemedPointsRequested(0);
    setConfirmedBooking(null);
  }, []);

  const pricingSummary = useMemo(() => {
    if (!bookingDraft) return null;

    const basePrice = Number(bookingDraft.basePrice) || 0;
    const additionalCharges = Number(bookingDraft.additionalCharges) || 0;
    const taxes = Number(bookingDraft.taxes) || 0;
    const subtotalBeforeDiscount = basePrice + additionalCharges + taxes;

    let discountAmount = 0;
    let activeCoupon = appliedCoupon;

    if (appliedCoupon) {
      const check = validateCouponCode(
        appliedCoupon.code,
        subtotalBeforeDiscount
      );
      if (check.valid) {
        discountAmount = check.discountAmount;
      } else {
        activeCoupon = null;
      }
    }

    const afterCoupon = Math.max(subtotalBeforeDiscount - discountAmount, 0);
    const pointsDiscount = Math.min(
      Math.max(redeemedPointsRequested, 0),
      afterCoupon
    );
    const finalAmount = Math.max(afterCoupon - pointsDiscount, 0);

    return {
      basePrice,
      additionalCharges,
      taxes,
      subtotalBeforeDiscount,
      discountAmount,
      pointsDiscount,
      finalAmount,
      activeCoupon,
    };
  }, [bookingDraft, appliedCoupon, redeemedPointsRequested]);

  const applyCoupon = useCallback(
    (rawCode) => {
      if (!pricingSummary) {
        return { valid: false, error: 'No active booking found.' };
      }
      const result = validateCouponCode(
        rawCode,
        pricingSummary.subtotalBeforeDiscount
      );
      if (result.valid) {
        setAppliedCoupon(result.coupon);
      }
      return result;
    },
    [pricingSummary]
  );

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
    setPendingCouponCode(null);
  }, []);

  const applyPointsRedemption = useCallback((requested, available) => {
    const safeAvailable = Math.max(Math.floor(Number(available) || 0), 0);
    const safeRequested = Math.max(Math.floor(Number(requested) || 0), 0);
    const applied = Math.min(safeRequested, safeAvailable);
    setRedeemedPointsRequested(applied);
    return applied;
  }, []);

  const removePointsRedemption = useCallback(() => {
    setRedeemedPointsRequested(0);
  }, []);

  const confirmBooking = useCallback(
    (passengerDetails) => {
      if (!bookingDraft || !pricingSummary) return null;

      const booking = {
        bookingId: generateBookingId(bookingDraft.serviceType),
        createdAt: new Date().toISOString(),
        ...bookingDraft,
        passengerDetails,
        pricing: {
          basePrice: pricingSummary.basePrice,
          additionalCharges: pricingSummary.additionalCharges,
          taxes: pricingSummary.taxes,
          subtotalBeforeDiscount: pricingSummary.subtotalBeforeDiscount,
          discountAmount: pricingSummary.discountAmount,
          pointsRedeemed: pricingSummary.pointsDiscount,
          couponCode: pricingSummary.activeCoupon?.code || null,
          finalAmount: pricingSummary.finalAmount,
        },
        paymentStatus: 'PENDING_GATEWAY',
        paymentDetails: null,
      };

      setConfirmedBooking(booking);
      bookingsApi.create(booking).catch(() => {});
      return booking;
    },
    [bookingDraft, pricingSummary]
  );

  const updatePaymentStatus = useCallback((updates) => {
    setConfirmedBooking((prev) => {
      if (!prev) return prev;
      if (updates?.paymentStatus) {
        bookingsApi
          .verifyPayment(prev.bookingId, updates.paymentStatus)
          .catch(() => {});
      }
      return { ...prev, ...updates };
    });
  }, []);

  const resetBookingFlow = useCallback(() => {
    setBookingDraft(null);
    setAppliedCoupon(null);
    setPendingCouponCode(null);
    setRedeemedPointsRequested(0);
    setConfirmedBooking(null);
  }, []);

  const value = {
    bookingDraft,
    pricingSummary,
    appliedCoupon,
    pendingCouponCode,
    setPendingCouponCode,
    redeemedPointsRequested,
    confirmedBooking,
    startCheckout,
    applyCoupon,
    removeCoupon,
    applyPointsRedemption,
    removePointsRedemption,
    confirmBooking,
    updatePaymentStatus,
    resetBookingFlow,
  };

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
};

export const useBooking = () => {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return ctx;
};
