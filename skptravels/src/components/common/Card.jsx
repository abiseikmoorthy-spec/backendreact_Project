export const Card = ({
  children,
  variant = 'light',
  hoverable = true,
  className = '',
  ...props
}) => {
  const tone =
    variant === 'navy'
      ? 'bg-navy-900 text-white border-navy-700/80'
      : 'bg-white text-navy-900 border-navy-100/80';

  const hoverClasses = hoverable
    ? 'hover:-translate-y-1.5 hover:shadow-luxury-hover hover:border-gold-300/80'
    : '';

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border shadow-luxury transition-all duration-500 ease-out ${tone} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
