// src/components/products/ProductForm.jsx
import React, { useState } from 'react';
import './ProductForm.css';

const ProductForm = ({ 
  initialData = null, 
  onSubmit, 
  onCancel,
  categories = [],
  suppliers = [],
  loading = false
}) => {
  // Format helper (for initialData when editing)
  const formatPrice = (val) => {
    if (val === '' || val === null || val === undefined) return '';
    const num = parseFloat(val);
    return isNaN(num) ? '' : num.toFixed(2);
  };

  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    sku: initialData?.sku || '',
    category: initialData?.category || '',
    supplier: initialData?.supplier || '',
    description: initialData?.description || '',
    // ✅ Start EMPTY (not '0.00') so placeholder shows and no leading zero issue
    purchasePrice: initialData?.purchasePrice !== undefined && initialData?.purchasePrice !== null
      ? formatPrice(initialData.purchasePrice)
      : '',
    sellingPrice: initialData?.sellingPrice !== undefined && initialData?.sellingPrice !== null
      ? formatPrice(initialData.sellingPrice)
      : '',
    currentStock: initialData?.currentStock ?? 0,
    minStock: initialData?.minStock ?? 5,
    maxStock: initialData?.maxStock ?? 100,
    unit: initialData?.unit || 'pcs'
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // ✅ Same logic as PurchaseOrderForm
  const handlePriceChange = (e) => {
    const { name, value } = e.target;

    if (value === '') {
      setFormData(prev => ({ ...prev, [name]: '' }));
      return;
    }

    const regex = /^\d*\.?\d{0,2}$/;
    if (!regex.test(value)) return;

    // Remove leading zeros (e.g. "0200" -> "200") but keep "0." and "0.xx"
    let cleaned = value;
    if (/^0\d+/.test(cleaned)) {
      cleaned = cleaned.replace(/^0+/, '');
    }

    setFormData(prev => ({ ...prev, [name]: cleaned }));
  };

  // ✅ On blur: format to 2 decimals (e.g. "180" -> "180.00")
  const handlePriceBlur = (e) => {
    const { name, value } = e.target;

    if (value === '' || value === '.') {
      setFormData(prev => ({ ...prev, [name]: '' }));
      return;
    }

    const num = parseFloat(value);
    if (!isNaN(num)) {
      setFormData(prev => ({
        ...prev,
        [name]: num.toFixed(2)
      }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Product name is required';
    if (!formData.sku.trim()) newErrors.sku = 'SKU is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (formData.purchasePrice && parseFloat(formData.purchasePrice) < 0) newErrors.purchasePrice = 'Price cannot be negative';
    if (formData.sellingPrice && parseFloat(formData.sellingPrice) < 0) newErrors.sellingPrice = 'Price cannot be negative';
    if (parseInt(formData.minStock) < 0) newErrors.minStock = 'Min stock cannot be negative';
    if (parseInt(formData.maxStock) < parseInt(formData.minStock)) newErrors.maxStock = 'Max stock must be greater than min stock';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      const submitData = {
        ...formData,
        purchasePrice: parseFloat(formData.purchasePrice) || 0,
        sellingPrice: parseFloat(formData.sellingPrice) || 0,
        currentStock: parseInt(formData.currentStock) || 0,
        minStock: parseInt(formData.minStock) || 0,
        maxStock: parseInt(formData.maxStock) || 0
      };
      onSubmit(submitData);
    }
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-group">
          <label>Product Name *</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? 'error' : ''}
            placeholder="Enter product name"
            disabled={loading}
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>SKU *</label>
          <input
            name="sku"
            value={formData.sku}
            onChange={handleChange}
            className={errors.sku ? 'error' : ''}
            placeholder="Enter SKU"
            disabled={loading}
          />
          {errors.sku && <span className="error-text">{errors.sku}</span>}
        </div>

        <div className="form-group">
          <label>Category *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={errors.category ? 'error' : ''}
            disabled={loading}
          >
            <option value="">Select Category</option>
            {categories.map(cat => (
              <option key={cat.id || cat} value={cat.name || cat}>
                {cat.name || cat}
              </option>
            ))}
          </select>
          {errors.category && <span className="error-text">{errors.category}</span>}
        </div>

        <div className="form-group">
          <label>Supplier</label>
          <select
            name="supplier"
            value={formData.supplier}
            onChange={handleChange}
            disabled={loading}
          >
            <option value="">Select Supplier</option>
            {suppliers.map(sup => (
              <option key={sup.id} value={sup.name}>
                {sup.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="3"
          placeholder="Product description..."
          disabled={loading}
        />
      </div>

      <div className="form-grid">
        {/* ✅ Purchase Price - same behavior as PurchaseOrderForm */}
        <div className="form-group">
          <label>Purchase Price (Rs.)</label>
          <input
            type="text"
            inputMode="decimal"
            name="purchasePrice"
            value={formData.purchasePrice}
            onChange={handlePriceChange}
            onFocus={(e) => {
              if (e.target.value === '0' || e.target.value === '0.00') {
                e.target.select();
              }
            }}
            onBlur={handlePriceBlur}
            placeholder="0.00"
            className={errors.purchasePrice ? 'error' : ''}
            disabled={loading}
          />
          {errors.purchasePrice && <span className="error-text">{errors.purchasePrice}</span>}
        </div>

        {/* ✅ Selling Price */}
        <div className="form-group">
          <label>Selling Price (Rs.)</label>
          <input
            type="text"
            inputMode="decimal"
            name="sellingPrice"
            value={formData.sellingPrice}
            onChange={handlePriceChange}
            onFocus={(e) => {
              if (e.target.value === '0' || e.target.value === '0.00') {
                e.target.select();
              }
            }}
            onBlur={handlePriceBlur}
            placeholder="0.00"
            className={errors.sellingPrice ? 'error' : ''}
            disabled={loading}
          />
          {errors.sellingPrice && <span className="error-text">{errors.sellingPrice}</span>}
        </div>

        <div className="form-group">
          <label>Current Stock</label>
          <input
            type="text"
            inputMode="numeric"
            name="currentStock"
            value={formData.currentStock}
            onChange={handleChange}
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>Unit</label>
          <select
            name="unit"
            value={formData.unit}
            onChange={handleChange}
            disabled={loading}
          >
            <option value="pcs">Pieces (pcs)</option>
            <option value="kg">Kilogram (kg)</option>
            <option value="g">Gram (g)</option>
            <option value="l">Liter (l)</option>
            <option value="ml">Milliliter (ml)</option>
            <option value="box">Box</option>
            <option value="pack">Pack</option>
          </select>
        </div>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label>Min Stock Level</label>
          <input
            type="text"
            inputMode="numeric"
            name="minStock"
            value={formData.minStock}
            onChange={handleChange}
            className={errors.minStock ? 'error' : ''}
            disabled={loading}
          />
          {errors.minStock && <span className="error-text">{errors.minStock}</span>}
        </div>

        <div className="form-group">
          <label>Max Stock Level</label>
          <input
            type="text"
            inputMode="numeric"
            name="maxStock"
            value={formData.maxStock}
            onChange={handleChange}
            className={errors.maxStock ? 'error' : ''}
            disabled={loading}
          />
          {errors.maxStock && <span className="error-text">{errors.maxStock}</span>}
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn-cancel" onClick={onCancel} disabled={loading}>
          Cancel
        </button>
        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? 'Saving...' : (initialData ? 'Update Product' : 'Add Product')}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;