// src/pages/AddSupplier.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotification } from '../context/NotificationContext';
import SupplierForm from '../components/suppliers/SupplierForm';
import { addSupplier } from '../services/supplierService';
import './AddSupplier.css';

const AddSupplier = () => {
  const navigate = useNavigate();
  const { success, error: showError } = useNotification();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (supplierData) => {
    try {
      setLoading(true);
      console.log('📦 Adding supplier:', supplierData);

      const newSupplier = await addSupplier(supplierData);
      console.log('✅ Supplier added successfully:', newSupplier);

      // ✅ String message (object නෙවෙයි)
      success(`🎉 ${newSupplier?.name || 'Supplier'} added successfully!`);

      setTimeout(() => {
        navigate('/suppliers');
      }, 500);
    } catch (error) {
      console.error('❌ Error adding supplier:', error);
      showError(error.message || 'Failed to add supplier. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/suppliers');
  };

  return (
    <div className="add-supplier-page">
      <div className="page-header">
        <h1>Add New Supplier</h1>
        <p>Fill in the details to add a new supplier</p>
      </div>

      <div className="supplier-form-container">
        <SupplierForm
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default AddSupplier;