/**
 * Exports tabular data as a downloadable .csv file in the browser.
 * @param {string} filename - Output filename (e.g. 'sales_report.csv')
 * @param {Array<string>} headers - Header column titles
 * @param {Array<Object>} rows - Data objects matching headers or value arrays
 */
export function exportToCSV(filename, headers, rows) {
  if (!rows || !rows.length) {
    console.warn('[exportToCSV] No data available to export.');
    return;
  }

  const csvLines = [];
  
  // Header line
  csvLines.push(headers.map((h) => `"${h.replace(/"/g, '""')}"`).join(','));

  // Data lines
  rows.forEach((row) => {
    const line = headers.map((header) => {
      const val = row[header] !== undefined && row[header] !== null ? row[header] : '';
      const stringified = typeof val === 'object' ? JSON.stringify(val) : String(val);
      return `"${stringified.replace(/"/g, '""')}"`;
    });
    csvLines.push(line.join(','));
  });

  const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename.endsWith('.csv') ? filename : `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
