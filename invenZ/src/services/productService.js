// src/services/productService.js
import api from './api';

export const addProduct = async (productData) => {
  try {
    const response = await api.post('/products', {
      name: productData.name,
      sku: productData.sku,
      category: productData.category,
      supplier: productData.supplier || '',
      description: productData.description || '',
      purchase_price: parseFloat(productData.purchasePrice) || 0,
      selling_price: parseFloat(productData.sellingPrice) || 0,
      current_stock: parseInt(productData.currentStock) || 0,
      min_stock: parseInt(productData.minStock) || 5,
      max_stock: parseInt(productData.maxStock) || 100,
      unit: productData.unit || 'pcs',
      status: 'active',
    });
    return response.data.product;
  } catch (error) {
    console.error('❌ Error adding product:', error);
    throw new Error(error.response?.data?.message || 'Failed to add product');
  }
};

export const getProducts = async (filters = {}) => {
  try {
    const response = await api.get('/products', { params: filters });
    return response.data.products || [];
  } catch (error) {
    console.error('❌ Error fetching products:', error);
    throw new Error('Failed to load products');
  }
};

export const getProductById = async (productId) => {
  try {
    const response = await api.get(`/products/${productId}`);
    return response.data.product;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to load product details');
  }
};

export const updateProduct = async (productId, productData) => {
  try {
    const response = await api.put(`/products/${productId}`, {
      name: productData.name,
      sku: productData.sku,
      category: productData.category,
      supplier: productData.supplier || '',
      description: productData.description || '',
      purchase_price: parseFloat(productData.purchasePrice) || 0,
      selling_price: parseFloat(productData.sellingPrice) || 0,
      current_stock: parseInt(productData.currentStock) || 0,
      min_stock: parseInt(productData.minStock) || 5,
      max_stock: parseInt(productData.maxStock) || 100,
      unit: productData.unit || 'pcs',
    });
    return response.data.product;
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