import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import { pickupLocations } from '../../data/fleetData';
import { formatINR, getOffsetDateISO } from '../../utils/formatters';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';

export const PackageBookingModal = ({ pkg, onClose }) => {
  const navigate = useNavigate();
  const { startCheckout } = useBooking();

  const [pickup, setPickup] = useState('Chennai');
  const [travelDate, setTravelDate] = useState(getOffsetDateISO(7));
  const [travellers, setTravellers] = useState(2);
  const [stayTier, setStayTier] = useState('standard');

  useEffect(() => {
    if (!pkg) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [pkg, onClose]);

  const estimate = useMemo(() => {
    if (!pkg) return null;
    const base = pkg.price * travellers;
    const upgradeTotal =
      (stayTier === 'luxury' ? 3500 * pkg.nights : 0) * travellers;
    const gst = Math.round((base + upgradeTotal) * 0.05);
    const total = base + upgradeTotal + gst;
    return { base, upgradeTotal, gst, total };
  }, [pkg, travellers, stayTier]);

  if (!pkg || !estimate) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    startCheckout({
      serviceType: 'Tour Package',
      itemTitle: pkg.title,
      itemSubtitle: `${pkg.duration} • ${
        stayTier === 'luxury'
          ? '5-Star Suite Upgrade'
          : 'Curated Package Stay'
      }`,
      image: pkg.image,
      pickup,
      destination: pkg.shortName,
      travelDate,
      pickupTime: '08:00 AM',
      passengers: travellers,
      detailsList: [pkg.duration, pkg.transport, pkg.hotel, pkg.food],
      basePrice: estimate.base,
      additionalCharges: estimate.upgradeTotal,
      additionalLabel:
        estimate.upgradeTotal > 0
          ? '5-Star Luxury Suite Upgrade'
          : 'Included Transfers & Stays',
      taxes: estimate.gst,
    });
    onClose();
    navigate('/checkout');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pkg-booking-title"
    >
      <div
        className="absolute inset-0 bg-navy-950/75 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gold-300/40 bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-navy-200 text-navy-700 hover:border-gold-400 hover:bg-navy-900 hover:text-gold-300"
        >
          <X className="h-4 w-4" />
        </button>

        <Badge variant="gold" className="mb-2">
          Configure Package Checkout
        </Badge>
        <h2
          id="pkg-booking-title"
          className="font-display text-3xl font-semibold text-navy-900"
        >
          {pkg.title}
        </h2>
        <p className="mt-1 text-xs font-medium text-navy-500">
          {pkg.duration} • {pkg.transport}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-navy-500">
                Pickup City
              </label>
              <select
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-3 py-2.5 text-sm text-navy-900 focus:border-gold-500 focus:outline-none"
              >
                {pickupLocations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-navy-500">
                Travel Date
              </label>
              <input
                type="date"
                min={getOffsetDateISO(0)}
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                required
                className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-3 py-2.5 text-sm text-navy-900 focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-navy-500">
                Travellers
              </label>
              <select
                value={travellers}
                onChange={(e) => setTravellers(Number(e.target.value))}
                className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-3 py-2.5 text-sm text-navy-900 focus:border-gold-500 focus:outline-none"
              >
                {[1, 2, 3, 4, 6, 8, 10, 12].map((count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-navy-500">
              Accommodation Preference
            </label>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                {
                  id: 'standard',
                  label: 'Included Package Stay',
                  sub: 'Curated 3/4-Star Resort',
                },
                {
                  id: 'luxury',
                  label: '5-Star Luxury Suite Upgrade',
                  sub: '+₹3,500 / guest / night',
                },
              ].map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setStayTier(tier.id)}
                  className={`rounded-xl border p-3 text-left transition-all ${
                    stayTier === tier.id
                      ? 'border-gold-500 bg-gold-50/80 ring-1 ring-gold-400'
                      : 'border-navy-200 bg-ivory-100 hover:border-gold-300'
                  }`}
                >
                  <p className="text-xs font-bold text-navy-900">
                    {tier.label}
                  </p>
                  <p className="text-[11px] text-navy-600">{tier.sub}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 rounded-2xl border border-navy-100 bg-ivory-100 p-4 text-sm">
            <div className="flex justify-between text-navy-700">
              <span>
                Base Package ({travellers} × {formatINR(pkg.price)})
              </span>
              <span className="font-semibold text-navy-900">
                {formatINR(estimate.base)}
              </span>
            </div>
            {estimate.upgradeTotal > 0 && (
              <div className="flex justify-between text-navy-700">
                <span>5-Star Suite Upgrade</span>
                <span className="font-semibold text-navy-900">
                  {formatINR(estimate.upgradeTotal)}
                </span>
              </div>
            )}
            <div className="flex justify-between text-navy-700">
              <span>GST (5%)</span>
              <span className="font-semibold text-navy-900">
                {formatINR(estimate.gst)}
              </span>
            </div>
            <div className="flex items-baseline justify-between border-t border-gold-300/60 pt-2.5">
              <span className="font-bold text-navy-900">Estimated Total</span>
              <span className="font-display text-3xl font-bold text-navy-950">
                {formatINR(estimate.total)}
              </span>
            </div>
          </div>

          <Button
            type="submit"
            variant="gold"
            size="lg"
            fullWidth
            rightIcon={ArrowRight}
          >
            Proceed to Checkout &amp; Coupons
          </Button>
        </form>
      </div>
    </div>
  );
};
