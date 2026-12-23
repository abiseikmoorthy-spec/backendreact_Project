import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import { estimateRouteDistanceKm } from '../../data/fleetData';
import { formatINR } from '../../utils/formatters';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Card } from '../common/Card';

export const FareSummaryCard = ({
  mode = 'car',
  vehicle,
  trip,
  selectedSeats = [],
  busBookingMode = 'seats',
}) => {
  const navigate = useNavigate();
  const { startCheckout } = useBooking();
  const [roundTrip, setRoundTrip] = useState(true);

  const oneWayKm = estimateRouteDistanceKm(trip.pickup, trip.destination);
  const totalKm = roundTrip ? oneWayKm * 2 : oneWayKm;

  const estimate = useMemo(() => {
    if (!vehicle) return null;

    if (mode === 'bus' && busBookingMode === 'seats') {
      const seatCount = Math.max(selectedSeats.length, 0);
      const distanceFactor = oneWayKm > 350 ? 1.25 : 1;
      const baseFare = Math.round(
        seatCount * vehicle.seatPrice * distanceFactor
      );
      const secondaryFee = seatCount > 0 ? seatCount * 45 : 0;
      const gst = Math.round((baseFare + secondaryFee) * 0.05);
      const total = baseFare + secondaryFee + gst;
      return {
        label: `${seatCount} ${seatCount === 1 ? 'Seat' : 'Seats'} (${selectedSeats.join(', ') || 'None selected'})`,
        baseFare,
        secondaryLabel: 'Booking & Coach Convenience Fee',
        secondaryFee,
        tollFee: 0,
        gst,
        total,
        canConfirm: seatCount > 0,
      };
    }

    const baseFare = totalKm * vehicle.pricePerKm;
    const secondaryFee = vehicle.driverBata * (roundTrip ? 2 : 1);
    const tollFee = Math.round(totalKm * (mode === 'bus' ? 2.4 : 1.35));
    const gst = Math.round((baseFare + secondaryFee) * 0.05);
    const total = baseFare + secondaryFee + tollFee + gst;
    return {
      label: `${totalKm} km × ₹${vehicle.pricePerKm}/km`,
      baseFare,
      secondaryLabel: 'Driver Bata & Allowance',
      secondaryFee,
      tollFee,
      gst,
      total,
      canConfirm: true,
    };
  }, [
    vehicle,
    mode,
    busBookingMode,
    selectedSeats,
    oneWayKm,
    totalKm,
    roundTrip,
  ]);

  if (!vehicle || !estimate) {
    return (
      <Card hoverable={false} className="p-6 text-center">
        <p className="text-sm text-navy-600">
          Select a vehicle to view your fare summary.
        </p>
      </Card>
    );
  }

  const handleCheckout = () => {
    if (!estimate.canConfirm) return;

    const detailsList =
      mode === 'bus'
        ? [
            `${vehicle.category}`,
            `${vehicle.capacity} Capacity`,
            busBookingMode === 'seats'
              ? `Selected Seats: ${selectedSeats.join(', ')}`
              : `Full Bus Charter (${roundTrip ? 'Round Trip' : 'One-Way'})`,
            ...vehicle.facilities.slice(0, 3),
          ]
        : [
            vehicle.category,
            vehicle.seatingLabel,
            vehicle.ac,
            vehicle.luggage,
            `${roundTrip ? 'Round Trip' : 'One-Way'} (${totalKm} km)`,
          ];

    startCheckout({
      serviceType: mode === 'bus' ? 'Tourist Bus' : 'Car Rental',
      itemTitle: vehicle.name,
      itemSubtitle:
        mode === 'bus'
          ? `${vehicle.category} • ${estimate.label}`
          : `${vehicle.category} • ₹${vehicle.pricePerKm}/km`,
      image: vehicle.image,
      pickup: trip.pickup,
      destination: trip.destination,
      travelDate: trip.date,
      pickupTime: trip.time,
      passengers: trip.passengers,
      detailsList,
      basePrice: estimate.baseFare,
      additionalCharges: estimate.secondaryFee + estimate.tollFee,
      additionalLabel:
        estimate.tollFee > 0
          ? 'Driver Bata & Estimated Toll/Permits'
          : estimate.secondaryLabel,
      taxes: estimate.gst,
    });
    navigate('/checkout');
  };

  return (
    <Card
      hoverable={false}
      className="border-navy-200/90 bg-white p-6 shadow-luxury sm:p-7"
    >
      <div className="flex items-center justify-between gap-2 border-b border-navy-100 pb-4">
        <div>
          <Badge variant="gold" icon={Sparkles}>
            Fare Estimate
          </Badge>
          <h3 className="mt-2 font-display text-2xl font-semibold text-navy-900">
            {vehicle.name}
          </h3>
        </div>
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="h-14 w-20 rounded-xl border border-navy-100 object-cover"
        />
      </div>

      {(mode === 'car' || busBookingMode === 'charter') && (
        <div className="mt-4 flex rounded-xl border border-navy-100 bg-ivory-100 p-1">
          {[
            { value: true, label: `Round Trip (${oneWayKm * 2} km)` },
            { value: false, label: `One-Way (${oneWayKm} km)` },
          ].map((opt) => (
            <button
              key={String(opt.value)}
              type="button"
              onClick={() => setRoundTrip(opt.value)}
              className={`flex-1 rounded-lg py-2 text-xs font-semibold transition-colors ${
                roundTrip === opt.value
                  ? 'bg-navy-900 text-gold-300 shadow-sm'
                  : 'text-navy-600 hover:text-navy-900'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      <div className="mt-4 space-y-2 rounded-xl bg-ivory-100 p-4 text-xs text-navy-700">
        <div className="flex justify-between">
          <span className="text-navy-500">Route</span>
          <span className="font-semibold text-navy-900">
            {trip.pickup} → {trip.destination}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-navy-500">Schedule</span>
          <span className="font-semibold text-navy-900">
            {trip.date} • {trip.time}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-navy-500">Passengers</span>
          <span className="font-semibold text-navy-900">
            {trip.passengers} Guests
          </span>
        </div>
      </div>

      <div className="mt-5 space-y-3 border-t border-navy-100 pt-4 text-sm">
        <div className="flex justify-between text-navy-700">
          <span>Base Fare ({estimate.label})</span>
          <span className="font-semibold text-navy-900">
            {formatINR(estimate.baseFare)}
          </span>
        </div>
        <div className="flex justify-between text-navy-700">
          <span>{estimate.secondaryLabel}</span>
          <span className="font-semibold text-navy-900">
            {formatINR(estimate.secondaryFee)}
          </span>
        </div>
        {estimate.tollFee > 0 && (
          <div className="flex justify-between text-navy-700">
            <span>Est. Toll &amp; Tamil Nadu Permit</span>
            <span className="font-semibold text-navy-900">
              {formatINR(estimate.tollFee)}
            </span>
          </div>
        )}
        <div className="flex justify-between text-navy-700">
          <span>GST (5%)</span>
          <span className="font-semibold text-navy-900">
            {formatINR(estimate.gst)}
          </span>
        </div>

        <div className="flex items-baseline justify-between border-t border-gold-300/60 pt-3">
          <span className="text-sm font-bold text-navy-900">
            Estimated Total
          </span>
          <span className="font-display text-3xl font-bold text-navy-950">
            {formatINR(estimate.total)}
          </span>
        </div>
      </div>

      {!estimate.canConfirm && (
        <p className="mt-4 rounded-lg border border-gold-200 bg-gold-50 px-3 py-2 text-xs font-medium text-gold-800">
          Please select at least 1 seat on the coach seat map to proceed.
        </p>
      )}

      <div className="mt-5">
        <Button
          variant="gold"
          size="lg"
          fullWidth
          disabled={!estimate.canConfirm}
          rightIcon={ArrowRight}
          onClick={handleCheckout}
        >
          Proceed to Checkout
        </Button>
        <p className="mt-2 text-center text-[11px] text-navy-500">
          Apply promo coupons &amp; confirm passenger details on the next step.
        </p>
      </div>
    </Card>
  );
};
