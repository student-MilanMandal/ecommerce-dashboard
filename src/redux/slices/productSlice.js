import { createSlice } from '@reduxjs/toolkit';
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from '../../services/api';

const getInitialProducts = () => {
  const saved = localStorage.getItem('ecom_products');
  return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
};

const getInitialCategories = () => {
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
};

const productSlice = createSlice({
  name: 'product',
  initialState: {
    products: getInitialProducts(),
    categories: getInitialCategories(),
    loading: false,
    error: null,
  },
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload;
      localStorage.setItem('ecom_products', JSON.stringify(action.payload));
    },
    addProductRedux: (state, action) => {
      state.products.unshift(action.payload);
      localStorage.setItem('ecom_products', JSON.stringify(state.products));
    },
    updateProductRedux: (state, action) => {
      const index = state.products.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) {
        state.products[index] = { ...state.products[index], ...action.payload };
        localStorage.setItem('ecom_products', JSON.stringify(state.products));
      }
    },
    deleteProductRedux: (state, action) => {
      state.products = state.products.filter((p) => p.id !== action.payload);
      localStorage.setItem('ecom_products', JSON.stringify(state.products));
    },
    updateStockRedux: (state, action) => {
      const { id, delta } = action.payload;
      const product = state.products.find((p) => p.id === id);
      if (product) {
        product.stock = Math.max(0, (product.stock || 0) + delta);
        localStorage.setItem('ecom_products', JSON.stringify(state.products));
      }
    },
    bulkDeleteProductsRedux: (state, action) => {
      const ids = action.payload;
      state.products = state.products.filter((p) => !ids.includes(p.id));
      localStorage.setItem('ecom_products', JSON.stringify(state.products));
    },
    bulkUpdateCategoryRedux: (state, action) => {
      const { ids, newCategory } = action.payload;
      state.products = state.products.map((p) =>
        ids.includes(p.id) ? { ...p, category: newCategory } : p
      );
      localStorage.setItem('ecom_products', JSON.stringify(state.products));
    },
    addCategoryRedux: (state, action) => {
      state.categories.push(action.payload);
      localStorage.setItem('ecom_categories', JSON.stringify(state.categories));
    },
    updateCategoryRedux: (state, action) => {
      const { id, name, description, color } = action.payload;
      const cat = state.categories.find((c) => c.id === id);
      if (cat) {
        cat.name = name;
        if (description !== undefined) cat.description = description;
        if (color !== undefined) cat.color = color;
        localStorage.setItem('ecom_categories', JSON.stringify(state.categories));
      }
    },
    deleteCategoryRedux: (state, action) => {
      state.categories = state.categories.filter((c) => c.id !== action.payload);
      localStorage.setItem('ecom_categories', JSON.stringify(state.categories));
    },
  },
});

export const {
  setProducts,
  addProductRedux,
  updateProductRedux,
  deleteProductRedux,
  updateStockRedux,
  bulkDeleteProductsRedux,
  bulkUpdateCategoryRedux,
  addCategoryRedux,
  updateCategoryRedux,
  deleteCategoryRedux,
} = productSlice.actions;

export default productSlice.reducer;
