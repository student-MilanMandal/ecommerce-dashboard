import { useState, useEffect } from 'react';
import {
  LuBell as Bell,
  LuCheckCheck as CheckCheck,
  LuTrash2 as Trash2,
  LuTriangleAlert as AlertTriangle,
  LuPackage as Package,
  LuShoppingBag as ShoppingBag,
} from 'react-icons/lu';
import { useProducts } from '../context/ProductContext';
import { formatTimeAgo, sortNotifications } from '../utils/formatters';

export default function Notifications() {
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead, clearAllNotifications } = useProducts();
  const [, setTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setTick((t) => t + 1), 10000);
    return () => clearInterval(timer);
  }, []);

  const sortedNotifications = sortNotifications(notifications);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            Notifications Center
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              {notifications.length} alerts
            </span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time notifications for low stock alerts, new orders, and system activities.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={markAllNotificationsAsRead}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 cursor-pointer"
          >
            <CheckCheck size={15} /> Mark All Read
          </button>
          <button
            onClick={clearAllNotifications}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 text-xs font-bold hover:bg-rose-100 cursor-pointer"
          >
            <Trash2 size={15} /> Clear All
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {sortedNotifications.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200 dark:border-slate-800">
            <Bell size={36} className="text-slate-400 mx-auto mb-2" />
            <h3 className="font-bold text-slate-800 dark:text-white">No notifications</h3>
            <p className="text-xs text-slate-400">You are all caught up!</p>
          </div>
        ) : (
          sortedNotifications.map((n) => (
            <div
              key={n.id}
              onClick={() => markNotificationAsRead(n.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-4 ${
                n.read
                  ? 'bg-white dark:bg-[#0f172a] border-slate-200 dark:border-slate-800 opacity-75'
                  : 'bg-indigo-50/50 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800/80 shadow-sm'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-indigo-100 dark:bg-indigo-900/60 text-indigo-600 dark:text-cyan-300 mt-0.5">
                  {n.type === 'stock' || n.type === 'warning' ? <AlertTriangle size={18} /> : n.type === 'product' ? <Package size={18} /> : <ShoppingBag size={18} />}
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 dark:text-white text-sm">{n.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{n.message}</p>
                  <span className="text-[11px] font-mono text-slate-400 mt-1 block">
                    {formatTimeAgo(n.createdAt || n.id, n.time)}
                  </span>
                </div>
              </div>

              {!n.read && <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 dark:bg-cyan-400 shrink-0 mt-2" />}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
