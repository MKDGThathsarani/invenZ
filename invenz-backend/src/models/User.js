// src/models/User.js
const { pool } = require('../config/database');

class User {
  static async create(userData) {
    const { name, email, password, role = 'staff' } = userData;
    const [result] = await pool.execute(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, password, role]
    );
    return { id: result.insertId, name, email, role };
  }

  static async findByEmail(email) {
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return rows[0] || null;
  }

  static async findById(id) {
    const [rows] = await pool.execute(
      'SELECT id, name, email, role, is_active, last_login, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }

  // 🆕 Update last login timestamp
  static async updateLastLogin(id) {
    await pool.execute(
      'UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = ?',
      [id]
    );
  }

  // 🆕 Get all users (for admin user management)
  static async findAll() {
    const [rows] = await pool.execute(
      'SELECT id, name, email, role, is_active, last_login, created_at FROM users ORDER BY created_at DESC'
    );
    return rows;
  }

  // 🆕 Update user status (activate/deactivate)
  static async updateStatus(id, isActive) {
    await pool.execute(
      'UPDATE users SET is_active = ? WHERE id = ?',
      [isActive, id]
    );
  }

  // 🆕 Update user role (admin only)
  static async updateRole(id, role) {
    await pool.execute(
      'UPDATE users SET role = ? WHERE id = ?',
      [role, id]
    );
  }
}

module.exports = User;