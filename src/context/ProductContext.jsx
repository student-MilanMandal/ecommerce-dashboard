import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  fetchProducts,
  createProduct,
  updateProductApi,
  deleteProductApi,
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
} from '../services/api';
import {
  DEFAULT_USER_PROFILE,
  INITIAL_CUSTOMERS,
  INITIAL_ORDERS,
} from '../services/data';
import { sortNotifications, getItemTimestamp } from '../utils/formatters';
import {
  getAccountData,
  saveAccountData,
  normalizeEmail,
  INITIAL_NOTIFICATIONS,
  INITIAL_ACTIVITIES,
} from '../services/accountSync';

const ProductContext = createContext();

function sortByNewest(items) {
  return [...items].sort((a, b) => getItemTimestamp(b) - getItemTimestamp(a));
}


function ensureUniqueProductIds(items) {
  if (!Array.isArray(items)) return [];
  const seen = new Set();
  return items.map((p, idx) => {
    let id = p.id;
    if (id === undefined || id === null || seen.has(String(id))) {
      id = `prod-${Date.now()}-${idx}-${Math.random().toString(36).substring(2, 7)}`;
    }
    seen.add(String(id));
    return { ...p, id };
  });
}

export function ProductProvider({ children }) {
  const getActiveEmail = () => normalizeEmail(localStorage.getItem('emart_active_email'));
  const getActiveAcc = () => getAccountData(getActiveEmail());

  const [products, setProducts] = useState(() => {
    const acc = getActiveAcc();
    if (acc && Array.isArray(acc.products)) return ensureUniqueProductIds(acc.products);
    const email = getActiveEmail();
    return email === 'admin@emart.com' ? ensureUniqueProductIds(INITIAL_PRODUCTS) : [];
  });

  const [categories, setCategories] = useState(() => {
    const acc = getActiveAcc();
    return acc?.categories || INITIAL_CATEGORIES;
  });

  const [notifications, setNotifications] = useState(() => {
    const acc = getActiveAcc();
    if (acc && Array.isArray(acc.notifications)) return sortNotifications(acc.notifications);
    const email = getActiveEmail();
    return email === 'admin@emart.com' ? sortNotifications(INITIAL_NOTIFICATIONS) : [];
  });

  const [activities, setActivities] = useState(() => {
    const acc = getActiveAcc();
    if (acc && Array.isArray(acc.activities)) return sortByNewest(acc.activities);
    const email = getActiveEmail();
    return email === 'admin@emart.com' ? sortByNewest(INITIAL_ACTIVITIES) : [];
  });

  const [userProfile, setUserProfile] = useState(() => {
    const acc = getActiveAcc();
    return acc?.userProfile || DEFAULT_USER_PROFILE;
  });

  const [customers, setCustomers] = useState(() => {
    const saved = localStorage.getItem('ecom_customers');
    return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('ecom_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const isInitialMount = useRef(true);
  const activeEmailRef = useRef(getActiveEmail());

  // Auto-sync state changes (products, categories, notifications, activities, userProfile) to current account's local storage
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    const email = getActiveEmail();
    if (!email) return;
    const existingAcc = getAccountData(email) || {};
    saveAccountData(email, {
      ...existingAcc,
      password: existingAcc.password || 'admin123',
      userProfile,
      products,
      categories,
      notifications,
      activities,
    });
  }, [products, categories, notifications, activities, userProfile]);

  // Switch active account state when user logs in with a different email
  useEffect(() => {
    const handleAccountSwitched = (e) => {
      const email = getActiveEmail();
      activeEmailRef.current = email;
      isInitialMount.current = true;
      const acc = e.detail || getAccountData(email);
      if (acc) {
        setProducts(ensureUniqueProductIds(acc.products || (email === 'admin@emart.com' ? INITIAL_PRODUCTS : [])));
        setCategories(acc.categories || INITIAL_CATEGORIES);
        setNotifications(sortNotifications(acc.notifications || (email === 'admin@emart.com' ? INITIAL_NOTIFICATIONS : [])));
        setActivities(sortByNewest(acc.activities || (email === 'admin@emart.com' ? INITIAL_ACTIVITIES : [])));
        setUserProfile(acc.userProfile || DEFAULT_USER_PROFILE);
      }
    };

    window.addEventListener('emart_account_switched', handleAccountSwitched);
    return () => window.removeEventListener('emart_account_switched', handleAccountSwitched);
  }, []);




  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await fetchProducts();
      const newProducts = ensureUniqueProductIds(data);
      setProducts(newProducts);
      syncCurrentAccount(newProducts, categories, notifications, activities, userProfile);
      setError(null);
    } catch (err) {
      setError('Could not load products. Using local fallback.');
    } finally {
      setLoading(false);
    }
  };

  const addActivity = useCallback(
    (action, details) => {
      const timestamp = Date.now();
      const newAct = {
        id: `act-${timestamp}-${Math.random().toString(36).substring(2, 7)}`,
        action,
        details,
        createdAt: timestamp,
        time: 'Just now',
        user: userProfile.name || 'Store Admin',
      };
      setActivities((prev) => sortByNewest([newAct, ...prev.slice(0, 19)]));
    },
    [userProfile.name]
  );

  const addNotification = useCallback((title, message, type = 'info') => {
    const timestamp = Date.now();
    const newNotif = {
      id: `notif-${timestamp}-${Math.random().toString(36).substring(2, 7)}`,
      title,
      message,
      type,
      createdAt: timestamp,
      time: 'Just now',
      read: false,
    };
    setNotifications((prev) => sortNotifications([newNotif, ...prev]));
  }, []);

  // Product CRUD
  const addProduct = async (productData) => {
    try {
      await createProduct(productData);
      const uniqueId = `prod-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
      const newProduct = {
        id: uniqueId,
        sku: productData.sku || `PROD-${(productData.category || 'GEN').slice(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
        name: productData.name,
        category: productData.category,
        price: Number(productData.price) || 0,
        stock: Number(productData.stock) || 0,
        image: productData.image || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&auto=format&fit=crop&q=80',
        description: productData.description || '',
        status: productData.status || 'active',
        rating: 5.0,
        salesCount: 0,
        createdAt: Date.now(),
      };

      const email = getActiveEmail();
      const existingAcc = getAccountData(email) || {};
      const nextProducts = ensureUniqueProductIds([newProduct, ...products]);

      setProducts(nextProducts);
      saveAccountData(email, { ...existingAcc, products: nextProducts });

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
      const email = getActiveEmail();
      const existingAcc = getAccountData(email) || {};
      const nextProducts = products.map((p) => (String(p.id) === String(id) ? { ...p, ...updatedData } : p));

      setProducts(nextProducts);
      saveAccountData(email, { ...existingAcc, products: nextProducts });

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
      const target = products.find((p) => String(p.id) === String(id));
      await deleteProductApi(id);
      const email = getActiveEmail();
      const existingAcc = getAccountData(email) || {};
      const nextProducts = products.filter((p) => String(p.id) !== String(id));

      setProducts(nextProducts);
      saveAccountData(email, { ...existingAcc, products: nextProducts });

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
    let targetName = 'Product';
    let newStockVal = 0;
    let oldStockVal = 0;

    const nextProducts = products.map((p) => {
      if (String(p.id) === String(id)) {
        oldStockVal = p.stock || 0;
        newStockVal = Math.max(0, oldStockVal + delta);
        targetName = p.name;
        return { ...p, stock: newStockVal };
      }
      return p;
    });

    setProducts(nextProducts);

    addActivity('Stock Changed', `Adjusted stock for "${targetName}" (from ${oldStockVal} to ${newStockVal})`);

    if (newStockVal === 0) {
      addNotification('Out of Stock Warning 🔴', `"${targetName}" is now completely out of stock!`, 'warning');
    } else if (newStockVal <= 5 && delta < 0) {
      addNotification('Low Stock Warning ⚠️', `"${targetName}" has low stock remaining (${newStockVal} items left).`, 'warning');
    } else if (delta > 0) {
      addNotification('Stock Replenished 📦', `Restocked "${targetName}" (+${delta} units). Total stock is now ${newStockVal} items.`, 'stock');
    } else {
      addNotification('Stock Updated 📦', `Stock for "${targetName}" updated to ${newStockVal} items.`, 'info');
    }
  };

  const bulkDeleteProducts = (ids) => {
    const stringIds = ids.map(String);
    const email = getActiveEmail();
    const existingAcc = getAccountData(email) || {};
    const nextProducts = products.filter((p) => !stringIds.includes(String(p.id)));

    setProducts(nextProducts);
    saveAccountData(email, { ...existingAcc, products: nextProducts });

    addActivity('Bulk Delete', `Deleted ${ids.length} products from inventory`);
    addNotification('Bulk Deletion', `${ids.length} products were deleted.`, 'warning');
  };

  const bulkUpdateCategory = (ids, newCategory) => {
    const stringIds = ids.map(String);
    const email = getActiveEmail();
    const existingAcc = getAccountData(email) || {};
    const nextProducts = products.map((p) => (stringIds.includes(String(p.id)) ? { ...p, category: newCategory } : p));

    setProducts(nextProducts);
    saveAccountData(email, { ...existingAcc, products: nextProducts });

    addActivity('Bulk Update', `Updated category to "${newCategory}" for ${ids.length} products`);
    addNotification('Bulk Category Update', `Updated category to "${newCategory}" for ${ids.length} products.`, 'category');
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

    const email = getActiveEmail();
    const existingAcc = getAccountData(email) || {};
    const nextCats = [...categories, newCat];

    setCategories(nextCats);
    saveAccountData(email, { ...existingAcc, categories: nextCats });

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
    addNotification('Category Updated', `Category "${trimmedName || id}" details were modified.`, 'category');
  };

  const deleteCategory = (id) => {
    const target = categories.find((c) => c.id === id);
    setCategories((prev) => prev.filter((c) => c.id !== id));
    if (target) {
      addActivity('Category Deleted', `Deleted category "${target.name}"`);
      addNotification('Category Deleted', `Category "${target.name}" was removed.`, 'warning');
    }
  };

  // Notification Helpers
  const markNotificationAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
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
    localStorage.setItem('ecom_customers', JSON.stringify(customers));
  }, [customers]);

  const addCustomer = (customerData) => {
    const newC = {
      ...customerData,
      id: `c-${Date.now()}`,
      totalOrders: 0,
      totalSpent: 0,
      joined: 'Just now',
      status: customerData.status || 'Active',
    };
    setCustomers((prev) => [newC, ...prev]);
    addActivity('Customer Added', `Added customer "${newC.name}"`);
    addNotification('New Customer Added', `Customer "${newC.name}" was added to directory.`, 'info');
    return newC;
  };

  const updateCustomer = (id, updatedData) => {
    setCustomers((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const updated = { ...c, ...updatedData };
          addActivity('Customer Updated', `Updated customer "${updated.name}" (${updated.status})`);
          addNotification('Customer Updated', `Customer "${updated.name}" status set to "${updated.status}".`, 'info');
          return updated;
        }
        return c;
      })
    );
  };

  const toggleCustomerStatus = (id) => {
    setCustomers((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const nextStatus = c.status === 'Active' ? 'Inactive' : 'Active';
          addActivity('Customer Status Changed', `Changed customer "${c.name}" status to ${nextStatus}`);
          addNotification('Customer Status Updated', `Customer "${c.name}" status set to "${nextStatus}".`, 'info');
          return { ...c, status: nextStatus };
        }
        return c;
      })
    );
  };

  const deleteCustomer = (id) => {
    const target = customers.find((c) => c.id === id);
    setCustomers((prev) => prev.filter((c) => c.id !== id));
    if (target) {
      addActivity('Customer Deleted', `Removed customer "${target.name}"`);
      addNotification('Customer Deleted', `Customer "${target.name}" was removed.`, 'warning');
    }
  };

  useEffect(() => {
    localStorage.setItem('ecom_orders', JSON.stringify(orders));
  }, [orders]);

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    addActivity('Order Updated', `Updated status of ${orderId} to ${newStatus}`);
    addNotification('Order Status Changed', `Order ${orderId} status updated to "${newStatus}".`, 'info');
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        categories,
        customers,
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
        addCustomer,
        updateCustomer,
        toggleCustomerStatus,
        deleteCustomer,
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
