import { useMemo, useState } from 'react';
import { ArrowRight, CircleCheck, X } from 'lucide-react';
import { featuredPackagesData } from '../../data/tamilNaduData';
import { PackageCard } from '../cards/PackageCard';
import { Button } from '../common/Button';
import { SectionHeading } from '../common/SectionHeading';

const CATEGORIES = [
  'All',
  'Hill Stations',
  'Temple & Heritage',
  'Coastal & Sea',
];

export const FeaturedPackagesSection = ({ searchCriteria, onClearSearch }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const packages = useMemo(() => {
    let list = featuredPackagesData;
    if (selectedCategory !== 'All') {
      list = list.filter((pkg) => pkg.category === selectedCategory);
    }

    if (
      searchCriteria?.toLocation &&
      searchCriteria.toLocation !== 'All Tamil Nadu'
    ) {
      const target = searchCriteria.toLocation.toLowerCase();
      const matched = list.filter(
        (pkg) =>
          pkg.title.toLowerCase().includes(target) ||
          pkg.location.toLowerCase().includes(target) ||
          pkg.destinationKey.toLowerCase() === target
      );
      if (matched.length > 0) {
        const rest = list.filter((pkg) => !matched.includes(pkg));
        return [...matched, ...rest];
      }
    }

    return list;
  }, [selectedCategory, searchCriteria]);

  return (
    <section
      id="featured-packages"
      className="scroll-mt-24 bg-ivory-200/70 py-20 lg:py-28"
    >
      <div className="container-luxury">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Featured Travel Packages"
            title="Handcrafted Tamil Nadu Circuits"
            subtitle="All-inclusive itineraries featuring verified stays, private AC transport, and transparent INR pricing designed for effortless family and group travel."
          />

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-300 ${
                    active
                      ? 'bg-navy-900 text-gold-300 shadow-luxury'
                      : 'border border-navy-200 bg-white text-navy-700 hover:border-gold-400 hover:text-navy-950'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {searchCriteria && (
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-gold-400/50 bg-navy-900 px-6 py-4 text-white shadow-luxury sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
              <div>
                <p className="text-sm font-semibold text-gold-200">
                  Showing tailored journeys from {searchCriteria.fromLocation}{' '}
                  to {searchCriteria.toLocation}
                </p>
                <p className="mt-0.5 text-xs text-navy-200">
                  {searchCriteria.journeyDate} to {searchCriteria.returnDate} •{' '}
                  {searchCriteria.travellers}{' '}
                  {searchCriteria.travellers === '1'
                    ? 'Traveller'
                    : 'Travellers'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                to="/contact"
                variant="gold"
                size="sm"
                rightIcon={ArrowRight}
              >
                Get Custom Quote
              </Button>
              {onClearSearch && (
                <button
                  type="button"
                  onClick={onClearSearch}
                  aria-label="Clear search filter"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-navy-700 text-navy-200 transition-colors hover:border-gold-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} {...pkg} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button
            to="/packages"
            variant="navy"
            size="lg"
            rightIcon={ArrowRight}
          >
            View All Tamil Nadu Packages
          </Button>
        </div>
      </div>
    </section>
  );
};
