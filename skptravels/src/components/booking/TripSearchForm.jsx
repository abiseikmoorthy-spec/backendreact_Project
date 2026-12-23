import {
  Calendar,
  Car,
  Clock,
  MapPin,
  Navigation,
  Route,
  Users,
} from 'lucide-react';
import {
  dropDestinations,
  estimateRouteDistanceKm,
  pickupLocations,
  pickupTimes,
} from '../../data/fleetData';
import { Card } from '../common/Card';

const todayISO = () => new Date().toISOString().split('T')[0];

export const TripSearchForm = ({
  trip,
  onChange,
  vehicleCategories,
  passengerOptions,
  vehicleLabel = 'Vehicle Type',
}) => {
  const minDate = todayISO();
  const distanceKm = estimateRouteDistanceKm(trip.pickup, trip.destination);

  const updateField = (key, value) => {
    onChange({ ...trip, [key]: value });
  };

  return (
    <Card
      hoverable={false}
      className="border-gold-300/40 bg-white/95 p-5 shadow-2xl sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-navy-100 pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-navy-700">
          <Route className="h-4 w-4 text-gold-600" />
          <span>Trip &amp; Fleet Configurator</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-200 bg-gold-50 px-3 py-1 text-xs font-semibold text-gold-800">
          {trip.pickup} → {trip.destination} • ~{distanceKm} km
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        <div>
          <label
            htmlFor="bookingPickup"
            className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-500"
          >
            <Navigation className="h-3.5 w-3.5 text-gold-600" />
            Pickup Location
          </label>
          <select
            id="bookingPickup"
            value={trip.pickup}
            onChange={(e) => updateField('pickup', e.target.value)}
            className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-3.5 py-2.5 text-sm font-medium text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none"
          >
            {pickupLocations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="bookingDestination"
            className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-500"
          >
            <MapPin className="h-3.5 w-3.5 text-gold-600" />
            Destination
          </label>
          <select
            id="bookingDestination"
            value={trip.destination}
            onChange={(e) => updateField('destination', e.target.value)}
            className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-3.5 py-2.5 text-sm font-medium text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none"
          >
            {dropDestinations.map((dest) => (
              <option key={dest} value={dest}>
                {dest}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="bookingDate"
            className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-500"
          >
            <Calendar className="h-3.5 w-3.5 text-gold-600" />
            Travel Date
          </label>
          <input
            id="bookingDate"
            type="date"
            min={minDate}
            value={trip.date}
            onChange={(e) => updateField('date', e.target.value)}
            className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-3.5 py-2.5 text-sm font-medium text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="bookingTime"
            className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-500"
          >
            <Clock className="h-3.5 w-3.5 text-gold-600" />
            Pickup Time
          </label>
          <select
            id="bookingTime"
            value={trip.time}
            onChange={(e) => updateField('time', e.target.value)}
            className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-3.5 py-2.5 text-sm font-medium text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none"
          >
            {pickupTimes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="bookingPassengers"
            className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-500"
          >
            <Users className="h-3.5 w-3.5 text-gold-600" />
            Passengers
          </label>
          <select
            id="bookingPassengers"
            value={trip.passengers}
            onChange={(e) => updateField('passengers', Number(e.target.value))}
            className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-3.5 py-2.5 text-sm font-medium text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none"
          >
            {passengerOptions.map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'Passenger' : 'Passengers'}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="bookingVehicleType"
            className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-500"
          >
            <Car className="h-3.5 w-3.5 text-gold-600" />
            {vehicleLabel}
          </label>
          <select
            id="bookingVehicleType"
            value={trip.vehicleType}
            onChange={(e) => updateField('vehicleType', e.target.value)}
            className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-3.5 py-2.5 text-sm font-medium text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none"
          >
            {vehicleCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>
    </Card>
  );
};
