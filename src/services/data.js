/**
 * Centralized Initial Mock Dataset
 * Contains default data for products, categories, notifications, activities,
 * customers, orders, users, banners, brands, coupons, reviews, and user profile.
 */

export const DEFAULT_USER_PROFILE = {
  name: 'Milan Mandal',
  email: 'admin@emart.com',
  role: 'Store Admin',
  initials: 'MM',
  avatar: '',
  bio: 'E-commerce operations and inventory manager.',
  status: 'Online',
};

export const INITIAL_CATEGORIES = [
  { id: 'electronics', name: 'Electronics', description: 'Gadgets, smartphones, and audio gear', color: 'indigo' },
  { id: 'fashion', name: 'Fashion & Clothing', description: 'Apparel, jackets, and trendy wear', color: 'emerald' },
  { id: 'accessories', name: 'Accessories', description: 'Bags, watches, and jewelry', color: 'purple' },
  { id: 'home', name: 'Home & Living', description: 'Decor, kitchenware, and furniture', color: 'amber' },
  { id: 'beauty-personal-care', name: 'Beauty & Personal Care', description: 'Skincare, cosmetics, and wellness', color: 'pink' },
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
    category: 'beauty-personal-care',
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

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'New Order Received! 🛒',
    message: 'Order #ORD-9024 from Rahul Sharma for ₹17,498 is placed.',
    time: '5 mins ago',
    read: false,
    type: 'order',
    createdAt: Date.now() - 5 * 60 * 1000,
  },
  {
    id: 'n2',
    title: 'Low Stock Alert ⚠️',
    message: 'Minimalist Chronograph Watch (SKU: PROD-ACC-003) has only 3 units left.',
    time: '25 mins ago',
    read: false,
    type: 'warning',
    createdAt: Date.now() - 25 * 60 * 1000,
  },
  {
    id: 'n3',
    title: 'Out of Stock Warning 🔴',
    message: 'Organic Hydrating Face Serum is out of stock! Restock immediately.',
    time: '1 hour ago',
    read: false,
    type: 'warning',
    createdAt: Date.now() - 60 * 60 * 1000,
  },
  {
    id: 'n4',
    title: 'Product Created',
    message: 'Ultra-Slim Mechanical Keyboard (SKU: PROD-ELE-006) added to catalog.',
    time: '3 hours ago',
    read: true,
    type: 'product',
    createdAt: Date.now() - 3 * 60 * 60 * 1000,
  },
];

export const INITIAL_ACTIVITIES = [
  {
    id: 'act-1',
    user: 'Milan Mandal',
    action: 'Stock Replenished',
    details: 'Added +10 stock to Classic Leather Moto Jacket',
    time: '10 mins ago',
    createdAt: Date.now() - 10 * 60 * 1000,
  },
  {
    id: 'act-2',
    user: 'Milan Mandal',
    action: 'Price Updated',
    details: 'Updated price for Wireless Headphones to ₹14,999',
    time: '45 mins ago',
    createdAt: Date.now() - 45 * 60 * 1000,
  },
  {
    id: 'act-3',
    user: 'System Bot',
    action: 'Order Processed',
    details: 'Order #ORD-9022 status changed to Delivered',
    time: '2 hours ago',
    createdAt: Date.now() - 2 * 60 * 60 * 1000,
  },
];

export const INITIAL_CUSTOMERS = [
  { id: 'c1', name: 'Rahul Sharma', email: 'rahul.sharma@example.com', phone: '+91 98765 43210', totalOrders: 14, totalSpent: 48500, joined: 'Jan 2025', status: 'Active' },
  { id: 'c2', name: 'Priya Patel', email: 'priya.patel@example.com', phone: '+91 98123 45678', totalOrders: 8, totalSpent: 26900, joined: 'Feb 2025', status: 'Active' },
  { id: 'c3', name: 'Amit Kumar', email: 'amit.k@example.com', phone: '+91 97654 32109', totalOrders: 5, totalSpent: 19400, joined: 'Mar 2025', status: 'Active' },
  { id: 'c4', name: 'Sneha Roy', email: 'sneha.roy@example.com', phone: '+91 96543 21098', totalOrders: 2, totalSpent: 4998, joined: 'May 2025', status: 'Inactive' },
  { id: 'c5', name: 'Anish Roy', email: 'anish@gmail.com', phone: '+91 98300 12345', totalOrders: 2, totalSpent: 12500, joined: 'Jun 2025', status: 'Active' },
];

