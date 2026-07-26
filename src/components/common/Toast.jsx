import {
  LuInfo as Info,
  LuX as X,
} from 'react-icons/lu';
import {
  FiCheckCircle as CheckCircle,
  FiAlertCircle as AlertCircle,
  FiAlertTriangle as AlertTriangle,
} from 'react-icons/fi';

const icons = {
  success: <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />,
  error: <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />,
  warning: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />,
  info: <Info className="w-5 h-5 text-sky-500 shrink-0" />,
};

const bgColors = {
  success: 'bg-emerald-50/95 dark:bg-emerald-950/90 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100',
  error: 'bg-rose-50/95 dark:bg-rose-950/90 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-100',
  warning: 'bg-amber-50/95 dark:bg-amber-950/90 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-100',
  info: 'bg-sky-50/95 dark:bg-sky-950/90 border-sky-200 dark:border-sky-800 text-sky-900 dark:text-sky-100',
};

export default function Toast({ toast, onClose }) {
  const { message, type } = toast;

  return (
    <div
      className={`flex items-center justify-between p-3.5 rounded-xl border shadow-lg backdrop-blur-md transition-all duration-300 transform translate-y-0 animate-fade-in ${bgColors[type] || bgColors.info
        }`}
    >
      <div className="flex items-center gap-3 pr-2">
        {icons[type] || icons.info}
        <p className="text-sm font-medium leading-snug">{message}</p>
      </div>
      <button
        onClick={onClose}
        className="p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white transition-colors"
      >
        <X size={16} />
      </button>
    </div>
  );
}
