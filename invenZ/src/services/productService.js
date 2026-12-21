// src/services/productService.js
import api from './api';

// 🔄 Map backend snake_case → frontend camelCase
const mapProduct = (p) => ({
  id: p.id,
  name: p.name,
  sku: p.sku,
  category: p.category,
  supplier: p.supplier || '',
  supplierId: p.supplier_id,
  description: p.description || '',
  purchasePrice: parseFloat(p.purchase_price) || 0,
  sellingPrice: parseFloat(p.selling_price) || 0,
  currentStock: parseInt(p.current_stock) || 0,
  minStock: parseInt(p.min_stock) || 5,
  maxStock: parseInt(p.max_stock) || 100,
  unit: p.unit || 'pcs',
  status: p.status || 'active',
  createdBy: p.created_by,
  createdAt: p.created_at,
  updatedAt: p.updated_at,
});

// 🔄 Map frontend camelCase → backend snake_case
const mapProductToBackend = (productData) => ({
  name: productData.name,
  sku: productData.sku,
  category: productData.category,
  supplier: productData.supplier || '',
  supplier_id: productData.supplierId || null,
  description: productData.description || '',
  purchase_price: parseFloat(productData.purchasePrice) || 0,
  selling_price: parseFloat(productData.sellingPrice) || 0,
  current_stock: parseInt(productData.currentStock) || 0,
  min_stock: parseInt(productData.minStock) || 5,
  max_stock: parseInt(productData.maxStock) || 100,
  unit: productData.unit || 'pcs',
  status: productData.status || 'active',
});

export const addProduct = async (productData) => {
  try {
    const response = await api.post('/products', mapProductToBackend(productData));
    return mapProduct(response.data.product);
  } catch (error) {
    console.error('❌ Error adding product:', error);
    throw new Error(error.response?.data?.message || 'Failed to add product');
  }
};

export const getProducts = async (filters = {}) => {
  try {
    const response = await api.get('/products', { params: filters });
    const products = response.data.products || [];
    return products.map(mapProduct);
  } catch (error) {
    console.error('❌ Error fetching products:', error);
    throw new Error('Failed to load products');
  }
};

export const getProductById = async (productId) => {
  try {
    const response = await api.get(`/products/${productId}`);
    return mapProduct(response.data.product);
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to load product details');
  }
};

export const updateProduct = async (productId, productData) => {
  try {
    const response = await api.put(`/products/${productId}`, mapProductToBackend(productData));
    return mapProduct(response.data.product);
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to update product');
  }
};

export const deleteProduct = async (productId) => {
  try {
    const response = await api.delete(`/products/${productId}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to delete product');
  }
};

export const updateStock = async (productId, newStock) => {
  try {
    const response = await api.put(`/stock/${productId}`, { stock: newStock });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to update stock');
  }
};

const productService = {
  addProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  updateStock,
};

export { productService };
export default productService;