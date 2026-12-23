import { useNavigate } from 'react-router-dom';
import {
  Bus,
  CarFront,
  Compass,
  LogOut,
  Mail,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import { ROLES, useAuth } from '../context/AuthContext';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

const ROLE_LABELS = {
  [ROLES.USER]: 'Traveller Account',
  [ROLES.ADMIN]: 'Administrator',
  [ROLES.DRIVER]: 'Verified Chauffeur',
};

export const ProfilePage = () => {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div>
      <section className="bg-navy-950 pb-16 pt-32 text-white lg:pt-40">
        <div className="container-luxury flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Badge variant="outline" icon={ShieldCheck} className="mb-4">
              {ROLE_LABELS[role] || 'Member Profile'}
            </Badge>
            <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              {user?.fullName || 'SKP Travels Member'}
            </h1>
            <p className="mt-2 text-sm text-navy-200">
              Manage your personal profile, role access, and Tamil Nadu trip
              reservations.
            </p>
          </div>

          <Button
            variant="gold"
            size="md"
            leftIcon={LogOut}
            onClick={handleSignOut}
          >
            Sign Out
          </Button>
        </div>
      </section>

      <section className="bg-ivory-100 py-14 lg:py-20">
        <div className="container-luxury grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Card hoverable={false} className="p-7 lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold text-navy-900">
              Account Details
            </h2>
            <div className="mt-6 space-y-4 text-sm">
              <div className="flex items-center gap-3 rounded-xl bg-ivory-100 p-3.5">
                <User className="h-4 w-4 text-gold-600" />
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-navy-400">
                    Full Name
                  </span>
                  <span className="font-semibold text-navy-900">
                    {user?.fullName}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-ivory-100 p-3.5">
                <Mail className="h-4 w-4 text-gold-600" />
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-navy-400">
                    Email Address
                  </span>
                  <span className="font-semibold text-navy-900">
                    {user?.email}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-ivory-100 p-3.5">
                <Phone className="h-4 w-4 text-gold-600" />
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-navy-400">
                    Mobile Number
                  </span>
                  <span className="font-semibold text-navy-900">
                    {user?.mobile}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-gold-200 bg-gold-50/70 p-3.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-navy-700">
                  Assigned Role
                </span>
                <Badge variant="navy">{role?.toUpperCase()}</Badge>
              </div>
            </div>
          </Card>

          <Card hoverable={false} className="p-7 lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-navy-900">
              Quick Navigation &amp; Role Portals
            </h2>
            <p className="mt-1.5 text-sm text-navy-600">
              Your authenticated session grants access to your booking tools and
              role-restricted portals.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Button
                to="/my-trips"
                variant="gold"
                size="md"
                leftIcon={Compass}
              >
                My Trips
              </Button>
              <Button
                to="/live-tracking"
                variant="navy"
                size="md"
                leftIcon={CarFront}
              >
                Live Tracking
              </Button>
              <Button
                to="/offers"
                variant="outline"
                size="md"
                leftIcon={Bus}
              >
                Offers &amp; Rewards
              </Button>
              <Button
                to="/car-booking"
                variant="outline"
                size="md"
                leftIcon={CarFront}
              >
                Car Booking
              </Button>
              <Button
                to="/bus-booking"
                variant="outline"
                size="md"
                leftIcon={Bus}
              >
                Bus Booking
              </Button>
              <Button
                to="/packages"
                variant="outline"
                size="md"
                leftIcon={Compass}
              >
                Tour Packages
              </Button>
            </div>

            {role === ROLES.ADMIN && (
              <div className="mt-6 rounded-2xl border border-gold-300 bg-navy-900 p-5 text-white">
                <h3 className="font-display text-xl font-semibold text-gold-300">
                  Admin Console Ready
                </h3>
                <p className="mt-1 text-xs text-navy-200">
                  Manage fleet availability, driver assignments, and customer
                  tour bookings.
                </p>
                <div className="mt-4">
                  <Button to="/admin" variant="gold" size="sm">
                    Open Admin Console
                  </Button>
                </div>
              </div>
            )}

            {role === ROLES.DRIVER && (
              <div className="mt-6 rounded-2xl border border-gold-300 bg-navy-900 p-5 text-white">
                <h3 className="font-display text-xl font-semibold text-gold-300">
                  Driver Dispatch Portal Ready
                </h3>
                <p className="mt-1 text-xs text-navy-200">
                  View assigned Tamil Nadu routes, pickup schedules, and
                  passenger manifests.
                </p>
                <div className="mt-4">
                  <Button to="/driver" variant="gold" size="sm">
                    Open Driver Portal
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      </section>
    </div>
  );
};
