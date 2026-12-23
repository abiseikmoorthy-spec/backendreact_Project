import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Bus,
  Calendar,
  CarFront,
  CircleAlert,
  CircleCheck,
  Coins,
  Compass,
  MapPin,
  ShieldCheck,
  Tag,
  Ticket,
  Trash2,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';
import { useRewards } from '../context/RewardsContext';
import { ACTIVE_COUPONS, formatINR } from '../utils/formatters';
import {
  normalizeMobile,
  validateEmail,
  validateFullName,
  validateMobile,
} from '../utils/validation';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { availablePoints, redeemPointsForBooking } = useRewards();
  const {
    bookingDraft,
    pricingSummary,
    appliedCoupon,
    pendingCouponCode,
    setPendingCouponCode,
    redeemedPointsRequested,
    applyCoupon,
    removeCoupon,
    applyPointsRedemption,
    removePointsRedemption,
    confirmBooking,
  } = useBooking();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    pickupAddress: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [couponInput, setCouponInput] = useState('');
  const [couponStatus, setCouponStatus] = useState({ type: '', message: '' });
  const [pointsInput, setPointsInput] = useState('');

  useEffect(() => {
    if (bookingDraft && pendingCouponCode && !appliedCoupon) {
      const result = applyCoupon(pendingCouponCode);
      setCouponInput(pendingCouponCode);
      if (result.valid) {
        setCouponStatus({
          type: 'success',
          message: `Offer ${result.coupon.code} auto-applied! You save ${formatINR(result.discountAmount)}.`,
        });
      } else {
        setCouponStatus({ type: 'error', message: result.error });
      }
      setPendingCouponCode(null);
    }
  }, [
    bookingDraft,
    pendingCouponCode,
    appliedCoupon,
    applyCoupon,
    setPendingCouponCode,
  ]);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      fullName:
        prev.fullName ||
        bookingDraft?.prefillPassenger?.name ||
        user?.fullName ||
        '',
      email: prev.email || user?.email || '',
      mobile:
        prev.mobile ||
        bookingDraft?.prefillPassenger?.phone ||
        user?.mobile ||
        '',
    }));
  }, [bookingDraft, user]);

  if (!bookingDraft || !pricingSummary) {
    return (
      <section className="min-h-[82vh] bg-navy-950 pb-20 pt-36 text-white">
        <div className="container-luxury">
          <Card
            variant="navy"
            hoverable={false}
            className="mx-auto max-w-2xl border-gold-400/30 bg-navy-900 p-10 text-center"
          >
            <Badge variant="outline" className="mb-4">
              Checkout Empty
            </Badge>
            <h1 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Select a Car, Tourist Bus, or Tour Package First
            </h1>
            <p className="mt-3 text-sm text-navy-200">
              Choose your preferred vehicle or Tamil Nadu itinerary to review
              itemized fares, apply coupons, and confirm your booking.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button
                to="/car-booking"
                variant="gold"
                size="md"
                leftIcon={CarFront}
              >
                Car Booking
              </Button>
              <Button
                to="/bus-booking"
                variant="outline-light"
                size="md"
                leftIcon={Bus}
              >
                Bus Booking
              </Button>
              <Button
                to="/packages"
                variant="outline-light"
                size="md"
                leftIcon={Compass}
              >
                Tour Packages
              </Button>
            </div>
          </Card>
        </div>
      </section>
    );
  }

  const handleApplyCoupon = (rawCode = couponInput) => {
    const result = applyCoupon(rawCode);
    if (result.valid) {
      setCouponInput(result.coupon.code);
      setCouponStatus({
        type: 'success',
        message: `Coupon ${result.coupon.code} applied! You save ${formatINR(result.discountAmount)} (${result.coupon.discountPercent}% OFF).`,
      });
    } else {
      setCouponStatus({ type: 'error', message: result.error });
    }
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    setCouponInput('');
    setCouponStatus({
      type: 'info',
      message: 'Coupon removed. Original fare restored.',
    });
  };

  const validatePassenger = () => {
    const checks = {
      fullName: validateFullName(form.fullName),
      email: validateEmail(form.email),
      mobile: validateMobile(form.mobile),
    };
    const nextErrors = Object.fromEntries(
      Object.entries(checks).filter(([, msg]) => !!msg)
    );
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validatePassenger()) return;

    const confirmed = confirmBooking({
      fullName: form.fullName.trim(),
      email: form.email.trim().toLowerCase(),
      mobile: normalizeMobile(form.mobile),
      pickupAddress: form.pickupAddress.trim(),
      notes: form.notes.trim(),
      passengersCount: bookingDraft.passengers,
    });

    if (confirmed) {
      if (confirmed.pricing?.pointsRedeemed > 0) {
        redeemPointsForBooking(
          confirmed.bookingId,
          confirmed.pricing.pointsRedeemed
        );
      }
      navigate('/payment');
    }
  };

  return (
    <div>
      <section className="bg-navy-950 pb-14 pt-32 text-white lg:pt-36">
        <div className="container-luxury">
          <Button
            variant="outline-light"
            size="sm"
            leftIcon={ArrowLeft}
            onClick={() => navigate(-1)}
            className="mb-5"
          >
            Back to Selection
          </Button>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Badge variant="outline" className="mb-3">
                SKP Travels Checkout
              </Badge>
              <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                Review &amp; Confirm Your Booking
              </h1>
            </div>
            <Badge variant="gold">{bookingDraft.serviceType}</Badge>
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 py-12 lg:py-16">
        <div className="container-luxury grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-8 lg:col-span-7">
            <Card hoverable={false} className="p-6 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                {bookingDraft.image && (
                  <img
                    src={bookingDraft.image}
                    alt={bookingDraft.itemTitle}
                    className="h-28 w-full shrink-0 rounded-2xl border border-navy-100 object-cover sm:w-40"
                  />
                )}
                <div className="flex-1">
                  <Badge variant="navy" className="mb-2">
                    {bookingDraft.serviceType}
                  </Badge>
                  <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                    {bookingDraft.itemTitle}
                  </h2>
                  {bookingDraft.itemSubtitle && (
                    <p className="mt-1 text-xs font-medium text-navy-500">
                      {bookingDraft.itemSubtitle}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-navy-100 bg-ivory-100 p-4 sm:grid-cols-3">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-navy-400">
                      Pickup &amp; Destination
                    </span>
                    <span className="text-xs font-bold text-navy-900">
                      {bookingDraft.pickup} → {bookingDraft.destination}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-navy-400">
                      Travel Date
                    </span>
                    <span className="text-xs font-bold text-navy-900">
                      {bookingDraft.travelDate}
                      {bookingDraft.pickupTime
                        ? ` • ${bookingDraft.pickupTime}`
                        : ''}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <User className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-navy-400">
                      Travellers
                    </span>
                    <span className="text-xs font-bold text-navy-900">
                      {bookingDraft.passengers}{' '}
                      {bookingDraft.passengers === 1
                        ? 'Passenger'
                        : 'Passengers'}
                    </span>
                  </div>
                </div>
              </div>

              {Array.isArray(bookingDraft.detailsList) &&
                bookingDraft.detailsList.length > 0 && (
                  <div className="mt-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-400">
                      Vehicle / Package Details
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {bookingDraft.detailsList.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-navy-200 bg-white px-3 py-1 text-xs font-medium text-navy-700"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
            </Card>

            <Card hoverable={false} className="p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-navy-900">
                Lead Passenger Details
              </h2>
              <p className="mt-1 text-xs text-navy-500">
                Booking confirmation, chauffeur contact, and e-ticket will be
                sent to these details.
              </p>

              <form
                id="checkout-confirm-form"
                onSubmit={handleSubmit}
                className="mt-6 space-y-4"
                noValidate
              >
                <div>
                  <label
                    htmlFor="chk-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-600"
                  >
                    Full Name *
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    placeholder="e.g. Karthik Subramanian"
                    value={form.fullName}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, fullName: e.target.value }));
                      if (errors.fullName) {
                        setErrors((prev) => ({ ...prev, fullName: '' }));
                      }
                    }}
                    className={`w-full rounded-xl border bg-ivory-100 px-4 py-3 text-sm text-navy-900 focus:bg-white focus:outline-none ${
                      errors.fullName
                        ? 'border-red-400'
                        : 'border-navy-200 focus:border-gold-500'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="chk-email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-600"
                    >
                      Email Address *
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: '' }));
                        }
                      }}
                      className={`w-full rounded-xl border bg-ivory-100 px-4 py-3 text-sm text-navy-900 focus:bg-white focus:outline-none ${
                        errors.email
                          ? 'border-red-400'
                          : 'border-navy-200 focus:border-gold-500'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="chk-mobile"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-600"
                    >
                      Mobile / WhatsApp *
                    </label>
                    <input
                      id="chk-mobile"
                      type="tel"
                      required
                      placeholder="98400 12345"
                      value={form.mobile}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, mobile: e.target.value }));
                        if (errors.mobile) {
                          setErrors((prev) => ({ ...prev, mobile: '' }));
                        }
                      }}
                      className={`w-full rounded-xl border bg-ivory-100 px-4 py-3 text-sm text-navy-900 focus:bg-white focus:outline-none ${
                        errors.mobile
                          ? 'border-red-400'
                          : 'border-navy-200 focus:border-gold-500'
                      }`}
                    />
                    {errors.mobile && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.mobile}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="chk-address"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-600"
                  >
                    Exact Pickup Point / Airport / Hotel
                  </label>
                  <input
                    id="chk-address"
                    type="text"
                    placeholder="e.g. Chennai International Airport T1 / Anna Nagar"
                    value={form.pickupAddress}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        pickupAddress: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-4 py-3 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="chk-notes"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-600"
                  >
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="chk-notes"
                    rows={2}
                    placeholder="Senior seating, child seat, vegetarian dining preference..."
                    value={form.notes}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, notes: e.target.value }))
                    }
                    className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-4 py-2.5 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none"
                  />
                </div>
              </form>
            </Card>
          </div>

          <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-5">
            <Card hoverable={false} className="p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold-700">
                <Tag className="h-4 w-4" />
                <span>Apply Promo Coupon</span>
              </div>

              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Enter code (e.g. SKPNEW15)"
                  aria-label="Coupon code"
                  className="flex-1 rounded-xl border border-navy-200 bg-ivory-100 px-3.5 py-2.5 font-mono text-sm font-semibold uppercase text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none"
                />
                {appliedCoupon ? (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    leftIcon={Trash2}
                    onClick={handleRemoveCoupon}
                  >
                    Remove Coupon
                  </Button>
                ) : (
                  <Button
                    type="button"
                    variant="navy"
                    size="sm"
                    onClick={() => handleApplyCoupon()}
                  >
                    Apply Coupon
                  </Button>
                )}
              </div>

              {couponStatus.message && (
                <div
                  role="status"
                  className={`mt-3 flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                    couponStatus.type === 'success'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : couponStatus.type === 'error'
                        ? 'border-red-200 bg-red-50 text-red-700'
                        : 'border-navy-200 bg-ivory-100 text-navy-700'
                  }`}
                >
                  {couponStatus.type === 'success' ? (
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{couponStatus.message}</span>
                </div>
              )}

              <div className="mt-4 border-t border-navy-100 pt-4">
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-navy-400">
                  Available Demo Coupons (Click to Apply)
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {ACTIVE_COUPONS.map((c) => {
                    const active = appliedCoupon?.code === c.code;
                    return (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => handleApplyCoupon(c.code)}
                        className={`rounded-xl border p-2.5 text-left transition-all ${
                          active
                            ? 'border-gold-500 bg-gold-50'
                            : 'border-navy-100 bg-ivory-100 hover:border-gold-400'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold text-navy-900">
                            {c.code}
                          </span>
                          <span className="rounded bg-navy-900 px-1.5 py-0.5 text-[10px] font-bold text-gold-300">
                            {c.discountPercent}% OFF
                          </span>
                        </div>
                        <p className="mt-1 text-[10px] text-navy-500">
                          Min {formatINR(c.minAmount)} • Exp {c.expiresAt}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </Card>

            <Card hoverable={false} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold-700">
                  <Coins className="h-4 w-4" />
                  <span>Redeem Reward Points</span>
                </div>
                <span className="text-xs font-semibold text-navy-700">
                  Available: {availablePoints.toLocaleString('en-IN')} pts
                </span>
              </div>

              {availablePoints > 0 ? (
                <div className="mt-3 flex gap-2">
                  <input
                    type="number"
                    min={0}
                    max={availablePoints}
                    value={pointsInput}
                    onChange={(e) => setPointsInput(e.target.value)}
                    placeholder={`Up to ${availablePoints} pts`}
                    aria-label="Reward points to redeem"
                    className="flex-1 rounded-xl border border-navy-200 bg-ivory-100 px-3.5 py-2 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none"
                  />
                  {redeemedPointsRequested > 0 ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        removePointsRedemption();
                        setPointsInput('');
                      }}
                    >
                      Clear
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      variant="navy"
                      size="sm"
                      onClick={() => {
                        const applied = applyPointsRedemption(
                          pointsInput || availablePoints,
                          availablePoints
                        );
                        setPointsInput(String(applied));
                      }}
                    >
                      Redeem
                    </Button>
                  )}
                </div>
              ) : (
                <p className="mt-2 text-xs text-navy-500">
                  No available points right now. Earn 10 pts per ₹100 on
                  verified bookings!
                </p>
              )}
            </Card>

            <Card
              hoverable={false}
              className="border-gold-300/40 bg-white p-6 shadow-luxury sm:p-7"
            >
              <div className="flex items-center justify-between border-b border-navy-100 pb-4">
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  Fare Breakdown
                </h2>
                <Ticket className="h-5 w-5 text-gold-600" />
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between text-navy-700">
                  <span>Base Price</span>
                  <span className="font-semibold text-navy-900">
                    {formatINR(pricingSummary.basePrice)}
                  </span>
                </div>
                <div className="flex justify-between text-navy-700">
                  <span>
                    {bookingDraft.additionalLabel ||
                      'Additional Charges (Driver / Tolls)'}
                  </span>
                  <span className="font-semibold text-navy-900">
                    {formatINR(pricingSummary.additionalCharges)}
                  </span>
                </div>
                <div className="flex justify-between text-navy-700">
                  <span>Taxes &amp; GST (5%)</span>
                  <span className="font-semibold text-navy-900">
                    {formatINR(pricingSummary.taxes)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-navy-100 pt-2.5 text-navy-700">
                  <span>
                    Coupon Discount{' '}
                    {appliedCoupon ? `(${appliedCoupon.code})` : ''}
                  </span>
                  <span
                    className={`font-semibold ${
                      pricingSummary.discountAmount > 0
                        ? 'text-emerald-700'
                        : 'text-navy-400'
                    }`}
                  >
                    {pricingSummary.discountAmount > 0
                      ? `−${formatINR(pricingSummary.discountAmount)}`
                      : '₹0'}
                  </span>
                </div>

                {pricingSummary.pointsDiscount > 0 && (
                  <div className="flex justify-between text-navy-700">
                    <span>Reward Points Redeemed</span>
                    <span className="font-semibold text-emerald-700">
                      −{formatINR(pricingSummary.pointsDiscount)}
                    </span>
                  </div>
                )}

                <div className="flex items-baseline justify-between border-t border-gold-300/70 pt-3">
                  <span className="text-base font-bold text-navy-900">
                    Final Amount
                  </span>
                  <span className="font-display text-3xl font-bold text-navy-950">
                    {formatINR(pricingSummary.finalAmount)}
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <Button
                  type="submit"
                  form="checkout-confirm-form"
                  variant="gold"
                  size="lg"
                  fullWidth
                  leftIcon={ShieldCheck}
                >
                  Confirm Booking
                </Button>
                <p className="mt-2.5 text-center text-[11px] text-navy-500">
                  Generates your unique SKP Booking ID and opens our test
                  payment page.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};
