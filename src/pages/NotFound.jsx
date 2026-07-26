import { Link, useNavigate } from 'react-router-dom';
import {
  LuArrowLeft as ArrowLeft,
  LuPackage as Package,
  LuShoppingCart as ShoppingCart,
  LuUsers as Users,
  LuSettings as Settings,
} from 'react-icons/lu';
import { FiAlertTriangle as AlertTriangle, FiHome as Home } from 'react-icons/fi';
import logoImg from '../assets/wmremove-transformed.jpeg';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-slate-950 text-white p-4 overflow-hidden font-sans">
      {/* Background Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none animate-pulse" />

      <div className="relative z-10 bg-slate-900/90 border border-slate-800/90 p-8 sm:p-12 rounded-3xl shadow-2xl max-w-lg w-full text-center space-y-6 backdrop-blur-xl">
        {/* Brand Logo & Icon */}
        <div className="flex items-center justify-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 overflow-hidden flex items-center justify-center p-1 shadow-inner">
            <img src={logoImg} alt="E-Mart Logo" className="w-full h-full object-cover rounded-xl" />
          </div>
          <span className="font-black text-xl text-white tracking-wide">E-Mart Hub</span>
        </div>

        {/* 404 Large Header */}
        <div className="space-y-2">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto shadow-lg shadow-amber-500/10">
            <AlertTriangle size={32} />
          </div>

          <h1 className="text-6xl sm:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
            404
          </h1>
          <h2 className="text-xl font-extrabold text-white">Page Route Not Found</h2>
          <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">
            The module path or URL you entered does not exist or may have been relocated.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <button
            onClick={() => navigate(-1)}
            className="py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 border border-slate-700 transition-all cursor-pointer"
          >
            <ArrowLeft size={16} /> Go Back
          </button>

          <Link
            to="/"
            className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:brightness-110 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
          >
            <Home size={16} /> Return to Dashboard
          </Link>
        </div>

        {/* Quick Nav Directory */}
        <div className="pt-4 border-t border-slate-800/80">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3">Popular Modules</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <Link
              to="/products"
              className="p-2 rounded-xl bg-slate-800/50 hover:bg-slate-800 text-slate-300 flex items-center gap-2 font-medium transition-colors"
            >
              <Package size={14} className="text-indigo-400" /> Products
            </Link>
            <Link
              to="/orders"
              className="p-2 rounded-xl bg-slate-800/50 hover:bg-slate-800 text-slate-300 flex items-center gap-2 font-medium transition-colors"
            >
              <ShoppingCart size={14} className="text-emerald-400" /> Orders
            </Link>
            <Link
              to="/customers"
              className="p-2 rounded-xl bg-slate-800/50 hover:bg-slate-800 text-slate-300 flex items-center gap-2 font-medium transition-colors"
            >
              <Users size={14} className="text-purple-400" /> Customers
            </Link>
            <Link
              to="/settings"
              className="p-2 rounded-xl bg-slate-800/50 hover:bg-slate-800 text-slate-300 flex items-center gap-2 font-medium transition-colors"
            >
              <Settings size={14} className="text-amber-400" /> Settings
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
