// src/pages/Orders.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';
import { useNotification } from '../context/NotificationContext';
import { PurchaseOrderList, SalesOrderList } from '../components/orders';
import './Orders.css';

const Orders = () => {
  const navigate = useNavigate();
  const { success, error } = useNotification();
  const [activeTab, setActiveTab] = useState('purchase');

  const {
    purchaseOrders = [],
    salesOrders = [],
    loadPurchaseOrders,
    loadSalesOrders,
    deletePurchaseOrder,
    deleteSalesOrder,
  } = useOrder();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        await Promise.all([loadPurchaseOrders(), loadSalesOrders()]);
      } catch (err) {
        error('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [loadPurchaseOrders, loadSalesOrders, error]);

  const handleDeletePurchase = async (order) => {
    if (!window.confirm(`Delete purchase order ${order.order_number || order.orderNumber}?`)) return;
    try {
      await deletePurchaseOrder(order.id);
      success('Purchase order deleted!');
    } catch (err) {
      error('Failed to delete order');
    }
  };

  const handleDeleteSales = async (order) => {
    if (!window.confirm(`Delete sales order ${order.order_number || order.orderNumber}?`)) return;
    try {
      await deleteSalesOrder(order.id);
      success('Sales order deleted!');
    } catch (err) {
      error('Failed to delete order');
    }
  };

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader-spinner"></div>
        <p>Loading orders...</p>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="page-header">
        <div>
          <h1>🛒 Orders</h1>
          <p>Manage your purchase and sales orders</p>
        </div>
      </div>

      {/* Tabs + New Buttons */}
      <div className="orders-tabs-bar">
        <div className="orders-tabs">
          <button
            className={`tab-btn ${activeTab === 'purchase' ? 'active' : ''}`}
            onClick={() => setActiveTab('purchase')}
          >
            📦 Purchase Orders
            <span className="tab-count">{purchaseOrders?.length || 0}</span>
          </button>
          <button
            className={`tab-btn ${activeTab === 'sales' ? 'active' : ''}`}
            onClick={() => setActiveTab('sales')}
          >
            💰 Sales Orders
            <span className="tab-count">{salesOrders?.length || 0}</span>
          </button>
        </div>

        {/* ✅ New Order buttons */}
        {activeTab === 'purchase' && (
          <button
            className="btn-new"
            onClick={() => navigate('/orders/purchase')}
          >
            + New Purchase Order
          </button>
        )}
        {activeTab === 'sales' && (
          <button
            className="btn-new"
            onClick={() => navigate('/orders/sales')}
          >
            + New Sales Order
          </button>
        )}
      </div>

      {activeTab === 'purchase' && (
        <div className="orders-section">
          <PurchaseOrderList
            orders={purchaseOrders || []}
            onDelete={handleDeletePurchase}
            onView={(order) => navigate(`/orders/purchase/${order.id}`)}
            onEdit={(order) => navigate(`/orders/purchase/edit/${order.id}`)}
          />
        </div>
      )}

      {activeTab === 'sales' && (
        <div className="orders-section">
          <SalesOrderList
            orders={salesOrders || []}
            onDelete={handleDeleteSales}
            onView={(order) => navigate(`/orders/sales/${order.id}`)}
            onEdit={(order) => navigate(`/orders/sales/edit/${order.id}`)}
          />
        </div>
      )}
    </div>
  );
};

export default Orders;