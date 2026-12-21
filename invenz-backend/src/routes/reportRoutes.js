// src/routes/reportRoutes.js
const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const {
  getSalesReport,
  getStockReport,
  getSupplierReport,
  getProfitReport
} = require('../controllers/reportController');

router.get('/sales', auth, getSalesReport);
router.get('/stock', auth, getStockReport);
router.get('/suppliers', auth, getSupplierReport);
router.get('/profit', auth, getProfitReport);

module.exports = router;