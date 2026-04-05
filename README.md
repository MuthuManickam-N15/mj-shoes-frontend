# MJ Shoes — Frontend

A full-stack e-commerce website for shoes. **Phase 3: Frontend** (React + Vite + Tailwind CSS)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ ([nodejs.org](https://nodejs.org))
- Git ([git-scm.com](https://git-scm.com))

### Setup Steps

```bash
# 1. Clone repo
git clone https://github.com/YOUR_USERNAME/mj-shoes-frontend.git
cd mj-shoes-frontend

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```
Open http://localhost:5173

### Build for production
```bash
npm run build
npm run preview
```

## 📁 Folder Structure
```
src/
├── assets/images/      ← Shoe images (men / women / sports / casual)
├── components/         ← Reusable: Navbar, Footer, ProductCard, CartItem, Toast
├── context/            ← CartContext, AuthContext (useState + localStorage)
├── pages/              ← Home, Products, ProductDetail, Cart, Checkout, Login, Register
├── services/           ← productService.js, authService.js (Phase 5: real API calls)
└── utils/              ← productData.js (18 products), helpers.js
```

## 🎨 Design System
| Token       | Value     |
|-------------|-----------|
| Primary     | `#111111` |
| Accent      | `#FF6800` |
| Text Dark   | `#333333` |
| Text Gray   | `#666666` |
| Border      | `#E5E5E5` |
| Font Heading| Poppins   |
| Font Body   | Inter     |

## 📦 Pages Built
| Page             | Route              | Status |
|------------------|--------------------|--------|
| Home             | `/`                | ✅     |
| Product Listing  | `/products`        | ✅     |
| Product Detail   | `/products/:id`    | ✅     |
| Cart             | `/cart`            | ✅     |
| Checkout         | `/checkout`        | ✅     |
| Login            | `/login`           | ✅     |
| Register         | `/register`        | ✅     |
| Order Confirm    | `/order-success`   | ✅     |

## 🔌 Connecting to Backend (Phase 5)
1. Set `VITE_API_URL=http://localhost:8000` in `.env`
2. In `src/services/productService.js` — uncomment the `fetch()` blocks
3. In `src/services/authService.js` — uncomment the `fetch()` blocks
4. In `src/context/AuthContext.jsx` — call `loginApi()` and `registerApi()` from services

## 🌿 Git Branch Strategy
```
main         ← production only
└── develop  ← active development
    ├── feature/homepage
    ├── feature/product-listing
    ├── feature/cart
    ├── feature/checkout
    └── feature/auth
```

## 🚀 Deploy (Free)
- **Frontend:** [Netlify](https://netlify.com) — drag & drop `dist/` folder after `npm run build`
- **Backend (Phase 5):** [Render.com](https://render.com) free tier
- **Database (Phase 5):** [Supabase](https://supabase.com) free PostgreSQL

## ✅ Features
- [x] Responsive mobile-first design
- [x] Product listing with filters (category, price, size, brand, rating)
- [x] Live search in navbar
- [x] Cart with quantity controls + localStorage persistence
- [x] Checkout with address form + payment selection
- [x] Login / Register (mock auth, ready for JWT)
- [x] Add to cart toast notifications
- [x] Skeleton loading states
- [x] 404 page

## 🛣️ Roadmap (Phase 2+)
- [ ] Real payment integration (Razorpay)
- [ ] Product reviews & ratings
- [ ] Wishlist / favourites
- [ ] Order history in profile
- [ ] Admin dashboard
- [ ] Email notifications

---
Built with ❤️ | React + Vite + Tailwind CSS
