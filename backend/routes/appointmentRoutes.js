import express from 'express';
import {
  getAvailableSlots,
  createAppointment,
  getCustomerAppointments,
  getAllAppointments,
  getAppointmentDetails,
  updateAppointmentStatus
} from '../controllers/appointmentController.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/slots/:date/:serviceId', getAvailableSlots);
router.post('/create', createAppointment);
router.get('/customer/:mobileNumber', getCustomerAppointments);
router.get('/details/:id', getAppointmentDetails);

// Admin routes
router.get('/admin/all', authMiddleware, getAllAppointments);
router.put('/admin/:id', authMiddleware, updateAppointmentStatus);

export default router;
