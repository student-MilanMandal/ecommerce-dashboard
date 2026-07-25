import { useState } from 'react';
import { UserCheck, Shield, Mail, Key, Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useProducts } from '../context/ProductContext';
import ConfirmModal from '../components/modals/ConfirmModal';

const INITIAL_USERS = [
  { id: 'u1', name: 'Milan Mandal', email: 'milan@ecommerce.admin', role: 'Super Admin', permissions: 'Full Access', status: 'Active' },
  { id: 'u2', name: 'Anish Roy', email: 'anish@ecommerce.admin', role: 'Catalog Manager', permissions: 'Products & Categories', status: 'Active' },
  { id: 'u3', name: 'Priya Verma', email: 'priya@ecommerce.admin', role: 'Support Agent', permissions: 'Orders & Customers', status: 'Active' },
];

export default function Users() {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const { showSuccess } = useToast();
  const { addNotification, addActivity } = useProducts();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Catalog Manager',
    permissions: 'Products & Categories',
    status: 'Active',
  });

  const handleOpenAdd = () => {
    setEditingUser(null);
    setFormData({ name: '', email: '', role: 'Catalog Manager', permissions: 'Products & Categories', status: 'Active' });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (user) => {
    setEditingUser(user);
    setFormData({ name: user.name, email: user.email, role: user.role, permissions: user.permissions, status: user.status });
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingUser) {
      setUsers((prev) =>
        prev.map((u) => (u.id === editingUser.id ? { ...u, ...formData } : u))
      );
      showSuccess(`Admin user "${formData.name}" updated successfully!`);
      if (addActivity) addActivity('User Updated', `Updated admin user "${formData.name}" (${formData.role})`);
      if (addNotification) addNotification('Admin User Updated', `Admin account "${formData.name}" details updated.`, 'info');
    } else {
      const newUser = {
        ...formData,
        id: `u-${Date.now()}`,
      };
      setUsers((prev) => [...prev, newUser]);
      showSuccess(`New admin user "${formData.name}" added!`);
      if (addActivity) addActivity('User Created', `Created admin user "${formData.name}" (${formData.role})`);
      if (addNotification) addNotification('New Admin User', `Admin user "${formData.name}" was added.`, 'info');
    }
    setIsModalOpen(false);
  };

  const handleDeleteConfirm = () => {
    const target = users.find((u) => u.id === deleteId);
    setUsers((prev) => prev.filter((u) => u.id !== deleteId));
    showSuccess('Admin user account removed.');
    if (target) {
      if (addActivity) addActivity('User Deleted', `Removed admin user "${target.name}"`);
      if (addNotification) addNotification('Admin User Removed', `Admin account "${target.name}" was removed.`, 'warning');
    }
    setDeleteId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            Admin User Management & Roles
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 whitespace-nowrap shrink-0 inline-flex items-center">
              {users.length} admins
            </span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manage administrative staff accounts, role-based access control (RBAC), and security privileges.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md cursor-pointer shrink-0 self-start sm:self-auto"
        >
          <Plus size={16} /> Add Admin User
        </button>
      </div>

      <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-[#1e293b] text-slate-700 dark:text-slate-200 text-sm font-bold border-b border-slate-200 dark:border-slate-700/80">
                <th className="py-4 px-6">User</th>
                <th className="py-4 px-6">Role</th>
                <th className="py-4 px-6">Permissions Scope</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-sm">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-900/60">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-extrabold flex items-center justify-center">
                        {u.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-extrabold text-slate-900 dark:text-white">{u.name}</p>
                        <p className="text-xs text-slate-400 flex items-center gap-1"><Mail size={12} /> {u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1 font-bold text-indigo-600 dark:text-cyan-400">
                      <Shield size={14} /> {u.role}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {u.permissions}
                  </td>
                  <td className="py-4 px-6">
                    <button
                      onClick={() =>
                        setUsers((prev) =>
                          prev.map((usr) =>
                            usr.id === u.id
                              ? { ...usr, status: usr.status === 'Active' ? 'Inactive' : 'Active' }
                              : usr
                          )
                        )
                      }
                      className={`text-xs font-extrabold px-2.5 py-1 rounded-lg border cursor-pointer ${
                        u.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
                          : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {u.status}
                    </button>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => handleOpenEdit(u)}
                        className="p-2 rounded-xl text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition-colors cursor-pointer"
                        title="Edit Admin"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => setDeleteId(u.id)}
                        className="p-2 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer"
                        title="Remove Admin"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Admin Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] bg-slate-900/70 backdrop-blur-md p-4 flex items-center justify-center">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {editingUser ? 'Edit Admin User' : 'Add New Admin User'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white p-1">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Milan Mandal"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="email@ecommerce.admin"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Role</label>
                <select
                  value={formData.role}
                  onChange={(e) => {
                    const r = e.target.value;
                    let scope = 'Products & Categories';
                    if (r === 'Super Admin') scope = 'Full Access';
                    if (r === 'Support Agent') scope = 'Orders & Customers';
                    setFormData({ ...formData, role: r, permissions: scope });
                  }}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="Super Admin">Super Admin</option>
                  <option value="Catalog Manager">Catalog Manager</option>
                  <option value="Support Agent">Support Agent</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-xs font-bold text-slate-500">Cancel</button>
                <button type="submit" className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white cursor-pointer hover:bg-indigo-700">
                  <Check size={16} /> Save Admin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirm Delete */}
      <ConfirmModal
        isOpen={deleteId !== null}
        title="Remove Admin Account"
        message="Are you sure you want to remove this administrative user account?"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
