// src/pages/AddProduct.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProduct } from '../context/ProductContext';
import { useSupplier } from '../context/SupplierContext';
import { useNotification } from '../context/NotificationContext';
import { getCategories } from '../services/categoryService';
import { supplierService } from '../services';
import './AddProduct.css';

const AddProduct = () => {
  const navigate = useNavigate();
  const { createProduct } = useProduct();
  const { suppliers: suppliersFromContext = [] } = useSupplier();
  const { error: showError } = useNotification();

  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState(suppliersFromContext);

  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    category: '',
    supplierId: '',
    description: '',
    purchasePrice: '',
    sellingPrice: '',
    currentStock: '',
    minStock: '5',
    maxStock: '100',
    unit: 'pcs',
    status: 'active'
  });

  useEffect(() => {
    getCategories()
      .then(data => setCategories(data || []))
      .catch(err => console.error('Load categories error:', err));
  }, []);

  useEffect(() => {
    if (suppliersFromContext && suppliersFromContext.length > 0) {
      setSuppliers(suppliersFromContext);
    } else {
      supplierService.getSuppliers()
        .then(data => setSuppliers(data || []))
        .catch(err => console.error('Load suppliers error:', err));
    }
  }, [suppliersFromContext]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.sku || !formData.category) {
      showError('Name, SKU and Category are required');
      return;
    }

    try {
      setLoading(true);
      const selectedSupplier = suppliers.find(s => s.id === parseInt(formData.supplierId));

      const productData = {
        name: formData.name.trim(),
        sku: formData.sku.trim(),
        category: formData.category,
        supplier: selectedSupplier?.name || '',
        supplierId: formData.supplierId ? parseInt(formData.supplierId) : null,
        description: formData.description.trim(),
        purchasePrice: parseFloat(formData.purchasePrice) || 0,
        sellingPrice: parseFloat(formData.sellingPrice) || 0,
        currentStock: parseInt(formData.currentStock) || 0,
        minStock: parseInt(formData.minStock) || 5,
        maxStock: parseInt(formData.maxStock) || 100,
        unit: formData.unit || 'pcs',
        status: formData.status || 'active'
      };

      await createProduct(productData);
      // ✅ ProductContext එකෙන් success message එන නිසා මෙතන call කරන්න එපා
      navigate('/products');
    } catch (err) {
      console.error('Add product error:', err);
      showError(err.message || 'Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product-page">
      <div className="page-header">
        <div>
          <h1>📦 Add New Product</h1>
          <p>Fill in the details to add a new product to inventory</p>
        </div>
      </div>

      <form className="product-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Product Name *</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter product name" required />
          </div>

          <div className="form-group">
            <label>SKU *</label>
            <input type="text" name="sku" value={formData.sku} onChange={handleChange} placeholder="Enter SKU" required />
          </div>

          <div className="form-group">
            <label>Category *</label>
            <select name="category" value={formData.category} onChange={handleChange} required>
              <option value="">Select Category</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Supplier</label>
            <select name="supplierId" value={formData.supplierId} onChange={handleChange}>
              <option value="">Select Supplier</option>
              {suppliers.map(sup => (
                <option key={sup.id} value={sup.id}>{sup.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} rows="3" placeholder="Product description..." />
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label>Purchase Price (Rs.)</label>
            <input
              type="text"
              inputMode="decimal"
              name="purchasePrice"
              value={formData.purchasePrice}
              onChange={handleChange}
              placeholder="0.00"
              className="price-input"
            />
          </div>

          <div className="form-group">
            <label>Selling Price (Rs.)</label>
            <input
              type="text"
              inputMode="decimal"
              name="sellingPrice"
              value={formData.sellingPrice}
              onChange={handleChange}
              placeholder="0.00"
              className="price-input"
            />
          </div>

          <div className="form-group">
            <label>Current Stock</label>
            <input
              type="text"
              inputMode="numeric"
              name="currentStock"
              value={formData.currentStock}
              onChange={handleChange}
              placeholder="0"
              className="price-input"
            />
          </div>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label>Unit</label>
            <select name="unit" value={formData.unit} onChange={handleChange}>
              <option value="pcs">Pieces (pcs)</option>
              <option value="kg">Kilograms (kg)</option>
              <option value="g">Grams (g)</option>
              <option value="l">Liters (l)</option>
              <option value="ml">Milliliters (ml)</option>
              <option value="box">Box</option>
              <option value="pack">Pack</option>
              <option value="dozen">Dozen</option>
            </select>
          </div>

          <div className="form-group">
            <label>Min Stock Level</label>
            <input
              type="text"
              inputMode="numeric"
              name="minStock"
              value={formData.minStock}
              onChange={handleChange}
              className="price-input"
            />
          </div>

          <div className="form-group">
            <label>Max Stock Level</label>
            <input
              type="text"
              inputMode="numeric"
              name="maxStock"
              value={formData.maxStock}
              onChange={handleChange}
              className="price-input"
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn-cancel" onClick={() => navigate('/products')} disabled={loading}>
            Cancel
          </button>
          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? 'Adding...' : 'Add Product'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;