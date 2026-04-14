const express = require('express');
const { body } = require('express-validator');
const bookingController = require('../controllers/bookingController');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/bookings
// @desc    Get all bookings
// @access  Private (Admin only)
router.get('/', auth, bookingController.getAllBookings);

// @route   GET /api/bookings/:id
// @desc    Get single booking
// @access  Private (Admin only)
router.get('/:id', auth, bookingController.getBookingById);

// @route   POST /api/bookings
// @desc    Create new booking
// @access  Public
router.post('/', [
  body('customerName').notEmpty().withMessage('Customer name is required'),
  body('phone').notEmpty().withMessage('Phone number is required'),
  body('vehicleNumber').notEmpty().withMessage('Vehicle number is required'),
  body('serviceType').notEmpty().withMessage('Service type is required'),
  body('date').notEmpty().withMessage('Date is required'),
  body('time').notEmpty().withMessage('Time is required')
], bookingController.createBooking);

// @route   PUT /api/bookings/:id/status
// @desc    Update booking status
// @access  Private (Admin only)
router.put('/:id/status', auth, bookingController.updateBookingStatus);

// @route   DELETE /api/bookings/:id
// @desc    Delete booking
// @access  Private (Admin only)
router.delete('/:id', auth, bookingController.deleteBooking);

module.exports = router;