import { useMemo, useState } from 'react';
import {
  Calendar,
  CarFront,
  CircleCheck,
  History,
  LogOut,
  MapPin,
  Navigation,
  PhoneCall,
  Play,
  Radio,
  ShieldCheck,
  User,
  Users,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTrips } from '../context/TripsContext';
import { TRACKING_STEPS } from '../data/tripsData';
import { driverApi, trackingApi } from '../services/api';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

export const DriverPage = () => {
  const { user, logout } = useAuth();
  const { trips, updateTripTrackingStep } = useTrips();

  const [onDuty, setOnDuty] = useState(user?.driverDetails?.onDuty ?? true);
  const [selectedId, setSelectedId] = useState(
    () =>
      trips.find((t) => t.status === 'ongoing' || t.status === 'upcoming')
        ?.bookingId || ''
  );
  const [gpsStatus, setGpsStatus] = useState('');
  const [toast, setToast] = useState('');

  const assignedTrips = useMemo(
    () => trips.filter((t) => t.status === 'upcoming' || t.status === 'ongoing'),
    [trips]
  );

  const completedTrips = useMemo(
    () => trips.filter((t) => t.status === 'completed'),
    [trips]
  );

  const activeTrip = useMemo(
    () => assignedTrips.find((t) => t.bookingId === selectedId) || assignedTrips[0],
    [assignedTrips, selectedId]
  );

  const toggleDuty = async () => {
    const next = !onDuty;
    setOnDuty(next);
    try {
      await driverApi.updateDutyStatus(next);
    } catch {
      // Fallback gracefully when backend is offline
    }
  };

  const handleStatusChange = async (bookingId, stepIdx) => {
    updateTripTrackingStep(bookingId, stepIdx);
    setToast(`Updated ${bookingId} status to "${TRACKING_STEPS[stepIdx]}".`);
    try {
      await driverApi.updateTripStatus(bookingId, stepIdx);
    } catch {
      // Fallback gracefully when backend is offline
    }
  };

  const handleShareGps = () => {
    if (!activeTrip) return;
    if (!navigator.geolocation) {
      setGpsStatus('Browser geolocation is unavailable on this device.');
      return;
    }

    setGpsStatus('Acquiring live device GPS coordinates...');
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        try {
          await trackingApi.pushDriverLocation(activeTrip.bookingId, {
            lat,
            lng,
            speedKmph: 54,
            stepIndex: activeTrip.trackingStepIndex,
          });
          setGpsStatus(
            `Live GPS (${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E) shared for ${activeTrip.bookingId}.`
          );
        } catch {
          setGpsStatus(
            `Acquired GPS (${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E). Start backend API to broadcast to passengers.`
          );
        }
      },
      (err) => {
        setGpsStatus(`Location access denied or unavailable: ${err.message}`);
      }
    );
  };

  return (
    <div>
      <section className="bg-navy-950 pb-12 pt-32 text-white lg:pt-36">
        <div className="container-luxury flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Badge variant="outline" icon={ShieldCheck} className="mb-3">
              SKP Chauffeur Dispatch Portal
            </Badge>
            <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Driver Dashboard
            </h1>
            <p className="mt-2 text-sm text-navy-200">
              Welcome, <strong>{user?.fullName}</strong> • Manage assigned Tamil
              Nadu routes and share live GPS updates.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant={onDuty ? 'gold' : 'outline-light'}
              size="sm"
              onClick={toggleDuty}
            >
              Status: {onDuty ? 'On Duty' : 'Off Duty'}
            </Button>
            <Button
              variant="outline-light"
              size="sm"
              leftIcon={LogOut}
              onClick={logout}
            >
              Logout
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 py-10 lg:py-14">
        <div className="container-luxury grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-4">
            <Card hoverable={false} className="p-6">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-gold-300">
                  <User className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-navy-900">
                    {user?.fullName || 'SKP Chauffeur'}
                  </h2>
                  <p className="text-xs text-navy-500">
                    Verified Driver • ★ {user?.driverDetails?.rating || 4.9}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-2.5 rounded-xl bg-ivory-100 p-4 text-xs text-navy-700">
                <div className="flex justify-between">
                  <span className="text-navy-500">Mobile</span>
                  <strong className="text-navy-900">
                    {user?.mobile || '+91 98422 75701'}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-navy-500">Vehicle Model</span>
                  <strong className="text-navy-900">
                    {user?.driverDetails?.vehicleModel || 'Toyota Innova Crysta'}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-navy-500">Vehicle Number</span>
                  <strong className="font-mono text-navy-900">
                    {user?.driverDetails?.vehicleNumber || 'TN 38 SK 7570'}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-navy-500">License No.</span>
                  <strong className="font-mono text-navy-900">
                    {user?.driverDetails?.licenseNumber || 'TN-38-2019-004182'}
                  </strong>
                </div>
              </div>
            </Card>

            <Card
              hoverable={false}
              className="border-gold-300/50 bg-navy-900 p-6 text-white"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-300">
                <Radio className="h-4 w-4 animate-pulse" />
                <span>Share Live GPS Location</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-navy-200">
                Broadcast real-time coordinates from your device for the
                selected active trip.
              </p>

              {activeTrip ? (
                <div className="mt-4 space-y-3">
                  <div className="rounded-xl border border-navy-700 bg-navy-950/75 p-3 text-xs">
                    <span className="block text-[10px] uppercase text-navy-400">
                      Active Route
                    </span>
                    <span className="font-mono font-bold text-gold-300">
                      {activeTrip.bookingId}
                    </span>
                    <p className="mt-0.5 text-white">
                      {activeTrip.pickup} → {activeTrip.destination}
                    </p>
                  </div>
                  <Button
                    variant="gold"
                    size="md"
                    fullWidth
                    leftIcon={Navigation}
                    onClick={handleShareGps}
                  >
                    Share Live GPS Now
                  </Button>
                  {gpsStatus && (
                    <p className="text-xs font-medium text-gold-200">
                      {gpsStatus}
                    </p>
                  )}
                </div>
              ) : (
                <p className="mt-3 text-xs text-navy-300">
                  No active assigned trips selected.
                </p>
              )}
            </Card>
          </div>

          <div className="space-y-8 lg:col-span-8">
            {toast && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
                <CircleCheck className="h-4 w-4 shrink-0" />
                <span>{toast}</span>
              </div>
            )}

            <Card hoverable={false} className="p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-navy-900">
                <CarFront className="h-5 w-5 text-gold-600" />
                Assigned Trips ({assignedTrips.length})
              </h2>

              <div className="mt-5 space-y-5">
                {assignedTrips.length === 0 ? (
                  <p className="text-sm text-navy-500">
                    No upcoming or ongoing assigned trips.
                  </p>
                ) : (
                  assignedTrips.map((trip) => {
                    const isSelected = activeTrip?.bookingId === trip.bookingId;
                    return (
                      <div
                        key={trip.bookingId}
                        onClick={() => setSelectedId(trip.bookingId)}
                        className={`cursor-pointer rounded-2xl border p-5 transition-all ${
                          isSelected
                            ? 'border-gold-400 bg-gold-50/40 ring-1 ring-gold-400'
                            : 'border-navy-100 bg-ivory-100 hover:border-gold-300'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-gold-700">
                            {trip.bookingId}
                          </span>
                          <Badge
                            variant={
                              trip.status === 'ongoing' ? 'navy' : 'gold'
                            }
                          >
                            {TRACKING_STEPS[trip.trackingStepIndex]}
                          </Badge>
                        </div>

                        <h3 className="mt-2 font-display text-2xl font-bold text-navy-900">
                          {trip.itemTitle}
                        </h3>

                        <div className="mt-4 grid grid-cols-1 gap-3 rounded-xl bg-white p-4 text-xs sm:grid-cols-2">
                          <div className="space-y-1.5">
                            <p className="flex items-center gap-1.5 text-navy-700">
                              <MapPin className="h-3.5 w-3.5 text-gold-600" />
                              <strong>Pickup:</strong> {trip.pickup}
                            </p>
                            <p className="flex items-center gap-1.5 text-navy-700">
                              <MapPin className="h-3.5 w-3.5 text-navy-800" />
                              <strong>Drop:</strong> {trip.destination}
                            </p>
                            <p className="flex items-center gap-1.5 text-navy-600">
                              <Calendar className="h-3.5 w-3.5 text-gold-600" />
                              {trip.travelDate} • {trip.pickupTime}
                            </p>
                          </div>
                          <div className="space-y-1.5">
                            <p className="flex items-center gap-1.5 text-navy-700">
                              <Users className="h-3.5 w-3.5 text-gold-600" />
                              <strong>Passenger:</strong>{' '}
                              {trip.passengerDetails?.fullName ||
                                'Verified Guest'}{' '}
                              ({trip.passengers} Guests)
                            </p>
                            <p className="flex items-center gap-1.5 text-navy-700">
                              <PhoneCall className="h-3.5 w-3.5 text-gold-600" />
                              <strong>Contact:</strong>{' '}
                              {trip.passengerDetails?.mobile || '+91 98400 12345'}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          {trip.trackingStepIndex < 3 && (
                            <Button
                              variant="gold"
                              size="sm"
                              leftIcon={Play}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleStatusChange(trip.bookingId, 3);
                              }}
                            >
                              Start Trip
                            </Button>
                          )}

                          {[
                            { idx: 2, label: 'Mark On The Way' },
                            { idx: 3, label: 'Mark Trip Started' },
                            { idx: 4, label: 'Mark Reached Destination' },
                          ].map((btn) => (
                            <Button
                              key={btn.idx}
                              variant={
                                trip.trackingStepIndex === btn.idx
                                  ? 'navy'
                                  : 'outline'
                              }
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleStatusChange(trip.bookingId, btn.idx);
                              }}
                            >
                              {btn.label}
                            </Button>
                          ))}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </Card>

            <Card hoverable={false} className="p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-navy-900">
                <History className="h-5 w-5 text-gold-600" />
                Completed Trip History ({completedTrips.length})
              </h2>
              <div className="mt-4 space-y-3">
                {completedTrips.map((trip) => (
                  <div
                    key={trip.bookingId}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-navy-100 bg-ivory-100 px-4 py-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-navy-900">
                        {trip.pickup} → {trip.destination}
                      </p>
                      <p className="text-navy-500">
                        {trip.bookingId} • {trip.travelDate} •{' '}
                        {trip.totalDistanceKm} km
                      </p>
                    </div>
                    <Badge variant="ivory">
                      {trip.rating
                        ? `Rated ★ ${trip.rating.stars}/5`
                        : 'Completed'}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};
