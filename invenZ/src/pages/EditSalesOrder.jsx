// src/pages/EditSalesOrder.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';
import { useProduct } from '../context/ProductContext';
import { useNotification } from '../context/NotificationContext';
import SalesOrderForm from '../components/orders/SalesOrderForm';
import './EditProduct.css';

const EditSalesOrder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getSalesOrder, updateSalesOrder } = useOrder();
  const { products = [], loadProducts } = useProduct();
  const { error } = useNotification();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        await loadProducts();
        const data = await getSalesOrder(id);
        setOrder(data);
      } catch (err) {
        console.error('Load sales order error:', err);
        error('Failed to load sales order');
        navigate('/orders/sales');
      } finally {
        setLoading(false);
      }
    };
    if (id) loadData();
  }, [id, getSalesOrder, loadProducts, error, navigate]);

  const handleSubmit = async (data) => {
    try {
      const orderData = {
        customer_name: data.customerName,
        customer_email: data.customerEmail || '',
        customer_phone: data.customerPhone || '',
        order_date: data.orderDate,
        notes: data.notes || '',
        items: data.items.map(item => ({
          product_id: item.productId,
          quantity: parseInt(item.quantity) || 0,
          unit_price: parseFloat(item.unitPrice) || 0
        }))
      };

      await updateSalesOrder(id, orderData);
      // ✅ OrderContext එකෙන් success message එන නිසා මෙතන call කරන්න එපා
      navigate('/orders/sales');
    } catch (err) {
      error(err.message || 'Failed to update sales order');
    }
  };

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader-spinner"></div>
        <p>Loading sales order...</p>
      </div>
    );
  }

  if (!order) {
    return <div className="loader-container"><p>Sales order not found</p></div>;
  }

  // ✅ Map backend data → form expected fields
  const initialData = {
    customerName: order.customer_name || '',
    customerEmail: order.customer_email || '',
    customerPhone: order.customer_phone || '',
    orderDate: order.order_date ? new Date(order.order_date).toISOString().split('T')[0] : '',
    items: (order.items || []).map(item => ({
      productId: item.product_id,
      quantity: item.quantity,
      unitPrice: item.unit_price,
      total: item.total_price
    })),
    notes: order.notes || '',
    status: order.status || 'pending'
  };

  return (
    <div className="edit-product-page">
      <div className="page-header">
        <h1>✏️ Edit Sales Order</h1>
        <p>Update sales order details</p>
      </div>

      <SalesOrderForm
        initialData={initialData}
        products={products}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/orders/sales')}
      />
    </div>
  );
};

export default EditSalesOrder;