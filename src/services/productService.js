/**
 * productService.js  ← REPLACE src/services/productService.js in your frontend
 */

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function fetchProducts({
  category = '', search = '',
  maxPrice = 999999, sizes = [],
  brands = [], minRating = 0,
  sort = 'popular', page = 1, limit = 9,
} = {}) {
  const params = new URLSearchParams();
  if (category && category !== 'all') params.set('category', category);
  if (search)        params.set('search',    search);
  if (maxPrice)      params.set('maxPrice',  maxPrice);
  if (sizes.length)  params.set('sizes',     sizes.join(','));
  if (brands.length) params.set('brands',    brands.join(','));
  if (minRating > 0) params.set('minRating', minRating);
  params.set('sort',  sort);
  params.set('page',  page);
  params.set('limit', limit);

  const res  = await fetch(`${BASE}/api/products?${params}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Failed to fetch products');
  return data; // { products, pagination }
}

export async function fetchFeaturedProducts() {
  const res  = await fetch(`${BASE}/api/products/featured`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data.products;
}

export async function fetchTrendingProducts() {
  const res  = await fetch(`${BASE}/api/products/trending`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data.products;
}

export async function fetchProductById(id) {
  const res  = await fetch(`${BASE}/api/products/${id}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Product not found');
  return { product: data.product, related: data.related };
}

export async function searchProductsApi(query) {
  const res  = await fetch(`${BASE}/api/products?search=${encodeURIComponent(query)}&limit=5`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data.products;
}
