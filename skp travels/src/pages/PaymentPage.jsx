import { useState } from 'react';
import {
  Award,
  Building2,
  CircleCheck,
  CreditCard,
  FlaskConical,
  Printer,
  ShieldAlert,
  Smartphone,
  TicketCheck,
  TriangleAlert,
} from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { useRewards } from '../context/RewardsContext';
import { useTrips } from '../context/TripsContext';
import { formatINR } from '../utils/formatters';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI (Test Mode)', icon: Smartphone },
  { id: 'card', label: 'Card (Test Sandbox)', icon: CreditCard },
  { id: 'netbanking', label: 'NetBanking (Test)', icon: Building2 },
];

export const PaymentPage = () => {
  const { confirmedBooking, updatePaymentStatus, resetBookingFlow } =
    useBooking();
  const { awardPointsForVerifiedBooking } = useRewards();
  const { registerConfirmedBookingAsTrip } = useTrips();

  const [method, setMethod] = useState('upi');
  const [upiId, setUpiId] = useState('success@razorpay');
  const [errorMsg, setErrorMsg] = useState('');
  const [awardResult, setAwardResult] = useState(null);

  if (!confirmedBooking) {
    return (
      <section className="min-h-[82vh] bg-navy-950 pb-20 pt-36 text-white">
        <div className="container-luxury">
          <Card
            variant="navy"
            hoverable={false}
            className="mx-auto max-w-xl border-gold-400/30 bg-navy-900 p-10 text-center"
          >
            <Badge variant="outline" className="mb-4">
              No Pending Booking
            </Badge>
            <h1 className="font-display text-3xl font-semibold text-white">
              Complete Checkout to Generate a Booking ID
            </h1>
            <p className="mt-3 text-sm text-navy-200">
              Your confirmed booking ID and test payment options will appear
              here right after checkout confirmation.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button to="/packages" variant="gold" size="md">
                Browse Packages
              </Button>
              <Button to="/car-booking" variant="outline-light" size="md">
                Book a Car
              </Button>
            </div>
          </Card>
        </div>
      </section>
    );
  }

  const {
    bookingId,
    serviceType,
    itemTitle,
    pickup,
    destination,
    travelDate,
    pickupTime,
    passengerDetails,
    pricing,
    paymentStatus,
    paymentDetails,
  } = confirmedBooking;

  const handleSimulateSuccess = () => {
    setErrorMsg('');
    const txRef = `TEST-GW-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const updates = {
      paymentStatus: 'TEST_SANDBOX_CONFIRMED',
      paymentDetails: {
        mode: 'TEST_SANDBOX',
        method,
        transactionId: txRef,
        verifiedAt: new Date().toISOString(),
      },
    };
    const updatedBooking = { ...confirmedBooking, ...updates };
    updatePaymentStatus(updates);
    registerConfirmedBookingAsTrip(updatedBooking);
    const rewardRes = awardPointsForVerifiedBooking(updatedBooking);
    setAwardResult(rewardRes);
  };

  const handleSimulateFailure = () => {
    setErrorMsg(
      'Test Gateway Response: Transaction declined by test issuer (TEST_ERR_DECLINED). No amount was debited.'
    );
    updatePaymentStatus({ paymentStatus: 'FAILED_IN_TEST' });
  };

  const handlePayLater = () => {
    setErrorMsg('');
    const updates = {
      paymentStatus: 'PENDING_GATEWAY_PAY_LATER',
      paymentDetails: {
        mode: 'PAY_AT_PICKUP_HOLD',
        method: 'Pay on Arrival / Gateway Pending',
        transactionId: 'NOT_CHARGED',
        verifiedAt: new Date().toISOString(),
      },
    };
    updatePaymentStatus(updates);
    registerConfirmedBookingAsTrip({ ...confirmedBooking, ...updates });
  };

  const isConfirmed = paymentStatus === 'TEST_SANDBOX_CONFIRMED';
  const isPayLater = paymentStatus === 'PENDING_GATEWAY_PAY_LATER';

  return (
    <div>
      <section className="bg-navy-950 pb-14 pt-32 text-white lg:pt-36">
        <div className="container-luxury flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="outline" icon={TicketCheck} className="mb-3">
              Booking ID Generated: {bookingId}
            </Badge>
            <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Payment &amp; Test Gateway
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-navy-200">
              Your booking reference <strong>{bookingId}</strong> is created.
              Complete payment in Test Integration Mode below or hold your
              reservation without charging.
            </p>
          </div>

          <Badge variant="gold" icon={FlaskConical}>
            Sandbox Test Mode
          </Badge>
        </div>
      </section>

      <section className="bg-ivory-100 py-12 lg:py-16">
        <div className="container-luxury">
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950 sm:p-5">
            <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div>
              <p className="font-bold uppercase tracking-wider text-amber-900">
                Test Payment Integration Support — No Real Money Processed
              </p>
              <p className="mt-1 leading-relaxed">
                This checkout uses a sandbox payment simulator. Real payment
                confirmation requires connecting a live gateway backend (e.g.,
                Razorpay/Stripe order &amp; webhook signature verification) and
                will never claim real financial success without verified gateway
                confirmation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              {isConfirmed || isPayLater ? (
                <Card
                  hoverable={false}
                  className="border-gold-300/50 p-7 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <Badge variant={isConfirmed ? 'gold' : 'navy'}>
                      {isConfirmed
                        ? 'Test Sandbox Payment Confirmed'
                        : 'Reservation Held — Payment Pending'}
                    </Badge>
                    <span className="font-mono text-xs font-bold text-navy-700">
                      {bookingId}
                    </span>
                  </div>

                  <div className="mt-5 flex items-start gap-3">
                    <CircleCheck className="mt-0.5 h-8 w-8 shrink-0 text-gold-600" />
                    <div>
                      <h2 className="font-display text-3xl font-bold text-navy-900">
                        {isConfirmed
                          ? 'Test Payment Verified (Sandbox)'
                          : 'Booking Reserved (Payment Pending)'}
                      </h2>
                      <p className="mt-1 text-sm text-navy-600">
                        {isConfirmed
                          ? 'Simulated gateway confirmation received in test mode. Zero real funds were charged.'
                          : 'Your booking ID is recorded. Complete gateway payment before departure or settle at pickup.'}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2.5 rounded-2xl border border-navy-100 bg-ivory-100 p-5 text-xs sm:text-sm">
                    <div className="flex justify-between">
                      <span className="text-navy-500">Booking ID</span>
                      <span className="font-mono font-bold text-navy-900">
                        {bookingId}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-navy-500">Gateway Mode</span>
                      <span className="font-semibold text-navy-900">
                        {paymentDetails?.mode}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-navy-500">
                        Test Transaction Ref
                      </span>
                      <span className="font-mono font-semibold text-navy-900">
                        {paymentDetails?.transactionId}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-navy-500">Lead Passenger</span>
                      <span className="font-semibold text-navy-900">
                        {passengerDetails?.fullName} ({passengerDetails?.mobile}
                        )
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-navy-200 pt-2.5">
                      <span className="font-bold text-navy-900">
                        {isConfirmed ? 'Amount (Test Paid)' : 'Amount Due'}
                      </span>
                      <span className="font-display text-2xl font-bold text-navy-950">
                        {formatINR(pricing.finalAmount)}
                      </span>
                    </div>
                  </div>

                  {isConfirmed && awardResult && (
                    <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-gold-300 bg-gold-50/80 px-4 py-3 text-xs font-semibold text-navy-900">
                      <Award className="h-4 w-4 shrink-0 text-gold-600" />
                      <span>
                        {awardResult.awarded
                          ? `+${awardResult.points} SKP Reward Points credited to your ledger (10 pts per ₹100 spent)!`
                          : awardResult.reason}
                      </span>
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button
                      variant="outline"
                      size="md"
                      leftIcon={Printer}
                      onClick={() => window.print()}
                    >
                      Print Summary
                    </Button>
                    <Button
                      to={`/live-tracking/${bookingId}`}
                      variant="gold"
                      size="md"
                    >
                      Live Track Trip
                    </Button>
                    <Button to="/my-trips" variant="outline" size="md">
                      My Trips
                    </Button>
                    <Button to="/offers" variant="outline" size="md">
                      Rewards Dashboard
                    </Button>
                    <Button
                      to="/"
                      variant="navy"
                      size="md"
                      onClick={() => resetBookingFlow()}
                    >
                      Return Home
                    </Button>
                  </div>
                </Card>
              ) : (
                <Card hoverable={false} className="p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-bold text-navy-900">
                    Choose Test Payment Method
                  </h2>
                  <p className="mt-1 text-xs text-navy-500">
                    Select a sandbox method and simulate a gateway confirmation
                    or failure.
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {PAYMENT_METHODS.map(({ id, label, icon: Icon }) => {
                      const active = method === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setMethod(id)}
                          className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-semibold transition-all ${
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

                  <div className="mt-6 rounded-2xl border border-navy-100 bg-ivory-100 p-5">
                    {method === 'upi' && (
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-600">
                          Sandbox Test UPI ID
                        </label>
                        <input
                          type="text"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          className="w-full rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-sm text-navy-900 focus:border-gold-500 focus:outline-none"
                        />
                        <p className="mt-1.5 text-[11px] text-navy-500">
                          Use sandbox VPA such as{' '}
                          <code>success@razorpay</code>.
                        </p>
                      </div>
                    )}

                    {method === 'card' && (
                      <div className="space-y-3 text-xs text-navy-700">
                        <p className="font-semibold text-navy-900">
                          Test Card Sandbox (Dummy Details Only)
                        </p>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                          <input
                            type="text"
                            readOnly
                            value="4111 •••• •••• 1111"
                            aria-label="Test card number"
                            className="rounded-xl border border-navy-200 bg-white px-3 py-2 font-mono sm:col-span-2"
                          />
                          <input
                            type="text"
                            readOnly
                            value="12/29 • CVV 123"
                            aria-label="Test card expiry"
                            className="rounded-xl border border-navy-200 bg-white px-3 py-2 font-mono"
                          />
                        </div>
                      </div>
                    )}

                    {method === 'netbanking' && (
                      <div className="space-y-2 text-xs text-navy-700">
                        <label className="block font-semibold uppercase tracking-wider text-navy-600">
                          Test Bank Simulator
                        </label>
                        <select className="w-full rounded-xl border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-900">
                          <option>HDFC Bank (Test Sandbox)</option>
                          <option>ICICI Bank (Test Sandbox)</option>
                          <option>State Bank of India (Test Sandbox)</option>
                        </select>
                      </div>
                    )}
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
                    >
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="mt-6 space-y-3">
                    <Button
                      variant="gold"
                      size="lg"
                      fullWidth
                      leftIcon={FlaskConical}
                      onClick={handleSimulateSuccess}
                    >
                      Simulate Test Payment Success (
                      {formatINR(pricing.finalAmount)})
                    </Button>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleSimulateFailure}
                      >
                        Simulate Gateway Failure
                      </Button>
                      <Button
                        variant="navy"
                        size="sm"
                        onClick={handlePayLater}
                      >
                        Hold Booking (Pay Later)
                      </Button>
                    </div>
                  </div>
                </Card>
              )}
            </div>

            <div className="lg:col-span-5">
              <Card hoverable={false} className="border-navy-200 p-6 sm:p-7">
                <div className="border-b border-navy-100 pb-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                    Booking Reference
                  </span>
                  <h3 className="mt-1 font-mono text-xl font-bold text-navy-950">
                    {bookingId}
                  </h3>
                </div>

                <div className="mt-4 space-y-2.5 text-xs text-navy-700">
                  <div className="flex justify-between">
                    <span className="text-navy-500">Service</span>
                    <span className="font-semibold text-navy-900">
                      {serviceType}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-navy-500">Selected Option</span>
                    <span className="font-semibold text-navy-900">
                      {itemTitle}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-navy-500">Route</span>
                    <span className="font-semibold text-navy-900">
                      {pickup} → {destination}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-navy-500">Travel Date</span>
                    <span className="font-semibold text-navy-900">
                      {travelDate} {pickupTime ? `• ${pickupTime}` : ''}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-navy-500">Passenger</span>
                    <span className="font-semibold text-navy-900">
                      {passengerDetails?.fullName}
                    </span>
                  </div>
                </div>

                <div className="mt-5 space-y-2 border-t border-navy-100 pt-4 text-sm">
                  <div className="flex justify-between text-navy-700">
                    <span>Base Price</span>
                    <span className="font-semibold text-navy-900">
                      {formatINR(pricing.basePrice)}
                    </span>
                  </div>
                  <div className="flex justify-between text-navy-700">
                    <span>Taxes &amp; Additional Charges</span>
                    <span className="font-semibold text-navy-900">
                      {formatINR(pricing.additionalCharges + pricing.taxes)}
                    </span>
                  </div>
                  <div className="flex justify-between text-navy-700">
                    <span>
                      Discount{' '}
                      {pricing.couponCode ? `(${pricing.couponCode})` : ''}
                    </span>
                    <span className="font-semibold text-emerald-700">
                      {pricing.discountAmount > 0
                        ? `−${formatINR(pricing.discountAmount)}`
                        : '₹0'}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between border-t border-gold-300/70 pt-3">
                    <span className="font-bold text-navy-900">
                      Final Amount
                    </span>
                    <span className="font-display text-3xl font-bold text-navy-950">
                      {formatINR(pricing.finalAmount)}
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
