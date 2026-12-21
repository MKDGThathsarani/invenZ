// src/routes/stockRoutes.js
const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { requireRole } = require('../middleware/roleMiddleware');
const {
  getLowStock,
  getOutOfStock,
  updateStock,
  getOverview,
  getMovements,
  adjustStock
} = require('../controllers/stockController');

router.get('/low-stock', auth, getLowStock);
router.get('/out-of-stock', auth, getOutOfStock);
router.get('/overview', auth, getOverview);
router.get('/movements', auth, getMovements);
router.post('/adjust', auth, requireRole('admin', 'manager'), adjustStock);
router.put('/:id', auth, requireRole('admin', 'manager'), updateStock);

module.exports = router;