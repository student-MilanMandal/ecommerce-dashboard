import { useState } from 'react';
import { Image, Plus, Trash2, Pencil } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useProducts } from '../context/ProductContext';

const INITIAL_BANNERS = [
  { id: 'bn1', title: 'Summer Electronics Sale', subtitle: 'Up to 40% OFF on premium headphones & laptops', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80', status: 'Active' },
  { id: 'bn2', title: 'New Arrival Fashion Collection', subtitle: 'Explore trendy apparel for the new season', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80', status: 'Active' },
];

export default function Banners() {
  const [banners, setBanners] = useState(INITIAL_BANNERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState(null);
  const [formData, setFormData] = useState({ title: '', subtitle: '', image: '', status: 'Active' });
  const { showSuccess } = useToast();
  const { addNotification, addActivity } = useProducts();

  const handleOpenAdd = () => {
    setEditingBanner(null);
    setFormData({ title: '', subtitle: '', image: '', status: 'Active' });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (banner) => {
    setEditingBanner(banner);
    setFormData({ title: banner.title, subtitle: banner.subtitle, image: banner.image, status: banner.status });
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingBanner) {
      setBanners((prev) =>
        prev.map((b) => (b.id === editingBanner.id ? { ...b, ...formData } : b))
      );
      showSuccess(`Banner "${formData.title}" updated`);
      if (addActivity) addActivity('Banner Updated', `Updated storefront hero banner "${formData.title}"`);
      if (addNotification) addNotification('Banner Updated', `Banner "${formData.title}" details updated.`, 'info');
    } else {
      setBanners((prev) => [{ ...formData, id: `bn-${Date.now()}` }, ...prev]);
      showSuccess('Banner created successfully');
      if (addActivity) addActivity('Banner Created', `Created storefront hero banner "${formData.title}"`);
      if (addNotification) addNotification('New Banner Created', `Storefront hero banner "${formData.title}" added.`, 'info');
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    const target = banners.find((b) => b.id === id);
    setBanners((prev) => prev.filter((b) => b.id !== id));
    showSuccess('Banner deleted');
    if (target) {
      if (addActivity) addActivity('Banner Deleted', `Deleted storefront banner "${target.title}"`);
      if (addNotification) addNotification('Banner Removed', `Storefront banner "${target.title}" was removed.`, 'warning');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            Store Banner Management
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Configure promotional hero banners on storefront homepage.</p>
        </div>

        <button onClick={handleOpenAdd} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md cursor-pointer">
          <Plus size={16} /> Add Banner
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {banners.map((bn) => (
          <div key={bn.id} className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm flex flex-col justify-between">
            <div className="relative h-44 bg-slate-900 overflow-hidden">
              <img src={bn.image} alt={bn.title} className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-4 flex flex-col justify-end">
                <h3 className="font-extrabold text-white text-lg">{bn.title}</h3>
                <p className="text-xs text-slate-200 mt-0.5 line-clamp-1">{bn.subtitle}</p>
              </div>
            </div>

            <div className="p-4 flex items-center justify-between">
              <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                {bn.status}
              </span>
              <div className="flex items-center gap-1">
                <button onClick={() => handleOpenEdit(bn)} className="p-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 rounded-xl cursor-pointer" title="Edit Banner">
                  <Pencil size={16} />
                </button>
                <button onClick={() => handleDelete(bn.id)} className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl cursor-pointer" title="Delete Banner">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] bg-slate-900/70 backdrop-blur-md p-4 flex items-center justify-center">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {editingBanner ? 'Edit Storefront Banner' : 'Add Storefront Banner'}
            </h3>
            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Title</label>
                <input type="text" required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Subtitle</label>
                <input type="text" value={formData.subtitle} onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Banner Image URL</label>
                <input type="url" required value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} placeholder="https://images.unsplash.com/..." className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none" />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-xs font-bold text-slate-500">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white">
                  {editingBanner ? 'Update Banner' : 'Save Banner'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
