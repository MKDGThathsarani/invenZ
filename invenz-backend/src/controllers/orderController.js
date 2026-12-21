// src/controllers/orderController.js
const PurchaseOrder = require('../models/PurchaseOrder');
const SalesOrder = require('../models/SalesOrder');

// ============ PURCHASE ORDERS ============
const getPurchaseOrders = async (req, res) => {
  try {
    const { status, supplierId, limit, offset } = req.query;
    const orders = await PurchaseOrder.findAll({ status, supplierId, limit, offset });
    res.json({ orders, count: orders.length });
  } catch (error) {
    console.error('Get purchase orders error:', error);
    res.status(500).json({ message: 'Failed to get purchase orders' });
  }
};

const getPurchaseOrder = async (req, res) => {
  try {
    const order = await PurchaseOrder.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Purchase order not found' });
    res.json({ order });
  } catch (error) {
    console.error('Get purchase order error:', error);
    res.status(500).json({ message: 'Failed to get purchase order' });
  }
};

const createPurchaseOrder = async (req, res) => {
  try {
    const { supplier_id, order_date, expected_date, notes, items } = req.body;
    if (!supplier_id || !order_date || !items || !items.length) {
      return res.status(400).json({ message: 'supplier_id, order_date and items are required' });
    }
    const order_number = `PO-${Date.now()}`;
    const order = await PurchaseOrder.create({
      order_number, supplier_id, order_date, expected_date, notes, items, created_by: req.userId
    });
    res.status(201).json({ success: true, message: 'Purchase order created', order });
  } catch (error) {
    console.error('Create purchase order error:', error);
    res.status(500).json({ message: 'Failed to create purchase order' });
  }
};

const updatePurchaseOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'approved', 'received', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }
    const order = await PurchaseOrder.updateStatus(req.params.id, status);
    if (!order) return res.status(404).json({ message: 'Purchase order not found' });
    res.json({ success: true, message: 'Status updated', order });
  } catch (error) {
    console.error('Update PO status error:', error);
    res.status(500).json({ message: error.message || 'Failed to update status' });
  }
};

// ============ SALES ORDERS ============
const getSalesOrders = async (req, res) => {
  try {
    const { status, limit, offset } = req.query;
    const orders = await SalesOrder.findAll({ status, limit, offset });
    res.json({ orders, count: orders.length });
  } catch (error) {
    console.error('Get sales orders error:', error);
    res.status(500).json({ message: 'Failed to get sales orders' });
  }
};

const getSalesOrder = async (req, res) => {
  try {
    const order = await SalesOrder.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Sales order not found' });
    res.json({ order });
  } catch (error) {
    console.error('Get sales order error:', error);
    res.status(500).json({ message: 'Failed to get sales order' });
  }
};

const createSalesOrder = async (req, res) => {
  try {
    const { customer_name, customer_email, customer_phone, order_date, notes, items } = req.body;
    if (!customer_name || !order_date || !items || !items.length) {
      return res.status(400).json({ message: 'customer_name, order_date and items are required' });
    }
    const order_number = `SO-${Date.now()}`;
    const order = await SalesOrder.create({
      order_number, customer_name, customer_email, customer_phone, order_date, notes, items, created_by: req.userId
    });
    res.status(201).json({ success: true, message: 'Sales order created', order });
  } catch (error) {
    console.error('Create sales order error:', error);
    res.status(500).json({ message: 'Failed to create sales order' });
  }
};

const updateSalesOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }
    const order = await SalesOrder.updateStatus(req.params.id, status);
    if (!order) return res.status(404).json({ message: 'Sales order not found' });
    res.json({ success: true, message: 'Status updated', order });
  } catch (error) {
    console.error('Update SO status error:', error);
    res.status(500).json({ message: error.message || 'Failed to update status' });
  }
};

const getOrderStats = async (req, res) => {
  try {
    const { pool } = require('../config/database');
    const [po] = await pool.execute('SELECT COUNT(*) AS total, SUM(status = "pending") AS pending, SUM(status = "received") AS completed FROM purchase_orders');
    const [so] = await pool.execute('SELECT COUNT(*) AS total, SUM(status = "pending") AS pending, SUM(status = "completed") AS completed FROM sales_orders');
    res.json({
      purchase: po[0],
      sales: so[0],
      total: po[0].total + so[0].total,
      pending: (po[0].pending || 0) + (so[0].pending || 0),
      completed: (po[0].completed || 0) + (so[0].completed || 0)
    });
  } catch (error) {
    console.error('Get order stats error:', error);
    res.status(500).json({ message: 'Failed to get order stats' });
  }
};

module.exports = {
  getPurchaseOrders, getPurchaseOrder, createPurchaseOrder, updatePurchaseOrderStatus,
  getSalesOrders, getSalesOrder, createSalesOrder, updateSalesOrderStatus,
  getOrderStats
};