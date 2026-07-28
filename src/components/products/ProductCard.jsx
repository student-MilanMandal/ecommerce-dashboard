import {
  LuPencil as Pencil,
  LuTrash2 as Trash2,
  LuPlus as Plus,
  LuMinus as Minus,
  LuTag as Tag,
  LuStar as Star,
} from 'react-icons/lu';
import StockBadge from '../common/StockBadge';
import { useProducts } from '../../context/ProductContext';

export default function ProductCard({
  product,
  onEdit,
  onDelete,
  isSelected,
  onSelectToggle,
}) {
  const { updateStock, categories } = useProducts();

  const categoryObj = categories.find((c) => c.id === product.category || c.name?.toLowerCase() === String(product.category || '').toLowerCase());
  const categoryName = categoryObj ? categoryObj.name : product.category;

  return (
    <div
      className={`group bg-white dark:bg-slate-800/90 rounded-2xl border transition-all duration-300 overflow-hidden flex flex-col hover:shadow-xl ${
        isSelected
          ? 'border-indigo-500 ring-2 ring-indigo-500/20 bg-indigo-50/20 dark:bg-indigo-950/20'
          : 'border-slate-200/80 dark:border-slate-700/80 hover:border-indigo-300 dark:hover:border-indigo-700'
      }`}
    >
      {/* Thumbnail & Badges */}
      <div className="relative aspect-video bg-slate-100 dark:bg-slate-900 overflow-hidden">
        <img
          src={product.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Checkbox */}
        <div className="absolute top-3 left-3 z-10">
          <input
            type="checkbox"
            checked={Boolean(isSelected)}
            onChange={() => onSelectToggle(product.id)}
            className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
          />
        </div>

        {/* Category tag */}
        <div className="absolute top-3 right-3">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-black/60 backdrop-blur-md text-white border border-white/20 capitalize flex items-center gap-1">
            <Tag size={11} /> {categoryName}
          </span>
        </div>

        {/* Stock Badge Overlay */}
        <div className="absolute bottom-3 left-3">
          <StockBadge stock={product.stock} />
        </div>
      </div>

      {/* Details */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="font-mono">{product.sku || 'SKU-NONE'}</span>
            {product.rating && (
              <span className="flex items-center gap-1 font-semibold text-amber-500">
                <Star size={12} className="fill-amber-400 text-amber-400" />
                {product.rating}
              </span>
            )}
          </div>

          <h3 className="font-bold text-slate-800 dark:text-white text-base line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {product.name}
          </h3>

          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1 leading-relaxed">
            {product.description || 'No detailed description available.'}
          </p>
        </div>

        {/* Quick Stock Controls & Price */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium block">Price</span>
            <span className="text-lg font-extrabold text-slate-900 dark:text-white">
              ₹{Number(product.price).toLocaleString()}
            </span>
          </div>

          {/* Quick stock adjust */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700/60 p-1 rounded-xl">
            <button
              onClick={() => updateStock(product.id, -1)}
              disabled={product.stock <= 0}
              className="p-1 rounded-lg hover:bg-white dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 disabled:opacity-30 transition-colors"
              title="Decrease Stock"
            >
              <Minus size={14} />
            </button>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-200 px-1 min-w-[20px] text-center">
              {product.stock}
            </span>
            <button
              onClick={() => updateStock(product.id, 1)}
              className="p-1 rounded-lg hover:bg-white dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 transition-colors"
              title="Increase Stock"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={() => onEdit(product)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-indigo-50 dark:hover:bg-indigo-950/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            <Pencil size={14} /> Edit
          </button>
          <button
            onClick={() => onDelete(product.id)}
            className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/60 transition-colors"
            title="Delete Product"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
