import { useId } from 'react';

export const BrandLogo = ({
  variant = 'dark',
  size = 'md',
  showTagline = false,
  iconOnly = false,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const goldGradId = `skpGoldGrad-${uid}`;
  const navyGradId = `skpNavyGrad-${uid}`;
  const isLight = variant === 'light';

  const sizeMap = {
    sm: {
      icon: 'h-9 w-9',
      title: 'text-lg',
      sub: 'text-[9px]',
      tagline: 'text-[10px]',
      gap: 'gap-2.5',
    },
    md: {
      icon: 'h-11 w-11',
      title: 'text-2xl',
      sub: 'text-[10px]',
      tagline: 'text-[11px]',
      gap: 'gap-3',
    },
    lg: {
      icon: 'h-14 w-14',
      title: 'text-3xl',
      sub: 'text-xs',
      tagline: 'text-xs',
      gap: 'gap-3.5',
    },
  };

  const s = sizeMap[size] || sizeMap.md;

  return (
    <div className={`inline-flex items-center select-none ${s.gap} ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${s.icon} shrink-0 transition-transform duration-500 ease-out group-hover:scale-105`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={goldGradId}
            x1="8"
            y1="8"
            x2="56"
            y2="56"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F5E29C" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#A67F1A" />
          </linearGradient>
          <linearGradient
            id={navyGradId}
            x1="12"
            y1="6"
            x2="52"
            y2="58"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#1B365D" />
            <stop offset="100%" stopColor="#061224" />
          </linearGradient>
        </defs>
        <circle
          cx="32"
          cy="32"
          r="29"
          fill={isLight ? '#0B1F3A' : `url(#${navyGradId})`}
          stroke={`url(#${goldGradId})`}
          strokeWidth="2.2"
        />
        <circle
          cx="32"
          cy="32"
          r="23.5"
          stroke={`url(#${goldGradId})`}
          strokeWidth="0.9"
          strokeDasharray="2 2.5"
          opacity="0.85"
        />
        <path
          d="M17 41C17 29.5 23.5 21 32 15.5C40.5 21 47 29.5 47 41"
          stroke={`url(#${goldGradId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.9"
        />
        <path
          d="M32 12L35.4 28.6L52 32L35.4 35.4L32 52L28.6 35.4L12 32L28.6 28.6L32 12Z"
          fill={`url(#${goldGradId})`}
        />
        <circle
          cx="32"
          cy="32"
          r="4"
          fill={isLight ? '#0B1F3A' : '#061224'}
          stroke="#FFF8DC"
          strokeWidth="1.2"
        />
        <path
          d="M16 44.5C22.5 48.2 41.5 48.2 48 44.5"
          stroke="#F5E29C"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>

      {!iconOnly && (
        <div className="flex flex-col leading-none">
          <div className="flex items-baseline gap-1.5">
            <span
              className={`font-display font-bold tracking-wide ${s.title} ${
                isLight ? 'text-white' : 'text-navy-900'
              }`}
            >
              SKP
            </span>
            <span
              className={`font-sans font-semibold uppercase tracking-[0.26em] ${s.sub} ${
                isLight ? 'text-gold-300' : 'text-gold-600'
              }`}
            >
              Travels
            </span>
          </div>
          {showTagline && (
            <span
              className={`mt-1 font-sans font-medium tracking-wide ${s.tagline} ${
                isLight ? 'text-navy-200/90' : 'text-navy-600'
              }`}
            >
              Your Journey, Our Responsibility.
            </span>
          )}
        </div>
      )}
    </div>
  );
};
