const BADGE_VARIANTS = {
  gold: 'bg-gold-100/90 text-gold-800 border-gold-300/70',
  navy: 'bg-navy-900 text-gold-300 border-navy-700',
  ivory: 'bg-white/90 text-navy-900 border-navy-100 backdrop-blur-md',
  outline: 'bg-transparent text-gold-300 border-gold-400/50',
};

export const Badge = ({
  children,
  variant = 'gold',
  icon: Icon = null,
  className = '',
}) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ${
      BADGE_VARIANTS[variant] || BADGE_VARIANTS.gold
    } ${className}`}
  >
    {Icon && <Icon className="h-3.5 w-3.5 shrink-0" />}
    {children}
  </span>
);
