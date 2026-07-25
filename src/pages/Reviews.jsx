import { useState } from 'react';
import { Star, CheckCircle, XCircle, Trash2, Plus, Search, Filter, MessageSquare, Check, X } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useToast } from '../context/ToastContext';
import ConfirmModal from '../components/modals/ConfirmModal';

const INITIAL_REVIEWS = [
  { id: 'r1', productId: 101, product: 'Wireless Noise-Canceling Headphones', user: 'Rahul S.', rating: 5, comment: 'Exceptional active noise cancellation! Battery life easily lasts 3 days of regular use.', date: '2026-07-24', status: 'Approved' },
  { id: 'r2', productId: 103, product: 'Minimalist Chronograph Watch', user: 'Priya P.', rating: 4, comment: 'Very stylish look and solid build quality. Leather strap feels premium.', date: '2026-07-23', status: 'Approved' },
  { id: 'r3', productId: 104, product: 'Smart Ceramic Coffee Maker', user: 'Vikram S.', rating: 2, comment: 'Had difficulty syncing with wifi app initially. Brew taste is good though.', date: '2026-07-22', status: 'Pending' },
];

export default function Reviews() {
  const { products, addNotification, addActivity } = useProducts();
  const { showSuccess } = useToast();

  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [formData, setFormData] = useState({
    productId: products[0]?.id || 101,
    user: '',
    rating: 5,
    comment: '',
    status: 'Approved',
  });

  const filteredReviews = reviews.filter((r) => {
    const matchesSearch =
      r.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.comment.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = activeFilter === 'all' || r.status.toLowerCase() === activeFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = (id, newStatus) => {
    const target = reviews.find((r) => r.id === id);
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r)));
    showSuccess(`Review marked as ${newStatus}`);
    if (target) {
      if (addActivity) addActivity('Review Status', `Marked review for "${target.product}" as ${newStatus}`);
      if (addNotification) addNotification('Review Status Changed', `Review for "${target.product}" set to ${newStatus}.`, 'info');
    }
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    const selectedProd = products.find((p) => String(p.id) === String(formData.productId)) || products[0];
    const newRev = {
      id: `r-${Date.now()}`,
      productId: selectedProd ? selectedProd.id : 101,
      product: selectedProd ? selectedProd.name : 'Product Item',
      user: formData.user.trim() || 'Anonymous User',
      rating: Number(formData.rating) || 5,
      comment: formData.comment.trim(),
      date: new Date().toISOString().split('T')[0],
      status: formData.status,
    };

    setReviews((prev) => [newRev, ...prev]);
    showSuccess(`Review posted for "${newRev.product}"!`);
    if (addActivity) addActivity('Review Posted', `New ${newRev.rating}-star review for "${newRev.product}"`);
    if (addNotification) addNotification('New Review', `New ${newRev.rating}-star review posted for "${newRev.product}".`, 'info');
    setIsModalOpen(false);
    setFormData({ productId: products[0]?.id || 101, user: '', rating: 5, comment: '', status: 'Approved' });
  };

  const handleDeleteConfirm = () => {
    const target = reviews.find((r) => r.id === deleteId);
    setReviews((prev) => prev.filter((r) => r.id !== deleteId));
    showSuccess('Review deleted');
    if (target) {
      if (addActivity) addActivity('Review Deleted', `Removed review for "${target.product}"`);
      if (addNotification) addNotification('Review Deleted', `Review for "${target.product}" was removed.`, 'warning');
    }
    setDeleteId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            Product Reviews & Ratings
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 whitespace-nowrap shrink-0 inline-flex items-center">
              {reviews.length} total
            </span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Moderate customer feedback, approve ratings, and submit new product reviews.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} /> Add Product Review
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white dark:bg-[#0f172a] p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search reviews by product or user..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 pl-10 pr-4 py-2 rounded-xl text-xs font-medium text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto">
          {[
            { id: 'all', label: 'All Reviews' },
            { id: 'approved', label: 'Approved' },
            { id: 'pending', label: 'Pending' },
            { id: 'rejected', label: 'Rejected' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
            <MessageSquare size={36} className="text-slate-400 mx-auto" />
            <h3 className="text-base font-bold text-slate-800 dark:text-white">No reviews found</h3>
            <p className="text-xs text-slate-400">Try clearing your search keywords or filter tab.</p>
          </div>
        ) : (
          filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row justify-between gap-4"
            >
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-extrabold text-slate-900 dark:text-white text-base">{rev.product}</span>
                  <span className="flex items-center gap-1 text-amber-500 font-extrabold text-xs bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-lg border border-amber-200 dark:border-amber-800">
                    <Star size={13} fill="currentColor" /> {rev.rating}/5
                  </span>
                  <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-lg border ${
                    rev.status === 'Approved' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800' : rev.status === 'Pending' ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400 border-amber-200 dark:border-amber-800' : 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 border-rose-200'
                  }`}>
                    {rev.status}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 font-normal leading-relaxed">"{rev.comment}"</p>
                <div className="flex items-center gap-3 text-xs text-slate-400 font-medium">
                  <span>Reviewed by: <strong className="text-slate-700 dark:text-slate-200">{rev.user}</strong></span>
                  <span>•</span>
                  <span>Date: {rev.date}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
                {rev.status !== 'Approved' && (
                  <button
                    onClick={() => handleStatusChange(rev.id, 'Approved')}
                    className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 text-xs font-bold flex items-center gap-1 cursor-pointer hover:bg-emerald-100 transition-colors"
                  >
                    <CheckCircle size={14} /> Approve
                  </button>
                )}
                {rev.status !== 'Rejected' && (
                  <button
                    onClick={() => handleStatusChange(rev.id, 'Rejected')}
                    className="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-200 dark:border-rose-800 text-xs font-bold flex items-center gap-1 cursor-pointer hover:bg-rose-100 transition-colors"
                  >
                    <XCircle size={14} /> Reject
                  </button>
                )}
                <button
                  onClick={() => setDeleteId(rev.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer transition-colors"
                  title="Delete Review"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] bg-slate-900/70 backdrop-blur-md p-4 flex items-center justify-center">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-extrabold text-slate-900 dark:text-white text-lg">Add Product Review</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 p-1">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddReview} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Select Product</label>
                <select
                  value={formData.productId}
                  onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Reviewer Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={formData.user}
                  onChange={(e) => setFormData({ ...formData, user: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Rating (1 to 5 Stars)</label>
                <select
                  value={formData.rating}
                  onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                  <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                  <option value={3}>⭐⭐⭐ (3 Stars)</option>
                  <option value={2}>⭐⭐ (2 Stars)</option>
                  <option value={1}>⭐ (1 Star)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Review Comment</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Write customer review feedback..."
                  value={formData.comment}
                  onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Moderation Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="Approved">Approved (Published)</option>
                  <option value="Pending">Pending Moderation</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-xs font-bold text-slate-500">Cancel</button>
                <button type="submit" className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white shadow-md">
                  <Check size={16} /> Post Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={deleteId !== null}
        title="Delete Review"
        message="Are you sure you want to remove this product review?"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
