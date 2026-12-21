// src/models/PurchaseOrder.js
const { pool } = require('../config/database');

class PurchaseOrder {
  static async findAll({ status, supplierId, limit = 50, offset = 0 } = {}) {
    let sql = `
      SELECT po.*, s.name AS supplier_name, u.name AS created_by_name,
             (SELECT COUNT(*) FROM purchase_order_items WHERE purchase_order_id = po.id) AS item_count
      FROM purchase_orders po
      LEFT JOIN suppliers s ON po.supplier_id = s.id
      LEFT JOIN users u ON po.created_by = u.id
      WHERE 1=1
    `;
    const params = [];
    if (status) { sql += ' AND po.status = ?'; params.push(status); }
    if (supplierId) { sql += ' AND po.supplier_id = ?'; params.push(supplierId); }
    const limitNum = parseInt(limit) || 50;
    const offsetNum = parseInt(offset) || 0;
    sql += ` ORDER BY po.created_at DESC LIMIT ${limitNum} OFFSET ${offsetNum}`;

    const [rows] = await pool.query(sql, params);
    return rows;
  }

  static async findById(id) {
    const [orders] = await pool.execute(
      `SELECT po.*, s.name AS supplier_name, u.name AS created_by_name
       FROM purchase_orders po
       LEFT JOIN suppliers s ON po.supplier_id = s.id
       LEFT JOIN users u ON po.created_by = u.id
       WHERE po.id = ?`,
      [id]
    );
    if (orders.length === 0) return null;

    const [items] = await pool.execute(
      `SELECT poi.*, p.name AS product_name, p.sku
       FROM purchase_order_items poi
       LEFT JOIN products p ON poi.product_id = p.id
       WHERE poi.purchase_order_id = ?`,
      [id]
    );
    return { ...orders[0], items };
  }

  static async create({ order_number, supplier_id, order_date, expected_date, notes, items, created_by }) {
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      let total = 0;
      for (const item of items) {
        total += item.quantity * item.unit_price;
      }

      const [result] = await connection.execute(
        `INSERT INTO purchase_orders 
         (order_number, supplier_id, order_date, expected_date, status, total_amount, notes, created_by)
         VALUES (?, ?, ?, ?, 'pending', ?, ?, ?)`,
        [order_number, supplier_id, order_date, expected_date || null, total, notes || null, created_by]
      );
      const orderId = result.insertId;

      for (const item of items) {
        await connection.execute(
          `INSERT INTO purchase_order_items 
           (purchase_order_id, product_id, quantity, unit_price, total_price)
           VALUES (?, ?, ?, ?, ?)`,
          [orderId, item.product_id, item.quantity, item.unit_price, item.quantity * item.unit_price]
        );
      }

      await connection.commit();
      connection.release();
      return this.findById(orderId);
    } catch (error) {
      await connection.rollback();
      connection.release();
      throw error;
    }
  }

  static async updateStatus(id, status) {
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      const [orders] = await connection.execute(
        'SELECT * FROM purchase_orders WHERE id = ? FOR UPDATE', [id]
      );
      if (orders.length === 0) {
        await connection.rollback();
        connection.release();
        return null;
      }

      const [items] = await connection.execute(
        'SELECT * FROM purchase_order_items WHERE purchase_order_id = ?', [id]
      );

      // If receiving order, update stock
      if (status === 'received' && orders[0].status !== 'received') {
        for (const item of items) {
          const [products] = await connection.execute(
            'SELECT current_stock FROM products WHERE id = ? FOR UPDATE',
            [item.product_id]
          );
          const prevStock = products[0].current_stock;
          const newStock = prevStock + item.quantity;

          await connection.execute(
            'UPDATE products SET current_stock = ? WHERE id = ?',
            [newStock, item.product_id]
          );
          await connection.execute(
            `INSERT INTO stock_movements 
             (product_id, movement_type, quantity, previous_stock, new_stock, reference_type, reference_id, notes, created_by)
             VALUES (?, 'in', ?, ?, ?, 'purchase_order', ?, ?, ?)`,
            [item.product_id, item.quantity, prevStock, newStock, id, `Purchase order ${orders[0].order_number}`, orders[0].created_by]
          );
          await connection.execute(
            'UPDATE purchase_order_items SET received_quantity = ? WHERE id = ?',
            [item.quantity, item.id]
          );
        }
      }

      await connection.execute(
        'UPDATE purchase_orders SET status = ? WHERE id = ?', [status, id]
      );
      await connection.commit();
      connection.release();
      return this.findById(id);
    } catch (error) {
      await connection.rollback();
      connection.release();
      throw error;
    }
  }
}

module.exports = PurchaseOrder;