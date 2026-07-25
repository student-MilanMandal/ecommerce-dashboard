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

export const INITIAL_CATEGORIES = [
  { id: 'electronics', name: 'Electronics', description: 'Gadgets, smartphones, and audio gear', color: 'indigo' },
  { id: 'fashion', name: 'Fashion & Clothing', description: 'Apparel, jackets, and trendy wear', color: 'emerald' },
  { id: 'accessories', name: 'Accessories', description: 'Bags, watches, and jewelry', color: 'purple' },
  { id: 'home', name: 'Home & Living', description: 'Decor, kitchenware, and furniture', color: 'amber' },
  { id: 'beauty', name: 'Beauty & Personal Care', description: 'Skincare, cosmetics, and wellness', color: 'pink' },
];

export const INITIAL_PRODUCTS = [
  {
    id: 101,
    sku: 'PROD-ELE-001',
    name: 'Wireless Noise-Canceling Headphones',
    category: 'electronics',
    price: 14999,
    stock: 24,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80',
    description: 'Premium over-ear headphones with active noise cancellation and 30-hour battery life.',
    status: 'active',
    rating: 4.8,
    salesCount: 142,
  },
  {
    id: 102,
    sku: 'PROD-FAS-002',
    name: 'Classic Leather Moto Jacket',
    category: 'fashion',
    price: 8999,
    stock: 8,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&auto=format&fit=crop&q=80',
    description: 'Genuine leather jacket with asymmetrical zip closure and quilted shoulder padding.',
    status: 'active',
    rating: 4.6,
    salesCount: 64,
  },
  {
    id: 103,
    sku: 'PROD-ACC-003',
    name: 'Minimalist Chronograph Watch',
    category: 'accessories',
    price: 11499,
    stock: 3,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=80',
    description: 'Sleek stainless steel watch with sapphire crystal glass and genuine leather strap.',
    status: 'active',
    rating: 4.9,
    salesCount: 98,
  },
  {
    id: 104,
    sku: 'PROD-HOM-004',
    name: 'Smart Ceramic Coffee Maker',
    category: 'home',
    price: 4999,
    stock: 15,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=80',
    description: 'Programmable pour-over coffee brewer with temperature control and mobile app connectivity.',
    status: 'active',
    rating: 4.5,
    salesCount: 82,
  },
  {
    id: 105,
    sku: 'PROD-BEA-005',
    name: 'Organic Hydrating Face Serum',
    category: 'beauty',
    price: 2499,
    stock: 0,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&auto=format&fit=crop&q=80',
    description: 'Formulated with hyaluronic acid and botanical extracts for deep skin hydration.',
    status: 'active',
    rating: 4.7,
    salesCount: 210,
  },
  {
    id: 106,
    sku: 'PROD-ELE-006',
    name: 'Ultra-Slim Mechanical Keyboard',
    category: 'electronics',
    price: 7499,
    stock: 5,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=80',
    description: 'Low-profile mechanical switches with RGB backlighting and Bluetooth multi-device sync.',
    status: 'active',
    rating: 4.6,
    salesCount: 115,
  },
  {
    id: 107,
    sku: 'PROD-ACC-007',
    name: 'Ergonomic Waterproof Backpack',
    category: 'accessories',
    price: 3899,
    stock: 42,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=80',
    description: 'Water-resistant laptop backpack with hidden anti-theft pockets and USB charging port.',
    status: 'active',
    rating: 4.4,
    salesCount: 175,
  },
  {
    id: 108,
    sku: 'PROD-FAS-008',
    name: 'Premium Cotton Hoodie',
    category: 'fashion',
    price: 2999,
    stock: 19,
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500&auto=format&fit=crop&q=80',
    description: 'Heavyweight organic cotton hoodie with plush fleece lining and relaxed fit.',
    status: 'active',
    rating: 4.5,
    salesCount: 304,
  },
];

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
