import { useState, useEffect } from 'react';
import { FaRupeeSign, FaShoppingCart, FaBoxOpen, FaUsers, FaExclamationTriangle } from 'react-icons/fa';
import {
  LuPackage as Package,
  LuTags as Tags,
  LuPlus as Plus,
  LuArrowRight as ArrowRight,
  LuShieldCheck as ShieldCheck,
  LuZap as Zap,
  LuActivity as Activity,
  LuBoxes as Boxes,
} from 'react-icons/lu';
import {
  FiPlusCircle as PlusCircle,
  FiMinusCircle as MinusCircle,
  FiAlertTriangle as AlertTriangle,
} from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';
import StatCard from '../components/common/StatCard';
import StockBadge from '../components/common/StockBadge';
import { formatTimeAgo } from '../utils/formatters';

const CATEGORY_COLOR_MAP = {
  electronics: {
    gradient: 'from-blue-500 to-indigo-600',
    badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  },
  clothing: {
    gradient: 'from-pink-500 to-rose-600',
    badge: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
  },
  books: {
    gradient: 'from-amber-500 to-orange-600',
    badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  },
  home: {
    gradient: 'from-emerald-500 to-teal-600',
    badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  },
  beauty: {
    gradient: 'from-purple-500 to-indigo-600',
    badge: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  },
  default: {
    gradient: 'from-indigo-500 to-purple-600',
    badge: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  },
};

