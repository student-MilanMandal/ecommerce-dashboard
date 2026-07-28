import { useState } from 'react';
import {
  LuTicket as Ticket,
  LuPlus as Plus,
  LuTrash2 as Trash2,
  LuClock as Clock,
  LuX as X,
} from 'react-icons/lu';
import { FiCheckCircle as CheckCircle2 } from 'react-icons/fi';
import { useToast } from '../context/ToastContext';
import { useProducts } from '../context/ProductContext';


export default function Coupons() {
  const { coupons = [], setCoupons, addNotification, addActivity } = useProducts();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { showSuccess } = useToast();

  const INITIAL_FORM_STATE = { code: '', discount: '', type: 'Percentage', minSpend: 1000, validUntil: '' };
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);

  const getCouponStatus = (coupon) => {
    if (coupon.validUntil) {
      const todayStr = new Date().toISOString().split('T')[0];
      if (coupon.validUntil < todayStr) {
        return 'Expired';
      }
    }
    return coupon.status || 'Active';
  };

  const handleCreate = (e) => {
    e.preventDefault();
    const codeStr = (formData.code || '').trim().toUpperCase();
    if (!codeStr) return;

    const validUntilDate = formData.validUntil || new Date().toISOString().split('T')[0];
    const todayStr = new Date().toISOString().split('T')[0];
    const initialStatus = validUntilDate < todayStr ? 'Expired' : 'Active';

    const newC = {
      ...formData,
      code: codeStr,
      discount: formData.discount.trim() || '10% OFF',
      minSpend: Number(formData.minSpend) || 0,
      validUntil: validUntilDate,
      id: `c-${Date.now()}`,
      status: initialStatus,
    };

    setCoupons((prev) => [newC, ...(Array.isArray(prev) ? prev : [])]);
    if (showSuccess) showSuccess(`Coupon code "${codeStr}" created!`);

    try {
      if (typeof addActivity === 'function') addActivity('Coupon Created', `Created promo coupon "${codeStr}" (${newC.discount})`);
      if (typeof addNotification === 'function') addNotification('Coupon Created', `Promo coupon "${codeStr}" was successfully added.`, 'category');
    } catch (err) {
      console.error('Notification log error:', err);
    }

    setFormData(INITIAL_FORM_STATE);
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    const target = coupons.find((c) => c.id === id);
    setCoupons((prev) => prev.filter((c) => c.id !== id));
    showSuccess('Coupon removed');
    if (target) {
      addActivity('Coupon Deleted', `Removed promo coupon "${target.code}"`);
      addNotification('Coupon Removed', `Promo coupon "${target.code}" was deleted.`, 'warning');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Discount Coupons
            </h1>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/60 shrink-0">
              {coupons.length} coupons
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Configure promotional discount codes and cart checkout incentives.</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md cursor-pointer whitespace-nowrap self-start sm:self-auto shrink-0"
        >
          <Plus size={16} /> Create Coupon
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {coupons.map((c) => {
          const currentStatus = getCouponStatus(c);
          const isActive = currentStatus === 'Active';

          return (
            <div key={c.id} className="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    <Ticket size={20} className="text-indigo-600 dark:text-cyan-400" />
                    <span className="font-mono font-extrabold text-lg tracking-wider text-slate-900 dark:text-white">{c.code}</span>
                  </div>
                  <button onClick={() => handleDelete(c.id)} className="p-1 text-slate-400 hover:text-rose-600">
                    <Trash2 size={16} />
                  </button>
                </div>
                <p className="text-2xl font-extrabold text-indigo-600 dark:text-cyan-400">{c.discount}</p>
                <p className="text-xs text-slate-400 mt-1">Min purchase: ₹{c.minSpend}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-500 dark:text-slate-400">Valid till: {c.validUntil}</span>
                <span
                  className={`font-extrabold px-2.5 py-1 rounded-lg text-xs ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                      : 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-200 dark:border-rose-800'
                  }`}
                >
                  {currentStatus}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-[9999] bg-slate-900/70 backdrop-blur-md p-4 flex items-center justify-center cursor-pointer"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Create Promo Coupon</h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white p-1 rounded-lg cursor-pointer"
                title="Close"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Coupon Code</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. FESTIVE20"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono text-slate-900 dark:text-white uppercase focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Discount Label</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 20% OFF"
                    value={formData.discount}
                    onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Min Spend (₹)</label>
                  <input
                    type="number"
                    value={formData.minSpend}
                    onChange={(e) => setFormData({ ...formData, minSpend: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Expiry Date</label>
                <input
                  type="date"
                  required
                  value={formData.validUntil}
                  onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-xs font-bold text-slate-500 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer shadow-md">Save Coupon</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
