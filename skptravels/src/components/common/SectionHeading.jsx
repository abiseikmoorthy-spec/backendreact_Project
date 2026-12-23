import { Badge } from './Badge';

export const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false,
  className = '',
}) => {
  const isCentered = align === 'center';

  return (
    <div
      className={`max-w-2xl ${isCentered ? 'mx-auto text-center' : 'text-left'} ${className}`}
    >
      {eyebrow && (
        <Badge variant={dark ? 'outline' : 'gold'} className="mb-4">
          {eyebrow}
        </Badge>
      )}
      <h2
        className={`font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl ${
          dark ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-sm leading-relaxed sm:text-base ${
            dark ? 'text-navy-200' : 'text-navy-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
