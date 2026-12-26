// src/components/layout/Layout.jsx
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import './Layout.css';

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Hide Back button on Dashboard page
  const isDashboard = location.pathname === '/' || location.pathname === '/dashboard';

  return (
    <div className="layout">
      <Header />
      <div className="layout-body">
        <Sidebar />
        <main className="layout-content">
          {!isDashboard && (
            <button
              className="back-to-dashboard-btn"
              onClick={() => navigate('/')}
            >
              ← Back to Dashboard
            </button>
          )}
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Layout;