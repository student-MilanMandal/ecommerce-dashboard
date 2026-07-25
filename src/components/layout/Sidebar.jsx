import { NavLink } from 'react-router-dom';
import logoImg from '../../assets/wmremove-transformed.jpeg';
import {
  LayoutDashboard,
  Package,
  Tags,
  Boxes,
  Award,
  ShoppingBag,
  Users,
  Star,
  Ticket,
  BarChart3,
  FileText,
  Bell,
  Image,
  UserCheck,
  Settings,
  User,
  ChevronRight,
  X,
} from 'lucide-react';
import { useProducts } from '../../context/ProductContext';

export default function Sidebar({ isOpen, onClose }) {
  const { products, categories } = useProducts();

  const lowStockCount = products.filter((p) => p.stock <= 5).length;

  const navSections = [
    {
      title: 'Main Navigation',
      items: [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard },
      ],
    },
    {
      title: 'Catalog',
      items: [
        { name: 'Products', path: '/products', icon: Package, badge: products.length },
        { name: 'Categories', path: '/categories', icon: Tags, badge: categories.length },
        { name: 'Brands', path: '/brands', icon: Award },
        {
          name: 'Stock & Inventory',
          path: '/inventory',
          icon: Boxes,
          badge: lowStockCount > 0 ? `${lowStockCount} Low` : null,
          badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30',
        },
      ],
    },
    {
      title: 'Sales & Marketing',
      items: [
        { name: 'Orders', path: '/orders', icon: ShoppingBag },
        { name: 'Customers', path: '/customers', icon: Users },
        { name: 'Coupons', path: '/coupons', icon: Ticket },
        { name: 'Reviews', path: '/reviews', icon: Star },
        { name: 'Banners', path: '/banners', icon: Image },
      ],
    },
    {
      title: 'Analytics & Reports',
      items: [
        { name: 'Analytics', path: '/analytics', icon: BarChart3 },
        { name: 'Reports', path: '/reports', icon: FileText },
      ],
    },
    {
      title: 'System & Admin',
      items: [
        { name: 'User Management', path: '/users', icon: UserCheck },
        { name: 'Settings', path: '/settings', icon: Settings },
      ],
    },
  ];

  const handleNavClick = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024 && onClose) {
      onClose();
    }
  };

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-white dark:bg-[#0f172a]/95 backdrop-blur-xl text-slate-700 dark:text-slate-200 z-50 flex flex-col transition-all duration-300 ease-in-out border-r border-slate-200 dark:border-slate-800/80 shadow-2xl ${
        isOpen
          ? 'translate-x-0 w-72'
          : '-translate-x-full lg:translate-x-0 lg:w-20'
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200 dark:border-slate-800/80 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 dark:border-slate-700 flex items-center justify-center shadow-md shrink-0 overflow-hidden">
            <img src={logoImg} alt="E-Mart Logo" className="w-full h-full object-cover" />
          </div>

          <div
            className={`transition-all duration-300 ease-in-out overflow-hidden min-w-0 ${
              isOpen ? 'opacity-100 max-w-[180px]' : 'opacity-0 max-w-0 pointer-events-none'
            }`}
          >
            <h1 className="font-extrabold text-slate-900 dark:text-white text-base tracking-tight leading-tight truncate">
              E-Mart
            </h1>
            <p className="text-[10px] text-indigo-600 dark:text-cyan-400 font-extrabold tracking-wider uppercase truncate">
              Admin Panel
            </p>
          </div>
        </div>

        {/* Mobile Close Button */}
        <button
          onClick={onClose}
          className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          title="Close Navigation"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 py-4 px-3 space-y-5 overflow-y-auto custom-scrollbar">
        {navSections.map((section) => (
          <div key={section.title} className="space-y-1">
            <p
              className={`px-3 text-[11px] font-extrabold text-slate-400 dark:text-slate-400 uppercase tracking-widest transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap ${
                isOpen ? 'opacity-100 max-h-6 mb-1.5' : 'opacity-0 max-h-0 mb-0 pointer-events-none'
              }`}
            >
              {section.title}
            </p>

            {section.items.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all duration-300 font-semibold text-xs sm:text-sm group ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-extrabold'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/90 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <item.icon
                        size={18}
                        className={`shrink-0 transition-transform group-hover:scale-110 ${
                          isActive
                            ? 'text-white'
                            : 'text-slate-400 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-100'
                        }`}
                      />
                      <span
                        className={`transition-all duration-300 ease-in-out truncate whitespace-nowrap overflow-hidden ${
                          isOpen ? 'opacity-100 max-w-[150px]' : 'opacity-0 max-w-0 pointer-events-none'
                        }`}
                      >
                        {item.name}
                      </span>
                    </div>

                    <div
                      className={`flex items-center gap-1.5 shrink-0 transition-all duration-300 ease-in-out overflow-hidden ${
                        isOpen ? 'opacity-100 max-w-[60px]' : 'opacity-0 max-w-0 pointer-events-none'
                      }`}
                    >
                      {item.badge !== null && item.badge !== undefined && (
                        <span
                          className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full whitespace-nowrap shrink-0 ${
                            item.badgeColor ||
                            (isActive
                              ? 'bg-white/20 text-white border border-white/20'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700')
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                      <ChevronRight
                        size={14}
                        className={`shrink-0 transition-opacity ${
                          isActive ? 'opacity-100 text-white' : 'opacity-0 group-hover:opacity-100 text-slate-400'
                        }`}
                      />
                    </div>
                  </>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </div>
    </aside>
  );
}

