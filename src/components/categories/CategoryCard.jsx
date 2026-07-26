import {
  LuTags as Tags,
  LuPencil as Pencil,
  LuTrash2 as Trash2,
  LuArrowRight as ArrowRight,
  LuPackage as Package,
  LuIndianRupee as IndianRupee,
} from 'react-icons/lu';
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
      className={`bg-white dark:bg-[#0f172a] rounded-2xl border ${colorTheme.border} p-4 sm:p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group min-w-0`}
    >
      <div>
        {/* Top Header: Icon & Actions */}
        <div className="flex items-start justify-between mb-3.5">
          <div
            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl ${colorTheme.badgeBg} ${colorTheme.text} flex items-center justify-center font-bold border ${colorTheme.border} shrink-0`}
          >
            <Tags className="w-5 h-5 sm:w-5 sm:h-5" />
          </div>

          <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-900 p-1 rounded-xl border border-slate-100 dark:border-slate-800 shrink-0">
            <button
              onClick={onEdit}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors cursor-pointer"
              title="Edit Category"
            >
              <Pencil size={15} />
            </button>
            <button
              onClick={onDelete}
              className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
              title="Delete Category"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>

        {/* Title & Description */}
        <div className="flex items-center gap-2 mb-1.5 min-w-0">
          <h3
            onClick={onNavigateProducts}
            className="font-extrabold text-slate-900 dark:text-white text-lg sm:text-xl group-hover:text-indigo-600 dark:group-hover:text-cyan-400 transition-colors cursor-pointer truncate"
          >
            {category.name}
          </h3>
          <span className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full ${colorTheme.bg} inline-block shrink-0`} />
        </div>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed font-normal min-h-[36px] sm:min-h-[42px]">
          {category.description || 'No description provided for this category.'}
        </p>
      </div>

      {/* Footer Stats & Action Button */}
      <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
        <div className="grid grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm">
          <div className="bg-slate-50 dark:bg-slate-900/80 p-2.5 sm:p-3 rounded-xl border border-slate-100 dark:border-slate-800/60 min-w-0">
            <span className="text-[10px] sm:text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1 truncate">
              <Package size={12} className="text-indigo-500 shrink-0" /> Products
            </span>
            <span className="text-xs xs:text-sm sm:text-base font-extrabold text-slate-900 dark:text-white mt-0.5 block truncate">
              {stats.count} items
            </span>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900/80 p-2.5 sm:p-3 rounded-xl border border-slate-100 dark:border-slate-800/60 min-w-0">
            <span className="text-[10px] sm:text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1 truncate">
              <IndianRupee size={12} className="text-emerald-500 shrink-0" /> Stock Value
            </span>
            <span className="text-xs xs:text-sm sm:text-base font-extrabold text-slate-900 dark:text-white mt-0.5 block truncate">
              {formatCurrency(stats.totalValue)}
            </span>
          </div>
        </div>

        <button
          onClick={onNavigateProducts}
          className={`w-full flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold ${colorTheme.text} ${colorTheme.badgeBg} border ${colorTheme.border} hover:brightness-95 transition-all cursor-pointer truncate`}
        >
          <span>View Products</span> <ArrowRight size={15} className="shrink-0" />
        </button>
      </div>
    </div>
  );
}

