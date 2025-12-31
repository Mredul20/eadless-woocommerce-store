# Headless WooCommerce Store

A modern, high-performance e-commerce storefront built with Next.js 15 and WooCommerce REST API.

## 🚀 Features

- ✅ **Product Catalog** - Browse products with images, prices, and descriptions
- ✅ **Product Details** - Individual product pages with full specifications
- ✅ **Shopping Cart** - Add, update, and remove items with real-time updates
- ✅ **Persistent Cart** - Cart state saved to localStorage
- ✅ **Checkout Integration** - Seamless redirect to WooCommerce checkout
- ✅ **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- ✅ **SEO Optimized** - Server-side rendering for better search rankings
- ✅ **Fast Performance** - Next.js optimization and caching

## 🛠️ Tech Stack

### Frontend
- **Next.js 15+** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **React Context** - State management

### Backend
- **WordPress** - Content management
- **WooCommerce** - E-commerce platform
- **WooCommerce REST API** - Data fetching

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- WordPress with WooCommerce installed
- WooCommerce REST API credentials

## 🏃 Getting Started

### 1. Clone and Install

```bash
cd frontend
npm install
```

### 2. Configure Environment Variables

Create `.env.local` in the `frontend` directory:

```bash
NEXT_PUBLIC_WORDPRESS_URL=http://ecom-test.local
WC_CONSUMER_KEY=ck_your_consumer_key
WC_CONSUMER_SECRET=cs_your_consumer_secret
```

### 3. Generate WooCommerce API Keys

1. Go to WordPress Admin → WooCommerce → Settings → Advanced → REST API
2. Click "Add key"
3. Set permissions to "Read/Write"
4. Copy the Consumer Key and Consumer Secret

### 4. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/                    # Next.js pages
│   │   ├── page.tsx           # Homepage (product listing)
│   │   ├── cart/              # Shopping cart
│   │   ├── checkout/          # Checkout redirect
│   │   └── products/[slug]/   # Product details
│   ├── components/            # Reusable components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── ProductCard.tsx
│   │   └── AddToCartButton.tsx
│   ├── contexts/              # React Context
│   │   └── CartContext.tsx    # Cart state
│   └── lib/                   # Utilities
│       ├── woocommerce.ts     # API client
│       └── products.ts        # Product functions
├── .env.local                 # Environment variables
├── next.config.ts             # Next.js config
└── package.json
```

## 🎨 Design

The frontend design matches the original WooCommerce theme with:
- Pure black and white color scheme
- Clean, minimalist layout
- Pill-shaped buttons
- Responsive grid layout
- Sale badges (rectangular on shop, circular on product pages)

## 🛒 How It Works

### Product Display
1. Next.js fetches products from WooCommerce REST API
2. Products are displayed in a responsive grid
3. Server-side rendering for fast initial load

### Shopping Cart
1. Cart state managed with React Context
2. Cart persists to localStorage
3. Real-time updates across all pages
4. Cart count badge in header

### Checkout
1. User clicks "Proceed to checkout"
2. Cart items transferred to WooCommerce via URL parameters
3. User redirected to WooCommerce checkout
4. Payment processed by WooCommerce

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel login
vercel
```

Add environment variables in Vercel dashboard.

### Other Platforms

```bash
npm run build
npm start
```

See [deployment_guide.md](file:///home/mredul/.gemini/antigravity/brain/2329bcea-c304-49c9-923c-96d3e15b09e2/deployment_guide.md) for detailed instructions.

## 📚 Documentation

- [Walkthrough](file:///home/mredul/.gemini/antigravity/brain/2329bcea-c304-49c9-923c-96d3e15b09e2/walkthrough.md) - Complete feature overview
- [Deployment Guide](file:///home/mredul/.gemini/antigravity/brain/2329bcea-c304-49c9-923c-96d3e15b09e2/deployment_guide.md) - Production deployment
- [Quick Reference](file:///home/mredul/.gemini/antigravity/brain/2329bcea-c304-49c9-923c-96d3e15b09e2/quick_reference.md) - Common tasks and commands

## 🔧 Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

### Adding Features

See [quick_reference.md](file:///home/mredul/.gemini/antigravity/brain/2329bcea-c304-49c9-923c-96d3e15b09e2/quick_reference.md) for common development tasks.

## 🐛 Troubleshooting

### Images Not Loading
- Check `remotePatterns` in `next.config.ts`
- Verify WordPress URL in `.env.local`

### Cart Not Persisting
- Check browser localStorage is enabled
- Verify CartProvider wraps the app

### API Errors
- Verify WooCommerce API credentials
- Check WordPress REST API is enabled

## 🎯 Future Enhancements

- [ ] Product search functionality
- [ ] Category filtering
- [ ] User authentication
- [ ] Order history
- [ ] Product reviews
- [ ] Wishlist
- [ ] Related products
- [ ] Multi-currency support

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Support

For issues and questions:
- Check the documentation files
- Review WooCommerce REST API docs
- Check Next.js documentation

## ✨ Credits

Built with:
- [Next.js](https://nextjs.org/)
- [WooCommerce](https://woocommerce.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)

---

**Happy selling! 🛍️**
