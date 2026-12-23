import { useEffect, useRef, useState } from 'react';
import { LocateFixed, MapPin, Navigation, Radio } from 'lucide-react';

export const InteractiveRouteMap = ({
  waypoints = [],
  currentPosition,
  progressPercent = 45,
  isLiveBackendGps = false,
  vehicleNumber,
}) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);
  const [mapsReady, setMapsReady] = useState(false);

  const origin = waypoints[0] || {
    label: 'Pickup',
    lat: 11.03,
    lng: 77.04,
  };
  const destination = waypoints[waypoints.length - 1] || {
    label: 'Destination',
    lat: 11.41,
    lng: 76.69,
  };

  useEffect(() => {
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    if (!apiKey || !mapContainerRef.current) return;

    const initMap = () => {
      if (!window.google?.maps || !mapContainerRef.current) return;
      const map = new window.google.maps.Map(mapContainerRef.current, {
        center: { lat: origin.lat, lng: origin.lng },
        zoom: 9,
      });
      mapInstanceRef.current = map;
      markerRef.current = new window.google.maps.Marker({
        position: currentPosition || { lat: origin.lat, lng: origin.lng },
        map,
        title: vehicleNumber || 'SKP Vehicle',
      });
      setMapsReady(true);
    };

    if (window.google?.maps) {
      initMap();
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}`;
    script.async = true;
    script.onload = initMap;
    document.head.appendChild(script);
  }, [waypoints, origin, destination, vehicleNumber]);

  useEffect(() => {
    if (mapsReady && markerRef.current && currentPosition) {
      markerRef.current.setPosition(currentPosition);
    }
  }, [mapsReady, currentPosition]);

  const ratio = Math.min(Math.max(progressPercent / 100, 0), 1);
  const markerX = 70 + 660 * ratio;
  const markerY = 250 - 180 * ratio - Math.sin(ratio * Math.PI) * 55;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-navy-200 bg-navy-950 shadow-luxury">
      <div className="absolute left-4 right-4 top-4 z-10 flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider backdrop-blur-md ${
            isLiveBackendGps
              ? 'border-emerald-400/50 bg-emerald-950/85 text-emerald-200'
              : 'border-gold-400/50 bg-navy-950/85 text-gold-200'
          }`}
        >
          <Radio className="h-3.5 w-3.5 animate-pulse" />
          {isLiveBackendGps
            ? 'Live Driver GPS Stream'
            : 'Simulated Demo Location (Test Mode)'}
        </span>

        {currentPosition && (
          <span className="rounded-full border border-white/15 bg-navy-950/80 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md">
            {currentPosition.lat.toFixed(4)}° N,{' '}
            {currentPosition.lng.toFixed(4)}° E
          </span>
        )}
      </div>

      <div className="relative h-[360px] w-full bg-gradient-to-br from-[#07162b] via-[#0d2546] to-[#081a33] sm:h-[420px]">
        {import.meta.env.VITE_GOOGLE_MAPS_API_KEY && (
          <div
            ref={mapContainerRef}
            className={`absolute inset-0 h-full w-full ${mapsReady ? 'block' : 'hidden'}`}
          />
        )}

        {!mapsReady && (
          <svg
            viewBox="0 0 800 320"
            className="h-full w-full"
            role="img"
            aria-label="Simulated Tamil Nadu travel route map"
          >
            <defs>
              <pattern
                id="skpGrid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="rgba(188, 204, 220, 0.08)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="800" height="320" fill="url(#skpGrid)" />
            <path
              d="M 70 250 C 220 140, 520 190, 730 70"
              fill="none"
              stroke="rgba(159, 179, 200, 0.25)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M 70 250 C 220 140, 520 190, 730 70"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="4"
              strokeDasharray="8 6"
              strokeLinecap="round"
            />

            <g transform="translate(70, 250)">
              <circle
                r="10"
                fill="#1B365D"
                stroke="#F5E29C"
                strokeWidth="3"
              />
              <text
                x="16"
                y="4"
                fill="#FFFFFF"
                fontSize="12"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {origin.label}
              </text>
            </g>

            <g transform="translate(730, 70)">
              <circle
                r="10"
                fill="#D4AF37"
                stroke="#FFFFFF"
                strokeWidth="3"
              />
              <text
                x="-14"
                y="-16"
                textAnchor="end"
                fill="#F5E29C"
                fontSize="12"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {destination.label}
              </text>
            </g>

            <g transform={`translate(${markerX}, ${markerY})`}>
              <circle r="20" fill="rgba(212, 175, 55, 0.22)">
                <animate
                  attributeName="r"
                  values="14;24;14"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle
                r="10"
                fill="#D4AF37"
                stroke="#061224"
                strokeWidth="3"
              />
              <rect
                x="-46"
                y="-34"
                width="92"
                height="20"
                rx="10"
                fill="#061224"
                stroke="#D4AF37"
                strokeWidth="1"
              />
              <text
                x="0"
                y="-20"
                textAnchor="middle"
                fill="#F5E29C"
                fontSize="10"
                fontWeight="700"
                fontFamily="monospace"
              >
                {vehicleNumber}
              </text>
            </g>
          </svg>
        )}

        <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-navy-950/85 px-4 py-2.5 text-[11px] text-navy-200 backdrop-blur-md">
          <span className="inline-flex items-center gap-1.5">
            <LocateFixed className="h-3.5 w-3.5 text-gold-400" />
            Simulated demo route telemetry shown. Add{' '}
            <code className="text-gold-300">VITE_GOOGLE_MAPS_API_KEY</code> for
            live Google Maps rendering.
          </span>
          <span className="inline-flex items-center gap-3 font-semibold text-gold-300">
            <span className="inline-flex items-center gap-1">
              <Navigation className="h-3 w-3" /> Pickup
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" /> Destination
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};
