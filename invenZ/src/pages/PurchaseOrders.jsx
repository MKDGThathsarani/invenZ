// src/pages/PurchaseOrders.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';
import { useSupplier } from '../context/SupplierContext';
import { useProduct } from '../context/ProductContext';
import { useNotification } from '../context/NotificationContext';
import { PurchaseOrderList } from '../components/orders';
import PurchaseOrderForm from '../components/orders/PurchaseOrderForm';
import './PurchaseOrders.css';

const PurchaseOrders = () => {
  const navigate = useNavigate();
  const {
    purchaseOrders = [],
    loadPurchaseOrders,
    createPurchaseOrder,
    deletePurchaseOrder
  } = useOrder();
  const { suppliers = [], loadSuppliers } = useSupplier();
  const { products = [], loadProducts } = useProduct();
  const { success, error } = useNotification();
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  // ✅ Load data when component mounts
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        await Promise.all([
          loadPurchaseOrders(),
          loadSuppliers(),
          loadProducts(),
        ]);
      } catch (err) {
        console.error('Load data error:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [loadPurchaseOrders, loadSuppliers, loadProducts]);

  // ✅ Debug: suppliers array එකේ data තියෙනවද බලන්න
  useEffect(() => {
    console.log('PurchaseOrders - suppliers:', suppliers?.length || 0, suppliers);
    console.log('PurchaseOrders - products:', products?.length || 0);
  }, [suppliers, products]);

  const handleCreate = async (formData) => {
    try {
      const orderData = {
        supplier_id: formData.supplierId,
        order_date: formData.orderDate,
        expected_date: formData.expectedDelivery || null,
        notes: formData.notes || '',
        items: formData.items.map(item => ({
          product_id: item.productId,
          quantity: parseInt(item.quantity) || 0,
          unit_price: parseFloat(item.unitPrice) || 0
        }))
      };

      await createPurchaseOrder(orderData);
      // ✅ Duplicate notification fix: OrderContext එකෙන් success message එන නිසා මෙතන call කරන්න එපා
      setShowForm(false);
    } catch (err) {
      error(err.message || 'Failed to create purchase order');
    }
  };

  const handleDelete = async (order) => {
    if (!window.confirm(`Delete purchase order ${order.order_number || order.orderNumber}?`)) return;
    try {
      await deletePurchaseOrder(order.id);
    } catch (err) {
      error('Failed to delete order');
    }
  };

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader-spinner"></div>
        <p>Loading purchase orders...</p>
      </div>
    );
  }

  return (
    <div className="purchase-orders-page">
      <div className="page-header">
        <div>
          <h1>📦 Purchase Orders</h1>
          <p>Manage your purchase orders</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          + New Purchase Order
        </button>
      </div>

      {showForm && (
        <div className="form-modal-overlay">
          <div className="form-modal">
            <PurchaseOrderForm
              suppliers={suppliers || []}
              products={products || []}
              onSubmit={handleCreate}
              onCancel={() => setShowForm(false)}
            />
          </div>
        </div>
      )}

      <PurchaseOrderList
        orders={purchaseOrders || []}
        onDelete={handleDelete}
        onView={(order) => navigate(`/orders/purchase/${order.id}`)}
        onEdit={(order) => navigate(`/orders/purchase/edit/${order.id}`)}
      />
    </div>
  );
};

export default PurchaseOrders;