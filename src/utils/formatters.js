/**
 * Production Helper Utilities
 * Clean, readable, and reusable utility functions.
 */

// Format numbers as Indian Rupee currency (e.g. ₹14,999)
export function formatCurrency(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

// Generate unique SKU code
export function generateSKU(categoryName = 'GEN') {
  const prefix = categoryName.slice(0, 3).toUpperCase();
  const randomNum = Math.floor(100 + Math.random() * 900);
  return `PROD-${prefix}-${randomNum}`;
}

// Format date into human friendly string (e.g. Jul 23, 2026)
export function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

// Download array of objects as a CSV file
export function exportToCSV(filename, rows, headers) {
  if (!rows || !rows.length) return;

  const headerRow = headers.join(',');
  const dataRows = rows.map((row) =>
    row
      .map((field) => {
        const stringified = String(field ?? '').replace(/"/g, '""');
        return `"${stringified}"`;
      })
      .join(',')
  );

  const csvContent = 'data:text/csv;charset=utf-8,' + [headerRow, ...dataRows].join('\n');
  const encodedUri = encodeURI(csvContent);

  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Format timestamp or date string into relative human-readable time
 * (e.g. Just now, 1 min ago, 5 mins ago, 1 hour ago, 2 days ago)
 */
export function formatTimeAgo(dateOrTimestamp, fallbackStr = 'Just now') {
  if (!dateOrTimestamp) return fallbackStr;

  let timestamp = null;

  if (typeof dateOrTimestamp === 'number') {
    timestamp = dateOrTimestamp;
  } else if (typeof dateOrTimestamp === 'string') {
    const digitsOnly = dateOrTimestamp.replace(/\D/g, '');
    if (digitsOnly.length >= 12) {
      const parsedNum = Number(digitsOnly);
      if (!isNaN(parsedNum)) {
        timestamp = parsedNum;
      }
    }

    if (!timestamp) {
      const parsedDate = Date.parse(dateOrTimestamp);
      if (!isNaN(parsedDate)) {
        timestamp = parsedDate;
      }
    }
  }

  if (!timestamp) return fallbackStr;

  const now = Date.now();
  const diffInSeconds = Math.max(0, Math.floor((now - timestamp) / 1000));

  if (diffInSeconds < 45) {
    return 'Just now';
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return diffInMinutes === 1 ? '1 min ago' : `${diffInMinutes} mins ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return diffInHours === 1 ? '1 hour ago' : `${diffInHours} hours ago`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 30) {
    return diffInDays === 1 ? '1 day ago' : `${diffInDays} days ago`;
  }

  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) {
    return diffInMonths === 1 ? '1 month ago' : `${diffInMonths} months ago`;
  }

  const diffInYears = Math.floor(diffInDays / 365);
  return diffInYears === 1 ? '1 year ago' : `${diffInYears} years ago`;
}

/**
 * Extract numeric timestamp from notification/activity item
 */
export function getItemTimestamp(item) {
  if (!item) return 0;
  if (typeof item.createdAt === 'number' && item.createdAt > 0) {
    return item.createdAt;
  }
  if (item.id) {
    const digitsOnly = String(item.id).replace(/\D/g, '');
    if (digitsOnly.length >= 12) {
      const num = Number(digitsOnly);
      if (!isNaN(num) && num > 1000000000000) return num;
    }
  }
  if (typeof item.time === 'string') {
    const str = item.time.toLowerCase();
    const now = Date.now();
    const num = parseInt(str, 10);
    if (!isNaN(num)) {
      if (str.includes('min')) return now - num * 60 * 1000;
      if (str.includes('hour') || str.includes('hr')) return now - num * 3600 * 1000;
      if (str.includes('day')) return now - num * 86400 * 1000;
    }
    if (str.includes('just now')) return now;
    if (str.includes('yesterday')) return now - 24 * 3600 * 1000;
  }
  return 0;
}

/**
 * Sort notifications:
 * 1. Unread notifications first (read === false before read === true)
 * 2. Timestamp descending (newest first within each group)
 */
export function sortNotifications(items) {
  return [...items].sort((a, b) => {
    const aRead = Boolean(a.read);
    const bRead = Boolean(b.read);
    if (aRead !== bRead) {
      return aRead ? 1 : -1;
    }
    return getItemTimestamp(b) - getItemTimestamp(a);
  });
}


