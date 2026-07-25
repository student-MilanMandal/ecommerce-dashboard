export default function PageHeader({ tag, title, badge, description, action }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        {tag && (
          <div className="flex items-center gap-2 text-indigo-600 dark:text-cyan-400 text-xs font-bold uppercase tracking-wider mb-1">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            {tag}
          </div>
        )}
        <div className="flex items-center gap-3">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {title}
          </h1>
          {badge && (
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-cyan-300 border border-indigo-200 dark:border-indigo-800">
              {badge}
            </span>
          )}
        </div>
        {description && (
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {action && <div className="self-start sm:self-auto">{action}</div>}
    </div>
  );
}
