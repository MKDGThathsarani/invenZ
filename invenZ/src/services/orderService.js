// src/services/orderService.js
import api from './api';

export const orderService = {
  // ============================================
  // PURCHASE ORDERS
  // ============================================

  getPurchaseOrders: async (params = {}) => {
    try {
      const response = await api.get('/orders/purchase', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch purchase orders' };
    }
  },

  getPurchaseOrderById: async (id) => {
    try {
      const response = await api.get(`/orders/purchase/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch purchase order' };
    }
  },

  createPurchaseOrder: async (orderData) => {
    try {
      const response = await api.post('/orders/purchase', orderData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to create purchase order' };
    }
  },

  updatePurchaseOrder: async (id, orderData) => {
    try {
      const response = await api.put(`/orders/purchase/${id}`, orderData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update purchase order' };
    }
  },

  deletePurchaseOrder: async (id) => {
    try {
      const response = await api.delete(`/orders/purchase/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to delete purchase order' };
    }
  },

  // ✅ FIXED: patch → put
  updatePurchaseOrderStatus: async (id, status) => {
    try {
      const response = await api.put(`/orders/purchase/${id}/status`, { status });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update order status' };
    }
  },

  // ============================================
  // SALES ORDERS
  // ============================================

  getSalesOrders: async (params = {}) => {
    try {
      const response = await api.get('/orders/sales', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch sales orders' };
    }
  },

  getSalesOrderById: async (id) => {
    try {
      const response = await api.get(`/orders/sales/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch sales order' };
    }
  },

  createSalesOrder: async (orderData) => {
    try {
      const response = await api.post('/orders/sales', orderData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to create sales order' };
    }
  },

  updateSalesOrder: async (id, orderData) => {
    try {
      const response = await api.put(`/orders/sales/${id}`, orderData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update sales order' };
    }
  },

  deleteSalesOrder: async (id) => {
    try {
      const response = await api.delete(`/orders/sales/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to delete sales order' };
    }
  },

  // ✅ FIXED: patch → put
  updateSalesOrderStatus: async (id, status) => {
    try {
      const response = await api.put(`/orders/sales/${id}/status`, { status });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update order status' };
    }
  },

  // ============================================
  // ORDER STATISTICS
  // ============================================

  getOrderStats: async () => {
    try {
      const response = await api.get('/orders/stats');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch order statistics' };
    }
  },

  getRecentOrders: async (limit = 10) => {
    try {
      const response = await api.get('/orders/recent', { params: { limit } });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch recent orders' };
    }
  }
};