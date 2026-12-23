import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
} from 'lucide-react';
import { destinationsData } from '../../data/tamilNaduData';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { SectionHeading } from '../common/SectionHeading';

export const PopularDestinationsSection = () => (
  <section id="popular-destinations" className="bg-ivory-100 py-20 lg:py-28">
    <div className="container-luxury">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Popular Destinations"
          title="Iconic Corners of Tamil Nadu"
          subtitle="From misty Nilgiri tea estates and Chola UNESCO monuments to sacred temple islands and tri-sea sunsets—explore our eight signature Tamil Nadu destinations."
        />
        <Button
          to="/destinations"
          variant="outline"
          size="md"
          rightIcon={ArrowRight}
        >
          Explore All Destinations
        </Button>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {destinationsData.map((dest) => (
          <Card key={dest.id} className="flex h-full flex-col">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-950">
              <img
                src={dest.image}
                alt={`${dest.name} — ${dest.subtitle}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />

              <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between">
                <Badge variant="ivory">{dest.category}</Badge>
              </div>

              <div className="absolute bottom-3.5 left-4 right-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-300">
                  {dest.subtitle}
                </p>
                <h3 className="font-display text-2xl font-bold text-white">
                  {dest.name}
                </h3>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between text-xs text-navy-500">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-gold-600" />
                  {dest.region}
                </span>
                <span className="inline-flex items-center gap-1">
                  <CalendarDays className="h-3.5 w-3.5 text-gold-600" />
                  {dest.bestTime}
                </span>
              </div>

              <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-navy-600">
                {dest.description}
              </p>

              <div className="my-4 h-px w-full bg-gradient-to-r from-navy-100 via-gold-300/60 to-transparent" />

              <div className="mt-auto flex items-center justify-between">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-navy-400">
                    Trips From
                  </span>
                  <span className="font-display text-xl font-bold text-navy-900">
                    {dest.startingPrice}
                  </span>
                </div>

                <Link
                  to={`/destinations?place=${encodeURIComponent(dest.name)}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-navy-200 bg-ivory-100 text-navy-900 transition-all duration-300 group-hover:border-gold-400 group-hover:bg-navy-900 group-hover:text-gold-300"
                  aria-label={`View trips for ${dest.name}`}
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  </section>
);
