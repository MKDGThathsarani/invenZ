// src/controllers/reportController.js
const { pool } = require('../config/database');

// GET /api/reports/sales?from=&to=
const getSalesReport = async (req, res) => {
  try {
    const { from, to } = req.query;
    let sql = `
      SELECT so.*, u.name AS created_by_name,
             (SELECT COUNT(*) FROM sales_order_items WHERE sales_order_id = so.id) AS item_count
      FROM sales_orders so
      LEFT JOIN users u ON so.created_by = u.id
      WHERE 1=1
    `;
    const params = [];
    if (from) { sql += ' AND so.order_date >= ?'; params.push(from); }
    if (to) { sql += ' AND so.order_date <= ?'; params.push(to); }
    sql += ' ORDER BY so.order_date DESC';

    const [orders] = await pool.query(sql, params);

    // Summary
    const [summary] = await pool.execute(`
      SELECT
        COUNT(*) AS totalOrders,
        COALESCE(SUM(CASE WHEN status = 'completed' THEN total_amount ELSE 0 END), 0) AS totalRevenue,
        COALESCE(SUM(CASE WHEN status = 'pending' THEN total_amount ELSE 0 END), 0) AS pendingRevenue,
        COALESCE(SUM(CASE WHEN status = 'cancelled' THEN total_amount ELSE 0 END), 0) AS cancelledRevenue
      FROM sales_orders
      ${from ? 'WHERE order_date >= ?' : ''}
      ${from && to ? 'AND order_date <= ?' : ''}
    `, [...(from ? [from] : []), ...(from && to ? [to] : [])]);

    res.json({ orders, summary: summary[0], count: orders.length });
  } catch (error) {
    console.error('Sales report error:', error);
    res.status(500).json({ message: 'Failed to get sales report' });
  }
};

// GET /api/reports/stock
const getStockReport = async (req, res) => {
  try {
    const [products] = await pool.execute(`
      SELECT p.*, s.name AS supplier_name,
             (p.current_stock * p.selling_price) AS stock_value
      FROM products p
      LEFT JOIN suppliers s ON p.supplier_id = s.id
      ORDER BY p.name ASC
    `);

    const [summary] = await pool.execute(`
      SELECT
        COUNT(*) AS totalProducts,
        COALESCE(SUM(current_stock), 0) AS totalStock,
        COALESCE(SUM(current_stock * purchase_price), 0) AS totalCostValue,
        COALESCE(SUM(current_stock * selling_price), 0) AS totalRetailValue
      FROM products
    `);

    res.json({ products, summary: summary[0], count: products.length });
  } catch (error) {
    console.error('Stock report error:', error);
    res.status(500).json({ message: 'Failed to get stock report' });
  }
};

// GET /api/reports/suppliers
const getSupplierReport = async (req, res) => {
  try {
    const [suppliers] = await pool.execute(`
      SELECT s.*,
             (SELECT COUNT(*) FROM products WHERE supplier_id = s.id) AS product_count,
             (SELECT COALESCE(SUM(total_amount), 0) FROM purchase_orders WHERE supplier_id = s.id AND status = 'received') AS total_purchases
      FROM suppliers s
      ORDER BY s.name ASC
    `);

    const [summary] = await pool.execute(`
      SELECT
        COUNT(*) AS totalSuppliers,
        SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) AS activeSuppliers
      FROM suppliers
    `);

    res.json({ suppliers, summary: summary[0], count: suppliers.length });
  } catch (error) {
    console.error('Supplier report error:', error);
    res.status(500).json({ message: 'Failed to get supplier report' });
  }
};

// GET /api/reports/profit?from=&to=
const getProfitReport = async (req, res) => {
  try {
    const { from, to } = req.query;
    let sql = `
      SELECT
        p.id AS product_id,
        p.name AS product_name,
        p.sku,
        COALESCE(SUM(soi.quantity), 0) AS total_quantity_sold,
        COALESCE(SUM(soi.total_price), 0) AS total_revenue,
        COALESCE(SUM(soi.quantity * p.purchase_price), 0) AS total_cost,
        COALESCE(SUM(soi.total_price - (soi.quantity * p.purchase_price)), 0) AS profit
      FROM sales_order_items soi
      JOIN sales_orders so ON soi.sales_order_id = so.id
      JOIN products p ON soi.product_id = p.id
      WHERE so.status = 'completed'
    `;
    const params = [];
    if (from) { sql += ' AND so.order_date >= ?'; params.push(from); }
    if (to) { sql += ' AND so.order_date <= ?'; params.push(to); }
    sql += ' GROUP BY p.id ORDER BY profit DESC';

    const [products] = await pool.query(sql, params);

    const totalRevenue = products.reduce((sum, p) => sum + parseFloat(p.total_revenue), 0);
    const totalCost = products.reduce((sum, p) => sum + parseFloat(p.total_cost), 0);
    const totalProfit = products.reduce((sum, p) => sum + parseFloat(p.profit), 0);

    res.json({
      products,
      summary: {
        totalRevenue,
        totalCost,
        totalProfit,
        profitMargin: totalRevenue > 0 ? ((totalProfit / totalRevenue) * 100).toFixed(2) : 0
      },
      count: products.length
    });
  } catch (error) {
    console.error('Profit report error:', error);
    res.status(500).json({ message: 'Failed to get profit report' });
  }
};

module.exports = {
  getSalesReport,
  getStockReport,
  getSupplierReport,
  getProfitReport
};