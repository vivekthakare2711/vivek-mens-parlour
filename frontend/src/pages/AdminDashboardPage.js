import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, Calendar, DollarSign, CheckCircle, LogOut } from 'lucide-react';
import { LoadingSpinner } from '../components/StateComponents';
import { adminAPI } from '../services/api';
import { useAppContext } from '../context/AppContext';

const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, logoutAdmin } = useAppContext();
  const [stats, setStats] = useState(null);
  const [bookingTrend, setBookingTrend] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin');
      return;
    }
    fetchDashboardData();
  }, [isAuthenticated]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [statsRes, analyticsRes] = await Promise.all([
        adminAPI.getDashboardStats(),
        adminAPI.getBookingAnalytics()
      ]);

      setStats(statsRes.data.stats);
      setBookingTrend(analyticsRes.data.bookingTrend);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin');
    toast.success('Logged out successfully');
  };

  if (loading) {
    return <LoadingSpinner message="Loading dashboard..." />;
  }

  if (!stats) {
    return <div className="text-center py-12">No data available</div>;
  }

  return (
    <div className="min-h-screen bg-light">
      {/* Header */}
      <div className="bg-primary text-white shadow-lg">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold font-display">Admin Dashboard</h1>
          <button
            onClick={handleLogout}
            className="btn-primary py-2 px-4 flex items-center gap-2"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex gap-8">
            {['overview', 'appointments', 'customers', 'services'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-2 font-semibold border-b-2 transition ${
                  activeTab === tab
                    ? 'border-secondary text-secondary'
                    : 'border-transparent text-gray-600 hover:text-primary'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {activeTab === 'overview' && (
          <div>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Today's Appointments</p>
                    <p className="text-3xl font-bold text-primary">{stats.todayAppointments}</p>
                  </div>
                  <Calendar className="text-blue-500" size={40} />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Total Customers</p>
                    <p className="text-3xl font-bold text-primary">{stats.totalCustomers}</p>
                  </div>
                  <Users className="text-green-500" size={40} />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Today's Revenue</p>
                    <p className="text-3xl font-bold text-primary">₹{stats.todayRevenue}</p>
                  </div>
                  <DollarSign className="text-yellow-500" size={40} />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Completed Today</p>
                    <p className="text-3xl font-bold text-primary">{stats.completedToday}</p>
                  </div>
                  <CheckCircle className="text-purple-500" size={40} />
                </div>
              </div>
            </div>

            {/* Appointment Status */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold mb-4">Appointment Status</h3>
                <div className="space-y-3">
                  {Object.entries(stats.appointmentStats).map(([status, count]) => (
                    <div key={status} className="flex justify-between items-center">
                      <span className="capitalize font-semibold">{status}:</span>
                      <span className="bg-secondary bg-opacity-20 text-primary px-4 py-1 rounded-full font-bold">
                        {count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Booking Trend Chart */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold mb-4">Booking Trend (Last 7 Days)</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={bookingTrend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" fontSize={12} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="bookings" fill="#D4AF37" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Monthly Revenue Chart */}
            {stats.monthlyRevenue && stats.monthlyRevenue.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold mb-4">Monthly Revenue Trend</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={stats.monthlyRevenue}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="_id" label={{ value: 'Date', position: 'insideBottomRight', offset: -5 }} />
                    <YAxis label={{ value: 'Revenue (₹)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#D4AF37"
                      name="Revenue"
                      strokeWidth={2}
                      dot={{ fill: '#D4AF37' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        )}

        {activeTab === 'appointments' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6">Upcoming Appointments</h2>
            {stats.upcomingAppointments && stats.upcomingAppointments.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-2 text-left font-semibold">Customer</th>
                      <th className="px-4 py-2 text-left font-semibold">Date & Time</th>
                      <th className="px-4 py-2 text-left font-semibold">Services</th>
                      <th className="px-4 py-2 text-left font-semibold">Amount</th>
                      <th className="px-4 py-2 text-left font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.upcomingAppointments.map(apt => (
                      <tr key={apt._id} className="border-b hover:bg-gray-50">
                        <td className="px-4 py-3">{apt.customerId?.fullName}</td>
                        <td className="px-4 py-3">{apt.timeSlot}</td>
                        <td className="px-4 py-3">
                          {apt.services?.map(s => s.serviceName).join(', ')}
                        </td>
                        <td className="px-4 py-3">₹{apt.totalPrice}</td>
                        <td className="px-4 py-3">
                          <span className="badge bg-blue-100 text-blue-800">
                            {apt.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-600 text-center py-8">No upcoming appointments</p>
            )}
          </div>
        )}

        {activeTab === 'customers' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-4">Total Customers: {stats.totalCustomers}</h2>
            <p className="text-gray-600">Manage customer details from appointments page</p>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-4">Service Management</h2>
            <p className="text-gray-600">Manage services from the services section</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboardPage;
