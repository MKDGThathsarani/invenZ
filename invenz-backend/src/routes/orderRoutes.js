// src/routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { requireRole } = require('../middleware/roleMiddleware');
const {
  getPurchaseOrders, getPurchaseOrder, createPurchaseOrder, updatePurchaseOrderStatus,
  getSalesOrders, getSalesOrder, createSalesOrder, updateSalesOrderStatus,
  getOrderStats
} = require('../controllers/orderController');

// Stats
router.get('/stats', auth, getOrderStats);

// Purchase Orders
router.get('/purchase', auth, getPurchaseOrders);
router.get('/purchase/:id', auth, getPurchaseOrder);
router.post('/purchase', auth, requireRole('admin', 'manager'), createPurchaseOrder);
router.put('/purchase/:id/status', auth, requireRole('admin', 'manager'), updatePurchaseOrderStatus);

// Sales Orders
router.get('/sales', auth, getSalesOrders);
router.get('/sales/:id', auth, getSalesOrder);
router.post('/sales', auth, requireRole('admin', 'manager', 'staff'), createSalesOrder);
router.put('/sales/:id/status', auth, requireRole('admin', 'manager'), updateSalesOrderStatus);

module.exports = router;