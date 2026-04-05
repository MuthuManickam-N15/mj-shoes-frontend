// Format price as Indian Rupees
export const formatPrice = (price) =>
  `₹${price.toLocaleString('en-IN')}`;

// Render star rating as filled/empty characters
export const renderStars = (rating) =>
  Array.from({ length: 5 }, (_, i) => i < Math.floor(rating) ? '★' : '☆').join('');

// Calculate discount percentage
export const discountPct = (original, current) =>
  Math.round(((original - current) / original) * 100);

// Scroll to top helper
export const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

// Truncate long text
export const truncate = (str, n) =>
  str.length > n ? str.slice(0, n) + '…' : str;
