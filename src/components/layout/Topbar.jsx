import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LuMenu as Menu,
  LuX as X,
  LuSearch as Search,
  LuBell as Bell,
  LuMoon as Moon,
  LuSun as Sun,
  LuUser as User,
  LuSettings as Settings,
  LuLogOut as LogOut,
  LuChevronDown as ChevronDown,
  LuSparkles as Sparkles,
  LuPackage as Package,
  LuShoppingBag as ShoppingBag,
  LuFolder as Folder,
  LuUsers as UsersIcon,
  LuArrowRight as ArrowRight,
} from 'react-icons/lu';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useProducts } from '../../context/ProductContext';
import NotificationDrawer from '../common/NotificationDrawer';
import ProfileModal from '../modals/ProfileModal';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/formatters';
import { useDebounce } from '../../hooks/useDebounce';

function HighlightText({ text, query }) {
  if (!text) return null;
  const str = String(text);
  const q = (query || '').trim();
  if (!q) return <span>{str}</span>;

  const escapedQuery = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = str.split(new RegExp(`(${escapedQuery})`, 'gi'));

  return (
    <span>
      {parts.map((part, idx) =>
        part.toLowerCase() === q.toLowerCase() ? (
          <mark
            key={idx}
            className="bg-amber-300/60 dark:bg-amber-500/40 text-amber-950 dark:text-amber-200 font-extrabold px-0.5 rounded"
          >
            {part}
          </mark>
        ) : (
          <span key={idx}>{part}</span>
        )
      )}
    </span>
  );
}

