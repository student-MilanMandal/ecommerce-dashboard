import { createPortal } from 'react-dom';
import { LuX as X } from 'react-icons/lu';

export default function Modal({ isOpen, onClose, title, description, icon: Icon, children, maxWidth = 'max-w-md' }) {
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] overflow-y-auto bg-slate-900/70 backdrop-blur-md p-3 sm:p-6 flex min-h-full items-center justify-center animate-in fade-in duration-200">
      <div className={`bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-2xl sm:rounded-3xl shadow-2xl ${maxWidth} w-full overflow-hidden my-auto relative z-10 max-h-[90vh] flex flex-col`}>
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/40">
          <div className="flex items-center gap-3">
            {Icon && (
              <div className="w-10 h-10 rounded-2xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-cyan-400 flex items-center justify-center font-bold">
                <Icon size={20} />
              </div>
            )}
            <div>
              {title && <h2 className="text-lg font-extrabold text-slate-800 dark:text-white">{title}</h2>}
              {description && <p className="text-xs text-slate-400">{description}</p>}
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">{children}</div>
      </div>
    </div>,
    document.body
  );
}
