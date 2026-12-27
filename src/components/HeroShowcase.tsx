import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Box,
  Image as ImageIcon,
  Pause,
  Play,
  Rotate3d,
  ShoppingBag,
} from 'lucide-react';
import { HERO_SHOWCASE_IDS, getProductById } from '../data/products';
import { useStore } from '../context/StoreContext';
import { useReducedMotion } from '../hooks/useReveal';
import { KineticText } from './KineticText';
import type { ShoeVariantName } from './Shoe3DCanvas';
import { cn, formatPrice } from '../utils/format';

gsap.registerPlugin(ScrollTrigger);

const LazyShoe3DCanvas = lazy(() => import('./Shoe3DCanvas'));

const HEADLINE_WORDS = ['YOUR STYLE.', 'THE FUTURE.', 'PRECISION.', 'PRESENCE.'];

const VARIANT_OPTIONS: Array<{
  id: ShoeVariantName;
  label: string;
  swatch: string;
  mood: string;
}> = [
  { id: 'midnight', label: 'Midnight', swatch: '#1F2937', mood: 'Obsidian Leather' },
  { id: 'street', label: 'Street', swatch: '#8B4513', mood: 'Urban Suede' },
  { id: 'beach', label: 'Beach', swatch: '#E2CFB0', mood: 'Warm Ivory' },
];

const MARQUEE_ITEMS = [
  'WebGL PBR 3D Showcase',
  'Oxfords & Derbies',
  'Penny & Bit Loafers',
  'Chelsea & Chukka Boots',
  'Minimalist Sneakers',
  'Performance Runners',
  'Stiletto Pumps',
  'Block-Heel Sandals',
  'Wedges & Espadrilles',
  'Ballet Flats',
];

