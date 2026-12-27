// src/utils/formatter.js

/**
 * Format currency — Sri Lankan format (හැම page එකකම එකම විදිහට)
 * 
 * Examples:
 *   1500      → Rs. 1,500
 *   95000     → Rs. 95,000
 *   4264250   → Rs. 42.64L
 *   4905100   → Rs. 49.05L
 *   10000000  → Rs. 1.00Cr
 *   0         → Rs. 0
 */
export const formatCurrency = (amount) => {
  const num = parseFloat(amount) || 0;
  const abs = Math.abs(num);
  const sign = num < 0 ? '-' : '';

  if (abs >= 10000000) {
    return `${sign}Rs. ${(abs / 10000000).toFixed(2)}Cr`;
  }
  if (abs >= 100000) {
    return `${sign}Rs. ${(abs / 100000).toFixed(2)}L`;
  }
  return `${sign}Rs. ${abs.toLocaleString('en-US')}`;
};

/**
 * Format number (no Rs. prefix) — quantities, counts
 */
export const formatNumber = (num) => {
  return (parseFloat(num) || 0).toLocaleString('en-US');
};

/**
 * Format date — DD/MM/YYYY
 */
export const formatDate = (date) => {
  if (!date) return '-';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '-';
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

/**
 * Format date + time
 */
export const formatDateTime = (date) => {
  if (!date) return '-';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '-';
  return d.toLocaleString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};