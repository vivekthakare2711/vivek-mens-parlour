import express from 'express';
import {
  registerCustomer,
  getCustomerByMobile,
  getAllCustomers
} from '../controllers/customerController.js';

const router = express.Router();

// Public routes
router.post('/register', registerCustomer);
router.get('/:mobileNumber', getCustomerByMobile);

// Admin routes
router.get('/admin/all', getAllCustomers);

export default router;
