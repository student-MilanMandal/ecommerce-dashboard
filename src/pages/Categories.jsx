import { useState, useMemo } from 'react';
import {
  LuPlus as Plus,
  LuTags as Tags,
  LuPencil as Pencil,
  LuTrash2 as Trash2,
  LuSearch as Search,
  LuFilter as Filter,
  LuList as List,
  LuArrowRight as ArrowRight,
  LuPackage as Package,
  LuIndianRupee as IndianRupee,
} from 'react-icons/lu';
import { FiGrid as Grid } from 'react-icons/fi';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import CategoryModal, { CATEGORY_COLORS } from '../components/modals/CategoryModal';
import ConfirmModal from '../components/modals/ConfirmModal';
import CategoryCard from '../components/categories/CategoryCard';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/formatters';

export default function Categories() {
  const outletContext = useOutletContext();
  const globalSearch = outletContext?.globalSearch || '';
  const { categories, products, addCategory, updateCategory, deleteCategory } = useProducts();
  const { showSuccess, showError } = useToast();
  const navigate = useNavigate();

  // Search, Filter & Sort States
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'populated' | 'empty'
  const [sortBy, setSortBy] = useState('products'); // 'products' | 'value' | 'name'
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'

  // Modal States
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  // Compute stats per category
  const categoryStatsMap = useMemo(() => {
    const map = {};
    categories.forEach((cat) => {
      const catProducts = products.filter((p) => p.category === cat.id);
      const count = catProducts.length;
      const totalValue = catProducts.reduce((sum, p) => sum + (p.price || 0) * (p.stock || 0), 0);
      map[cat.id] = { count, totalValue };
    });
    return map;
  }, [categories, products]);

  // Filter & Sort
  const filteredCategories = useMemo(() => {
    const effectiveSearch = (searchQuery || globalSearch).toLowerCase();

    return categories
      .filter((cat) => {
        const stats = categoryStatsMap[cat.id] || { count: 0, totalValue: 0 };
        const matchesSearch =
          !effectiveSearch ||
          cat.name.toLowerCase().includes(effectiveSearch) ||
          cat.id.toLowerCase().includes(effectiveSearch) ||
          (cat.description && cat.description.toLowerCase().includes(effectiveSearch));

        if (!matchesSearch) return false;
        if (activeFilter === 'populated') return stats.count > 0;
        if (activeFilter === 'empty') return stats.count === 0;

        return true;
      })
      .sort((a, b) => {
        const statsA = categoryStatsMap[a.id] || { count: 0, totalValue: 0 };
        const statsB = categoryStatsMap[b.id] || { count: 0, totalValue: 0 };

        if (sortBy === 'products') return statsB.count - statsA.count;
        if (sortBy === 'value') return statsB.totalValue - statsA.totalValue;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return 0;
      });
  }, [categories, searchQuery, activeFilter, sortBy, categoryStatsMap]);

  // Actions
  const handleSaveCategory = (data) => {
    try {
      if (editingCategory) {
        updateCategory(editingCategory.id, data);
        showSuccess(`Category "${data.name}" updated`);
      } else {
        addCategory(data);
        showSuccess(`Category "${data.name}" created`);
      }
      setIsCategoryModalOpen(false);
      setEditingCategory(null);
    } catch {
      showError('Failed to save category');
    }
  };

  const handleDeleteConfirm = () => {
    if (deleteId) {
      deleteCategory(deleteId);
      showSuccess('Category deleted successfully');
      setDeleteId(null);
    }
  };

  const getColorTheme = (colorId) => {
    return CATEGORY_COLORS.find((c) => c.id === colorId) || CATEGORY_COLORS[0];
  };

  return (
    <div className="space-y-6">
      {/* Clean Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            Categories Management
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 whitespace-nowrap shrink-0 inline-flex items-center">
              {categories.length} active
            </span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Organize catalog groupings and monitor inventory values per category.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingCategory(null);
            setIsCategoryModalOpen(true);
          }}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-indigo-600/20 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} /> Add Category
        </button>
      </div>

      {/* Spacious, Clean & Elegant Search & Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
        {/* Left: Search Input */}
        <div className="relative flex-1 max-w-md w-full">
          <Search size={18} className="absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search categories by title or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-[#0f172a] pl-10 pr-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold text-slate-900 dark:text-white placeholder-slate-400 border border-slate-200 dark:border-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
          />
        </div>

        {/* Right: Filter Pills, Sort Dropdown & View Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 justify-between md:justify-end w-full md:w-auto">
          {/* Filter Pills */}
          <div className="flex items-center bg-white dark:bg-[#0f172a] p-1 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-x-auto custom-scrollbar flex-nowrap max-w-full shrink-0">
            {[
              { id: 'all', label: 'All Categories' },
              { id: 'populated', label: 'With Products' },
              { id: 'empty', label: 'Empty' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Sort Dropdown & View Mode */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Sort Dropdown */}
            <div className="flex items-center gap-1.5 bg-white dark:bg-[#0f172a] px-3 py-2 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
              <Filter size={14} className="text-slate-400 shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs sm:text-sm font-bold text-slate-800 dark:text-white focus:outline-none cursor-pointer"
              >
                <option value="products" className="dark:bg-slate-900">Sort: Most Products</option>
                <option value="value" className="dark:bg-slate-900">Sort: Highest Value</option>
                <option value="name" className="dark:bg-slate-900">Sort: Name (A-Z)</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-white dark:bg-[#0f172a] p-1 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 sm:p-2 rounded-xl transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
                title="Grid View"
              >
                <Grid size={16} />
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-1.5 sm:p-2 rounded-xl transition-colors cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
                title="Table View"
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Categories Display */}
      {filteredCategories.length === 0 ? (
        <div className="p-10 text-center bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200 dark:border-slate-800/80 space-y-2">
          <Tags size={36} className="text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-800 dark:text-white">No categories found</h3>
          <p className="text-xs text-slate-400">Try clearing your search query or filters.</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredCategories.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              stats={categoryStatsMap[cat.id] || { count: 0, totalValue: 0 }}
              colorTheme={getColorTheme(cat.color)}
              onEdit={() => {
                setEditingCategory(cat);
                setIsCategoryModalOpen(true);
              }}
              onDelete={() => setDeleteId(cat.id)}
              onNavigateProducts={() => navigate('/products', { state: { category: cat.id } })}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800/90 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700/80 bg-slate-100 dark:bg-[#1e293b] text-sm font-bold text-slate-700 dark:text-slate-200">
                  <th className="py-4 px-6">Category Name</th>
                  <th className="py-4 px-6">Description</th>
                  <th className="py-4 px-6">Products Count</th>
                  <th className="py-4 px-6">Stock Valuation</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-sm">
                {filteredCategories.map((cat) => {
                  const stats = categoryStatsMap[cat.id] || { count: 0, totalValue: 0 };
                  const colorTheme = getColorTheme(cat.color);

                  return (
                    <tr key={cat.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-900/70 transition-colors">
                      <td className="py-4 px-6 font-extrabold text-slate-900 dark:text-white">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl ${colorTheme.badgeBg} ${colorTheme.text} flex items-center justify-center font-bold border ${colorTheme.border}`}>
                            <Tags size={18} />
                          </div>
                          <span className="text-base font-extrabold text-slate-900 dark:text-white">{cat.name}</span>
                          <span className={`w-2.5 h-2.5 rounded-full ${colorTheme.bg} inline-block`} />
                        </div>
                      </td>
                      <td className="py-4 px-6 text-sm font-medium text-slate-600 dark:text-slate-300 max-w-xs truncate">
                        {cat.description || 'No description provided.'}
                      </td>
                      <td className="py-4 px-6 text-base font-extrabold text-slate-900 dark:text-white">
                        {stats.count} items
                      </td>
                      <td className="py-4 px-6 font-mono text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                        {formatCurrency(stats.totalValue)}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => navigate('/products', { state: { category: cat.id } })}
                            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                          >
                            View Products
                          </button>
                          <button
                            onClick={() => {
                              setEditingCategory(cat);
                              setIsCategoryModalOpen(true);
                            }}
                            className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors cursor-pointer"
                            title="Edit"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            onClick={() => setDeleteId(cat.id)}
                            className="p-2 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/60 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Category Creation / Edit Modal */}
      <CategoryModal
        isOpen={isCategoryModalOpen}
        onClose={() => {
          setIsCategoryModalOpen(false);
          setEditingCategory(null);
        }}
        category={editingCategory}
        onSave={handleSaveCategory}
      />

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={deleteId !== null}
        title="Delete Category"
        message="Are you sure you want to delete this category? Products in this category will remain in the catalog, but will require category reassignment."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
