import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { initialSeedTrips } from '../data/tripsData';

const TripsContext = createContext(null);

const TRIPS_STORAGE_KEY = 'skp_trips_v1';

const loadInitialTrips = () => {
  try {
    const raw = localStorage.getItem(TRIPS_STORAGE_KEY);
    if (!raw) return initialSeedTrips;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : initialSeedTrips;
  } catch {
    return initialSeedTrips;
  }
};

export const TripsProvider = ({ children }) => {
  const [trips, setTrips] = useState(loadInitialTrips);

  useEffect(() => {
    try {
      localStorage.setItem(TRIPS_STORAGE_KEY, JSON.stringify(trips));
    } catch {
      // Ignore storage quota errors
    }
  }, [trips]);

  const registerConfirmedBookingAsTrip = useCallback((booking) => {
    if (!booking?.bookingId) return;

    setTrips((prev) => {
      if (prev.some((t) => t.bookingId === booking.bookingId)) {
        return prev;
      }

      const newTrip = {
        id: booking.bookingId,
        bookingId: booking.bookingId,
        status: 'upcoming',
        trackingStepIndex: 1,
        serviceType: booking.serviceType,
        itemTitle: booking.itemTitle,
        image: booking.image || initialSeedTrips[0].image,
        pickup: booking.pickup,
        destination: booking.destination,
        travelDate: booking.travelDate,
        pickupTime: booking.pickupTime || '08:00 AM',
        passengers: booking.passengers || 2,
        totalAmount: booking.pricing?.finalAmount || 0,
        paymentStatus: booking.paymentStatus || 'PENDING_GATEWAY',
        driver: {
          name: 'Karthikeyan R.',
          phone: '+91 98405 75709',
          vehicleNumber: 'TN 09 SK 7579',
          rating: 4.9,
        },
        routeWaypoints: [
          {
            label: `${booking.pickup} (Pickup)`,
            lat: 13.0827,
            lng: 80.2707,
          },
          {
            label: 'Highway Midway Checkpost',
            lat: 11.6643,
            lng: 78.146,
          },
          {
            label: `${booking.destination} (Destination)`,
            lat: 11.4102,
            lng: 76.695,
          },
        ],
        totalDistanceKm: 320,
        rating: null,
      };

      return [newTrip, ...prev];
    });
  }, []);

  const cancelTrip = useCallback(
    (bookingId, reason = 'Cancelled by traveller') => {
      setTrips((prev) =>
        prev.map((trip) =>
          trip.bookingId === bookingId
            ? {
                ...trip,
                status: 'cancelled',
                cancellationReason: reason,
                paymentStatus: 'CANCELLED_REFUND_INITIATED',
              }
            : trip
        )
      );
    },
    []
  );

  const rescheduleTrip = useCallback((bookingId, travelDate, pickupTime) => {
    setTrips((prev) =>
      prev.map((trip) =>
        trip.bookingId === bookingId
          ? {
              ...trip,
              travelDate,
              pickupTime,
              rescheduledAt: new Date().toISOString(),
            }
          : trip
      )
    );
  }, []);

  const rateCompletedTrip = useCallback((bookingId, stars, comment) => {
    setTrips((prev) =>
      prev.map((trip) =>
        trip.bookingId === bookingId
          ? {
              ...trip,
              rating: {
                stars,
                comment: comment.trim(),
              },
            }
          : trip
      )
    );
  }, []);

  const updateTripTrackingStep = useCallback((bookingId, stepIndex) => {
    setTrips((prev) =>
      prev.map((trip) => {
        if (trip.bookingId !== bookingId) return trip;
        const clamped = Math.max(0, Math.min(stepIndex, 4));
        const nextStatus =
          clamped === 4
            ? 'completed'
            : clamped >= 3
              ? 'ongoing'
              : trip.status;
        return {
          ...trip,
          trackingStepIndex: clamped,
          status: nextStatus,
        };
      })
    );
  }, []);

  const value = {
    trips,
    registerConfirmedBookingAsTrip,
    cancelTrip,
    rescheduleTrip,
    rateCompletedTrip,
    updateTripTrackingStep,
  };

  return (
    <TripsContext.Provider value={value}>{children}</TripsContext.Provider>
  );
};

export const useTrips = () => {
  const ctx = useContext(TripsContext);
  if (!ctx) {
    throw new Error('useTrips must be used within a TripsProvider');
  }
  return ctx;
};
