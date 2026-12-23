import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  CarFront,
  CircleCheck,
  Clock,
  MapPin,
  Navigation,
  OctagonAlert,
  Pause,
  PhoneCall,
  Play,
  Radio,
  Route,
  ShieldAlert,
  StepForward,
  User,
  X,
} from 'lucide-react';
import { useTrips } from '../context/TripsContext';
import { TRACKING_STEPS } from '../data/tripsData';
import { trackingApi } from '../services/api';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { InteractiveRouteMap } from '../components/tracking/InteractiveRouteMap';

export const LiveTrackingPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const { trips, updateTripTrackingStep } = useTrips();

  const trackableTrips = useMemo(
    () => trips.filter((t) => t.status !== 'cancelled'),
    [trips]
  );

  const selectedTrip = useMemo(() => {
    if (bookingId) {
      return (
        trips.find((t) => t.bookingId === bookingId) ||
        trackableTrips[0] ||
        trips[0]
      );
    }
    return (
      trackableTrips.find((t) => t.status === 'ongoing') ||
      trackableTrips[0] ||
      trips[0]
    );
  }, [bookingId, trips, trackableTrips]);

  const [progressPercent, setProgressPercent] = useState(42);
  const [demoRunning, setDemoRunning] = useState(true);
  const [liveGpsPos, setLiveGpsPos] = useState(null);
  const [sosOpen, setSosOpen] = useState(false);
  const [sosDispatched, setSosDispatched] = useState(false);
  const [callNotice, setCallNotice] = useState(false);

  useEffect(() => {
    if (!selectedTrip) return;
    setProgressPercent(
      [5, 15, 28, 52, 100][selectedTrip.trackingStepIndex] ?? 40
    );
  }, [selectedTrip?.bookingId, selectedTrip?.trackingStepIndex]);

  useEffect(() => {
    if (!selectedTrip) return;
    let cancelled = false;
    const poll = async () => {
      try {
        const res = await trackingApi.fetchLiveLocation(selectedTrip.bookingId);
        if (!cancelled && res?.location?.lat && res?.location?.lng) {
          setLiveGpsPos(res.location);
        }
      } catch {
        if (!cancelled) {
          setLiveGpsPos(null);
        }
      }
    };
    poll();
    const timer = setInterval(poll, 15000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [selectedTrip?.bookingId]);

  useEffect(() => {
    if (
      !demoRunning ||
      liveGpsPos ||
      !selectedTrip ||
      selectedTrip.trackingStepIndex === 4
    ) {
      return;
    }
    const timer = setInterval(() => {
      setProgressPercent((prev) => (prev >= 98 ? 15 : prev + 1.5));
    }, 1800);
    return () => clearInterval(timer);
  }, [demoRunning, liveGpsPos, selectedTrip]);

  if (!selectedTrip) {
    return (
      <section className="min-h-[80vh] bg-navy-950 pb-20 pt-36 text-white">
        <div className="container-luxury">
          <Card
            variant="navy"
            hoverable={false}
            className="mx-auto max-w-xl border-gold-400/30 bg-navy-900 p-10 text-center"
          >
            <h1 className="font-display text-3xl font-semibold">
              No Trips to Track
            </h1>
            <p className="mt-2 text-sm text-navy-200">
              Book a Car, Tourist Bus, or Tour Package to view live route
              tracking.
            </p>
            <div className="mt-6">
              <Button to="/car-booking" variant="gold">
                Book a Car
              </Button>
            </div>
          </Card>
        </div>
      </section>
    );
  }

  const waypoints = selectedTrip.routeWaypoints || [];
  const startWp = waypoints[0] || {
    label: selectedTrip.pickup,
    lat: 11.03,
    lng: 77.04,
  };
  const endWp = waypoints[waypoints.length - 1] || {
    label: selectedTrip.destination,
    lat: 11.41,
    lng: 76.69,
  };

  const ratio = Math.min(Math.max(progressPercent / 100, 0), 1);
  const simulatedPos = {
    lat: startWp.lat + (endWp.lat - startWp.lat) * ratio,
    lng: startWp.lng + (endWp.lng - startWp.lng) * ratio,
  };
  const currentPos = liveGpsPos || simulatedPos;

  const totalKm = selectedTrip.totalDistanceKm || 120;
  const remainingKm =
    selectedTrip.trackingStepIndex === 4
      ? 0
      : Math.max(Math.round(totalKm * (1 - ratio)), 2);
  const etaMinutes =
    remainingKm === 0 ? 0 : Math.round((remainingKm / 48) * 60);
  const etaHours = Math.floor(etaMinutes / 60);
  const etaMins = etaMinutes % 60;
  const etaText =
    remainingKm === 0
      ? 'Arrived'
      : etaHours > 0
        ? `${etaHours} hr ${etaMins} min`
        : `${etaMins} mins`;

  const currentZone =
    ratio < 0.25
      ? `Near ${startWp.label}`
      : ratio < 0.75
        ? waypoints[1]?.label || `En route to ${selectedTrip.destination}`
        : `Approaching ${endWp.label}`;

  return (
    <div>
      <section className="bg-navy-950 pb-12 pt-32 text-white lg:pt-36">
        <div className="container-luxury flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Badge variant="outline" icon={Radio} className="mb-3">
              SKP Live Trip Telemetry
            </Badge>
            <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Live Vehicle Tracking
            </h1>
            <p className="mt-2 text-sm text-navy-200">
              Tracking Booking ID:{' '}
              <strong className="font-mono text-gold-300">
                {selectedTrip.bookingId}
              </strong>{' '}
              • {selectedTrip.pickup} → {selectedTrip.destination}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Select trip to track"
              value={selectedTrip.bookingId}
              onChange={(e) => navigate(`/live-tracking/${e.target.value}`)}
              className="rounded-xl border border-navy-700 bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white focus:border-gold-400 focus:outline-none"
            >
              {trackableTrips.map((t) => (
                <option key={t.bookingId} value={t.bookingId}>
                  {t.bookingId} — {t.pickup} → {t.destination}
                </option>
              ))}
            </select>

            <Button
              variant="gold"
              size="sm"
              leftIcon={OctagonAlert}
              onClick={() => {
                setSosDispatched(false);
                setSosOpen(true);
              }}
              className="border-red-500 bg-red-600 text-white shadow-none hover:bg-red-500"
            >
              Emergency SOS
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 py-10 lg:py-14">
        <div className="container-luxury space-y-8">
          <Card hoverable={false} className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy-100 pb-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                  Live Trip Status
                </span>
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  {TRACKING_STEPS[selectedTrip.trackingStepIndex]}
                </h2>
              </div>

              {!liveGpsPos && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setDemoRunning((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-navy-200 bg-ivory-100 px-3 py-1.5 text-xs font-semibold text-navy-800 hover:border-gold-400"
                  >
                    {demoRunning ? (
                      <>
                        <Pause className="h-3.5 w-3.5" /> Pause Demo GPS
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" /> Play Demo GPS
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateTripTrackingStep(
                        selectedTrip.bookingId,
                        (selectedTrip.trackingStepIndex + 1) % 5
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-gold-300 hover:bg-navy-800"
                  >
                    <StepForward className="h-3.5 w-3.5" />
                    Simulate Next Status
                  </button>
                </div>
              )}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-5">
              {TRACKING_STEPS.map((step, idx) => {
                const done = idx <= selectedTrip.trackingStepIndex;
                const current = idx === selectedTrip.trackingStepIndex;
                return (
                  <div
                    key={step}
                    className={`rounded-xl border p-3.5 transition-all ${
                      current
                        ? 'border-gold-500 bg-gold-50 ring-1 ring-gold-400'
                        : done
                          ? 'border-navy-200 bg-navy-900 text-white'
                          : 'border-navy-100 bg-ivory-100 text-navy-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider ${
                          current
                            ? 'text-gold-700'
                            : done
                              ? 'text-gold-300'
                              : 'text-navy-400'
                        }`}
                      >
                        Step {idx + 1}
                      </span>
                      {done && (
                        <CircleCheck
                          className={`h-4 w-4 ${
                            current ? 'text-gold-600' : 'text-gold-300'
                          }`}
                        />
                      )}
                    </div>
                    <p
                      className={`mt-1.5 text-xs font-bold ${
                        current
                          ? 'text-navy-950'
                          : done
                            ? 'text-white'
                            : 'text-navy-500'
                      }`}
                    >
                      {step}
                    </p>
                  </div>
                );
              })}
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-8">
              <InteractiveRouteMap
                waypoints={waypoints}
                currentPosition={currentPos}
                progressPercent={progressPercent}
                isLiveBackendGps={!!liveGpsPos}
                vehicleNumber={
                  selectedTrip.driver?.vehicleNumber || 'TN 09 SK 7570'
                }
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Card hoverable={false} className="p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy-400">
                    <Navigation className="h-4 w-4 text-gold-600" />
                    Current Location
                  </div>
                  <p className="mt-2 text-sm font-bold text-navy-900">
                    {currentZone}
                  </p>
                  <p className="mt-1 text-[11px] text-navy-500">
                    {liveGpsPos ? 'Verified Driver GPS' : 'Simulated Demo GPS'}
                  </p>
                </Card>

                <Card hoverable={false} className="p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy-400">
                    <Clock className="h-4 w-4 text-gold-600" />
                    Estimated Arrival
                  </div>
                  <p className="mt-2 font-display text-2xl font-bold text-navy-900">
                    {etaText}
                  </p>
                  <p className="mt-1 text-[11px] text-navy-500">
                    Based on current highway pace
                  </p>
                </Card>

                <Card hoverable={false} className="p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy-400">
                    <Route className="h-4 w-4 text-gold-600" />
                    Remaining Distance
                  </div>
                  <p className="mt-2 font-display text-2xl font-bold text-navy-900">
                    {remainingKm} km
                  </p>
                  <p className="mt-1 text-[11px] text-navy-500">
                    Out of {totalKm} km total route
                  </p>
                </Card>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-4">
              <Card hoverable={false} className="border-navy-200 p-6">
                <Badge variant="gold" className="mb-3">
                  Assigned Chauffeur &amp; Vehicle
                </Badge>

                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-gold-300">
                    <User className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-navy-900">
                      {selectedTrip.driver?.name}
                    </h3>
                    <p className="text-xs font-medium text-navy-500">
                      SKP Verified Chauffeur • ★ {selectedTrip.driver?.rating}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-3 rounded-xl bg-ivory-100 p-4 text-xs">
                  <div className="flex justify-between">
                    <span className="text-navy-500">Vehicle Model</span>
                    <span className="font-semibold text-navy-900">
                      {selectedTrip.itemTitle}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-navy-500">Vehicle Number</span>
                    <span className="rounded bg-navy-900 px-2 py-0.5 font-mono font-bold text-gold-300">
                      {selectedTrip.driver?.vehicleNumber}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-navy-500">Driver Contact</span>
                    <span className="font-semibold text-navy-900">
                      {selectedTrip.driver?.phone}
                    </span>
                  </div>
                </div>

                {callNotice && (
                  <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
                    Dialing driver {selectedTrip.driver?.name} (
                    {selectedTrip.driver?.phone})...
                  </div>
                )}

                <div className="mt-5 space-y-3">
                  <Button
                    href={`tel:${(selectedTrip.driver?.phone || '').replace(/\s+/g, '')}`}
                    variant="gold"
                    size="md"
                    fullWidth
                    leftIcon={PhoneCall}
                    onClick={() => setCallNotice(true)}
                  >
                    Call Driver
                  </Button>
                  <Button
                    variant="outline"
                    size="md"
                    fullWidth
                    leftIcon={ShieldAlert}
                    onClick={() => {
                      setSosDispatched(false);
                      setSosOpen(true);
                    }}
                    className="border-red-300 text-red-700 hover:border-red-500 hover:bg-red-50 hover:text-red-800"
                  >
                    Emergency SOS
                  </Button>
                </div>
              </Card>

              <Card hoverable={false} className="p-6">
                <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-navy-900">
                  <CarFront className="h-5 w-5 text-gold-600" />
                  Travel Route
                </h3>

                <div className="mt-4 space-y-3 text-xs">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-navy-700" />
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-navy-400">
                        Pickup Point
                      </span>
                      <span className="font-semibold text-navy-900">
                        {selectedTrip.pickup}
                      </span>
                    </div>
                  </div>

                  <div className="ml-2 space-y-1.5 border-l-2 border-dashed border-gold-400 py-1 pl-4">
                    {waypoints.slice(1, -1).map((wp) => (
                      <p key={wp.label} className="text-[11px] text-navy-500">
                        • Via {wp.label}
                      </p>
                    ))}
                  </div>

                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-navy-400">
                        Destination
                      </span>
                      <span className="font-semibold text-navy-900">
                        {selectedTrip.destination}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {sosOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sos-title"
        >
          <div
            className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm"
            onClick={() => setSosOpen(false)}
          />
          <Card
            hoverable={false}
            className="relative z-10 w-full max-w-md border-red-300 bg-white p-6 shadow-2xl sm:p-7"
          >
            <button
              type="button"
              onClick={() => setSosOpen(false)}
              aria-label="Close SOS dialog"
              className="absolute right-4 top-4 rounded-full p-1.5 text-navy-500 hover:bg-navy-50"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-700">
              <OctagonAlert className="h-6 w-6" />
            </div>

            <h2
              id="sos-title"
              className="mt-4 font-display text-2xl font-bold text-navy-900"
            >
              24×7 Emergency SOS Assistance
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-navy-600">
              Your vehicle <strong>{selectedTrip.driver?.vehicleNumber}</strong>{' '}
              and coordinates ({currentPos.lat.toFixed(4)},{' '}
              {currentPos.lng.toFixed(4)}) are ready to share with our Chennai
              Command Desk.
            </p>

            {sosDispatched ? (
              <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-medium text-emerald-900">
                SOS alert logged for Booking{' '}
                <strong>{selectedTrip.bookingId}</strong>. Our Safety Officer
                will call you immediately. For immediate threat, dial 112.
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                <Button
                  variant="navy"
                  fullWidth
                  onClick={() => setSosDispatched(true)}
                  className="border-red-600 bg-red-600 hover:bg-red-700"
                >
                  Trigger SKP Safety Control Alert
                </Button>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    href="tel:+9118001027570"
                    variant="outline"
                    size="sm"
                  >
                    Call SKP 24×7
                  </Button>
                  <Button href="tel:112" variant="outline" size="sm">
                    Dial Police (112)
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
};
