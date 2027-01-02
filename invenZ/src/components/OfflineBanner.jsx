// src/components/OfflineBanner.jsx
import React, { useState, useEffect } from 'react';

const OfflineBanner = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      background: '#F44336',
      color: 'white',
      padding: '8px',
      textAlign: 'center',
      fontSize: '0.85rem',
      fontWeight: 'bold',
      zIndex: 10000
    }}>
      ⚠️ You're offline — showing cached data
    </div>
  );
};

export default OfflineBanner;