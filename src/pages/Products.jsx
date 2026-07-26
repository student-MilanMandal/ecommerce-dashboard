import { useState, useMemo } from 'react';
import {
  LuPlus as Plus,
  LuSearch as Search,
  LuList as List,
  LuDownload as Download,
  LuTrash2 as Trash2,
  LuPencil as Pencil,
  LuMinus as Minus,
  LuRefreshCw as RefreshCw,
  LuTag as Tag,
  LuPackage as Package,
} from 'react-icons/lu';
import { FiGrid as Grid } from 'react-icons/fi';
import { useProducts } from '../context/ProductContext';
import StockBadge from '../components/common/StockBadge';
import ConfirmModal from '../components/modals/ConfirmModal';
import ProductModal from '../components/modals/ProductModal';
import ProductCard from '../components/products/ProductCard';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/formatters';
import { exportToCSV } from '../utils/exportCSV';

import { useLocation, useOutletContext } from 'react-router-dom';

export default function Products() {
  const location = useLocation();
  const outletContext = useOutletContext();
  const globalSearch = outletContext?.globalSearch || '';

  const {
    products,
    categories,
    loading,
    error,
    addProduct,
    updateProduct,
    deleteProduct,
    updateStock,
    bulkDeleteProducts,
  } = useProducts();

  const { showSuccess, showInfo, showError } = useToast();

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(location.state?.category || 'all');
  const [stockFilter, setStockFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'grid'

  // Selection state for bulk operations
  const [selectedIds, setSelectedIds] = useState([]);

  // Modals state
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Filtered & Sorted products calculation
  const filteredProducts = useMemo(() => {
    const effectiveSearch = (searchQuery || globalSearch).toLowerCase();

    return products
      .filter((p) => {
        const matchSearch =
          !effectiveSearch ||
          p.name.toLowerCase().includes(effectiveSearch) ||
          (p.sku && p.sku.toLowerCase().includes(effectiveSearch)) ||
          (p.category && p.category.toLowerCase().includes(effectiveSearch));

        const matchCategory =
          selectedCategory === 'all' || p.category === selectedCategory;

        let matchStock = true;
        if (stockFilter === 'instock') matchStock = p.stock > 5;
        if (stockFilter === 'lowstock') matchStock = p.stock > 0 && p.stock <= 5;
        if (stockFilter === 'outofstock') matchStock = p.stock === 0;

        return matchSearch && matchCategory && matchStock;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'stock-low') return a.stock - b.stock;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return (b.createdAt || 0) - (a.createdAt || 0) || String(b.id).localeCompare(String(a.id));
      });
  }, [products, searchQuery, selectedCategory, stockFilter, sortBy]);

  // Paginated list
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage]);

  // Selection handlers
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(paginatedProducts.map((p) => p.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleToggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Delete product action
  const handleDeleteConfirm = async () => {
    if (deleteTargetId) {
      try {
        await deleteProduct(deleteTargetId);
        showSuccess('Product removed successfully');
        setDeleteTargetId(null);
      } catch (err) {
        showError('Failed to delete product');
      }
    }
  };

  // Bulk delete action
  const handleBulkDeleteConfirm = () => {
    if (selectedIds.length > 0) {
      bulkDeleteProducts(selectedIds);
      showSuccess(`${selectedIds.length} products deleted`);
      setSelectedIds([]);
      setIsBulkDeleteModalOpen(false);
    }
  };

  // Save product (Add or Edit)
  const handleSaveProduct = async (formData) => {
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, formData);
        showSuccess(`"${formData.name}" updated successfully`);
      } else {
        await addProduct(formData);
        showSuccess(`"${formData.name}" added to catalog`);
      }
      setIsProductModalOpen(false);
      setEditingProduct(null);
    } catch (err) {
      showError('Failed to save product');
    }
  };

  // Export CSV
  const handleExportCSV = () => {
    if (products.length === 0) return;
    const headers = ['ID', 'SKU', 'Name', 'Category', 'Price', 'Stock', 'Status'];
    const rows = filteredProducts.map((p) => {
      const catObj = categories.find((c) => c.id === p.category);
      return {
        ID: p.id,
        SKU: p.sku || '',
        Name: p.name,
        Category: catObj ? catObj.name : p.category,
        Price: `₹${p.price}`,
        Stock: p.stock,
        Status: p.stock === 0 ? 'Out of Stock' : p.stock <= 5 ? 'Low Stock' : 'In Stock',
      };
    });
    exportToCSV('products_catalog_export.csv', headers, rows);
    showSuccess('Products exported to CSV file!');
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-80 gap-3">
        <RefreshCw className="animate-spin text-indigo-600 dark:text-indigo-400" size={36} />
        <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
          Loading product catalog...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-800 rounded-2xl p-6 text-center">
        <p className="font-bold text-base">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 dark:text-white flex items-center gap-2">
            Product Management
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 whitespace-nowrap shrink-0 inline-flex items-center">
              {filteredProducts.length} items
            </span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manage inventory, edit pricing, track stock levels, and organize products.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors border border-slate-200 dark:border-slate-700"
          >
            <Download size={15} /> Export CSV
          </button>

          <button
            onClick={() => {
              setEditingProduct(null);
              setIsProductModalOpen(true);
            }}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/25 transition-all"
          >
            <Plus size={16} /> Add New Product
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white dark:bg-slate-800/90 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-700/80 shadow-sm space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {/* Search */}
          <div className="relative sm:col-span-2">
            <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search by title or SKU..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-slate-50 dark:bg-slate-900/60 pl-9 pr-4 py-2.5 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white placeholder-slate-400 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-slate-50 dark:bg-slate-900/60 px-3 py-2.5 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 capitalize"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Stock Filter */}
          <div>
            <select
              value={stockFilter}
              onChange={(e) => {
                setStockFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-slate-50 dark:bg-slate-900/60 px-3 py-2.5 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Stock Levels</option>
              <option value="instock">In Stock (&gt; 5)</option>
              <option value="lowstock">Low Stock (1-5)</option>
              <option value="outofstock">Out of Stock (0)</option>
            </select>
          </div>

          {/* Sort By */}
          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900/60 px-3 py-2.5 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="newest">Sort: Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="stock-low">Stock: Lowest First</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* View Mode & Active Selection Bar */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700/60">
          <div className="flex items-center gap-2">
            {selectedIds.length > 0 && (
              <div className="flex items-center gap-2 animate-in fade-in">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-1 rounded-lg">
                  {selectedIds.length} selected
                </span>
                <button
                  onClick={() => setIsBulkDeleteModalOpen(true)}
                  className="flex items-center gap-1 text-xs font-semibold bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 px-3 py-1 rounded-lg hover:bg-rose-100 dark:hover:bg-rose-900/60 transition-colors"
                >
                  <Trash2 size={13} /> Bulk Delete
                </button>
              </div>
            )}
          </div>

          {/* Grid vs Table toggle */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900/80 p-1 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors ${
                viewMode === 'table'
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-white'
              }`}
              title="Table View"
            >
              <List size={16} /> <span className="hidden sm:inline">Table</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-white'
              }`}
              title="Grid View"
            >
              <Grid size={16} /> <span className="hidden sm:inline">Grid</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content Rendering: Table or Grid */}
      {paginatedProducts.length === 0 ? (
        <div className="bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-12 text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto">
            <Package size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">
            No products match your filter
          </h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Try adjusting your search keywords, clearing category filters, or add a new product.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setStockFilter('all');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Clear Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {paginatedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isSelected={selectedIds.includes(product.id)}
              onSelectToggle={handleToggleSelect}
              onEdit={(p) => {
                setEditingProduct(p);
                setIsProductModalOpen(true);
              }}
              onDelete={(id) => setDeleteTargetId(id)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-[#1e293b] text-slate-700 dark:text-slate-200 text-sm font-bold border-b border-slate-200 dark:border-slate-700/80">
                  <th className="p-4 w-10">
                    <input
                      type="checkbox"
                      checked={
                        paginatedProducts.length > 0 &&
                        paginatedProducts.every((p) => selectedIds.includes(p.id))
                      }
                      onChange={handleSelectAll}
                      className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                    />
                  </th>
                  <th className="p-4">Product Name</th>
                  <th className="p-4">SKU</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock Level</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60 text-sm">
                {paginatedProducts.map((product) => {
                  const catObj = categories.find((c) => c.id === product.category);
                  const isSelected = selectedIds.includes(product.id);

                  return (
                    <tr
                      key={product.id}
                      className={`hover:bg-indigo-50/30 dark:hover:bg-slate-700/30 transition-colors ${
                        isSelected ? 'bg-indigo-50/40 dark:bg-indigo-950/30' : ''
                      }`}
                    >
                      <td className="p-4">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleToggleSelect(product.id)}
                          className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                        />
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={
                              product.image ||
                              'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80'
                            }
                            alt={product.name}
                            className="w-11 h-11 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0 bg-slate-100 dark:bg-slate-900"
                          />
                          <div className="min-w-0">
                            <p className="font-bold text-slate-800 dark:text-white line-clamp-1 text-sm">
                              {product.name}
                            </p>
                            <p className="text-xs text-slate-400 line-clamp-1">
                              {product.description || 'No description'}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 font-mono text-xs text-slate-500 dark:text-slate-400 font-semibold">
                        {product.sku || 'PROD-GEN'}
                      </td>
                      <td className="p-4">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 capitalize">
                          <Tag size={11} className="text-indigo-500" />
                          {catObj ? catObj.name : product.category}
                        </span>
                      </td>
                      <td className="p-4 font-extrabold text-slate-900 dark:text-white">
                        {formatCurrency(product.price)}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => updateStock(product.id, -1)}
                            disabled={product.stock <= 0}
                            className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-30 transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="font-bold text-slate-800 dark:text-white min-w-[24px] text-center text-xs">
                            {product.stock}
                          </span>
                          <button
                            onClick={() => updateStock(product.id, 1)}
                            className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-row items-center gap-2 whitespace-nowrap">
                          <StockBadge stock={product.stock} />
                          <button
                            onClick={() =>
                              updateProduct(product.id, {
                                status: product.status === 'Inactive' ? 'Active' : 'Inactive',
                              })
                            }
                            className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-extrabold cursor-pointer transition-all ${
                              product.status === 'Inactive'
                                ? 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                                : 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border border-emerald-500/30'
                            }`}
                            title="Click to toggle Active / Inactive status"
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                product.status === 'Inactive' ? 'bg-slate-400' : 'bg-emerald-500 animate-pulse'
                              }`}
                            />
                            {product.status || 'Active'}
                          </button>
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => {
                              setEditingProduct(product);
                              setIsProductModalOpen(true);
                            }}
                            className="p-2 rounded-xl text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition-colors"
                            title="Edit"
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            onClick={() => setDeleteTargetId(product.id)}
                            className="p-2 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={15} />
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

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-200/80 dark:border-slate-800 text-xs font-semibold">
          <p className="text-slate-500 dark:text-slate-400 text-center sm:text-left">
            Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
            {Math.min(currentPage * itemsPerPage, filteredProducts.length)} of{' '}
            {filteredProducts.length} products
          </p>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 rounded-xl font-bold transition-all ${
                  currentPage === page
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Add / Edit Product Modal */}
      <ProductModal
        isOpen={isProductModalOpen}
        onClose={() => {
          setIsProductModalOpen(false);
          setEditingProduct(null);
        }}
        product={editingProduct}
        onSave={handleSaveProduct}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteTargetId !== null}
        title="Delete Product"
        message="Are you sure you want to delete this product? This action cannot be undone."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTargetId(null)}
      />

      {/* Bulk Delete Modal */}
      <ConfirmModal
        isOpen={isBulkDeleteModalOpen}
        title={`Delete ${selectedIds.length} Products`}
        message={`Are you sure you want to permanently remove these ${selectedIds.length} selected items from inventory?`}
        onConfirm={handleBulkDeleteConfirm}
        onCancel={() => setIsBulkDeleteModalOpen(false)}
      />
    </div>
  );
}
