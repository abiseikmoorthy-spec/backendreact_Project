import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Bus,
  Cake,
  CalendarDays,
  CarFront,
  Check,
  CircleCheck,
  Coins,
  Compass,
  Copy,
  Gift,
  History,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  Tag,
  TrendingUp,
  UserPlus,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { useRewards } from '../context/RewardsContext';
import { offersCatalog, REWARD_RULES } from '../data/offersData';
import { formatINR } from '../utils/formatters';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { SectionHeading } from '../components/common/SectionHeading';

export const OffersPage = () => {
  const navigate = useNavigate();
  const { bookingDraft, setPendingCouponCode, pendingCouponCode } =
    useBooking();
  const {
    totalPoints,
    availablePoints,
    earnedPoints,
    redeemedPoints,
    history,
    referrals,
    referralCode,
    hasFirstBookingBonus,
    hasClaimedBirthdayThisYear,
    claimBirthdayReward,
    inviteFriend,
  } = useRewards();

  const [selectedOffer, setSelectedOffer] = useState(null);
  const [dob, setDob] = useState('');
  const [bdayFeedback, setBdayFeedback] = useState({ type: '', message: '' });
  const [friendEmail, setFriendEmail] = useState('');
  const [refFeedback, setRefFeedback] = useState({ type: '', message: '' });
  const [copiedReferral, setCopiedReferral] = useState(false);

  const handleApplyOffer = (offer) => {
    setPendingCouponCode(offer.couponCode);
    setSelectedOffer(offer);
    if (bookingDraft) {
      navigate('/checkout');
    }
  };

  const handleClaimBirthday = (e) => {
    e.preventDefault();
    const res = claimBirthdayReward(dob);
    setBdayFeedback({
      type: res.success ? 'success' : 'error',
      message: res.message,
    });
  };

  const handleInviteFriend = (e) => {
    e.preventDefault();
    const res = inviteFriend(friendEmail);
    setRefFeedback({
      type: res.success ? 'success' : 'error',
      message: res.message,
    });
    if (res.success) {
      setFriendEmail('');
    }
  };

  const handleCopyReferral = () => {
    const text = `Book Tamil Nadu trips with SKP Travels using my referral code ${referralCode} and earn welcome rewards!`;
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedReferral(true);
    setTimeout(() => setCopiedReferral(false), 2200);
  };

  return (
    <div>
      <section className="bg-navy-950 pb-16 pt-32 text-white lg:pt-40">
        <div className="container-luxury flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <Badge variant="outline" icon={Sparkles} className="mb-4">
              SKP Circle • Offers &amp; Loyalty Rewards
            </Badge>
            <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Exclusive Offers &amp; Travel Rewards
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-200">
              Enjoy instant fare savings on Tamil Nadu holidays and earn{' '}
              <strong className="text-gold-300">
                10 reward points for every ₹100 spent
              </strong>{' '}
              on verified bookings—redeemable toward future cars, coaches, and
              packages.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              variant="gold"
              size="md"
              onClick={() =>
                document
                  .getElementById('offers-grid')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Browse Offers
            </Button>
            <Button
              variant="outline-light"
              size="md"
              onClick={() =>
                document
                  .getElementById('rewards-dashboard')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Rewards Dashboard
            </Button>
          </div>
        </div>
      </section>

      <section
        id="offers-grid"
        className="scroll-mt-24 bg-ivory-100 py-16 lg:py-24"
      >
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Curated Offers"
            title="Active Promo Codes & Seasonal Discounts"
            subtitle="Every offer includes verified validity dates and applies automatically at checkout when you click Apply Now."
          />

          {(selectedOffer || pendingCouponCode) && (
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-gold-400/60 bg-navy-900 px-6 py-4 text-white shadow-luxury sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
                <div>
                  <p className="text-sm font-semibold text-gold-200">
                    Offer Code{' '}
                    <span className="font-mono font-bold text-white">
                      {selectedOffer?.couponCode || pendingCouponCode}
                    </span>{' '}
                    selected for your next checkout!
                  </p>
                  <p className="text-xs text-navy-200">
                    Choose a Car, Tourist Bus, or Tour Package—this coupon will
                    auto-apply at checkout.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  to="/packages"
                  variant="gold"
                  size="sm"
                  leftIcon={Compass}
                >
                  Packages
                </Button>
                <Button
                  to="/car-booking"
                  variant="outline-light"
                  size="sm"
                  leftIcon={CarFront}
                >
                  Cars
                </Button>
                <Button
                  to="/bus-booking"
                  variant="outline-light"
                  size="sm"
                  leftIcon={Bus}
                >
                  Buses
                </Button>
              </div>
            </div>
          )}

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {offersCatalog.map((offer) => {
              const isSelected = pendingCouponCode === offer.couponCode;
              return (
                <Card key={offer.id} className="flex h-full flex-col p-7">
                  <div className="flex items-center justify-between gap-3">
                    <Badge variant="gold" icon={Tag}>
                      {offer.category}
                    </Badge>
                    <span className="rounded-lg bg-navy-900 px-3 py-1 text-xs font-extrabold tracking-wider text-gold-300">
                      {offer.discountLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-semibold text-navy-900">
                    {offer.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-navy-600">
                    {offer.description}
                  </p>

                  <div className="mt-5 space-y-2 rounded-xl border border-navy-100 bg-ivory-100 p-4 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-navy-500">Promo Code</span>
                      <span className="font-mono font-bold text-navy-900">
                        {offer.couponCode}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-navy-500">Minimum Spend</span>
                      <span className="font-semibold text-navy-900">
                        {offer.minBooking}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-navy-500">
                        <CalendarDays className="h-3.5 w-3.5 text-gold-600" />
                        Valid Until
                      </span>
                      <span className="font-semibold text-navy-900">
                        {offer.expiryDate}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <Button
                      variant={isSelected ? 'navy' : 'gold'}
                      size="md"
                      fullWidth
                      rightIcon={isSelected ? Check : ArrowRight}
                      onClick={() => handleApplyOffer(offer)}
                    >
                      {isSelected ? 'Selected — Pick a Trip' : 'Apply Now'}
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="rewards-dashboard"
        className="scroll-mt-24 bg-navy-950 py-16 text-white lg:py-24"
      >
        <div className="container-luxury">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="SKP Rewards Dashboard"
              title="Earn 10 Points Per ₹100 Spent"
              subtitle="Points are calculated strictly from verified completed bookings and protected against duplicate credits or invalid reuse (1 Point = ₹1 discount at checkout)."
              dark
            />
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-navy-900 px-4 py-2 text-xs font-medium text-gold-200">
              <ShieldCheck className="h-4 w-4 text-gold-400" />
              Verified Ledger Protection Active
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: 'Total Points',
                value: totalPoints,
                sub: 'Lifetime verified balance',
                icon: Award,
                highlight: false,
              },
              {
                label: 'Available Points',
                value: availablePoints,
                sub: `Worth ${formatINR(availablePoints * REWARD_RULES.rupeeValuePerPoint)} off`,
                icon: Coins,
                highlight: true,
              },
              {
                label: 'Earned Points',
                value: earnedPoints,
                sub: 'From bookings & bonuses',
                icon: TrendingUp,
                highlight: false,
              },
              {
                label: 'Redeemed Points',
                value: redeemedPoints,
                sub: 'Applied to bookings',
                icon: Gift,
                highlight: false,
              },
            ].map(({ label, value, sub, icon: Icon, highlight }) => (
              <Card
                key={label}
                variant="navy"
                hoverable={false}
                className={`p-6 ${
                  highlight
                    ? 'border-gold-400 bg-navy-900 shadow-gold-glow'
                    : 'border-navy-700 bg-navy-900/75'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-300">
                    {label}
                  </span>
                  <Icon className="h-5 w-5 text-gold-400" />
                </div>
                <p className="mt-4 font-display text-4xl font-bold text-white">
                  {value.toLocaleString('en-IN')}
                </p>
                <p className="mt-1 text-xs text-gold-300">{sub}</p>
              </Card>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Card
              variant="navy"
              hoverable={false}
              className="border-navy-700 bg-navy-900/80 p-6"
            >
              <div className="flex items-center justify-between">
                <Badge variant="outline">First Booking Bonus</Badge>
                <span className="text-sm font-bold text-gold-300">
                  +{REWARD_RULES.firstBookingBonus} pts
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                Welcome Milestone
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-navy-200">
                Automatically awarded once upon your first verified SKP Travels
                booking. Cannot be claimed multiple times.
              </p>
              <div className="mt-5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    hasFirstBookingBonus
                      ? 'border border-emerald-400/30 bg-emerald-500/20 text-emerald-300'
                      : 'border border-gold-400/30 bg-gold-400/20 text-gold-200'
                  }`}
                >
                  <CircleCheck className="h-3.5 w-3.5" />
                  {hasFirstBookingBonus
                    ? 'Credited Once on First Booking'
                    : 'Ready on Your First Verified Booking'}
                </span>
              </div>
            </Card>

            <Card
              variant="navy"
              hoverable={false}
              className="border-navy-700 bg-navy-900/80 p-6"
            >
              <div className="flex items-center justify-between">
                <Badge variant="outline" icon={Cake}>
                  Birthday Rewards
                </Badge>
                <span className="text-sm font-bold text-gold-300">
                  +{REWARD_RULES.birthdayBonus} pts
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                Annual Birthday Gift
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-navy-200">
                Verify your birth date to claim your once-per-year{' '}
                {REWARD_RULES.birthdayBonus} birthday reward points.
              </p>

              {hasClaimedBirthdayThisYear ? (
                <div className="mt-4 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-2.5 text-xs font-medium text-emerald-200">
                  Birthday bonus already claimed for {new Date().getFullYear()}.
                </div>
              ) : (
                <form onSubmit={handleClaimBirthday} className="mt-4 flex gap-2">
                  <input
                    type="date"
                    required
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    aria-label="Date of birth"
                    className="flex-1 rounded-xl border border-navy-700 bg-navy-950 px-3 py-2 text-xs text-white focus:border-gold-400 focus:outline-none"
                  />
                  <Button type="submit" variant="gold" size="sm">
                    Claim
                  </Button>
                </form>
              )}

              {bdayFeedback.message && (
                <p
                  className={`mt-2.5 text-xs ${
                    bdayFeedback.type === 'success'
                      ? 'text-emerald-300'
                      : 'text-red-300'
                  }`}
                >
                  {bdayFeedback.message}
                </p>
              )}
            </Card>

            <Card
              variant="navy"
              hoverable={false}
              className="border-navy-700 bg-navy-900/80 p-6"
            >
              <div className="flex items-center justify-between">
                <Badge variant="outline" icon={Coins}>
                  Redeem Points
                </Badge>
                <span className="text-sm font-bold text-gold-300">
                  1 Pt = ₹1
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                Use on Future Bookings
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-navy-200">
                You currently have{' '}
                <strong className="text-white">
                  {availablePoints.toLocaleString('en-IN')} points
                </strong>{' '}
                worth {formatINR(availablePoints)} available for direct checkout
                redemption.
              </p>
              <div className="mt-5">
                <Button
                  to={bookingDraft ? '/checkout' : '/packages'}
                  variant="gold"
                  size="sm"
                  fullWidth
                  rightIcon={ArrowRight}
                >
                  {bookingDraft ? 'Redeem at Checkout' : 'Select Trip to Redeem'}
                </Button>
              </div>
            </Card>
          </div>

          <Card
            variant="navy"
            hoverable={false}
            className="mt-10 overflow-hidden border-navy-700 bg-navy-900/90"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy-800 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <History className="h-5 w-5 text-gold-400" />
                <h3 className="font-display text-2xl font-semibold text-white">
                  Reward History
                </h3>
              </div>
              <span className="text-xs text-navy-300">
                Idempotent Ledger • Verified Bookings Only
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-navy-800 bg-navy-950/70 text-[11px] uppercase tracking-wider text-navy-300">
                  <tr>
                    <th className="px-6 py-3.5">Date</th>
                    <th className="px-6 py-3.5">Activity</th>
                    <th className="px-6 py-3.5">Booking Ref</th>
                    <th className="px-6 py-3.5">Type</th>
                    <th className="px-6 py-3.5 text-right">Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-800/80 text-navy-100">
                  {history.map((tx) => (
                    <tr key={tx.id} className="hover:bg-navy-800/40">
                      <td className="whitespace-nowrap px-6 py-4 text-xs text-navy-300">
                        {tx.date}
                      </td>
                      <td className="px-6 py-4 font-medium text-white">
                        {tx.title}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 font-mono text-xs text-gold-300">
                        {tx.bookingId}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                            tx.type === 'REDEEMED'
                              ? 'bg-amber-500/20 text-amber-300'
                              : tx.type === 'BONUS'
                                ? 'bg-gold-400/20 text-gold-300'
                                : 'bg-emerald-500/20 text-emerald-300'
                          }`}
                        >
                          {tx.type}
                        </span>
                      </td>
                      <td
                        className={`whitespace-nowrap px-6 py-4 text-right font-bold ${
                          tx.points < 0 ? 'text-amber-300' : 'text-emerald-300'
                        }`}
                      >
                        {tx.points > 0 ? `+${tx.points}` : tx.points}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>

      <section className="bg-ivory-200/75 py-16 lg:py-24">
        <div className="container-luxury grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Refer & Earn"
              title="Share Tamil Nadu With Friends, Earn 300 Points"
              subtitle="Invite family and colleagues to SKP Travels. Once they complete a verified booking using your referral code, 300 bonus points are credited directly to your rewards ledger."
            />

            <Card hoverable={false} className="mt-8 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-500">
                Your Personal Referral Code
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-gold-400 bg-gold-50/70 px-4 py-3">
                <span className="font-mono text-lg font-bold tracking-wider text-navy-950">
                  {referralCode}
                </span>
                <Button
                  variant="navy"
                  size="sm"
                  leftIcon={copiedReferral ? Check : Copy}
                  onClick={handleCopyReferral}
                >
                  {copiedReferral ? 'Copied Invite' : 'Copy Referral Link'}
                </Button>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-6">
            <Card hoverable={false} className="p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-gold-300">
                  <UserPlus className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-navy-900">
                    Invite a Friend
                  </h3>
                  <p className="text-xs text-navy-500">
                    Earn +{REWARD_RULES.referralBonus} pts per verified referred
                    booking
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleInviteFriend}
                className="mt-5 flex flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  placeholder="friend@example.com"
                  value={friendEmail}
                  onChange={(e) => setFriendEmail(e.target.value)}
                  className="flex-1 rounded-xl border border-navy-200 bg-ivory-100 px-4 py-3 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none"
                />
                <Button
                  type="submit"
                  variant="gold"
                  size="md"
                  leftIcon={Send}
                >
                  Send Invite
                </Button>
              </form>

              {refFeedback.message && (
                <p
                  className={`mt-3 text-xs font-medium ${
                    refFeedback.type === 'success'
                      ? 'text-emerald-700'
                      : 'text-red-600'
                  }`}
                >
                  {refFeedback.message}
                </p>
              )}

              <div className="mt-6 border-t border-navy-100 pt-5">
                <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy-500">
                  <Share2 className="h-3.5 w-3.5 text-gold-600" />
                  Tracked Referrals
                </p>
                <div className="space-y-2.5">
                  {referrals.map((ref) => (
                    <div
                      key={ref.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-ivory-100 px-3.5 py-2.5 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-navy-900">
                          {ref.email}
                        </p>
                        <p className="text-[11px] text-navy-500">
                          {ref.status}
                        </p>
                      </div>
                      <span className="text-[11px] font-medium text-navy-400">
                        {ref.date}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};
