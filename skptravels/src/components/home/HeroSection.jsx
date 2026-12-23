import { useState } from 'react';
import {
  Calendar,
  MapPin,
  Navigation,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  destinationsData,
  heroData,
  pickupCities,
} from '../../data/tamilNaduData';
import { getOffsetDateISO } from '../../utils/formatters';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';

export const HeroSection = ({ onSearch }) => {
  const todayISO = getOffsetDateISO(0);
  const [fromLocation, setFromLocation] = useState('Chennai');
  const [toLocation, setToLocation] = useState('Ooty');
  const [journeyDate, setJourneyDate] = useState(getOffsetDateISO(7));
  const [returnDate, setReturnDate] = useState(getOffsetDateISO(12));
  const [travellers, setTravellers] = useState('2');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({
        fromLocation,
        toLocation,
        journeyDate,
        returnDate,
        travellers,
      });
    }
    const target = document.getElementById('featured-packages');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative flex min-h-[92vh] items-center bg-navy-950 pb-20 pt-28 lg:pb-24 lg:pt-36">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={heroData.image}
          alt={heroData.alt}
          className="h-full w-full scale-[1.02] object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/75 to-navy-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-navy-950/55" />
      </div>

      <div className="container-luxury relative z-10">
        <div className="max-w-3xl animate-fade-up">
          <Badge variant="outline" icon={Sparkles} className="mb-5">
            Tamil Nadu’s Premier Travel Concierge • Est. 2008
          </Badge>

          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-7xl">
            {heroData.heading}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-100/95 sm:text-xl">
            {heroData.subtitle}
          </p>

          <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-gold-400/35 bg-navy-900/75 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-gold-400" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-200">
              Your Journey, Our Responsibility.
            </span>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          aria-label="Search Tamil Nadu Travel Journeys"
          className="mt-10 rounded-2xl border border-gold-300/30 bg-white/95 p-4 shadow-2xl backdrop-blur-xl sm:p-6 lg:mt-12"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-navy-100 pb-3">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-700">
              Plan Your Custom Trip or Package
            </span>
            <span className="text-xs font-medium text-gold-600">
              Instant Package Matching • Chauffeur Cars &amp; Coaches Available
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-2">
              <label
                htmlFor="fromLocation"
                className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-500"
              >
                <Navigation className="h-3.5 w-3.5 text-gold-600" />
                From Location
              </label>
              <select
                id="fromLocation"
                value={fromLocation}
                onChange={(e) => setFromLocation(e.target.value)}
                className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-3.5 py-3 text-sm font-medium text-navy-900 transition-colors focus:border-gold-500 focus:bg-white focus:outline-none"
              >
                {pickupCities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="toLocation"
                className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-500"
              >
                <MapPin className="h-3.5 w-3.5 text-gold-600" />
                To Location
              </label>
              <select
                id="toLocation"
                value={toLocation}
                onChange={(e) => setToLocation(e.target.value)}
                className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-3.5 py-3 text-sm font-medium text-navy-900 transition-colors focus:border-gold-500 focus:bg-white focus:outline-none"
              >
                {destinationsData.map((dest) => (
                  <option key={dest.id} value={dest.name}>
                    {dest.name} — {dest.subtitle}
                  </option>
                ))}
                <option value="All Tamil Nadu">
                  All Tamil Nadu Heritage Circuit
                </option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="journeyDate"
                className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-500"
              >
                <Calendar className="h-3.5 w-3.5 text-gold-600" />
                Journey Date
              </label>
              <input
                id="journeyDate"
                type="date"
                min={todayISO}
                value={journeyDate}
                onChange={(e) => {
                  const val = e.target.value;
                  setJourneyDate(val);
                  if (returnDate < val) {
                    setReturnDate(val);
                  }
                }}
                required
                className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-3.5 py-2.5 text-sm font-medium text-navy-900 transition-colors focus:border-gold-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="returnDate"
                className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-500"
              >
                <Calendar className="h-3.5 w-3.5 text-gold-600" />
                Return Date
              </label>
              <input
                id="returnDate"
                type="date"
                min={journeyDate || todayISO}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                required
                className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-3.5 py-2.5 text-sm font-medium text-navy-900 transition-colors focus:border-gold-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="lg:col-span-1">
              <label
                htmlFor="travellers"
                className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-500"
              >
                <Users className="h-3.5 w-3.5 text-gold-600" />
                Travellers
              </label>
              <select
                id="travellers"
                value={travellers}
                onChange={(e) => setTravellers(e.target.value)}
                className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-3 py-3 text-sm font-medium text-navy-900 transition-colors focus:border-gold-500 focus:bg-white focus:outline-none"
              >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="4">4</option>
                <option value="6">6</option>
                <option value="10+">10+</option>
                <option value="20+ Coach">20+</option>
              </select>
            </div>

            <div className="sm:col-span-2 lg:col-span-2">
              <Button
                type="submit"
                variant="gold"
                size="md"
                fullWidth
                leftIcon={Search}
                className="h-[46px]"
              >
                Search Now
              </Button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};
