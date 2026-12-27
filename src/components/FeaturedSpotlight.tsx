import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { KineticText } from './KineticText';
import { cn, formatPrice } from '../utils/format';

/**
 * Heritage Burgundy Featured Collection Spotlight band.
 * Balances Cream shopping sections with rich oxblood depth,
 * muted champagne accents, and forest-green secondary actions.
 */
export const FeaturedSpotlight: React.FC = () => {
  const { addToCart, openCart } = useStore();
  const items = PRODUCTS.filter((p) => p.featured).slice(0, 5);
  const [index, setIndex] = useState(0);
  const [depth, setDepth] = useState({ rx: 0, ry: 0 });

  const active = items[index];
  if (!active) return null;

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setDepth({ rx: -ny * 8, ry: nx * 10 });
  };

  return (
    <section className="hero-burgundy-stage text-cream relative overflow-hidden py-20 sm:py-28 border-y border-champagne/25">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-10 -bottom-14 font-display text-[30vw] leading-none text-stroke-cream"
      >
        0{index + 1}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-champagne-light">
              03 // Interactive Collection Spotlight
            </p>
            <KineticText
              as="h2"
              mode="mask"
              text="Signature Silhouettes"
              className="font-display text-4xl sm:text-6xl text-cream mt-1"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-cream/65">
              <strong className="text-champagne-light">0{index + 1}</strong> / 0{items.length}
            </span>
            <button
              type="button"
              onClick={prev}
              className="w-11 h-11 rounded-full border border-cream/25 text-cream hover:border-champagne hover:bg-burgundy transition-colors flex items-center justify-center"
              aria-label="Previous signature silhouette"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              className="w-11 h-11 rounded-full border border-cream/25 text-cream hover:border-champagne hover:bg-burgundy transition-colors flex items-center justify-center"
              aria-label="Next signature silhouette"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 perspective-stage">
            <div
              onMouseMove={onMove}
              onMouseLeave={() => setDepth({ rx: 0, ry: 0 })}
              style={{
                transform: `rotateX(${depth.rx}deg) rotateY(${depth.ry}deg)`,
              }}
              className="preserve-3d relative aspect-[4/3] rounded-2xl overflow-hidden border border-champagne/35 bg-charcoal-deep shadow-luxury transition-transform duration-300 ease-out"
            >
              {items.map((item, idx) => (
                <img
                  key={item.id}
                  src={item.images[0]}
                  alt={`${item.name} — ${item.subtitle}`}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className={cn(
                    'absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out',
                    idx === index
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-105 pointer-events-none',
                  )}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-tr from-burgundy-deep/45 via-transparent to-champagne/10 pointer-events-none" />
              <div className="card-depth-badge absolute top-4 left-4 bg-forest-deep/90 backdrop-blur-md border border-sage/30 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-cream">
                {active.gender} · {active.category}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-champagne-light">
                {active.subtitle}
              </p>
              <KineticText
                key={active.id}
                triggerKey={active.id}
                as="h3"
                mode="chars"
                immediate
                staggerMs={20}
                text={active.name}
                className="font-display text-4xl sm:text-5xl text-cream leading-[1.04]"
              />
            </div>

            <KineticText
              key={`desc-${active.id}`}
              triggerKey={`desc-${active.id}`}
              as="p"
              mode="blur"
              immediate
              delayMs={180}
              text={active.description}
              className="text-sm text-cream/80 leading-relaxed"
            />

            <div className="flex items-baseline gap-3">
              <span className="font-mono text-2xl font-bold text-champagne-light">
                {formatPrice(active.price)}
              </span>
              {active.compareAtPrice && (
                <span className="font-mono text-sm text-cream/45 line-through">
                  {formatPrice(active.compareAtPrice)}
                </span>
              )}
              <span className="text-[11px] text-cream/55">(Sample price)</span>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  addToCart(
                    active,
                    active.sizes[2] ?? active.sizes[0],
                    active.colors[0].name,
                    1,
                  );
                  openCart();
                }}
                className="inline-flex items-center gap-2 bg-cream text-burgundy px-6 py-3.5 text-[11px] font-mono uppercase tracking-[0.2em] font-bold hover:bg-ivory transition-colors shadow-gold"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Bag
              </button>
              <Link
                to={`/product/${active.slug}`}
                className="inline-flex items-center gap-2 bg-forest text-cream border border-sage/30 px-6 py-3.5 text-[11px] font-mono uppercase tracking-[0.2em] font-semibold hover:bg-forest-light transition-colors"
              >
                View Details
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="pt-5 border-t border-cream/15 space-y-2.5">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  className={cn(
                    'w-full flex items-center justify-between text-left py-1.5 transition-colors group',
                    idx === index ? 'text-champagne-light' : 'text-cream/55 hover:text-cream',
                  )}
                >
                  <span className="flex items-center gap-3 text-xs font-mono tracking-wider">
                    <span>0{idx + 1}</span>
                    <span className="font-sans text-sm tracking-normal">{item.name}</span>
                  </span>
                  <span
                    className={cn(
                      'h-[1px] bg-champagne-light transition-all duration-300',
                      idx === index ? 'w-10' : 'w-0 group-hover:w-5',
                    )}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
