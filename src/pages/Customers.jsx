import { useState } from 'react';
import { Users as UsersIcon, Plus, Search, Mail, Phone, Calendar, ShoppingBag, Download, Pencil, Trash2, X, Check } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { useToast } from '../context/ToastContext';
import { exportToCSV } from '../utils/exportCSV';
import ConfirmModal from '../components/modals/ConfirmModal';

const INITIAL_CUSTOMERS = [
  { id: 'c1', name: 'Rahul Sharma', email: 'rahul.sharma@example.com', phone: '+91 98765 43210', totalOrders: 14, totalSpent: 48500, joined: 'Jan 2025', status: 'Active' },
  { id: 'c2', name: 'Priya Patel', email: 'priya.patel@example.com', phone: '+91 98123 45678', totalOrders: 8, totalSpent: 26900, joined: 'Feb 2025', status: 'Active' },
  { id: 'c3', name: 'Amit Kumar', email: 'amit.k@example.com', phone: '+91 97654 32109', totalOrders: 5, totalSpent: 19400, joined: 'Mar 2025', status: 'Active' },
  { id: 'c4', name: 'Sneha Roy', email: 'sneha.roy@example.com', phone: '+91 96543 21098', totalOrders: 2, totalSpent: 4998, joined: 'May 2025', status: 'Inactive' },
];

import { useProducts } from '../context/ProductContext';