export const HeroShowcase: React.FC = () => {
  const { addToCart, openCart } = useStore();
  const reducedMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef<number>(0);

  const showcaseProducts = useMemo(
    () =>
      HERO_SHOWCASE_IDS.map((id) => getProductById(id)).filter(
        (p): p is NonNullable<typeof p> => Boolean(p),
      ),
    [],
  );

  const [mode, setMode] = useState<'3d' | 'gallery'>('3d');
  const [variant, setVariant] = useState<ShoeVariantName>('midnight');
  const [autoRotate, setAutoRotate] = useState(true);
  const [showFps, setShowFps] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [scrollPercent, setScrollPercent] = useState(0);

  const activeProduct =
    mode === '3d' ? showcaseProducts[0] : showcaseProducts[galleryIndex];

  // Rotate editorial hero descriptor word gently
  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % HEADLINE_WORDS.length);
    }, 4600);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  // GSAP ScrollTrigger — smooth scroll-controlled 3D turntable rotation (never hijacks scrolling)
  useEffect(() => {
    if (reducedMotion) return;
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          setScrollPercent(Math.round(self.progress * 100));
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleQuickAdd = () => {
    if (!activeProduct) return;
    addToCart(
      activeProduct,
      activeProduct.sizes[2] ?? activeProduct.sizes[0],
      activeProduct.colors[0].name,
      1,
    );
    openCart();
  };

  if (!activeProduct) return null;

  return (
    <section
      ref={sectionRef}
      className="hero-burgundy-stage text-cream relative overflow-hidden min-h-[calc(100svh-72px)] flex flex-col justify-between"
    >
      {/* Subtle architectural hairline grid & studio dot grain */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #B99A62 1px, transparent 1px), linear-gradient(to bottom, #B99A62 1px, transparent 1px)',
          backgroundSize: '96px 96px',
        }}
      />
      <div className="studio-grain absolute inset-0 opacity-20 pointer-events-none" />

      {/* Monumental background watermark typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center overflow-hidden"
      >
        <span className="font-display text-[17vw] font-semibold uppercase leading-none tracking-[0.09em] text-stroke-cream whitespace-nowrap">
          JICO SHOES
        </span>
      </div>

      {/* Main Stage Grid */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-6 relative z-10 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center w-full">
          {/* Left: Editorial Kinetic Typography */}
          <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
            {/* Step 1: Brand Intro Typewriter */}
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-champagne shrink-0" />
              <KineticText
                as="span"
                mode="typewriter"
                immediate
                staggerMs={26}
                text="JICO SHOES // HERITAGE EDITION"
                className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-champagne-light"
              />
            </div>

            {/* Step 2: Character-by-character Headline Reveal */}
            <div className="space-y-0.5">
              <KineticText
                as="h1"
                mode="chars"
                immediate
                delayMs={120}
                staggerMs={32}
                text="STEP INTO"
                className="font-display text-5xl sm:text-6xl xl:text-[82px] font-medium leading-[0.94] tracking-tight text-cream block"
              />
              <div className="min-h-[1.08em] font-display text-5xl sm:text-6xl xl:text-[82px] font-medium italic leading-[1.02]">
                <KineticText
                  key={headlineIndex}
                  triggerKey={headlineIndex}
                  as="span"
                  mode="chars"
                  immediate
                  delayMs={mode === '3d' ? 280 : 80}
                  staggerMs={28}
                  text={HEADLINE_WORDS[headlineIndex]}
                  className="text-champagne-light drop-shadow-[0_0_28px_rgba(185,154,98,0.35)] inline-block"
                />
              </div>
            </div>

            {/* Step 3: Blur-to-sharp Supporting Copy */}
            <KineticText
              as="p"
              mode="blur"
              immediate
              delayMs={480}
              text="Discover footwear designed to define your everyday confidence. Spin our real-time WebGL sneaker in 360°, swap live PBR materials, and explore men’s and women’s heritage silhouettes."
              className="text-sm sm:text-[15px] text-cream/80 max-w-md leading-relaxed font-light"
            />

            {/* Step 6: Staggered CTA Buttons (Burgundy primary, Forest Green secondary) */}
            <div className="flex flex-wrap items-center gap-3 pt-1 animate-fade-up" style={{ animationDelay: '0.55s' }}>
              <Link
                to="/men"
                className="group inline-flex items-center gap-2.5 bg-burgundy text-cream border border-champagne/40 px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-burgundy-light transition-all duration-300 shadow-burgundy"
              >
                Shop Men’s
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/women"
                className="group inline-flex items-center gap-2.5 bg-forest text-cream border border-sage/30 px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-forest-light transition-all duration-300 shadow-forest"
              >
                Shop Women’s
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Live PBR Material Variant Switcher (3D Mode) */}
            {mode === '3d' ? (
              <div className="pt-5 border-t border-cream/15 space-y-3 max-w-md">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em] text-cream/60">
                  <span>Live GLB Material Variant</span>
                  <span className="text-champagne-light">
                    {VARIANT_OPTIONS.find((v) => v.id === variant)?.mood}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {VARIANT_OPTIONS.map((opt) => {
                    const active = opt.id === variant;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setVariant(opt.id)}
                        className={cn(
                          'flex items-center gap-2 px-3 py-2.5 rounded-lg border text-left transition-all',
                          active
                            ? 'border-champagne bg-burgundy/60 text-cream shadow-burgundy'
                            : 'border-cream/20 bg-cream/[0.06] text-cream/75 hover:border-champagne/50 hover:text-cream',
                        )}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-cream/40 shrink-0"
                          style={{ backgroundColor: opt.swatch }}
                        />
                        <span className="text-[11px] font-medium truncate">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="pt-5 border-t border-cream/15 flex flex-wrap items-center justify-between gap-3 max-w-md">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-cream/55">
                    Studio Reel · {activeProduct.gender}
                  </p>
                  <p className="font-display text-2xl text-cream">{activeProduct.name}</p>
                  <p className="text-xs text-champagne-light">{formatPrice(activeProduct.price)} (sample)</p>
                </div>
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  className="inline-flex items-center gap-2 bg-burgundy border border-champagne/40 text-cream px-4 py-2.5 text-[10px] uppercase tracking-[0.18em] hover:bg-burgundy-light transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Add to Bag
                </button>
              </div>
            )}
          </div>

          {/* Right: Dominant Interactive 3D Footwear Stage */}
          <div className="lg:col-span-7 relative order-1 lg:order-2">
            {/* Ambient pulsing champagne studio halo */}
            <div
              aria-hidden="true"
              className="absolute inset-8 sm:inset-14 rounded-full bg-champagne/10 blur-3xl animate-pulse-ring pointer-events-none"
            />

            <div className="relative rounded-2xl border border-champagne/30 bg-burgundy-deep/55 backdrop-blur-sm overflow-hidden shadow-luxury">
              {/* Top Studio Control Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b border-cream/15 bg-burgundy-deep/80 relative z-20">
                <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-cream/[0.06] border border-cream/15">
                  <button
                    type="button"
                    onClick={() => setMode('3d')}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[10px] font-mono uppercase tracking-[0.14em] transition-colors',
                      mode === '3d'
                        ? 'bg-burgundy text-cream border border-champagne/40 font-bold'
                        : 'text-cream/70 hover:text-cream',
                    )}
                  >
                    <Box className="w-3 h-3" />
                    3D Model
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('gallery')}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[10px] font-mono uppercase tracking-[0.14em] transition-colors',
                      mode === 'gallery'
                        ? 'bg-forest text-cream border border-sage/30 font-bold'
                        : 'text-cream/70 hover:text-cream',
                    )}
                  >
                    <ImageIcon className="w-3 h-3" />
                    Studio Photos
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {mode === '3d' && (
                    <>
                      <button
                        type="button"
                        onClick={() => setShowFps((prev) => !prev)}
                        className={cn(
                          'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border text-[10px] font-mono uppercase tracking-wider transition-colors',
                          showFps
                            ? 'border-champagne text-champagne-light bg-champagne/15'
                            : 'border-cream/20 text-cream/65 hover:text-cream',
                        )}
                        title="Toggle live WebGL frame-rate readout"
                      >
                        <Activity className="w-3 h-3" />
                        FPS
                      </button>
                      <button
                        type="button"
                        onClick={() => setAutoRotate((prev) => !prev)}
                        className="p-1.5 rounded-md border border-cream/20 text-cream/75 hover:border-champagne hover:text-champagne-light transition-colors"
                        aria-label={autoRotate ? 'Pause 3D rotation' : 'Resume 3D rotation'}
                      >
                        {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Viewport: Live WebGL 3D Canvas OR Studio Gallery */}
              <div className="relative h-[360px] sm:h-[440px] lg:h-[520px] w-full">
                {mode === '3d' ? (
                  <Suspense
                    fallback={
                      <div className="w-full h-full flex flex-col items-center justify-center bg-void">
                        <Rotate3d className="w-6 h-6 text-champagne animate-spin mb-2" />
                        <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-ivory/60">
                          Initializing WebGL Studio...
                        </span>
                      </div>
                    }
                  >
                    <LazyShoe3DCanvas
                      variant={variant}
                      scrollProgressRef={scrollProgressRef}
                      autoRotate={autoRotate}
                      showFps={showFps}
                    />
                  </Suspense>
                ) : (
                  <div className="relative w-full h-full bg-void overflow-hidden">
                    {showcaseProducts.map((p, idx) => (
                      <img
                        key={p.id}
                        src={p.images[0]}
                        alt={`${p.name} — ${p.subtitle}`}
                        className={cn(
                          'absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out',
                          idx === galleryIndex
                            ? 'opacity-100 scale-100'
                            : 'opacity-0 scale-105 pointer-events-none',
                        )}
                      />
                    ))}
                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-obsidian/90 to-transparent flex items-center justify-between gap-2">
                      <div className="flex gap-2">
                        {showcaseProducts.map((p, idx) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setGalleryIndex(idx)}
                            className={cn(
                              'w-14 aspect-[4/3] rounded border overflow-hidden transition-all',
                              idx === galleryIndex
                                ? 'border-champagne scale-105'
                                : 'border-white/20 opacity-65 hover:opacity-100',
                            )}
                          >
                            <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                      <Link
                        to={`/product/${activeProduct.slug}`}
                        className="text-[10px] font-mono uppercase tracking-[0.2em] text-champagne hover:text-ivory underline underline-offset-4"
                      >
                        Inspect →
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Telemetry Strip */}
              <div className="px-4 sm:px-5 py-2.5 border-t border-white/10 bg-obsidian/80 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.16em] text-ivory/50">
                <span className="inline-flex items-center gap-2">
                  <Rotate3d className="w-3.5 h-3.5 text-champagne" />
                  {mode === '3d'
                    ? 'Drag 360° · Scroll spins model'
                    : 'Switch back to 3D Model for live WebGL'}
                </span>
                <span className="flex items-center gap-3">
                  <span className="hidden sm:inline text-champagne/80">
                    Scroll {String(scrollPercent).padStart(2, '0')}%
                  </span>
                  <span className="text-ivory/40">3D Asset: Shopify · CC BY 4.0</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="relative z-10 pb-3 hidden sm:flex justify-center">
        <a
          href="#atelier-manifesto"
          className="inline-flex flex-col items-center gap-1 text-[10px] font-mono uppercase tracking-[0.24em] text-ivory/45 hover:text-champagne transition-colors"
        >
          <span>Scroll Journey</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce text-champagne" />
        </a>
      </div>

      {/* Editorial Marquee — Forest Green Heritage Strip */}
      <div className="relative z-10 border-t border-champagne/25 bg-forest-deep py-3 overflow-hidden">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((label, idx) => (
            <span
              key={`${label}-${idx}`}
              className="mx-7 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.26em] text-cream/80 inline-flex items-center gap-7 shrink-0"
            >
              <span>{label}</span>
              <span className="w-1.5 h-1.5 rotate-45 bg-champagne-light/80" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
