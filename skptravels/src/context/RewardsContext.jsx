import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { REWARD_RULES } from '../data/offersData';

const RewardsContext = createContext(null);

const LEDGER_STORAGE_KEY = 'skp_rewards_ledger_v1';

const SEED_LEDGER = [
  {
    id: 'tx-seed-1',
    idempotencyKey: 'earn:SKP-PKG-20261120-A4F2',
    type: 'EARNED',
    title: 'Verified Booking — Ooty 3D/2N (₹14,900)',
    bookingId: 'SKP-PKG-20261120-A4F2',
    points: 1490,
    date: '2026-11-20',
    verified: true,
  },
  {
    id: 'tx-seed-2',
    idempotencyKey: 'bonus:first_booking',
    type: 'BONUS',
    title: 'First Booking Welcome Bonus',
    bookingId: 'SKP-PKG-20261120-A4F2',
    points: REWARD_RULES.firstBookingBonus,
    date: '2026-11-20',
    verified: true,
  },
];

const loadInitialLedger = () => {
  try {
    const raw = localStorage.getItem(LEDGER_STORAGE_KEY);
    if (!raw) return SEED_LEDGER;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_LEDGER;
  } catch {
    return SEED_LEDGER;
  }
};

const calculatePointsFromSpend = (amount = 0) => {
  const safeAmount = Math.max(Number(amount) || 0, 0);
  return Math.floor(safeAmount / 100) * REWARD_RULES.pointsPerHundredRupees;
};

