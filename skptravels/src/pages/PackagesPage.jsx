import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUpDown, Filter, Sparkles } from 'lucide-react';
import { packageCategories, tourPackagesData } from '../data/packagesData';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';
import { CustomizeTripSection } from '../components/packages/CustomizeTripSection';
import { PackageBookingModal } from '../components/packages/PackageBookingModal';
import { PackageDetailsModal } from '../components/packages/PackageDetailsModal';
import { TourPackageCard } from '../components/packages/TourPackageCard';

export const PackagesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('recommended');
  const [detailsPkg, setDetailsPkg] = useState(null);
  const [bookingPkg, setBookingPkg] = useState(null);

  const packages = useMemo(() => {
    let list =
      selectedCategory === 'All'
        ? tourPackagesData
        : tourPackagesData.filter((p) => p.category === selectedCategory);

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'days-asc') {
      list = [...list].sort((a, b) => a.days - b.days);
    }

    return list;
  }, [selectedCategory, sortBy]);

  const scrollToCustomizer = () => {
    const el = document.getElementById('customize-trip');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      <section className="bg-navy-950 pb-16 pt-32 text-white lg:pt-40">
        <div className="container-luxury flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <Badge variant="outline" icon={Sparkles} className="mb-4">
              Curated Tamil Nadu Holiday Circuits
            </Badge>
            <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Tamil Nadu Tour Packages
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-200">
              Handcrafted hill-station escapes, sacred Chola &amp; Pandya temple
              circuits, and grand statewide journeys—complete with vetted
              hotels, regional cuisine, and private AC vehicles.
            </p>
          </div>

          <Button
            variant="gold"
            size="lg"
            rightIcon={ArrowDown}
            onClick={scrollToCustomizer}
            className="shrink-0 self-start lg:self-end"
          >
            Customize Your Trip
          </Button>
        </div>
      </section>

      <section className="bg-ivory-100 py-14 lg:py-20">
        <div className="container-luxury">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-navy-100 bg-white p-4 shadow-sm lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy-500">
                <Filter className="h-3.5 w-3.5 text-gold-600" />
                Theme:
              </span>
              {packageCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-navy-900 text-gold-300 shadow-sm'
                      : 'border border-navy-200 bg-ivory-100 text-navy-700 hover:border-gold-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <ArrowUpDown className="h-4 w-4 text-gold-600" />
              <select
                aria-label="Sort tour packages"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-xl border border-navy-200 bg-ivory-100 px-3 py-2 text-xs font-semibold text-navy-800 focus:border-gold-500 focus:outline-none"
              >
                <option value="recommended">Sort: Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="days-asc">Duration: Short to Long</option>
              </select>
            </div>
          </div>

          <div className="mt-10">
            <SectionHeading
              eyebrow={`${packages.length} Signature Packages`}
              title="Ready-to-Book Tamil Nadu Itineraries"
              subtitle="Inspect full day-wise schedules, hotel standards, meal plans, and sightseeing inclusions—or reserve directly online."
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => (
              <TourPackageCard
                key={pkg.id}
                pkg={pkg}
                onViewDetails={setDetailsPkg}
                onBookPackage={setBookingPkg}
              />
            ))}
          </div>
        </div>
      </section>

      <CustomizeTripSection />

      <PackageDetailsModal
        pkg={detailsPkg}
        onClose={() => setDetailsPkg(null)}
        onBookPackage={(pkg) => setBookingPkg(pkg)}
      />
      <PackageBookingModal
        pkg={bookingPkg}
        onClose={() => setBookingPkg(null)}
      />
    </div>
  );
};
