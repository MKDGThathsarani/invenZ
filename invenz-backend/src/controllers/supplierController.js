// src/controllers/supplierController.js
const Supplier = require('../models/Supplier');

const getSuppliers = async (req, res) => {
  try {
    const { search, status } = req.query;
    const suppliers = await Supplier.findAll({ search, status });
    res.json({ suppliers, count: suppliers.length });
  } catch (error) {
    console.error('Get suppliers error:', error);
    res.status(500).json({ message: 'Failed to get suppliers' });
  }
};

const getSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);
    if (!supplier) {
      return res.status(404).json({ message: 'Supplier not found' });
    }
    res.json({ supplier });
  } catch (error) {
    console.error('Get supplier error:', error);
    res.status(500).json({ message: 'Failed to get supplier' });
  }
};

const createSupplier = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Supplier name is required' });
    }
    const supplier = await Supplier.create({
      ...req.body,
      name: name.trim(),
      created_by: req.userId
    });
    res.status(201).json({
      success: true,
      message: 'Supplier created successfully',
      supplier
    });
  } catch (error) {
    console.error('Create supplier error:', error);
    res.status(500).json({ message: 'Failed to create supplier' });
  }
};

const updateSupplier = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await Supplier.findById(id);
    if (!existing) {
      return res.status(404).json({ message: 'Supplier not found' });
    }
    const supplier = await Supplier.update(id, req.body);
    res.json({
      success: true,
      message: 'Supplier updated successfully',
      supplier
    });
  } catch (error) {
    console.error('Update supplier error:', error);
    res.status(500).json({ message: 'Failed to update supplier' });
  }
};

const deleteSupplier = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await Supplier.findById(id);
    if (!existing) {
      return res.status(404).json({ message: 'Supplier not found' });
    }
    await Supplier.delete(id);
    res.json({ success: true, message: 'Supplier deleted successfully' });
  } catch (error) {
    console.error('Delete supplier error:', error);
    res.status(500).json({ message: 'Failed to delete supplier' });
  }
};

module.exports = {
  getSuppliers,
  getSupplier,
  createSupplier,
  updateSupplier,
  deleteSupplier
};