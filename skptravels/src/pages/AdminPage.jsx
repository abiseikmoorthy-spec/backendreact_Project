import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Bus,
  CarFront,
  ChartColumn,
  Compass,
  Download,
  IndianRupee,
  LogOut,
  MapPin,
  Plus,
  ShieldCheck,
  Tag,
  Ticket,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useRewards } from '../context/RewardsContext';
import { useTrips } from '../context/TripsContext';
import { busFleetData, carFleetData } from '../data/fleetData';
import { offersCatalog } from '../data/offersData';
import { tourPackagesData } from '../data/packagesData';
import { destinationsData } from '../data/tamilNaduData';
import { adminApi } from '../services/api';
import { ACTIVE_COUPONS, formatINR } from '../utils/formatters';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

const ADMIN_TABS = [
  { id: 'overview', label: 'Booking Reports', icon: ChartColumn },
  { id: 'assign', label: 'Assign Drivers', icon: UserCheck },
  { id: 'cars', label: 'Manage Cars', icon: CarFront },
  { id: 'buses', label: 'Manage Buses', icon: Bus },
  { id: 'packages', label: 'Manage Packages', icon: Compass },
  { id: 'destinations', label: 'Manage Destinations', icon: MapPin },
  { id: 'users', label: 'Manage Users', icon: Users },
  { id: 'drivers', label: 'Manage Drivers', icon: ShieldCheck },
  { id: 'offers', label: 'Manage Offers', icon: Tag },
  { id: 'coupons', label: 'Manage Coupons', icon: Ticket },
  { id: 'rewards', label: 'Manage Rewards', icon: Award },
];

const INITIAL_USERS = [
  {
    id: 'u1',
    fullName: 'Karthik Subramanian',
    email: 'karthik@example.com',
    mobile: '9840011122',
    isActive: true,
  },
  {
    id: 'u2',
    fullName: 'Ananya Deshmukh',
    email: 'ananya@example.com',
    mobile: '9840033344',
    isActive: true,
  },
  {
    id: 'u3',
    fullName: 'Senthil Nathan R.',
    email: 'senthil@example.com',
    mobile: '9840055566',
    isActive: true,
  },
];

const INITIAL_DRIVERS = [
  {
    id: 'd1',
    fullName: 'Senthil Kumar M.',
    mobile: '+91 98422 75701',
    vehicleNumber: 'TN 38 SK 7570',
    vehicleModel: 'Toyota Innova Crysta',
    onDuty: true,
  },
  {
    id: 'd2',
    fullName: 'Muruganandam R.',
    mobile: '+91 94431 75702',
    vehicleNumber: 'TN 01 SK 4590',
    vehicleModel: 'Volvo 9600 Multi-Axle',
    onDuty: true,
  },
  {
    id: 'd3',
    fullName: 'Prakash Raj V.',
    mobile: '+91 98400 75703',
    vehicleNumber: 'TN 09 SK 1122',
    vehicleModel: 'Maruti Dzire Sedan',
    onDuty: true,
  },
  {
    id: 'd4',
    fullName: 'Arumugam S.',
    mobile: '+91 98421 75704',
    vehicleNumber: 'TN 58 SK 9088',
    vehicleModel: 'Force Urbania 17-Seater',
    onDuty: false,
  },
];

