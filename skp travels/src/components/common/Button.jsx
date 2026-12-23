import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  gold: 'bg-gold-400 text-navy-950 hover:bg-gold-300 shadow-gold-glow hover:-translate-y-0.5 active:translate-y-0 border border-gold-300/60',
  navy: 'bg-navy-900 text-white hover:bg-navy-800 shadow-luxury hover:-translate-y-0.5 active:translate-y-0 border border-navy-800',
  outline:
    'bg-transparent text-navy-900 border border-navy-900/25 hover:border-gold-500 hover:bg-gold-50 hover:text-navy-950',
  'outline-light':
    'bg-white/5 text-white border border-white/30 backdrop-blur-sm hover:border-gold-300 hover:bg-white/15 hover:text-gold-200',
  ghost: 'bg-transparent text-navy-800 hover:bg-navy-50 hover:text-navy-950',
  white:
    'bg-white text-navy-950 hover:bg-ivory-200 shadow-luxury hover:-translate-y-0.5 border border-white',
};

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-xs tracking-wider',
  md: 'px-6 py-3 text-sm tracking-wide',
  lg: 'px-8 py-3.5 text-sm sm:text-base tracking-wide',
};

export const Button = ({
  children,
  variant = 'gold',
  size = 'md',
  to = null,
  href = null,
  leftIcon: LeftIcon = null,
  rightIcon: RightIcon = null,
  fullWidth = false,
  className = '',
  ...props
}) => {
  const classes = `group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.gold
  } ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${fullWidth ? 'w-full' : ''} ${className}`;

  const content = (
    <>
      {LeftIcon && (
        <LeftIcon className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-x-0.5" />
      )}
      <span>{children}</span>
      {RightIcon && (
        <RightIcon className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
};
