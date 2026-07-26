import { createSlice } from '@reduxjs/toolkit';
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from '../../services/data';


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

const getInitialProducts = () => {
  const saved = localStorage.getItem('ecom_products');
  const raw = saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  return ensureUniqueProductIds(raw);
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
      state.products = ensureUniqueProductIds(action.payload);
      localStorage.setItem('ecom_products', JSON.stringify(state.products));
    },
    addProductRedux: (state, action) => {
      const payloadWithId = {
        ...action.payload,
        id: action.payload.id || `prod-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      };
      state.products = ensureUniqueProductIds([payloadWithId, ...state.products]);
      localStorage.setItem('ecom_products', JSON.stringify(state.products));
    },
    updateProductRedux: (state, action) => {
      const index = state.products.findIndex((p) => String(p.id) === String(action.payload.id));
      if (index !== -1) {
        state.products[index] = { ...state.products[index], ...action.payload };
        localStorage.setItem('ecom_products', JSON.stringify(state.products));
      }
    },
    deleteProductRedux: (state, action) => {
      state.products = state.products.filter((p) => String(p.id) !== String(action.payload));
      localStorage.setItem('ecom_products', JSON.stringify(state.products));
    },
    updateStockRedux: (state, action) => {
      const { id, delta } = action.payload;
      const product = state.products.find((p) => String(p.id) === String(id));
      if (product) {
        product.stock = Math.max(0, (product.stock || 0) + delta);
        localStorage.setItem('ecom_products', JSON.stringify(state.products));
      }
    },
    bulkDeleteProductsRedux: (state, action) => {
      const stringIds = action.payload.map(String);
      state.products = state.products.filter((p) => !stringIds.includes(String(p.id)));
      localStorage.setItem('ecom_products', JSON.stringify(state.products));
    },
    bulkUpdateCategoryRedux: (state, action) => {
      const { ids, newCategory } = action.payload;
      const stringIds = ids.map(String);
      state.products = state.products.map((p) =>
        stringIds.includes(String(p.id)) ? { ...p, category: newCategory } : p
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
