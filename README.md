# JICO SHOES 2.0 — Cinematic 3D Footwear E-Commerce Storefront

A complete, responsive React + TypeScript + Tailwind CSS (v3.4+) storefront powered by **Three.js WebGL 2 PBR rendering**, **GSAP ScrollTrigger choreography**, and a bespoke **kinetic typography engine**.

- **Live Deployment:** https://jicoshoes.zynova.co.in/ (Vercel auto-deploy from `main`)
- **Repository:** https://github.com/Martish-cloud/Jico-Shoes

> **Note:** All product names, prices, stock badges, newsletter captures, contact submissions, and checkout orders are clearly identified **demo data** stored locally in browser `localStorage`. Zero ZYNOVA files are modified.

---

## What's New in 2.0

1. **True WebGL 3D Sneaker Hero (`src/components/Shoe3DCanvas.tsx`)**
   - Loads the genuine binary glTF asset `public/models/MaterialsVariantsShoe.glb` (7.47 MB, **CC BY 4.0**, © 2021 Shopify via Khronos `glTF-Sample-Assets`).
   - Native **`KHR_materials_variants`** live PBR finish switcher: **Midnight**, **Street**, and **Beach**.
   - Studio `RoomEnvironment` PBR reflections, ACES Filmic tone mapping, warm champagne key/rim lighting, soft shadow catcher, ambient champagne motes, damped 360° `OrbitControls` (zoom disabled so scrolling stays natural), live byte-percentage loader, offscreen/hidden-tab pause, optional **FPS meter toggle**, and automatic WebGL fallback.
   - Scroll-controlled 3D turntable rotation driven by **GSAP ScrollTrigger** via mutable ref (zero React re-renders per frame).

2. **Kinetic Typography Engine (`src/components/KineticText.tsx`)**
   - Character-by-character reveals (`chars`), word-by-word masked staggers (`words`), typewriter index labels (`typewriter`), clip-path curtain reveals (`mask`), and optical blur-to-sharp transitions (`blur`).
   - Fully accessible (`aria-label`) and degrades instantly under `prefers-reduced-motion`.

3. **3D Perspective Depth Product Cards (`src/components/ProductCard.tsx`)**
   - True `preserve-3d` Z-depth separation (media, badges, metadata), cursor-following champagne specular sheen, colour-swatch crossfade, hover EU size selector, heart pop feedback, and mobile touch controls.

4. **9-Scene Cinematic Scroll Storytelling (`src/pages/HomePage.tsx`)**
   - True 3D Hero → Oversized Parallax Manifesto (`ATELIER`) → Dual Collection Portals → Immersive Dark `FeaturedSpotlight` → Scroll-linked `HorizontalShowcase` reel → 10-Family Category Matrix → 3D Card Grid → Parallax Dark Craftsmanship Atelier Scene → Best Sellers (Demo).

5. **Product Detail 3D Toggle & Vercel SPA Routing**
   - `Aurum Obsidian Sneaker` (`/product/aurum-obsidian-sneaker`) includes a live **Interactive 3D** gallery mode with `midnight` / `street` / `beach` finish switching.
   - `vercel.json` configures SPA rewrites and immutable cache headers for `/models/*` and `/images/*`.

---

## 3D Model Attribution

See [public/models/ATTRIBUTION.md](public/models/ATTRIBUTION.md).
- **`MaterialsVariantsShoe.glb`** — © 2021 Shopify, licensed under **CC BY 4.0** (https://creativecommons.org/licenses/by/4.0/).

---

## Local Development

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

*(Pending optional integration: drop a valid footwear Header.design `.tsx` file at `src/components/JicoShoes.tsx` and wire it in `src/components/HeaderSlot.tsx`.)*
