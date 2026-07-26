import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Calendar, Clock, ShoppingCart, ArrowLeft } from 'lucide-react';
import { LoadingSpinner, EmptyState } from '../components/StateComponents';
import { serviceAPI, appointmentAPI } from '../services/api';

const BookingPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [services, setServices] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [selectedServices, setSelectedServices] = useState([]);

  const customerId = localStorage.getItem('customerId');
  const customerMobile = localStorage.getItem('customerMobile');
  const customerName = localStorage.getItem('customerName');

  useEffect(() => {
    if (!customerId) {
      navigate('/register');
      return;
    }
    fetchServices();
  }, []);

  useEffect(() => {
    if (selectedDate && selectedServices.length > 0) {
      fetchAvailableSlots();
    }
  }, [selectedDate]);

  const fetchServices = async () => {
    try {
      const response = await serviceAPI.getAllServices();
      setServices(response.data.services);
    } catch (error) {
      toast.error('Failed to load services');
    }
  };

  const fetchAvailableSlots = async () => {
    if (selectedServices.length === 0) return;

    setLoading(true);
    try {
      // Use the longest service duration
      const maxDuration = Math.max(...selectedServices.map(id => {
        const service = services.find(s => s._id === id);
        return service?.duration || 20;
      }));

      const response = await appointmentAPI.getAvailableSlots(selectedDate, selectedServices[0]);
      setAvailableSlots(response.data.availableSlots);
      setSelectedSlot('');
    } catch (error) {
      toast.error('Failed to load available slots');
    } finally {
      setLoading(false);
    }
  };

  const handleServiceToggle = (serviceId) => {
    setSelectedServices(prev => {
      if (prev.includes(serviceId)) {
        return prev.filter(id => id !== serviceId);
      } else {
        return [...prev, serviceId];
      }
    });
    setSelectedSlot('');
  };

  const getTotalPrice = () => {
    return selectedServices.reduce((total, serviceId) => {
      const service = services.find(s => s._id === serviceId);
      return total + (service?.price || 0);
    }, 0);
  };

  const getTotalDuration = () => {
    return selectedServices.reduce((total, serviceId) => {
      const service = services.find(s => s._id === serviceId);
      return total + (service?.duration || 0);
    }, 0);
  };

  const handleConfirmBooking = async () => {
    if (!selectedDate || !selectedSlot || selectedServices.length === 0) {
      toast.error('Please select date, time, and services');
      return;
    }

    setLoading(true);
    try {
      const appointmentData = {
        customerId,
        customerMobile,
        appointmentDate: new Date(selectedDate).toISOString(),
        timeSlot: selectedSlot,
        services: selectedServices.map(id => ({
          serviceId: id
        })),
        totalPrice: getTotalPrice()
      };

      const response = await appointmentAPI.createAppointment(appointmentData);
      localStorage.setItem('bookingId', response.data.bookingId);
      localStorage.setItem('bookingDetails', JSON.stringify(response.data.appointment));

      toast.success('Appointment booked successfully!');
      navigate('/booking-success');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    } finally {
      setLoading(false);
    }
  };

  if (currentStep === 1) {
    return (
      <div className="min-h-screen bg-light py-12 px-4">
        <div className="container mx-auto max-w-3xl">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-secondary mb-6 hover:opacity-80"
          >
            <ArrowLeft size={20} /> Back to Home
          </button>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-3xl font-bold font-display mb-2">Book Your Appointment</h1>
            <p className="text-gray-600 mb-8">Customer: <span className="font-semibold text-primary">{customerName}</span></p>

            {/* Step 1: Select Services */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <ShoppingCart size={28} className="text-secondary" />
                <h2 className="text-2xl font-bold font-display">Step 1: Select Services</h2>
              </div>

              {services.length === 0 ? (
                <LoadingSpinner />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {services.map(service => (
                    <div
                      key={service._id}
                      onClick={() => handleServiceToggle(service._id)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                        selectedServices.includes(service._id)
                          ? 'border-secondary bg-yellow-50'
                          : 'border-gray-200 hover:border-secondary'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={selectedServices.includes(service._id)}
                          onChange={() => {}}
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{service.name}</h3>
                          <p className="text-sm text-gray-600">{service.description || 'Professional service'}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-secondary font-bold">₹{service.price}</span>
                            <span className="text-xs text-gray-500">{service.duration} min</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {selectedServices.length > 0 && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-gray-600">Total Price:</p>
                      <p className="text-2xl font-bold text-primary">₹{getTotalPrice()}</p>
                      <p className="text-sm text-gray-600">Duration: {getTotalDuration()} min</p>
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={() => selectedServices.length > 0 && setCurrentStep(2)}
                disabled={selectedServices.length === 0}
                className="w-full btn-primary mt-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue to Date & Time
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light py-12 px-4">
      <div className="container mx-auto max-w-3xl">
        <button
          onClick={() => setCurrentStep(1)}
          className="flex items-center gap-2 text-secondary mb-6 hover:opacity-80"
        >
          <ArrowLeft size={20} /> Back to Services
        </button>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold font-display mb-2">Select Date & Time</h1>
          <p className="text-gray-600 mb-8">Step 2 of 2</p>

          {/* Step 2: Select Date and Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-lg font-semibold mb-4 flex items-center gap-2">
                <Calendar size={20} className="text-secondary" /> Select Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="input-field w-full"
              />
            </div>

            {selectedDate && (
              <div>
                <label className="block text-lg font-semibold mb-4 flex items-center gap-2">
                  <Clock size={20} className="text-secondary" /> Select Time
                </label>
                {loading ? (
                  <LoadingSpinner message="Loading available slots..." />
                ) : availableSlots.length === 0 ? (
                  <EmptyState message="No slots available for this date" icon="🚫" />
                ) : (
                  <select
                    value={selectedSlot}
                    onChange={(e) => setSelectedSlot(e.target.value)}
                    className="input-field w-full"
                  >
                    <option value="">Choose a time slot</option>
                    {availableSlots.map((slot, idx) => (
                      <option key={idx} value={slot.start}>
                        {slot.display}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            )}
          </div>

          {/* Summary */}
          {selectedDate && selectedSlot && (
            <div className="mt-8 p-6 bg-green-50 rounded-lg border border-green-200">
              <h3 className="font-bold text-lg mb-4 text-primary">Booking Summary</h3>
              <div className="space-y-2 mb-4">
                <p><span className="text-gray-600">Customer:</span> <span className="font-semibold">{customerName}</span></p>
                <p><span className="text-gray-600">Date:</span> <span className="font-semibold">{new Date(selectedDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span></p>
                <p><span className="text-gray-600">Time:</span> <span className="font-semibold">{selectedSlot}</span></p>
                <p><span className="text-gray-600">Services:</span> <span className="font-semibold">{selectedServices.map(id => services.find(s => s._id === id)?.name).join(', ')}</span></p>
                <p className="text-lg"><span className="text-gray-600">Total Amount:</span> <span className="font-bold text-secondary text-xl">₹{getTotalPrice()}</span></p>
              </div>

              <button
                onClick={handleConfirmBooking}
                disabled={loading}
                className="w-full btn-primary py-3 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Confirming...' : 'Confirm Booking'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
