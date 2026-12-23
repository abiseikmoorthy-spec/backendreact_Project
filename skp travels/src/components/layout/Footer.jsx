import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CircleCheck,
  Earth,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Youtube,
} from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { Button } from '../common/Button';

const FOOTER_NAV = [
  { label: 'Home', path: '/' },
  { label: 'Destinations', path: '/destinations' },
  { label: 'Tour Packages', path: '/packages' },
  { label: 'Car Booking', path: '/car-booking' },
  { label: 'Bus Booking', path: '/bus-booking' },
  { label: 'Offers & Rewards', path: '/offers' },
  { label: 'My Trips', path: '/my-trips' },
  { label: 'Live Tracking', path: '/live-tracking' },
  { label: 'Sign In / Profile', path: '/profile' },
];

const FOOTER_REGIONS = [
  { label: 'Ooty & Nilgiri Tea Estates', path: '/destinations' },
  { label: 'Kodaikanal & Yercaud Hills', path: '/destinations' },
  { label: 'Madurai & Rameswaram Temple Trail', path: '/packages' },
  { label: 'Kanyakumari Sunrise Escape', path: '/destinations' },
  { label: 'Thanjavur & Chola Heritage', path: '/packages' },
];

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="gold-hairline" />

      <div className="border-b border-navy-800/80 bg-navy-900/55">
        <div className="container-luxury flex flex-col items-start justify-between gap-6 py-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
              The SKP Private Dispatch
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-semibold text-white sm:text-3xl">
              Seasonal Palace Openings &amp; Private Charter Invitations
            </h3>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
          >
            {subscribed ? (
              <div className="flex w-full items-center gap-2.5 rounded-full border border-gold-400/40 bg-navy-800/80 px-5 py-3 text-sm text-gold-200">
                <CircleCheck className="h-4 w-4 shrink-0 text-gold-400" />
                <span>Welcome to the SKP Travels Private Circle.</span>
              </div>
            ) : (
              <>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for SKP Travels dispatch"
                  className="w-full rounded-full border border-navy-700 bg-navy-950/90 px-5 py-3 text-sm text-white placeholder-navy-400 transition-colors focus:border-gold-400 focus:outline-none"
                />
                <Button
                  type="submit"
                  variant="gold"
                  size="md"
                  rightIcon={ArrowRight}
                  className="shrink-0"
                >
                  Subscribe
                </Button>
              </>
            )}
          </form>
        </div>
      </div>

      <div className="container-luxury py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="group inline-block">
              <BrandLogo variant="light" size="lg" showTagline />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-navy-200">
              Crafting heirloom Indian and global journeys with unhurried
              elegance, vetted heritage hospitality, and 24×7 dedicated travel
              stewardship since 2008.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-navy-700 bg-navy-900 px-3 py-1.5 text-xs text-navy-100">
                <Award className="h-3.5 w-3.5 text-gold-400" />
                IATA Accredited
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-navy-700 bg-navy-900 px-3 py-1.5 text-xs text-navy-100">
                <ShieldCheck className="h-3.5 w-3.5 text-gold-400" />
                IATO Member
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-navy-700 bg-navy-900 px-3 py-1.5 text-xs text-navy-100">
                <Earth className="h-3.5 w-3.5 text-gold-400" />
                40+ Countries
              </span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
              Navigation
            </h4>
            <ul className="mt-5 space-y-3">
              {FOOTER_NAV.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="text-sm text-navy-200 transition-colors duration-200 hover:text-gold-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
              Signature Regions
            </h4>
            <ul className="mt-5 space-y-3">
              {FOOTER_REGIONS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="text-sm text-navy-200 transition-colors duration-200 hover:text-gold-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
              Flagship Lounge
            </h4>
            <div className="mt-5 space-y-4 text-sm text-navy-200">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <p className="leading-relaxed">
                  SKP House, 42 Anna Salai, Nungambakkam, Chennai — 600006,
                  Tamil Nadu, India
                </p>
              </div>
              <a
                href="tel:+9118001027570"
                className="flex items-center gap-3 text-white transition-colors hover:text-gold-300"
              >
                <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                <span>+91 1800 102 7570</span>
              </a>
              <a
                href="mailto:concierge@skptravels.in"
                className="flex items-center gap-3 transition-colors hover:text-gold-300"
              >
                <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                <span>concierge@skptravels.in</span>
              </a>
              <div className="flex items-center gap-3 pt-2">
                {[
                  { icon: Instagram, label: 'Instagram' },
                  { icon: Linkedin, label: 'LinkedIn' },
                  { icon: Youtube, label: 'YouTube' },
                ].map(({ icon: Icon, label }) => (
                  <Link
                    key={label}
                    to="/contact"
                    aria-label={`Connect with SKP Travels via ${label}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-navy-700 bg-navy-900 text-navy-200 transition-all duration-300 hover:border-gold-400 hover:bg-gold-400 hover:text-navy-950"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-navy-800/80 bg-navy-950">
        <div className="container-luxury flex flex-col items-center justify-between gap-4 py-6 text-xs text-navy-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} SKP Travels Pvt. Ltd. All rights
            reserved.{' '}
            <span className="text-gold-400/90">
              Your Journey, Our Responsibility.
            </span>
          </p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="transition-colors hover:text-gold-300">
              Privacy Policy
            </Link>
            <Link to="/about" className="transition-colors hover:text-gold-300">
              Booking Terms
            </Link>
            <Link to="/contact" className="transition-colors hover:text-gold-300">
              GST &amp; Compliance
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
