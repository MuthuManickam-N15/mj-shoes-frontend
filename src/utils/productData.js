// ─── MEN (7 images) ───────────────────────────────────────────────────────────
import menAsics        from '../assets/images/men/men-asics-gelnimbus.jpg';
import menNewbalance   from '../assets/images/men/men-newbalance-327.jpg';
import menFormal       from '../assets/images/men/men-formal-business.jpg';
import menCasualWhite  from '../assets/images/men/men-casual-white.jpg';
import menSneakerBlue  from '../assets/images/men/men-sneaker-blue.jpg';
import menAdidas       from '../assets/images/men/men-adidas-samba.jpg';
import menNike         from '../assets/images/men/men-nike-zoom.jpg';

// ─── WOMEN (10 images) ────────────────────────────────────────────────────────
import womenMango      from '../assets/images/women/women-mango-court.jpg';
import womenNike       from '../assets/images/women/women-nike-joyride.jpg';
import womenCasual     from '../assets/images/women/women-casual-sports.jpg';
import womenFlats      from '../assets/images/women/women-chic-flats.jpg';
import womenBoots      from '../assets/images/women/women-boots-dark.jpg';
import womenHeels      from '../assets/images/women/women-heels-red.jpg';
import womenRunners    from '../assets/images/women/women-white-runners.jpg';
import womenPlatform   from '../assets/images/women/women-platform.jpg';
import womenPegasus    from '../assets/images/women/women-nike-pegasus.jpg';
import womenJoyride2   from '../assets/images/women/women-joyride2.jpg';

// ─── SPORTS (6 images) ────────────────────────────────────────────────────────
import sportsKricely   from '../assets/images/sports/sports-kricely-walking.jpg';
import sportsMarathon  from '../assets/images/sports/sports-marathon-runner.jpg';
import sportsRed       from '../assets/images/sports/sports-red-sneakers.jpg';
import sportsBlue      from '../assets/images/sports/sports-blue-trainer.jpg';
import sportsConfort   from '../assets/images/sports/sports-confortmax.jpg';
import sportsJogging   from '../assets/images/sports/sports-jogging.jpg';

// ─── CASUAL (6 images) ────────────────────────────────────────────────────────
import casualPuma      from '../assets/images/casual/casual-puma-style.jpg';
import casualVegan     from '../assets/images/casual/casual-vegan-leather.jpg';
import casualEveryday  from '../assets/images/casual/casual-everyday.jpg';
import casualBrown     from '../assets/images/casual/casual-brown.jpg';
import casualCanvas    from '../assets/images/casual/casual-canvas-men.jpg';
import casualCold      from '../assets/images/casual/casual-cold.jpg';

