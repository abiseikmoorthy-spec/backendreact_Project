import { useMemo, useState } from 'react';
import { ArrowUpDown, Check, Filter, Sparkles, Users } from 'lucide-react';
import { busCategories, busFleetData } from '../data/fleetData';
import { getOffsetDateISO } from '../utils/formatters';
import { BusSeatMap } from '../components/booking/BusSeatMap';
import { FareSummaryCard } from '../components/booking/FareSummaryCard';
import { TripSearchForm } from '../components/booking/TripSearchForm';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

const PASSENGER_OPTIONS = [1, 2, 4, 8, 15, 20, 25, 35, 45];

export const BusBookingPage = () => {
  const [trip, setTrip] = useState({
    pickup: 'Chennai',
    destination: 'Madurai',
    date: getOffsetDateISO(4),
    time: '09:30 PM',
    passengers: 2,
    vehicleType: 'All',
  });
  const [sortBy, setSortBy] = useState('recommended');
  const [facilityFilter, setFacilityFilter] = useState('All');
  const [selectedBusId, setSelectedBusId] = useState('bus-luxury-coach');
  const [selectedSeats, setSelectedSeats] = useState(['3A', '3B']);
  const [bookingMode, setBookingMode] = useState('seats');

  const filteredBuses = useMemo(() => {
    let list = busFleetData.filter((bus) => {
      const catOk =
        trip.vehicleType === 'All' || bus.category === trip.vehicleType;
      const facOk =
        facilityFilter === 'All' ||
        bus.facilities.some((f) =>
          f.toLowerCase().includes(facilityFilter.toLowerCase())
        );
      return catOk && facOk;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.seatPrice - b.seatPrice);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.seatPrice - a.seatPrice);
    } else if (sortBy === 'capacity-desc') {
      list = [...list].sort((a, b) => b.capacity - a.capacity);
    }

    return list;
  }, [trip.vehicleType, facilityFilter, sortBy]);

  const activeBus = useMemo(
    () =>
      busFleetData.find((b) => b.id === selectedBusId) ||
      filteredBuses[0] ||
      busFleetData[0],
    [selectedBusId, filteredBuses]
  );

  const handleSelectBus = (bus) => {
    setSelectedBusId(bus.id);
    setSelectedSeats([]);
    const el = document.getElementById('bus-seat-selection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleSeat = (seatId) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((s) => s !== seatId)
        : [...prev, seatId]
    );
  };

  const summaryTrip = useMemo(
    () => ({
      ...trip,
      passengers:
        bookingMode === 'seats' && selectedSeats.length > 0
          ? selectedSeats.length
          : trip.passengers,
    }),
    [trip, bookingMode, selectedSeats]
  );

  return (
    <div>
      <section className="bg-navy-950 pb-16 pt-32 text-white lg:pt-40">
        <div className="container-luxury">
          <Badge variant="outline" className="mb-4">
            Luxury Coaches &amp; Tourist Bus Charters
          </Badge>
          <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Tourist Bus &amp; AC Sleeper Booking
          </h1>
          <p className="mt-4 max-w-2xl text-base text-navy-200">
            Reserve individual seats or charter an entire Mini Bus, 25/35/45
            Seater Coach, Volvo Luxury AC Coach, or AC Sleeper Bus across Tamil
            Nadu.
          </p>

          <div className="mt-10">
            <TripSearchForm
              trip={trip}
              onChange={setTrip}
              vehicleCategories={busCategories}
              passengerOptions={PASSENGER_OPTIONS}
              vehicleLabel="Bus Type"
            />
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 py-14 lg:py-20">
        <div className="container-luxury">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-navy-100 bg-white p-4 shadow-sm xl:flex-row xl:items-center">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy-500">
                <Filter className="h-3.5 w-3.5 text-gold-600" />
                Coach Type:
              </span>
              {busCategories.map((cat) => {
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

            <div className="flex flex-wrap items-center gap-3">
              <select
                aria-label="Filter by facility"
                value={facilityFilter}
                onChange={(e) => setFacilityFilter(e.target.value)}
                className="rounded-xl border border-navy-200 bg-ivory-100 px-3 py-2 text-xs font-semibold text-navy-800 focus:border-gold-500 focus:outline-none"
              >
                <option value="All">Facility: All Amenities</option>
                <option value="Wi-Fi">Onboard Wi-Fi</option>
                <option value="USB">USB Charging</option>
                <option value="Berth">Sleeper Berths</option>
              </select>

              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-4 w-4 text-gold-600" />
                <select
                  aria-label="Sort buses"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-xl border border-navy-200 bg-ivory-100 px-3 py-2 text-xs font-semibold text-navy-800 focus:border-gold-500 focus:outline-none"
                >
                  <option value="recommended">Sort: Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="capacity-desc">Capacity: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {filteredBuses.length === 0 ? (
            <Card hoverable={false} className="mt-8 p-10 text-center">
              <h2 className="font-display text-2xl font-semibold text-navy-900">
                No coaches match those filters
              </h2>
              <p className="mt-2 text-sm text-navy-600">
                Reset filters to view all 6 SKP Travels tourist bus categories.
              </p>
              <div className="mt-5">
                <Button
                  variant="navy"
                  size="sm"
                  onClick={() => {
                    setFacilityFilter('All');
                    setTrip((prev) => ({ ...prev, vehicleType: 'All' }));
                  }}
                >
                  Reset Coach Filters
                </Button>
              </div>
            </Card>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredBuses.map((bus) => {
                const isSelected = activeBus?.id === bus.id;
                const isSleeper = bus.layoutType === 'sleeper';
                return (
                  <Card
                    key={bus.id}
                    className={`flex h-full flex-col transition-all ${
                      isSelected
                        ? 'border-gold-400 shadow-luxury-hover ring-2 ring-gold-400'
                        : ''
                    }`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-navy-950">
                      <img
                        src={bus.image}
                        alt={bus.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
                      <div className="absolute left-3.5 top-3.5">
                        <Badge variant="ivory">{bus.category}</Badge>
                      </div>
                      {isSelected && (
                        <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-gold-400 px-3 py-1 text-[11px] font-bold text-navy-950">
                          <Check className="h-3.5 w-3.5" />
                          Active Coach
                        </span>
                      )}
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2 text-white">
                        <div>
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-gold-300">
                            <Users className="h-3.5 w-3.5" />
                            {bus.capacity} {isSleeper ? 'Berths' : 'Seats'}
                          </span>
                          <h2 className="font-display text-2xl font-bold leading-tight">
                            {bus.name}
                          </h2>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-400">
                        Coach Facilities
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {bus.facilities.map((fac) => (
                          <span
                            key={fac}
                            className="inline-flex items-center gap-1 rounded-full border border-navy-100 bg-ivory-100 px-2.5 py-1 text-[11px] font-medium text-navy-700"
                          >
                            <Sparkles className="h-3 w-3 text-gold-600" />
                            {fac}
                          </span>
                        ))}
                      </div>

                      <div className="my-5 h-px w-full bg-navy-100" />

                      <div className="mt-auto flex items-end justify-between gap-3">
                        <div>
                          <p className="text-xs text-navy-500">
                            Charter:{' '}
                            <strong className="text-navy-900">
                              ₹{bus.pricePerKm}/km
                            </strong>
                          </p>
                          <p className="font-display text-2xl font-bold text-navy-950">
                            ₹{bus.seatPrice}
                            <span className="font-sans text-xs font-normal text-navy-500">
                              {' '}
                              / {isSleeper ? 'berth' : 'seat'}
                            </span>
                          </p>
                        </div>

                        <Button
                          variant={isSelected ? 'navy' : 'gold'}
                          size="sm"
                          onClick={() => handleSelectBus(bus)}
                        >
                          {isSelected ? 'Select Seats Below' : 'Book Now'}
                        </Button>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}

          <div
            id="bus-seat-selection"
            className="mt-14 grid scroll-mt-28 grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start"
          >
            <div className="lg:col-span-7">
              <BusSeatMap
                bus={activeBus}
                selectedSeats={selectedSeats}
                onToggleSeat={handleToggleSeat}
                onClearSeats={() => setSelectedSeats([])}
                bookingMode={bookingMode}
                onChangeBookingMode={setBookingMode}
              />
            </div>

            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <FareSummaryCard
                mode="bus"
                vehicle={activeBus}
                trip={summaryTrip}
                selectedSeats={selectedSeats}
                busBookingMode={bookingMode}
                onResetAll={() => setSelectedSeats([])}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