export const AdminPage = () => {
  const { user, logout } = useAuth();
  const { trips } = useTrips();
  const { history } = useRewards();

  const [activeTab, setActiveTab] = useState('overview');
  const [apiConnected, setApiConnected] = useState(false);
  const [toast, setToast] = useState('');

  const [cars, setCars] = useState(carFleetData);
  const [buses, setBuses] = useState(busFleetData);
  const [packages, setPackages] = useState(tourPackagesData);
  const [destinations, setDestinations] = useState(destinationsData);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [drivers, setDrivers] = useState(INITIAL_DRIVERS);
  const [offers, setOffers] = useState(offersCatalog);
  const [coupons, setCoupons] = useState(
    ACTIVE_COUPONS.map((c) => ({ ...c, isActive: true }))
  );

  const [driverAssignments, setDriverAssignments] = useState(() =>
    trips.reduce((acc, t) => {
      acc[t.bookingId] = t.driver?.name || 'Senthil Kumar M.';
      return acc;
    }, {})
  );

  const [newCar, setNewCar] = useState({
    name: '',
    category: 'SUV',
    pricePerKm: 22,
    seats: 7,
  });
  const [newBus, setNewBus] = useState({
    name: '',
    category: '35 Seater',
    capacity: 35,
    pricePerKm: 48,
    seatPrice: 980,
  });
  const [newPkg, setNewPkg] = useState({
    title: '',
    duration: '3 Days / 2 Nights',
    price: 16500,
  });
  const [newDest, setNewDest] = useState({
    name: '',
    subtitle: '',
    region: 'Tamil Nadu',
    startingPrice: '₹11,000',
  });
  const [newDriver, setNewDriver] = useState({
    fullName: '',
    mobile: '',
    vehicleNumber: '',
    vehicleModel: '',
  });
  const [newOffer, setNewOffer] = useState({
    title: '',
    discountLabel: '15% OFF',
    couponCode: '',
    expiryDate: '2027-12-31',
  });
  const [newCoupon, setNewCoupon] = useState({
    code: '',
    discountPercent: 10,
    minAmount: 2500,
    expiresAt: '2027-12-31',
  });

  useEffect(() => {
    let mounted = true;
    adminApi
      .getOverview()
      .then((res) => {
        if (mounted && res?.kpis) {
          setApiConnected(true);
        }
      })
      .catch(() => {
        if (mounted) {
          setApiConnected(false);
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  const kpis = useMemo(() => {
    const totalRevenue = trips
      .filter((t) => t.status !== 'cancelled')
      .reduce((sum, t) => sum + (t.totalAmount || 0), 0);
    return {
      totalBookings: trips.length,
      totalUsers: users.length,
      totalDrivers: drivers.length,
      totalRevenue,
    };
  }, [trips, users.length, drivers.length]);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const handleExportCsv = () => {
    const header =
      'BookingID,Service,Item,Route,Date,Passengers,AmountINR,Status\n';
    const rows = trips
      .map(
        (t) =>
          `"${t.bookingId}","${t.serviceType}","${t.itemTitle}","${t.pickup} -> ${t.destination}","${t.travelDate}",${t.passengers},${t.totalAmount},"${t.status}"`
      )
      .join('\n');
    const blob = new Blob([header + rows], {
      type: 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'SKP-Travels-Booking-Report.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    notify('Exported SKP-Travels-Booking-Report.csv');
  };

  return (
    <div>
      <section className="bg-navy-950 pb-12 pt-32 text-white lg:pt-36">
        <div className="container-luxury flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Badge variant="outline" icon={ShieldCheck} className="mb-3">
              SKP Travels Admin Command Center
            </Badge>
            <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Operations &amp; Fleet Administration
            </h1>
            <p className="mt-2 text-xs text-navy-200 sm:text-sm">
              Signed in as <strong>{user?.fullName}</strong> •{' '}
              {apiConnected
                ? 'Connected to Express & MongoDB API'
                : 'Interactive State Mode (Connect Express/MongoDB for live DB persistence)'}
            </p>
          </div>
          <div className="flex gap-3">
            <Button to="/profile" variant="outline-light" size="sm">
              Profile
            </Button>
            <Button
              variant="gold"
              size="sm"
              leftIcon={LogOut}
              onClick={logout}
            >
              Logout
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 py-10 lg:py-14">
        <div className="container-luxury space-y-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: 'Total Bookings',
                value: kpis.totalBookings,
                icon: Ticket,
              },
              { label: 'Total Users', value: kpis.totalUsers, icon: Users },
              {
                label: 'Total Drivers',
                value: kpis.totalDrivers,
                icon: CarFront,
              },
              {
                label: 'Total Revenue',
                value: formatINR(kpis.totalRevenue),
                icon: IndianRupee,
                highlight: true,
              },
            ].map(({ label, value, icon: Icon, highlight }) => (
              <Card
                key={label}
                variant={highlight ? 'navy' : 'light'}
                hoverable={false}
                className={`p-6 ${
                  highlight ? 'border-gold-400 bg-navy-900 text-white' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-semibold uppercase tracking-[0.16em] ${
                      highlight ? 'text-gold-300' : 'text-navy-500'
                    }`}
                  >
                    {label}
                  </span>
                  <Icon
                    className={`h-5 w-5 ${
                      highlight ? 'text-gold-400' : 'text-gold-600'
                    }`}
                  />
                </div>
                <p
                  className={`mt-3 font-display text-3xl font-bold sm:text-4xl ${
                    highlight ? 'text-white' : 'text-navy-950'
                  }`}
                >
                  {value}
                </p>
              </Card>
            ))}
          </div>

          {toast && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
              {toast}
            </div>
          )}

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <Card hoverable={false} className="p-3 lg:col-span-3">
              <div className="flex flex-wrap gap-1.5 lg:flex-col">
                {ADMIN_TABS.map(({ id, label, icon: Icon }) => {
                  const active = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveTab(id)}
                      className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                        active
                          ? 'bg-navy-900 text-gold-300 shadow-sm'
                          : 'text-navy-700 hover:bg-ivory-100 hover:text-navy-950'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </Card>

            <div className="lg:col-span-9">
              {activeTab === 'overview' && (
                <Card hoverable={false} className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-navy-100 pb-4">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-navy-900">
                        Booking Reports &amp; Revenue Breakdown
                      </h2>
                      <p className="text-xs text-navy-500">
                        Live summary across Cars, Tourist Buses, and Tour
                        Packages.
                      </p>
                    </div>
                    <Button
                      variant="gold"
                      size="sm"
                      leftIcon={Download}
                      onClick={handleExportCsv}
                    >
                      Export CSV Report
                    </Button>
                  </div>

                  <div className="mt-6 overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="border-b border-navy-200 bg-ivory-100 text-[11px] uppercase tracking-wider text-navy-500">
                        <tr>
                          <th className="px-4 py-3">Booking ID</th>
                          <th className="px-4 py-3">Service</th>
                          <th className="px-4 py-3">Route</th>
                          <th className="px-4 py-3">Date</th>
                          <th className="px-4 py-3">Status</th>
                          <th className="px-4 py-3 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-navy-100">
                        {trips.map((t) => (
                          <tr
                            key={t.bookingId}
                            className="hover:bg-ivory-100/70"
                          >
                            <td className="px-4 py-3 font-mono text-xs font-bold text-navy-900">
                              {t.bookingId}
                            </td>
                            <td className="px-4 py-3 text-navy-700">
                              {t.serviceType}
                            </td>
                            <td className="px-4 py-3 text-navy-700">
                              {t.pickup} → {t.destination}
                            </td>
                            <td className="px-4 py-3 text-navy-600">
                              {t.travelDate}
                            </td>
                            <td className="px-4 py-3">
                              <Badge
                                variant={
                                  t.status === 'cancelled' ? 'outline' : 'gold'
                                }
                              >
                                {t.status}
                              </Badge>
                            </td>
                            <td className="px-4 py-3 text-right font-bold text-navy-950">
                              {formatINR(t.totalAmount)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              )}

              {activeTab === 'assign' && (
                <Card hoverable={false} className="p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-bold text-navy-900">
                    Assign Drivers to Bookings
                  </h2>
                  <p className="mt-1 text-xs text-navy-500">
                    Dispatch available chauffeurs to upcoming and ongoing trips.
                  </p>
                  <div className="mt-6 space-y-4">
                    {trips
                      .filter((t) => t.status !== 'cancelled')
                      .map((t) => (
                        <div
                          key={t.bookingId}
                          className="flex flex-col justify-between gap-4 rounded-2xl border border-navy-100 bg-ivory-100 p-4 sm:flex-row sm:items-center"
                        >
                          <div>
                            <p className="font-mono text-xs font-bold text-gold-700">
                              {t.bookingId}
                            </p>
                            <p className="font-semibold text-navy-900">
                              {t.itemTitle}
                            </p>
                            <p className="text-xs text-navy-600">
                              {t.pickup} → {t.destination} • {t.travelDate}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <select
                              aria-label={`Assign driver for ${t.bookingId}`}
                              value={driverAssignments[t.bookingId] || ''}
                              onChange={(e) => {
                                const val = e.target.value;
                                setDriverAssignments((prev) => ({
                                  ...prev,
                                  [t.bookingId]: val,
                                }));
                                notify(`Assigned ${val} to ${t.bookingId}`);
                              }}
                              className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs font-semibold text-navy-900"
                            >
                              {drivers.map((d) => (
                                <option key={d.id} value={d.fullName}>
                                  {d.fullName} ({d.vehicleNumber})
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      ))}
                  </div>
                </Card>
              )}

              {activeTab === 'cars' && (
                <Card hoverable={false} className="p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-bold text-navy-900">
                    Manage Cars
                  </h2>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newCar.name.trim()) return;
                      setCars((prev) => [
                        {
                          id: `car-${Date.now()}`,
                          name: newCar.name,
                          category: newCar.category,
                          pricePerKm: Number(newCar.pricePerKm),
                          seats: Number(newCar.seats),
                          ac: 'Climate Control AC',
                          luggage: '3 Bags',
                        },
                        ...prev,
                      ]);
                      setNewCar({
                        name: '',
                        category: 'SUV',
                        pricePerKm: 22,
                        seats: 7,
                      });
                      notify('Added new car to fleet.');
                    }}
                    className="mt-4 grid grid-cols-1 gap-3 rounded-2xl border border-navy-100 bg-ivory-100 p-4 sm:grid-cols-5"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Car Name"
                      value={newCar.name}
                      onChange={(e) =>
                        setNewCar((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs sm:col-span-2"
                    />
                    <select
                      value={newCar.category}
                      onChange={(e) =>
                        setNewCar((prev) => ({
                          ...prev,
                          category: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs"
                    >
                      <option>Hatchback</option>
                      <option>Sedan</option>
                      <option>SUV</option>
                      <option>Luxury Car</option>
                      <option>Tempo Traveller</option>
                    </select>
                    <input
                      type="number"
                      min={10}
                      placeholder="₹/km"
                      value={newCar.pricePerKm}
                      onChange={(e) =>
                        setNewCar((prev) => ({
                          ...prev,
                          pricePerKm: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs"
                    />
                    <Button
                      type="submit"
                      variant="gold"
                      size="sm"
                      leftIcon={Plus}
                    >
                      Add Car
                    </Button>
                  </form>

                  <div className="mt-6 space-y-3">
                    {cars.map((car) => (
                      <div
                        key={car.id}
                        className="flex items-center justify-between rounded-xl border border-navy-100 bg-white px-4 py-3 text-xs"
                      >
                        <div>
                          <p className="font-bold text-navy-900">{car.name}</p>
                          <p className="text-navy-500">
                            {car.category} • {car.seats} Seats • ₹
                            {car.pricePerKm}/km
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setCars((prev) =>
                              prev.filter((c) => c.id !== car.id)
                            );
                            notify(`Removed ${car.name}`);
                          }}
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                          aria-label={`Delete ${car.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {activeTab === 'buses' && (
                <Card hoverable={false} className="p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-bold text-navy-900">
                    Manage Buses
                  </h2>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newBus.name.trim()) return;
                      setBuses((prev) => [
                        {
                          id: `bus-${Date.now()}`,
                          name: newBus.name,
                          category: newBus.category,
                          capacity: Number(newBus.capacity),
                          pricePerKm: Number(newBus.pricePerKm),
                          seatPrice: Number(newBus.seatPrice),
                        },
                        ...prev,
                      ]);
                      setNewBus({
                        name: '',
                        category: '35 Seater',
                        capacity: 35,
                        pricePerKm: 48,
                        seatPrice: 980,
                      });
                      notify('Added new tourist bus.');
                    }}
                    className="mt-4 grid grid-cols-1 gap-3 rounded-2xl border border-navy-100 bg-ivory-100 p-4 sm:grid-cols-5"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Coach Name"
                      value={newBus.name}
                      onChange={(e) =>
                        setNewBus((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs sm:col-span-2"
                    />
                    <select
                      value={newBus.category}
                      onChange={(e) =>
                        setNewBus((prev) => ({
                          ...prev,
                          category: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs"
                    >
                      <option>Mini Bus</option>
                      <option>25 Seater</option>
                      <option>35 Seater</option>
                      <option>45 Seater</option>
                      <option>Luxury AC Coach</option>
                      <option>Sleeper Bus</option>
                    </select>
                    <input
                      type="number"
                      placeholder="Seat ₹"
                      value={newBus.seatPrice}
                      onChange={(e) =>
                        setNewBus((prev) => ({
                          ...prev,
                          seatPrice: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs"
                    />
                    <Button
                      type="submit"
                      variant="gold"
                      size="sm"
                      leftIcon={Plus}
                    >
                      Add Bus
                    </Button>
                  </form>

                  <div className="mt-6 space-y-3">
                    {buses.map((bus) => (
                      <div
                        key={bus.id}
                        className="flex items-center justify-between rounded-xl border border-navy-100 bg-white px-4 py-3 text-xs"
                      >
                        <div>
                          <p className="font-bold text-navy-900">{bus.name}</p>
                          <p className="text-navy-500">
                            {bus.category} • {bus.capacity} Capacity • ₹
                            {bus.pricePerKm}/km • ₹{bus.seatPrice}/seat
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setBuses((prev) =>
                              prev.filter((b) => b.id !== bus.id)
                            );
                            notify(`Removed ${bus.name}`);
                          }}
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                          aria-label={`Delete ${bus.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {activeTab === 'packages' && (
                <Card hoverable={false} className="p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-bold text-navy-900">
                    Manage Packages
                  </h2>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newPkg.title.trim()) return;
                      setPackages((prev) => [
                        {
                          id: `pkg-${Date.now()}`,
                          ...newPkg,
                          price: Number(newPkg.price),
                        },
                        ...prev,
                      ]);
                      setNewPkg({
                        title: '',
                        duration: '3 Days / 2 Nights',
                        price: 16500,
                      });
                      notify('Added new tour package.');
                    }}
                    className="mt-4 grid grid-cols-1 gap-3 rounded-2xl border border-navy-100 bg-ivory-100 p-4 sm:grid-cols-4"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Package Title"
                      value={newPkg.title}
                      onChange={(e) =>
                        setNewPkg((prev) => ({
                          ...prev,
                          title: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs sm:col-span-2"
                    />
                    <input
                      type="number"
                      placeholder="Price INR"
                      value={newPkg.price}
                      onChange={(e) =>
                        setNewPkg((prev) => ({
                          ...prev,
                          price: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs"
                    />
                    <Button
                      type="submit"
                      variant="gold"
                      size="sm"
                      leftIcon={Plus}
                    >
                      Add Package
                    </Button>
                  </form>

                  <div className="mt-6 space-y-3">
                    {packages.map((pkg) => (
                      <div
                        key={pkg.id}
                        className="flex items-center justify-between rounded-xl border border-navy-100 bg-white px-4 py-3 text-xs"
                      >
                        <div>
                          <p className="font-bold text-navy-900">{pkg.title}</p>
                          <p className="text-navy-500">
                            {pkg.duration} • {formatINR(pkg.price)} / person
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setPackages((prev) =>
                              prev.filter((p) => p.id !== pkg.id)
                            );
                            notify(`Removed ${pkg.title}`);
                          }}
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                          aria-label={`Delete ${pkg.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {activeTab === 'destinations' && (
                <Card hoverable={false} className="p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-bold text-navy-900">
                    Manage Destinations
                  </h2>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newDest.name.trim()) return;
                      setDestinations((prev) => [
                        { id: `dest-${Date.now()}`, ...newDest },
                        ...prev,
                      ]);
                      setNewDest({
                        name: '',
                        subtitle: '',
                        region: 'Tamil Nadu',
                        startingPrice: '₹11,000',
                      });
                      notify('Added new destination.');
                    }}
                    className="mt-4 grid grid-cols-1 gap-3 rounded-2xl border border-navy-100 bg-ivory-100 p-4 sm:grid-cols-4"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Destination Name"
                      value={newDest.name}
                      onChange={(e) =>
                        setNewDest((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Subtitle (e.g. Temple Town)"
                      value={newDest.subtitle}
                      onChange={(e) =>
                        setNewDest((prev) => ({
                          ...prev,
                          subtitle: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Starting ₹"
                      value={newDest.startingPrice}
                      onChange={(e) =>
                        setNewDest((prev) => ({
                          ...prev,
                          startingPrice: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs"
                    />
                    <Button
                      type="submit"
                      variant="gold"
                      size="sm"
                      leftIcon={Plus}
                    >
                      Add Place
                    </Button>
                  </form>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {destinations.map((dest) => (
                      <div
                        key={dest.id}
                        className="flex items-center justify-between rounded-xl border border-navy-100 bg-white px-4 py-3 text-xs"
                      >
                        <div>
                          <p className="font-bold text-navy-900">
                            {dest.name}
                          </p>
                          <p className="text-navy-500">
                            {dest.subtitle} • {dest.startingPrice}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setDestinations((prev) =>
                              prev.filter((d) => d.id !== dest.id)
                            );
                            notify(`Removed ${dest.name}`);
                          }}
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {activeTab === 'users' && (
                <Card hoverable={false} className="p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-bold text-navy-900">
                    Manage Users
                  </h2>
                  <div className="mt-5 space-y-3">
                    {users.map((u) => (
                      <div
                        key={u.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-navy-100 bg-white px-4 py-3.5 text-xs"
                      >
                        <div>
                          <p className="font-bold text-navy-900">
                            {u.fullName}
                          </p>
                          <p className="text-navy-500">
                            {u.email} • {u.mobile}
                          </p>
                        </div>
                        <Button
                          variant={u.isActive ? 'outline' : 'gold'}
                          size="sm"
                          onClick={() => {
                            setUsers((prev) =>
                              prev.map((item) =>
                                item.id === u.id
                                  ? { ...item, isActive: !item.isActive }
                                  : item
                              )
                            );
                            notify(`Updated status for ${u.fullName}`);
                          }}
                        >
                          {u.isActive
                            ? 'Active (Suspend)'
                            : 'Suspended (Activate)'}
                        </Button>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {activeTab === 'drivers' && (
                <Card hoverable={false} className="p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-bold text-navy-900">
                    Manage Drivers
                  </h2>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newDriver.fullName.trim()) return;
                      setDrivers((prev) => [
                        { id: `d-${Date.now()}`, ...newDriver, onDuty: true },
                        ...prev,
                      ]);
                      setNewDriver({
                        fullName: '',
                        mobile: '',
                        vehicleNumber: '',
                        vehicleModel: '',
                      });
                      notify('Registered new chauffeur.');
                    }}
                    className="mt-4 grid grid-cols-1 gap-3 rounded-2xl border border-navy-100 bg-ivory-100 p-4 sm:grid-cols-5"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Driver Name"
                      value={newDriver.fullName}
                      onChange={(e) =>
                        setNewDriver((prev) => ({
                          ...prev,
                          fullName: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Mobile"
                      value={newDriver.mobile}
                      onChange={(e) =>
                        setNewDriver((prev) => ({
                          ...prev,
                          mobile: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Vehicle Plate"
                      value={newDriver.vehicleNumber}
                      onChange={(e) =>
                        setNewDriver((prev) => ({
                          ...prev,
                          vehicleNumber: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Vehicle Model"
                      value={newDriver.vehicleModel}
                      onChange={(e) =>
                        setNewDriver((prev) => ({
                          ...prev,
                          vehicleModel: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs"
                    />
                    <Button
                      type="submit"
                      variant="gold"
                      size="sm"
                      leftIcon={Plus}
                    >
                      Add Driver
                    </Button>
                  </form>

                  <div className="mt-6 space-y-3">
                    {drivers.map((d) => (
                      <div
                        key={d.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-navy-100 bg-white px-4 py-3 text-xs"
                      >
                        <div>
                          <p className="font-bold text-navy-900">
                            {d.fullName}
                          </p>
                          <p className="text-navy-500">
                            {d.mobile} • {d.vehicleModel} •{' '}
                            <span className="font-mono font-semibold text-navy-800">
                              {d.vehicleNumber}
                            </span>
                          </p>
                        </div>
                        <Badge variant={d.onDuty ? 'gold' : 'outline'}>
                          {d.onDuty ? 'On Duty' : 'Off Duty'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {activeTab === 'offers' && (
                <Card hoverable={false} className="p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-bold text-navy-900">
                    Manage Offers
                  </h2>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newOffer.title.trim()) return;
                      setOffers((prev) => [
                        {
                          id: `offer-${Date.now()}`,
                          category: 'Campaign',
                          ...newOffer,
                        },
                        ...prev,
                      ]);
                      setNewOffer({
                        title: '',
                        discountLabel: '15% OFF',
                        couponCode: '',
                        expiryDate: '2027-12-31',
                      });
                      notify('Published new offer.');
                    }}
                    className="mt-4 grid grid-cols-1 gap-3 rounded-2xl border border-navy-100 bg-ivory-100 p-4 sm:grid-cols-4"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Offer Title"
                      value={newOffer.title}
                      onChange={(e) =>
                        setNewOffer((prev) => ({
                          ...prev,
                          title: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Discount (e.g. 15% OFF)"
                      value={newOffer.discountLabel}
                      onChange={(e) =>
                        setNewOffer((prev) => ({
                          ...prev,
                          discountLabel: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Promo Code"
                      value={newOffer.couponCode}
                      onChange={(e) =>
                        setNewOffer((prev) => ({
                          ...prev,
                          couponCode: e.target.value.toUpperCase(),
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 font-mono text-xs uppercase"
                    />
                    <Button
                      type="submit"
                      variant="gold"
                      size="sm"
                      leftIcon={Plus}
                    >
                      Add Offer
                    </Button>
                  </form>

                  <div className="mt-6 space-y-3">
                    {offers.map((o) => (
                      <div
                        key={o.id}
                        className="flex items-center justify-between rounded-xl border border-navy-100 bg-white px-4 py-3 text-xs"
                      >
                        <div>
                          <p className="font-bold text-navy-900">
                            {o.title} ({o.discountLabel})
                          </p>
                          <p className="text-navy-500">
                            Code:{' '}
                            <span className="font-mono font-bold">
                              {o.couponCode}
                            </span>{' '}
                            • Expires {o.expiryDate}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setOffers((prev) =>
                              prev.filter((item) => item.id !== o.id)
                            )
                          }
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {activeTab === 'coupons' && (
                <Card hoverable={false} className="p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-bold text-navy-900">
                    Manage Coupons
                  </h2>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newCoupon.code.trim()) return;
                      setCoupons((prev) => [
                        {
                          code: newCoupon.code.toUpperCase(),
                          discountPercent: Number(newCoupon.discountPercent),
                          minAmount: Number(newCoupon.minAmount),
                          expiresAt: newCoupon.expiresAt,
                          isActive: true,
                        },
                        ...prev,
                      ]);
                      setNewCoupon({
                        code: '',
                        discountPercent: 10,
                        minAmount: 2500,
                        expiresAt: '2027-12-31',
                      });
                      notify('Created new promo coupon.');
                    }}
                    className="mt-4 grid grid-cols-1 gap-3 rounded-2xl border border-navy-100 bg-ivory-100 p-4 sm:grid-cols-5"
                  >
                    <input
                      type="text"
                      required
                      placeholder="CODE"
                      value={newCoupon.code}
                      onChange={(e) =>
                        setNewCoupon((prev) => ({
                          ...prev,
                          code: e.target.value.toUpperCase(),
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 font-mono text-xs uppercase"
                    />
                    <input
                      type="number"
                      min={1}
                      max={90}
                      placeholder="% Off"
                      value={newCoupon.discountPercent}
                      onChange={(e) =>
                        setNewCoupon((prev) => ({
                          ...prev,
                          discountPercent: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs"
                    />
                    <input
                      type="number"
                      placeholder="Min ₹"
                      value={newCoupon.minAmount}
                      onChange={(e) =>
                        setNewCoupon((prev) => ({
                          ...prev,
                          minAmount: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs"
                    />
                    <input
                      type="date"
                      value={newCoupon.expiresAt}
                      onChange={(e) =>
                        setNewCoupon((prev) => ({
                          ...prev,
                          expiresAt: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs"
                    />
                    <Button
                      type="submit"
                      variant="gold"
                      size="sm"
                      leftIcon={Plus}
                    >
                      Add Coupon
                    </Button>
                  </form>

                  <div className="mt-6 space-y-3">
                    {coupons.map((c) => (
                      <div
                        key={c.code}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-navy-100 bg-white px-4 py-3 text-xs"
                      >
                        <div>
                          <p className="font-mono font-bold text-navy-900">
                            {c.code} — {c.discountPercent}% OFF
                          </p>
                          <p className="text-navy-500">
                            Min {formatINR(c.minAmount)} • Exp {c.expiresAt}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant={c.isActive ? 'navy' : 'outline'}
                            size="sm"
                            onClick={() =>
                              setCoupons((prev) =>
                                prev.map((item) =>
                                  item.code === c.code
                                    ? { ...item, isActive: !item.isActive }
                                    : item
                                )
                              )
                            }
                          >
                            {c.isActive ? 'Active' : 'Paused'}
                          </Button>
                          <button
                            type="button"
                            onClick={() =>
                              setCoupons((prev) =>
                                prev.filter((item) => item.code !== c.code)
                              )
                            }
                            className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {activeTab === 'rewards' && (
                <Card hoverable={false} className="p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-bold text-navy-900">
                    Manage Rewards &amp; Verified Ledger
                  </h2>
                  <p className="mt-1 text-xs text-navy-500">
                    Rule: 10 points per ₹100 spent on verified bookings •
                    Idempotent audit log.
                  </p>
                  <div className="mt-5 space-y-2.5">
                    {history.map((tx) => (
                      <div
                        key={tx.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-navy-100 bg-ivory-100 px-4 py-3 text-xs"
                      >
                        <div>
                          <p className="font-semibold text-navy-900">
                            {tx.title}
                          </p>
                          <p className="font-mono text-[11px] text-navy-500">
                            {tx.bookingId} • {tx.date}
                          </p>
                        </div>
                        <span
                          className={`font-bold ${
                            tx.points < 0 ? 'text-amber-700' : 'text-emerald-700'
                          }`}
                        >
                          {tx.points > 0 ? `+${tx.points}` : tx.points} pts (
                          {tx.type})
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
