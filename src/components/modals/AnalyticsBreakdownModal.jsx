import { createPortal } from 'react-dom';
import {
  LuX as X,
  LuTrendingUp as TrendingUp,
  LuPackage as Package,
  LuShoppingCart as ShoppingCart,
  LuIndianRupee as IndianRupee,
  LuArrowRight as ArrowRight,
  LuInfo as Info,
  LuShieldCheck as ShieldCheck,
  LuClock as Clock,
  LuLayers as Layers,
} from 'react-icons/lu';
import { formatCurrency } from '../../utils/formatters';
import { useNavigate } from 'react-router-dom';

export default function AnalyticsBreakdownModal({ isOpen, onClose, modalType, data = {} }) {
  const navigate = useNavigate();

  if (!isOpen || !modalType) return null;

  const { orders = [], products = [], categories = [] } = data;

  // Paid orders contributing to revenue & AOV
  const paidOrders = orders.filter(
    (o) => o.paymentStatus === 'Paid' || o.status === 'Delivered' || o.status === 'Shipped' || o.status === 'Processing'
  );
  const grossRevenue = paidOrders.reduce((sum, o) => sum + (o.total || 0), 0);
  const totalOrdersProcessed = orders.length;
  const avgOrderValue = paidOrders.length > 0 ? Math.round(grossRevenue / paidOrders.length) : 0;
  const totalCatalogValuation = products.reduce((sum, p) => sum + (p.price || 0) * (p.stock || 0), 0);

  // Status breakdown for orders
  const statusCounts = orders.reduce((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1;
    return acc;
  }, {});

  const renderContent = () => {
    switch (modalType) {
      case 'revenue':
        return (
          <div className="space-y-5">
            {/* Top Metric Header */}
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Total Gross Revenue
                </span>
                <p className="text-3xl font-black text-slate-900 dark:text-white mt-0.5">
                  {formatCurrency(grossRevenue)}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-emerald-500" />
                  Calculated from <strong>{paidOrders.length} paid & fulfilled orders</strong>
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  navigate('/orders');
                }}
                className="self-start sm:self-auto px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
              >
                Go to Orders Page <ArrowRight size={14} />
              </button>
            </div>

            {/* Formula Explanation */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 text-xs text-slate-600 dark:text-slate-300 space-y-1">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Info size={14} className="text-indigo-500" /> How is Gross Revenue calculated?
              </span>
              <p>
                Gross Revenue is computed by taking the total invoice sum of all orders marked as 
                <span className="font-semibold text-emerald-600 dark:text-emerald-400"> Paid</span> or in active delivery status 
                (<em>Delivered, Shipped, Processing</em>). Unpaid or pending orders are excluded from revenue.
              </p>
            </div>

            {/* Data Source Table */}
            <div>
              <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2.5">
                Contributing Paid Orders ({paidOrders.length})
              </h4>
              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 dark:bg-slate-800/80 font-bold text-slate-700 dark:text-slate-300">
                    <tr>
                      <th className="py-2.5 px-3">Order ID</th>
                      <th className="py-2.5 px-3">Customer</th>
                      <th className="py-2.5 px-3">Date</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-3 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 text-slate-800 dark:text-slate-200 font-medium">
                    {paidOrders.map((o) => (
                      <tr key={o.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="py-2.5 px-3 font-extrabold text-indigo-600 dark:text-indigo-400">{o.id}</td>
                        <td className="py-2.5 px-3 font-semibold">{o.customer}</td>
                        <td className="py-2.5 px-3 text-slate-500 dark:text-slate-400">{o.date}</td>
                        <td className="py-2.5 px-3">
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400">
                            {o.status}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-right font-extrabold text-slate-900 dark:text-white">
                          {formatCurrency(o.total)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'valuation':
        return (
          <div className="space-y-5">
            {/* Top Metric Header */}
            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                  Total Catalog Valuation
                </span>
                <p className="text-3xl font-black text-slate-900 dark:text-white mt-0.5">
                  {formatCurrency(totalCatalogValuation)}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 flex items-center gap-1.5">
                  <Package size={14} className="text-indigo-500" />
                  Inventory asset value across <strong>{products.length} catalog products</strong>
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  navigate('/products');
                }}
                className="self-start sm:self-auto px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
              >
                Manage Inventory <ArrowRight size={14} />
              </button>
            </div>

            {/* Formula Explanation */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 text-xs text-slate-600 dark:text-slate-300 space-y-1">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Info size={14} className="text-indigo-500" /> How is Catalog Valuation calculated?
              </span>
              <p>
                Catalog Valuation is computed by evaluating <code className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 font-bold text-indigo-600 dark:text-cyan-300">Unit Price × Stock Quantity</code> for all products in your store inventory.
              </p>
            </div>

            {/* Data Source Table */}
            <div>
              <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2.5">
                Product Inventory Valuation Breakdown ({products.length})
              </h4>
              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 dark:bg-slate-800/80 font-bold text-slate-700 dark:text-slate-300">
                    <tr>
                      <th className="py-2.5 px-3">Product Name</th>
                      <th className="py-2.5 px-3">SKU</th>
                      <th className="py-2.5 px-3 text-right">Price</th>
                      <th className="py-2.5 px-3 text-right">Stock</th>
                      <th className="py-2.5 px-3 text-right">Subtotal Valuation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 text-slate-800 dark:text-slate-200 font-medium">
                    {[...products]
                      .sort((a, b) => (b.price * b.stock) - (a.price * a.stock))
                      .map((p) => {
                        const valuation = (p.price || 0) * (p.stock || 0);
                        return (
                          <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                            <td className="py-2.5 px-3 font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                              {p.image && <img src={p.image} alt="" className="w-6 h-6 rounded-md object-cover border border-slate-200 dark:border-slate-700 shrink-0" />}
                              <span className="truncate max-w-[150px] sm:max-w-[200px]">{p.name}</span>
                            </td>
                            <td className="py-2.5 px-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">{p.sku || 'N/A'}</td>
                            <td className="py-2.5 px-3 text-right font-semibold">{formatCurrency(p.price)}</td>
                            <td className="py-2.5 px-3 text-right">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${p.stock > 5 ? 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' : p.stock > 0 ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400' : 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400'}`}>
                                {p.stock} units
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-right font-extrabold text-indigo-600 dark:text-cyan-400">
                              {formatCurrency(valuation)}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'orders':
        return (
          <div className="space-y-5">
            {/* Top Metric Header */}
            <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Total Orders Processed
                </span>
                <p className="text-3xl font-black text-slate-900 dark:text-white mt-0.5">
                  {totalOrdersProcessed} <span className="text-sm font-normal text-slate-500">Orders Total</span>
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 flex items-center gap-1.5">
                  <ShoppingCart size={14} className="text-blue-500" />
                  Active orders logged in the store database
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  navigate('/orders');
                }}
                className="self-start sm:self-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
              >
                View All Orders <ArrowRight size={14} />
              </button>
            </div>

            {/* Status Distribution Pills */}
            <div>
              <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2">
                Order Status Distribution
              </h4>
              <div className="flex flex-wrap gap-2">
                {Object.entries(statusCounts).map(([status, count]) => (
                  <div
                    key={status}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    <span>{status}:</span>
                    <span className="font-extrabold px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-cyan-400 text-xs">
                      {count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Data Source Table */}
            <div>
              <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2.5">
                Orders List Source ({orders.length})
              </h4>
              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 dark:bg-slate-800/80 font-bold text-slate-700 dark:text-slate-300">
                    <tr>
                      <th className="py-2.5 px-3">Order ID</th>
                      <th className="py-2.5 px-3">Customer</th>
                      <th className="py-2.5 px-3">Date</th>
                      <th className="py-2.5 px-3">Payment</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-3 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 text-slate-800 dark:text-slate-200 font-medium">
                    {orders.map((o) => (
                      <tr key={o.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="py-2.5 px-3 font-extrabold text-indigo-600 dark:text-indigo-400">{o.id}</td>
                        <td className="py-2.5 px-3 font-semibold">{o.customer}</td>
                        <td className="py-2.5 px-3 text-slate-500 dark:text-slate-400">{o.date}</td>
                        <td className="py-2.5 px-3">
                          <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${o.paymentStatus === 'Paid' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400' : 'bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400'}`}>
                            {o.paymentStatus || 'Paid'}
                          </span>
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                            {o.status}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-right font-extrabold text-slate-900 dark:text-white">
                          {formatCurrency(o.total)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'aov':
        return (
          <div className="space-y-5">
            {/* Top Metric Header */}
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  Average Order Value (AOV)
                </span>
                <p className="text-3xl font-black text-slate-900 dark:text-white mt-0.5">
                  {formatCurrency(avgOrderValue)}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 flex items-center gap-1.5">
                  <IndianRupee size={14} className="text-amber-500" />
                  Live average spend per successful order
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  navigate('/orders');
                }}
                className="self-start sm:self-auto px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
              >
                View Order Analytics <ArrowRight size={14} />
              </button>
            </div>

            {/* Formula Step-by-Step Breakdown Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center space-y-1">
                <span className="text-[11px] font-bold text-slate-400 uppercase">Gross Revenue (A)</span>
                <p className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400">{formatCurrency(grossRevenue)}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center space-y-1">
                <span className="text-[11px] font-bold text-slate-400 uppercase">Paid Orders (B)</span>
                <p className="text-lg font-extrabold text-indigo-600 dark:text-cyan-400">{paidOrders.length} Orders</p>
              </div>
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-center space-y-1">
                <span className="text-[11px] font-bold text-amber-500 uppercase">AOV Result (A ÷ B)</span>
                <p className="text-lg font-extrabold text-amber-600 dark:text-amber-400">{formatCurrency(avgOrderValue)}</p>
              </div>
            </div>

            {/* Formula Explanation */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 text-xs text-slate-600 dark:text-slate-300 space-y-1">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Info size={14} className="text-indigo-500" /> Mathematical Formula
              </span>
              <p className="font-mono text-indigo-600 dark:text-cyan-300 font-semibold">
                Average Order Value = Total Paid Revenue ({formatCurrency(grossRevenue)}) ÷ Total Paid Orders ({paidOrders.length})
              </p>
            </div>

            {/* Data Source Table */}
            <div>
              <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2.5">
                Orders Included in AOV Calculation ({paidOrders.length})
              </h4>
              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 dark:bg-slate-800/80 font-bold text-slate-700 dark:text-slate-300">
                    <tr>
                      <th className="py-2.5 px-3">Order ID</th>
                      <th className="py-2.5 px-3">Customer</th>
                      <th className="py-2.5 px-3">Date</th>
                      <th className="py-2.5 px-3 text-right">Order Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 text-slate-800 dark:text-slate-200 font-medium">
                    {paidOrders.map((o) => (
                      <tr key={o.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="py-2.5 px-3 font-extrabold text-indigo-600 dark:text-indigo-400">{o.id}</td>
                        <td className="py-2.5 px-3 font-semibold">{o.customer}</td>
                        <td className="py-2.5 px-3 text-slate-500 dark:text-slate-400">{o.date}</td>
                        <td className="py-2.5 px-3 text-right font-extrabold text-slate-900 dark:text-white">
                          {formatCurrency(o.total)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const getTitle = () => {
    switch (modalType) {
      case 'revenue':
        return 'Gross Revenue — Data Breakdown';
      case 'valuation':
        return 'Total Catalog Valuation — Data Breakdown';
      case 'orders':
        return 'Total Orders Processed — Data Breakdown';
      case 'aov':
        return 'Average Order Value (AOV) — Data Breakdown';
      default:
        return 'Calculation Breakdown';
    }
  };

  const getHeaderIcon = () => {
    switch (modalType) {
      case 'revenue':
        return <TrendingUp className="text-emerald-500" size={22} />;
      case 'valuation':
        return <Package className="text-indigo-500" size={22} />;
      case 'orders':
        return <ShoppingCart className="text-blue-500" size={22} />;
      case 'aov':
        return <IndianRupee className="text-amber-500" size={22} />;
      default:
        return <Info className="text-indigo-500" size={22} />;
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] overflow-y-auto bg-slate-900/75 backdrop-blur-md p-4 sm:p-6 flex min-h-full items-center justify-center animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl max-w-2xl w-full p-6 relative overflow-hidden my-auto z-10 space-y-5">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-700">
              {getHeaderIcon()}
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                {getTitle()}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Exact mathematical origin and source entries behind this metric.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        {renderContent()}

        {/* Modal Footer */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1.5 font-medium">
            <Layers size={14} className="text-indigo-500" /> Dynamic Live State Sync
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2.5 font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl transition-all cursor-pointer"
          >
            Close Breakdown
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
