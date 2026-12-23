const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const TOKEN_STORAGE_KEY = 'skp_auth_token';

export const tokenStorage = {
  get: () =>
    localStorage.getItem(TOKEN_STORAGE_KEY) ||
    sessionStorage.getItem(TOKEN_STORAGE_KEY),
  set: (token, rememberMe = false) => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    if (token) {
      if (rememberMe) {
        localStorage.setItem(TOKEN_STORAGE_KEY, token);
      } else {
        sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
      }
    }
  },
  clear: () => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  },
};

export class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

export async function apiRequest(endpoint, options = {}) {
  const token = tokenStorage.get();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
      credentials: 'include',
    });
  } catch {
    throw new ApiError(
      `Unable to reach the authentication server (${API_BASE_URL}). Please ensure the Node.js/Express backend is running.`,
      0
    );
  }

  let data = null;
  if (
    (response.headers.get('content-type') || '').includes('application/json')
  ) {
    data = await response.json();
  }

  if (!response.ok) {
    throw new ApiError(
      data?.message || `Request failed with status ${response.status}`,
      response.status,
      data
    );
  }

  return data;
}

export const authApi = {
  async register({ fullName, email, mobile, password, confirmPassword, role }) {
    const data = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        fullName,
        email,
        mobile,
        password,
        confirmPassword,
        role,
      }),
    });
    if (data?.token) {
      tokenStorage.set(data.token, false);
    }
    return data;
  },

  async login({ identifier, password, rememberMe }) {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ identifier, password, rememberMe }),
    });
    if (data?.token) {
      tokenStorage.set(data.token, !!rememberMe);
    }
    return data;
  },

  async getCurrentUser() {
    return apiRequest('/auth/me', { method: 'GET' });
  },

  async logout() {
    try {
      await apiRequest('/auth/logout', { method: 'POST' });
    } finally {
      tokenStorage.clear();
    }
  },

  async forgotPassword({ identifier }) {
    return apiRequest('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ identifier }),
    });
  },
};

export const bookingsApi = {
  create: (booking) =>
    apiRequest('/bookings', {
      method: 'POST',
      body: JSON.stringify(booking),
    }),
  getMyBookings: () => apiRequest('/bookings/my', { method: 'GET' }),
  verifyPayment: (bookingId, paymentStatus) =>
    apiRequest(`/bookings/${encodeURIComponent(bookingId)}/payment`, {
      method: 'PATCH',
      body: JSON.stringify({ paymentStatus }),
    }),
  cancel: (bookingId, reason) =>
    apiRequest(`/bookings/${encodeURIComponent(bookingId)}/cancel`, {
      method: 'PATCH',
      body: JSON.stringify({ reason }),
    }),
  reschedule: (bookingId, travelDate, pickupTime) =>
    apiRequest(`/bookings/${encodeURIComponent(bookingId)}/reschedule`, {
      method: 'PATCH',
      body: JSON.stringify({ travelDate, pickupTime }),
    }),
  rate: (bookingId, stars, comment) =>
    apiRequest(`/bookings/${encodeURIComponent(bookingId)}/rate`, {
      method: 'PATCH',
      body: JSON.stringify({ stars, comment }),
    }),
};

export const adminApi = {
  getOverview: () => apiRequest('/admin/overview', { method: 'GET' }),
  getUsers: () => apiRequest('/admin/users', { method: 'GET' }),
  toggleUser: (id) =>
    apiRequest(`/admin/users/${encodeURIComponent(id)}/toggle`, {
      method: 'PATCH',
    }),
  getDrivers: () => apiRequest('/admin/drivers', { method: 'GET' }),
  createDriver: (driver) =>
    apiRequest('/admin/drivers', {
      method: 'POST',
      body: JSON.stringify(driver),
    }),
  getBookings: () => apiRequest('/admin/bookings', { method: 'GET' }),
  assignDriver: (bookingId, driverId) =>
    apiRequest(`/admin/bookings/${encodeURIComponent(bookingId)}/assign-driver`, {
      method: 'PATCH',
      body: JSON.stringify({ driverId }),
    }),
  getCatalog: (type) => apiRequest(`/admin/catalog/${type}`, { method: 'GET' }),
  createCatalog: (type, payload) =>
    apiRequest(`/admin/catalog/${type}`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  deleteCatalog: (type, id) =>
    apiRequest(`/admin/catalog/${type}/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),
  getCoupons: () => apiRequest('/admin/coupons', { method: 'GET' }),
  createCoupon: (coupon) =>
    apiRequest('/admin/coupons', {
      method: 'POST',
      body: JSON.stringify(coupon),
    }),
  toggleCoupon: (id) =>
    apiRequest(`/admin/coupons/${encodeURIComponent(id)}/toggle`, {
      method: 'PATCH',
    }),
  deleteCoupon: (id) =>
    apiRequest(`/admin/coupons/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),
  getRewards: () => apiRequest('/admin/rewards', { method: 'GET' }),
  adjustRewards: (payload) =>
    apiRequest('/admin/rewards/adjust', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};

export const driverApi = {
  getProfile: () => apiRequest('/driver/profile', { method: 'GET' }),
  updateDutyStatus: (onDuty) =>
    apiRequest('/driver/duty-status', {
      method: 'PATCH',
      body: JSON.stringify({ onDuty }),
    }),
  getAssignedTrips: () => apiRequest('/driver/trips', { method: 'GET' }),
  updateTripStatus: (bookingId, stepIndex) =>
    apiRequest(`/driver/trips/${encodeURIComponent(bookingId)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ stepIndex }),
    }),
};

export const trackingApi = {
  async fetchLiveLocation(bookingId) {
    return apiRequest(`/tracking/${encodeURIComponent(bookingId)}`, {
      method: 'GET',
    });
  },
  async pushDriverLocation(bookingId, { lat, lng, heading, speedKmph, stepIndex }) {
    return apiRequest(`/tracking/${encodeURIComponent(bookingId)}/location`, {
      method: 'POST',
      body: JSON.stringify({ lat, lng, heading, speedKmph, stepIndex }),
    });
  },
};
