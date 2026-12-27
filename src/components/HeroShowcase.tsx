import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play, Rotate3d, ShoppingBag } from 'lucide-react';
import { HERO_SHOWCASE_IDS, getProductById } from '../data/products';
import { useStore } from '../context/StoreContext';
import { useReducedMotion } from '../hooks/useReveal';
import { cn, formatPrice } from '../utils/format';

const HEADLINE_WORDS = ['YOUR STYLE.', 'CRAFT.', 'POISE.', 'PRESENCE.'];

const MARQUEE_ITEMS = [
  'Oxfords & Derbies',
  'Penny & Bit Loafers',
  'Chelsea & Chukka Boots',
  'Minimalist Sneakers',
  'Performance Runners',
  'Stiletto Pumps',
  'Block-Heel Sandals',
  'Woven Espadrilles',
  'Ballet Flats',
  'Gold-Hardware Loafers',
];

export const HeroShowcase: React.FC = () => {
  const { addToCart, openCart } = useStore();
  const reducedMotion = useReducedMotion();

  const showcaseProducts = useMemo(
    () =>
      HERO_SHOWCASE_IDS.map((id) => getProductById(id)).filter(
        (p): p is NonNullable<typeof p> => Boolean(p),
      ),
    [],
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [scrollShift, setScrollShift] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; rotY: number; rotX: number } | null>(null);
  const heroRef = useRef<HTMLElement>(null);

  const activeProduct = showcaseProducts[activeIndex];

  // Auto cycle showcased footwear unless paused or reduced-motion preferred
  useEffect(() => {
    if (!autoPlay || reducedMotion || dragging) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % showcaseProducts.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [autoPlay, reducedMotion, dragging, showcaseProducts.length]);

  // Scroll-responsive subtle turntable shift
  useEffect(() => {
    if (reducedMotion) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(Math.max(window.scrollY, 0), 700);
        setScrollShift(y / 700);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reducedMotion]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    setDragging(true);
    setAutoPlay(false);
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      rotY: tilt.rotateY,
      rotX: tilt.rotateX,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    if (dragging && dragStartRef.current) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      setTilt({
        rotateY: Math.max(-22, Math.min(22, dragStartRef.current.rotY + dx * 0.14)),
        rotateX: Math.max(-14, Math.min(14, dragStartRef.current.rotX - dy * 0.1)),
      });
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -py * 10, rotateY: px * 14 });
  };

  const handlePointerUp = () => {
    setDragging(false);
    dragStartRef.current = null;
  };

  const handleQuickAdd = () => {
    if (!activeProduct) return;
    addToCart(activeProduct, activeProduct.sizes[2] ?? activeProduct.sizes[0], activeProduct.colors[0].name, 1);
    openCart();
  };

  if (!activeProduct) return null;

  const computedRotateY = reducedMotion ? 0 : tilt.rotateY + (scrollShift - 0.15) * 14;
  const computedRotateX = reducedMotion ? 0 : tilt.rotateX - scrollShift * 5;
  const computedTranslateY = reducedMotion ? 0 : -scrollShift * 26;

  return (
    <section ref={heroRef} className="hero-spotlight text-ivory relative overflow-hidden">
      {/* Subtle architectural hairline grid */}
      <div
        className="absolute inset-0 opacity-[0.045] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #D4AF65 1px, transparent 1px), linear-gradient(to bottom, #D4AF65 1px, transparent 1px)',
          backgroundSize: '88px 88px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-12 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-7">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-10 bg-champagne" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-champagne font-medium">
                JICO SHOES · Curated Demo Collection
              </span>
            </div>

            <div className="space-y-1">
              <h1 className="font-display text-5xl sm:text-6xl xl:text-[78px] font-medium leading-[0.95] tracking-tight text-ivory">
                STEP INTO
              </h1>
              <div className="h-[1.08em] overflow-hidden relative font-display text-5xl sm:text-6xl xl:text-[78px] font-medium italic leading-[1.02]">
                <span
                  key={activeIndex}
                  className="block gold-shimmer-text animate-fade-up"
                >
                  {HEADLINE_WORDS[activeIndex]}
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-ivory/75 max-w-lg leading-relaxed font-light">
              Discover footwear designed to define your everyday confidence. Architectural
              sneakers, timeless formal leathers, and sculptural heels curated in our obsidian
              and champagne studio palette.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/men"
                className="group inline-flex items-center gap-2.5 bg-champagne text-obsidian px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-champagne-light transition-all duration-300 shadow-gold"
              >
                Shop Men’s
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/women"
                className="group inline-flex items-center gap-2.5 border border-ivory/30 text-ivory px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:border-champagne hover:text-champagne transition-all duration-300"
              >
                Shop Women’s
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Active Spotlight Metadata */}
            <div className="pt-4 border-t border-white/10 max-w-lg flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-ivory/45">
                  Now Featuring · {activeProduct.gender === 'men' ? "Men's" : "Women's"}
                </p>
                <p className="font-display text-2xl text-ivory mt-0.5">{activeProduct.name}</p>
                <p className="text-xs text-champagne font-medium mt-0.5">
                  {formatPrice(activeProduct.price)}{' '}
                  <span className="text-ivory/40 font-normal ml-1">(Sample price)</span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  className="inline-flex items-center gap-2 border border-champagne/50 text-champagne px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] hover:bg-champagne hover:text-obsidian transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Add to Bag
                </button>
                <Link
                  to={`/product/${activeProduct.slug}`}
                  className="text-[11px] uppercase tracking-[0.16em] text-ivory/75 hover:text-champagne underline underline-offset-4 px-2 py-2"
                >
                  Details
                </Link>
              </div>
            </div>
          </div>

          {/* Right Interactive 3D Studio Stage */}
          <div className="lg:col-span-6 relative">
            <div
              className="perspective-stage select-none cursor-grab active:cursor-grabbing"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={() => {
                if (!dragging) setTilt({ rotateX: 0, rotateY: 0 });
              }}
              aria-label="Interactive footwear studio showcase — drag or move pointer to tilt"
            >
              <div
                className="preserve-3d relative rounded-2xl border border-champagne/20 bg-obsidian/70 overflow-hidden shadow-luxury transition-transform duration-200 ease-out"
                style={{
                  transform: `translateY(${computedTranslateY}px) rotateX(${computedRotateX}deg) rotateY(${computedRotateY}deg)`,
                }}
              >
                {/* Studio top metadata */}
                <div className="flex items-center justify-between px-5 pt-4 pb-2 relative z-20">
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-ivory/60">
                    <Rotate3d className="w-3.5 h-3.5 text-champagne" />
                    Interactive Studio Tilt · 0{activeIndex + 1} / 0{showcaseProducts.length}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setAutoPlay((prev) => !prev);
                    }}
                    className="p-1.5 rounded-full border border-white/15 text-ivory/70 hover:text-champagne hover:border-champagne/50 transition-colors"
                    aria-label={autoPlay ? 'Pause showcase rotation' : 'Resume showcase rotation'}
                  >
                    {autoPlay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  </button>
                </div>

                {/* Image Display */}
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  {showcaseProducts.map((product, idx) => (
                    <img
                      key={product.id}
                      src={product.images[0]}
                      alt={`${product.name} — ${product.subtitle}`}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      draggable={false}
                      className={cn(
                        'absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out',
                        idx === activeIndex
                          ? 'opacity-100 scale-100'
                          : 'opacity-0 scale-105 pointer-events-none',
                      )}
                    />
                  ))}

                  {/* Subtle gold ring reflection floor */}
                  <div
                    className="absolute inset-x-10 bottom-4 h-[1px] bg-gradient-to-r from-transparent via-champagne/55 to-transparent pointer-events-none"
                  />
                </div>

                {/* Honest 3D asset fallback caption */}
                <div className="px-5 py-3 bg-obsidian/90 border-t border-white/10 flex items-center justify-between text-[10px] tracking-[0.14em] uppercase text-ivory/50">
                  <span>Drag to tilt · Scroll responsive</span>
                  <span className="text-champagne/80">GLB 3D slot ready</span>
                </div>
              </div>
            </div>

            {/* Thumbnail Switcher Strip */}
            <div className="grid grid-cols-4 gap-2.5 sm:gap-3 mt-4">
              {showcaseProducts.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setAutoPlay(false);
                    }}
                    className={cn(
                      'group text-left rounded-lg overflow-hidden border transition-all duration-300 bg-obsidian/80',
                      isActive
                        ? 'border-champagne shadow-gold'
                        : 'border-white/10 hover:border-champagne/40 opacity-75 hover:opacity-100',
                    )}
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-obsidian">
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="px-2 py-1.5 hidden sm:block">
                      <p className="text-[10px] truncate text-ivory/90 font-medium">
                        {item.name.split(' ')[0]}
                      </p>
                      <p className="text-[9px] text-champagne">{item.category}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Editorial Marquee */}
      <div className="border-t border-champagne/20 bg-obsidian/95 py-3 overflow-hidden">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((label, idx) => (
            <span
              key={`${label}-${idx}`}
              className="mx-6 text-[11px] uppercase tracking-[0.26em] text-ivory/65 inline-flex items-center gap-6 shrink-0"
            >
              <span>{label}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-champagne/60" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
