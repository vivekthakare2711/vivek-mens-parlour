import Customer from '../models/Customer.js';

// Register new customer
export const registerCustomer = async (req, res) => {
  try {
    const { fullName, mobileNumber, gender, age } = req.body;

    // Validate input
    if (!fullName || !mobileNumber || !gender || !age) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Check if customer already exists
    let customer = await Customer.findOne({ mobileNumber });

    if (customer) {
      return res.status(200).json({
        success: true,
        message: 'Customer already exists',
        customerId: customer._id,
        isNewCustomer: false
      });
    }

    // Create new customer
    customer = new Customer({
      fullName,
      mobileNumber,
      gender,
      age
    });

    await customer.save();

    res.status(201).json({
      success: true,
      message: 'Customer registered successfully',
      customerId: customer._id,
      isNewCustomer: true,
      customer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get customer by mobile number
export const getCustomerByMobile = async (req, res) => {
  try {
    const { mobileNumber } = req.params;

    const customer = await Customer.findOne({ mobileNumber });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    res.status(200).json({
      success: true,
      customer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all customers (admin)
export const getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: customers.length,
      customers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export default { registerCustomer, getCustomerByMobile, getAllCustomers };
