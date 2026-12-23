// invenz-backend/src/models/Product.js
const { pool } = require('../config/database');

class Product {
  // ✅ CREATE - undefined → null fix
  static async create(productData) {
    const {
      name,
      sku,
      category,
      supplier,
      supplier_id,
      description,
      purchase_price,
      selling_price,
      current_stock,
      min_stock,
      max_stock,
      unit,
      status,
      createdBy
    } = productData;

    const [result] = await pool.execute(
      `INSERT INTO products 
       (name, sku, category, supplier, supplier_id, description, 
        purchase_price, selling_price, current_stock, min_stock, max_stock, 
        unit, status, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name ?? null,
        sku ?? null,
        category ?? null,
        supplier ?? null,
        supplier_id ?? null,           // ✅ undefined → null
        description ?? null,
        purchase_price ?? 0,
        selling_price ?? 0,
        current_stock ?? 0,
        min_stock ?? 5,
        max_stock ?? 100,
        unit ?? 'pcs',
        status ?? 'active',
        createdBy ?? null
      ]
    );

    return {
      id: result.insertId,
      name,
      sku,
      category,
      supplier,
      supplier_id,
      description,
      purchase_price,
      selling_price,
      current_stock,
      min_stock,
      max_stock,
      unit,
      status,
      created_by: createdBy
    };
  }

  // ✅ GET ALL (with filters)
  static async findAll({ category, search, status } = {}) {
    let sql = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (category) {
      sql += ' AND category = ?';
      params.push(category);
    }
    if (status) {
      sql += ' AND status = ?';
      params.push(status);
    }
    if (search) {
      sql += ' AND (name LIKE ? OR sku LIKE ? OR description LIKE ?)';
      const like = `%${search}%`;
      params.push(like, like, like);
    }
    sql += ' ORDER BY created_at DESC';

    const [rows] = await pool.execute(sql, params);
    return rows;
  }

  // ✅ GET BY ID
  static async findById(id) {
    const [rows] = await pool.execute(
      'SELECT * FROM products WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }

  // ✅ UPDATE - undefined → null fix
  static async update(id, productData) {
    const {
      name,
      sku,
      category,
      supplier,
      supplier_id,
      description,
      purchase_price,
      selling_price,
      current_stock,
      min_stock,
      max_stock,
      unit,
      status
    } = productData;

    await pool.execute(
      `UPDATE products SET 
        name = ?, sku = ?, category = ?, supplier = ?, supplier_id = ?,
        description = ?, purchase_price = ?, selling_price = ?,
        current_stock = ?, min_stock = ?, max_stock = ?,
        unit = ?, status = ?
       WHERE id = ?`,
      [
        name ?? null,
        sku ?? null,
        category ?? null,
        supplier ?? null,
        supplier_id ?? null,
        description ?? null,
        purchase_price ?? 0,
        selling_price ?? 0,
        current_stock ?? 0,
        min_stock ?? 5,
        max_stock ?? 100,
        unit ?? 'pcs',
        status ?? 'active',
        id
      ]
    );

    return this.findById(id);
  }

  // ✅ DELETE
  static async delete(id) {
    await pool.execute('DELETE FROM products WHERE id = ?', [id]);
  }

  // ✅ UPDATE STOCK (simple)
  static async updateStock(id, stock) {
    await pool.execute(
      'UPDATE products SET current_stock = ? WHERE id = ?',
      [stock ?? 0, id]
    );
    return this.findById(id);
  }

  // ✅ GET LOW STOCK
  static async getLowStock() {
    const [rows] = await pool.execute(
      'SELECT * FROM products WHERE current_stock <= min_stock AND current_stock > 0 AND status = "active" ORDER BY current_stock ASC'
    );
    return rows;
  }

  // ✅ GET OUT OF STOCK
  static async getOutOfStock() {
    const [rows] = await pool.execute(
      'SELECT * FROM products WHERE current_stock = 0 AND status = "active" ORDER BY name ASC'
    );
    return rows;
  }
}

module.exports = Product;