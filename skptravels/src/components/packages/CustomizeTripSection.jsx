import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Calendar,
  CarFront,
  Check,
  MapPin,
  Sparkles,
  Users,
  Utensils,
} from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import {
  customDestinations,
  hotelTiers,
  mealPlans,
  vehicleOptions,
} from '../../data/packagesData';
import { formatINR, getOffsetDateISO } from '../../utils/formatters';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { SectionHeading } from '../common/SectionHeading';

export const CustomizeTripSection = () => {
  const navigate = useNavigate();
  const { startCheckout } = useBooking();

  const [selectedDestIds, setSelectedDestIds] = useState([
    'ooty',
    'kodaikanal',
  ]);
  const [departureDate, setDepartureDate] = useState(getOffsetDateISO(10));
  const [returnDate, setReturnDate] = useState(getOffsetDateISO(14));
  const [hotelId, setHotelId] = useState('heritage-4star');
  const [vehicleId, setVehicleId] = useState('suv');
  const [mealId, setMealId] = useState('map');
  const [travellers, setTravellers] = useState(4);

  const toggleDestination = (id) => {
    setSelectedDestIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const days = useMemo(() => {
    const start = new Date(departureDate);
    const end = new Date(returnDate);
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return Number.isNaN(diff) || diff < 1 ? 2 : diff + 1;
  }, [departureDate, returnDate]);

  const nights = Math.max(days - 1, 1);

  const chosenDestinations = useMemo(
    () => customDestinations.filter((d) => selectedDestIds.includes(d.id)),
    [selectedDestIds]
  );

  const activeHotel = hotelTiers.find((h) => h.id === hotelId) || hotelTiers[1];
  const activeVehicle =
    vehicleOptions.find((v) => v.id === vehicleId) || vehicleOptions[1];
  const activeMeal = mealPlans.find((m) => m.id === mealId) || mealPlans[1];

  const pricing = useMemo(() => {
    const rooms = Math.max(Math.ceil(travellers / 2), 1);
    const hotelCost = rooms * nights * activeHotel.ratePerRoomPerNight;
    const transportCost = days * activeVehicle.ratePerDay;
    const sightseeingCost = chosenDestinations.reduce(
      (sum, d) => sum + d.baseSightseeingCost,
      0
    );
    const mealCost = travellers * days * activeMeal.ratePerPersonPerDay;
    const subtotal = hotelCost + transportCost + sightseeingCost + mealCost;
    const gst = Math.round(subtotal * 0.05);
    const total = subtotal + gst;
    const perPerson = Math.round(total / Math.max(travellers, 1));
    return {
      rooms,
      hotelCost,
      transportCost,
      sightseeingCost,
      mealCost,
      gst,
      total,
      perPerson,
    };
  }, [
    travellers,
    nights,
    days,
    activeHotel,
    activeVehicle,
    activeMeal,
    chosenDestinations,
  ]);

  const handleCheckout = () => {
    if (chosenDestinations.length === 0) return;
    const destSummary = chosenDestinations.map((d) => d.name).join(' • ');
    startCheckout({
      serviceType: 'Custom Tour Package',
      itemTitle: `Custom Tamil Nadu Journey (${days} Days / ${nights} Nights)`,
      itemSubtitle: `${activeHotel.name} • ${activeVehicle.name}`,
      pickup: 'Chennai / Coimbatore',
      destination: destSummary,
      travelDate: `${departureDate} to ${returnDate}`,
      pickupTime: '07:00 AM',
      passengers: travellers,
      detailsList: [
        `${days} Days / ${nights} Nights`,
        `${pricing.rooms} ${pricing.rooms === 1 ? 'Room' : 'Rooms'} — ${activeHotel.name}`,
        activeVehicle.name,
        activeMeal.label,
      ],
      basePrice: pricing.hotelCost + pricing.transportCost,
      additionalCharges: pricing.sightseeingCost + pricing.mealCost,
      additionalLabel: 'Sightseeing Permits & Meal Plan',
      taxes: pricing.gst,
    });
    navigate('/checkout');
  };

  return (
    <section
      id="customize-trip"
      className="scroll-mt-24 bg-navy-950 py-20 text-white lg:py-28"
    >
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Customize Your Trip"
          title="Design Your Own Tamil Nadu Journey"
          subtitle="Pick your preferred destinations, travel dates, hotel category, and private vehicle to calculate an instant estimated trip tariff."
          dark
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-8 lg:col-span-8">
            <Card
              variant="navy"
              hoverable={false}
              className="border-navy-700 bg-navy-900/80 p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-white">
                  <MapPin className="h-5 w-5 text-gold-400" />
                  1. Select Destinations ({chosenDestinations.length} selected)
                </h3>
                <span className="text-xs text-gold-300">
                  Multi-select allowed
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {customDestinations.map((dest) => {
                  const selected = selectedDestIds.includes(dest.id);
                  return (
                    <button
                      key={dest.id}
                      type="button"
                      onClick={() => toggleDestination(dest.id)}
                      className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
                        selected
                          ? 'border-gold-400 bg-gold-400/15 text-white shadow-gold-glow'
                          : 'border-navy-700 bg-navy-950/70 text-navy-200 hover:border-gold-400/50'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="text-sm font-semibold">
                          {dest.name}
                        </span>
                        {selected && (
                          <Check className="h-4 w-4 text-gold-300" />
                        )}
                      </div>
                      <span className="mt-1 text-[11px] text-navy-300">
                        ~{dest.suggestedDays}{' '}
                        {dest.suggestedDays === 1 ? 'Day' : 'Days'} rec.
                      </span>
                    </button>
                  );
                })}
              </div>
            </Card>

            <Card
              variant="navy"
              hoverable={false}
              className="border-navy-700 bg-navy-900/80 p-6"
            >
              <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-white">
                <Calendar className="h-5 w-5 text-gold-400" />
                2. Travel Dates &amp; Travellers
              </h3>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-navy-300">
                    Departure Date
                  </label>
                  <input
                    type="date"
                    min={getOffsetDateISO(0)}
                    value={departureDate}
                    onChange={(e) => {
                      const val = e.target.value;
                      setDepartureDate(val);
                      if (returnDate <= val) {
                        const next = new Date(val);
                        next.setDate(next.getDate() + 2);
                        setReturnDate(next.toISOString().split('T')[0]);
                      }
                    }}
                    className="w-full rounded-xl border border-navy-700 bg-navy-950 px-3.5 py-2.5 text-sm text-white focus:border-gold-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-navy-300">
                    Return Date
                  </label>
                  <input
                    type="date"
                    min={departureDate}
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full rounded-xl border border-navy-700 bg-navy-950 px-3.5 py-2.5 text-sm text-white focus:border-gold-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-navy-300">
                    <Users className="h-3.5 w-3.5 text-gold-400" />
                    Travellers
                  </label>
                  <select
                    value={travellers}
                    onChange={(e) => setTravellers(Number(e.target.value))}
                    className="w-full rounded-xl border border-navy-700 bg-navy-950 px-3.5 py-2.5 text-sm text-white focus:border-gold-400 focus:outline-none"
                  >
                    {[1, 2, 3, 4, 6, 8, 10, 12, 16, 25].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Traveller' : 'Travellers'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </Card>

            <Card
              variant="navy"
              hoverable={false}
              className="border-navy-700 bg-navy-900/80 p-6"
            >
              <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-white">
                <Building2 className="h-5 w-5 text-gold-400" />
                3. Choose Hotel Tier &amp; Meal Plan
              </h3>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                {hotelTiers.map((tier) => {
                  const active = hotelId === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setHotelId(tier.id)}
                      className={`rounded-xl border p-4 text-left transition-all ${
                        active
                          ? 'border-gold-400 bg-gold-400/15 text-white'
                          : 'border-navy-700 bg-navy-950/70 text-navy-200 hover:border-gold-400/50'
                      }`}
                    >
                      <p className="text-sm font-bold text-white">
                        {tier.name}
                      </p>
                      <p className="mt-1 text-xs text-navy-300">
                        {tier.description}
                      </p>
                      <p className="mt-3 text-xs font-semibold text-gold-300">
                        {formatINR(tier.ratePerRoomPerNight)} / room / night
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-navy-800 pt-5">
                <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
                  <Utensils className="h-3.5 w-3.5" />
                  Food &amp; Meal Plan
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {mealPlans.map((plan) => (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setMealId(plan.id)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                        mealId === plan.id
                          ? 'bg-gold-400 text-navy-950'
                          : 'border border-navy-700 bg-navy-950 text-navy-200 hover:border-gold-400'
                      }`}
                    >
                      {plan.label} ({formatINR(plan.ratePerPersonPerDay)}/day)
                    </button>
                  ))}
                </div>
              </div>
            </Card>

            <Card
              variant="navy"
              hoverable={false}
              className="border-navy-700 bg-navy-900/80 p-6"
            >
              <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-white">
                <CarFront className="h-5 w-5 text-gold-400" />
                4. Choose Private Vehicle
              </h3>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {vehicleOptions.map((veh) => {
                  const active = vehicleId === veh.id;
                  return (
                    <button
                      key={veh.id}
                      type="button"
                      onClick={() => setVehicleId(veh.id)}
                      className={`flex items-center justify-between rounded-xl border p-4 text-left transition-all ${
                        active
                          ? 'border-gold-400 bg-gold-400/15 text-white'
                          : 'border-navy-700 bg-navy-950/70 text-navy-200 hover:border-gold-400/50'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-bold text-white">
                          {veh.name}
                        </p>
                        <p className="text-xs text-navy-300">{veh.capacity}</p>
                      </div>
                      <span className="text-xs font-bold text-gold-300">
                        {formatINR(veh.ratePerDay)}/day
                      </span>
                    </button>
                  );
                })}
              </div>
            </Card>
          </div>

          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <Card
              hoverable={false}
              className="border-gold-300/40 bg-white p-6 text-navy-900 shadow-2xl sm:p-7"
            >
              <Badge variant="gold" icon={Sparkles}>
                Estimated Trip Cost
              </Badge>
              <h3 className="mt-2 font-display text-3xl font-bold text-navy-900">
                Your Custom Plan
              </h3>
              <p className="mt-1 text-xs text-navy-500">
                {days} Days / {nights} Nights • {travellers} Guests (
                {pricing.rooms} {pricing.rooms === 1 ? 'Room' : 'Rooms'})
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {chosenDestinations.length === 0 ? (
                  <span className="text-xs text-red-600">
                    Please select at least 1 destination.
                  </span>
                ) : (
                  chosenDestinations.map((d) => (
                    <span
                      key={d.id}
                      className="rounded-full bg-navy-900 px-2.5 py-1 text-[11px] font-semibold text-gold-300"
                    >
                      {d.name}
                    </span>
                  ))
                )}
              </div>

              <div className="mt-5 space-y-2.5 border-t border-navy-100 pt-4 text-sm">
                <div className="flex justify-between text-navy-700">
                  <span>Hotel ({activeHotel.name.split(' ')[0]})</span>
                  <span className="font-semibold text-navy-900">
                    {formatINR(pricing.hotelCost)}
                  </span>
                </div>
                <div className="flex justify-between text-navy-700">
                  <span>
                    Vehicle ({activeVehicle.name.split('(')[0].trim()})
                  </span>
                  <span className="font-semibold text-navy-900">
                    {formatINR(pricing.transportCost)}
                  </span>
                </div>
                <div className="flex justify-between text-navy-700">
                  <span>Sightseeing &amp; Permits</span>
                  <span className="font-semibold text-navy-900">
                    {formatINR(pricing.sightseeingCost)}
                  </span>
                </div>
                <div className="flex justify-between text-navy-700">
                  <span>Meals ({activeMeal.id.toUpperCase()})</span>
                  <span className="font-semibold text-navy-900">
                    {formatINR(pricing.mealCost)}
                  </span>
                </div>
                <div className="flex justify-between text-navy-700">
                  <span>GST (5%)</span>
                  <span className="font-semibold text-navy-900">
                    {formatINR(pricing.gst)}
                  </span>
                </div>

                <div className="border-t border-gold-300/60 pt-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm font-bold text-navy-900">
                      Total Estimate
                    </span>
                    <span className="font-display text-3xl font-bold text-navy-950">
                      {formatINR(pricing.total)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-right text-xs font-medium text-gold-700">
                    Approx. {formatINR(pricing.perPerson)} per person
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-navy-100 pt-5">
                <Button
                  type="button"
                  variant="gold"
                  size="lg"
                  fullWidth
                  rightIcon={ArrowRight}
                  disabled={chosenDestinations.length === 0}
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                </Button>
                <p className="mt-2 text-center text-[11px] text-navy-500">
                  Apply coupons &amp; enter passenger details on the checkout
                  page.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
