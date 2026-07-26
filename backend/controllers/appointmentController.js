import Appointment from '../models/Appointment.js';
import Service from '../models/Service.js';
import { generateTimeSlots, generateBookingId } from '../utils/helpers.js';

// Get available time slots for a date
export const getAvailableSlots = async (req, res) => {
  try {
    const { date, serviceId } = req.params;

    // Get service to know duration
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }

    // Generate all possible slots
    const allSlots = generateTimeSlots(date, service.duration);

    // Get booked appointments for this date
    const bookedAppointments = await Appointment.find({
      appointmentDate: {
        $gte: new Date(date).setHours(0, 0, 0, 0),
        $lt: new Date(date).setHours(23, 59, 59, 999)
      },
      status: { $in: ['scheduled', 'confirmed'] }
    });

    // Filter out booked slots
    const availableSlots = allSlots.filter(slot => {
      return !bookedAppointments.some(appointment => {
        const appointmentSlot = appointment.timeSlot;
        return appointmentSlot === slot.start;
      });
    });

    res.status(200).json({
      success: true,
      availableSlots,
      totalSlots: allSlots.length,
      bookedSlots: bookedAppointments.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Create new appointment
export const createAppointment = async (req, res) => {
  try {
    const { customerId, customerMobile, appointmentDate, timeSlot, services, totalPrice } = req.body;

    if (!customerId || !appointmentDate || !timeSlot || !services || services.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Check if slot is already booked
    const existingAppointment = await Appointment.findOne({
      appointmentDate: {
        $gte: new Date(appointmentDate).setHours(0, 0, 0, 0),
        $lt: new Date(appointmentDate).setHours(23, 59, 59, 999)
      },
      timeSlot,
      status: { $in: ['scheduled', 'confirmed'] }
    });

    if (existingAppointment) {
      return res.status(400).json({
        success: false,
        message: 'This time slot is already booked'
      });
    }

    // Calculate total duration
    let totalDuration = 0;
    const serviceDetails = [];

    for (const service of services) {
      const serviceData = await Service.findById(service.serviceId);
      if (!serviceData) {
        return res.status(404).json({
          success: false,
          message: `Service ${service.serviceId} not found`
        });
      }
      totalDuration += serviceData.duration;
      serviceDetails.push({
        serviceId: serviceData._id,
        serviceName: serviceData.name,
        price: serviceData.price,
        duration: serviceData.duration
      });
    }

    const bookingId = generateBookingId();

    const appointment = new Appointment({
      customerId,
      customerMobile,
      appointmentDate: new Date(appointmentDate),
      timeSlot,
      services: serviceDetails,
      totalPrice,
      totalDuration,
      bookingId,
      status: 'scheduled'
    });

    await appointment.save();
    await appointment.populate('customerId');

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully',
      appointment,
      bookingId
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get appointments by customer mobile
export const getCustomerAppointments = async (req, res) => {
  try {
    const { mobileNumber } = req.params;

    const appointments = await Appointment.find({ customerMobile: mobileNumber })
      .sort({ appointmentDate: -1 })
      .populate('customerId');

    res.status(200).json({
      success: true,
      count: appointments.length,
      appointments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all appointments (admin)
export const getAllAppointments = async (req, res) => {
  try {
    const { status, date } = req.query;
    let filter = {};

    if (status) {
      filter.status = status;
    }

    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);

      filter.appointmentDate = {
        $gte: startDate,
        $lte: endDate
      };
    }

    const appointments = await Appointment.find(filter)
      .sort({ appointmentDate: -1 })
      .populate('customerId');

    res.status(200).json({
      success: true,
      count: appointments.length,
      appointments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get appointment details
export const getAppointmentDetails = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id).populate('customerId');

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    res.status(200).json({
      success: true,
      appointment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update appointment status (admin)
export const updateAppointmentStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;

    const validStatuses = ['scheduled', 'confirmed', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const updateData = { status };
    if (notes) updateData.notes = notes;
    if (status === 'completed') updateData.completedAt = new Date();
    if (status === 'cancelled') updateData.cancelledAt = new Date();

    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    ).populate('customerId');

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Appointment updated successfully',
      appointment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export default {
  getAvailableSlots,
  createAppointment,
  getCustomerAppointments,
  getAllAppointments,
  getAppointmentDetails,
  updateAppointmentStatus
};
