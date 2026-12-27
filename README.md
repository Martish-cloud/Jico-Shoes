# JICO SHOES — Premium Footwear E-Commerce Storefront (Demo)

A complete, responsive React + TypeScript + Tailwind CSS (v3.4+) e-commerce storefront concept for **JICO SHOES**, designed around deep obsidian black (`#101010`), champagne gold (`#D4AF65`), warm ivory (`#F7F5F0`), crisp white (`#FFFFFF`), and charcoal typography (`#252525`).

> **Note:** This is a separate project independent of any other repository. All products, prices, sizes, availability badges, newsletter signups, contact submissions, and checkout orders are clearly identified **demo data** stored locally in browser `localStorage`.

---

## Pages Included

- `/` — Home page (cinematic dark hero with interactive pointer/drag tilt & scroll-linked motion, dynamic headline words, dual Men/Women editorial split, Featured Showcase, 10-family Category Showcase, New Arrivals, Atelier editorial banner, Best Sellers demo section)
- `/men` — Men’s collection with search, category family filter, price filter, EU size filter, sorting, and 60-style reference guide
- `/women` — Women’s collection with search, category family filter, price filter, EU size filter, sorting, and 50-style reference guide
- `/shop` — Full catalogue with department filter (`All` / `Men` / `Women`) and all search/filter/sort tools
- `/product/:slug` — Product detail page with image gallery, hover zoom, colour-linked imagery, size & quantity selectors, highlights/specs, wishlist toggle, and related items
- `/cart` — Full-page shopping bag view with quantity controls, subtotal, demo free-shipping progress, and summary
- `/wishlist` — Locally persisted saved wishlist
- `/checkout` — Non-transactional checkout demonstration (no real card collection or billing)
- `/about` — Brand identity, palette swatches, architecture pillars, and full style taxonomy
- `/contact` — Demo inquiry form, placeholder contact info, and interactive FAQ

---

## Pending Integrations (Manual Actions Needed Before Production)

### 1. Header.design Ready-Made Header (`src/components/JicoShoes.tsx`)

The previously provided URL returned `HTTP 404 Not Found` (`This link is no longer valid`). Per project requirements, a homemade replacement was **not** disguised as the Header.design component. Instead, `src/components/HeaderSlot.tsx` provides a clearly labelled temporary utility navigation bar so routing, search, wishlist, and bag work seamlessly.

Once you obtain a valid footwear `.tsx` source from Header.design:
1. Save the file unmodified as `src/components/JicoShoes.tsx`.
2. Open `src/components/HeaderSlot.tsx` and wire in `import JicoShoes from './JicoShoes';`.

### 2. Node.js LTS & Build Verification

Run after installing Node.js LTS (and confirming `node -v` and `npm -v` work on `PATH`):

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

### 3. Product Data & Real Photography

- All demo products live in one centralized file: `src/data/products.ts`
- All category families live in: `src/data/categories.ts`
- Replace studio images inside `public/images/` and update the `images` array in `src/data/products.ts`
- Hero interactive 3D tilt (`src/components/HeroShowcase.tsx`) uses high-resolution photography with honest labelling; swap in a `<model-viewer>` / Three.js `.glb` model whenever a 3D shoe file is available.

### 4. GitHub Push

Local Git is initialized on branch `main` with `origin` pointing to `https://github.com/Martish-cloud/Jico-Shoes.git`. No commit or push has been made yet so untested/incomplete code is never pushed. After verifying `npm install`, `npm run build`, and Header.design integration:

```bash
git add .
git commit -m "feat: build JICO SHOES premium footwear e-commerce platform"
git push -u origin main
```
