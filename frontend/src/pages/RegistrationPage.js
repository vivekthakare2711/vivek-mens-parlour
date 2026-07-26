import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Users } from 'lucide-react';
import { customerAPI } from '../services/api';

const RegistrationPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    gender: '',
    age: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validate form
    if (!formData.fullName || !formData.mobileNumber || !formData.gender || !formData.age) {
      toast.error('Please fill all fields');
      setLoading(false);
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.mobileNumber)) {
      toast.error('Invalid mobile number');
      setLoading(false);
      return;
    }

    try {
      console.log('Sending registration data:', formData);
      const response = await customerAPI.registerCustomer(formData);
      console.log('Registration response:', response.data);
      
      localStorage.setItem('customerId', response.data.customerId);
      localStorage.setItem('customerMobile', formData.mobileNumber);
      localStorage.setItem('customerName', formData.fullName);

      toast.success(response.data.isNewCustomer ? 'Registration successful!' : 'Customer found!');
      
      // Redirect to booking page
      setTimeout(() => {
        navigate('/booking');
      }, 1000);
    } catch (error) {
      console.error('Registration error:', error);
      console.error('Error response:', error.response);
      const errorMessage = error.response?.data?.message || error.message || 'Registration failed';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-gray-800 to-primary flex items-center justify-center py-12 px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full animate-fadeIn">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-secondary bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="text-secondary" size={32} />
          </div>
          <h1 className="text-3xl font-bold font-display text-primary">Get Started</h1>
          <p className="text-gray-600 mt-2">Create your profile or continue as existing customer</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Mobile Number *</label>
            <input
              type="tel"
              name="mobileNumber"
              value={formData.mobileNumber}
              onChange={handleChange}
              placeholder="10 digit mobile number"
              maxLength="10"
              className="input-field"
              required
            />
            <p className="text-xs text-gray-500 mt-1">Format: 10 digit number starting with 6-9</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Gender *</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="">Select your gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Age *</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Enter your age"
              min="13"
              max="120"
              className="input-field"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3 font-semibold mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Processing...' : 'Continue to Booking'}
          </button>

          <p className="text-center text-xs text-gray-500 mt-4">
            Your information is secured and will only be used for appointment bookings.
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegistrationPage;