// ─── 20 Products (all 29 images used) ─────────────────────────────────────────
export const products = [
  // MEN ───────────────────────────────────────────────────────────────────────
  {
    id: 1, name: "ASICS Gel-Nimbus 26", price: 8999, originalPrice: 10999,
    rating: 4.8, reviewCount: 312, category: "men", badge: "Best Seller",
    image: menAsics, images: [menAsics, menNewbalance, menCasualWhite],
    sizes: [7, 8, 9, 10, 11], brand: "ASICS",
    description: "Experience plush cushioning with the ASICS Gel-Nimbus 26. Built for long-distance runs with a smooth, comfortable ride and superior support for high-mileage training.",
    inStock: true,
  },
  {
    id: 2, name: "New Balance 327", price: 6499, originalPrice: 7999,
    rating: 4.7, reviewCount: 245, category: "men", badge: "New Arrival",
    image: menNewbalance, images: [menNewbalance, menAsics, menAdidas],
    sizes: [7, 8, 9, 10], brand: "New Balance",
    description: "Retro-inspired silhouette meets modern comfort. The NB 327 features a premium suede and mesh upper with a distinctive outsole for all-day wear.",
    inStock: true,
  },
  {
    id: 3, name: "Business Formal Shoe", price: 3999, originalPrice: 4999,
    rating: 4.5, reviewCount: 178, category: "men", badge: null,
    image: menFormal, images: [menFormal, menCasualWhite],
    sizes: [8, 9, 10, 11], brand: "MJ Originals",
    description: "Step into the boardroom with confidence. Premium leather construction with a cushioned insole for all-day comfort in professional settings.",
    inStock: true,
  },
  {
    id: 4, name: "Adidas Samba Classic", price: 7499, originalPrice: 8999,
    rating: 4.9, reviewCount: 521, category: "men", badge: "Trending",
    image: menAdidas, images: [menAdidas, menNewbalance, menSneakerBlue],
    sizes: [7, 8, 9, 10, 11], brand: "Adidas",
    description: "The iconic Adidas Samba in premium white and black. A timeless silhouette with T-toe overlay and gum outsole that goes with everything.",
    inStock: true,
  },
  {
    id: 5, name: "Nike Zoom Sport", price: 5999, originalPrice: 7499,
    rating: 4.6, reviewCount: 389, category: "men", badge: "Sale",
    image: menNike, images: [menNike, menAsics, menSneakerBlue],
    sizes: [8, 9, 10, 11], brand: "Nike",
    description: "Nike Zoom Air cushioning delivers explosive responsiveness. Ideal for court sports and high-intensity training with durable rubber outsole.",
    inStock: true,
  },
  {
    id: 6, name: "White Everyday Sneaker", price: 2499, originalPrice: 3499,
    rating: 4.3, reviewCount: 89, category: "men", badge: "Sale",
    image: menCasualWhite, images: [menCasualWhite, menSneakerBlue, menFormal],
    sizes: [7, 8, 9, 10, 11], brand: "MJ Originals",
    description: "Clean minimal design for your everyday look. Lightweight and breathable with a flexible rubber sole that keeps you comfortable all day long.",
    inStock: true,
  },
  {
    id: 7, name: "Urban Street Sneaker", price: 4299, originalPrice: 5499,
    rating: 4.4, reviewCount: 201, category: "men", badge: null,
    image: menSneakerBlue, images: [menSneakerBlue, menCasualWhite, menAdidas],
    sizes: [8, 9, 10, 11], brand: "MJ Originals",
    description: "Street-ready style with premium build quality. Durable outsole and padded collar for all-day comfort whether commuting or hanging out.",
    inStock: true,
  },

  // WOMEN ─────────────────────────────────────────────────────────────────────
  {
    id: 8, name: "Mango Red Court Shoe", price: 3499, originalPrice: 4499,
    rating: 4.6, reviewCount: 156, category: "women", badge: "Trending",
    image: womenMango, images: [womenMango, womenFlats, womenHeels],
    sizes: [4, 5, 6, 7, 8], brand: "Mango",
    description: "Sophisticated court shoes with a bold red finish. Perfect for formal occasions and office wear with a low block heel for all-day support.",
    inStock: true,
  },
  {
    id: 9, name: "Nike Joyride Run", price: 9499, originalPrice: 11999,
    rating: 4.8, reviewCount: 423, category: "women", badge: "Best Seller",
    image: womenNike, images: [womenNike, womenJoyride2, womenPegasus],
    sizes: [5, 6, 7, 8], brand: "Nike",
    description: "Revolutionary Joyride technology with thousands of foam beads that adapt to your foot for a truly personalised, responsive running experience.",
    inStock: true,
  },
  {
    id: 10, name: "Nike Pegasus Trail 5", price: 10999, originalPrice: 12999,
    rating: 4.9, reviewCount: 287, category: "women", badge: "New Arrival",
    image: womenPegasus, images: [womenPegasus, womenNike, womenJoyride2],
    sizes: [5, 6, 7, 8], brand: "Nike",
    description: "Conquer every trail in the Nike Pegasus Trail 5. Rugged outsole with multi-directional lugs for excellent traction on any terrain.",
    inStock: true,
  },
  {
    id: 11, name: "Casual Sports White", price: 2999, originalPrice: 3999,
    rating: 4.4, reviewCount: 134, category: "women", badge: null,
    image: womenCasual, images: [womenCasual, womenRunners, womenPlatform],
    sizes: [4, 5, 6, 7], brand: "MJ Originals",
    description: "Fresh white colourway with breathable mesh upper. Ideal for casual outings and light workouts with EVA cushioning underfoot.",
    inStock: true,
  },
  {
    id: 12, name: "Chic Everyday Flats", price: 1999, originalPrice: 2799,
    rating: 4.2, reviewCount: 97, category: "women", badge: "Sale",
    image: womenFlats, images: [womenFlats, womenMango, womenHeels],
    sizes: [4, 5, 6, 7, 8], brand: "MJ Originals",
    description: "Slip-on comfort meets understated elegance. Cushioned footbed keeps you comfortable all day whether at the office or out shopping.",
    inStock: true,
  },
  {
    id: 13, name: "Dark Ankle Boots", price: 5499, originalPrice: 6999,
    rating: 4.7, reviewCount: 188, category: "women", badge: null,
    image: womenBoots, images: [womenBoots, womenHeels, womenPlatform],
    sizes: [5, 6, 7, 8], brand: "MJ Originals",
    description: "Bold ankle boots with a low block heel. Genuine leather upper with sturdy zip closure for easy wear and a sleek silhouette.",
    inStock: true,
  },

  // SPORTS ────────────────────────────────────────────────────────────────────
  {
    id: 14, name: "Kricely Walking Pro", price: 4999, originalPrice: 6499,
    rating: 4.7, reviewCount: 267, category: "sports", badge: "Best Seller",
    image: sportsKricely, images: [sportsKricely, sportsMarathon, sportsBlue],
    sizes: [7, 8, 9, 10, 11], brand: "Kricely",
    description: "Non-slip sole with breathable knit upper. Perfect for gym, jogging, and trail running. Shock-absorbing midsole protects joints on every stride.",
    inStock: true,
  },
  {
    id: 15, name: "Marathon Runner Elite", price: 5999, originalPrice: 7499,
    rating: 4.8, reviewCount: 341, category: "sports", badge: "Trending",
    image: sportsMarathon, images: [sportsMarathon, sportsKricely, sportsConfort],
    sizes: [7, 8, 9, 10], brand: "MJ Sport",
    description: "Engineered for distance runners. Ultra-light construction with a responsive midsole for maximum energy return on long-distance runs.",
    inStock: true,
  },
  {
    id: 16, name: "Red Flash Sneaker", price: 3299, originalPrice: 4299,
    rating: 4.5, reviewCount: 112, category: "sports", badge: "New Arrival",
    image: sportsRed, images: [sportsRed, sportsBlue, sportsJogging],
    sizes: [8, 9, 10, 11], brand: "MJ Sport",
    description: "Bold red design for athletes who want to stand out. Lightweight breathable trainers with a cushioned EVA midsole for sport performance.",
    inStock: true,
  },
  {
    id: 17, name: "ConfortMax Blue Trainer", price: 4599, originalPrice: 5999,
    rating: 4.6, reviewCount: 198, category: "sports", badge: null,
    image: sportsConfort, images: [sportsConfort, sportsBlue, sportsKricely],
    sizes: [7, 8, 9, 10, 11], brand: "ConfortMax",
    description: "Orthopedic-grade support meets performance style. Wide toe box and arch support make these ideal for long training sessions.",
    inStock: true,
  },

  // CASUAL ────────────────────────────────────────────────────────────────────
  {
    id: 18, name: "Puma Style Casual", price: 5499, originalPrice: 6999,
    rating: 4.6, reviewCount: 219, category: "casual", badge: "Best Seller",
    image: casualPuma, images: [casualPuma, casualVegan, casualCold],
    sizes: [7, 8, 9, 10], brand: "Puma",
    description: "Iconic Puma design with modern cushioning technology. A clean profile with SoftFoam+ sockliner that works with any casual outfit.",
    inStock: true,
  },
  {
    id: 19, name: "Vegan Leather Low", price: 4499, originalPrice: 5799,
    rating: 4.4, reviewCount: 167, category: "casual", badge: "Eco Friendly",
    image: casualVegan, images: [casualVegan, casualPuma, casualBrown],
    sizes: [7, 8, 9, 10, 11], brand: "Banana Republic",
    description: "Sustainably crafted from premium vegan leather. Minimal design, maximum style — a guilt-free fashion choice for the conscious consumer.",
    inStock: true,
  },
  {
    id: 20, name: "Canvas Street Classic", price: 1799, originalPrice: 2499,
    rating: 4.3, reviewCount: 88, category: "casual", badge: "Sale",
    image: casualCanvas, images: [casualCanvas, casualEveryday, casualCold],
    sizes: [7, 8, 9, 10], brand: "MJ Originals",
    description: "Timeless canvas construction with vulcanised rubber sole. A wardrobe essential that goes with everything from jeans to shorts.",
    inStock: true,
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
export const getFeaturedProducts = ()    => products.slice(0, 4);
export const getTrendingProducts = ()    => products.filter(p => ['Best Seller','Trending'].includes(p.badge));
export const getByCategory       = (cat) => products.filter(p => p.category === cat.toLowerCase());
export const getById             = (id)  => products.find(p => p.id === Number(id));
export const searchProducts      = (q)   => {
  const lq = q.toLowerCase();
  return products.filter(p =>
    p.name.toLowerCase().includes(lq) ||
    p.brand.toLowerCase().includes(lq) ||
    p.category.toLowerCase().includes(lq)
  );
};

export const categories = [
  { key: 'men',    label: 'Men',    emoji: '👟', desc: 'Formal, casual & sport' },
  { key: 'women',  label: 'Women',  emoji: '👠', desc: 'Heels, flats & runners' },
  { key: 'sports', label: 'Sports', emoji: '🏃', desc: 'Performance footwear'   },
  { key: 'casual', label: 'Casual', emoji: '🥿', desc: 'Everyday comfort'       },
];

export const testimonials = [
  { id: 1, name: "Riya Sharma",  rating: 5, avatar: "RS",
    text: "Absolutely love my Nike Joyrides! Delivered in 2 days and the quality is amazing. Will definitely order again." },
  { id: 2, name: "Arjun Menon",  rating: 5, avatar: "AM",
    text: "Great collection of men's shoes. The New Balance 327 fits perfectly and looks super premium for the price." },
  { id: 3, name: "Priya Nair",   rating: 4, avatar: "PN",
    text: "Fantastic prices and fast shipping. The Mango court shoes are exactly as pictured! Highly recommend MJ Shoes." },
];
