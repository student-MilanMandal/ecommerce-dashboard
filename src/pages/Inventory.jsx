import { useState } from 'react';
import {
  LuBoxes as Boxes,
  LuPlus as Plus,
  LuMinus as Minus,
  LuRefreshCw as RefreshCw,
} from 'react-icons/lu';
import { FiCheckCircle as CheckCircle2, FiAlertTriangle as AlertTriangle } from 'react-icons/fi';
import { useProducts } from '../context/ProductContext';
import StockBadge from '../components/common/StockBadge';
import { useToast } from '../context/ToastContext';

export default function Inventory() {
  const { products, updateStock } = useProducts();
  const { showSuccess } = useToast();

  const [filter, setFilter] = useState('all');

  const filteredProducts = products.filter((p) => {
    if (filter === 'low') return p.stock > 0 && p.stock <= 5;
    if (filter === 'out') return p.stock === 0;
    if (filter === 'healthy') return p.stock > 5;
    return true;
  });

  const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= 5).length;
  const outCount = products.filter((p) => p.stock === 0).length;

  const handleBulkReorder = () => {
    products.forEach((p) => {
      if (p.stock <= 5) {
        updateStock(p.id, 25);
      }
    });
    showSuccess('Stock restocked (+25 units) for all low/out-of-stock items!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 dark:text-white flex items-center gap-2">
            Stock & Inventory Control
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Track stock levels, replenish inventory, and avoid out-of-stock bottlenecks.
          </p>
        </div>

        {(lowStockCount > 0 || outCount > 0) && (
          <button
            onClick={handleBulkReorder}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/25 hover:brightness-110 transition-all self-start sm:self-auto"
          >
            <RefreshCw size={15} /> Quick Restock All (+25 Units)
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3 text-xs font-semibold">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 rounded-xl transition-colors ${
            filter === 'all'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          All Items ({products.length})
        </button>
        <button
          onClick={() => setFilter('low')}
          className={`px-3 py-1.5 rounded-xl transition-colors ${
            filter === 'low'
              ? 'bg-amber-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          Low Stock ({lowStockCount})
        </button>
        <button
          onClick={() => setFilter('out')}
          className={`px-3 py-1.5 rounded-xl transition-colors ${
            filter === 'out'
              ? 'bg-rose-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          Out of Stock ({outCount})
        </button>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-[#1e293b] text-slate-700 dark:text-slate-200 text-sm font-bold border-b border-slate-200 dark:border-slate-700/80">
                <th className="py-4 px-5">Product Name</th>
                <th className="py-4 px-5">SKU Code</th>
                <th className="py-4 px-5">Current Stock</th>
                <th className="py-4 px-5">Status</th>
                <th className="py-4 px-5 text-right">Adjust Stock Quantity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60 text-sm">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-700/30">
                  <td className="p-4 flex items-center gap-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                    />
                    <span className="font-bold text-slate-800 dark:text-white text-sm">
                      {product.name}
                    </span>
                  </td>
                  <td className="p-4 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {product.sku}
                  </td>
                  <td className="p-4 font-extrabold text-slate-900 dark:text-white">
                    {product.stock} units
                  </td>
                  <td className="p-4">
                    <StockBadge stock={product.stock} />
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => updateStock(product.id, -1)}
                        disabled={product.stock <= 0}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold disabled:opacity-30"
                      >
                        -1
                      </button>
                      <button
                        onClick={() => updateStock(product.id, 5)}
                        className="px-2.5 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 text-xs font-bold hover:bg-indigo-100"
                      >
                        +5
                      </button>
                      <button
                        onClick={() => updateStock(product.id, 20)}
                        className="px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-100"
                      >
                        +20
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
