import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Calendar, Phone, ArrowLeft } from 'lucide-react';
import { LoadingSpinner, EmptyState } from '../components/StateComponents';
import { appointmentAPI } from '../services/api';

const MyAppointmentsPage = () => {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileNumber, setMobileNumber] = useState('');
  const [showForm, setShowForm] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('customerMobile');
    if (stored) {
      setMobileNumber(stored);
      fetchAppointments(stored);
      setShowForm(false);
    }
  }, []);

  const fetchAppointments = async (mobile) => {
    setLoading(true);
    try {
      const response = await appointmentAPI.getCustomerAppointments(mobile);
      setAppointments(response.data.appointments || []);
      if (response.data.appointments.length === 0) {
        toast.info('No appointments found');
      }
    } catch (error) {
      toast.error('Failed to fetch appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleSearchAppointments = (e) => {
    e.preventDefault();
    if (!mobileNumber) {
      toast.error('Please enter your mobile number');
      return;
    }
    fetchAppointments(mobileNumber);
    setShowForm(false);
  };

  const getStatusBadgeColor = (status) => {
    const colors = {
      scheduled: 'bg-blue-100 text-blue-800',
      confirmed: 'bg-green-100 text-green-800',
      completed: 'bg-gray-100 text-gray-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (showForm) {
    return (
      <div className="min-h-screen bg-light py-12 px-4">
        <div className="container mx-auto max-w-md">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-secondary mb-6 hover:opacity-80"
          >
            <ArrowLeft size={20} /> Back to Home
          </button>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-3xl font-bold font-display mb-6 text-center">My Appointments</h1>

            <form onSubmit={handleSearchAppointments} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <Phone size={18} className="text-secondary" /> Mobile Number
                </label>
                <input
                  type="tel"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  placeholder="Enter your mobile number"
                  maxLength="10"
                  className="input-field"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full btn-primary py-3 font-semibold"
              >
                View My Appointments
              </button>
            </form>

            <div className="text-center mt-6 text-sm text-gray-600">
              <p>Don't have an account yet?</p>
              <Link to="/register" className="text-secondary font-semibold hover:underline">
                Register now
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-secondary mb-6 hover:opacity-80"
        >
          <ArrowLeft size={20} /> Back to Home
        </button>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold font-display">My Appointments</h1>
            <button
              onClick={() => setShowForm(true)}
              className="text-secondary hover:underline text-sm"
            >
              Change Mobile Number
            </button>
          </div>

          {loading ? (
            <LoadingSpinner message="Loading your appointments..." />
          ) : appointments.length === 0 ? (
            <EmptyState
              message="No appointments found. Book one now!"
              icon="📅"
            />
          ) : (
            <div className="space-y-4">
              {appointments.map((appointment) => (
                <div
                  key={appointment._id}
                  className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <Calendar size={20} className="text-secondary" />
                        <h3 className="text-xl font-bold font-display">
                          {formatDate(appointment.appointmentDate)}
                        </h3>
                        <span className={`badge ${getStatusBadgeColor(appointment.status)}`}>
                          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                        <div>
                          <p className="text-sm text-gray-600">Time</p>
                          <p className="font-semibold text-primary">{appointment.timeSlot}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Booking ID</p>
                          <p className="font-semibold text-secondary">{appointment.bookingId}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Amount</p>
                          <p className="font-semibold text-primary">₹{appointment.totalPrice}</p>
                        </div>
                      </div>

                      <div className="mt-4">
                        <p className="text-sm text-gray-600 mb-2">Services:</p>
                        <div className="flex flex-wrap gap-2">
                          {appointment.services?.map((service, idx) => (
                            <span
                              key={idx}
                              className="badge bg-blue-100 text-blue-800 text-xs"
                            >
                              {service.serviceName} (₹{service.price})
                            </span>
                          ))}
                        </div>
                      </div>

                      {appointment.notes && (
                        <div className="mt-3">
                          <p className="text-sm text-gray-600">Notes: {appointment.notes}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyAppointmentsPage;
