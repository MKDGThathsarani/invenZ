-- ============================================================
-- InvenZ Inventory Management System
-- Complete Database Schema (With Real Password Hashes)
-- Database: invenz_db
-- ============================================================

-- Fresh start (backup එකක් තියෙනවා නම් පමණක් run කරන්න!)
DROP DATABASE IF EXISTS invenz_db;
CREATE DATABASE invenz_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE invenz_db;

-- ============================================================
-- 1. USERS
-- ============================================================
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'manager', 'staff') NOT NULL DEFAULT 'staff',
  is_active BOOLEAN DEFAULT TRUE,
  last_login TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_users_email (email),
  INDEX idx_users_role (role)
);

-- ============================================================
-- 2. CATEGORIES
-- ============================================================
CREATE TABLE categories (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================================
-- 3. SUPPLIERS
-- ============================================================
CREATE TABLE suppliers (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(200) NOT NULL,
  contact_person VARCHAR(100),
  email VARCHAR(100),
  phone VARCHAR(20),
  address TEXT,
  city VARCHAR(100),
  country VARCHAR(100) DEFAULT 'Sri Lanka',
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_suppliers_name (name),
  INDEX idx_suppliers_status (status)
);

-- ============================================================
-- 4. PRODUCTS
-- ============================================================
CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(200) NOT NULL,
  sku VARCHAR(50) UNIQUE NOT NULL,
  category VARCHAR(100),
  supplier VARCHAR(200),
  supplier_id INT,
  description TEXT,
  purchase_price DECIMAL(10,2) DEFAULT 0,
  selling_price DECIMAL(10,2) DEFAULT 0,
  current_stock INT DEFAULT 0,
  min_stock INT DEFAULT 5,
  max_stock INT DEFAULT 100,
  unit VARCHAR(20) DEFAULT 'pcs',
  status ENUM('active', 'inactive', 'discontinued') DEFAULT 'active',
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (supplier_id) REFERENCES suppliers(id) ON DELETE SET NULL,
  INDEX idx_products_sku (sku),
  INDEX idx_products_category (category),
  INDEX idx_products_supplier (supplier_id),
  INDEX idx_products_status (status)
);

-- ============================================================
-- 5. PURCHASE ORDERS
-- ============================================================
CREATE TABLE purchase_orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_number VARCHAR(50) UNIQUE NOT NULL,
  supplier_id INT,
  order_date DATE NOT NULL,
  expected_date DATE,
  status ENUM('pending', 'approved', 'received', 'cancelled') DEFAULT 'pending',
  total_amount DECIMAL(12,2) DEFAULT 0,
  notes TEXT,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (supplier_id) REFERENCES suppliers(id) ON DELETE SET NULL,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_po_supplier (supplier_id),
  INDEX idx_po_status (status),
  INDEX idx_po_date (order_date)
);

-- ============================================================
-- 6. PURCHASE ORDER ITEMS
-- ============================================================
CREATE TABLE purchase_order_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  purchase_order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(12,2) NOT NULL,
  received_quantity INT DEFAULT 0,
  FOREIGN KEY (purchase_order_id) REFERENCES purchase_orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT,
  INDEX idx_poi_order (purchase_order_id),
  INDEX idx_poi_product (product_id)
);

-- ============================================================
-- 7. SALES ORDERS
-- ============================================================
CREATE TABLE sales_orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_number VARCHAR(50) UNIQUE NOT NULL,
  customer_name VARCHAR(200) NOT NULL,
  customer_email VARCHAR(100),
  customer_phone VARCHAR(20),
  order_date DATE NOT NULL,
  status ENUM('pending', 'completed', 'cancelled') DEFAULT 'pending',
  total_amount DECIMAL(12,2) DEFAULT 0,
  notes TEXT,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_so_status (status),
  INDEX idx_so_date (order_date)
);

-- ============================================================
-- 8. SALES ORDER ITEMS
-- ============================================================
CREATE TABLE sales_order_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  sales_order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(12,2) NOT NULL,
  FOREIGN KEY (sales_order_id) REFERENCES sales_orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT,
  INDEX idx_soi_order (sales_order_id),
  INDEX idx_soi_product (product_id)
);

-- ============================================================
-- 9. STOCK MOVEMENTS
-- ============================================================
CREATE TABLE stock_movements (
  id INT PRIMARY KEY AUTO_INCREMENT,
  product_id INT NOT NULL,
  movement_type ENUM('in', 'out', 'adjustment') NOT NULL,
  quantity INT NOT NULL,
  previous_stock INT NOT NULL,
  new_stock INT NOT NULL,
  reference_type ENUM('purchase_order', 'sales_order', 'adjustment', 'manual') DEFAULT 'manual',
  reference_id INT,
  notes TEXT,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_sm_product (product_id),
  INDEX idx_sm_type (movement_type),
  INDEX idx_sm_created (created_at),
  INDEX idx_sm_reference (reference_type, reference_id)
);

-- ============================================================
-- 10. STOCK ADJUSTMENTS
-- ============================================================
CREATE TABLE stock_adjustments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  product_id INT NOT NULL,
  adjustment_type ENUM('increase', 'decrease') NOT NULL,
  quantity INT NOT NULL,
  reason VARCHAR(255),
  notes TEXT,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_sa_product (product_id),
  INDEX idx_sa_created (created_at)
);

