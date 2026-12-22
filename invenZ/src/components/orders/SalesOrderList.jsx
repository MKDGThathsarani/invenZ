// src/components/orders/SalesOrderList.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SalesOrderList.css';

const SalesOrderList = ({ orders = [], onView, onEdit, onDelete }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const statusColors = {
    pending: 'warning',
    processing: 'info',
    completed: 'success',
    cancelled: 'danger',
    shipped: 'primary',
    delivered: 'success'
  };

  // 🔄 Map snake_case → camelCase safely
  const normalizedOrders = orders.map(order => ({
    id: order.id,
    orderNumber: order.order_number || order.orderNumber || '-',
    customer: order.customer_name || order.customer || 'N/A',
    orderDate: order.order_date || order.orderDate || order.created_at || new Date().toISOString(),
    totalAmount: parseFloat(order.total_amount || order.totalAmount || 0),
    status: order.status || 'pending',
    raw: order
  }));

  const filteredOrders = normalizedOrders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          order.customer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    return <span className={`status-badge ${statusColors[status] || 'default'}`}>{status}</span>;
  };

  return (
    <div className="sales-order-list">
      <div className="list-header">
        <h3>🛒 Sales Orders</h3>
        <button
          className="btn-add"
          onClick={() => navigate('/orders/sales/add')}
        >
          + New Order
        </button>
      </div>

      <div className="list-filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search orders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>
        <select
          className="filter-select"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="table-container">
        {filteredOrders.length === 0 ? (
          <div className="empty-state">
            <p>📭 No sales orders found</p>
          </div>
        ) : (
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order #</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td className="order-number">{order.orderNumber}</td>
                  <td>{order.customer}</td>
                  <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                  <td className="total-amount">Rs. {order.totalAmount.toLocaleString()}</td>
                  <td>{getStatusBadge(order.status)}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-view" onClick={() => onView?.(order.raw)}>👁️</button>
                      <button className="btn-edit" onClick={() => onEdit?.(order.raw)}>✏️</button>
                      <button className="btn-delete" onClick={() => onDelete?.(order.raw)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default SalesOrderList;