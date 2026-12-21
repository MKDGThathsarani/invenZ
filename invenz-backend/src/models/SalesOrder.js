// src/models/SalesOrder.js
const { pool } = require('../config/database');

class SalesOrder {
  static async findAll({ status, limit = 50, offset = 0 } = {}) {
    let sql = `
      SELECT so.*, u.name AS created_by_name,
             (SELECT COUNT(*) FROM sales_order_items WHERE sales_order_id = so.id) AS item_count
      FROM sales_orders so
      LEFT JOIN users u ON so.created_by = u.id
      WHERE 1=1
    `;
    const params = [];
    if (status) { sql += ' AND so.status = ?'; params.push(status); }
    const limitNum = parseInt(limit) || 50;
    const offsetNum = parseInt(offset) || 0;
    sql += ` ORDER BY so.created_at DESC LIMIT ${limitNum} OFFSET ${offsetNum}`;

    const [rows] = await pool.query(sql, params);
    return rows;
  }

  static async findById(id) {
    const [orders] = await pool.execute(
      `SELECT so.*, u.name AS created_by_name
       FROM sales_orders so
       LEFT JOIN users u ON so.created_by = u.id
       WHERE so.id = ?`,
      [id]
    );
    if (orders.length === 0) return null;

    const [items] = await pool.execute(
      `SELECT soi.*, p.name AS product_name, p.sku
       FROM sales_order_items soi
       LEFT JOIN products p ON soi.product_id = p.id
       WHERE soi.sales_order_id = ?`,
      [id]
    );
    return { ...orders[0], items };
  }

  static async create({ order_number, customer_name, customer_email, customer_phone, order_date, notes, items, created_by }) {
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      let total = 0;
      for (const item of items) total += item.quantity * item.unit_price;

      const [result] = await connection.execute(
        `INSERT INTO sales_orders 
         (order_number, customer_name, customer_email, customer_phone, order_date, status, total_amount, notes, created_by)
         VALUES (?, ?, ?, ?, ?, 'pending', ?, ?, ?)`,
        [order_number, customer_name, customer_email || null, customer_phone || null, order_date, total, notes || null, created_by]
      );
      const orderId = result.insertId;

      for (const item of items) {
        await connection.execute(
          `INSERT INTO sales_order_items 
           (sales_order_id, product_id, quantity, unit_price, total_price)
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
        'SELECT * FROM sales_orders WHERE id = ? FOR UPDATE', [id]
      );
      if (orders.length === 0) {
        await connection.rollback();
        connection.release();
        return null;
      }

      const [items] = await connection.execute(
        'SELECT * FROM sales_order_items WHERE sales_order_id = ?', [id]
      );

      // If completing order, deduct stock (and prevent overselling)
      if (status === 'completed' && orders[0].status !== 'completed') {
        for (const item of items) {
          const [products] = await connection.execute(
            'SELECT current_stock FROM products WHERE id = ? FOR UPDATE',
            [item.product_id]
          );
          const prevStock = products[0].current_stock;
          if (prevStock < item.quantity) {
            await connection.rollback();
            connection.release();
            throw new Error(`Insufficient stock for product ID ${item.product_id}. Available: ${prevStock}`);
          }
          const newStock = prevStock - item.quantity;

          await connection.execute(
            'UPDATE products SET current_stock = ? WHERE id = ?',
            [newStock, item.product_id]
          );
          await connection.execute(
            `INSERT INTO stock_movements 
             (product_id, movement_type, quantity, previous_stock, new_stock, reference_type, reference_id, notes, created_by)
             VALUES (?, 'out', ?, ?, ?, 'sales_order', ?, ?, ?)`,
            [item.product_id, item.quantity, prevStock, newStock, id, `Sales order ${orders[0].order_number}`, orders[0].created_by]
          );
        }
      }

      await connection.execute(
        'UPDATE sales_orders SET status = ? WHERE id = ?', [status, id]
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

module.exports = SalesOrder;