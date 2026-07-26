import express from 'express';
import {
  getAllServices,
  getAllServicesAdmin,
  getServiceById,
  createService,
  updateService,
  deleteService
} from '../controllers/serviceController.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAllServices);
router.get('/:id', getServiceById);

// Admin routes
router.get('/admin/all', authMiddleware, getAllServicesAdmin);
router.post('/admin/create', authMiddleware, createService);
router.put('/admin/:id', authMiddleware, updateService);
router.delete('/admin/:id', authMiddleware, deleteService);

export default router;
