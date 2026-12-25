// src/routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { requireRole } = require('../middleware/roleMiddleware');
const {
  getPurchaseOrders, getPurchaseOrder, createPurchaseOrder, updatePurchaseOrder, updatePurchaseOrderStatus,
  deletePurchaseOrder,
  getSalesOrders, getSalesOrder, createSalesOrder, updateSalesOrder, updateSalesOrderStatus,
  deleteSalesOrder,
  getOrderStats
} = require('../controllers/orderController');

// Stats
router.get('/stats', auth, getOrderStats);

// Purchase Orders
router.get('/purchase', auth, getPurchaseOrders);
router.get('/purchase/:id', auth, getPurchaseOrder);
router.post('/purchase', auth, requireRole('admin', 'manager'), createPurchaseOrder);
router.put('/purchase/:id', auth, requireRole('admin', 'manager'), updatePurchaseOrder);  // ✅ ADD
router.put('/purchase/:id/status', auth, requireRole('admin', 'manager'), updatePurchaseOrderStatus);
router.delete('/purchase/:id', auth, requireRole('admin', 'manager'), deletePurchaseOrder);

// Sales Orders
router.get('/sales', auth, getSalesOrders);
router.get('/sales/:id', auth, getSalesOrder);
router.post('/sales', auth, requireRole('admin', 'manager', 'staff'), createSalesOrder);
router.put('/sales/:id', auth, requireRole('admin', 'manager'), updateSalesOrder);  // ✅ ADD
router.put('/sales/:id/status', auth, requireRole('admin', 'manager'), updateSalesOrderStatus);
router.delete('/sales/:id', auth, requireRole('admin', 'manager'), deleteSalesOrder);

module.exports = router;