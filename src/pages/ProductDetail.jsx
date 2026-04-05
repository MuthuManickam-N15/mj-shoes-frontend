import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getById, getByCategory } from '../utils/productData';
import { useCart } from '../context/CartContext';
import { formatPrice, discountPct } from '../utils/helpers';
import ProductCard from '../components/ProductCard';

const TABS = ['Description', 'Reviews', 'Specifications'];

export default function ProductDetail() {
  const { id }      = useParams();
  const navigate    = useNavigate();
  const { addToCart } = useCart();

  const product = getById(id);

  const [activeImage, setActiveImage]     = useState(0);
  const [selectedSize, setSelectedSize]   = useState(null);
  const [quantity, setQuantity]           = useState(1);
  const [activeTab, setActiveTab]         = useState('Description');
  const [sizeError, setSizeError]         = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveImage(0); setSelectedSize(null); setQuantity(1); setSizeError('');
  }, [id]);

  if (!product) {
    return (
      <div className="page-container py-24 text-center">
        <p className="text-5xl mb-4">👟</p>
        <h2 className="section-title mb-3">Product not found</h2>
        <button onClick={() => navigate('/products')} className="btn-primary">Back to Shop</button>
      </div>
    );
  }

  const images    = product.images?.length ? product.images : [product.image];
  const related   = getByCategory(product.category).filter(p => p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) { setSizeError('Please select a size.'); return; }
    addToCart(product, selectedSize);
    setSizeError('');
  };

  const handleBuyNow = () => {
    if (!selectedSize) { setSizeError('Please select a size.'); return; }
    addToCart(product, selectedSize);
    navigate('/cart');
  };

  return (
    <div className="page-container py-6">

      {/* Breadcrumb */}
      <nav className="flex gap-2 text-xs text-textGray mb-6 flex-wrap">
        <Link to="/"                                       className="hover:text-accent">Home</Link> /
        <Link to="/products"                               className="hover:text-accent">Products</Link> /
        <Link to={`/products?category=${product.category}`} className="hover:text-accent capitalize">{product.category}</Link> /
        <span className="text-primary font-medium truncate">{product.name}</span>
      </nav>

      {/* ── Main layout: Image left | Info right ── */}
      <div className="flex flex-col lg:flex-row gap-8 mb-10">

        {/* ── LEFT: Images ── */}
        <div className="w-full lg:w-[480px] shrink-0">
          {/* Main image */}
          <div className="bg-bgSection rounded-2xl overflow-hidden h-72 sm:h-96 mb-3">
            <img
              src={images[activeImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {/* Thumbnails — matches blueprint */}
          <div className="flex gap-2">
            {images.map((img, i) => (
              <button key={i} onClick={() => setActiveImage(i)}
                className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all
                  ${activeImage === i ? 'border-accent' : 'border-border hover:border-gray-400'}`}>
                <img src={img} alt={`view-${i}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* ── RIGHT: Info ── */}
        <div className="flex-1 min-w-0">
          {product.badge && (
            <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full bg-accent text-white mb-3">
              {product.badge}
            </span>
          )}
          <p className="text-textGray text-sm">{product.brand}</p>
          <h1 className="font-heading font-bold text-2xl sm:text-3xl text-primary mt-1 leading-tight">
            {product.name}
          </h1>

          {/* Price row */}
          <div className="flex items-baseline gap-3 mt-3">
            <span className="font-heading font-bold text-3xl text-accent">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <>
                <span className="text-textGray line-through text-base">{formatPrice(product.originalPrice)}</span>
                <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">
                  {discountPct(product.originalPrice, product.price)}% OFF
                </span>
              </>
            )}
          </div>
          {product.price < 999 && <p className="text-xs text-orange-500 mt-1">+ ₹99 delivery charge</p>}
          {product.price >= 999 && <p className="text-xs text-green-600 mt-1">✓ Free delivery on this order</p>}

          {/* Star rating */}
          <div className="flex items-center gap-2 mt-3">
            <span className="text-yellow-400 text-lg">
              {'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}
            </span>
            <span className="font-semibold text-sm">{product.rating}</span>
            <span className="text-textGray text-sm">({product.reviewCount} reviews)</span>
          </div>

          {/* Description */}
          <p className="text-textGray text-sm leading-relaxed mt-4 border-t border-border pt-4">
            {product.description}
          </p>

          {/* Size selector — matches blueprint dropdown */}
          <div className="mt-5">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-primary">Select Size (UK)</label>
              <a href="#" className="text-xs text-accent hover:underline">Size Guide</a>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map(s => (
                <button key={s} onClick={() => { setSelectedSize(s); setSizeError(''); }}
                  className={`w-12 h-12 rounded-xl border-2 text-sm font-semibold transition-all
                    ${selectedSize === s
                      ? 'bg-primary text-white border-primary'
                      : 'bg-white text-textDark border-border hover:border-accent'}`}>
                  {s}
                </button>
              ))}
            </div>
            {sizeError && <p className="text-red-500 text-xs mt-1.5">{sizeError}</p>}
          </div>

          {/* Quantity selector — matches blueprint: [−] 1 [+] */}
          <div className="mt-4 flex items-center gap-3">
            <span className="text-sm font-semibold text-primary">Quantity</span>
            <div className="flex items-center border-2 border-border rounded-xl overflow-hidden">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center hover:bg-bgSection text-lg font-bold transition-colors">−</button>
              <span className="w-10 h-10 flex items-center justify-center font-semibold border-x-2 border-border">{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)}
                className="w-10 h-10 flex items-center justify-center hover:bg-bgSection text-lg font-bold transition-colors">+</button>
            </div>
          </div>

          {/* Action buttons — matches blueprint */}
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button onClick={handleAddToCart}
              className="flex-1 bg-primary text-white font-heading font-bold py-3.5 rounded-xl
                         hover:bg-accent transition-colors active:scale-95 text-sm">
              ADD TO CART
            </button>
            <button onClick={handleBuyNow}
              className="flex-1 bg-accent text-white font-heading font-bold py-3.5 rounded-xl
                         hover:bg-orange-600 transition-colors active:scale-95 text-sm">
              BUY NOW
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-4 mt-5 pt-5 border-t border-border">
            {['🔒 Secure Payment', '↩️ 30-Day Returns', '🚚 Fast Delivery'].map(b => (
              <span key={b} className="text-xs text-textGray">{b}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Info Tabs: Description | Reviews | Specifications ── */}
      <div className="bg-white border border-border rounded-2xl overflow-hidden mb-10">
        {/* Tab headers */}
        <div className="flex border-b border-border">
          {TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-5 py-3.5 text-sm font-semibold transition-colors
                ${activeTab === tab
                  ? 'text-accent border-b-2 border-accent -mb-px'
                  : 'text-textGray hover:text-primary'}`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="p-6 text-sm text-textGray leading-relaxed">
          {activeTab === 'Description' && (
            <div>
              <p className="mb-3">{product.description}</p>
              <ul className="space-y-1.5 list-disc list-inside">
                <li>Premium quality construction for long-lasting durability</li>
                <li>Cushioned insole for all-day comfort</li>
                <li>Available in multiple sizes (UK {product.sizes.join(', ')})</li>
                <li>Easy to clean and maintain</li>
              </ul>
            </div>
          )}
          {activeTab === 'Reviews' && (
            <div className="space-y-4">
              {[
                { name: 'Kavya S.', rating: 5, text: 'Perfect fit and very comfortable. Would definitely recommend!' },
                { name: 'Rahul M.', rating: 4, text: 'Great quality for the price. Fast delivery too.' },
              ].map((r, i) => (
                <div key={i} className="border-b border-border pb-4 last:border-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-primary text-sm">{r.name}</span>
                    <span className="text-yellow-400 text-xs">{'★'.repeat(r.rating)}</span>
                  </div>
                  <p>{r.text}</p>
                </div>
              ))}
            </div>
          )}
          {activeTab === 'Specifications' && (
            <table className="w-full text-sm">
              <tbody className="divide-y divide-border">
                {[['Brand', product.brand], ['Category', product.category], ['Available Sizes', `UK ${product.sizes.join(', ')}`], ['Rating', `${product.rating} / 5`], ['Reviews', product.reviewCount]].map(([k, v]) => (
                  <tr key={k}>
                    <td className="py-2.5 pr-4 font-semibold text-primary w-36">{k}</td>
                    <td className="py-2.5 capitalize">{String(v)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div>
          <h2 className="section-title mb-5">You May Also Like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
