import { BrowserRouter, Routes, Route, ScrollRestoration } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

import AnnouncementBar from './components/AnnouncementBar';
import Navbar          from './components/Navbar';
import Footer          from './components/Footer';
import Toast           from './components/Toast';

import Home              from './pages/Home';
import Products          from './pages/Products';
import ProductDetail     from './pages/ProductDetail';
import Cart              from './pages/Cart';
import Checkout          from './pages/Checkout';
import Login             from './pages/Login';
import Register          from './pages/Register';
import OrderConfirmation from './pages/OrderConfirmation';

// Inner wrapper so Toast can access CartContext
function AppShell() {
  const { toastMsg } = useCart();
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <Toast message={toastMsg} />
      <main className="min-h-[60vh]">
        <Routes>
          <Route path="/"              element={<Home />} />
          <Route path="/products"      element={<Products />} />
          <Route path="/products/:id"  element={<ProductDetail />} />
          <Route path="/cart"          element={<Cart />} />
          <Route path="/checkout"      element={<Checkout />} />
          <Route path="/login"         element={<Login />} />
          <Route path="/register"      element={<Register />} />
          <Route path="/order-success" element={<OrderConfirmation />} />
          {/* 404 fallback */}
          <Route path="*" element={
            <div className="page-container py-24 text-center">
              <h2 className="section-title mb-4">404 — Page Not Found</h2>
              <p className="text-textGray mb-6">The page you're looking for doesn't exist.</p>
              <a href="/" className="btn-primary inline-block">Go Home</a>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}
