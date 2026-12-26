// src/pages/EditPurchaseOrder.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';
import { useSupplier } from '../context/SupplierContext';
import { useProduct } from '../context/ProductContext';
import { useNotification } from '../context/NotificationContext';
import PurchaseOrderForm from '../components/orders/PurchaseOrderForm';
import { supplierService } from '../services';
import './EditProduct.css';

const EditPurchaseOrder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getPurchaseOrder, updatePurchaseOrder } = useOrder();
  const { suppliers: suppliersFromContext = [] } = useSupplier();
  const { products = [], loadProducts } = useProduct();
  const { error } = useNotification();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [suppliers, setSuppliers] = useState(suppliersFromContext);

  // ✅ Load suppliers (fallback)
  useEffect(() => {
    if (suppliersFromContext && suppliersFromContext.length > 0) {
      setSuppliers(suppliersFromContext);
    } else {
      supplierService.getSuppliers()
        .then(data => setSuppliers(data || []))
        .catch(err => console.error('Load suppliers error:', err));
    }
  }, [suppliersFromContext]);

  // ✅ Load order + products
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        await loadProducts();
        const data = await getPurchaseOrder(id);
        setOrder(data);
      } catch (err) {
        console.error('Load purchase order error:', err);
        error('Failed to load purchase order');
        navigate('/orders/purchase');
      } finally {
        setLoading(false);
      }
    };
    if (id) loadData();
  }, [id, getPurchaseOrder, loadProducts, error, navigate]);

  const handleSubmit = async (data) => {
    try {
      const orderData = {
        supplier_id: data.supplierId,
        order_date: data.orderDate,
        expected_date: data.expectedDelivery || null,
        notes: data.notes || '',
        status: data.status || 'pending',
        items: data.items.map(item => ({
          product_id: item.productId,
          quantity: parseInt(item.quantity) || 0,
          unit_price: parseFloat(item.unitPrice) || 0
        }))
      };

      await updatePurchaseOrder(id, orderData);
      // ✅ OrderContext එකෙන් success message එන නිසා මෙතන call කරන්න එපා
      navigate('/orders/purchase');
    } catch (err) {
      error(err.message || 'Failed to update purchase order');
    }
  };

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader-spinner"></div>
        <p>Loading purchase order...</p>
      </div>
    );
  }

  if (!order) {
    return <div className="loader-container"><p>Purchase order not found</p></div>;
  }

  // ✅ Map backend data → form expected fields
  const initialData = {
    supplierId: order.supplier_id || '',
    orderDate: order.order_date ? new Date(order.order_date).toISOString().split('T')[0] : '',
    expectedDelivery: order.expected_date ? new Date(order.expected_date).toISOString().split('T')[0] : '',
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
        <h1>✏️ Edit Purchase Order</h1>
        <p>Update purchase order details</p>
      </div>

      <PurchaseOrderForm
        initialData={initialData}
        suppliers={suppliers}
        products={products}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/orders/purchase')}
      />
    </div>
  );
};

export default EditPurchaseOrder;