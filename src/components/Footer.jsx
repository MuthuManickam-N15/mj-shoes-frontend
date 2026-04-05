import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer className="bg-primary text-white mt-16">
      {/* Main footer grid */}
      <div className="page-container py-12 grid grid-cols-2 md:grid-cols-4 gap-8">

        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <h3 className="font-heading font-extrabold text-2xl mb-3">
            MJ <span className="text-accent">Shoes</span>
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            Premium footwear for every style and occasion. Quality you can feel with every step.
          </p>
          {/* Social icons */}
          <div className="flex gap-3">
            {[
              { label: 'Facebook',  icon: 'f',  href: '#' },
              { label: 'Twitter',   icon: '𝕏',  href: '#' },
              { label: 'Instagram', icon: '📷', href: '#' },
              { label: 'YouTube',   icon: '▶',  href: '#' },
              { label: 'LinkedIn',  icon: 'in', href: '#' },
            ].map(({ label, icon, href }) => (
              <a key={label} href={href} aria-label={label}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-accent flex items-center justify-center
                           text-xs font-bold transition-colors">
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading font-semibold text-sm uppercase tracking-widest mb-4 text-gray-300">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            {[
              { label: 'About Us',        path: '#'          },
              { label: 'FAQs',            path: '#'          },
              { label: 'Belastory',       path: '#'          },
              { label: 'Careers',         path: '#'          },
              { label: 'Contact',         path: '#'          },
            ].map(({ label, path }) => (
              <li key={label}>
                <Link to={path} className="hover:text-accent transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="font-heading font-semibold text-sm uppercase tracking-widest mb-4 text-gray-300">Categories</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            {['Men', 'Women', 'Sports', 'Casual'].map(cat => (
              <li key={cat}>
                <Link to={`/products?category=${cat.toLowerCase()}`}
                  className="hover:text-accent transition-colors">
                  {cat} Shoes
                </Link>
              </li>
            ))}
            <li><Link to="/products" className="hover:text-accent transition-colors">All Products</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-heading font-semibold text-sm uppercase tracking-widest mb-4 text-gray-300">Newsletter</h4>
          <p className="text-sm text-gray-400 mb-3">Get exclusive deals and new arrivals straight to your inbox.</p>
          {subscribed ? (
            <p className="text-accent text-sm font-semibold">✓ Thanks for subscribing!</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm
                           placeholder-gray-500 text-white focus:outline-none focus:border-accent"
                required
              />
              <button type="submit"
                className="bg-accent text-white text-sm font-semibold py-2 rounded-lg
                           hover:bg-orange-600 transition-colors">
                Subscribe
              </button>
            </form>
          )}
          {/* Contact */}
          <div className="mt-4 text-sm text-gray-400 space-y-1">
            <p>📧 hello@mjshoes.in</p>
            <p>📞 +91 98765 43210</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-4">
        <div className="page-container flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>© 2025 MJ Shoes. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-accent transition-colors">Return Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
