import { useState } from 'react';
import { Ticket, Plus, Trash2, CheckCircle2, Clock } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useProducts } from '../context/ProductContext';

const INITIAL_COUPONS = [
  { id: 'c1', code: 'SUMMER25', discount: '25% OFF', type: 'Percentage', minSpend: 1999, status: 'Active', validUntil: '2026-08-31' },
  { id: 'c2', code: 'FLAT500', discount: '₹500 OFF', type: 'Fixed Amount', minSpend: 4999, status: 'Active', validUntil: '2026-09-15' },
  { id: 'c3', code: 'WELCOME10', discount: '10% OFF', type: 'Percentage', minSpend: 999, status: 'Expired', validUntil: '2026-06-30' },
];

export default function Coupons() {
  const [coupons, setCoupons] = useState(INITIAL_COUPONS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { showSuccess } = useToast();
  const { addNotification, addActivity } = useProducts();

  const INITIAL_FORM_STATE = { code: '', discount: '', type: 'Percentage', minSpend: 1000, validUntil: '' };
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);

  const handleCreate = (e) => {
    e.preventDefault();
    const newC = { ...formData, id: `c-${Date.now()}`, status: 'Active' };
    setCoupons((prev) => [newC, ...prev]);
    showSuccess(`Coupon code "${formData.code}" created!`);
    addActivity('Coupon Created', `Created promo coupon "${formData.code}" (${formData.discount})`);
    addNotification('Coupon Created', `Promo coupon "${formData.code}" was successfully added.`, 'category');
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
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            Discount Coupons
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              {coupons.length} coupons
            </span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Configure promotional discount codes and cart checkout incentives.</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md cursor-pointer"
        >
          <Plus size={16} /> Create Coupon
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {coupons.map((c) => (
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
              <span className={`font-extrabold px-2 py-0.5 rounded-md ${c.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                {c.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] bg-slate-900/70 backdrop-blur-md p-4 flex items-center justify-center">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Create Promo Coupon</h3>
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
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-xs font-bold text-slate-500">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white">Save Coupon</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
