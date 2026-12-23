import {
  Building2,
  CarFront,
  Clock,
  Compass,
  Eye,
  MapPin,
  Utensils,
} from 'lucide-react';
import { formatINR } from '../../utils/formatters';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Card } from '../common/Card';

export const TourPackageCard = ({ pkg, onViewDetails, onBookPackage }) => (
  <Card className="flex h-full flex-col">
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-950">
      <img
        src={pkg.image}
        alt={pkg.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent" />

      <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
        <Badge variant="ivory">{pkg.badge}</Badge>
        <span className="inline-flex items-center gap-1 rounded-full bg-navy-950/85 px-3 py-1 text-xs font-semibold text-gold-300 backdrop-blur-md">
          <Clock className="h-3.5 w-3.5" />
          {pkg.duration}
        </span>
      </div>

      <div className="absolute bottom-3.5 left-4 right-4">
        <h3 className="font-display text-2xl font-bold leading-snug text-white">
          {pkg.title}
        </h3>
      </div>
    </div>

    <div className="flex flex-1 flex-col p-6">
      <div className="space-y-2.5 text-xs text-navy-700">
        <div className="flex items-start gap-2.5">
          <CarFront className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
          <span>
            <strong className="text-navy-900">Transport:</strong>{' '}
            {pkg.transport}
          </span>
        </div>
        <div className="flex items-start gap-2.5">
          <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
          <span>
            <strong className="text-navy-900">Hotel:</strong> {pkg.hotel}
          </span>
        </div>
        <div className="flex items-start gap-2.5">
          <Utensils className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
          <span>
            <strong className="text-navy-900">Food:</strong> {pkg.food}
          </span>
        </div>
      </div>

      <div className="mt-4">
        <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-400">
          <MapPin className="h-3.5 w-3.5 text-gold-600" />
          Sightseeing Highlights
        </p>
        <div className="flex flex-wrap gap-1.5">
          {pkg.sightseeing.slice(0, 3).map((spot) => (
            <span
              key={spot}
              className="rounded-full border border-navy-100 bg-ivory-100 px-2.5 py-0.5 text-[11px] font-medium text-navy-700"
            >
              {spot}
            </span>
          ))}
          {pkg.sightseeing.length > 3 && (
            <span className="rounded-full bg-gold-50 px-2.5 py-0.5 text-[11px] font-semibold text-gold-700">
              +{pkg.sightseeing.length - 3} more
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-navy-100 bg-ivory-100 p-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-500">
          Day-Wise Plan ({pkg.days} Days)
        </p>
        <ul className="mt-1.5 space-y-1 text-xs text-navy-700">
          {pkg.itinerary.slice(0, 2).map((item) => (
            <li key={item.day} className="truncate">
              <strong className="text-navy-900">{item.day}:</strong>{' '}
              {item.title}
            </li>
          ))}
          {pkg.itinerary.length > 2 && (
            <li className="font-medium text-gold-700">
              + {pkg.itinerary.length - 2} more day
              {pkg.itinerary.length - 2 > 1 ? 's' : ''} in full itinerary
            </li>
          )}
        </ul>
      </div>

      <div className="my-5 h-px w-full bg-gradient-to-r from-navy-100 via-gold-300/60 to-transparent" />

      <div className="mt-auto space-y-4">
        <div className="flex items-baseline justify-between">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-navy-400">
              Package Price
            </span>
            <span className="font-display text-3xl font-bold text-navy-950">
              {formatINR(pkg.price)}
            </span>
            <span className="text-xs text-navy-500"> / person</span>
          </div>
          <span className="rounded-full bg-navy-50 px-2.5 py-1 text-[11px] font-semibold text-navy-700">
            All Inclusive
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            size="sm"
            fullWidth
            leftIcon={Eye}
            onClick={() => onViewDetails(pkg)}
          >
            View Details
          </Button>
          <Button
            variant="gold"
            size="sm"
            fullWidth
            leftIcon={Compass}
            onClick={() => onBookPackage(pkg)}
          >
            Book Package
          </Button>
        </div>
      </div>
    </div>
  </Card>
);
