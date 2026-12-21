// src/services/stockService.js
import api from './api';

export const stockService = {
  // ============================================
  // STOCK OVERVIEW
  // ============================================

  getStockOverview: async () => {
    try {
      const response = await api.get('/stock/overview');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch stock overview' };
    }
  },

  getStockByProduct: async (productId) => {
    try {
      const response = await api.get(`/products/${productId}`);
      return response.data.product;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch product stock' };
    }
  },

  getAllStock: async (params = {}) => {
    try {
      const response = await api.get('/products', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch stock' };
    }
  },

  // ============================================
  // STOCK MOVEMENTS
  // ============================================

  getStockMovements: async (params = {}) => {
    try {
      const response = await api.get('/stock/movements', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch stock movements' };
    }
  },

  getProductMovements: async (productId, params = {}) => {
    try {
      const response = await api.get('/stock/movements', {
        params: { ...params, productId }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch product movements' };
    }
  },

  getRecentMovements: async (limit = 10) => {
    try {
      const response = await api.get('/stock/movements', { params: { limit } });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch recent movements' };
    }
  },

  // ============================================
  // STOCK ADJUSTMENTS
  // ============================================

  addStock: async (data) => {
    try {
      const response = await api.post('/stock/adjust', {
        product_id: data.productId || data.product_id,
        adjustment_type: 'increase',
        quantity: data.quantity,
        reason: data.reason || 'Stock added'
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to add stock' };
    }
  },

  removeStock: async (data) => {
    try {
      const response = await api.post('/stock/adjust', {
        product_id: data.productId || data.product_id,
        adjustment_type: 'decrease',
        quantity: data.quantity,
        reason: data.reason || 'Stock removed'
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to remove stock' };
    }
  },

  adjustStock: async (data) => {
    try {
      const response = await api.post('/stock/adjust', data);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to adjust stock' };
    }
  },

  bulkAdjustStock: async (adjustments) => {
    // Not implemented in backend yet - loop through
    try {
      const results = [];
      for (const adj of adjustments) {
        const res = await api.post('/stock/adjust', adj);
        results.push(res.data);
      }
      return { results };
    } catch (error) {
      throw error.response?.data || { message: 'Failed to bulk adjust stock' };
    }
  },

  // ============================================
  // LOW STOCK
  // ============================================

  getLowStock: async () => {
    try {
      const response = await api.get('/stock/low-stock');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch low stock items' };
    }
  },

  getOutOfStock: async () => {
    try {
      const response = await api.get('/stock/out-of-stock');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch out of stock items' };
    }
  },

  getStockAlerts: async () => {
    try {
      const [low, out] = await Promise.all([
        api.get('/stock/low-stock'),
        api.get('/stock/out-of-stock')
      ]);
      return {
        lowStock: low.data.products || [],
        outOfStock: out.data.products || []
      };
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch stock alerts' };
    }
  },

  // ============================================
  // STOCK STATISTICS
  // ============================================

  getStockStats: async () => {
    try {
      const response = await api.get('/stock/overview');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch stock statistics' };
    }
  },

  getStockByCategory: async () => {
    try {
      const response = await api.get('/categories');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch stock by category' };
    }
  },

  getStockValue: async () => {
    try {
      const response = await api.get('/stock/overview');
      return { totalValue: response.data.totalValue };
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch stock value' };
    }
  },

  // ============================================
  // STOCK HISTORY
  // ============================================

  getStockHistory: async (productId, params = {}) => {
    try {
      const response = await api.get('/stock/movements', {
        params: { ...params, productId }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch stock history' };
    }
  },

  getStockSummary: async (startDate, endDate) => {
    try {
      const response = await api.get('/stock/movements', {
        params: { startDate, endDate }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch stock summary' };
    }
  }
};