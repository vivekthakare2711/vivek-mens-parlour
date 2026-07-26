import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Status:', error.response.status);
    } else if (error.request) {
      console.error('No response received:', error.request);
    }
    return Promise.reject(error);
  }
);

// Appointment APIs
export const appointmentAPI = {
  getAvailableSlots: (date, serviceId) =>
    api.get(`/appointments/slots/${date}/${serviceId}`),
  createAppointment: (data) =>
    api.post('/appointments/create', data),
  getCustomerAppointments: (mobileNumber) =>
    api.get(`/appointments/customer/${mobileNumber}`),
  getAppointmentDetails: (id) =>
    api.get(`/appointments/details/${id}`),
  getAllAppointments: (status, date) =>
    api.get('/appointments/admin/all', { params: { status, date } }),
  updateAppointmentStatus: (id, status, notes) =>
    api.put(`/appointments/admin/${id}`, { status, notes })
};

// Customer APIs
export const customerAPI = {
  registerCustomer: (data) =>
    api.post('/customers/register', data),
  getCustomerByMobile: (mobileNumber) =>
    api.get(`/customers/${mobileNumber}`)
};

// Service APIs
export const serviceAPI = {
  getAllServices: () =>
    api.get('/services'),
  getServiceById: (id) =>
    api.get(`/services/${id}`),
  getAllServicesAdmin: () =>
    api.get('/services/admin/all'),
  createService: (data) =>
    api.post('/services/admin/create', data),
  updateService: (id, data) =>
    api.put(`/services/admin/${id}`, data),
  deleteService: (id) =>
    api.delete(`/services/admin/${id}`)
};

// Admin APIs
export const adminAPI = {
  login: (email, password) =>
    api.post('/admin/login', { email, password }),
  getDashboardStats: () =>
    api.get('/admin/dashboard/stats'),
  getBookingAnalytics: () =>
    api.get('/admin/analytics/bookings')
};

export default api;
