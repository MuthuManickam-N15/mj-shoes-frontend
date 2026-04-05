import { createContext, useState, useEffect, useContext } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('mj_cart');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    localStorage.setItem('mj_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2500);
  };

  // ADD to cart
  const addToCart = (product, selectedSize = null) => {
    setCartItems(prev => {
      const key = `${product.id}-${selectedSize}`;
      const exists = prev.find(item => `${item.id}-${item.size}` === key);
      if (exists) {
        return prev.map(item =>
          `${item.id}-${item.size}` === key
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, size: selectedSize }];
    });
    showToast(`✓ ${product.name} added to cart!`);
  };

  // REMOVE from cart
  const removeFromCart = (id, size) => {
    setCartItems(prev => prev.filter(item => !(item.id === id && item.size === size)));
  };

  // UPDATE quantity (+1 or -1)
  const updateQuantity = (id, size, delta) => {
    setCartItems(prev =>
      prev
        .map(item =>
          item.id === id && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  // CLEAR cart
  const clearCart = () => setCartItems([]);

  // COMPUTED
  const totalItems  = cartItems.reduce((s, i) => s + i.quantity, 0);
  const subtotal    = cartItems.reduce((s, i) => s + i.price * i.quantity, 0);
  const delivery    = subtotal === 0 ? 0 : subtotal >= 999 ? 0 : 99;
  const discount    = 0; // Phase 2: coupon codes
  const total       = subtotal + delivery - discount;

  return (
    <CartContext.Provider value={{
      cartItems, totalItems, subtotal, delivery, discount, total,
      addToCart, removeFromCart, updateQuantity, clearCart,
      toastMsg,
    }}>
      {children}
    </CartContext.Provider>
  );
}

// Custom hook for cleaner usage
export const useCart = () => useContext(CartContext);
