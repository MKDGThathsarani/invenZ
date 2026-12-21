// src/controllers/stockController.js
const Product = require('../models/Product');
const StockMovement = require('../models/StockMovement');
const { pool } = require('../config/database');

// GET /api/stock/low-stock
const getLowStock = async (req, res) => {
  try {
    const products = await Product.getLowStock();
    res.json({ products, count: products.length });
  } catch (error) {
    console.error('Get low stock error:', error);
    res.status(500).json({ message: 'Failed to get low stock items' });
  }
};

// GET /api/stock/out-of-stock
const getOutOfStock = async (req, res) => {
  try {
    const products = await Product.getOutOfStock();
    res.json({ products, count: products.length });
  } catch (error) {
    console.error('Get out of stock error:', error);
    res.status(500).json({ message: 'Failed to get out of stock items' });
  }
};

// PUT /api/stock/:id (simple update - keep for backwards compatibility)
const updateStock = async (req, res) => {
  try {
    const { id } = req.params;
    const { stock } = req.body;
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    const updatedProduct = await Product.updateStock(id, stock);
    res.json({
      success: true,
      message: 'Stock updated successfully',
      product: updatedProduct
    });
  } catch (error) {
    console.error('Update stock error:', error);
    res.status(500).json({ message: 'Failed to update stock' });
  }
};

// GET /api/stock/overview
const getOverview = async (req, res) => {
  try {
    const overview = await StockMovement.getOverview();
    res.json(overview);
  } catch (error) {
    console.error('Get overview error:', error);
    res.status(500).json({ message: 'Failed to get stock overview' });
  }
};

// GET /api/stock/movements
const getMovements = async (req, res) => {
  try {
    const { productId, type, limit, offset } = req.query;
    const movements = await StockMovement.findAll({ productId, type, limit, offset });
    const total = await StockMovement.count({ productId, type });
    res.json({ movements, count: movements.length, total });
  } catch (error) {
    console.error('Get movements error:', error);
    res.status(500).json({ message: 'Failed to get stock movements' });
  }
};

// POST /api/stock/adjust
const adjustStock = async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const { product_id, adjustment_type, quantity, reason, notes } = req.body;

    if (!product_id || !adjustment_type || !quantity) {
      connection.release();
      return res.status(400).json({ message: 'product_id, adjustment_type, and quantity are required' });
    }
    if (!['increase', 'decrease'].includes(adjustment_type)) {
      connection.release();
      return res.status(400).json({ message: 'adjustment_type must be increase or decrease' });
    }
    if (quantity <= 0) {
      connection.release();
      return res.status(400).json({ message: 'Quantity must be positive' });
    }

    await connection.beginTransaction();

    const [products] = await connection.execute(
      'SELECT id, name, current_stock FROM products WHERE id = ? FOR UPDATE',
      [product_id]
    );
    if (products.length === 0) {
      await connection.rollback();
      connection.release();
      return res.status(404).json({ message: 'Product not found' });
    }

    const product = products[0];
    const previousStock = product.current_stock;
    const change = adjustment_type === 'increase' ? quantity : -quantity;
    const newStock = previousStock + change;

    if (newStock < 0) {
      await connection.rollback();
      connection.release();
      return res.status(400).json({
        message: `Insufficient stock. Current stock: ${previousStock}`
      });
    }

    // Update product stock
    await connection.execute(
      'UPDATE products SET current_stock = ? WHERE id = ?',
      [newStock, product_id]
    );

    // Record adjustment
    await connection.execute(
      `INSERT INTO stock_adjustments 
       (product_id, adjustment_type, quantity, reason, notes, created_by)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [product_id, adjustment_type, quantity, reason || null, notes || null, req.userId]
    );

    // Record movement
    await connection.execute(
      `INSERT INTO stock_movements
       (product_id, movement_type, quantity, previous_stock, new_stock,
        reference_type, notes, created_by)
       VALUES (?, 'adjustment', ?, ?, ?, 'adjustment', ?, ?)`,
      [product_id, change, previousStock, newStock, reason || notes || null, req.userId]
    );

    await connection.commit();
    connection.release();

    res.json({
      success: true,
      message: 'Stock adjusted successfully',
      product_id,
      previous_stock: previousStock,
      new_stock: newStock,
      change
    });
  } catch (error) {
    await connection.rollback();
    connection.release();
    console.error('Adjust stock error:', error);
    res.status(500).json({ message: 'Failed to adjust stock' });
  }
};

module.exports = {
  getLowStock,
  getOutOfStock,
  updateStock,
  getOverview,
  getMovements,
  adjustStock
};