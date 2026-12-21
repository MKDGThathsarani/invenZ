// src/controllers/dashboardController.js
const { pool } = require('../config/database');

// GET /api/dashboard/stats
const getDashboardStats = async (req, res) => {
  try {
    // Basic counts
    const [productStats] = await pool.execute(`
      SELECT
        COUNT(*) AS totalProducts,
        COALESCE(SUM(current_stock), 0) AS totalStock,
        COALESCE(SUM(current_stock * selling_price), 0) AS totalStockValue,
        SUM(CASE WHEN current_stock <= min_stock AND current_stock > 0 THEN 1 ELSE 0 END) AS lowStockCount,
        SUM(CASE WHEN current_stock = 0 THEN 1 ELSE 0 END) AS outOfStockCount
      FROM products
      WHERE status = 'active'
    `);

    const [supplierStats] = await pool.execute(`
      SELECT COUNT(*) AS totalSuppliers FROM suppliers WHERE status = 'active'
    `);

    const [categoryStats] = await pool.execute(`
      SELECT COUNT(*) AS totalCategories FROM categories
    `);

    // Sales stats (today, this month, total)
    const [todaySales] = await pool.execute(`
      SELECT COUNT(*) AS count, COALESCE(SUM(total_amount), 0) AS amount
      FROM sales_orders
      WHERE DATE(order_date) = CURDATE() AND status = 'completed'
    `);

    const [monthSales] = await pool.execute(`
      SELECT COUNT(*) AS count, COALESCE(SUM(total_amount), 0) AS amount
      FROM sales_orders
      WHERE MONTH(order_date) = MONTH(CURDATE())
        AND YEAR(order_date) = YEAR(CURDATE())
        AND status = 'completed'
    `);

    const [totalSales] = await pool.execute(`
      SELECT COUNT(*) AS count, COALESCE(SUM(total_amount), 0) AS amount
      FROM sales_orders
      WHERE status = 'completed'
    `);

    // Purchase stats
    const [purchaseStats] = await pool.execute(`
      SELECT COUNT(*) AS count, COALESCE(SUM(total_amount), 0) AS amount
      FROM purchase_orders
      WHERE status = 'received'
    `);

    // Recent orders (last 5 sales + purchase)
    const [recentSalesOrders] = await pool.execute(`
      SELECT id, order_number, customer_name AS name, total_amount, status, order_date, created_at
      FROM sales_orders
      ORDER BY created_at DESC LIMIT 5
    `);

    const [recentPurchaseOrders] = await pool.execute(`
      SELECT po.id, po.order_number, s.name AS name, po.total_amount, po.status, po.order_date, po.created_at
      FROM purchase_orders po
      LEFT JOIN suppliers s ON po.supplier_id = s.id
      ORDER BY po.created_at DESC LIMIT 5
    `);

    // Recent movements
    const [recentMovements] = await pool.execute(`
      SELECT sm.id, sm.movement_type, sm.quantity, sm.previous_stock, sm.new_stock,
             sm.created_at, p.name AS product_name
      FROM stock_movements sm
      LEFT JOIN products p ON sm.product_id = p.id
      ORDER BY sm.created_at DESC LIMIT 10
    `);

    // Low stock products
    const [lowStockProducts] = await pool.execute(`
      SELECT id, name, sku, current_stock, min_stock
      FROM products
      WHERE current_stock <= min_stock AND status = 'active'
      ORDER BY current_stock ASC LIMIT 10
    `);

    // Category breakdown
    const [categoryBreakdown] = await pool.execute(`
      SELECT category, COUNT(*) AS count, COALESCE(SUM(current_stock), 0) AS totalStock
      FROM products
      WHERE status = 'active' AND category IS NOT NULL
      GROUP BY category
      ORDER BY count DESC
    `);

    // Monthly sales (last 6 months) for chart
    const [monthlySales] = await pool.execute(`
      SELECT
        DATE_FORMAT(order_date, '%Y-%m') AS month,
        COUNT(*) AS count,
        COALESCE(SUM(total_amount), 0) AS amount
      FROM sales_orders
      WHERE status = 'completed'
        AND order_date >= DATE_SUB(CURDATE(), INTERVAL 6 MONTH)
      GROUP BY DATE_FORMAT(order_date, '%Y-%m')
      ORDER BY month ASC
    `);

    // Profit estimation (sales - purchase cost)
    const [profitStats] = await pool.execute(`
      SELECT
        COALESCE(SUM(soi.quantity * (soi.unit_price - p.purchase_price)), 0) AS estimatedProfit
      FROM sales_order_items soi
      JOIN sales_orders so ON soi.sales_order_id = so.id
      JOIN products p ON soi.product_id = p.id
      WHERE so.status = 'completed'
    `);

    res.json({
      products: productStats[0],
      suppliers: supplierStats[0],
      categories: categoryStats[0],
      sales: {
        today: todaySales[0],
        thisMonth: monthSales[0],
        total: totalSales[0]
      },
      purchases: purchaseStats[0],
      profit: profitStats[0],
      recentSalesOrders,
      recentPurchaseOrders,
      recentMovements,
      lowStockProducts,
      categoryBreakdown,
      monthlySales
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ message: 'Failed to get dashboard stats' });
  }
};

module.exports = { getDashboardStats };