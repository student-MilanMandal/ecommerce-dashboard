export default function StatCard({
  title,
  value,
  subtext,
  icon: Icon,
  trend,
  colorScheme = 'indigo',
  onClick,
  active = false,
}) {
  const colorMap = {
    indigo: {
      iconBg: 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-500/30',
      borderHover: 'hover:border-indigo-500/40',
      subtext: 'text-indigo-600 dark:text-indigo-400',
    },
    emerald: {
      iconBg: 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30',
      borderHover: 'hover:border-emerald-500/40',
      subtext: 'text-emerald-600 dark:text-emerald-400',
    },
    rose: {
      iconBg: 'bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-500/30',
      borderHover: 'hover:border-rose-500/40',
      subtext: 'text-rose-600 dark:text-rose-400',
    },
    purple: {
      iconBg: 'bg-purple-50 dark:bg-purple-950/70 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-500/30',
      borderHover: 'hover:border-purple-500/40',
      subtext: 'text-purple-600 dark:text-purple-400',
    },
    amber: {
      iconBg: 'bg-amber-50 dark:bg-amber-950/70 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-500/30',
      borderHover: 'hover:border-amber-500/40',
      subtext: 'text-amber-600 dark:text-amber-400',
    },
    blue: {
      iconBg: 'bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/30',
      borderHover: 'hover:border-blue-500/40',
      subtext: 'text-blue-600 dark:text-blue-400',
    },
  };

  const scheme = colorMap[colorScheme] || colorMap.indigo;

  return (
    <div
      onClick={onClick}
      className={`bg-white dark:bg-[#0f172a] rounded-2xl p-4 lg:p-5 border border-slate-200 dark:border-slate-800/90 shadow-sm flex flex-col justify-between transition-all duration-200 group min-w-0 ${
        onClick ? 'cursor-pointer hover:shadow-xl hover:-translate-y-1 ' + scheme.borderHover : ''
      } ${active ? 'ring-2 ring-indigo-500/50 border-indigo-500' : ''}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate min-w-0">
          {title}
        </span>
        {Icon && (
          <div className={`w-8 h-8 sm:w-10 sm:h-10 lg:w-10 lg:h-10 rounded-xl sm:rounded-2xl flex items-center justify-center border transition-transform group-hover:scale-110 shrink-0 ${scheme.iconBg}`}>
            <Icon size={20} />
          </div>
        )}
      </div>

      <div className="mt-3 min-w-0">
        <p className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white truncate">
          {value}
        </p>
        {subtext && (
          <p className={`text-[11px] sm:text-xs font-semibold mt-1 flex items-center gap-1 truncate ${trend ? 'text-emerald-500' : scheme.subtext}`}>
            {subtext}
          </p>
        )}
      </div>
    </div>
  );
}

