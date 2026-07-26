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
} from 'react-icons/lu';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useProducts } from '../../context/ProductContext';
import NotificationDrawer from '../common/NotificationDrawer';
import ProfileModal from '../modals/ProfileModal';
import { useToast } from '../../context/ToastContext';

export default function Topbar({ sidebarOpen, setSidebarOpen, globalSearch, setGlobalSearch }) {
  const { darkMode, toggleDarkMode } = useTheme();
  const { user: authUser, logout, updateAuthUser } = useAuth();
  const { showInfo } = useToast();
  const navigate = useNavigate();

  const {
    userProfile,
    updateProfile,
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    clearAllNotifications,
  } = useProducts();

  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const profileRef = useRef(null);
  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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

        <div className="relative flex-1 max-w-[200px] xs:max-w-[260px] sm:max-w-md">
          <Search size={16} className="absolute left-3 top-3 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search products..."
            value={globalSearch || ''}
            onChange={(e) => setGlobalSearch && setGlobalSearch(e.target.value)}
            className="w-full bg-slate-100 dark:bg-slate-800/90 pl-8 sm:pl-9 pr-3 py-2 text-xs sm:text-sm font-medium text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 border border-slate-200 dark:border-slate-700/80 rounded-2xl transition-all truncate"
          />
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
