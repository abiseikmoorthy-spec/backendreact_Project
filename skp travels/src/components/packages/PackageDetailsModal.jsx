import { useEffect } from 'react';
import {
  Building2,
  CalendarDays,
  CarFront,
  Compass,
  MapPin,
  Utensils,
  X,
} from 'lucide-react';
import { formatINR } from '../../utils/formatters';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';

export const PackageDetailsModal = ({ pkg, onClose, onBookPackage }) => {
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

  if (!pkg) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pkg-detail-title"
    >
      <div
        className="absolute inset-0 bg-navy-950/75 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-gold-300/30 bg-white shadow-2xl">
        <div className="relative h-56 shrink-0 bg-navy-950 sm:h-64">
          <img
            src={pkg.image}
            alt={pkg.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/45 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close package details"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-navy-950/75 text-white backdrop-blur-md transition-colors hover:bg-gold-400 hover:text-navy-950"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="gold">{pkg.badge}</Badge>
                <Badge variant="ivory" icon={CalendarDays}>
                  {pkg.duration}
                </Badge>
              </div>
              <h2
                id="pkg-detail-title"
                className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl"
              >
                {pkg.title}
              </h2>
            </div>

            <div className="rounded-2xl border border-gold-400/35 bg-navy-950/85 px-4 py-2.5 text-white backdrop-blur-md">
              <span className="block text-[10px] uppercase tracking-[0.16em] text-gold-300">
                Starting Price
              </span>
              <span className="font-display text-2xl font-bold">
                {formatINR(pkg.price)}
              </span>
              <span className="text-xs text-navy-200"> / person</span>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-navy-100 bg-ivory-100 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-700">
                <CarFront className="h-4 w-4" />
                Included Transport
              </div>
              <p className="mt-2 text-sm leading-relaxed text-navy-800">
                {pkg.transport}
              </p>
            </div>
            <div className="rounded-2xl border border-navy-100 bg-ivory-100 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-700">
                <Building2 className="h-4 w-4" />
                Hotel Details
              </div>
              <p className="mt-2 text-sm leading-relaxed text-navy-800">
                {pkg.hotel}
              </p>
            </div>
            <div className="rounded-2xl border border-navy-100 bg-ivory-100 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-700">
                <Utensils className="h-4 w-4" />
                Food Details
              </div>
              <p className="mt-2 text-sm leading-relaxed text-navy-800">
                {pkg.food}
              </p>
            </div>
          </div>

          <div className="mt-7">
            <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-navy-900">
              <MapPin className="h-5 w-5 text-gold-600" />
              Sightseeing Locations Covered
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {pkg.sightseeing.map((spot) => (
                <span
                  key={spot}
                  className="rounded-full border border-gold-200 bg-gold-50/70 px-3.5 py-1.5 text-xs font-semibold text-navy-900"
                >
                  {spot}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <h3 className="font-display text-2xl font-semibold text-navy-900">
              Complete Day-Wise Itinerary
            </h3>
            <div className="mt-4 space-y-4">
              {pkg.itinerary.map((item) => (
                <div
                  key={item.day}
                  className="relative rounded-2xl border border-navy-100 bg-ivory-100 p-5"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-navy-900 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold-300">
                      {item.day}
                    </span>
                    <h4 className="font-display text-xl font-semibold text-navy-900">
                      {item.title}
                    </h4>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy-700">
                    {item.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-navy-100 bg-ivory-100 px-6 py-4">
          <p className="text-xs text-navy-600">
            Includes toll, parking, driver allowance &amp; dedicated SKP Travels
            concierge support.
          </p>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={onClose}>
              Close
            </Button>
            <Button
              variant="gold"
              size="md"
              leftIcon={Compass}
              onClick={() => {
                onClose();
                onBookPackage(pkg);
              }}
            >
              Book This Package
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
