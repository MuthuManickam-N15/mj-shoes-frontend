import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice, discountPct } from '../utils/helpers';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const stars = Array.from({ length: 5 }, (_, i) => (
    <span key={i} className={i < Math.floor(product.rating) ? 'star-filled' : 'star-empty'}>★</span>
  ));

  return (
    <div className="bg-white border border-border rounded-xl overflow-hidden card-hover group relative">

      {/* ── Badge ── */}
      {product.badge && (
        <span className={`absolute top-2 left-2 z-10 text-white text-[10px] font-bold px-2 py-0.5 rounded-full
          ${product.badge === 'Sale' || product.badge === 'Eco Friendly' ? 'bg-green-500'
          : product.badge === 'New Arrival' ? 'bg-blue-500'
          : product.badge === 'Trending'    ? 'bg-purple-500'
          : 'bg-accent'}`}>
          {product.badge}
        </span>
      )}

      {/* ── Image ── */}
      <Link to={`/products/${product.id}`} tabIndex={-1}>
        <div className="relative h-52 bg-bgSection overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {/* Wishlist */}
          <button
            onClick={e => e.preventDefault()}
            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/80 backdrop-blur
                       flex items-center justify-center text-gray-400 hover:text-red-500
                       transition-colors shadow-sm"
            aria-label="Wishlist"
          >
            ♡
          </button>
        </div>
      </Link>

      {/* ── Info ── */}
      <div className="p-3">
        <Link to={`/products/${product.id}`}>
          <h3 className="font-heading font-semibold text-sm text-primary truncate hover:text-accent transition-colors leading-snug">
            {product.name}
          </h3>
          <p className="text-xs text-textGray mt-0.5">{product.brand}</p>
        </Link>

        {/* Price row */}
        <div className="flex items-baseline gap-2 mt-1.5">
          <span className="text-accent font-bold text-base">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <>
              <span className="text-textGray text-xs line-through">{formatPrice(product.originalPrice)}</span>
              <span className="text-green-600 text-[10px] font-semibold">
                {discountPct(product.originalPrice, product.price)}% off
              </span>
            </>
          )}
        </div>

        {/* Stars + review count */}
        <div className="flex items-center gap-1 mt-1 text-sm">
          <span>{stars}</span>
          <span className="text-textGray text-xs">({product.reviewCount})</span>
        </div>

        {/* Add to Cart */}
        <button
          onClick={() => addToCart(product)}
          className="mt-2.5 w-full bg-primary text-white py-2 rounded-lg text-xs font-semibold
                     hover:bg-accent transition-colors active:scale-95"
        >
          ADD TO CART
        </button>
      </div>
    </div>
  );
}
