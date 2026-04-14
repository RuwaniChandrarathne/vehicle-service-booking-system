const API_BASE_URL = 'http://localhost:5000/api';

// API service functions
const api = {
  // Booking endpoints
  createBooking: async (bookingData) => {
    const response = await fetch(`${API_BASE_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(bookingData),
    });
    return response.json();
  },

  getBookings: async (token) => {
    const response = await fetch(`${API_BASE_URL}/bookings`, {
      headers: {
        'x-auth-token': token,
      },
    });
    return response.json();
  },

  getBookingById: async (id, token) => {
    const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
      headers: {
        'x-auth-token': token,
      },
    });
    return response.json();
  },

  updateBookingStatus: async (id, status, token) => {
    const response = await fetch(`${API_BASE_URL}/bookings/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-auth-token': token,
      },
      body: JSON.stringify({ status }),
    });
    return response.json();
  },

  deleteBooking: async (id, token) => {
    const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
      method: 'DELETE',
      headers: {
        'x-auth-token': token,
      },
    });
    return response.json();
  },

  // Service endpoints
  getServices: async () => {
    const response = await fetch(`${API_BASE_URL}/services`);
    return response.json();
  },

  // Auth endpoints
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    return response.json();
  },
};

export default api;