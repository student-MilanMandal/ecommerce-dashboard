import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  LuX as X,
  LuTag as Tag,
  LuCheck as Check,
} from 'react-icons/lu';
import { FiAlertCircle as AlertCircle } from 'react-icons/fi';
import { useProducts } from '../../context/ProductContext';

export const CATEGORY_COLORS = [
  { id: 'indigo', bg: 'bg-indigo-500', hex: '#6366f1', text: 'text-indigo-600 dark:text-indigo-400', badgeBg: 'bg-indigo-50 dark:bg-indigo-950/60', border: 'border-indigo-200 dark:border-indigo-800' },
  { id: 'emerald', bg: 'bg-emerald-500', hex: '#10b981', text: 'text-emerald-600 dark:text-emerald-400', badgeBg: 'bg-emerald-50 dark:bg-emerald-950/60', border: 'border-emerald-200 dark:border-emerald-800' },
  { id: 'purple', bg: 'bg-purple-500', hex: '#a855f7', text: 'text-purple-600 dark:text-purple-400', badgeBg: 'bg-purple-50 dark:bg-purple-950/60', border: 'border-purple-200 dark:border-purple-800' },
  { id: 'amber', bg: 'bg-amber-500', hex: '#f59e0b', text: 'text-amber-600 dark:text-amber-400', badgeBg: 'bg-amber-50 dark:bg-amber-950/60', border: 'border-amber-200 dark:border-amber-800' },
  { id: 'pink', bg: 'bg-pink-500', hex: '#ec4899', text: 'text-pink-600 dark:text-pink-400', badgeBg: 'bg-pink-50 dark:bg-pink-950/60', border: 'border-pink-200 dark:border-pink-800' },
  { id: 'rose', bg: 'bg-rose-500', hex: '#f43f5e', text: 'text-rose-600 dark:text-rose-400', badgeBg: 'bg-rose-50 dark:bg-rose-950/60', border: 'border-rose-200 dark:border-rose-800' },
  { id: 'sky', bg: 'bg-sky-500', hex: '#06b6d4', text: 'text-sky-600 dark:text-sky-400', badgeBg: 'bg-sky-50 dark:bg-sky-950/60', border: 'border-sky-200 dark:border-sky-800' },
  { id: 'teal', bg: 'bg-teal-500', hex: '#14b8a6', text: 'text-teal-600 dark:text-teal-400', badgeBg: 'bg-teal-50 dark:bg-teal-950/60', border: 'border-teal-200 dark:border-teal-800' },
];

export default function CategoryModal({ isOpen, onClose, category = null, onSave }) {
  const { categories } = useProducts();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    color: 'indigo',
  });

  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    setSubmitError('');
    if (category) {
      setFormData({
        name: category.name || '',
        description: category.description || '',
        color: category.color || 'indigo',
      });
    } else {
      setFormData({
        name: '',
        description: '',
        color: 'indigo',
      });
    }
  }, [category, isOpen]);

  if (!isOpen) return null;

  const trimmedName = formData.name.trim();

  // Check duplicate real-time
  const isDuplicate = categories.some(
    (c) => c.id !== category?.id && c.name.toLowerCase().trim() === trimmedName.toLowerCase()
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isDuplicate || !trimmedName) return;

    try {
      onSave(formData);
      onClose();
    } catch (err) {
      setSubmitError(err.message || 'Category creation failed.');
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] overflow-y-auto bg-slate-900/70 backdrop-blur-md p-3 sm:p-6 flex min-h-full items-center justify-center animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl sm:rounded-3xl shadow-2xl max-w-md w-full overflow-hidden my-auto relative z-10 max-h-[90vh] flex flex-col">
        <div className="px-5 sm:px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/40 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold shrink-0">
              <Tag size={20} />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-white">
                {category ? 'Edit Category' : 'Create Category'}
              </h2>
              <p className="text-xs text-slate-400">
                Organize your catalog items by category
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 overflow-y-auto custom-scrollbar flex-1">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Category Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Sports & Outdoors"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={`w-full px-3.5 py-2.5 rounded-xl border ${
                isDuplicate
                  ? 'border-rose-500 focus:ring-rose-500'
                  : 'border-slate-200 dark:border-slate-700 focus:ring-indigo-500'
              } bg-slate-50 dark:bg-slate-800/80 text-sm text-slate-800 dark:text-white focus:ring-2 outline-none transition-all`}
            />

            {isDuplicate && (
              <p className="text-xs font-bold text-rose-500 mt-1.5 flex items-center gap-1.5 animate-in fade-in">
                <AlertCircle size={14} /> Category "{trimmedName}" already exists!
              </p>
            )}

            {submitError && (
              <p className="text-xs font-bold text-rose-500 mt-1.5 flex items-center gap-1.5 animate-in fade-in">
                <AlertCircle size={14} /> {submitError}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Description
            </label>
            <textarea
              rows={3}
              placeholder="Short summary of items included in this category..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-sm text-slate-800 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
            />
          </div>

          {/* Color Accent Tag Picker */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Color Accent Tag: <span className="capitalize font-bold text-indigo-600 dark:text-indigo-400">{formData.color}</span>
            </label>
            <div className="grid grid-cols-4 gap-2.5">
              {CATEGORY_COLORS.map((c) => {
                const isSelected = formData.color === c.id;
                return (
                  <button
                    type="button"
                    key={c.id}
                    onClick={() => setFormData((prev) => ({ ...prev, color: c.id }))}
                    className={`h-10 rounded-2xl flex items-center justify-center transition-all cursor-pointer relative ${c.bg} ${
                      isSelected
                        ? 'ring-4 ring-slate-900/30 dark:ring-white/40 scale-105 shadow-lg'
                        : 'opacity-85 hover:opacity-100 hover:scale-105'
                    }`}
                  >
                    {isSelected && (
                      <Check size={18} className="text-white drop-shadow-md" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isDuplicate || !trimmedName}
              className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-600/30 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              <Check size={18} />
              {category ? 'Save Changes' : 'Create Category'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
