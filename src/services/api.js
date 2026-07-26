import axios from 'axios';

const BASE_URL = 'https://fakestoreapi.com';

// Axios Instance with custom config & interceptors
export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.warn('Axios API Request Notice:', error.message);
    return Promise.reject(error);
  }
);

export { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from './data.js';
export { useFetch } from '../hooks/useFetch';


// Fetch products with Axios HTTP request
export async function fetchProducts() {
  try {
    const saved = localStorage.getItem('ecom_products');
    if (saved) {
      return JSON.parse(saved);
    }

    const response = await apiClient.get('/products');
    const data = response.data;

    const mapped = data.slice(0, 10).map((item, idx) => ({
      id: item.id,
      sku: `PROD-${item.category.slice(0, 3).toUpperCase()}-${100 + idx}`,
      name: item.title,
      category: item.category.includes('jewelery')
        ? 'accessories'
        : item.category.includes('electronics')
        ? 'electronics'
        : 'fashion',
      price: Math.round(item.price * 80),
      stock: Math.floor(Math.random() * 35) + 2,
      image: item.image,
      description: item.description,
      status: 'active',
      rating: item.rating?.rate || 4.5,
      salesCount: Math.floor(Math.random() * 150) + 10,
    }));

    localStorage.setItem('ecom_products', JSON.stringify(mapped));
    return mapped;
  } catch (err) {
    console.warn('Axios call fallback to initial catalog:', err);
    localStorage.setItem('ecom_products', JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  }
}

export async function createProduct(product) {
  try {
    const res = await apiClient.post('/products', product);
    return { ...product, id: res.data?.id || Date.now() };
  } catch {
    return { ...product, id: Date.now() };
  }
}

export async function updateProductApi(id, updatedData) {
  try {
    await apiClient.put(`/products/${id}`, updatedData);
    return { id, ...updatedData };
  } catch {
    return { id, ...updatedData };
  }
}

export async function deleteProductApi(id) {
  try {
    await apiClient.delete(`/products/${id}`);
    return { success: true, id };
  } catch {
    return { success: true, id };
  }
}
