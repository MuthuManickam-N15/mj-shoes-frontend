import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart }  from '../context/CartContext';
import { useAuth }  from '../context/AuthContext';
import { searchProducts } from '../utils/productData';

export default function Navbar() {
  const { totalItems }   = useCart();
  const { user, logout } = useAuth();
  const navigate         = useNavigate();
  const location         = useLocation();

  const [menuOpen,    setMenuOpen]    = useState(false);
  const [searchOpen,  setSearchOpen]  = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [results,     setResults]     = useState([]);
  const [profileOpen, setProfileOpen] = useState(false);
  const searchRef = useRef(null);

  const navLinks = [
    { label: 'Men',    path: '/products?category=men'    },
    { label: 'Women',  path: '/products?category=women'  },
    { label: 'Sports', path: '/products?category=sports' },
    { label: 'Casual', path: '/products?category=casual' },
  ];

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false); setProfileOpen(false); }, [location]);

  // Live search
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      setResults(searchProducts(searchQuery).slice(0, 5));
    } else {
      setResults([]);
    }
  }, [searchQuery]);

  // Click outside to close search
  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
        setResults([]);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
      setResults([]);
    }
  };

  const isActive = (path) => location.pathname + location.search === path;

  return (
    <nav className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="page-container">
        <div className="flex items-center justify-between h-[52px]">

          {/* ── LOGO ── */}
          <Link to="/" className="font-heading font-extrabold text-xl text-primary tracking-tight shrink-0">
            MJ <span className="text-accent">Shoes</span>
          </Link>

          {/* ── CATEGORY LINKS (desktop) ── */}
          <div className="hidden md:flex items-center gap-6 ml-8">
            {navLinks.map(({ label, path }) => (
              <Link
                key={label}
                to={path}
                className={`text-sm font-medium transition-colors hover:text-accent pb-0.5
                  ${isActive(path) ? 'text-accent border-b-2 border-accent' : 'text-textDark'}`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* ── RIGHT ICONS ── */}
          <div className="flex items-center gap-3 ml-auto md:ml-0">

            {/* Search */}
            <div ref={searchRef} className="relative">
              <button
                onClick={() => { setSearchOpen(o => !o); setTimeout(() => searchRef.current?.querySelector('input')?.focus(), 50); }}
                className="p-2 text-textDark hover:text-accent transition-colors"
                aria-label="Search"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8"/><path strokeLinecap="round" d="M21 21l-4.35-4.35"/>
                </svg>
              </button>

              {/* Search dropdown */}
              {searchOpen && (
                <div className="absolute right-0 top-10 w-72 sm:w-80 bg-white border border-border rounded-xl shadow-cardHover overflow-hidden">
                  <form onSubmit={handleSearchSubmit} className="flex items-center border-b border-border px-3">
                    <svg className="w-4 h-4 text-textGray shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <circle cx="11" cy="11" r="8"/><path strokeLinecap="round" d="M21 21l-4.35-4.35"/>
                    </svg>
                    <input
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      placeholder="Search shoes, brands…"
                      className="flex-1 py-3 px-2 text-sm outline-none"
                    />
                    {searchQuery && (
                      <button type="button" onClick={() => { setSearchQuery(''); setResults([]); }}
                        className="text-textGray hover:text-primary text-lg leading-none">×</button>
                    )}
                  </form>
                  {results.length > 0 && (
                    <ul>
                      {results.map(p => (
                        <li key={p.id}>
                          <Link
                            to={`/products/${p.id}`}
                            onClick={() => { setSearchOpen(false); setSearchQuery(''); setResults([]); }}
                            className="flex items-center gap-3 px-4 py-2.5 hover:bg-bgSection transition-colors"
                          >
                            <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded-lg" />
                            <div>
                              <p className="text-sm font-medium text-primary">{p.name}</p>
                              <p className="text-xs text-accent font-semibold">₹{p.price.toLocaleString('en-IN')}</p>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {searchQuery.length > 1 && results.length === 0 && (
                    <p className="px-4 py-3 text-sm text-textGray">No results found for "{searchQuery}"</p>
                  )}
                </div>
              )}
            </div>

            {/* Cart */}
            <Link to="/cart" className="relative p-2 text-textDark hover:text-accent transition-colors" aria-label="Cart">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m12-9l2 9m-9-4h4"/>
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-accent text-white text-[10px] font-bold
                                 w-4 h-4 rounded-full flex items-center justify-center leading-none">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </Link>

            {/* Profile */}
            <div className="relative">
              <button
                onClick={() => setProfileOpen(o => !o)}
                className="p-2 text-textDark hover:text-accent transition-colors flex items-center gap-1.5"
                aria-label="Profile"
              >
                {user ? (
                  <span className="w-7 h-7 rounded-full bg-accent text-white text-xs font-bold flex items-center justify-center">
                    {user.avatar}
                  </span>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z"/>
                  </svg>
                )}
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-10 w-44 bg-white border border-border rounded-xl shadow-cardHover overflow-hidden text-sm">
                  {user ? (
                    <>
                      <div className="px-4 py-3 border-b border-border">
                        <p className="font-semibold text-primary truncate">{user.name}</p>
                        <p className="text-xs text-textGray truncate">{user.email}</p>
                      </div>
                      <button onClick={logout}
                        className="w-full text-left px-4 py-2.5 hover:bg-bgSection text-red-500 font-medium transition-colors">
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/login"    className="block px-4 py-2.5 hover:bg-bgSection transition-colors font-medium text-primary">Sign In</Link>
                      <Link to="/register" className="block px-4 py-2.5 hover:bg-bgSection transition-colors text-textGray">Create Account</Link>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Hamburger (mobile) */}
            <button
              className="md:hidden p-2 text-textDark"
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* ── MOBILE MENU ── */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-border px-4 py-4 flex flex-col gap-1">
          {navLinks.map(({ label, path }) => (
            <Link
              key={label}
              to={path}
              className="py-2.5 px-3 rounded-lg text-sm font-medium text-textDark hover:bg-bgSection hover:text-accent transition-colors"
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
