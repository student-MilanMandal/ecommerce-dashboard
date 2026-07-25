import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  fetchProducts,
  createProduct,
  updateProductApi,
  deleteProductApi,
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
} from '../services/api';

const ProductContext = createContext();

const DEFAULT_USER_PROFILE = {
  name: 'Store Admin',
  email: 'admin@emart.com',
  role: 'Store Admin',
  initials: 'SA',
  avatar: '',
  bio: 'E-commerce operations and inventory manager.',
  status: 'Online',
};

const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Low Stock Alert',
    message: 'Minimalist Chronograph Watch is down to 3 items in stock.',
    type: 'stock',
    time: '10 mins ago',
    read: false,
  },
  {
    id: 'n2',
    title: 'Out of Stock Warning',
    message: 'Organic Hydrating Face Serum is currently out of stock.',
    type: 'warning',
    time: '1 hour ago',
    read: false,
  },
  {
    id: 'n3',
    title: 'Product Added',
    message: 'Ultra-Slim Mechanical Keyboard was added to Electronics.',
    type: 'product',
    time: '3 hours ago',
    read: true,
  },
  {
    id: 'n4',
    title: 'Category Created',
    message: 'Beauty & Personal Care category was successfully configured.',
    type: 'category',
    time: 'Yesterday',
    read: true,
  },
];

const INITIAL_ACTIVITIES = [
  {
    id: 'a1',
    action: 'Stock Updated',
    details: 'Adjusted stock for Wireless Noise-Canceling Headphones (+5 units)',
    time: 'Just now',
    user: 'Milan Mandal',
  },
  {
    id: 'a2',
    action: 'Product Added',
    details: 'Created SKU PROD-ELE-006 (Ultra-Slim Mechanical Keyboard)',
    time: '2 hours ago',
    user: 'Milan Mandal',
  },
  {
    id: 'a3',
    action: 'Category Updated',
    details: 'Modified Home & Living category description and icon badge',
    time: '5 hours ago',
    user: 'Milan Mandal',
  },
];

