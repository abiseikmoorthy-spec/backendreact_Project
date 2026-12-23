import { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Briefcase,
  Check,
  Filter,
  Snowflake,
  Users,
} from 'lucide-react';
import { carCategories, carFleetData } from '../data/fleetData';
import { getOffsetDateISO } from '../utils/formatters';
import { FareSummaryCard } from '../components/booking/FareSummaryCard';
import { TripSearchForm } from '../components/booking/TripSearchForm';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

const PASSENGER_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 10, 12, 15, 17];

export const CarBookingPage = () => {
  const [trip, setTrip] = useState({
    pickup: 'Chennai',
    destination: 'Ooty',
    date: getOffsetDateISO(3),
    time: '06:30 AM',
    passengers: 4,
    vehicleType: 'All',
  });
  const [sortBy, setSortBy] = useState('recommended');
  const [fitPassengers, setFitPassengers] = useState(false);
  const [selectedCarId, setSelectedCarId] = useState('car-suv');

  const filteredCars = useMemo(() => {
    let list = carFleetData.filter((car) => {
      const catOk =
        trip.vehicleType === 'All' || car.category === trip.vehicleType;
      const capOk = !fitPassengers || car.seats >= trip.passengers;
      return catOk && capOk;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.pricePerKm - b.pricePerKm);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.pricePerKm - a.pricePerKm);
    } else if (sortBy === 'seats-desc') {
      list = [...list].sort((a, b) => b.seats - a.seats);
    }

    return list;
  }, [trip.vehicleType, trip.passengers, fitPassengers, sortBy]);

  const activeCar = useMemo(
    () =>
      carFleetData.find((c) => c.id === selectedCarId) ||
      filteredCars[0] ||
      carFleetData[0],
    [selectedCarId, filteredCars]
  );

  const handleSelectCar = (car) => {
    setSelectedCarId(car.id);
    const el = document.getElementById('car-booking-summary');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <div>
      <section className="bg-navy-950 pb-16 pt-32 text-white lg:pt-40">
        <div className="container-luxury">
          <Badge variant="outline" className="mb-4">
            Chauffeur-Driven Car &amp; Van Rental
          </Badge>
          <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Book a Private Car Across Tamil Nadu
          </h1>
          <p className="mt-4 max-w-2xl text-base text-navy-200">
            Choose from Hatchbacks, Sedans, Innova Crysta SUVs, Mercedes-Benz
            Luxury Cars, and spacious Tempo Travellers—all with verified
            chauffeurs and transparent per-km fares.
          </p>

          <div className="mt-10">
            <TripSearchForm
              trip={trip}
              onChange={setTrip}
              vehicleCategories={carCategories}
              passengerOptions={PASSENGER_OPTIONS}
              vehicleLabel="Vehicle Type"
            />
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 py-14 lg:py-20">
        <div className="container-luxury">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-navy-100 bg-white p-4 shadow-sm lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy-500">
                <Filter className="h-3.5 w-3.5 text-gold-600" />
                Category:
              </span>
              {carCategories.map((cat) => {
                const active = trip.vehicleType === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() =>
                      setTrip((prev) => ({ ...prev, vehicleType: cat }))
                    }
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-navy-900 text-gold-300 shadow-sm'
                        : 'border border-navy-200 bg-ivory-100 text-navy-700 hover:border-gold-400'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-navy-700">
                <input
                  type="checkbox"
                  checked={fitPassengers}
                  onChange={(e) => setFitPassengers(e.target.checked)}
                  className="h-4 w-4 rounded border-navy-300 accent-navy-900"
                />
                Fit {trip.passengers}+ passengers
              </label>

              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-4 w-4 text-gold-600" />
                <select
                  aria-label="Sort cars"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-xl border border-navy-200 bg-ivory-100 px-3 py-2 text-xs font-semibold text-navy-800 focus:border-gold-500 focus:outline-none"
                >
                  <option value="recommended">Sort: Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="seats-desc">Seating Capacity</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              {filteredCars.length === 0 ? (
                <Card hoverable={false} className="p-10 text-center">
                  <h2 className="font-display text-2xl font-semibold text-navy-900">
                    No vehicles match {trip.passengers} passengers in “
                    {trip.vehicleType}”
                  </h2>
                  <p className="mt-2 text-sm text-navy-600">
                    Try showing all categories or unchecking the passenger
                    capacity filter—for 7+ passengers, SUVs and Tempo Travellers
                    are recommended.
                  </p>
                  <div className="mt-5 flex justify-center gap-3">
                    <Button
                      variant="navy"
                      size="sm"
                      onClick={() => {
                        setFitPassengers(false);
                        setTrip((prev) => ({ ...prev, vehicleType: 'All' }));
                      }}
                    >
                      Show All Cars
                    </Button>
                  </div>
                </Card>
              ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {filteredCars.map((car) => {
                    const isSelected = activeCar?.id === car.id;
                    return (
                      <Card
                        key={car.id}
                        className={`flex h-full flex-col transition-all ${
                          isSelected
                            ? 'border-gold-400 shadow-luxury-hover ring-2 ring-gold-400'
                            : ''
                        }`}
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-navy-950">
                          <img
                            src={car.image}
                            alt={car.name}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                          <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                            <Badge variant="ivory">{car.category}</Badge>
                          </div>
                          {isSelected && (
                            <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-gold-400 px-3 py-1 text-[11px] font-bold text-navy-950">
                              <Check className="h-3.5 w-3.5" />
                              Selected
                            </span>
                          )}
                          <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                            <h2 className="font-display text-2xl font-bold leading-tight">
                              {car.name}
                            </h2>
                          </div>
                        </div>

                        <div className="flex flex-1 flex-col p-5">
                          <div className="grid grid-cols-3 gap-2 rounded-xl bg-ivory-100 p-3 text-center">
                            <div>
                              <Users className="mx-auto h-4 w-4 text-gold-600" />
                              <p className="mt-1 text-[11px] font-semibold text-navy-900">
                                {car.seats} Seats
                              </p>
                              <p className="text-[10px] text-navy-500">
                                Seating
                              </p>
                            </div>
                            <div className="border-x border-navy-200/70 px-1">
                              <Snowflake className="mx-auto h-4 w-4 text-gold-600" />
                              <p className="mt-1 truncate text-[11px] font-semibold text-navy-900">
                                {car.ac}
                              </p>
                              <p className="text-[10px] text-navy-500">
                                Climate
                              </p>
                            </div>
                            <div>
                              <Briefcase className="mx-auto h-4 w-4 text-gold-600" />
                              <p className="mt-1 truncate text-[11px] font-semibold text-navy-900">
                                {car.luggage}
                              </p>
                              <p className="text-[10px] text-navy-500">
                                Luggage
                              </p>
                            </div>
                          </div>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {car.highlights.map((hl) => (
                              <span
                                key={hl}
                                className="rounded-full border border-navy-100 bg-ivory-50 px-2.5 py-0.5 text-[11px] text-navy-600"
                              >
                                {hl}
                              </span>
                            ))}
                          </div>

                          <div className="my-4 h-px w-full bg-navy-100" />

                          <div className="mt-auto flex items-center justify-between gap-3">
                            <div>
                              <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-navy-400">
                                Tariff Rate
                              </span>
                              <span className="font-display text-2xl font-bold text-navy-950">
                                ₹{car.pricePerKm}
                                <span className="font-sans text-xs font-normal text-navy-500">
                                  {' '}
                                  / km
                                </span>
                              </span>
                            </div>

                            <Button
                              variant={isSelected ? 'navy' : 'gold'}
                              size="sm"
                              onClick={() => handleSelectCar(car)}
                            >
                              {isSelected ? 'Selected' : 'Book Now'}
                            </Button>
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              )}
            </div>

            <div
              id="car-booking-summary"
              className="lg:sticky lg:top-28 lg:col-span-4"
            >
              <FareSummaryCard
                mode="car"
                vehicle={activeCar}
                trip={trip}
                onResetAll={() => setSelectedCarId('car-suv')}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
