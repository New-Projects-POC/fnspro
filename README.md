# Suresafety React App

## Quick Start
```bash
npm install
npm run dev      # → http://localhost:3000
npm run build    # → production build in /dist
```

## Routes
- `/` — Homepage
- `/products` — All product categories
- `/product-category/:slug` — Category page (e.g. `/product-category/body-protection`)
- `/product/:slug` — Product detail page
- `/contact` — Contact page

## Data
All product data is in `src/data/productsData.js` — 206 products across 20 categories.
To add products to any category, edit the `subcategories[].products[]` array for that category.