const INITIAL_ORDERS = [
  { id: 'ORD-9021', customer: 'Rahul Sharma', email: 'rahul@gmail.com', itemsCount: 2, total: 17498, status: 'Delivered', paymentStatus: 'Paid', date: '2026-07-24' },
  { id: 'ORD-9022', customer: 'Priya Patel', email: 'priya@gmail.com', itemsCount: 1, total: 8999, status: 'Processing', paymentStatus: 'Paid', date: '2026-07-24' },
  { id: 'ORD-9023', customer: 'Amit Kumar', email: 'amit@gmail.com', itemsCount: 3, total: 18497, status: 'Shipped', paymentStatus: 'Paid', date: '2026-07-23' },
  { id: 'ORD-9024', customer: 'Sneha Roy', email: 'sneha@gmail.com', itemsCount: 1, total: 2499, status: 'Pending', paymentStatus: 'Unpaid', date: '2026-07-23' },
  { id: 'ORD-9025', customer: 'Vikram Singh', email: 'vikram@gmail.com', itemsCount: 4, total: 27996, status: 'Cancelled', paymentStatus: 'Refunded', date: '2026-07-22' },
  { id: 'ORD-9026', customer: 'Anish Roy', email: 'anish@gmail.com', itemsCount: 2, total: 12500, status: 'Delivered', paymentStatus: 'Paid', date: '2026-06-18' },
  { id: 'ORD-9027', customer: 'Deepak Das', email: 'deepak@gmail.com', itemsCount: 1, total: 4500, status: 'Delivered', paymentStatus: 'Paid', date: '2026-05-12' },
];

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('ecom_products');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('ecom_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('ecom_categories');
    const raw = saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
    const seen = new Set();
    return raw.filter((cat) => {
      if (!cat || !cat.name) return false;
      const key = cat.name.toLowerCase().trim();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('ecom_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [activities, setActivities] = useState(() => {
    const saved = localStorage.getItem('ecom_activities');
    return saved ? JSON.parse(saved) : INITIAL_ACTIVITIES;
  });

  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('ecom_user_profile');
    return saved ? JSON.parse(saved) : DEFAULT_USER_PROFILE;
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('ecom_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('ecom_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('ecom_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('ecom_activities', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem('ecom_user_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  // Load products on initial render if empty
  useEffect(() => {
    if (products.length === 0) {
      loadProducts();
    }
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await fetchProducts();
      setProducts(data);
      setError(null);
    } catch (err) {
      setError('Could not load products. Using local fallback.');
      setProducts(INITIAL_PRODUCTS);
    } finally {
      setLoading(false);
    }
  };

  const addActivity = useCallback((action, details) => {
    const newAct = {
      id: Date.now().toString(),
      action,
      details,
      time: 'Just now',
      user: userProfile.name || 'Store Admin',
    };
    setActivities((prev) => [newAct, ...prev.slice(0, 19)]);
  }, [userProfile.name]);

  const addNotification = useCallback((title, message, type = 'info') => {
    const newNotif = {
      id: Date.now().toString(),
      title,
      message,
      type,
      time: 'Just now',
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  }, []);

  // Product CRUD
  const addProduct = async (productData) => {
    try {
      const created = await createProduct(productData);
      const newProduct = {
        id: created.id || Date.now(),
        sku: productData.sku || `PROD-${productData.category.slice(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
        name: productData.name,
        category: productData.category,
        price: Number(productData.price) || 0,
        stock: Number(productData.stock) || 0,
        image: productData.image || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&auto=format&fit=crop&q=80',
        description: productData.description || '',
        status: productData.status || 'active',
        rating: 5.0,
        salesCount: 0,
      };

      setProducts((prev) => [newProduct, ...prev]);
      addActivity('Product Added', `Added product "${newProduct.name}" (${newProduct.sku})`);
      addNotification('New Product Added', `Product "${newProduct.name}" has been created.`, 'product');
      return newProduct;
    } catch (err) {
      console.error('Failed to add product', err);
      throw err;
    }
  };

  const updateProduct = async (id, updatedData) => {
    try {
      await updateProductApi(id, updatedData);
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...updatedData } : p))
      );
      const prodName = updatedData.name || 'Product';
      addActivity('Product Updated', `Updated product details for "${prodName}"`);
      addNotification('Product Updated', `"${prodName}" details were modified.`, 'product');
    } catch (err) {
      console.error('Failed to update product', err);
      throw err;
    }
  };

  const deleteProduct = async (id) => {
    try {
      const target = products.find((p) => p.id === id);
      await deleteProductApi(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      if (target) {
        addActivity('Product Deleted', `Removed product "${target.name}"`);
        addNotification('Product Deleted', `Product "${target.name}" was removed.`, 'warning');
      }
    } catch (err) {
      console.error('Failed to delete product', err);
      throw err;
    }
  };

  const updateStock = (id, delta) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const newStock = Math.max(0, p.stock + delta);
          addActivity(
            'Stock Changed',
            `Adjusted stock for "${p.name}" from ${p.stock} to ${newStock}`
          );
          if (newStock === 0) {
            addNotification(
              'Stock Alert',
              `"${p.name}" is now out of stock!`,
              'warning'
            );
          } else if (newStock <= 5) {
            addNotification(
              'Low Stock Warning',
              `"${p.name}" has only ${newStock} items left.`,
              'stock'
            );
          }
          return { ...p, stock: newStock };
        }
        return p;
      })
    );
  };

  const bulkDeleteProducts = (ids) => {
    setProducts((prev) => prev.filter((p) => !ids.includes(p.id)));
    addActivity('Bulk Delete', `Deleted ${ids.length} products from inventory`);
    addNotification('Bulk Deletion', `${ids.length} products were deleted.`, 'warning');
  };

  const bulkUpdateCategory = (ids, newCategory) => {
    setProducts((prev) =>
      prev.map((p) => (ids.includes(p.id) ? { ...p, category: newCategory } : p))
    );
    addActivity('Bulk Update', `Updated category to "${newCategory}" for ${ids.length} products`);
  };

  // Category CRUD
  const addCategory = (categoryData) => {
    const trimmedName = (categoryData.name || '').trim();
    if (!trimmedName) {
      throw new Error('Category name is required.');
    }

    const isDuplicate = categories.some(
      (c) => c.name.toLowerCase().trim() === trimmedName.toLowerCase()
    );

    if (isDuplicate) {
      throw new Error(`Category "${trimmedName}" already exists!`);
    }

    const newCat = {
      id: trimmedName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `cat-${Date.now()}`,
      name: trimmedName,
      description: (categoryData.description || '').trim(),
      color: categoryData.color || 'indigo',
    };

    setCategories((prev) => [...prev, newCat]);
    addActivity('Category Created', `Created category "${newCat.name}"`);
    addNotification('New Category', `Category "${newCat.name}" added.`, 'category');
  };

  const updateCategory = (id, categoryData) => {
    const trimmedName = (categoryData.name || '').trim();
    const isDuplicate = categories.some(
      (c) => c.id !== id && c.name.toLowerCase().trim() === trimmedName.toLowerCase()
    );

    if (isDuplicate) {
      throw new Error(`Category "${trimmedName}" already exists!`);
    }

    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...categoryData, name: trimmedName } : c))
    );
    addActivity('Category Updated', `Updated category "${trimmedName || id}"`);
  };

  const deleteCategory = (id) => {
    const target = categories.find((c) => c.id === id);
    setCategories((prev) => prev.filter((c) => c.id !== id));
    if (target) {
      addActivity('Category Deleted', `Deleted category "${target.name}"`);
    }
  };

  // Notification Helpers
  const markNotificationAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  // Profile Update
  const updateProfile = (updatedProfile) => {
    setUserProfile(updatedProfile);
    addActivity('Profile Updated', `Updated store admin profile details`);
    addNotification('Profile Updated', 'Your profile details have been saved.', 'info');
  };

  useEffect(() => {
    localStorage.setItem('ecom_orders', JSON.stringify(orders));
  }, [orders]);

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    addActivity('Order Updated', `Updated status of ${orderId} to ${newStatus}`);
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        categories,
        orders,
        setOrders,
        updateOrderStatus,
        notifications,
        activities,
        userProfile,
        loading,
        error,
        loadProducts,
        addProduct,
        updateProduct,
        deleteProduct,
        updateStock,
        bulkDeleteProducts,
        bulkUpdateCategory,
        addCategory,
        updateCategory,
        deleteCategory,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        clearAllNotifications,
        addNotification,
        updateProfile,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
}
