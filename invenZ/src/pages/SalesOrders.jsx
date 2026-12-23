// src/pages/SalesOrders.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';
import { useProduct } from '../context/ProductContext';
import { useNotification } from '../context/NotificationContext';
import { SalesOrderList } from '../components/orders';
import SalesOrderForm from '../components/orders/SalesOrderForm';
import './SalesOrders.css';

const SalesOrders = () => {
  const navigate = useNavigate();
  const {
    salesOrders = [],
    loadSalesOrders,
    createSalesOrder,
    deleteSalesOrder
  } = useOrder();
  const { products = [], loadProducts } = useProduct();  // ✅ loadProducts
  const { success, error } = useNotification();
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        await Promise.all([
          loadSalesOrders(),
          loadProducts(),  // ✅ Products load
        ]);
      } catch (err) {
        console.error('Load data error:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [loadSalesOrders, loadProducts]);

  const handleCreate = async (formData) => {
    try {
      const orderData = {
        customer_name: formData.customerName,
        customer_email: formData.customerEmail || '',
        customer_phone: formData.customerPhone || '',
        order_date: formData.orderDate,
        notes: formData.notes || '',
        items: formData.items.map(item => ({
          product_id: item.productId,
          quantity: parseInt(item.quantity) || 0,
          unit_price: parseFloat(item.unitPrice) || 0
        }))
      };

      await createSalesOrder(orderData);
      // ✅ Duplicate fix: OrderContext එකෙන් success message එන නිසා මෙතන call කරන්න එපා
      setShowForm(false);
    } catch (err) {
      error(err.message || 'Failed to create sales order');
    }
  };

  const handleDelete = async (order) => {
    if (!window.confirm(`Delete sales order ${order.order_number || order.orderNumber}?`)) return;
    try {
      await deleteSalesOrder(order.id);
      // ✅ Duplicate fix: OrderContext එකෙන් success message එන නිසා මෙතන call කරන්න එපා
    } catch (err) {
      error('Failed to delete order');
    }
  };

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader-spinner"></div>
        <p>Loading sales orders...</p>
      </div>
    );
  }

  return (
    <div className="sales-orders-page">
      <div className="page-header">
        <div>
          <h1>💰 Sales Orders</h1>
          <p>Manage your sales orders</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          + New Sales Order
        </button>
      </div>

      {showForm && (
        <div className="form-modal-overlay">
          <div className="form-modal">
            <SalesOrderForm
              products={products || []}
              onSubmit={handleCreate}
              onCancel={() => setShowForm(false)}
            />
          </div>
        </div>
      )}

      <SalesOrderList
        orders={salesOrders || []}
        onDelete={handleDelete}
        onView={(order) => navigate(`/orders/sales/${order.id}`)}
        onEdit={(order) => navigate(`/orders/sales/edit/${order.id}`)}
      />
    </div>
  );
};

export default SalesOrders;