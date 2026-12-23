import { useMemo, useState } from 'react';
import {
  Calendar,
  CalendarClock,
  CircleCheck,
  CircleX,
  Download,
  Eye,
  MapPin,
  Navigation,
  Radio,
  Star,
  Users,
  X,
} from 'lucide-react';
import { useTrips } from '../context/TripsContext';
import { pickupTimes } from '../data/fleetData';
import { formatINR } from '../utils/formatters';
import { downloadBookingReceipt } from '../utils/receipt';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

const STATUS_TABS = [
  { id: 'upcoming', label: 'Upcoming Trips' },
  { id: 'ongoing', label: 'Ongoing Trips' },
  { id: 'completed', label: 'Completed Trips' },
  { id: 'cancelled', label: 'Cancelled Trips' },
];

const STATUS_BADGES = {
  upcoming: 'gold',
  ongoing: 'navy',
  completed: 'ivory',
  cancelled: 'outline',
};

export const MyTripsPage = () => {
  const { trips, cancelTrip, rescheduleTrip, rateCompletedTrip } = useTrips();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [detailsTrip, setDetailsTrip] = useState(null);
  const [cancelModalTrip, setCancelModalTrip] = useState(null);
  const [cancelReason, setCancelReason] = useState('Change in travel plan');
  const [rescheduleModalTrip, setRescheduleModalTrip] = useState(null);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('08:00 AM');
  const [rateModalTrip, setRateModalTrip] = useState(null);
  const [ratingStars, setRatingStars] = useState(5);
  const [ratingComment, setRatingComment] = useState('');
  const [toast, setToast] = useState('');

  const counts = useMemo(
    () =>
      STATUS_TABS.reduce((acc, tab) => {
        acc[tab.id] = trips.filter((t) => t.status === tab.id).length;
        return acc;
      }, {}),
    [trips]
  );

  const visibleTrips = useMemo(
    () => trips.filter((t) => t.status === activeTab),
    [trips, activeTab]
  );

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  return (
    <div>
      <section className="bg-navy-950 pb-14 pt-32 text-white lg:pt-36">
        <div className="container-luxury flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Badge variant="outline" className="mb-3">
              SKP Traveller Dashboard
            </Badge>
            <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              My Trips &amp; Reservations
            </h1>
            <p className="mt-2 text-sm text-navy-200">
              Manage upcoming bookings, track ongoing vehicles live, download
              receipts, reschedule, or rate completed Tamil Nadu journeys.
            </p>
          </div>
          <Button
            to="/live-tracking"
            variant="gold"
            size="md"
            leftIcon={Radio}
          >
            Live Track Active Trip
          </Button>
        </div>
      </section>

      <section className="bg-ivory-100 py-12 lg:py-16">
        <div className="container-luxury">
          <div className="flex flex-wrap gap-3">
            {STATUS_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-navy-900 text-gold-300 shadow-luxury'
                      : 'border border-navy-200 bg-white text-navy-700 hover:border-gold-400'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      active
                        ? 'bg-gold-400 text-navy-950'
                        : 'bg-ivory-200 text-navy-700'
                    }`}
                  >
                    {counts[tab.id] || 0}
                  </span>
                </button>
              );
            })}
          </div>

          {toast && (
            <div
              role="status"
              className="mt-6 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800"
            >
              <CircleCheck className="h-4 w-4 shrink-0" />
              <span>{toast}</span>
            </div>
          )}

          {visibleTrips.length === 0 ? (
            <Card hoverable={false} className="mt-8 p-10 text-center">
              <h2 className="font-display text-2xl font-semibold text-navy-900">
                No {activeTab} trips right now
              </h2>
              <p className="mt-2 text-sm text-navy-600">
                Explore our Tamil Nadu Tour Packages, Cars, or Tourist Coaches
                to plan a trip.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button to="/packages" variant="gold" size="sm">
                  Explore Packages
                </Button>
                <Button to="/car-booking" variant="navy" size="sm">
                  Book a Car
                </Button>
              </div>
            </Card>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {visibleTrips.map((trip) => (
                <Card key={trip.bookingId} className="flex flex-col overflow-hidden">
                  <div className="flex flex-col sm:flex-row">
                    <div className="relative h-44 w-full shrink-0 bg-navy-950 sm:h-auto sm:w-44">
                      <img
                        src={trip.image}
                        alt={trip.itemTitle}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute left-3 top-3">
                        <Badge variant={STATUS_BADGES[trip.status]}>
                          {trip.status}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-gold-700">
                          {trip.bookingId}
                        </span>
                        <span className="text-xs font-semibold text-navy-500">
                          {trip.serviceType}
                        </span>
                      </div>

                      <h2 className="mt-1 font-display text-2xl font-bold text-navy-900">
                        {trip.itemTitle}
                      </h2>

                      <div className="mt-3 space-y-1.5 text-xs text-navy-600">
                        <p className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-gold-600" />
                          <span>
                            {trip.pickup} → {trip.destination}
                          </span>
                        </p>
                        <p className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-gold-600" />
                          <span>
                            {trip.travelDate} • {trip.pickupTime}
                          </span>
                        </p>
                        <p className="flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5 text-gold-600" />
                          <span>
                            {trip.passengers}{' '}
                            {trip.passengers === 1 ? 'Passenger' : 'Passengers'}
                          </span>
                        </p>
                      </div>

                      {trip.rating && (
                        <div className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-gold-200 bg-gold-50 px-3 py-1 text-xs font-semibold text-gold-800">
                          <Star className="h-3.5 w-3.5 fill-gold-500 text-gold-500" />
                          Rated {trip.rating.stars}/5
                        </div>
                      )}

                      {trip.status === 'cancelled' && trip.cancellationReason && (
                        <p className="mt-2 text-xs text-red-700">
                          Reason: {trip.cancellationReason}
                        </p>
                      )}

                      <div className="mt-4 flex items-baseline justify-between border-t border-navy-100 pt-3">
                        <span className="text-xs font-semibold text-navy-500">
                          Total Fare
                        </span>
                        <span className="font-display text-2xl font-bold text-navy-950">
                          {formatINR(trip.totalAmount)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-navy-100 bg-ivory-100 px-5 py-3.5">
                    <Button
                      variant="outline"
                      size="sm"
                      leftIcon={Eye}
                      onClick={() => setDetailsTrip(trip)}
                    >
                      View Details
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      leftIcon={Download}
                      onClick={() => {
                        downloadBookingReceipt(trip);
                        notify(`Downloaded receipt for ${trip.bookingId}.`);
                      }}
                    >
                      Receipt
                    </Button>
                    {(trip.status === 'ongoing' ||
                      trip.status === 'upcoming') && (
                      <Button
                        to={`/live-tracking/${trip.bookingId}`}
                        variant="gold"
                        size="sm"
                        leftIcon={Navigation}
                      >
                        Track Trip
                      </Button>
                    )}
                    {trip.status === 'upcoming' && (
                      <>
                        <Button
                          variant="navy"
                          size="sm"
                          leftIcon={CalendarClock}
                          onClick={() => {
                            setRescheduleModalTrip(trip);
                            setNewDate(trip.travelDate);
                            setNewTime(trip.pickupTime);
                          }}
                        >
                          Reschedule
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          leftIcon={CircleX}
                          onClick={() => setCancelModalTrip(trip)}
                          className="border-red-200 text-red-700 hover:border-red-400 hover:bg-red-50"
                        >
                          Cancel
                        </Button>
                      </>
                    )}
                    {trip.status === 'completed' && !trip.rating && (
                      <Button
                        variant="gold"
                        size="sm"
                        leftIcon={Star}
                        onClick={() => {
                          setRateModalTrip(trip);
                          setRatingStars(5);
                          setRatingComment('');
                        }}
                      >
                        Rate Trip
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {detailsTrip && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-navy-950/75 backdrop-blur-sm"
            onClick={() => setDetailsTrip(null)}
          />
          <Card
            hoverable={false}
            className="relative z-10 w-full max-w-lg bg-white p-6 shadow-2xl sm:p-7"
          >
            <button
              type="button"
              onClick={() => setDetailsTrip(null)}
              aria-label="Close booking details"
              className="absolute right-4 top-4 rounded-full p-1.5 text-navy-500 hover:bg-navy-50"
            >
              <X className="h-4 w-4" />
            </button>

            <Badge variant="gold" className="mb-2">
              {detailsTrip.serviceType}
            </Badge>
            <h2 className="font-display text-2xl font-bold text-navy-900">
              {detailsTrip.itemTitle}
            </h2>
            <p className="font-mono text-xs font-bold text-gold-700">
              {detailsTrip.bookingId}
            </p>

            <div className="mt-5 space-y-2.5 rounded-xl bg-ivory-100 p-4 text-xs text-navy-700">
              <div className="flex justify-between">
                <span>Route</span>
                <strong className="text-navy-900">
                  {detailsTrip.pickup} → {detailsTrip.destination}
                </strong>
              </div>
              <div className="flex justify-between">
                <span>Schedule</span>
                <strong className="text-navy-900">
                  {detailsTrip.travelDate} • {detailsTrip.pickupTime}
                </strong>
              </div>
              <div className="flex justify-between">
                <span>Passengers</span>
                <strong className="text-navy-900">
                  {detailsTrip.passengers}
                </strong>
              </div>
              <div className="flex justify-between">
                <span>Chauffeur</span>
                <strong className="text-navy-900">
                  {detailsTrip.driver?.name} ({detailsTrip.driver?.phone})
                </strong>
              </div>
              <div className="flex justify-between">
                <span>Vehicle No.</span>
                <strong className="font-mono text-navy-900">
                  {detailsTrip.driver?.vehicleNumber}
                </strong>
              </div>
              <div className="flex justify-between">
                <span>Payment Status</span>
                <strong className="text-navy-900">
                  {detailsTrip.paymentStatus}
                </strong>
              </div>
              <div className="flex justify-between border-t border-navy-200 pt-2 text-sm">
                <span>Total Fare</span>
                <strong className="text-navy-950">
                  {formatINR(detailsTrip.totalAmount)}
                </strong>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-3">
              <Button
                variant="outline"
                size="sm"
                leftIcon={Download}
                onClick={() => downloadBookingReceipt(detailsTrip)}
              >
                Download Receipt
              </Button>
              <Button
                variant="navy"
                size="sm"
                onClick={() => setDetailsTrip(null)}
              >
                Close
              </Button>
            </div>
          </Card>
        </div>
      )}

      {cancelModalTrip && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-navy-950/75 backdrop-blur-sm"
            onClick={() => setCancelModalTrip(null)}
          />
          <Card
            hoverable={false}
            className="relative z-10 w-full max-w-md bg-white p-6 shadow-2xl"
          >
            <h2 className="font-display text-2xl font-bold text-navy-900">
              Cancel Booking
            </h2>
            <p className="mt-1 text-xs text-navy-600">
              Confirm cancellation for{' '}
              <strong>{cancelModalTrip.bookingId}</strong> (
              {cancelModalTrip.itemTitle}).
            </p>
            <label className="mt-4 block text-xs font-semibold uppercase tracking-wider text-navy-600">
              Reason for Cancellation
            </label>
            <select
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-navy-200 bg-ivory-100 px-3 py-2.5 text-sm text-navy-900"
            >
              <option>Change in travel plan</option>
              <option>Dates postponed</option>
              <option>Switching vehicle category</option>
              <option>Other reason</option>
            </select>
            <div className="mt-6 flex justify-end gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCancelModalTrip(null)}
              >
                Keep Trip
              </Button>
              <Button
                variant="navy"
                size="sm"
                className="border-red-600 bg-red-600 hover:bg-red-700"
                onClick={() => {
                  cancelTrip(cancelModalTrip.bookingId, cancelReason);
                  notify(`Booking ${cancelModalTrip.bookingId} cancelled.`);
                  setCancelModalTrip(null);
                  setActiveTab('cancelled');
                }}
              >
                Confirm Cancel
              </Button>
            </div>
          </Card>
        </div>
      )}

      {rescheduleModalTrip && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-navy-950/75 backdrop-blur-sm"
            onClick={() => setRescheduleModalTrip(null)}
          />
          <Card
            hoverable={false}
            className="relative z-10 w-full max-w-md bg-white p-6 shadow-2xl"
          >
            <h2 className="font-display text-2xl font-bold text-navy-900">
              Reschedule Trip
            </h2>
            <p className="mt-1 text-xs text-navy-600">
              Choose a new travel date and pickup time for{' '}
              <strong>{rescheduleModalTrip.bookingId}</strong>.
            </p>
            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-navy-600">
                  New Travel Date
                </label>
                <input
                  type="date"
                  value={newDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-3 py-2.5 text-sm text-navy-900"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-navy-600">
                  New Pickup Time
                </label>
                <select
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full rounded-xl border border-navy-200 bg-ivory-100 px-3 py-2.5 text-sm text-navy-900"
                >
                  {pickupTimes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setRescheduleModalTrip(null)}
              >
                Cancel
              </Button>
              <Button
                variant="gold"
                size="sm"
                onClick={() => {
                  rescheduleTrip(
                    rescheduleModalTrip.bookingId,
                    newDate,
                    newTime
                  );
                  notify(
                    `Rescheduled ${rescheduleModalTrip.bookingId} to ${newDate} at ${newTime}.`
                  );
                  setRescheduleModalTrip(null);
                }}
              >
                Save New Schedule
              </Button>
            </div>
          </Card>
        </div>
      )}

      {rateModalTrip && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-navy-950/75 backdrop-blur-sm"
            onClick={() => setRateModalTrip(null)}
          />
          <Card
            hoverable={false}
            className="relative z-10 w-full max-w-md bg-white p-6 shadow-2xl"
          >
            <h2 className="font-display text-2xl font-bold text-navy-900">
              Rate Your Journey
            </h2>
            <p className="mt-1 text-xs text-navy-600">
              {rateModalTrip.itemTitle}
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRatingStars(star)}
                  aria-label={`Rate ${star} stars`}
                  className="p-1 transition-transform hover:scale-110"
                >
                  <Star
                    className={`h-7 w-7 ${
                      star <= ratingStars
                        ? 'fill-gold-400 text-gold-500'
                        : 'text-navy-200'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-sm font-bold text-navy-900">
                {ratingStars}/5
              </span>
            </div>
            <textarea
              rows={3}
              value={ratingComment}
              onChange={(e) => setRatingComment(e.target.value)}
              placeholder="Share feedback on vehicle comfort, driver punctuality, and route experience..."
              className="mt-4 w-full rounded-xl border border-navy-200 bg-ivory-100 px-3.5 py-2.5 text-sm text-navy-900 focus:border-gold-500 focus:outline-none"
            />
            <div className="mt-5 flex justify-end gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setRateModalTrip(null)}
              >
                Cancel
              </Button>
              <Button
                variant="gold"
                size="sm"
                onClick={() => {
                  rateCompletedTrip(
                    rateModalTrip.bookingId,
                    ratingStars,
                    ratingComment
                  );
                  notify(
                    `Thank you! Rated ${rateModalTrip.bookingId} ${ratingStars}/5 stars.`
                  );
                  setRateModalTrip(null);
                }}
              >
                Submit Rating
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
