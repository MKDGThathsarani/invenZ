// src/components/layout/Header.jsx
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { productService, supplierService, categoryService } from '../../services';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const { currentUser, isAuthenticated, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState({ products: [], suppliers: [], categories: [] });
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [searching, setSearching] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Notifications Data (unchanged)
  const [notifications, setNotifications] = useState([
    { id: 1, icon: '📦', title: 'New Product Added', message: 'New product added: Premium Rice', time: '5 min ago', read: false, type: 'info', path: '/products' },
    { id: 2, icon: '⚠️', title: 'Low Stock Alert', message: 'Low stock alert: Sugar (8 left)', time: '1 hour ago', read: false, type: 'warning', path: '/stock' },
    { id: 3, icon: '📊', title: 'Report Ready', message: 'Monthly report is ready', time: '2 hours ago', read: false, type: 'success', path: '/reports' },
    { id: 4, icon: '✅', title: 'Order Delivered', message: 'Order #PO-2026-001 delivered', time: '1 day ago', read: true, type: 'success', path: '/orders' },
  ]);

  const notificationRef = useRef(null);
  const profileRef = useRef(null);
  const searchRef = useRef(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  // ✅ Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) setShowNotifications(false);
      if (profileRef.current && !profileRef.current.contains(event.target)) setShowProfileMenu(false);
      if (searchRef.current && !searchRef.current.contains(event.target)) setShowSearchDropdown(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // ✅ Live search: 2+ characters type කරද්දී fetch කරනවා
  useEffect(() => {
    const query = searchQuery.trim();
    if (query.length < 2) {
      setSearchResults({ products: [], suppliers: [], categories: [] });
      setShowSearchDropdown(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setSearching(true);
        const [prodRes, supRes, catRes] = await Promise.allSettled([
          productService.getProducts({ search: query }),
          supplierService.getSuppliers ? supplierService.getSuppliers() : Promise.resolve([]),
          categoryService.getCategories ? categoryService.getCategories() : Promise.resolve([]),
        ]);

        // Products (service might return { products: [...] } or [...])
        let products = [];
        if (prodRes.status === 'fulfilled' && prodRes.value) {
          products = Array.isArray(prodRes.value) ? prodRes.value : (prodRes.value.products || []);
        }
        // Filter products again on frontend (SKU or name)
        products = products.filter(p =>
          (p.name || '').toLowerCase().includes(query.toLowerCase()) ||
          (p.sku || '').toLowerCase().includes(query.toLowerCase())
        ).slice(0, 5);

        // Suppliers
        let suppliers = [];
        if (supRes.status === 'fulfilled' && supRes.value) {
          suppliers = Array.isArray(supRes.value) ? supRes.value : (supRes.value.suppliers || []);
        }
        suppliers = suppliers.filter(s =>
          (s.name || '').toLowerCase().includes(query.toLowerCase()) ||
          (s.email || '').toLowerCase().includes(query.toLowerCase())
        ).slice(0, 5);

        // Categories
        let categories = [];
        if (catRes.status === 'fulfilled' && catRes.value) {
          categories = Array.isArray(catRes.value) ? catRes.value : (catRes.value.categories || []);
        }
        categories = categories.filter(c =>
          (c.name || '').toLowerCase().includes(query.toLowerCase()) ||
          (c.description || '').toLowerCase().includes(query.toLowerCase())
        ).slice(0, 5);

        setSearchResults({ products, suppliers, categories });
        setShowSearchDropdown(true);
      } catch (err) {
        console.error('Live search error:', err);
      } finally {
        setSearching(false);
      }
    }, 250); // debounce 250ms

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    // ✅ If there are results, go to first product (or products page with search)
    navigate(`/products?search=${encodeURIComponent(query)}`);
    setShowSearchDropdown(false);
    setSearchQuery('');
  };

  const handleResultClick = (type, item) => {
    setShowSearchDropdown(false);
    setSearchQuery('');
    if (type === 'product') {
      navigate(`/products/${item.id}`);
    } else if (type === 'supplier') {
      navigate(`/suppliers`); // or `/suppliers/${item.id}` if route exists
    } else if (type === 'category') {
      navigate(`/categories`);
    }
  };

  const handleLogout = () => { logout(); navigate('/login'); };
  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications);
    if (!showNotifications) setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };
  const handleNotificationItemClick = (notification) => {
    setShowNotifications(false);
    if (notification.path) navigate(notification.path);
  };
  const markAsRead = (id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  const clearAllNotifications = () => { setNotifications([]); setShowNotifications(false); };
  const handleProfileClick = () => setShowProfileMenu(!showProfileMenu);
  const handleProfileNavigation = (path) => { setShowProfileMenu(false); navigate(path); };

  const totalResults = searchResults.products.length + searchResults.suppliers.length + searchResults.categories.length;

  return (
    <header className="header-modern">
      <div className="header-container-modern">
        <div className="header-brand-modern" onClick={() => navigate('/')}>
          <span className="brand-icon-modern">🌿</span>
          <span className="brand-name-modern">Inven<span>Z</span></span>
          <span className="brand-tagline-modern">Smart Inventory</span>
        </div>

        {/* ✅ Search with Live Dropdown */}
        <div className="header-search-modern" ref={searchRef}>
          <form onSubmit={handleSearch} className="search-form-modern">
            <span className="search-icon-modern">🔍</span>
            <input
              type="text"
              placeholder="Search products, suppliers..."
              className="search-input-modern"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => { if (searchQuery.trim().length >= 2) setShowSearchDropdown(true); }}
            />
            <button type="submit" className="search-btn-modern">Search</button>
          </form>

          {/* ✅ Live Search Dropdown */}
          {showSearchDropdown && (
            <div className="search-dropdown-modern">
              {searching ? (
                <div className="search-dropdown-state">Searching...</div>
              ) : totalResults === 0 ? (
                <div className="search-dropdown-state">No results found for "{searchQuery}"</div>
              ) : (
                <>
                  {searchResults.products.length > 0 && (
                    <div className="search-dropdown-section">
                      <div className="search-dropdown-title">📦 Products</div>
                      {searchResults.products.map((p) => (
                        <div key={`p-${p.id}`} className="search-dropdown-item" onClick={() => handleResultClick('product', p)}>
                          <span className="item-name">{p.name}</span>
                          <span className="item-meta">SKU: {p.sku} • Rs. {p.sellingPrice || p.price || 0}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {searchResults.suppliers.length > 0 && (
                    <div className="search-dropdown-section">
                      <div className="search-dropdown-title">🏢 Suppliers</div>
                      {searchResults.suppliers.map((s) => (
                        <div key={`s-${s.id}`} className="search-dropdown-item" onClick={() => handleResultClick('supplier', s)}>
                          <span className="item-name">{s.name}</span>
                          <span className="item-meta">{s.email || s.phone || ''}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {searchResults.categories.length > 0 && (
                    <div className="search-dropdown-section">
                      <div className="search-dropdown-title">🏷️ Categories</div>
                      {searchResults.categories.map((c) => (
                        <div key={`c-${c.id}`} className="search-dropdown-item" onClick={() => handleResultClick('category', c)}>
                          <span className="item-name">{c.name}</span>
                          <span className="item-meta">{c.description || ''}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="search-dropdown-footer" onClick={handleSearch}>
                    View all results for "{searchQuery}" →
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        <div className="header-actions-modern">
          {/* Notifications */}
          <div className="notification-wrapper" ref={notificationRef}>
            <button className="notification-btn-modern" onClick={handleNotificationClick} aria-label="Notifications">
              <span className="notification-icon">🔔</span>
              {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
            </button>
            {showNotifications && (
              <div className="notification-dropdown">
                <div className="notification-header">
                  <span className="notification-title">Notifications</span>
                  {notifications.length > 0 && <button className="clear-all-btn" onClick={clearAllNotifications}>Clear All</button>}
                </div>
                {notifications.length > 0 ? (
                  <div className="notification-list">
                    {notifications.map((n) => (
                      <div key={n.id} className={`notification-item ${!n.read ? 'unread' : ''}`} onClick={() => handleNotificationItemClick(n)}>
                        <div className="notification-icon-wrapper">{n.icon}</div>
                        <div className="notification-content">
                          <div className="notification-item-title">{n.title}{!n.read && <span className="unread-dot">●</span>}</div>
                          <div className="notification-item-message">{n.message}</div>
                          <div className="notification-item-time">{n.time}</div>
                        </div>
                        {!n.read && <button className="mark-read-btn" onClick={(e) => { e.stopPropagation(); markAsRead(n.id); }}>✓</button>}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="no-notifications">
                    <span className="no-notif-icon">🔕</span>
                    <p>No notifications</p>
                    <small>You're all caught up!</small>
                  </div>
                )}
              </div>
            )}
          </div>

          {isAuthenticated ? (
            <div className="user-profile-wrapper" ref={profileRef}>
              <div className="user-profile-modern" onClick={handleProfileClick}>
                <img src={`https://ui-avatars.com/api/?name=${currentUser?.name || 'User'}&background=1B5E20&color=fff&bold=true&size=40`} alt="User" className="user-avatar-modern" />
                <div className="user-info-modern">
                  <span className="user-name-modern">{currentUser?.name || 'User'}</span>
                  <span className="user-role-modern">{currentUser?.role || 'staff'}</span>
                </div>
                <span className="dropdown-arrow">▼</span>
              </div>
              {showProfileMenu && (
                <div className="profile-dropdown">
                  <div className="profile-dropdown-header">
                    <img src={`https://ui-avatars.com/api/?name=${currentUser?.name || 'User'}&background=1B5E20&color=fff&bold=true&size=60`} alt="User" className="profile-dropdown-avatar" />
                    <div className="profile-dropdown-info">
                      <div className="profile-dropdown-name">{currentUser?.name || 'User'}</div>
                      <div className="profile-dropdown-email">{currentUser?.email || ''}</div>
                      <span className="profile-dropdown-role">{currentUser?.role || 'staff'}</span>
                    </div>
                  </div>
                  <div className="profile-dropdown-menu">
                    <button className="profile-menu-item" onClick={() => handleProfileNavigation('/settings')}><span className="menu-icon">⚙️</span>Settings</button>
                    <button className="profile-menu-item" onClick={() => handleProfileNavigation('/settings/profile')}><span className="menu-icon">👤</span>My Profile</button>
                    <button className="profile-menu-item" onClick={() => handleProfileNavigation('/reports')}><span className="menu-icon">📊</span>Reports</button>
                    <button className="profile-menu-item" onClick={() => handleProfileNavigation('/orders')}><span className="menu-icon">📦</span>My Orders</button>
                    <div className="profile-dropdown-divider"></div>
                    <button className="profile-menu-item logout-item" onClick={handleLogout}><span className="menu-icon">🚪</span>Logout</button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button className="login-btn-modern" onClick={() => navigate('/login')}>🔐 Login</button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;