const Booking = require('../models/Booking');
const { validationResult } = require('express-validator');

const bookingController = {
  // @desc    Get all bookings
  // @route   GET /api/bookings
  // @access  Private (Admin only)
  getAllBookings: async (req, res) => {
    try {
      const bookings = await Booking.find().sort({ createdAt: -1 });
      res.json(bookings);
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ message: 'Server error' });
    }
  },

  // @desc    Get single booking
  // @route   GET /api/bookings/:id
  // @access  Private (Admin only)
  getBookingById: async (req, res) => {
    try {
      const booking = await Booking.findById(req.params.id);
      if (!booking) {
        return res.status(404).json({ message: 'Booking not found' });
      }
      res.json(booking);
    } catch (err) {
      console.error(err.message);
      if (err.kind === 'ObjectId') {
        return res.status(404).json({ message: 'Booking not found' });
      }
      res.status(500).json({ message: 'Server error' });
    }
  },

  // @desc    Create new booking
  // @route   POST /api/bookings
  // @access  Public
  createBooking: async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const booking = new Booking(req.body);
      await booking.save();
      res.status(201).json(booking);
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ message: 'Server error' });
    }
  },

  // @desc    Update booking status
  // @route   PUT /api/bookings/:id/status
  // @access  Private (Admin only)
  updateBookingStatus: async (req, res) => {
    const { status } = req.body;

    // Validate status
    const validStatuses = ['Pending', 'Approved', 'Completed', 'Rejected'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    try {
      const booking = await Booking.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true }
      );

      if (!booking) {
        return res.status(404).json({ message: 'Booking not found' });
      }

      res.json(booking);
    } catch (err) {
      console.error(err.message);
      if (err.kind === 'ObjectId') {
        return res.status(404).json({ message: 'Booking not found' });
      }
      res.status(500).json({ message: 'Server error' });
    }
  },

  // @desc    Delete booking
  // @route   DELETE /api/bookings/:id
  // @access  Private (Admin only)
  deleteBooking: async (req, res) => {
    try {
      const booking = await Booking.findById(req.params.id);
      if (!booking) {
        return res.status(404).json({ message: 'Booking not found' });
      }

      await booking.deleteOne();
      res.json({ message: 'Booking removed' });
    } catch (err) {
      console.error(err.message);
      if (err.kind === 'ObjectId') {
        return res.status(404).json({ message: 'Booking not found' });
      }
      res.status(500).json({ message: 'Server error' });
    }
  }
};

module.exports = bookingController;