import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { HeroShowcase } from '../components/HeroShowcase';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { MENS_CATEGORIES, WOMENS_CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';

const STANDARDS = [
  {
    icon: Layers,
    title: 'Modular Catalogue',
    text: 'Centralized product data file designed to swap sample styles for real inventory in minutes.',
  },
  {
    icon: Sparkles,
    title: 'Curated Silhouettes',
    text: 'Men’s and Women’s taxonomy guided by classic formal, casual, athletic, and evening styles.',
  },
  {
    icon: Truck,
    title: 'Demo Checkout Flow',
    text: 'Working bag, size selection, wishlist persistence, and demo order summary with zero live charges.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Demo Data',
    text: 'No fabricated reviews, fake stock counters, or invented brand history claims.',
  },
];

export const HomePage: React.FC = () => {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8);
  const newArrivals = PRODUCTS.filter((p) => p.newArrival).slice(0, 4);
  const bestSellersDemo = PRODUCTS.filter((p) => p.bestSellerDemo).slice(0, 4);

  return (
    <div className="bg-ivory">
      {/* 1. Cinematic Hero with Interactive 3D Studio Tilt */}
      <HeroShowcase />

      {/* 2. Dual Editorial Split — Men & Women */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-champagne-muted font-medium">
                Two Worlds · One Signature
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-obsidian mt-1">
                Explore Collections
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-obsidian hover:text-champagne-dark transition-colors"
            >
              View All Sample Styles
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <Reveal delay={1}>
            <Link
              to="/men"
              className="group relative block aspect-[16/11] rounded-2xl overflow-hidden bg-obsidian shadow-card"
            >
              <img
                src="/images/hero-oxford.jpg"
                alt="JICO SHOES Men’s Collection — burnished Oxford dress shoe"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 text-ivory flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-champagne">
                    60 Reference Styles · 5 Families
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl mt-1">Men’s Collection</h3>
                  <p className="text-xs text-ivory/75 mt-1.5 max-w-xs">
                    Oxfords, derbies, monk straps, loafers, Chelsea boots, hikers &amp; sneakers.
                  </p>
                </div>
                <span className="w-11 h-11 rounded-full border border-champagne/60 flex items-center justify-center text-champagne group-hover:bg-champagne group-hover:text-obsidian transition-colors shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={2}>
            <Link
              to="/women"
              className="group relative block aspect-[16/11] rounded-2xl overflow-hidden bg-obsidian shadow-card"
            >
              <img
                src="/images/hero-stiletto.jpg"
                alt="JICO SHOES Women’s Collection — obsidian & champagne stiletto"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 text-ivory flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-champagne">
                    50 Reference Styles · 5 Families
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl mt-1">Women’s Collection</h3>
                  <p className="text-xs text-ivory/75 mt-1.5 max-w-xs">
                    Stilettos, pumps, block heels, wedges, espadrilles, sneakers, flats &amp; loafers.
                  </p>
                </div>
                <span className="w-11 h-11 rounded-full border border-champagne/60 flex items-center justify-center text-champagne group-hover:bg-champagne group-hover:text-obsidian transition-colors shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 3. Featured Product Showcase */}
      <section className="bg-white border-y border-stonebg py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-champagne-muted font-medium">
                  Curated Highlights · Sample Data
                </p>
                <h2 className="font-display text-4xl sm:text-5xl text-obsidian mt-1">
                  Featured Showcase
                </h2>
              </div>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-obsidian hover:text-champagne-dark"
              >
                Shop All ({PRODUCTS.length} Samples)
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {featuredProducts.map((product, idx) => (
              <Reveal key={product.id} delay={((idx % 4) + 1) as 1 | 2 | 3 | 4}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Category Showcase (All 10 Reference Families) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.28em] text-champagne-muted font-medium">
              Complete Style Taxonomy
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-obsidian mt-1">
              Shop By Category
            </h2>
            <p className="text-sm text-charcoal/70 mt-3 leading-relaxed">
              Organized directly from the JICO SHOES men’s and women’s reference catalogues.
              Select any silhouette family to filter the sample collection.
            </p>
          </div>
        </Reveal>

        <div className="space-y-10">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-2xl text-obsidian">Men’s Families</h3>
              <Link to="/men" className="text-[11px] uppercase tracking-[0.2em] text-champagne-dark hover:text-obsidian">
                Browse Men →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {MENS_CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/men?category=${encodeURIComponent(cat.group)}`}
                  className="group bg-white rounded-xl border border-stonebg overflow-hidden hover:border-champagne transition-all duration-300 hover:shadow-card"
                >
                  <div className="aspect-[4/3] bg-ivory overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.label}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3.5">
                    <p className="font-display text-lg text-obsidian leading-tight group-hover:text-champagne-dark">
                      {cat.label}
                    </p>
                    <p className="text-[10px] text-charcoal/55 mt-0.5">
                      {cat.styles.length} reference styles
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-2xl text-obsidian">Women’s Families</h3>
              <Link to="/women" className="text-[11px] uppercase tracking-[0.2em] text-champagne-dark hover:text-obsidian">
                Browse Women →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {WOMENS_CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/women?category=${encodeURIComponent(cat.group)}`}
                  className="group bg-white rounded-xl border border-stonebg overflow-hidden hover:border-champagne transition-all duration-300 hover:shadow-card"
                >
                  <div className="aspect-[4/3] bg-ivory overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.label}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3.5">
                    <p className="font-display text-lg text-obsidian leading-tight group-hover:text-champagne-dark">
                      {cat.label}
                    </p>
                    <p className="text-[10px] text-charcoal/55 mt-0.5">
                      {cat.styles.length} reference styles
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Dark Atelier Editorial Banner */}
      <section className="bg-obsidian text-ivory relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-10 bg-champagne" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-champagne">
                Design Direction
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl xl:text-6xl leading-[1.04]">
              Black &amp; Champagne Discipline,{' '}
              <span className="italic text-champagne">Ivory Ease.</span>
            </h2>
            <p className="text-sm sm:text-base text-ivory/70 leading-relaxed max-w-lg">
              Every detail of the JICO SHOES storefront balances cinematic editorial drama with
              frictionless e-commerce discovery — crafted so real SKUs, studio photography,
              and live payment providers drop right in whenever you launch.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="bg-champagne text-obsidian px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-champagne-light transition-colors"
              >
                Explore the Brand Story
              </Link>
              <Link
                to="/contact"
                className="border border-ivory/25 text-ivory px-6 py-3 text-xs uppercase tracking-[0.2em] hover:border-champagne hover:text-champagne transition-colors"
              >
                Contact Atelier
              </Link>
            </div>
          </Reveal>

          <Reveal delay={2} className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-champagne/25 shadow-luxury aspect-[16/10] bg-charcoal">
              <img
                src="/images/editorial-atelier.jpg"
                alt="JICO SHOES luxury footwear atelier craftsmanship concept"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-champagne-muted font-medium">
                Fresh Additions · Sample Catalogue
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-obsidian mt-1">
                New Arrivals
              </h2>
            </div>
            <Link
              to="/shop?filter=new"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-obsidian hover:text-champagne-dark"
            >
              See All New Samples
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {newArrivals.map((product, idx) => (
            <Reveal key={product.id} delay={((idx % 4) + 1) as 1 | 2 | 3 | 4}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 7. Best Sellers (Clearly Identified Demo Data) */}
      <section className="bg-stonebg/55 border-y border-stonebg py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-champagne-muted font-medium">
                  Illustrative Selection · Demo Data Only
                </p>
                <h2 className="font-display text-4xl sm:text-5xl text-obsidian mt-1">
                  Best Sellers <span className="text-xl sm:text-2xl italic text-charcoal/55">(Demo)</span>
                </h2>
              </div>
              <span className="text-[11px] text-charcoal/65 border border-charcoal/15 bg-white px-3 py-1.5 rounded-full">
                Marked as demo picks until real sales data is connected
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {bestSellersDemo.map((product, idx) => (
              <Reveal key={product.id} delay={((idx % 4) + 1) as 1 | 2 | 3 | 4}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Standards / Storefront Capabilities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STANDARDS.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="bg-white border border-stonebg rounded-xl p-6 space-y-3"
            >
              <div className="w-10 h-10 rounded-full bg-obsidian text-champagne flex items-center justify-center">
                <Icon className="w-4 h-4" />
              </div>
              <h3 className="font-display text-2xl text-obsidian">{title}</h3>
              <p className="text-xs text-charcoal/70 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
