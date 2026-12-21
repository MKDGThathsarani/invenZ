// src/routes/categoryRoutes.js
const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { requireRole } = require('../middleware/roleMiddleware');
const {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory
} = require('../controllers/categoryController');

// All logged-in users can view
router.get('/', auth, getCategories);
router.get('/:id', auth, getCategory);

// Only admin/manager can modify
router.post('/', auth, requireRole('admin', 'manager'), createCategory);
router.put('/:id', auth, requireRole('admin', 'manager'), updateCategory);
router.delete('/:id', auth, requireRole('admin'), deleteCategory);

module.exports = router;