import { useState } from 'react';
import { Plus, Tag, Search, Pencil, Trash2, Globe, Sparkles, Building2 } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useProducts } from '../context/ProductContext';
import ConfirmModal from '../components/modals/ConfirmModal';

const INITIAL_BRANDS = [
  {
    id: 'b1',
    name: 'Apple',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
    category: 'electronics',
    productsCount: 14,
    website: 'https://apple.com',
    description: 'Premium smartphones, MacBooks, iPad tablets, and audio gear.',
  },
  {
    id: 'b2',
    name: 'Nike',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg',
    category: 'fashion',
    productsCount: 22,
    website: 'https://nike.com',
    description: 'Athletic footwear, streetwear apparel, and sports accessories.',
  },
  {
    id: 'b3',
    name: 'Sony',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Sony_logo.svg',
    category: 'electronics',
    productsCount: 9,
    website: 'https://sony.com',
    description: 'High-fidelity headphones, Bravia displays, and PlayStation gear.',
  },
  {
    id: 'b4',
    name: 'IKEA',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Ikea_logo.svg',
    category: 'home',
    productsCount: 18,
    website: 'https://ikea.com',
    description: 'Scandinavian modular furniture and modern living decor.',
  },
  {
    id: 'b5',
    name: "L'Oréal",
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/L%27Or%C3%A9al_logo.svg',
    category: 'beauty',
    productsCount: 11,
    website: 'https://loreal.com',
    description: 'Cosmetics, advanced skincare, hair care, and wellness items.',
  },
  {
    id: 'b6',
    name: 'Samsung',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg',
    category: 'electronics',
    productsCount: 16,
    website: 'https://samsung.com',
    description: 'Smartphones, OLED TVs, home appliances, and memory storage.',
  },
];

const PRESET_LOGOS = [
  { name: 'Apple', url: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
  { name: 'Nike', url: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg' },
  { name: 'Sony', url: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Sony_logo.svg' },
  { name: 'IKEA', url: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Ikea_logo.svg' },
  { name: "L'Oréal", url: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/L%27Or%C3%A9al_logo.svg' },
  { name: 'Samsung', url: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg' },
];

export default function Brands() {
  const [brands, setBrands] = useState(INITIAL_BRANDS);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingBrand, setEditingBrand] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const { showSuccess } = useToast();
  const { addNotification, addActivity } = useProducts();

  const [formData, setFormData] = useState({
    name: '',
    logo: '',
    category: 'electronics',
    website: '',
    description: '',
  });

  const filteredBrands = brands.filter(
    (b) =>
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingBrand(null);
    setFormData({
      name: '',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg',
      category: 'electronics',
      website: '',
      description: '',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (brand) => {
    setEditingBrand(brand);
    setFormData({ ...brand });
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingBrand) {
      setBrands((prev) =>
        prev.map((b) => (b.id === editingBrand.id ? { ...b, ...formData } : b))
      );
      showSuccess(`Brand "${formData.name}" updated`);
      if (addActivity) addActivity('Brand Updated', `Updated brand "${formData.name}"`);
      if (addNotification) addNotification('Brand Updated', `Brand "${formData.name}" profile modified.`, 'category');
    } else {
      const newBrand = { ...formData, id: `b-${Date.now()}`, productsCount: 0 };
      setBrands((prev) => [newBrand, ...prev]);
      showSuccess(`Brand "${formData.name}" created`);
      if (addActivity) addActivity('Brand Created', `Created brand "${formData.name}"`);
      if (addNotification) addNotification('New Brand Added', `Brand "${formData.name}" was added to catalog.`, 'category');
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    const target = brands.find((b) => b.id === deleteId);
    setBrands((prev) => prev.filter((b) => b.id !== deleteId));
    showSuccess('Brand profile deleted');
    if (target) {
      if (addActivity) addActivity('Brand Deleted', `Deleted brand "${target.name}"`);
      if (addNotification) addNotification('Brand Removed', `Brand "${target.name}" was removed from catalog.`, 'warning');
    }
    setDeleteId(null);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            Brand Management
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              {brands.length} partner brands
            </span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manage official partner brand logos, store catalogs, and manufacturer details.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-indigo-600/20 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} /> Add Brand Profile
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white dark:bg-[#0f172a] p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
        <Search size={18} className="text-slate-400" />
        <input
          type="text"
          placeholder="Search brand name or catalog details..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent text-sm font-semibold text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
        />
      </div>

      {/* Brand Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredBrands.map((brand) => (
          <div
            key={brand.id}
            className="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-start justify-between mb-4">
                {/* Official Brand Logo Box */}
                <div className="w-16 h-14 rounded-2xl bg-white p-2.5 flex items-center justify-center border border-slate-200 shadow-inner shrink-0 overflow-hidden relative">
                  {brand.logo ? (
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="max-h-full max-w-full object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        if (e.currentTarget.nextSibling) {
                          e.currentTarget.nextSibling.style.display = 'flex';
                        }
                      }}
                    />
                  ) : null}
                  <div
                    className="w-full h-full items-center justify-center text-slate-800 font-extrabold text-sm uppercase bg-slate-100 rounded-xl"
                    style={{ display: brand.logo ? 'none' : 'flex' }}
                  >
                    {brand.name.substring(0, 2)}
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenEdit(brand)}
                    className="p-2 rounded-xl text-slate-400 hover:text-indigo-600 dark:hover:text-cyan-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    title="Edit Brand Profile"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => setDeleteId(brand.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                    title="Delete Brand"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                {brand.name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                {brand.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Tag size={13} className="text-indigo-500" /> {brand.productsCount} Products
              </span>
              {brand.website && (
                <a
                  href={brand.website}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-indigo-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
                >
                  <Globe size={13} /> Visit Site
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Brand Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] bg-slate-900/70 backdrop-blur-md p-4 flex items-center justify-center">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
              <Building2 size={20} className="text-indigo-500" />
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {editingBrand ? 'Edit Brand Profile' : 'Add Official Brand'}
              </h2>
            </div>

            <form onSubmit={handleSave} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Brand Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Samsung"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Official Logo Image URL
                </label>
                <input
                  type="url"
                  required
                  value={formData.logo}
                  onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
                  placeholder="https://upload.wikimedia.org/..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              {/* Sample Preset Logo Selector */}
              <div>
                <span className="block text-[11px] font-bold text-slate-400 mb-1.5 uppercase">
                  Or pick a sample logo preset:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_LOGOS.map((preset) => (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => setFormData({ ...formData, name: formData.name || preset.name, logo: preset.url })}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors"
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Official Website URL
                </label>
                <input
                  type="url"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  placeholder="https://brandname.com"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief summary of products made by this brand..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-md cursor-pointer"
                >
                  Save Brand
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={deleteId !== null}
        title="Delete Brand Profile"
        message="Are you sure you want to remove this brand profile from your catalog?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
