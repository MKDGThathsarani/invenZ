// src/models/Supplier.js
const { pool } = require('../config/database');

class Supplier {
  static async findAll({ search, status } = {}) {
    let sql = 'SELECT * FROM suppliers WHERE 1=1';
    const params = [];

    if (search) {
      sql += ' AND (name LIKE ? OR contact_person LIKE ? OR email LIKE ?)';
      const like = `%${search}%`;
      params.push(like, like, like);
    }
    if (status) {
      sql += ' AND status = ?';
      params.push(status);
    }
    sql += ' ORDER BY name ASC';

    const [rows] = await pool.execute(sql, params);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.execute(
      'SELECT * FROM suppliers WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }

  static async create(data) {
    const {
      name, contact_person, email, phone, address, city, country, created_by
    } = data;
    const [result] = await pool.execute(
      `INSERT INTO suppliers 
       (name, contact_person, email, phone, address, city, country, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, contact_person, email, phone, address, city,
       country || 'Sri Lanka', created_by]
    );
    return { id: result.insertId, ...data };
  }

  static async update(id, data) {
    const {
      name, contact_person, email, phone, address, city, country, status
    } = data;
    await pool.execute(
      `UPDATE suppliers SET 
        name = ?, contact_person = ?, email = ?, phone = ?,
        address = ?, city = ?, country = ?, status = ?
       WHERE id = ?`,
      [name, contact_person, email, phone, address, city,
       country || 'Sri Lanka', status || 'active', id]
    );
    return this.findById(id);
  }

  static async delete(id) {
    await pool.execute('DELETE FROM suppliers WHERE id = ?', [id]);
  }
}

module.exports = Supplier;