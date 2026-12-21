// src/routes/supplierRoutes.js
const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { requireRole } = require('../middleware/roleMiddleware');
const {
  getSuppliers,
  getSupplier,
  createSupplier,
  updateSupplier,
  deleteSupplier
} = require('../controllers/supplierController');

router.get('/', auth, getSuppliers);
router.get('/:id', auth, getSupplier);
router.post('/', auth, requireRole('admin', 'manager'), createSupplier);
router.put('/:id', auth, requireRole('admin', 'manager'), updateSupplier);
router.delete('/:id', auth, requireRole('admin'), deleteSupplier);

module.exports = router;