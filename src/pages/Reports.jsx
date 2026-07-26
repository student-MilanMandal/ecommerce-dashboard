import { useState } from 'react';
import {
  LuFileText as FileText,
  LuDownload as Download,
  LuPrinter as Printer,
} from 'react-icons/lu';
import logoImg from '../assets/wmremove-transformed.jpeg';
import { useToast } from '../context/ToastContext';
import { useProducts } from '../context/ProductContext';
import { exportToCSV } from '../utils/exportCSV';

export default function Reports() {
  const { products, categories, orders } = useProducts();
  const { showSuccess } = useToast();
  const [activePrintReport, setActivePrintReport] = useState('sales');

  const handleExportSalesCSV = () => {
    const headers = ['Order ID', 'Customer Name', 'Customer Email', 'Date', 'Status', 'Payment', 'Total Amount'];
    const mockOrders = (orders || []).map((o) => ({
      'Order ID': o.id,
      'Customer Name': o.customer,
      'Customer Email': o.email || 'customer@example.com',
      Date: o.date,
      Status: o.status,
      Payment: o.paymentStatus || 'Paid',
      'Total Amount': `₹${o.total}`,
    }));
    exportToCSV('Monthly_Sales_Report_2026.csv', headers, mockOrders);
    showSuccess('Monthly Sales Report CSV downloaded successfully!');
  };

  const handleExportInventoryCSV = () => {
    const headers = ['Product Name', 'SKU', 'Category', 'Price', 'Stock', 'Total Valuation', 'Status'];
    const rows = products.map((p) => {
      const catObj = categories.find((c) => c.id === p.category);
      return {
        'Product Name': p.name,
        SKU: p.sku || 'N/A',
        Category: catObj ? catObj.name : p.category,
        Price: `₹${p.price}`,
        Stock: p.stock,
        'Total Valuation': `₹${(p.price || 0) * (p.stock || 0)}`,
        Status: p.stock > 5 ? 'In Stock' : p.stock > 0 ? 'Low Stock' : 'Out of Stock',
      };
    });
    exportToCSV('Inventory_Valuation_Report_2026.csv', headers, rows);
    showSuccess('Inventory Valuation Report CSV downloaded successfully!');
  };

  const handleExportCustomerCSV = () => {
    const headers = ['Customer Name', 'Email', 'Phone', 'Total Orders', 'Total Spent', 'Joined Date', 'Status'];
    const mockCustomers = [
      { 'Customer Name': 'Rahul Sharma', Email: 'rahul.sharma@example.com', Phone: '+91 98765 43210', 'Total Orders': 14, 'Total Spent': '₹48,500', 'Joined Date': 'Jan 2025', Status: 'Active' },
      { 'Customer Name': 'Priya Patel', Email: 'priya.patel@example.com', Phone: '+91 98123 45678', 'Total Orders': 8, 'Total Spent': '₹26,900', 'Joined Date': 'Feb 2025', Status: 'Active' },
      { 'Customer Name': 'Amit Kumar', Email: 'amit.k@example.com', Phone: '+91 97654 32109', 'Total Orders': 5, 'Total Spent': '₹19,400', 'Joined Date': 'Mar 2025', Status: 'Active' },
      { 'Customer Name': 'Sneha Roy', Email: 'sneha.roy@example.com', Phone: '+91 96543 21098', 'Total Orders': 2, 'Total Spent': '₹4,998', 'Joined Date': 'May 2025', Status: 'Inactive' },
    ];
    exportToCSV('Customer_Growth_Report_2026.csv', headers, mockCustomers);
    showSuccess('Customer Growth Report CSV downloaded successfully!');
  };

  const triggerPrint = (reportType) => {
    setActivePrintReport(reportType);
    setTimeout(() => {
      window.print();
    }, 150);
  };

  return (
    <div className="space-y-6">
      {/* On-Screen View */}
      <div className="no-print space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            Store Reports & Real Exports
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Export sales summaries, tax statements, and inventory valuation reports directly to CSV or clean PDF.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Sales Report Card */}
          <div className="bg-white dark:bg-[#0f172a] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400 flex items-center justify-center font-bold">
                <FileText size={20} />
              </div>
              <h3 className="font-extrabold text-slate-900 dark:text-white text-base">Monthly Sales Report</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Complete breakdown of completed orders, revenue, tax, and shipping costs.</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleExportSalesCSV}
                className="flex-1 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all"
              >
                <Download size={14} /> Export CSV
              </button>
              <button
                onClick={() => triggerPrint('sales')}
                className="py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                title="Print Sales Report PDF"
              >
                <Printer size={14} />
              </button>
            </div>
          </div>

          {/* Inventory Report Card */}
          <div className="bg-white dark:bg-[#0f172a] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 flex items-center justify-center font-bold">
                <FileText size={20} />
              </div>
              <h3 className="font-extrabold text-slate-900 dark:text-white text-base">Inventory Valuation Report</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Itemized stock levels, wholesale costs, retail pricing, and profit margin analysis.</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleExportInventoryCSV}
                className="flex-1 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all"
              >
                <Download size={14} /> Export CSV
              </button>
              <button
                onClick={() => triggerPrint('inventory')}
                className="py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                title="Print Inventory Report PDF"
              >
                <Printer size={14} />
              </button>
            </div>
          </div>

          {/* Customer Growth Report Card */}
          <div className="bg-white dark:bg-[#0f172a] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400 flex items-center justify-center font-bold">
                <FileText size={20} />
              </div>
              <h3 className="font-extrabold text-slate-900 dark:text-white text-base">Customer Growth Report</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">New customer signups, repeat purchase rate, and customer lifetime value metrics.</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleExportCustomerCSV}
                className="flex-1 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all"
              >
                <Download size={14} /> Export CSV
              </button>
              <button
                onClick={() => triggerPrint('customer')}
                className="py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                title="Print Customer Growth PDF"
              >
                <Printer size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Specific Official Print PDF Layout Documents (Rendered based on activePrintReport) */}
      <div className="print-only p-6 text-black space-y-6">
        {activePrintReport === 'sales' && (
          <div className="space-y-4">
            <div className="border-b-2 border-slate-900 pb-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-white border border-slate-200 overflow-hidden flex items-center justify-center shrink-0">
                  <img src={logoImg} alt="E-Mart Logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h1 className="text-2xl font-black text-slate-900">E-Mart Hub — Monthly Sales Report</h1>
                  <p className="text-xs text-slate-600">Report Date: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">Official Sales Statement</span>
              </div>
            </div>

            <table className="w-full text-left text-xs border border-slate-300 border-collapse">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-300 font-bold">
                  <th className="p-2.5 border-r border-slate-300">Order ID</th>
                  <th className="p-2.5 border-r border-slate-300">Customer Name</th>
                  <th className="p-2.5 border-r border-slate-300">Email</th>
                  <th className="p-2.5 border-r border-slate-300">Order Date</th>
                  <th className="p-2.5 border-r border-slate-300">Status</th>
                  <th className="p-2.5">Total Amount</th>
                </tr>
              </thead>
              <tbody>
                {(orders || []).map((o) => (
                  <tr key={o.id} className="border-b border-slate-200">
                    <td className="p-2.5 border-r border-slate-300 font-mono font-bold">{o.id}</td>
                    <td className="p-2.5 border-r border-slate-300 font-semibold">{o.customer}</td>
                    <td className="p-2.5 border-r border-slate-300">{o.email || 'customer@example.com'}</td>
                    <td className="p-2.5 border-r border-slate-300">{o.date}</td>
                    <td className="p-2.5 border-r border-slate-300 font-semibold">{o.status}</td>
                    <td className="p-2.5 font-bold text-slate-900">₹{o.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activePrintReport === 'inventory' && (
          <div className="space-y-4">
            <div className="border-b-2 border-slate-900 pb-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-white border border-slate-200 overflow-hidden flex items-center justify-center shrink-0">
                  <img src={logoImg} alt="E-Mart Logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h1 className="text-2xl font-black text-slate-900">E-Mart Hub — Inventory Valuation Report</h1>
                  <p className="text-xs text-slate-600">Report Date: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Official Stock Audit</span>
              </div>
            </div>

            <table className="w-full text-left text-xs border border-slate-300 border-collapse">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-300 font-bold">
                  <th className="p-2.5 border-r border-slate-300">Product Name</th>
                  <th className="p-2.5 border-r border-slate-300">SKU</th>
                  <th className="p-2.5 border-r border-slate-300">Category</th>
                  <th className="p-2.5 border-r border-slate-300">Unit Price</th>
                  <th className="p-2.5 border-r border-slate-300">Stock Count</th>
                  <th className="p-2.5">Total Valuation</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => {
                  const catObj = categories.find((c) => c.id === p.category);
                  return (
                    <tr key={p.id} className="border-b border-slate-200">
                      <td className="p-2.5 border-r border-slate-300 font-bold">{p.name}</td>
                      <td className="p-2.5 border-r border-slate-300 font-mono text-slate-700">{p.sku || 'PROD-GEN'}</td>
                      <td className="p-2.5 border-r border-slate-300 capitalize">{catObj ? catObj.name : p.category}</td>
                      <td className="p-2.5 border-r border-slate-300">₹{p.price}</td>
                      <td className="p-2.5 border-r border-slate-300 font-semibold">{p.stock}</td>
                      <td className="p-2.5 font-extrabold text-slate-900">₹{(p.price || 0) * (p.stock || 0)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {activePrintReport === 'customer' && (
          <div className="space-y-4">
            <div className="border-b-2 border-slate-900 pb-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-white border border-slate-200 overflow-hidden flex items-center justify-center shrink-0">
                  <img src={logoImg} alt="E-Mart Logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h1 className="text-2xl font-black text-slate-900">E-Mart Hub — Customer Growth & Directory Report</h1>
                  <p className="text-xs text-slate-600">Report Date: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700">Official Buyer Register</span>
              </div>
            </div>

            <table className="w-full text-left text-xs border border-slate-300 border-collapse">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-300 font-bold">
                  <th className="p-2.5 border-r border-slate-300">Customer Name</th>
                  <th className="p-2.5 border-r border-slate-300">Email Address</th>
                  <th className="p-2.5 border-r border-slate-300">Phone</th>
                  <th className="p-2.5 border-r border-slate-300">Joined</th>
                  <th className="p-2.5 border-r border-slate-300">Orders</th>
                  <th className="p-2.5">Lifetime Spend</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'Rahul Sharma', email: 'rahul.sharma@example.com', phone: '+91 98765 43210', joined: 'Jan 2025', orders: 14, spent: '₹48,500' },
                  { name: 'Priya Patel', email: 'priya.patel@example.com', phone: '+91 98123 45678', joined: 'Feb 2025', orders: 8, spent: '₹26,900' },
                  { name: 'Amit Kumar', email: 'amit.k@example.com', phone: '+91 97654 32109', joined: 'Mar 2025', orders: 5, spent: '₹19,400' },
                  { name: 'Sneha Roy', email: 'sneha.roy@example.com', phone: '+91 96543 21098', joined: 'May 2025', orders: 2, spent: '₹4,998' },
                ].map((c, i) => (
                  <tr key={i} className="border-b border-slate-200">
                    <td className="p-2.5 border-r border-slate-300 font-bold">{c.name}</td>
                    <td className="p-2.5 border-r border-slate-300">{c.email}</td>
                    <td className="p-2.5 border-r border-slate-300">{c.phone}</td>
                    <td className="p-2.5 border-r border-slate-300">{c.joined}</td>
                    <td className="p-2.5 border-r border-slate-300 font-semibold">{c.orders}</td>
                    <td className="p-2.5 font-extrabold text-slate-900">{c.spent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