export default function Topbar({ sidebarOpen, setSidebarOpen, globalSearch, setGlobalSearch }) {
  const { darkMode, toggleDarkMode } = useTheme();
  const { user: authUser, logout, updateAuthUser } = useAuth();
  const { showInfo } = useToast();
  const navigate = useNavigate();

  const {
    products = [],
    categories = [],
    orders = [],
    customers = [],
    userProfile,
    updateProfile,
    notifications = [],
    markNotificationAsRead,
    markAllNotificationsAsRead,
    clearAllNotifications,
  } = useProducts();

  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const profileRef = useRef(null);
  const searchRef = useRef(null);
  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileDropdownOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const debouncedSearch = useDebounce(globalSearch, 200);
  const searchQuery = (debouncedSearch || '').trim().toLowerCase();

  const matchingProducts = searchQuery
    ? products.filter(
        (p) =>
          p.name?.toLowerCase().includes(searchQuery) ||
          p.category?.toLowerCase().includes(searchQuery) ||
          p.sku?.toLowerCase().includes(searchQuery)
      ).slice(0, 4)
    : [];

  const matchingOrders = searchQuery
    ? orders.filter(
        (o) =>
          String(o.id || o.orderId || '').toLowerCase().includes(searchQuery) ||
          o.customer?.toLowerCase().includes(searchQuery) ||
          o.email?.toLowerCase().includes(searchQuery)
      ).slice(0, 3)
    : [];

  const matchingCategories = searchQuery
    ? categories.filter(
        (c) =>
          c.name?.toLowerCase().includes(searchQuery) ||
          c.id?.toLowerCase().includes(searchQuery)
      ).slice(0, 3)
    : [];

  const matchingCustomers = searchQuery
    ? customers.filter(
        (cust) =>
          cust.name?.toLowerCase().includes(searchQuery) ||
          cust.email?.toLowerCase().includes(searchQuery)
      ).slice(0, 3)
    : [];

  const totalMatches =
    matchingProducts.length +
    matchingOrders.length +
    matchingCategories.length +
    matchingCustomers.length;

  const showSearchDropdown = isSearchFocused && searchQuery.length > 0;

  const handleResultClick = (path, searchVal) => {
    setIsSearchFocused(false);
    if (searchVal !== undefined && setGlobalSearch) {
      setGlobalSearch(searchVal);
    }
    navigate(path);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      setIsSearchFocused(false);
      if (matchingProducts.length > 0) {
        navigate('/products');
      } else if (matchingOrders.length > 0) {
        navigate('/orders');
      } else if (matchingCategories.length > 0) {
        navigate('/categories');
      } else if (matchingCustomers.length > 0) {
        navigate('/customers');
      } else {
        navigate('/products');
      }
    }
  };

  const activeName = authUser?.name || userProfile?.name || 'Milan Mandal';
  const activeEmail = authUser?.email || userProfile?.email || localStorage.getItem('emart_active_email') || 'milan@emart.com';
  const rawAvatar = authUser?.avatar || userProfile?.avatar;
  const activeAvatar = (!rawAvatar || rawAvatar.includes('ui-avatars.com'))
    ? `https://ui-avatars.com/api/?name=${encodeURIComponent(activeName)}&background=6366f1&color=fff&bold=true&size=128`
    : rawAvatar;
  const activeRole = authUser?.role || userProfile?.role || 'Store Admin';
  const activeInitials = (() => {
    if (!activeName) return 'AK';
    const words = activeName.trim().split(/\s+/);
    if (words.length >= 2) {
      return (words[0][0] + words[1][0]).toUpperCase();
    }
    return activeName.slice(0, 2).toUpperCase();
  })();
  const activeStatus = authUser?.status || userProfile?.status || 'Online';

  const handleProfileSave = (updatedData) => {
    updateAuthUser(updatedData);
    updateProfile(updatedData);
    showInfo('Profile and avatar updated');
  };

  const handleSignOut = () => {
    setProfileDropdownOpen(false);
    logout();
    showInfo('Signed out successfully');
    navigate('/login');
  };

  return (
    <header className="h-16 bg-white/90 dark:bg-[#0f172a]/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-between px-3 sm:px-6 sticky top-0 z-30 transition-colors">
      {/* Left: Mobile Toggle & Global Search */}
      <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0 max-w-xl pr-2">
        {/* Toggle Sidebar Button */}
        <button
          onClick={() => setSidebarOpen((prev) => !prev)}
          className={`p-2 sm:p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/90 transition-all duration-300 cursor-pointer active:scale-95 shrink-0 ${
            sidebarOpen ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 ring-2 ring-indigo-500/20' : ''
          }`}
          title={sidebarOpen ? 'Collapse Sidebar' : 'Expand Sidebar'}
        >
          {sidebarOpen ? (
            <X size={20} className="text-indigo-600 dark:text-indigo-400 transition-transform duration-300 rotate-0" />
          ) : (
            <Menu size={20} className="text-slate-600 dark:text-slate-300 transition-transform duration-300 rotate-0" />
          )}
        </button>

        {/* Global Search Input with Popover */}
        <div ref={searchRef} className="relative flex-1 max-w-[200px] xs:max-w-[260px] sm:max-w-md">
          <Search size={16} className="absolute left-3 top-3 text-slate-400 shrink-0 pointer-events-none" />
          <input
            type="text"
            placeholder="Search products, orders, categories..."
            value={globalSearch || ''}
            onFocus={() => setIsSearchFocused(true)}
            onKeyDown={handleKeyDown}
            onChange={(e) => {
              setGlobalSearch && setGlobalSearch(e.target.value);
              setIsSearchFocused(true);
            }}
            className="w-full bg-slate-100 dark:bg-slate-800/90 pl-8 sm:pl-9 pr-8 py-2 text-xs sm:text-sm font-medium text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 border border-slate-200 dark:border-slate-700/80 rounded-2xl transition-all truncate"
          />
          {globalSearch && (
            <button
              onClick={() => {
                setGlobalSearch('');
                setIsSearchFocused(false);
              }}
              className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 rounded-full"
              title="Clear Search"
            >
              <X size={14} />
            </button>
          )}

          {/* Live Search Results Dropdown Popover */}
          {showSearchDropdown && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150 max-h-[80vh] overflow-y-auto">
              <div className="p-3 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Search Results ({totalMatches})
                </span>
                <span className="text-[11px] text-slate-400">Esc / Enter</span>
              </div>

              {totalMatches === 0 ? (
                <div className="p-6 text-center text-slate-500 dark:text-slate-400 text-sm">
                  No matching products, orders, or categories found for &quot;<span className="font-semibold text-slate-700 dark:text-slate-200">{globalSearch}</span>&quot;
                </div>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800/60">
                  {/* Products Section */}
                  {matchingProducts.length > 0 && (
                    <div className="p-2">
                      <div className="px-2 py-1 text-[11px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Package size={13} /> Products ({matchingProducts.length})
                      </div>
                      {matchingProducts.map((product) => (
                        <div
                          key={product.id}
                          onClick={() => handleResultClick('/products', product.name)}
                          className="flex items-center gap-3 p-2 hover:bg-slate-100 dark:hover:bg-slate-800/80 rounded-xl cursor-pointer transition-colors group"
                        >
                          <img
                            src={product.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100'}
                            alt={product.name}
                            className="w-9 h-9 object-cover rounded-lg border border-slate-200 dark:border-slate-700 shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 truncate">
                              <HighlightText text={product.name} query={searchQuery} />
                            </p>
                            <p className="text-[11px] text-slate-400 dark:text-slate-400">
                              {formatCurrency(product.price)} • <HighlightText text={product.category} query={searchQuery} />
                            </p>
                          </div>
                          <ArrowRight size={14} className="text-slate-400 group-hover:text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Orders Section */}
                  {matchingOrders.length > 0 && (
                    <div className="p-2">
                      <div className="px-2 py-1 text-[11px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                        <ShoppingBag size={13} /> Orders ({matchingOrders.length})
                      </div>
                      {matchingOrders.map((order) => (
                        <div
                          key={order.id}
                          onClick={() => handleResultClick('/orders', order.id || order.orderId)}
                          className="flex items-center justify-between p-2 hover:bg-slate-100 dark:hover:bg-slate-800/80 rounded-xl cursor-pointer transition-colors group"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 truncate">
                              <HighlightText text={`#${order.id || order.orderId} - ${order.customer || 'Customer'}`} query={searchQuery} />
                            </p>
                            <p className="text-[11px] text-slate-400">
                              {formatCurrency(order.total)} • Status: {order.status}
                            </p>
                          </div>
                          <ArrowRight size={14} className="text-slate-400 group-hover:text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Categories Section */}
                  {matchingCategories.length > 0 && (
                    <div className="p-2">
                      <div className="px-2 py-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Folder size={13} /> Categories ({matchingCategories.length})
                      </div>
                      {matchingCategories.map((cat) => (
                        <div
                          key={cat.id}
                          onClick={() => handleResultClick('/categories', cat.name)}
                          className="flex items-center justify-between p-2 hover:bg-slate-100 dark:hover:bg-slate-800/80 rounded-xl cursor-pointer transition-colors group"
                        >
                          <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                            <HighlightText text={cat.name} query={searchQuery} />
                          </span>
                          <ArrowRight size={14} className="text-slate-400 group-hover:text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Customers Section */}
                  {matchingCustomers.length > 0 && (
                    <div className="p-2">
                      <div className="px-2 py-1 text-[11px] font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider flex items-center gap-1.5">
                        <UsersIcon size={13} /> Customers ({matchingCustomers.length})
                      </div>
                      {matchingCustomers.map((cust) => (
                        <div
                          key={cust.id || cust.email}
                          onClick={() => handleResultClick('/customers', cust.name)}
                          className="flex items-center justify-between p-2 hover:bg-slate-100 dark:hover:bg-slate-800/80 rounded-xl cursor-pointer transition-colors group"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 truncate">
                              <HighlightText text={cust.name} query={searchQuery} />
                            </p>
                            <p className="text-[11px] text-slate-400 truncate">
                              <HighlightText text={cust.email} query={searchQuery} />
                            </p>
                          </div>
                          <ArrowRight size={14} className="text-slate-400 group-hover:text-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right Action Icons & Profile */}
      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        {/* Dark/Light Mode Switcher */}
        <button
          onClick={toggleDarkMode}
          className="p-2 sm:p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors relative cursor-pointer"
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {darkMode ? (
            <Sun size={19} className="text-amber-400" />
          ) : (
            <Moon size={19} className="text-indigo-600" />
          )}
        </button>

        {/* Notifications Button & Drawer */}
        <div className="relative">
          <button
            onClick={() => setNotificationOpen(!notificationOpen)}
            className={`p-2 sm:p-2.5 rounded-xl transition-colors relative cursor-pointer ${
              notificationOpen
                ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400'
                : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
            title="Notifications"
          >
            <Bell size={19} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1.5 rounded-full bg-rose-500 text-white font-extrabold text-[10px] flex items-center justify-center ring-2 ring-white dark:ring-[#0f172a] shadow-md animate-in fade-in">
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            )}
          </button>

          <NotificationDrawer
            isOpen={notificationOpen}
            onClose={() => setNotificationOpen(false)}
            notifications={notifications}
            onMarkAsRead={markNotificationAsRead}
            onMarkAllAsRead={markAllNotificationsAsRead}
            onClearAll={clearAllNotifications}
          />
        </div>

        {/* Divider */}
        <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-0.5 hidden sm:block" />

        {/* User Profile Avatar and Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
            className="flex items-center gap-2 p-1 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-all focus:outline-none cursor-pointer"
          >
            <div className="relative">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center text-xs font-extrabold shadow-md shadow-indigo-500/20 overflow-hidden">
                {activeAvatar ? (
                  <img
                    src={activeAvatar}
                    alt={activeName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  activeInitials
                )}
              </div>
              <span
                className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white dark:ring-slate-900 ${
                  activeStatus === 'Online'
                    ? 'bg-emerald-500'
                    : activeStatus === 'Away'
                    ? 'bg-amber-500'
                    : 'bg-rose-500'
                }`}
              />
            </div>

            <div className="text-left hidden md:block pr-1">
              <p className="text-sm font-extrabold text-slate-800 dark:text-white leading-tight">
                {activeName}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-300 font-semibold">
                {activeRole}
              </p>
            </div>
            <ChevronDown size={14} className="text-slate-400 hidden md:block" />
          </button>

          {/* Profile Dropdown Menu */}
          {profileDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
              <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center text-sm overflow-hidden">
                    {activeAvatar ? (
                      <img
                        src={activeAvatar}
                        alt={activeName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      activeInitials
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white truncate">
                      {activeName}
                    </h4>
                    <p className="text-xs text-slate-400 truncate">{activeEmail}</p>
                    <span className="inline-flex items-center gap-1 text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold mt-0.5">
                      <Sparkles size={10} /> {activeRole}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-2 space-y-1 text-xs font-medium">
                <button
                  onClick={() => {
                    setProfileDropdownOpen(false);
                    setProfileModalOpen(true);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer"
                >
                  <User size={15} /> Edit Profile & Avatar
                </button>

                <button
                  onClick={toggleDarkMode}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    {darkMode ? <Sun size={15} className="text-amber-400" /> : <Moon size={15} />}
                    Theme Mode
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 font-semibold uppercase">
                    {darkMode ? 'Dark' : 'Light'}
                  </span>
                </button>

                <button
                  onClick={() => {
                    setProfileDropdownOpen(false);
                    setProfileModalOpen(true);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <Settings size={15} /> Store Preferences
                </button>
              </div>

              <div className="p-2 border-t border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/20">
                <button
                  onClick={handleSignOut}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <LogOut size={15} /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Profile Edit Modal */}
      <ProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        userProfile={{
          name: activeName,
          email: activeEmail,
          role: activeRole,
          initials: activeInitials,
          avatar: activeAvatar,
          bio: userProfile.bio,
          status: activeStatus,
        }}
        onSave={handleProfileSave}
      />
    </header>
  );
}
