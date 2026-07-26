import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle, Copy, Download, Home } from 'lucide-react';
import toast from 'react-hot-toast';

const BookingSuccessPage = () => {
  const navigate = useNavigate();
  const bookingId = localStorage.getItem('bookingId');
  const bookingDetails = JSON.parse(localStorage.getItem('bookingDetails') || '{}');
  const customerName = localStorage.getItem('customerName');

  useEffect(() => {
    if (!bookingId) {
      navigate('/booking');
    }
  }, []);

  const handleCopyBookingId = () => {
    navigator.clipboard.writeText(bookingId);
    toast.success('Booking ID copied!');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 py-12 px-4">
      <div className="container mx-auto max-w-2xl">
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 animate-fadeIn">
          {/* Success Icon */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <CheckCircle size={80} className="text-green-500" fill="currentColor" />
            </div>
            <h1 className="text-4xl font-bold font-display text-green-600 mb-2">Booking Confirmed!</h1>
            <p className="text-gray-600 text-lg">Your appointment has been successfully booked</p>
          </div>

          {/* Booking ID */}
          <div className="bg-gradient-to-r from-secondary to-yellow-500 rounded-lg p-6 text-center mb-8">
            <p className="text-gray-700 text-sm font-semibold mb-2">YOUR BOOKING ID</p>
            <div className="flex items-center justify-center gap-3">
              <p className="text-3xl font-bold text-primary">{bookingId}</p>
              <button
                onClick={handleCopyBookingId}
                className="text-primary hover:text-gray-700 transition"
              >
                <Copy size={20} />
              </button>
            </div>
          </div>

          {/* Appointment Details */}
          <div className="space-y-4 mb-8">
            <h2 className="text-2xl font-bold font-display text-primary mb-4">Appointment Details</h2>

            <div className="flex justify-between items-start py-3 border-b border-gray-200">
              <span className="text-gray-600 font-semibold">Customer Name:</span>
              <span className="text-primary font-bold">{customerName}</span>
            </div>

            <div className="flex justify-between items-start py-3 border-b border-gray-200">
              <span className="text-gray-600 font-semibold">Date:</span>
              <span className="text-primary font-bold">{formatDate(bookingDetails.appointmentDate)}</span>
            </div>

            <div className="flex justify-between items-start py-3 border-b border-gray-200">
              <span className="text-gray-600 font-semibold">Time:</span>
              <span className="text-primary font-bold">{bookingDetails.timeSlot}</span>
            </div>

            <div className="flex justify-between items-start py-3 border-b border-gray-200">
              <span className="text-gray-600 font-semibold">Services:</span>
              <div className="text-right">
                {bookingDetails.services?.map((service, idx) => (
                  <div key={idx} className="text-primary font-semibold">
                    {service.serviceName} - ₹{service.price}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-start py-3 bg-green-50 px-4 rounded-lg">
              <span className="text-gray-700 font-bold text-lg">Total Amount:</span>
              <span className="text-green-600 font-bold text-2xl">₹{bookingDetails.totalPrice}</span>
            </div>
          </div>

          {/* Important Notes */}
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8">
            <h3 className="font-bold text-blue-900 mb-2">Important Instructions:</h3>
            <ul className="list-disc list-inside text-blue-800 space-y-1 text-sm">
              <li>Please arrive 5-10 minutes before your appointment</li>
              <li>Bring a valid ID for verification</li>
              <li>Save your Booking ID for future reference</li>
              <li>To cancel or reschedule, contact us 24 hours before</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to="/appointments" className="btn-secondary py-3 px-6 text-center font-semibold rounded-lg">
              View My Appointments
            </Link>
            <Link to="/" className="btn-primary py-3 px-6 text-center font-semibold rounded-lg flex items-center justify-center gap-2">
              <Home size={20} /> Back to Home
            </Link>
          </div>

          {/* Footer Message */}
          <div className="text-center mt-8 text-gray-600 text-sm">
            <p>A confirmation has been sent to your registered mobile number.</p>
            <p className="mt-2">For support, contact us anytime during our working hours.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccessPage;
