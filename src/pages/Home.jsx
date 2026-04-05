import { Link, useNavigate } from 'react-router-dom';
import { getFeaturedProducts, getTrendingProducts, categories, testimonials } from '../utils/productData';
import ProductCard from '../components/ProductCard';

// ── Hero section ──────────────────────────────────────────────────────────────
function HeroSection() {
  const navigate = useNavigate();
  return (
    <section className="bg-primary text-white overflow-hidden">
      <div className="page-container h-[300px] flex items-center relative">
        {/* Text */}
        <div className="relative z-10 max-w-md">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">New Collection 2025</p>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl leading-tight mb-3">
            Step Into<br />Style
          </h1>
          <p className="text-gray-400 text-sm mb-6 leading-relaxed">
            Discover premium footwear crafted for every moment — from the boardroom to the track.
          </p>
          <button
            onClick={() => navigate('/products')}
            className="btn-primary inline-flex items-center gap-2"
          >
            Shop Now
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </button>
        </div>

        {/* Decorative circles */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-accent/10 -mr-20 hidden sm:block"/>
        <div className="absolute right-24 top-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-accent/5 hidden sm:block"/>

        {/* Stats strip */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-8 sm:gap-12">
          {[['10K+','Happy Customers'],['500+','Shoe Styles'],['4.8★','Average Rating']].map(([val, label]) => (
            <div key={label} className="text-center">
              <p className="font-heading font-bold text-accent text-lg leading-none">{val}</p>
              <p className="text-gray-400 text-[10px] mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Category Cards ────────────────────────────────────────────────────────────
function CategorySection() {
  return (
    <section className="page-container py-10">
      <h2 className="section-title mb-6">Shop by Category</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {categories.map(({ key, label, emoji, desc }) => (
          <Link
            key={key}
            to={`/products?category=${key}`}
            className="group flex flex-col items-center justify-center gap-2 p-6 rounded-2xl
                       border-2 border-border hover:border-accent bg-bgSection hover:bg-white
                       card-hover text-center transition-all"
          >
            <span className="text-4xl group-hover:scale-110 transition-transform">{emoji}</span>
            <span className="font-heading font-semibold text-primary text-sm">{label}</span>
            <span className="text-textGray text-xs">{desc}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

// ── Featured Products ─────────────────────────────────────────────────────────
function FeaturedProducts() {
  const featured = getFeaturedProducts();
  return (
    <section className="bg-bgSection py-10">
      <div className="page-container">
        <div className="flex items-center justify-between mb-6">
          <h2 className="section-title">Featured Products</h2>
          <Link to="/products" className="text-accent text-sm font-semibold hover:underline">View All →</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
}

// ── Promo Banner ──────────────────────────────────────────────────────────────
function PromoBanner() {
  return (
    <section className="page-container py-6">
      <div className="bg-primary rounded-2xl px-6 sm:px-10 py-6 flex flex-col sm:flex-row
                      items-center justify-between gap-4 overflow-hidden relative">
        {/* Glow */}
        <div className="absolute right-0 top-0 w-64 h-full bg-accent/10 rounded-l-full hidden sm:block"/>
        <div>
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-1">Limited Time Offer</p>
          <h3 className="font-heading font-bold text-white text-2xl">Flat 30% Off on Sports Shoes</h3>
          <p className="text-gray-400 text-sm mt-1">Valid until 30th April 2025. Use code <span className="text-accent font-semibold">SPORT30</span></p>
        </div>
        <Link to="/products?category=sports"
          className="bg-accent text-white font-semibold px-6 py-3 rounded-xl hover:bg-orange-600
                     transition-colors whitespace-nowrap shrink-0 z-10">
          Shop Sports
        </Link>
      </div>
    </section>
  );
}

// ── Trending Products Grid ────────────────────────────────────────────────────
function TrendingProducts() {
  const trending = getTrendingProducts();
  return (
    <section className="page-container py-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="section-title">Trending Now</h2>
        <Link to="/products" className="text-accent text-sm font-semibold hover:underline">View All →</Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
        {trending.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}

// ── Testimonials ──────────────────────────────────────────────────────────────
function Testimonials() {
  return (
    <section className="bg-bgSection py-10">
      <div className="page-container">
        <h2 className="section-title mb-6 text-center">What Our Customers Say</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {testimonials.map(t => (
            <div key={t.id} className="bg-white border border-border rounded-2xl p-5 shadow-card">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-10 rounded-full bg-accent text-white font-bold flex items-center justify-center text-sm shrink-0">
                  {t.avatar}
                </span>
                <div>
                  <p className="font-heading font-semibold text-sm text-primary">{t.name}</p>
                  <span className="text-yellow-400 text-xs">{'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}</span>
                </div>
                <span className="ml-auto text-gray-300 text-2xl leading-none">"</span>
              </div>
              <p className="text-textGray text-sm leading-relaxed">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Why Choose Us ─────────────────────────────────────────────────────────────
function WhyUs() {
  const perks = [
    { icon: '🚚', title: 'Free Shipping',     desc: 'On all orders above ₹999'   },
    { icon: '↩️', title: 'Easy Returns',      desc: '30-day hassle-free returns'  },
    { icon: '🔒', title: 'Secure Payment',    desc: '100% safe & encrypted'       },
    { icon: '🏆', title: 'Premium Quality',   desc: 'Curated top-brand collection' },
  ];
  return (
    <section className="page-container py-10 border-t border-border">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {perks.map(({ icon, title, desc }) => (
          <div key={title} className="flex flex-col items-center text-center gap-2 p-4">
            <span className="text-3xl">{icon}</span>
            <p className="font-heading font-semibold text-sm text-primary">{title}</p>
            <p className="text-textGray text-xs">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── PAGE ─────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <FeaturedProducts />
      <PromoBanner />
      <TrendingProducts />
      <Testimonials />
      <WhyUs />
    </>
  );
}
