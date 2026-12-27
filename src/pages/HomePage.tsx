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
    <div className="bg-ivory">
      {/* SCENE 01: True WebGL 3D Hero Showcase */}
      <HeroShowcase />

      {/* SCENE 02: Oversized Kinetic Editorial Manifesto */}
      <section
        id="atelier-manifesto"
        ref={manifestoRef}
        className="relative bg-ivory overflow-hidden py-20 sm:py-28 border-b border-stonebg"
      >
        <div
          ref={watermarkRef}
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center whitespace-nowrap"
        >
          <span className="font-display text-[19vw] font-semibold uppercase tracking-[0.1em] text-stroke-obsidian leading-none">
            ATELIER
          </span>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-champagne-muted">
            01 // House Manifesto
          </p>
          <KineticText
            as="h2"
            mode="words"
            staggerMs={55}
            text="Footwear engineered at the intersection of sculptural craft, motion, and everyday poise."
            className="font-display text-3xl sm:text-5xl lg:text-[58px] text-obsidian leading-[1.08]"
          />
          <KineticText
            as="p"
            mode="blur"
            delayMs={260}
            text="Every silhouette in the JICO SHOES showcase pairs restrained obsidian and champagne discipline with tactile interactive depth — designed so every step feels considered."
            className="text-sm sm:text-base text-charcoal/70 max-w-2xl mx-auto leading-relaxed"
          />

          <div className="pt-6 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl mx-auto border-t border-obsidian/10">
            <div>
              <p className="font-display text-3xl sm:text-4xl text-obsidian">110</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-charcoal/55 mt-1">
                Ref. Styles Mapped
              </p>
            </div>
            <div>
              <p className="font-display text-3xl sm:text-4xl text-obsidian">03</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-charcoal/55 mt-1">
                Live 3D Finishes
              </p>
            </div>
            <div>
              <p className="font-display text-3xl sm:text-4xl text-obsidian">10</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-charcoal/55 mt-1">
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
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-champagne-muted">
              02 // Departments
            </p>
            <KineticText
              as="h2"
              mode="chars"
              staggerMs={24}
              text="Explore Collections"
              className="font-display text-4xl sm:text-6xl text-obsidian mt-1"
            />
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-obsidian hover:text-champagne-dark transition-colors"
          >
            View All Sample Styles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <Reveal delay={1}>
            <Link
              to="/men"
              className="group perspective-stage block rounded-2xl overflow-hidden bg-obsidian shadow-luxury"
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <img
                  src="/images/hero-oxford.jpg"
                  alt="JICO SHOES Men’s Collection — burnished Oxford dress shoe"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/35 to-transparent" />
                <span className="absolute top-5 left-6 font-mono text-[10px] uppercase tracking-[0.26em] text-champagne">
                  Department 01
                </span>
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 text-ivory flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-champagne/85">
                      60 Reference Styles · 5 Families
                    </p>
                    <h3 className="font-display text-4xl sm:text-5xl mt-1 group-hover:text-champagne transition-colors">
                      Men’s Collection
                    </h3>
                    <p className="text-xs text-ivory/75 mt-2 max-w-xs leading-relaxed">
                      Oxfords, derbies, brogues, loafers, Chelsea boots, hikers &amp; sneakers.
                    </p>
                  </div>
                  <span className="w-12 h-12 rounded-full border border-champagne/70 flex items-center justify-center text-champagne group-hover:bg-champagne group-hover:text-obsidian transition-all duration-300 group-hover:scale-110 shrink-0">
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={2}>
            <Link
              to="/women"
              className="group perspective-stage block rounded-2xl overflow-hidden bg-obsidian shadow-luxury"
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <img
                  src="/images/hero-stiletto.jpg"
                  alt="JICO SHOES Women’s Collection — obsidian & champagne stiletto"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/35 to-transparent" />
                <span className="absolute top-5 left-6 font-mono text-[10px] uppercase tracking-[0.26em] text-champagne">
                  Department 02
                </span>
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 text-ivory flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-champagne/85">
                      50 Reference Styles · 5 Families
                    </p>
                    <h3 className="font-display text-4xl sm:text-5xl mt-1 group-hover:text-champagne transition-colors">
                      Women’s Collection
                    </h3>
                    <p className="text-xs text-ivory/75 mt-2 max-w-xs leading-relaxed">
                      Stilettos, pumps, block heels, wedges, espadrilles, sneakers &amp; flats.
                    </p>
                  </div>
                  <span className="w-12 h-12 rounded-full border border-champagne/70 flex items-center justify-center text-champagne group-hover:bg-champagne group-hover:text-obsidian transition-all duration-300 group-hover:scale-110 shrink-0">
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SCENE 04: Immersive Dark Featured Collection Spotlight */}
      <FeaturedSpotlight />

      {/* SCENE 05: Scroll-Linked Horizontal Showcase Reel */}
      <HorizontalShowcase products={newArrivals} />

      {/* SCENE 06: Complete 10-Family Category Matrix */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-champagne-muted">
            05 // Style Taxonomy
          </p>
          <KineticText
            as="h2"
            mode="mask"
            text="Shop By Category"
            className="font-display text-4xl sm:text-6xl text-obsidian mt-1"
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
            <div className="flex items-center justify-between mb-5 border-b border-stonebg pb-2">
              <h3 className="font-display text-3xl text-obsidian">Men’s Families</h3>
              <Link
                to="/men"
                className="font-mono text-[10px] uppercase tracking-[0.2em] text-champagne-dark hover:text-obsidian"
              >
                Browse Men →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {MENS_CATEGORIES.map((cat, idx) => (
                <Reveal key={cat.id} delay={((idx % 4) + 1) as 1 | 2 | 3 | 4}>
                  <Link
                    to={`/men?category=${encodeURIComponent(cat.group)}`}
                    className="group block bg-white rounded-xl border border-stonebg overflow-hidden hover:border-champagne transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-3d"
                  >
                    <div className="aspect-[4/3] bg-ivory overflow-hidden">
                      <img
                        src={cat.image}
                        alt={cat.label}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-3.5">
                      <p className="font-display text-lg text-obsidian leading-tight group-hover:text-champagne-dark transition-colors">
                        {cat.label}
                      </p>
                      <p className="font-mono text-[9px] uppercase tracking-wider text-charcoal/55 mt-1">
                        {cat.styles.length} ref. styles
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-5 border-b border-stonebg pb-2">
              <h3 className="font-display text-3xl text-obsidian">Women’s Families</h3>
              <Link
                to="/women"
                className="font-mono text-[10px] uppercase tracking-[0.2em] text-champagne-dark hover:text-obsidian"
              >
                Browse Women →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {WOMENS_CATEGORIES.map((cat, idx) => (
                <Reveal key={cat.id} delay={((idx % 4) + 1) as 1 | 2 | 3 | 4}>
                  <Link
                    to={`/women?category=${encodeURIComponent(cat.group)}`}
                    className="group block bg-white rounded-xl border border-stonebg overflow-hidden hover:border-champagne transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-3d"
                  >
                    <div className="aspect-[4/3] bg-ivory overflow-hidden">
                      <img
                        src={cat.image}
                        alt={cat.label}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-3.5">
                      <p className="font-display text-lg text-obsidian leading-tight group-hover:text-champagne-dark transition-colors">
                        {cat.label}
                      </p>
                      <p className="font-mono text-[9px] uppercase tracking-wider text-charcoal/55 mt-1">
                        {cat.styles.length} ref. styles
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 07: Curated 3D Perspective Product Grid */}
      <section className="bg-white border-y border-stonebg py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-champagne-muted">
                06 // Interactive 3D Depth Cards · Sample Data
              </p>
              <KineticText
                as="h2"
                mode="words"
                text="Featured Showcase"
                className="font-display text-4xl sm:text-5xl text-obsidian mt-1"
              />
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-obsidian hover:text-champagne-dark"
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

      {/* SCENE 08: Full-Bleed Parallax Dark Atelier Scene */}
      <section
        ref={atelierRef}
        className="relative bg-obsidian text-ivory overflow-hidden min-h-[540px] flex items-center"
      >
        <img
          ref={atelierImgRef}
          src="/images/editorial-atelier.jpg"
          alt="JICO SHOES bespoke leather atelier table with wooden last and brass eyelets"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-50 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian/35" />

        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-champagne">
              07 // Craftsmanship &amp; Direction
            </p>
            <KineticText
              as="h2"
              mode="chars"
              staggerMs={20}
              text="Sculpted Lighting. Honest Materials."
              className="font-display text-4xl sm:text-6xl leading-[1.03] text-ivory"
            />
            <KineticText
              as="p"
              mode="blur"
              delayMs={240}
              text="From real-time ACES Filmic WebGL reflections in the hero to modular TypeScript product data under the hood, every layer of JICO SHOES 2.0 is built for cinematic impact without compromising shopping clarity."
              className="text-sm sm:text-base text-ivory/75 max-w-xl leading-relaxed"
            />
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="bg-champagne text-obsidian px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-champagne-light transition-colors shadow-gold"
              >
                Explore Brand Story
              </Link>
              <Link
                to="/contact"
                className="border border-ivory/30 text-ivory px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] hover:border-champagne hover:text-champagne transition-colors"
              >
                Contact Atelier
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 09: Best Sellers (Clearly Identified Demo Data) */}
      <section className="bg-stonebg/55 border-b border-stonebg py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-champagne-muted">
                08 // Illustrative Selection · Demo Data Only
              </p>
              <KineticText
                as="h2"
                mode="mask"
                text="Best Sellers (Demo)"
                className="font-display text-4xl sm:text-5xl text-obsidian mt-1"
              />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-charcoal/65 border border-charcoal/15 bg-white px-3.5 py-1.5 rounded-full">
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STANDARDS.map(({ icon: Icon, title, text }, idx) => (
            <Reveal key={title} delay={((idx % 4) + 1) as 1 | 2 | 3 | 4}>
              <div className="bg-white border border-stonebg rounded-2xl p-6 h-full space-y-3 hover:border-champagne/60 transition-colors">
                <div className="w-11 h-11 rounded-full bg-obsidian text-champagne flex items-center justify-center shadow-gold">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-display text-2xl text-obsidian">{title}</h3>
                <p className="text-xs text-charcoal/70 leading-relaxed">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};
