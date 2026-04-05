import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import { products } from '../utils/productData';
import ProductCard from '../components/ProductCard';
import { SkeletonCard } from '../components/LoadingSpinner';

const ITEMS_PER_PAGE = 9;

const SIZES   = [5, 6, 7, 8, 9, 10, 11];
const BRANDS  = [...new Set(products.map(p => p.brand))];
const RATINGS = [4, 3];

export default function Products() {
  const [searchParams]  = useSearchParams();
  const location        = useLocation();

  // ── Filter state (matches blueprint sidebar exactly) ──
  const [category,    setCategory]    = useState(searchParams.get('category') || 'all');
  const [maxPrice,    setMaxPrice]    = useState(12000);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [minRating,   setMinRating]   = useState(0);
  const [sortBy,      setSortBy]      = useState('popular');
  const [page,        setPage]        = useState(1);
  const [loading,     setLoading]     = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Simulate loading
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, [category, maxPrice, selectedSizes, selectedBrands, minRating, sortBy]);

  // Sync category from URL
  useEffect(() => {
    const cat = searchParams.get('category') || 'all';
    setCategory(cat);
    setPage(1);
  }, [location.search]);

  const toggleSize  = (s) => setSelectedSizes(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  const toggleBrand = (b) => setSelectedBrands(prev => prev.includes(b) ? prev.filter(x => x !== b) : [...prev, b]);

  // ── Filter + sort ──────────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    const q = searchParams.get('search') || '';
    let list = products;

    if (q)              list = list.filter(p => p.name.toLowerCase().includes(q.toLowerCase()) || p.brand.toLowerCase().includes(q.toLowerCase()));
    if (category !== 'all') list = list.filter(p => p.category === category);
    list = list.filter(p => p.price <= maxPrice);
    if (selectedSizes.length)   list = list.filter(p => selectedSizes.some(s => p.sizes.includes(s)));
    if (selectedBrands.length)  list = list.filter(p => selectedBrands.includes(p.brand));
    if (minRating > 0)          list = list.filter(p => p.rating >= minRating);

    switch (sortBy) {
      case 'price-low':    return [...list].sort((a, b) => a.price - b.price);
      case 'price-high':   return [...list].sort((a, b) => b.price - a.price);
      case 'new-arrivals': return [...list].filter(p => p.badge === 'New Arrival').concat(list.filter(p => p.badge !== 'New Arrival'));
      default:             return [...list].sort((a, b) => b.reviewCount - a.reviewCount);
    }
  }, [category, maxPrice, selectedSizes, selectedBrands, minRating, sortBy, searchParams]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated  = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const pageTitle = category === 'all' ? 'All Shoes'
    : category === 'men'    ? 'Men Shoes'
    : category === 'women'  ? 'Women Shoes'
    : category === 'sports' ? 'Sports Shoes'
    : 'Casual Shoes';

  const resetFilters = () => {
    setMaxPrice(12000); setSelectedSizes([]); setSelectedBrands([]); setMinRating(0);
  };

  // ── Filter Sidebar ─────────────────────────────────────────────────────────
  const Sidebar = () => (
    <aside className="w-full lg:w-56 shrink-0">
      <div className="bg-white border border-border rounded-2xl p-4 sticky top-20 space-y-5">

        {/* Category dropdown */}
        <div>
          <label className="block text-xs font-semibold text-primary uppercase tracking-wider mb-2">Category</label>
          <select
            value={category}
            onChange={e => { setCategory(e.target.value); setPage(1); }}
            className="w-full border border-border rounded-lg px-3 py-2 text-sm text-textDark bg-white"
          >
            <option value="all">All</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
            <option value="sports">Sports</option>
            <option value="casual">Casual</option>
          </select>
        </div>

        {/* Price slider */}
        <div>
          <label className="block text-xs font-semibold text-primary uppercase tracking-wider mb-2">
            Price Range: <span className="text-accent">₹0 – ₹{maxPrice.toLocaleString('en-IN')}</span>
          </label>
          <input
            type="range" min={500} max={12000} step={500}
            value={maxPrice}
            onChange={e => { setMaxPrice(Number(e.target.value)); setPage(1); }}
            className="w-full accent-accent"
          />
          <div className="flex justify-between text-xs text-textGray mt-1">
            <span>₹0</span><span>₹12,000</span>
          </div>
        </div>

        {/* Size checkboxes */}
        <div>
          <label className="block text-xs font-semibold text-primary uppercase tracking-wider mb-2">Size (UK)</label>
          <div className="flex flex-wrap gap-2">
            {SIZES.map(s => (
              <button key={s} onClick={() => toggleSize(s)}
                className={`w-9 h-9 rounded-lg text-xs font-semibold border transition-colors
                  ${selectedSizes.includes(s) ? 'bg-primary text-white border-primary' : 'bg-white text-textDark border-border hover:border-accent'}`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Brand checkboxes */}
        <div>
          <label className="block text-xs font-semibold text-primary uppercase tracking-wider mb-2">Brand</label>
          <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
            {BRANDS.map(b => (
              <label key={b} className="flex items-center gap-2 text-sm text-textDark cursor-pointer hover:text-accent">
                <input type="checkbox" checked={selectedBrands.includes(b)}
                  onChange={() => toggleBrand(b)}
                  className="rounded accent-accent w-3.5 h-3.5" />
                {b}
              </label>
            ))}
          </div>
        </div>

        {/* Rating filter */}
        <div>
          <label className="block text-xs font-semibold text-primary uppercase tracking-wider mb-2">Min Rating</label>
          <div className="space-y-1.5">
            {[0, ...RATINGS].map(r => (
              <label key={r} className="flex items-center gap-2 text-sm cursor-pointer hover:text-accent">
                <input type="radio" name="rating" checked={minRating === r}
                  onChange={() => setMinRating(r)} className="accent-accent" />
                {r === 0 ? 'All Ratings' : `${r}★ & above`}
              </label>
            ))}
          </div>
        </div>

        <button onClick={resetFilters}
          className="w-full py-2 text-xs font-semibold text-red-500 border border-red-200 rounded-lg hover:bg-red-50 transition-colors">
          Reset Filters
        </button>
      </div>
    </aside>
  );

  return (
    <div className="page-container py-6">
      {/* Page Title */}
      <div className="mb-4">
        <p className="text-xs text-textGray uppercase tracking-widest mb-1">PAGE TITLE</p>
        <h1 className="section-title">{pageTitle}</h1>
        <p className="text-sm text-textGray mt-1">{filtered.length} products found</p>
      </div>

      {/* Mobile filter toggle */}
      <button onClick={() => setSidebarOpen(o => !o)}
        className="lg:hidden mb-4 flex items-center gap-2 border border-border rounded-lg px-4 py-2 text-sm font-medium">
        🔽 Filters {selectedSizes.length + selectedBrands.length + (minRating > 0 ? 1 : 0) > 0
          && <span className="bg-accent text-white text-xs rounded-full px-1.5 py-0.5 ml-1">
            {selectedSizes.length + selectedBrands.length + (minRating > 0 ? 1 : 0)}
          </span>}
      </button>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar — always visible on lg, toggled on mobile */}
        <div className={`${sidebarOpen ? 'block' : 'hidden'} lg:block`}>
          <Sidebar />
        </div>

        {/* Product Grid + Sort */}
        <div className="flex-1 min-w-0">
          {/* Sort dropdown — matches blueprint top-right */}
          <div className="flex justify-end mb-4">
            <select value={sortBy} onChange={e => { setSortBy(e.target.value); setPage(1); }}
              className="border border-border rounded-lg px-3 py-2 text-sm text-textDark bg-white">
              <option value="popular">Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="new-arrivals">New Arrivals</option>
            </select>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : paginated.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">👟</p>
              <h3 className="font-heading font-semibold text-lg text-primary mb-2">No products found</h3>
              <p className="text-textGray text-sm mb-4">Try adjusting your filters.</p>
              <button onClick={resetFilters} className="btn-primary">Reset Filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {paginated.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}

          {/* Pagination — matches blueprint: 1 2 3 … Next | Load More */}
          {!loading && totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                <button key={n} onClick={() => { setPage(n); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className={`w-9 h-9 rounded-lg text-sm font-semibold transition-colors
                    ${n === page ? 'bg-primary text-white' : 'border border-border hover:border-accent text-textDark'}`}>
                  {n}
                </button>
              ))}
              {page < totalPages && (
                <button onClick={() => { setPage(p => p + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="px-4 h-9 rounded-lg border border-border text-sm font-semibold hover:border-accent transition-colors">
                  Next →
                </button>
              )}
            </div>
          )}

          {/* Load More */}
          {!loading && paginated.length > 0 && page === totalPages && (
            <div className="text-center mt-6">
              <p className="text-sm text-textGray">You've seen all {filtered.length} products.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
