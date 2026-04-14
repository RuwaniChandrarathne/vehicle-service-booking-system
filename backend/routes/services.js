const express = require('express');
const { body } = require('express-validator');
const serviceController = require('../controllers/serviceController');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/services
// @desc    Get all service categories
// @access  Public
router.get('/', serviceController.getAllServices);

// @route   POST /api/services
// @desc    Create new service category
// @access  Private (Admin only)
router.post('/', auth, [
  body('name').notEmpty().withMessage('Service name is required')
], serviceController.createService);

// @route   PUT /api/services/:id
// @desc    Update service category
// @access  Private (Admin only)
router.put('/:id', auth, [
  body('name').notEmpty().withMessage('Service name is required')
], serviceController.updateService);

// @route   DELETE /api/services/:id
// @desc    Delete service category
// @access  Private (Admin only)
router.delete('/:id', auth, serviceController.deleteService);

module.exports = router;