/**
 * productService.js
 *
 * Phase 3 (now):  Returns static mock data from productData.js
 * Phase 5 (later): Uncomment the fetch lines to call your FastAPI backend
 *
 * To switch to real API: set VITE_API_URL in your .env file
 *   VITE_API_URL=http://localhost:8000
 */

import { products, getById, getByCategory } from '../utils/productData';

const BASE = import.meta.env.VITE_API_URL || '';

// ── GET all products (with optional category filter) ──────────────────────────
export async function fetchProducts(category = '') {
  // Phase 5 — uncomment this block:
  const url = category ? `${BASE}/products?category=${category}` : `${BASE}/products`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();

  // Phase 3 — mock data:
  // return category ? getByCategory(category) : products;
}

// ── GET single product by ID ──────────────────────────────────────────────────
export async function fetchProductById(id) {
  //Phase 5: 
  const res = await fetch(`${BASE}/products/${id}`);
  return getById(id) || null;
}

// ── SEARCH products ───────────────────────────────────────────────────────────
export async function searchProductsApi(query) {
  // Phase 5: 
  const res = await fetch(`${BASE}/products/search?q=${encodeURIComponent(query)}`);
  return products.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.brand.toLowerCase().includes(query.toLowerCase())
  );
}
