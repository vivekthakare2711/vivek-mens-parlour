import express from 'express';
import { adminLogin, getDashboardStats, getBookingAnalytics } from '../controllers/adminController.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// Public route
router.post('/login', adminLogin);

// Protected routes
router.get('/dashboard/stats', authMiddleware, getDashboardStats);
router.get('/analytics/bookings', authMiddleware, getBookingAnalytics);

export default router;
