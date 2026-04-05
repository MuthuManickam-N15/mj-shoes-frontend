import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { formatPrice } from '../utils/helpers';

export default function Cart() {
  const { cartItems, subtotal, delivery, discount, total, clearCart } = useCart();
  const navigate = useNavigate();

  // Empty cart state
  if (cartItems.length === 0) {
    return (
      <div className="page-container py-20 text-center">
        <p className="text-6xl mb-4">🛒</p>
        <h2 className="section-title mb-3">Your cart is empty</h2>
        <p className="text-textGray text-sm mb-6">Looks like you haven't added anything yet. Start shopping!</p>
        <Link to="/products" className="btn-primary inline-block">Browse Shoes</Link>
      </div>
    );
  }

  return (
    <div className="page-container py-6">

      {/* Page title — matches blueprint */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="section-title">My Cart</h1>
        <button onClick={clearCart}
          className="text-xs text-red-500 hover:underline font-medium">
          Clear Cart
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">

        {/* ── LEFT: Cart Items List ── */}
        <div className="flex-1 min-w-0">
          <div className="bg-white border border-border rounded-2xl p-4 sm:p-5">
            {/* Column headers — matches blueprint */}
            <div className="hidden sm:grid grid-cols-[2fr_1fr_auto_auto] gap-4 text-xs font-semibold
                            text-textGray uppercase tracking-wider pb-3 border-b border-border mb-1">
              <span>Product</span>
              <span className="text-center">Price</span>
              <span className="text-center">Qty</span>
              <span className="text-right">Remove</span>
            </div>

            {/* Items */}
            {cartItems.map(item => (
              <CartItem key={`${item.id}-${item.size}`} item={item} />
            ))}
          </div>

          {/* Continue shopping */}
          <Link to="/products"
            className="inline-flex items-center gap-1.5 mt-4 text-sm text-accent font-semibold hover:underline">
            ← Continue Shopping
          </Link>
        </div>

        {/* ── RIGHT: Order Summary ── */}
        <div className="w-full lg:w-80 shrink-0">
          <div className="bg-white border border-border rounded-2xl p-5 sticky top-20">
            <h2 className="font-heading font-bold text-lg text-primary mb-4">Order Summary</h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-textDark">
                <span>Subtotal ({cartItems.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span className="font-semibold">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-textDark">
                <span>Delivery</span>
                <span className={`font-semibold ${delivery === 0 ? 'text-green-600' : ''}`}>
                  {delivery === 0 ? 'FREE' : formatPrice(delivery)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span className="font-semibold">− {formatPrice(discount)}</span>
                </div>
              )}
              {subtotal < 999 && delivery > 0 && (
                <p className="text-xs text-orange-500 bg-orange-50 rounded-lg px-3 py-2">
                  Add ₹{(999 - subtotal).toLocaleString('en-IN')} more for free delivery!
                </p>
              )}
              <div className="border-t border-border pt-3 flex justify-between">
                <span className="font-heading font-bold text-primary">Total</span>
                <span className="font-heading font-bold text-accent text-lg">{formatPrice(total)}</span>
              </div>
            </div>

            {/* Promo code */}
            <div className="mt-4">
              <div className="flex gap-2">
                <input placeholder="Promo code"
                  className="flex-1 border border-border rounded-lg px-3 py-2 text-sm" />
                <button className="bg-primary text-white text-sm px-3 rounded-lg font-semibold hover:bg-accent transition-colors">
                  Apply
                </button>
              </div>
            </div>

            {/* Proceed to Checkout CTA — matches blueprint */}
            <button
              onClick={() => navigate('/checkout')}
              className="w-full mt-5 bg-accent text-white font-heading font-bold py-4 rounded-xl
                         hover:bg-orange-600 transition-colors active:scale-95 text-sm tracking-wide">
              PROCEED TO CHECKOUT
            </button>

            {/* Trust badges */}
            <div className="flex justify-center gap-4 mt-4">
              {['🔒 Secure', '↩️ Returns', '🚚 Fast'].map(b => (
                <span key={b} className="text-[10px] text-textGray">{b}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