export const INITIAL_ORDERS = [
  { id: 'ORD-9021', customer: 'Rahul Sharma', email: 'rahul@gmail.com', itemsCount: 2, total: 17498, status: 'Delivered', paymentStatus: 'Paid', date: '2026-07-24' },
  { id: 'ORD-9022', customer: 'Priya Patel', email: 'priya@gmail.com', itemsCount: 1, total: 8999, status: 'Processing', paymentStatus: 'Paid', date: '2026-07-24' },
  { id: 'ORD-9023', customer: 'Amit Kumar', email: 'amit@gmail.com', itemsCount: 3, total: 18497, status: 'Shipped', paymentStatus: 'Paid', date: '2026-07-23' },
  { id: 'ORD-9024', customer: 'Sneha Roy', email: 'sneha.roy@example.com', itemsCount: 1, total: 2499, status: 'Pending', paymentStatus: 'Unpaid', date: '2026-07-23' },
  { id: 'ORD-9026', customer: 'Anish Roy', email: 'anish@gmail.com', itemsCount: 2, total: 12500, status: 'Delivered', paymentStatus: 'Paid', date: '2026-06-18' },
  { id: 'ORD-9027', customer: 'Deepak Das', email: 'deepak@gmail.com', itemsCount: 1, total: 4500, status: 'Delivered', paymentStatus: 'Paid', date: '2026-05-12' },
];

export const INITIAL_USERS = [
  { id: 'u1', name: 'Milan Mandal', email: 'milan@ecommerce.admin', role: 'Super Admin', permissions: 'Full Access', status: 'Active' },
  { id: 'u2', name: 'Anish Roy', email: 'anish@ecommerce.admin', role: 'Catalog Manager', permissions: 'Products & Categories', status: 'Active' },
  { id: 'u3', name: 'Priya Verma', email: 'priya@ecommerce.admin', role: 'Support Agent', permissions: 'Orders & Customers', status: 'Active' },
];

export const INITIAL_BANNERS = [
  { id: 'bn1', title: 'Summer Electronics Sale', subtitle: 'Up to 40% OFF on premium headphones & laptops', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80', status: 'Active' },
  { id: 'bn2', title: 'New Arrival Fashion Collection', subtitle: 'Explore trendy apparel for the new season', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80', status: 'Active' },
];

export const INITIAL_BRANDS = [
  {
    id: 'b1',
    name: 'Apple',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
    category: 'electronics',
    productsCount: 14,
    website: 'https://apple.com',
    description: 'Premium smartphones, MacBooks, iPad tablets, and audio gear.',
  },
  {
    id: 'b2',
    name: 'Nike',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg',
    category: 'fashion',
    productsCount: 22,
    website: 'https://nike.com',
    description: 'Athletic footwear, streetwear apparel, and sports accessories.',
  },
  {
    id: 'b3',
    name: 'Sony',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Sony_logo.svg',
    category: 'electronics',
    productsCount: 9,
    website: 'https://sony.com',
    description: 'High-fidelity headphones, Bravia displays, and PlayStation gear.',
  },
  {
    id: 'b4',
    name: 'IKEA',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Ikea_logo.svg',
    category: 'home',
    productsCount: 18,
    website: 'https://ikea.com',
    description: 'Scandinavian modular furniture and modern living decor.',
  },
  {
    id: 'b5',
    name: "L'Oréal",
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/L%27Or%C3%A9al_logo.svg',
    category: 'beauty',
    productsCount: 11,
    website: 'https://loreal.com',
    description: 'Cosmetics, advanced skincare, hair care, and wellness items.',
  },
  {
    id: 'b6',
    name: 'Samsung',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg',
    category: 'electronics',
    productsCount: 16,
    website: 'https://samsung.com',
    description: 'Smartphones, OLED TVs, home appliances, and memory storage.',
  },
];

export const INITIAL_COUPONS = [
  { id: 'c1', code: 'SUMMER25', discount: '25% OFF', type: 'Percentage', minSpend: 1999, status: 'Active', validUntil: '2026-08-31' },
  { id: 'c2', code: 'FLAT500', discount: '₹500 OFF', type: 'Fixed Amount', minSpend: 4999, status: 'Active', validUntil: '2026-09-15' },
  { id: 'c3', code: 'WELCOME10', discount: '10% OFF', type: 'Percentage', minSpend: 999, status: 'Expired', validUntil: '2026-06-30' },
];

export const INITIAL_REVIEWS = [
  { id: 'r1', productId: 101, product: 'Wireless Noise-Canceling Headphones', user: 'Rahul S.', rating: 5, comment: 'Exceptional active noise cancellation! Battery life easily lasts 3 days of regular use.', date: '2026-07-24', status: 'Approved' },
  { id: 'r2', productId: 103, product: 'Minimalist Chronograph Watch', user: 'Priya P.', rating: 4, comment: 'Very stylish look and solid build quality. Leather strap feels premium.', date: '2026-07-23', status: 'Approved' },
  { id: 'r3', productId: 104, product: 'Smart Ceramic Coffee Maker', user: 'Vikram S.', rating: 2, comment: 'Had difficulty syncing with wifi app initially. Brew taste is good though.', date: '2026-07-22', status: 'Pending' },
];