export const RewardsProvider = ({ children }) => {
  const [history, setHistory] = useState(loadInitialLedger);
  const [referrals, setReferrals] = useState([
    {
      id: 'ref-1',
      email: 'aravind.k@example.com',
      status: 'Invited — Pending Completed Booking',
      pointsAwarded: 0,
      date: '2026-12-10',
    },
  ]);

  useEffect(() => {
    try {
      localStorage.setItem(LEDGER_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  const summary = useMemo(() => {
    let earnedPoints = 0;
    let redeemedPoints = 0;
    for (const tx of history) {
      if (tx.verified) {
        if (tx.type === 'REDEEMED') {
          redeemedPoints += Math.abs(tx.points);
        } else {
          earnedPoints += tx.points;
        }
      }
    }
    const availablePoints = Math.max(earnedPoints - redeemedPoints, 0);
    return {
      totalPoints: earnedPoints,
      earnedPoints,
      redeemedPoints,
      availablePoints,
    };
  }, [history]);

  const awardPointsForVerifiedBooking = useCallback(
    (booking) => {
      if (!booking?.bookingId) {
        return { awarded: false, points: 0, reason: 'Missing booking reference.' };
      }

      if (
        !(
          booking.paymentStatus === 'GATEWAY_VERIFIED' ||
          booking.paymentStatus === 'TEST_SANDBOX_CONFIRMED'
        )
      ) {
        return {
          awarded: false,
          points: 0,
          reason:
            'Points are only awarded after verified booking payment confirmation.',
        };
      }

      const earnKey = `earn:${booking.bookingId}`;
      if (history.some((tx) => tx.idempotencyKey === earnKey)) {
        return {
          awarded: false,
          points: 0,
          reason: `Points already credited for ${booking.bookingId}.`,
        };
      }

      const spend = booking.pricing?.finalAmount || 0;
      const earned = calculatePointsFromSpend(spend);
      if (earned <= 0) {
        return { awarded: false, points: 0, reason: 'Eligible spend is under ₹100.' };
      }

      const dateStr = new Date().toISOString().split('T')[0];
      const newEntries = [
        {
          id: `tx-${Date.now()}-earn`,
          idempotencyKey: earnKey,
          type: 'EARNED',
          title: `Verified Booking — ${booking.itemTitle} (₹${spend.toLocaleString('en-IN')})`,
          bookingId: booking.bookingId,
          points: earned,
          date: dateStr,
          verified: true,
        },
      ];

      let totalAwarded = earned;
      if (!history.some((tx) => tx.idempotencyKey === 'bonus:first_booking')) {
        newEntries.push({
          id: `tx-${Date.now()}-first`,
          idempotencyKey: 'bonus:first_booking',
          type: 'BONUS',
          title: 'First Booking Welcome Bonus',
          bookingId: booking.bookingId,
          points: REWARD_RULES.firstBookingBonus,
          date: dateStr,
          verified: true,
        });
        totalAwarded += REWARD_RULES.firstBookingBonus;
      }

      setHistory((prev) => [...newEntries, ...prev]);
      return { awarded: true, points: totalAwarded, reason: '' };
    },
    [history]
  );

  const redeemPointsForBooking = useCallback(
    (bookingId, requestedPoints) => {
      const pts = Math.floor(Number(requestedPoints) || 0);
      if (!bookingId || pts <= 0) {
        return { redeemed: false, error: 'Invalid point amount.' };
      }

      const redeemKey = `redeem:${bookingId}`;
      if (history.some((tx) => tx.idempotencyKey === redeemKey)) {
        return {
          redeemed: false,
          error: 'Points already redeemed for this booking.',
        };
      }

      if (pts > summary.availablePoints) {
        return {
          redeemed: false,
          error: 'Insufficient available reward points.',
        };
      }

      const dateStr = new Date().toISOString().split('T')[0];
      setHistory((prev) => [
        {
          id: `tx-${Date.now()}-redeem`,
          idempotencyKey: redeemKey,
          type: 'REDEEMED',
          title: `Redeemed on Booking ${bookingId}`,
          bookingId,
          points: -pts,
          date: dateStr,
          verified: true,
        },
        ...prev,
      ]);

      return { redeemed: true, points: pts };
    },
    [history, summary.availablePoints]
  );

  const currentYear = new Date().getFullYear();
  const hasClaimedBirthdayThisYear = useMemo(
    () =>
      history.some(
        (tx) => tx.idempotencyKey === `bonus:birthday:${currentYear}`
      ),
    [history, currentYear]
  );

  const claimBirthdayReward = useCallback(
    (dob) => {
      if (!dob) {
        return { success: false, message: 'Please select your date of birth.' };
      }
      if (hasClaimedBirthdayThisYear) {
        return {
          success: false,
          message: `Birthday reward already claimed for ${currentYear}.`,
        };
      }

      const dateStr = new Date().toISOString().split('T')[0];
      setHistory((prev) => [
        {
          id: `tx-${Date.now()}-bday`,
          idempotencyKey: `bonus:birthday:${currentYear}`,
          type: 'BONUS',
          title: `Birthday Reward Bonus (${currentYear})`,
          bookingId: 'ANNUAL-BDAY',
          points: REWARD_RULES.birthdayBonus,
          date: dateStr,
          verified: true,
        },
        ...prev,
      ]);

      return {
        success: true,
        message: `+${REWARD_RULES.birthdayBonus} Birthday Reward Points added to your balance!`,
      };
    },
    [hasClaimedBirthdayThisYear, currentYear]
  );

  const inviteFriend = useCallback((rawEmail) => {
    const email = (rawEmail || '').trim().toLowerCase();
    if (!email || !email.includes('@')) {
      return { success: false, message: 'Enter a valid friend email address.' };
    }

    const dateStr = new Date().toISOString().split('T')[0];
    setReferrals((prev) => [
      {
        id: `ref-${Date.now()}`,
        email,
        status: 'Invited — +300 pts awarded once their first booking is verified',
        pointsAwarded: 0,
        date: dateStr,
      },
      ...prev,
    ]);

    return {
      success: true,
      message: `Referral invite recorded for ${email}. You earn ${REWARD_RULES.referralBonus} pts once they complete a verified booking.`,
    };
  }, []);

  const hasFirstBookingBonus = useMemo(
    () => history.some((tx) => tx.idempotencyKey === 'bonus:first_booking'),
    [history]
  );

  const value = {
    ...summary,
    history,
    referrals,
    referralCode: 'SKP-REF-7429',
    hasFirstBookingBonus,
    hasClaimedBirthdayThisYear,
    awardPointsForVerifiedBooking,
    redeemPointsForBooking,
    claimBirthdayReward,
    inviteFriend,
  };

  return (
    <RewardsContext.Provider value={value}>{children}</RewardsContext.Provider>
  );
};

export const useRewards = () => {
  const ctx = useContext(RewardsContext);
  if (!ctx) {
    throw new Error('useRewards must be used within a RewardsProvider');
  }
  return ctx;
};
