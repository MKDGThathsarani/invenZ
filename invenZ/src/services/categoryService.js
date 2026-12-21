// src/services/categoryService.js
import api from './api';

export const getCategories = async () => {
  try {
    const response = await api.get('/categories');
    return response.data.categories || [];
  } catch (error) {
    console.error('❌ Error fetching categories:', error);
    return [];
  }
};

export const addCategory = async (categoryData) => {
  try {
    const response = await api.post('/categories', {
      name: categoryData.name,
      description: categoryData.description || '',
    });
    return response.data.category;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to add category');
  }
};

export const updateCategory = async (categoryId, categoryData) => {
  try {
    const response = await api.put(`/categories/${categoryId}`, {
      name: categoryData.name,
      description: categoryData.description || '',
    });
    return response.data.category;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to update category');
  }
};

export const deleteCategory = async (categoryId) => {
  try {
    const response = await api.delete(`/categories/${categoryId}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to delete category');
  }
};

export const getCategoryById = async (categoryId) => {
  try {
    const response = await api.get(`/categories/${categoryId}`);
    return response.data.category;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to load category');
  }

};

const categoryService = {
  getCategories,
  addCategory,
  updateCategory,
  deleteCategory,
  getCategoryById,
};

export { categoryService };
export default categoryService;