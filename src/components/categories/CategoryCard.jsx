import { Tags, Pencil, Trash2, ArrowRight, Package, IndianRupee } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

export default function CategoryCard({
  category,
  stats,
  colorTheme,
  onEdit,
  onDelete,
  onNavigateProducts,
}) {
  return (
    <div
      className={`bg-white dark:bg-[#0f172a] rounded-2xl border ${colorTheme.border} p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group`}
    >
      <div>
        {/* Top Header: Icon & Actions */}
        <div className="flex items-start justify-between mb-4">
          <div
            className={`w-12 h-12 rounded-xl ${colorTheme.badgeBg} ${colorTheme.text} flex items-center justify-center font-bold border ${colorTheme.border}`}
          >
            <Tags size={22} />
          </div>

          <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-900 p-1 rounded-xl border border-slate-100 dark:border-slate-800">
            <button
              onClick={onEdit}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors cursor-pointer"
              title="Edit Category"
            >
              <Pencil size={16} />
            </button>
            <button
              onClick={onDelete}
              className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
              title="Delete Category"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>

        {/* Title & Description */}
        <div className="flex items-center gap-2 mb-2">
          <h3
            onClick={onNavigateProducts}
            className="font-extrabold text-slate-900 dark:text-white text-xl group-hover:text-indigo-600 dark:group-hover:text-cyan-400 transition-colors cursor-pointer"
          >
            {category.name}
          </h3>
          <span className={`w-3 h-3 rounded-full ${colorTheme.bg} inline-block shrink-0`} />
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed font-normal min-h-[42px]">
          {category.description || 'No description provided for this category.'}
        </p>
      </div>

      {/* Footer Stats & Action Button */}
      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-3.5">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="bg-slate-50 dark:bg-slate-900/80 p-3 rounded-xl border border-slate-100 dark:border-slate-800/60">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block flex items-center gap-1">
              <Package size={13} className="text-indigo-500" /> Products
            </span>
            <span className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-0.5 block">
              {stats.count} items
            </span>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900/80 p-3 rounded-xl border border-slate-100 dark:border-slate-800/60">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block flex items-center gap-1">
              <IndianRupee size={13} className="text-emerald-500" /> Stock Value
            </span>
            <span className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-0.5 block">
              {formatCurrency(stats.totalValue)}
            </span>
          </div>
        </div>

        <button
          onClick={onNavigateProducts}
          className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold ${colorTheme.text} ${colorTheme.badgeBg} border ${colorTheme.border} hover:brightness-95 transition-all cursor-pointer`}
        >
          View Products in Catalog <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
