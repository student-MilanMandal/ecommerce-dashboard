import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  LuX as X,
  LuUser as User,
  LuMail as Mail,
  LuShield as Shield,
  LuSparkles as Sparkles,
  LuCheck as Check,
  LuImage as Image,
  LuCamera as Camera,
  LuUpload as Upload,
  LuRefreshCw as RefreshCw,
} from 'react-icons/lu';

export default function ProfileModal({ isOpen, onClose, userProfile, onSave }) {
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    initials: '',
    avatar: '',
    bio: '',
    status: 'Online',
  });

  useEffect(() => {
    if (userProfile) {
      setFormData({
        name: userProfile.name || '',
        email: userProfile.email || '',
        role: userProfile.role || 'Store Admin',
        initials: userProfile.initials || '',
        avatar: userProfile.avatar || '',
        bio: userProfile.bio || 'Managing product catalog, stock inventory, and store operations.',
        status: userProfile.status || 'Online',
      });
    }
  }, [userProfile, isOpen]);

  if (!isOpen) return null;

  const handleImageFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setFormData((prev) => ({
            ...prev,
            avatar: event.target.result,
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateDefaultAvatar = () => {
    const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(
      formData.name || 'Admin'
    )}&background=6366f1&color=fff&bold=true&size=128`;
    setFormData((prev) => ({ ...prev, avatar: avatarUrl }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let derivedInitials = formData.initials;
    if (!derivedInitials && formData.name) {
      derivedInitials = formData.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    }
    onSave({ ...formData, initials: derivedInitials || 'SA' });
    onClose();
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] overflow-y-auto bg-slate-900/70 backdrop-blur-md p-3 sm:p-6 flex min-h-full items-center justify-center animate-in fade-in duration-200">
      {/* Hidden File Input for Device Photo Upload */}
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        className="hidden"
        onChange={handleImageFileChange}
      />

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl sm:rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden my-auto relative z-10 max-h-[90vh] flex flex-col">
        {/* Scrollable Container */}
        <div className="overflow-y-auto custom-scrollbar flex-1">
          {/* Header Banner */}
          <div className="h-24 sm:h-28 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 relative p-4 flex items-end justify-between shrink-0">
            <button
              onClick={onClose}
              className="absolute top-3 right-3 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white transition-colors cursor-pointer z-20"
            >
              <X size={18} />
            </button>
          </div>

          {/* Profile Avatar & Photo Upload Controls */}
          <div className="px-6 relative -mt-12 mb-4 flex items-end justify-between z-10">
            <div className="relative group">
              {/* Avatar Circle Container */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-indigo-600 dark:bg-indigo-500 ring-4 ring-white dark:ring-slate-900 shadow-xl flex items-center justify-center text-white text-xl sm:text-2xl font-bold uppercase overflow-hidden cursor-pointer relative"
                title="Click to Upload Profile Photo"
              >
                {formData.avatar ? (
                  <img
                    src={formData.avatar}
                    alt={formData.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  formData.initials || 'SA'
                )}

                {/* Hover Overlay with Camera Icon */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-xs font-semibold">
                  <Camera size={22} className="mb-0.5" />
                  <span>Change</span>
                </div>
              </div>

              {/* Camera Badge Icon */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute -bottom-1 -right-1 p-1.5 sm:p-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg border-2 border-white dark:border-slate-900 transition-transform hover:scale-110 cursor-pointer"
                title="Upload Profile Image from Device"
              >
                <Camera size={14} />
              </button>
            </div>

            {/* Quick Photo Upload & Auto-Avatar Action Buttons */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl border border-slate-200 dark:border-slate-700 transition-all cursor-pointer"
              >
                <Upload size={13} /> Photo
              </button>

              <button
                type="button"
                onClick={handleGenerateDefaultAvatar}
                className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 text-indigo-600 dark:text-indigo-300 rounded-xl border border-indigo-200 dark:border-indigo-800 transition-all cursor-pointer"
                title="Generate Avatar matching your name"
              >
                <RefreshCw size={13} /> Auto
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-4">
          <div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">
              Edit Store Profile
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Click the photo above or upload an image to change your dashboard avatar.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Full Name
              </label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                      initials: e.target.value
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .toUpperCase()
                        .slice(0, 2),
                    })
                  }
                  placeholder="Enter full name"
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Initials Badge
              </label>
              <input
                type="text"
                maxLength={3}
                value={formData.initials}
                onChange={(e) =>
                  setFormData({ ...formData, initials: e.target.value.toUpperCase() })
                }
                placeholder="MM"
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white uppercase font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Admin Role
              </label>
              <div className="relative">
                <Shield size={16} className="absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  placeholder="Store Admin"
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Avatar Image URL / File Preview
            </label>
            <div className="relative">
              <Image size={16} className="absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Paste image URL or click Upload Photo above"
                value={formData.avatar}
                onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Status Indicator
            </label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="Online">🟢 Online</option>
              <option value="Away">🟡 Away</option>
              <option value="Do Not Disturb">🔴 Busy / Do Not Disturb</option>
            </select>
          </div>

          <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2 text-sm font-bold bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl shadow-lg shadow-indigo-600/30 hover:brightness-110 transition-all cursor-pointer"
            >
              <Check size={16} /> Save Profile Photo
            </button>
          </div>
        </form>
        </div>
      </div>
    </div>,
    document.body
  );
}
