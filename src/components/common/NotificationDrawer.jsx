import { useState, useRef, useEffect } from 'react';
import {
  LuBell as Bell,
  LuCheckCheck as CheckCheck,
  LuTrash2 as Trash2,
  LuX as X,
  LuPackage as Package,
  LuInfo as Info,
  LuTag as Tag,
} from 'react-icons/lu';
import { FiAlertTriangle as AlertTriangle } from 'react-icons/fi';
import { formatTimeAgo, sortNotifications } from '../../utils/formatters';

export default function NotificationDrawer({
  isOpen,
  onClose,
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onClearAll,
}) {
  const [filter, setFilter] = useState('all');
  const [, setTick] = useState(0);
  const drawerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => setTick((t) => t + 1), 10000);
    return () => clearInterval(timer);
  }, [isOpen]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (drawerRef.current && !drawerRef.current.contains(event.target)) {
        onClose();
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sortedNotifications = sortNotifications(notifications);
  const filteredNotifications = sortedNotifications.filter((item) => {
    if (filter === 'unread') return !item.read;
    return true;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getIcon = (type) => {
    switch (type) {
      case 'warning':
      case 'stock':
        return <AlertTriangle className="w-4 h-4 text-amber-500" />;
      case 'product':
        return <Package className="w-4 h-4 text-indigo-500" />;
      case 'category':
        return <Tag className="w-4 h-4 text-emerald-500" />;
      default:
        return <Info className="w-4 h-4 text-sky-500" />;
    }
  };

  return (
    <div
      ref={drawerRef}
      className="absolute right-0 top-14 w-80 sm:w-96 max-w-[calc(100vw-1.5rem)] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150"
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Bell size={18} className="text-slate-700 dark:text-slate-200" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white dark:ring-slate-900" />
            )}
          </div>
          <h3 className="font-semibold text-slate-800 dark:text-white text-base">
            Notifications
          </h3>
          <span className="text-xs bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300 font-semibold px-2 py-0.5 rounded-full">
            {unreadCount} new
          </span>
        </div>

        <div className="flex items-center gap-1">
          {notifications.length > 0 && (
            <>
              <button
                onClick={onMarkAllAsRead}
                title="Mark all as read"
                className="p-1.5 rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                <CheckCheck size={16} />
              </button>
              <button
                onClick={onClearAll}
                title="Clear all"
                className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-100 dark:border-slate-800 px-4 pt-2 gap-4 text-xs font-medium bg-white dark:bg-slate-900">
        <button
          onClick={() => setFilter('all')}
          className={`pb-2.5 transition-colors relative ${
            filter === 'all'
              ? 'text-indigo-600 dark:text-indigo-400 font-semibold'
              : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          All ({notifications.length})
          {filter === 'all' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400 rounded-full" />
          )}
        </button>
        <button
          onClick={() => setFilter('unread')}
          className={`pb-2.5 transition-colors relative ${
            filter === 'unread'
              ? 'text-indigo-600 dark:text-indigo-400 font-semibold'
              : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          Unread ({unreadCount})
          {filter === 'unread' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400 rounded-full" />
          )}
        </button>
      </div>

      {/* Notification items */}
      <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60 custom-scrollbar">
        {filteredNotifications.length === 0 ? (
          <div className="p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-3 text-slate-400">
              <Bell size={20} />
            </div>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              No notifications found
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
              {filter === 'unread'
                ? "You've read all your notifications."
                : 'Activity alerts will appear here.'}
            </p>
          </div>
        ) : (
          filteredNotifications.map((n) => (
            <div
              key={n.id}
              onClick={() => onMarkAsRead(n.id)}
              className={`p-3.5 flex items-start gap-3 cursor-pointer transition-colors ${
                n.read
                  ? 'bg-white dark:bg-slate-900 opacity-75 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  : 'bg-indigo-50/40 dark:bg-indigo-950/20 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/40'
              }`}
            >
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 shrink-0 mt-0.5">
                {getIcon(n.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1 mb-0.5">
                  <h4
                    className={`text-xs font-semibold truncate ${
                      n.read
                        ? 'text-slate-700 dark:text-slate-300'
                        : 'text-slate-900 dark:text-white font-bold'
                    }`}
                  >
                    {n.title}
                  </h4>
                  <span className="text-[10px] text-slate-400 shrink-0">
                    {formatTimeAgo(n.createdAt || n.id, n.time)}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {n.message}
                </p>
              </div>
              {!n.read && (
                <span className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400 shrink-0 mt-1.5" />
              )}
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="p-3 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
        <button
          onClick={onMarkAllAsRead}
          className="font-bold text-indigo-600 dark:text-cyan-400 hover:underline cursor-pointer"
        >
          Mark all as read
        </button>
        <button
          onClick={() => {
            onClose();
            window.location.href = '/notifications';
          }}
          className="font-bold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-400 hover:underline cursor-pointer"
        >
          View All Page →
        </button>
      </div>
    </div>
  );
}
