// src/components/orders/PurchaseOrderForm.jsx
import React, { useState, useEffect } from 'react';
import { supplierService } from '../../services';
import { productService } from '../../services';
import './PurchaseOrderForm.css';

const PurchaseOrderForm = ({ 
  initialData = null, 
  onSubmit, 
  onCancel,
  suppliers: suppliersProp = [],
  products: productsProp = []
}) => {
  // ✅ Fallback: if props are empty, load directly from service
  const [suppliers, setSuppliers] = useState(suppliersProp);
  const [products, setProducts] = useState(productsProp);

  useEffect(() => {
    if (suppliersProp && suppliersProp.length > 0) {
      setSuppliers(suppliersProp);
    } else {
      supplierService.getSuppliers().then(data => {
        console.log('Fallback suppliers loaded:', data?.length || 0);
        setSuppliers(data || []);
      }).catch(err => {
        console.error('Fallback suppliers error:', err);
      });
    }
  }, [suppliersProp]);

  useEffect(() => {
    if (productsProp && productsProp.length > 0) {
      setProducts(productsProp);
    } else {
      productService.getProducts().then(data => {
        console.log('Fallback products loaded:', data?.length || 0);
        setProducts(data || []);
      }).catch(err => {
        console.error('Fallback products error:', err);
      });
    }
  }, [productsProp]);

  const [formData, setFormData] = useState({
    supplierId: initialData?.supplierId || '',
    orderDate: initialData?.orderDate || new Date().toISOString().split('T')[0],
    expectedDelivery: initialData?.expectedDelivery || '',
    // ✅ Initialize unitPrice as '' instead of 0 so placeholder "0.00" shows instead of a leading 0
    items: initialData?.items || [{ productId: '', quantity: 1, unitPrice: '', total: 0 }],
    notes: initialData?.notes || '',
    status: initialData?.status || 'pending'
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...formData.items];
    updatedItems[index][field] = value;

    if (field === 'quantity' || field === 'unitPrice') {
      const qty = parseFloat(updatedItems[index].quantity) || 0;
      const price = parseFloat(updatedItems[index].unitPrice) || 0;
      updatedItems[index].total = qty * price;
    }

    setFormData(prev => ({ ...prev, items: updatedItems }));
  };

  // ✅ Unit Price input: allow only numbers + 2 decimals, select leading 0 on focus
  const handleUnitPriceChange = (index, value) => {
    if (value === '') {
      handleItemChange(index, 'unitPrice', '');
      return;
    }
    const regex = /^\d*\.?\d{0,2}$/;
    if (!regex.test(value)) return;

    // Remove leading zeros (e.g. "0200" -> "200") but keep "0." and "0.xx"
    let cleaned = value;
    if (/^0\d+/.test(cleaned)) {
      cleaned = cleaned.replace(/^0+/, '');
    }

    handleItemChange(index, 'unitPrice', cleaned);
  };

  // ✅ On blur: format to 2 decimal places (e.g. "200" -> "200.00")
  const handleUnitPriceBlur = (index) => {
    const raw = formData.items[index].unitPrice;
    if (raw === '' || raw === '.' || parseFloat(raw) === 0) {
      handleItemChange(index, 'unitPrice', '0.00');
      return;
    }
    const num = parseFloat(raw);
    if (!isNaN(num)) {
      handleItemChange(index, 'unitPrice', num.toFixed(2));
    }
  };

  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { productId: '', quantity: 1, unitPrice: '', total: 0 }]
    }));
  };

  const removeItem = (index) => {
    if (formData.items.length <= 1) return;
    const updatedItems = formData.items.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, items: updatedItems }));
  };

  const calculateTotal = () => {
    return formData.items.reduce((sum, item) => sum + (item.total || 0), 0);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.supplierId) newErrors.supplierId = 'Supplier is required';
    if (!formData.orderDate) newErrors.orderDate = 'Order date is required';
    formData.items.forEach((item, index) => {
      if (!item.productId) newErrors[`item_${index}_product`] = 'Product is required';
      if (!item.quantity || item.quantity < 1) newErrors[`item_${index}_quantity`] = 'Quantity must be at least 1';
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Ensure unitPrice is numeric before sending to backend
      const cleanedItems = formData.items.map(item => ({
        ...item,
        unitPrice: parseFloat(item.unitPrice) || 0
      }));
      onSubmit({
        ...formData,
        items: cleanedItems,
        totalAmount: calculateTotal()
      });
    }
  };

  return (
    <form className="purchase-order-form" onSubmit={handleSubmit}>
      <h3>{initialData ? '✏️ Edit Purchase Order' : '📦 New Purchase Order'}</h3>

      {/* Debug line - remove in production */}
      {process.env.NODE_ENV === 'development' && (
        <div style={{ fontSize: '10px', color: '#999', padding: '4px' }}>
          Debug: {suppliers.length} suppliers, {products.length} products
        </div>
      )}

      <div className="form-grid">
        <div className="form-group">
          <label>Supplier *</label>
          <select
            name="supplierId"
            value={formData.supplierId}
            onChange={handleChange}
            className={errors.supplierId ? 'error' : ''}
          >
            <option value="">Select Supplier</option>
            {suppliers.map(supplier => (
              <option key={supplier.id} value={supplier.id}>{supplier.name}</option>
            ))}
          </select>
          {errors.supplierId && <span className="error-text">{errors.supplierId}</span>}
        </div>

        <div className="form-group">
          <label>Order Date *</label>
          <input
            type="date"
            name="orderDate"
            value={formData.orderDate}
            onChange={handleChange}
            className={errors.orderDate ? 'error' : ''}
          />
          {errors.orderDate && <span className="error-text">{errors.orderDate}</span>}
        </div>

        <div className="form-group">
          <label>Expected Delivery</label>
          <input
            type="date"
            name="expectedDelivery"
            value={formData.expectedDelivery}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="pending">⏳ Pending</option>
            <option value="approved">✅ Approved</option>
            <option value="shipped">🚚 Shipped</option>
            <option value="received">📦 Received</option>
            <option value="cancelled">❌ Cancelled</option>
          </select>
        </div>
      </div>

      <div className="items-section">
        <div className="items-header">
          <h4>🛒 Order Items</h4>
          <button type="button" className="btn-add-item" onClick={addItem}>
            + Add Item
          </button>
        </div>

        {formData.items.map((item, index) => (
          <div key={index} className="item-row">
            <div className="item-fields">
              <div className="form-group">
                <label>Product *</label>
                <select
                  value={item.productId}
                  onChange={(e) => handleItemChange(index, 'productId', e.target.value)}
                  className={errors[`item_${index}_product`] ? 'error' : ''}
                >
                  <option value="">Select Product</option>
                  {products.map(product => (
                    <option key={product.id} value={product.id}>{product.name}</option>
                  ))}
                </select>
                {errors[`item_${index}_product`] && (
                  <span className="error-text">{errors[`item_${index}_product`]}</span>
                )}
              </div>

              <div className="form-group">
                <label>Quantity *</label>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => handleItemChange(index, 'quantity', parseInt(e.target.value) || 0)}
                  className={errors[`item_${index}_quantity`] ? 'error' : ''}
                />
                {errors[`item_${index}_quantity`] && (
                  <span className="error-text">{errors[`item_${index}_quantity`]}</span>
                )}
              </div>

              {/* ✅ Unit Price - no leading zero, auto .00 on blur */}
              <div className="form-group">
                <label>Unit Price (Rs.)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={item.unitPrice}
                  placeholder="0.00"
                  onChange={(e) => handleUnitPriceChange(index, e.target.value)}
                  onFocus={(e) => {
                    if (e.target.value === '0' || e.target.value === '0.00') {
                      e.target.select();
                    }
                  }}
                  onBlur={() => handleUnitPriceBlur(index)}
                />
              </div>

              <div className="item-total">
                <label>Total</label>
                <span>Rs. {(item.total || 0).toLocaleString()}</span>
              </div>

              <button
                type="button"
                className="btn-remove-item"
                onClick={() => removeItem(index)}
                disabled={formData.items.length <= 1}
                title={formData.items.length <= 1 ? 'Cannot remove last item' : 'Remove item'}
              >
                ✕
              </button>
            </div>
          </div>
        ))}

        <div className="order-total">
          <span>Order Total:</span>
          <span className="total-amount">Rs. {calculateTotal().toLocaleString()}</span>
        </div>
      </div>

      <div className="form-group">
        <label>Notes</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows="3"
          placeholder="Additional notes about this order..."
        />
      </div>

      <div className="form-actions">
        <button type="button" className="btn-cancel" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn-submit">
          {initialData ? 'Update Order' : 'Create Order'}
        </button>
      </div>
    </form>
  );
};

export default PurchaseOrderForm;