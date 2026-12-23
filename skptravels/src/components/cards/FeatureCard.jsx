import { Card } from '../common/Card';

export const FeatureCard = ({
  icon: Icon,
  number,
  title,
  description,
  dark = false,
}) => (
  <Card
    variant={dark ? 'navy' : 'light'}
    className={`p-7 ${dark ? 'bg-navy-900/90' : 'bg-white'}`}
  >
    <div className="flex items-start justify-between">
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-colors duration-300 ${
          dark
            ? 'border-gold-400/30 bg-navy-800 text-gold-300 group-hover:bg-gold-400 group-hover:text-navy-950'
            : 'border-gold-200 bg-gold-50 text-gold-600 group-hover:bg-navy-900 group-hover:text-gold-300'
        }`}
      >
        {Icon && <Icon className="h-5 w-5" />}
      </div>
      {number && (
        <span
          className={`font-display text-3xl font-semibold ${
            dark ? 'text-navy-700' : 'text-navy-100'
          }`}
        >
          {number}
        </span>
      )}
    </div>

    <h3
      className={`mt-6 font-display text-2xl font-semibold ${
        dark ? 'text-white' : 'text-navy-900'
      }`}
    >
      {title}
    </h3>
    <p
      className={`mt-2.5 text-sm leading-relaxed ${
        dark ? 'text-navy-200' : 'text-navy-600'
      }`}
    >
      {description}
    </p>
  </Card>
);
