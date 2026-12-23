import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronRight,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  Menu,
  PhoneCall,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { BrandLogo } from '../common/BrandLogo';
import { Button } from '../common/Button';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Destinations', path: '/destinations' },
  { label: 'Packages', path: '/packages' },
  { label: 'Cars', path: '/car-booking' },
  { label: 'Buses', path: '/bus-booking' },
  { label: 'Offers', path: '/offers' },
  { label: 'My Trips', path: '/my-trips' },
  { label: 'Live Track', path: '/live-tracking' },
  { label: 'Contact', path: '/contact' },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const { isAuthenticated, user, logout } = useAuth();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isTransparent = isHome && !scrolled;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`hidden border-b transition-all duration-300 lg:block ${
          scrolled
            ? 'h-0 overflow-hidden border-transparent opacity-0'
            : isTransparent
              ? 'border-white/10 bg-navy-950/75 text-navy-100 backdrop-blur-md'
              : 'border-navy-800 bg-navy-950 text-navy-100'
        }`}
      >
        <div className="container-luxury flex h-9 items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 text-gold-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Ministry of Tourism Recognized Concierge
            </span>
            <span className="inline-flex items-center gap-1.5 text-navy-200">
              <MapPin className="h-3.5 w-3.5 text-gold-400" />
              Chennai • Madurai • Coimbatore • Trichy
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="tel:+9118001027570"
              className="inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-gold-300"
            >
              <PhoneCall className="h-3.5 w-3.5 text-gold-400" />
              +91 1800 102 7570 (24×7 Concierge)
            </a>
            <a
              href="mailto:concierge@skptravels.in"
              className="inline-flex items-center gap-1.5 text-navy-200 transition-colors hover:text-gold-300"
            >
              <Mail className="h-3.5 w-3.5 text-gold-400" />
              concierge@skptravels.in
            </a>
          </div>
        </div>
      </div>

      <nav
        className={`transition-all duration-500 ${
          scrolled
            ? 'border-b border-navy-100/80 bg-white/95 py-3 shadow-luxury backdrop-blur-xl'
            : isTransparent
              ? 'border-b border-white/10 bg-navy-950/45 py-4 backdrop-blur-md'
              : 'border-b border-navy-100 bg-white/95 py-4 backdrop-blur-md'
        }`}
        aria-label="Primary Navigation"
      >
        <div className="container-luxury flex items-center justify-between gap-4">
          <Link to="/" className="group flex items-center focus:outline-none">
            <BrandLogo
              variant={isTransparent ? 'light' : 'dark'}
              size="md"
              showTagline
            />
          </Link>

          <div className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `relative whitespace-nowrap px-2.5 xl:px-3 py-2 text-[13px] xl:text-sm font-medium tracking-wide transition-colors duration-300 ${
                    isActive
                      ? isTransparent
                        ? 'text-gold-300'
                        : 'text-navy-950 font-semibold'
                      : isTransparent
                        ? 'text-white/85 hover:text-gold-200'
                        : 'text-navy-600 hover:text-navy-950'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      className={`absolute bottom-0.5 left-2.5 right-2.5 h-0.5 rounded-full bg-gold-400 transition-transform duration-300 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-2.5 lg:flex">
            {isAuthenticated ? (
              <>
                <Button
                  to="/profile"
                  variant={isTransparent ? 'outline-light' : 'outline'}
                  size="sm"
                  leftIcon={User}
                >
                  {user?.fullName?.split(' ')[0] || 'Profile'}
                </Button>
                <Button
                  variant={isTransparent ? 'gold' : 'navy'}
                  size="sm"
                  leftIcon={LogOut}
                  onClick={logout}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className={`px-3 py-2 text-xs font-semibold tracking-wide transition-colors ${
                    isTransparent
                      ? 'text-white/90 hover:text-gold-300'
                      : 'text-navy-700 hover:text-navy-950'
                  }`}
                >
                  Sign In
                </Link>
                <Button
                  to="/register"
                  variant={isTransparent ? 'gold' : 'navy'}
                  size="sm"
                  leftIcon={LogIn}
                >
                  Register
                </Button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
              isTransparent
                ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                : 'border-navy-200 bg-ivory-100 text-navy-900 hover:bg-navy-50'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 transition-all duration-300 lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto visible opacity-100'
            : 'pointer-events-none invisible opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-navy-950 text-white shadow-2xl transition-transform duration-500 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-navy-800 px-6 py-5">
            <BrandLogo variant="light" size="sm" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-navy-700 text-navy-200 transition-colors hover:border-gold-400 hover:text-gold-300"
              aria-label="Close menu"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-6">
            <div className="space-y-1.5">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-navy-800/90 text-gold-300 border border-gold-400/30'
                        : 'text-navy-100 hover:bg-navy-900 hover:text-white'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ChevronRight className="h-4 w-4 text-gold-400" />
                </NavLink>
              ))}
            </div>

            <div className="mt-8 space-y-5 border-t border-navy-800 pt-6">
              <div className="space-y-2.5 text-xs text-navy-200">
                <p className="font-semibold uppercase tracking-[0.2em] text-gold-300">
                  24×7 Travel Concierge
                </p>
                <a
                  href="tel:+9118001027570"
                  className="flex items-center gap-2 text-sm font-medium text-white hover:text-gold-300"
                >
                  <PhoneCall className="h-4 w-4 text-gold-400" />
                  +91 1800 102 7570
                </a>
                <a
                  href="mailto:concierge@skptravels.in"
                  className="flex items-center gap-2 text-sm text-navy-200 hover:text-gold-300"
                >
                  <Mail className="h-4 w-4 text-gold-400" />
                  concierge@skptravels.in
                </a>
              </div>

              {isAuthenticated ? (
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    to="/profile"
                    variant="outline-light"
                    fullWidth
                    leftIcon={User}
                  >
                    Profile
                  </Button>
                  <Button
                    variant="gold"
                    fullWidth
                    leftIcon={LogOut}
                    onClick={logout}
                  >
                    Logout
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    to="/login"
                    variant="outline-light"
                    fullWidth
                    leftIcon={LogIn}
                  >
                    Sign In
                  </Button>
                  <Button to="/register" variant="gold" fullWidth>
                    Register
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
