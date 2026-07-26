import { useState } from 'react';
import {
  LuSettings as SettingsIcon,
  LuMoon as Moon,
  LuSun as Sun,
  LuSave as Save,
  LuLock as Lock,
  LuShieldCheck as ShieldCheck,
  LuKey as Key,
  LuEye as Eye,
  LuEyeOff as EyeOff,
} from 'react-icons/lu';
import { FiBell as BellRing } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductContext';

export default function Settings() {
  const { darkMode, setDarkMode } = useTheme();
  const { showSuccess, showError } = useToast();
  const { changePassword } = useAuth();
  const { addNotification, addActivity } = useProducts();

  const [storeInfo, setStoreInfo] = useState({ storeName: 'E-Mart Hub', currency: '₹ (INR)', supportEmail: 'support@emart.com' });

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    lowStockWarnings: true,
    newOrders: true,
    weeklyReport: false,
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSaveStore = (e) => {
    e.preventDefault();
    showSuccess('Store settings updated successfully!');
    if (addActivity) addActivity('Settings Updated', `Updated store info: "${storeInfo.storeName}" (${storeInfo.currency})`);
    if (addNotification) addNotification('Store Settings Updated', 'Store configuration and preferences were saved.', 'info');
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (!passwordData.currentPassword) {
      showError('Please enter your current password.');
      return;
    }
    if (passwordData.newPassword.length < 6) {
      showError('New password must be at least 6 characters long.');
      return;
    }
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      showError('New password and confirm password do not match.');
      return;
    }

    const res = changePassword(passwordData.currentPassword, passwordData.newPassword);
    if (!res.success) {
      showError(res.error || 'Failed to update password. Current password is incorrect.');
      return;
    }

    showSuccess('Security password updated successfully! Use your new password on next login.');
    if (addActivity) addActivity('Password Changed', 'Updated account security password');
    if (addNotification) addNotification('Security Alert', 'Account password was successfully changed.', 'warning');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <SettingsIcon className="text-indigo-600 dark:text-cyan-400" size={24} /> Store Settings
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Configure general store preferences, system notifications, and security settings.
        </p>
      </div>

      <div className="bg-white dark:bg-[#0f172a] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-8">
        {/* Appearance Theme Switcher */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="font-extrabold text-slate-900 dark:text-white text-base">Dashboard Theme Mode</h3>
            <p className="text-xs text-slate-400 mt-0.5">Toggle between light theme and dark visual mode.</p>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer"
          >
            {darkMode ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-indigo-600" />}
            {darkMode ? 'Light Theme' : 'Dark Mode'}
          </button>
        </div>

        {/* General Store Information */}
        <form onSubmit={handleSaveStore} className="space-y-4 pb-6 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-extrabold text-slate-900 dark:text-white text-base flex items-center gap-2">
            <ShieldCheck size={18} className="text-indigo-600 dark:text-cyan-400" /> Store Profile & General Information
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Store Name</label>
              <input
                type="text"
                value={storeInfo.storeName}
                onChange={(e) => setStoreInfo({ ...storeInfo, storeName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Display Currency</label>
              <input
                type="text"
                value={storeInfo.currency}
                onChange={(e) => setStoreInfo({ ...storeInfo, currency: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Support Email</label>
              <input
                type="email"
                value={storeInfo.supportEmail}
                onChange={(e) => setStoreInfo({ ...storeInfo, supportEmail: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none"
              />
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md cursor-pointer"
            >
              <Save size={15} /> Save General Settings
            </button>
          </div>
        </form>

        {/* Notification Preference Toggles */}
        <div className="space-y-4 pb-6 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-extrabold text-slate-900 dark:text-white text-base flex items-center gap-2">
            <BellRing size={18} className="text-emerald-500" /> Notification Preferences
          </h3>
          <div className="space-y-3">
            {[
              { key: 'emailAlerts', title: 'System Email Alerts', desc: 'Receive immediate email alerts for critical store events.' },
              { key: 'lowStockWarnings', title: 'Low Stock Inventory Warnings', desc: 'Get notified when any product stock drops below 5 units.' },
              { key: 'newOrders', title: 'New Customer Order Notifications', desc: 'Instant browser notifications when new orders are placed.' },
              { key: 'weeklyReport', title: 'Weekly Performance Summaries', desc: 'Receive weekly sales and revenue analytics reports.' },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-100 dark:border-slate-800">
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">{item.title}</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setNotifications({ ...notifications, [item.key]: !notifications[item.key] })}
                  className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer p-0.5 ${
                    notifications[item.key] ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full bg-white shadow-md block transition-transform ${
                      notifications[item.key] ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Security & Change Password Section */}
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <h3 className="font-extrabold text-slate-900 dark:text-white text-base flex items-center gap-2">
            <Lock size={18} className="text-rose-500" /> Security & Change Password
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Current Password</label>
              <div className="relative">
                <input
                  type={showCurrentPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer p-1 transition-colors"
                  title={showCurrentPassword ? 'Hide password' : 'Show password'}
                >
                  {showCurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">New Password</label>
              <div className="relative">
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer p-1 transition-colors"
                  title={showNewPassword ? 'Hide password' : 'Show password'}
                >
                  {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Confirm New Password</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer p-1 transition-colors"
                  title={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md cursor-pointer"
            >
              <Key size={15} /> Update Security Password
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