export default function Dashboard() {
  const { user: currentUser } = useAuth();
  const { products, categories, updateStock, activities, userProfile, orders } = useProducts();
  const navigate = useNavigate();

  // Metrics Calculation
  const totalProducts = products.length;
  const totalCategories = categories.length;
  const totalOrders = orders ? orders.length : 7;
  const totalRevenue = orders
    ? orders.filter((o) => o.paymentStatus === 'Paid' || o.status === 'Delivered').reduce((sum, o) => sum + (o.total || 0), 0)
    : 61994;
  const totalCustomers = orders ? new Set(orders.map((o) => o.email)).size : 5;

  const totalInventoryValue = products.reduce(
    (sum, p) => sum + (p.price || 0) * (p.stock || 0),
    0
  );

  const lowStockProducts = products.filter((p) => p.stock > 0 && p.stock <= 5);
  const outOfStockProducts = products.filter((p) => p.stock === 0);
  const totalLowStockAlerts = lowStockProducts.length + outOfStockProducts.length;

  // Category Distribution calculation
  const categoryStats = categories.map((cat) => {
    const count = products.filter((p) => p.category === cat.id).length;
    const percentage = totalProducts > 0 ? Math.round((count / totalProducts) * 100) : 0;
    const colors = CATEGORY_COLOR_MAP[cat.id] || CATEGORY_COLOR_MAP.default;

    return {
      ...cat,
      count,
      percentage,
      colors,
    };
  });

  const activeName = currentUser?.name || userProfile?.name || 'Milan Mandal';

  return (
    <div className="space-y-6">
      {/* Clean Welcome Header Banner */}
      <div className="bg-white dark:bg-[#0f172a] p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Welcome back, {activeName} 👋
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-xl font-normal leading-relaxed">
            Here is your store catalog performance summary, inventory alerts, and real-time operations activity.
          </p>
        </div>

        <button
          onClick={() => navigate('/products')}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm px-5 py-3 rounded-xl shadow-md shadow-indigo-600/20 transition-all cursor-pointer shrink-0 self-start sm:self-auto"
        >
          <Plus size={18} /> Manage Products
        </button>
      </div>

      {/* Metric Cards Grid - 5 Complete Cards (Revenue, Orders, Products, Customers, Stock) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        <StatCard
          title="Gross Revenue"
          value={`₹${totalRevenue.toLocaleString()}`}
          subtext="From paid orders"
          trend={true}
          icon={() => <FaRupeeSign size={20} />}
          colorScheme="emerald"
          onClick={() => navigate('/analytics')}
        />

        <StatCard
          title="Total Orders"
          value={totalOrders}
          subtext="Active customer orders"
          trend={true}
          icon={() => <FaShoppingCart size={20} />}
          colorScheme="blue"
          onClick={() => navigate('/orders')}
        />

        <StatCard
          title="Total Products"
          value={totalProducts}
          subtext="Active in catalog"
          icon={() => <FaBoxOpen size={20} />}
          colorScheme="indigo"
          onClick={() => navigate('/products')}
        />

        <StatCard
          title="Total Customers"
          value={totalCustomers}
          subtext="Registered & active buyers"
          icon={() => <FaUsers size={20} />}
          colorScheme="purple"
          onClick={() => navigate('/customers')}
        />

        <StatCard
          title="Stock Warnings"
          value={totalLowStockAlerts}
          subtext={`${outOfStockProducts.length} out, ${lowStockProducts.length} low`}
          icon={() => <FaExclamationTriangle size={20} />}
          colorScheme="rose"
          onClick={() => navigate('/inventory')}
        />
      </div>

      {/* Main Grid: Stock Replenishment & Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Low Stock Replenishment Box */}
        <div className="lg:col-span-2 bg-white dark:bg-[#0f172a] rounded-2xl p-4 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-extrabold text-slate-900 dark:text-white text-base sm:text-lg flex items-center gap-2">
                  <Boxes size={20} className="text-amber-500 shrink-0" /> Low Stock Items & Replenishment
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Quick 1-click stock updates for low inventory items.
                </p>
              </div>
              <button
                onClick={() => navigate('/inventory')}
                className="text-xs font-bold text-indigo-600 dark:text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer shrink-0"
              >
                View Inventory <ArrowRight size={14} />
              </button>
            </div>

            {lowStockProducts.length === 0 && outOfStockProducts.length === 0 ? (
              <div className="p-8 text-center bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800">
                <ShieldCheck size={36} className="text-emerald-500 mx-auto mb-2" />
                <p className="text-base font-bold text-slate-800 dark:text-white">
                  Inventory is Healthy!
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  All products currently have sufficient stock levels (&gt; 5 items).
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {[...outOfStockProducts, ...lowStockProducts].slice(0, 5).map((product) => (
                  <div
                    key={product.id}
                    className="py-3 flex items-center justify-between gap-3 min-w-0"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-slate-800 shrink-0"
                      />
                      <div className="min-w-0">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                          {product.name}
                        </h4>
                        <span className="text-xs font-mono text-slate-400">
                          {product.sku}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <StockBadge stock={product.stock} />

                      <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800">
                        <button
                          onClick={() => updateStock(product.id, -1)}
                          disabled={product.stock <= 0}
                          className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white disabled:opacity-30 cursor-pointer"
                          title="Decrease Stock"
                        >
                          <MinusCircle size={16} />
                        </button>
                        <span className="text-xs font-bold text-slate-900 dark:text-white px-1">
                          {product.stock}
                        </span>
                        <button
                          onClick={() => updateStock(product.id, 5)}
                          className="p-1 text-indigo-600 dark:text-cyan-400 hover:text-indigo-500 font-bold text-xs flex items-center gap-1 cursor-pointer"
                          title="Quick Add 5 Stock"
                        >
                          <PlusCircle size={16} /> <span className="text-xs font-extrabold">+5</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Catalog Breakdown & Activity Feed */}
        <div className="space-y-6">
          {/* Quick Shortcuts & Catalog Overview */}
          <div className="bg-white dark:bg-[#0f172a] rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 dark:text-white text-base flex items-center gap-2">
                <Zap size={18} className="text-indigo-600 dark:text-indigo-400" /> Catalog Overview
              </h3>
              <button
                onClick={() => navigate('/categories')}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                All Categories <ArrowRight size={13} />
              </button>
            </div>

            {/* Interactive Category List Cards with Max 5-Item Scroll Container */}
            <div className="space-y-2.5 pt-1 max-h-[280px] overflow-y-auto pr-3 sm:pr-4 custom-scrollbar">
              {categories.map((cat) => {
                const count = products.filter((p) => p.category === cat.id).length;

                return (
                  <div
                    key={cat.id}
                    onClick={() => navigate('/products', { state: { category: cat.id } })}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-100 dark:border-slate-800/80 hover:border-indigo-400 dark:hover:border-indigo-500/50 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 dark:bg-cyan-400 shrink-0" />
                      <span className="text-sm font-bold text-slate-800 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-cyan-400 transition-colors">
                        {cat.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`text-xs font-extrabold px-2.5 py-1 rounded-lg ${
                          count > 0
                            ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/80 dark:text-cyan-300'
                            : 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500'
                        }`}
                      >
                        {count} {count === 1 ? 'item' : 'items'}
                      </span>
                      <ArrowRight size={14} className="text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Activity Feed */}
          <div className="bg-white dark:bg-[#0f172a] rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <Activity size={18} className="text-emerald-500" /> Recent Activity
            </h3>

            <div className="space-y-3.5 max-h-60 overflow-y-auto pr-3 sm:pr-4 custom-scrollbar">
              {activities.length === 0 ? (
                <p className="text-xs text-slate-400">No activity recorded yet.</p>
              ) : (
                activities.map((act) => (
                  <div
                    key={act.id}
                    className="flex items-start gap-3 text-xs sm:text-sm pb-3 border-b border-slate-100 dark:border-slate-800/80 last:border-none"
                  >
                    <span className="w-2 h-2 rounded-full bg-indigo-500 dark:bg-cyan-400 mt-1.5 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-slate-900 dark:text-white truncate">
                        {act.action}
                      </p>
                      <p className="text-slate-500 dark:text-slate-300 text-xs mt-0.5">
                        {act.details}
                      </p>
                      <span className="text-[11px] text-slate-400 font-mono mt-1 block">
                        {formatTimeAgo(act.createdAt || act.id, act.time)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
