// src/services/supplierService.js
import api from './api';

export const addSupplier = async (supplierData) => {
  try {
    const response = await api.post('/suppliers', {
      name: supplierData.name,
      contact_person: supplierData.contactPerson || '',
      email: supplierData.email || '',
      phone: supplierData.phone || '',
      address: supplierData.address || '',
      city: supplierData.city || '',
    });
    return response.data.supplier;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to add supplier');
  }
};

export const getSuppliers = async (filters = {}) => {
  try {
    const response = await api.get('/suppliers', { params: filters });
    return response.data.suppliers || [];
  } catch (error) {
    throw new Error('Failed to load suppliers');
  }
};

export const getSupplierById = async (supplierId) => {
  try {
    const response = await api.get(`/suppliers/${supplierId}`);
    return response.data.supplier;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to load supplier details');
  }
};

export const updateSupplier = async (supplierId, supplierData) => {
  try {
    const response = await api.put(`/suppliers/${supplierId}`, {
      name: supplierData.name,
      contact_person: supplierData.contactPerson || '',
      email: supplierData.email || '',
      phone: supplierData.phone || '',
      address: supplierData.address || '',
      city: supplierData.city || '',
      status: supplierData.status || 'active',
    });
    return response.data.supplier;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to update supplier');
  }
};

export const deleteSupplier = async (supplierId) => {
  try {
    const response = await api.delete(`/suppliers/${supplierId}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to delete supplier');
  }
};

export const getTopRatedSuppliers = async (limit = 10) => {
  return [];
};

const supplierService = {
  addSupplier,
  getSuppliers,
  getSupplierById,
  updateSupplier,
  deleteSupplier,
  getTopRatedSuppliers,
};

export { supplierService };
export default supplierService;