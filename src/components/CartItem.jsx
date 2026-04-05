import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';
import { Link } from 'react-router-dom';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex gap-4 py-4 border-b border-border last:border-0">

      {/* Image */}
      <Link to={`/products/${item.id}`} className="shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl bg-bgSection"
        />
      </Link>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <Link to={`/products/${item.id}`} className="hover:text-accent transition-colors">
          <h4 className="font-heading font-semibold text-sm sm:text-base text-primary truncate">{item.name}</h4>
        </Link>
        <p className="text-xs text-textGray mt-0.5">{item.brand}</p>
        {item.size && <p className="text-xs text-textGray mt-0.5">Size: {item.size}</p>}
        <p className="text-accent font-bold text-sm mt-1">{formatPrice(item.price)}</p>
      </div>

      {/* Qty + Remove */}
      <div className="flex flex-col items-end justify-between shrink-0">
        {/* Remove */}
        <button
          onClick={() => removeFromCart(item.id, item.size)}
          className="text-gray-300 hover:text-red-500 transition-colors"
          aria-label="Remove item"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>

        {/* Quantity stepper — matches blueprint: [−] qty [+] */}
        <div className="flex items-center border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => updateQuantity(item.id, item.size, -1)}
            className="w-8 h-8 flex items-center justify-center text-textGray hover:bg-bgSection
                       hover:text-primary transition-colors font-bold"
            aria-label="Decrease"
          >−</button>
          <span className="w-8 h-8 flex items-center justify-center text-sm font-semibold border-x border-border">
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.id, item.size, +1)}
            className="w-8 h-8 flex items-center justify-center text-textGray hover:bg-bgSection
                       hover:text-primary transition-colors font-bold"
            aria-label="Increase"
          >+</button>
        </div>

        {/* Line total */}
        <p className="text-xs text-textGray font-medium">
          {formatPrice(item.price * item.quantity)}
        </p>
      </div>
    </div>
  );
}
