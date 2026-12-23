import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CalendarDays, MapPin, Search } from 'lucide-react';
import { destinationsData } from '../data/tamilNaduData';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

const CATEGORIES = [
  'All',
  'Hill Stations',
  'Temple & Heritage',
  'Coastal & Sea',
];

export const DestinationsPage = () => {
  const [searchParams] = useSearchParams();
  const initialPlace = searchParams.get('place') || '';
  const [query, setQuery] = useState(initialPlace);
  const [category, setCategory] = useState('All');

  const filtered = useMemo(
    () =>
      destinationsData.filter((dest) => {
        const matchesCat = category === 'All' || dest.category === category;
        const q = query.trim().toLowerCase();
        const matchesQuery =
          !q ||
          dest.name.toLowerCase().includes(q) ||
          dest.region.toLowerCase().includes(q) ||
          dest.subtitle.toLowerCase().includes(q);
        return matchesCat && matchesQuery;
      }),
    [category, query]
  );

  return (
    <div>
      <section className="bg-navy-950 pb-16 pt-36 text-white lg:pt-44">
        <div className="container-luxury">
          <Badge variant="outline" className="mb-4">
            Destinations Directory
          </Badge>
          <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Explore Tamil Nadu With SKP Travels
          </h1>
          <p className="mt-4 max-w-2xl text-base text-navy-200">
            Browse misty hill stations, ancient Chola &amp; Pandya temple towns,
            and serene coastal escapes across Tamil Nadu.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    category === cat
                      ? 'bg-gold-400 text-navy-950'
                      : 'border border-navy-700 bg-navy-900 text-navy-100 hover:border-gold-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full max-w-xs">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter city (e.g. Ooty, Madurai)..."
                aria-label="Filter destinations"
                className="w-full rounded-full border border-navy-700 bg-navy-900 py-2.5 pl-10 pr-4 text-sm text-white placeholder-navy-400 focus:border-gold-400 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 py-16 lg:py-24">
        <div className="container-luxury">
          {filtered.length === 0 ? (
            <Card hoverable={false} className="p-10 text-center">
              <p className="font-display text-2xl font-semibold text-navy-900">
                No matching destination found
              </p>
              <p className="mt-2 text-sm text-navy-600">
                Reset your filters to explore all eight featured Tamil Nadu
                destinations.
              </p>
              <div className="mt-5">
                <Button
                  variant="navy"
                  size="sm"
                  onClick={() => {
                    setCategory('All');
                    setQuery('');
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {filtered.map((dest) => (
                <Card key={dest.id} className="flex h-full flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden bg-navy-950">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                    <div className="absolute left-3.5 top-3.5">
                      <Badge variant="ivory">{dest.category}</Badge>
                    </div>
                    <div className="absolute bottom-3.5 left-4 right-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-300">
                        {dest.subtitle}
                      </p>
                      <h2 className="font-display text-2xl font-bold text-white">
                        {dest.name}
                      </h2>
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

                    <p className="mt-3 text-sm leading-relaxed text-navy-600">
                      {dest.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {dest.highlights.map((hl) => (
                        <span
                          key={hl}
                          className="rounded-full bg-ivory-200 px-2.5 py-0.5 text-[11px] font-medium text-navy-700"
                        >
                          {hl}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-navy-100 pt-4">
                      <div>
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-navy-400">
                          Starts At
                        </span>
                        <span className="font-display text-xl font-bold text-navy-900">
                          {dest.startingPrice}
                        </span>
                      </div>
                      <Button to="/contact" variant="navy" size="sm">
                        Book Trip
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