export default function Customers() {
  const {
    customers,
    orders,
    addCustomer,
    updateCustomer,
    toggleCustomerStatus,
    deleteCustomer: deleteCustomerCtx,
    addNotification,
    addActivity,
  } = useProducts();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [activeCustomerTab, setActiveCustomerTab] = useState('profile');
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const { showSuccess } = useToast();

  const [formData, setFormData] = useState({ name: '', email: '', phone: '', status: 'Active' });

  const filtered = (customers || []).filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingCustomer(null);
    setFormData({ name: '', email: '', phone: '', status: 'Active' });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (customer) => {
    setEditingCustomer(customer);
    setFormData({ name: customer.name, email: customer.email, phone: customer.phone, status: customer.status });
    setIsModalOpen(true);
  };

  const handleToggleStatus = (customer) => {
    if (toggleCustomerStatus) {
      toggleCustomerStatus(customer.id);
      const nextStatus = customer.status === 'Active' ? 'Inactive' : 'Active';
      showSuccess(`Customer "${customer.name}" marked as ${nextStatus}!`);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingCustomer) {
      if (updateCustomer) {
        updateCustomer(editingCustomer.id, formData);
      }
      showSuccess(`Customer "${formData.name}" updated!`);
    } else {
      if (addCustomer) {
        addCustomer(formData);
      }
      showSuccess(`Customer "${formData.name}" added!`);
    }
    setIsModalOpen(false);
  };

  const handleDeleteConfirm = () => {
    if (deleteCustomerCtx) {
      deleteCustomerCtx(deleteId);
    }
    showSuccess('Customer deleted');
    setDeleteId(null);
  };

  const handleExportCSV = () => {
    const headers = ['Customer Name', 'Email', 'Phone', 'Total Orders', 'Total Spent', 'Joined Date', 'Status'];
    const rows = filtered.map((c) => ({
      'Customer Name': c.name,
      Email: c.email,
      Phone: c.phone,
      'Total Orders': c.totalOrders,
      'Total Spent': `₹${c.totalSpent}`,
      'Joined Date': c.joined,
      Status: c.status,
    }));
    exportToCSV('customers_export.csv', headers, rows);
    showSuccess('Customer list exported to CSV file!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            Customer Directory
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 whitespace-nowrap shrink-0 inline-flex items-center">
              {customers.length} total
            </span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            View customer profiles, add new buyers, and manage account statuses.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors border border-slate-200 dark:border-slate-700 cursor-pointer"
          >
            <Download size={15} /> Export CSV
          </button>
          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md cursor-pointer"
          >
            <Plus size={16} /> Add Customer
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white dark:bg-[#0f172a] p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
        <Search size={18} className="text-slate-400" />
        <input
          type="text"
          placeholder="Search customer by name or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent text-sm font-semibold text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
        />
      </div>

      {/* Customer Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((cust) => (
          <div
            key={cust.id}
            className="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-extrabold text-lg flex items-center justify-center border border-indigo-200 dark:border-indigo-800">
                  {cust.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 dark:text-white text-base">{cust.name}</h3>
                  <span className="text-xs font-semibold text-slate-400 flex items-center gap-1 mt-0.5">
                    <Mail size={12} /> {cust.email}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleToggleStatus(cust)}
                  title="Click to toggle status (Active / Inactive)"
                  className={`text-xs font-extrabold px-2.5 py-1 rounded-lg border cursor-pointer hover:scale-105 transition-all ${
                    cust.status === 'Active' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800' : 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-400 border-slate-200'
                  }`}
                >
                  {cust.status}
                </button>
                <button
                  onClick={() => handleOpenEdit(cust)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors"
                  title="Edit Customer"
                >
                  <Pencil size={15} />
                </button>
                <button
                  onClick={() => setDeleteId(cust.id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 transition-colors"
                  title="Delete Customer"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 dark:border-slate-800/80 my-3 text-xs">
              <div>
                <span className="text-slate-400 font-bold block uppercase text-[10px]">Orders</span>
                <span className="font-extrabold text-slate-900 dark:text-white text-sm">{cust.totalOrders}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold block uppercase text-[10px]">Total Spent</span>
                <span className="font-mono font-extrabold text-emerald-500 text-sm">{formatCurrency(cust.totalSpent)}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold block uppercase text-[10px]">Customer Since</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300 text-xs">{cust.joined}</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedCustomer(cust)}
              className="w-full py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <UsersIcon size={14} /> View Full Profile
            </button>
          </div>
        ))}
      </div>

      {/* View Full Profile & Order History Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-[9999] bg-slate-900/70 backdrop-blur-md p-4 flex items-center justify-center">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="font-extrabold text-slate-900 dark:text-white text-lg">{selectedCustomer.name}</h3>
                <p className="text-xs text-slate-400 font-medium">{selectedCustomer.email}</p>
              </div>
              <button onClick={() => setSelectedCustomer(null)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white p-1 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="flex border-b border-slate-100 dark:border-slate-800 gap-4 text-xs font-bold">
              <button
                onClick={() => setActiveCustomerTab('profile')}
                className={`pb-2 border-b-2 transition-colors cursor-pointer ${
                  activeCustomerTab === 'profile'
                    ? 'border-indigo-600 text-indigo-600 dark:text-cyan-400'
                    : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                }`}
              >
                Customer Profile
              </button>
              <button
                onClick={() => setActiveCustomerTab('orders')}
                className={`pb-2 border-b-2 transition-colors cursor-pointer ${
                  activeCustomerTab === 'orders'
                    ? 'border-indigo-600 text-indigo-600 dark:text-cyan-400'
                    : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                }`}
              >
                Order History ({orders.filter((o) => o.email?.toLowerCase() === selectedCustomer.email?.toLowerCase() || o.customer?.toLowerCase().includes(selectedCustomer.name?.toLowerCase())).length})
              </button>
            </div>

            {activeCustomerTab === 'profile' ? (
              <div className="space-y-3 text-xs pt-1">
                <p className="flex items-center gap-2 text-slate-600 dark:text-slate-300 font-medium">
                  <Mail size={15} className="text-indigo-500 shrink-0" /> {selectedCustomer.email}
                </p>
                <p className="flex items-center gap-2 text-slate-600 dark:text-slate-300 font-medium">
                  <Phone size={15} className="text-emerald-500 shrink-0" /> {selectedCustomer.phone || 'No phone provided'}
                </p>
                <p className="flex items-center gap-2 text-slate-600 dark:text-slate-300 font-medium">
                  <Calendar size={15} className="text-amber-500 shrink-0" /> Account Created: {selectedCustomer.joined}
                </p>
                <p className="flex items-center gap-2 text-slate-600 dark:text-slate-300 font-medium">
                  <ShoppingBag size={15} className="text-purple-500 shrink-0" /> Total Orders Placed: {selectedCustomer.totalOrders || 0}
                </p>
                <p className="flex items-center gap-2 text-slate-600 dark:text-slate-300 font-medium">
                  <ShoppingBag size={15} className="text-emerald-500 shrink-0" /> Lifetime Spend: {formatCurrency(selectedCustomer.totalSpent)}
                </p>
              </div>
            ) : (
              <div className="max-h-60 overflow-y-auto space-y-2 custom-scrollbar pr-1 pt-1">
                {orders.filter((o) => o.email?.toLowerCase() === selectedCustomer.email?.toLowerCase() || o.customer?.toLowerCase().includes(selectedCustomer.name?.toLowerCase())).length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-4">No order history found for this customer.</p>
                ) : (
                  orders
                    .filter((o) => o.email?.toLowerCase() === selectedCustomer.email?.toLowerCase() || o.customer?.toLowerCase().includes(selectedCustomer.name?.toLowerCase()))
                    .map((order) => (
                      <div key={order.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs">
                        <div>
                          <p className="font-extrabold text-slate-900 dark:text-white">{order.id}</p>
                          <p className="text-[10px] text-slate-400">{order.date} • {order.itemsCount} items</p>
                        </div>
                        <div className="text-right">
                          <p className="font-extrabold text-indigo-600 dark:text-cyan-400">{formatCurrency(order.total)}</p>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))
                )}
              </div>
            )}

            <button onClick={() => setSelectedCustomer(null)} className="w-full py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs cursor-pointer hover:bg-indigo-700">
              Close Profile
            </button>
          </div>
        </div>
      )}

      {/* Add / Edit Customer Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] bg-slate-900/70 backdrop-blur-md p-4 flex items-center justify-center">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {editingCustomer ? 'Edit Customer' : 'Add New Customer'}
            </h3>
            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Phone Number</label>
                <input
                  type="text"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-xs font-bold text-slate-500">Cancel</button>
                <button type="submit" className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white">
                  <Check size={16} /> Save Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      <ConfirmModal
        isOpen={deleteId !== null}
        title="Delete Customer Profile"
        message="Are you sure you want to delete this customer profile from the system?"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