-- ============================================================
-- 11. NOTIFICATIONS
-- ============================================================
CREATE TABLE notifications (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  type ENUM('low_stock', 'out_of_stock', 'order', 'system') NOT NULL,
  title VARCHAR(200) NOT NULL,
  message TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_notif_user (user_id),
  INDEX idx_notif_read (is_read)
);

-- ============================================================
-- 12. AUDIT LOGS
-- ============================================================
CREATE TABLE audit_logs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  action ENUM('create', 'update', 'delete', 'login', 'logout') NOT NULL,
  entity_type VARCHAR(50) NOT NULL,
  entity_id INT,
  old_values JSON,
  new_values JSON,
  ip_address VARCHAR(45),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_audit_user (user_id),
  INDEX idx_audit_entity (entity_type, entity_id),
  INDEX idx_audit_created (created_at)
);

-- ============================================================
-- VIEW: product_list
-- ============================================================
CREATE OR REPLACE VIEW product_list AS
SELECT 
  p.*,
  u.name AS created_by_name,
  u.email AS created_by_email,
  s.name AS supplier_name,
  s.contact_person AS supplier_contact
FROM products p
LEFT JOIN users u ON p.created_by = u.id
LEFT JOIN suppliers s ON p.supplier_id = s.id;

-- ============================================================
-- SEED DATA (REAL HASHES INSERTED)
-- Passwords: Admin@123, Manager@123, Staff@123
-- ============================================================

INSERT INTO users (name, email, password, role) VALUES
('Admin User',   'admin@invenz.com',   '$2a$10$gxiytr9GqeDbh5tKNRptwO0jbPNX/Vo/1ku4SWsmAp20NOyFxr6Cu', 'admin'),
('Manager User', 'manager@invenz.com', '$2a$10$9.62CKNDEwT5sw2FH4zcL.z465wcv1h4yGUJ0PIl1d9cp9eLZskeG', 'manager'),
('Staff User',   'staff@invenz.com',   '$2a$10$oMXlrb3YCpO01Cc3k7KsxOYs2sToqrquFS81RDlPT3qdMOe9RsgPO', 'staff');

-- ============================================================
-- DEMO CATEGORIES
-- ============================================================
INSERT INTO categories (name, description) VALUES
('Electronics',   'Electronic devices and accessories'),
('Food',          'Food and grocery items'),
('Clothing',      'Apparel and fashion items'),
('Books',         'Books and stationery'),
('Home & Garden', 'Home and garden products');

-- ============================================================
-- DEMO SUPPLIERS
-- ============================================================
INSERT INTO suppliers (name, contact_person, email, phone, address, city, created_by) VALUES
('Tech Distributors Ltd', 'Kamal Perera',  'kamal@techdist.lk',   '0112345678', '123 Main St, Colombo 01', 'Colombo', 1),
('Food Supply Co.',       'Nimal Silva',   'nimal@foodsupply.lk', '0113456789', '45 Market Rd, Kandy',     'Kandy',   1),
('Book World',            'Saman Fernando','saman@bookworld.lk',  '0114567890', '78 Library Ave, Galle',   'Galle',   1);

-- ============================================================
-- DEMO PRODUCTS
-- ============================================================
INSERT INTO products 
(name, sku, category, supplier, supplier_id, description, purchase_price, selling_price, current_stock, min_stock, max_stock, unit, created_by) VALUES
('Laptop',           'LAP-001', 'Electronics', 'Tech Distributors Ltd', 1, 'High-performance laptop for professionals.', 85000.00, 95000.00, 45,  5,  100, 'pcs', 1),
('Wireless Mouse',   'MOU-001', 'Electronics', 'Tech Distributors Ltd', 1, 'Ergonomic wireless mouse.',                  2500.00,  3500.00,  120, 10, 200, 'pcs', 1),
('Organic Rice',     'RIC-001', 'Food',        'Food Supply Co.',       2, 'Premium organic rice 5kg pack.',             850.00,   1200.00,  3,   10, 50,  'kg',  1),
('Gaming Keyboard',  'KEY-001', 'Electronics', 'Tech Distributors Ltd', 1, 'Mechanical gaming keyboard.',                12000.00, 15000.00, 25,  5,  80,  'pcs', 1),
('Notebook',         'NB-001',  'Books',       'Book World',            3, 'Premium quality notebook 200 pages.',        250.00,   350.00,   150, 20, 300, 'pcs', 1),
('T-Shirt',          'TS-001',  'Clothing',    NULL,                    NULL, 'Cotton t-shirt, size M.',                 800.00,   1200.00,  60,  10, 150, 'pcs', 1);

-- ============================================================
-- VERIFY QUERIES
-- ============================================================
SELECT '=== TABLES ===' AS '';
SHOW TABLES;

SELECT '=== USERS ===' AS '';
SELECT id, name, email, role, is_active FROM users;

SELECT '=== CATEGORIES ===' AS '';
SELECT * FROM categories;

SELECT '=== SUPPLIERS ===' AS '';
SELECT id, name, contact_person, status FROM suppliers;

SELECT '=== PRODUCTS ===' AS '';
SELECT id, name, sku, category, supplier_id, current_stock FROM products;

SELECT '=== PRODUCT_LIST VIEW ===' AS '';
SELECT id, name, supplier_name, created_by_name FROM product_list;