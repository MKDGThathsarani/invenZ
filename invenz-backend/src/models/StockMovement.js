// src/models/StockMovement.js
const { pool } = require('../config/database');

class StockMovement {
  static async findAll({ productId, type, limit = 50, offset = 0 } = {}) {
    let sql = `
      SELECT sm.*, p.name AS product_name, p.sku, u.name AS created_by_name
      FROM stock_movements sm
      LEFT JOIN products p ON sm.product_id = p.id
      LEFT JOIN users u ON sm.created_by = u.id
      WHERE 1=1
    `;
    const params = [];

    if (productId) {
      sql += ' AND sm.product_id = ?';
      params.push(productId);
    }
    if (type) {
      sql += ' AND sm.movement_type = ?';
      params.push(type);
    }

    const limitNum = parseInt(limit) || 50;
    const offsetNum = parseInt(offset) || 0;
    sql += ` ORDER BY sm.created_at DESC LIMIT ${limitNum} OFFSET ${offsetNum}`;

    const [rows] = await pool.query(sql, params);
    return rows;
  }

  static async count({ productId, type } = {}) {
    let sql = 'SELECT COUNT(*) AS total FROM stock_movements WHERE 1=1';
    const params = [];

    if (productId) {
      sql += ' AND product_id = ?';
      params.push(productId);
    }
    if (type) {
      sql += ' AND movement_type = ?';
      params.push(type);
    }

    const [rows] = await pool.execute(sql, params);
    return rows[0].total;
  }

  static async getOverview() {
    const [rows] = await pool.execute(`
      SELECT
        COUNT(*) AS totalProducts,
        COALESCE(SUM(current_stock), 0) AS totalStock,
        COALESCE(SUM(current_stock * selling_price), 0) AS totalValue,
        SUM(CASE WHEN current_stock <= min_stock AND current_stock > 0 THEN 1 ELSE 0 END) AS lowStock,
        SUM(CASE WHEN current_stock = 0 THEN 1 ELSE 0 END) AS outOfStock
      FROM products
      WHERE status = 'active'
    `);
    return rows[0];
  }
}

module.exports = StockMovement;