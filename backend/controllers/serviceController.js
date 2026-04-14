const ServiceCategory = require('../models/ServiceCategory');
const { validationResult } = require('express-validator');

const serviceController = {
  // @desc    Get all service categories
  // @route   GET /api/services
  // @access  Public
  getAllServices: async (req, res) => {
    try {
      const services = await ServiceCategory.find().sort({ name: 1 });
      res.json(services);
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ message: 'Server error' });
    }
  },

  // @desc    Create new service category
  // @route   POST /api/services
  // @access  Private (Admin only)
  createService: async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name } = req.body;

    try {
      // Check if service already exists
      const existingService = await ServiceCategory.findOne({ name });
      if (existingService) {
        return res.status(400).json({ message: 'Service category already exists' });
      }

      const service = new ServiceCategory({ name });
      await service.save();
      res.status(201).json(service);
    } catch (err) {
      console.error(err.message);
      if (err.code === 11000) {
        return res.status(400).json({ message: 'Service category already exists' });
      }
      res.status(500).json({ message: 'Server error' });
    }
  },

  // @desc    Update service category
  // @route   PUT /api/services/:id
  // @access  Private (Admin only)
  updateService: async (req, res) => {
    const { name } = req.body;

    try {
      const service = await ServiceCategory.findByIdAndUpdate(
        req.params.id,
        { name },
        { new: true }
      );

      if (!service) {
        return res.status(404).json({ message: 'Service category not found' });
      }

      res.json(service);
    } catch (err) {
      console.error(err.message);
      if (err.kind === 'ObjectId') {
        return res.status(404).json({ message: 'Service category not found' });
      }
      res.status(500).json({ message: 'Server error' });
    }
  },

  // @desc    Delete service category
  // @route   DELETE /api/services/:id
  // @access  Private (Admin only)
  deleteService: async (req, res) => {
    try {
      const service = await ServiceCategory.findById(req.params.id);
      if (!service) {
        return res.status(404).json({ message: 'Service category not found' });
      }

      await service.deleteOne();
      res.json({ message: 'Service category removed' });
    } catch (err) {
      console.error(err.message);
      if (err.kind === 'ObjectId') {
        return res.status(404).json({ message: 'Service category not found' });
      }
      res.status(500).json({ message: 'Server error' });
    }
  }
};

module.exports = serviceController;