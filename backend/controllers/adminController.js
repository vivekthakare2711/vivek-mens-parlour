import Admin from '../models/Admin.js';
import jwt from 'jsonwebtoken';
import Appointment from '../models/Appointment.js';
import Customer from '../models/Customer.js';

// Admin login
export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    // Find admin and select password field
    const admin = await Admin.findOne({ email }).select('+password');

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: 'Admin not found'
      });
    }

    // Check if admin is active
    if (!admin.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Admin account is inactive'
      });
    }

    // Compare password
    const isPasswordCorrect = await admin.comparePassword(password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: admin._id, email: admin.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(200).json({
      success: true,
      message: 'Admin logged in successfully',
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get dashboard statistics
export const getDashboardStats = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Get today's appointments
    const todayAppointments = await Appointment.find({
      appointmentDate: {
        $gte: today,
        $lt: tomorrow
      }
    });

    // Get total customers
    const totalCustomers = await Customer.countDocuments();

    // Get completed appointments today
    const completedToday = todayAppointments.filter(apt => apt.status === 'completed').length;

    // Get today's revenue
    const todayRevenue = todayAppointments
      .filter(apt => apt.status === 'completed')
      .reduce((sum, apt) => sum + apt.totalPrice, 0);

    // Get appointments by status
    const appointmentStats = {
      scheduled: await Appointment.countDocuments({ status: 'scheduled' }),
      confirmed: await Appointment.countDocuments({ status: 'confirmed' }),
      completed: await Appointment.countDocuments({ status: 'completed' }),
      cancelled: await Appointment.countDocuments({ status: 'cancelled' })
    };

    // Get upcoming appointments
    const upcomingAppointments = await Appointment.find({
      appointmentDate: { $gte: today },
      status: { $in: ['scheduled', 'confirmed'] }
    })
      .sort({ appointmentDate: 1 })
      .limit(5)
      .populate('customerId');

    // Get monthly revenue
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const monthlyRevenue = await Appointment.aggregate([
      {
        $match: {
          appointmentDate: { $gte: startOfMonth },
          status: 'completed'
        }
      },
      {
        $group: {
          _id: { $dayOfMonth: '$appointmentDate' },
          revenue: { $sum: '$totalPrice' },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.status(200).json({
      success: true,
      stats: {
        todayAppointments: todayAppointments.length,
        totalCustomers,
        completedToday,
        todayRevenue,
        appointmentStats,
        upcomingAppointments,
        monthlyRevenue
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get booking analytics
export const getBookingAnalytics = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    // Get last 7 days of bookings
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      last7Days.push(date);
    }

    const bookingTrend = await Promise.all(
      last7Days.map(async (date) => {
        const nextDate = new Date(date);
        nextDate.setDate(nextDate.getDate() + 1);

        const count = await Appointment.countDocuments({
          appointmentDate: {
            $gte: date,
            $lt: nextDate
          }
        });

        return {
          date: date.toLocaleDateString('en-IN'),
          bookings: count
        };
      })
    );

    res.status(200).json({
      success: true,
      bookingTrend
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export default {
  adminLogin,
  getDashboardStats,
  getBookingAnalytics
};
