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
