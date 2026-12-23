import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, MapPin, Star } from 'lucide-react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';

export const PackageCard = ({
  image,
  title,
  location,
  duration,
  price,
  rating = '4.9',
  tag,
  description,
  to = '/destinations',
}) => (
  <Card className="flex h-full flex-col">
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-950">
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/15 to-transparent" />

      <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
        {tag && <Badge variant="ivory">{tag}</Badge>}
        <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-navy-950/80 px-2.5 py-1 text-xs font-semibold text-gold-300 backdrop-blur-md">
          <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
          {rating}
        </span>
      </div>

      <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs font-medium text-white/95">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-gold-300" />
          {location}
        </span>
        {duration && (
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 backdrop-blur-sm">
            <Clock className="h-3 w-3 text-gold-300" />
            {duration}
          </span>
        )}
      </div>
    </div>

    <div className="flex flex-1 flex-col p-6">
      <h3 className="font-display text-2xl font-semibold tracking-tight text-navy-900 transition-colors duration-300 group-hover:text-navy-700">
        {title}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-navy-600">
        {description}
      </p>

      <div className="my-5 h-px w-full bg-gradient-to-r from-navy-100 via-gold-300/60 to-transparent" />

      <div className="mt-auto flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-400">
            Curated From
          </p>
          <p className="font-display text-2xl font-bold text-navy-900">
            {price}
            <span className="font-sans text-xs font-normal text-navy-500">
              {' '}
              / guest
            </span>
          </p>
        </div>

        <Link
          to={to}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-200 bg-ivory-100 text-navy-900 transition-all duration-300 group-hover:border-gold-400 group-hover:bg-navy-900 group-hover:text-gold-300"
          aria-label={`Explore ${title}`}
        >
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </div>
  </Card>
);
