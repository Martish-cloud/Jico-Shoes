import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Layers, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { HeroShowcase } from '../components/HeroShowcase';
import { FeaturedSpotlight } from '../components/FeaturedSpotlight';
import { HorizontalShowcase } from '../components/HorizontalShowcase';
import { KineticText } from '../components/KineticText';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { MENS_CATEGORIES, WOMENS_CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';

gsap.registerPlugin(ScrollTrigger);

const STANDARDS = [
  {
    icon: Sparkles,
    title: 'True WebGL 3D',
    text: 'Interactive CC BY 4.0 Shopify GLB sneaker with live PBR material switching and ScrollTrigger rotation.',
  },
  {
    icon: Layers,
    title: 'Modular Catalogue',
    text: 'Centralized TypeScript catalogue built to swap sample styles for real SKUs in minutes.',
  },
  {
    icon: Truck,
    title: 'Full Shopping Flow',
    text: 'Working search, filters, size selection, bag, wishlist persistence, and demo checkout with zero live billing.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest Demo Data',
    text: 'Zero fabricated customer reviews, fake live stock counters, or invented business claims.',
  },
];

export const HomePage: React.FC = () => {
  const manifestoRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const atelierRef = useRef<HTMLElement>(null);
  const atelierImgRef = useRef<HTMLImageElement>(null);

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8);
  const newArrivals = PRODUCTS.filter((p) => p.newArrival || p.featured).slice(0, 8);
  const bestSellersDemo = PRODUCTS.filter((p) => p.bestSellerDemo).slice(0, 4);

  // Subtle GSAP parallax scenes (natural scrolling, never hijacked)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (manifestoRef.current && watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: manifestoRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        );
      }

      if (atelierRef.current && atelierImgRef.current) {
        gsap.fromTo(
          atelierImgRef.current,
          { yPercent: -8, scale: 1.12 },
          {
            yPercent: 8,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: atelierRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-cream">
      {/* SCENE 01: True WebGL 3D Hero Showcase */}
      <HeroShowcase />

      {/* SCENE 02: Oversized Kinetic Editorial Manifesto */}
      <section
        id="atelier-manifesto"
        ref={manifestoRef}
        className="relative bg-cream overflow-hidden py-20 sm:py-28 border-b border-cream-dark"
      >
        <div
          ref={watermarkRef}
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center whitespace-nowrap"
        >
          <span className="font-display text-[17vw] font-semibold uppercase tracking-[0.1em] text-stroke-burgundy leading-none">
            ATELIER
          </span>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-forest font-bold">
            01 // JICO SHOES Manifesto
          </p>
          <KineticText
            as="h2"
            mode="words"
            staggerMs={55}
            text="Footwear engineered at the intersection of sculptural craft, motion, and everyday poise."
            className="font-display text-3xl sm:text-5xl lg:text-[58px] text-burgundy leading-[1.08]"
          />
          <KineticText
            as="p"
            mode="blur"
            delayMs={260}
            text="Every silhouette at JICO SHOES pairs heritage burgundy and forest-green discipline with warm cream ease and interactive depth — designed so every step feels considered."
            className="text-sm sm:text-base text-charcoal/75 max-w-2xl mx-auto leading-relaxed"
          />

          <div className="pt-6 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl mx-auto border-t border-burgundy/15">
            <div>
              <p className="font-display text-3xl sm:text-4xl text-burgundy font-semibold">110</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-forest mt-1">
                Ref. Styles Mapped
              </p>
            </div>
            <div>
              <p className="font-display text-3xl sm:text-4xl text-forest font-semibold">03</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-burgundy mt-1">
                Live 3D Finishes
              </p>
            </div>
            <div>
              <p className="font-display text-3xl sm:text-4xl text-burgundy font-semibold">10</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-forest mt-1">
                Category Families
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 03: Dual Cinematic Collection Portals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-forest font-bold">
              02 // Departments
            </p>
            <KineticText
              as="h2"
              mode="chars"
              staggerMs={24}
              text="Explore Collections"
              className="font-display text-4xl sm:text-6xl text-burgundy mt-1"
            />
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-forest hover:text-burgundy transition-colors"
          >
            View All Sample Styles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <Reveal delay={1}>
            <Link
              to="/men"
              className="group perspective-stage block rounded-2xl overflow-hidden bg-forest-deep shadow-luxury"
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <img
                  src="/images/hero-oxford.jpg"
                  alt="JICO SHOES Men’s Collection — burnished Oxford dress shoe"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/40 to-transparent" />
                <span className="absolute top-5 left-6 font-mono text-[10px] uppercase tracking-[0.26em] text-sage">
                  Department 01
                </span>
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 text-cream flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-champagne-light">
                      60 Reference Styles · 5 Families
                    </p>
                    <h3 className="font-display text-4xl sm:text-5xl mt-1 group-hover:text-champagne-light transition-colors">
                      Men’s Collection
                    </h3>
                    <p className="text-xs text-cream/80 mt-2 max-w-xs leading-relaxed">
                      Oxfords, derbies, brogues, loafers, Chelsea boots, hikers &amp; sneakers.
                    </p>
                  </div>
                  <span className="w-12 h-12 rounded-full border border-champagne/80 flex items-center justify-center text-champagne-light group-hover:bg-forest group-hover:text-cream transition-all duration-300 group-hover:scale-110 shrink-0">
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={2}>
            <Link
              to="/women"
              className="group perspective-stage block rounded-2xl overflow-hidden bg-burgundy-deep shadow-luxury"
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <img
                  src="/images/hero-stiletto.jpg"
                  alt="JICO SHOES Women’s Collection — obsidian & champagne stiletto"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep via-burgundy-deep/40 to-transparent" />
                <span className="absolute top-5 left-6 font-mono text-[10px] uppercase tracking-[0.26em] text-champagne-light">
                  Department 02
                </span>
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 text-cream flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-champagne-light">
                      50 Reference Styles · 5 Families
                    </p>
                    <h3 className="font-display text-4xl sm:text-5xl mt-1 group-hover:text-champagne-light transition-colors">
                      Women’s Collection
                    </h3>
                    <p className="text-xs text-cream/80 mt-2 max-w-xs leading-relaxed">
                      Stilettos, pumps, block heels, wedges, espadrilles, sneakers &amp; flats.
                    </p>
                  </div>
                  <span className="w-12 h-12 rounded-full border border-champagne/80 flex items-center justify-center text-champagne-light group-hover:bg-burgundy group-hover:text-cream transition-all duration-300 group-hover:scale-110 shrink-0">
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SCENE 04: Heritage Burgundy Featured Collection Spotlight */}
      <FeaturedSpotlight />

      {/* SCENE 05: Scroll-Linked Horizontal Showcase Reel */}
      <HorizontalShowcase products={newArrivals} />

      {/* SCENE 06: Complete 10-Family Category Matrix */}
      <section className="bg-ivory py-20 sm:py-24 border-b border-cream-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-forest font-bold">
              05 // Style Taxonomy
            </p>
            <KineticText
              as="h2"
              mode="mask"
              text="Shop By Category"
              className="font-display text-4xl sm:text-6xl text-burgundy mt-1"
            />
            <KineticText
              as="p"
              mode="blur"
              delayMs={180}
              text="Structured directly around the JICO SHOES men’s and women’s reference catalogues. Select any family to filter the interactive storefront."
              className="text-sm text-charcoal/70 mt-3 leading-relaxed"
            />
          </div>

          <div className="space-y-12">
            <div>
              <div className="flex items-center justify-between mb-5 border-b border-forest/20 pb-2">
                <h3 className="font-display text-3xl text-forest font-semibold">Men’s Families</h3>
                <Link
                  to="/men"
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-forest hover:text-burgundy font-bold"
                >
                  Browse Men →
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {MENS_CATEGORIES.map((cat, idx) => (
                  <Reveal key={cat.id} delay={((idx % 4) + 1) as 1 | 2 | 3 | 4}>
                    <Link
                      to={`/men?category=${encodeURIComponent(cat.group)}`}
                      className="group block bg-cream/65 rounded-xl border border-cream-dark overflow-hidden hover:border-forest transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card"
                    >
                      <div className="aspect-[4/3] bg-cream overflow-hidden">
                        <img
                          src={cat.image}
                          alt={cat.label}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>
                      <div className="p-3.5">
                        <p className="font-display text-lg font-semibold text-charcoal leading-tight group-hover:text-forest transition-colors">
                          {cat.label}
                        </p>
                        <span className="inline-block mt-1.5 bg-sage text-forest-dark font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-sm">
                          {cat.styles.length} ref. styles
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-5 border-b border-burgundy/20 pb-2">
                <h3 className="font-display text-3xl text-burgundy font-semibold">Women’s Families</h3>
                <Link
                  to="/women"
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-burgundy hover:text-forest font-bold"
                >
                  Browse Women →
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {WOMENS_CATEGORIES.map((cat, idx) => (
                  <Reveal key={cat.id} delay={((idx % 4) + 1) as 1 | 2 | 3 | 4}>
                    <Link
                      to={`/women?category=${encodeURIComponent(cat.group)}`}
                      className="group block bg-cream/65 rounded-xl border border-cream-dark overflow-hidden hover:border-burgundy transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card"
                    >
                      <div className="aspect-[4/3] bg-cream overflow-hidden">
                        <img
                          src={cat.image}
                          alt={cat.label}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>
                      <div className="p-3.5">
                        <p className="font-display text-lg font-semibold text-charcoal leading-tight group-hover:text-burgundy transition-colors">
                          {cat.label}
                        </p>
                        <span className="inline-block mt-1.5 bg-burgundy/10 text-burgundy font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-sm">
                          {cat.styles.length} ref. styles
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 07: Curated 3D Perspective Product Grid */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-forest font-bold">
                06 // Interactive 3D Depth Cards · Sample Data
              </p>
              <KineticText
                as="h2"
                mode="words"
                text="Featured Showcase"
                className="font-display text-4xl sm:text-5xl text-burgundy mt-1"
              />
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-burgundy hover:text-forest"
            >
              Shop All ({PRODUCTS.length} Samples)
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, idx) => (
              <Reveal key={product.id} delay={((idx % 4) + 1) as 1 | 2 | 3 | 4}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 08: Full-Bleed Parallax Forest Green Atelier Scene */}
      <section
        ref={atelierRef}
        className="relative atelier-forest-stage text-cream overflow-hidden min-h-[540px] flex items-center"
      >
        <img
          ref={atelierImgRef}
          src="/images/editorial-atelier.jpg"
          alt="JICO SHOES bespoke leather atelier table with wooden last and brass eyelets"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-luminosity will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/95 via-forest-deep/75 to-forest-deep/35" />

        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-champagne-light">
              07 // Craftsmanship &amp; Direction
            </p>
            <KineticText
              as="h2"
              mode="chars"
              staggerMs={20}
              text="Sculpted Lighting. Heritage Palette."
              className="font-display text-4xl sm:text-6xl leading-[1.03] text-cream"
            />
            <KineticText
              as="p"
              mode="blur"
              delayMs={240}
              text="From real-time ACES Filmic WebGL reflections in the hero to modular TypeScript product data under the hood, every layer of JICO SHOES balances heritage Burgundy, Forest Green, and Cream poise with effortless shopping clarity."
              className="text-sm sm:text-base text-cream/80 max-w-xl leading-relaxed"
            />
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="bg-burgundy border border-champagne/40 text-cream px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-burgundy-light transition-colors shadow-burgundy"
              >
                About JICO SHOES
              </Link>
              <Link
                to="/contact"
                className="bg-cream text-forest-dark px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-ivory transition-colors"
              >
                Contact JICO SHOES
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 09: Best Sellers (Clearly Identified Demo Data) */}
      <section className="bg-ivory border-b border-cream-dark py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-forest font-bold">
                08 // Illustrative Selection · Demo Data Only
              </p>
              <KineticText
                as="h2"
                mode="mask"
                text="Best Sellers (Demo)"
                className="font-display text-4xl sm:text-5xl text-burgundy mt-1"
              />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-forest-dark border border-forest/25 bg-sage px-3.5 py-1.5 rounded-full">
              Demo picks until live sales data connects
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellersDemo.map((product, idx) => (
              <Reveal key={product.id} delay={((idx % 4) + 1) as 1 | 2 | 3 | 4}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Storefront Capabilities Strip */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STANDARDS.map(({ icon: Icon, title, text }, idx) => (
            <Reveal key={title} delay={((idx % 4) + 1) as 1 | 2 | 3 | 4}>
              <div className="bg-ivory border border-cream-dark rounded-2xl p-6 h-full space-y-3 hover:border-burgundy/40 transition-colors">
                <div
                  className={
                    idx % 2 === 0
                      ? 'w-11 h-11 rounded-full bg-burgundy text-cream flex items-center justify-center shadow-burgundy'
                      : 'w-11 h-11 rounded-full bg-forest text-cream flex items-center justify-center shadow-forest'
                  }
                >
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-charcoal">{title}</h3>
                <p className="text-xs text-charcoal/70 leading-relaxed">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};
