import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { MainLayout } from './components/layout/MainLayout';
import { AuthProvider, ROLES } from './context/AuthContext';
import { BookingProvider } from './context/BookingContext';
import { RewardsProvider } from './context/RewardsContext';
import { TripsProvider } from './context/TripsContext';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { BusBookingPage } from './pages/BusBookingPage';
import { CarBookingPage } from './pages/CarBookingPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { DriverPage } from './pages/DriverPage';
import { HomePage } from './pages/HomePage';
import { LiveTrackingPage } from './pages/LiveTrackingPage';
import { LoginPage } from './pages/LoginPage';
import { MyTripsPage } from './pages/MyTripsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { OffersPage } from './pages/OffersPage';
import { PackagesPage } from './pages/PackagesPage';
import { PaymentPage } from './pages/PaymentPage';
import { ProfilePage } from './pages/ProfilePage';
import { RegisterPage } from './pages/RegisterPage';
import { ServicesPage } from './pages/ServicesPage';
import { UnauthorizedPage } from './pages/UnauthorizedPage';
import './index.css';

const App = () => (
  <AuthProvider>
    <TripsProvider>
      <RewardsProvider>
        <BookingProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<MainLayout />}>
                <Route index element={<HomePage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="services" element={<ServicesPage />} />
                <Route path="destinations" element={<DestinationsPage />} />
                <Route path="packages" element={<PackagesPage />} />
                <Route path="car-booking" element={<CarBookingPage />} />
                <Route path="bus-booking" element={<BusBookingPage />} />
                <Route path="offers" element={<OffersPage />} />
                <Route path="contact" element={<ContactPage />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />
                <Route path="unauthorized" element={<UnauthorizedPage />} />
                <Route path="live-tracking" element={<LiveTrackingPage />} />
                <Route
                  path="my-trips"
                  element={
                    <ProtectedRoute>
                      <MyTripsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="profile"
                  element={
                    <ProtectedRoute>
                      <ProfilePage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="checkout"
                  element={
                    <ProtectedRoute>
                      <CheckoutPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="payment"
                  element={
                    <ProtectedRoute>
                      <PaymentPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="admin"
                  element={
                    <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                      <AdminPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="driver"
                  element={
                    <ProtectedRoute allowedRoles={[ROLES.DRIVER]}>
                      <DriverPage />
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </BookingProvider>
      </RewardsProvider>
    </TripsProvider>
  </AuthProvider>
);

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
