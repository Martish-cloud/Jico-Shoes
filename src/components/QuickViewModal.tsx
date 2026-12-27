import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { availabilityLabel, cn, formatPrice } from '../utils/format';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    closeQuickView,
    addToCart,
    openCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [size, setSize] = useState('');
  const [colorIdx, setColorIdx] = useState(0);

  useEffect(() => {
    if (quickViewProduct) {
      setSize(
        quickViewProduct.sizes[Math.min(2, quickViewProduct.sizes.length - 1)] ??
          quickViewProduct.sizes[0],
      );
      setColorIdx(0);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickViewProduct, closeQuickView]);

  if (!quickViewProduct) return null;

  const activeColor = quickViewProduct.colors[colorIdx] ?? quickViewProduct.colors[0];
  const img = activeColor?.image ?? quickViewProduct.images[0];
  const wishlisted = isWishlisted(quickViewProduct.id);
  const status = availabilityLabel(quickViewProduct.availability);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div
        className="absolute inset-0 bg-obsidian/70 backdrop-blur-sm"
        onClick={closeQuickView}
      />
      <div className="relative bg-white w-full max-w-3xl rounded-2xl overflow-hidden shadow-luxury grid grid-cols-1 md:grid-cols-2 border border-champagne/25 animate-fade-up max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={closeQuickView}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 text-obsidian hover:bg-obsidian hover:text-champagne border border-stonebg flex items-center justify-center transition-colors"
          aria-label="Close quick view"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="bg-ivory aspect-[4/3] md:aspect-auto flex items-center justify-center overflow-hidden">
          <img
            src={img}
            alt={quickViewProduct.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-7 flex flex-col gap-4">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-[0.22em] text-champagne-muted font-medium">
              {quickViewProduct.gender === 'men' ? "Men's" : "Women's"} · {quickViewProduct.category}
            </span>
            <h2 className="font-display text-3xl text-obsidian leading-tight">
              {quickViewProduct.name}
            </h2>
            <p className="text-xs text-charcoal/70">{quickViewProduct.subtitle}</p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xl font-semibold text-obsidian">
              {formatPrice(quickViewProduct.price)}
            </span>
            {quickViewProduct.compareAtPrice && (
              <span className="text-sm text-charcoal/45 line-through">
                {formatPrice(quickViewProduct.compareAtPrice)}
              </span>
            )}
            <span className={cn('text-[10px] uppercase tracking-wider px-2 py-0.5 border rounded-sm', status.tone)}>
              {status.label}
            </span>
          </div>

          <p className="text-sm text-charcoal/80 leading-relaxed">
            {quickViewProduct.description}
          </p>

          {/* Colors */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-charcoal/70 mb-2">
              Colour: <span className="text-obsidian font-medium">{activeColor.name}</span>
            </p>
            <div className="flex items-center gap-2">
              {quickViewProduct.colors.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColorIdx(idx)}
                  className={cn(
                    'w-6 h-6 rounded-full border transition-transform',
                    colorIdx === idx
                      ? 'border-obsidian ring-2 ring-champagne ring-offset-1 scale-105'
                      : 'border-charcoal/25',
                  )}
                  style={{ backgroundColor: c.hex }}
                  aria-label={`Select colour ${c.name}`}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-charcoal/70 mb-2">
              EU Size (Sample)
            </p>
            <div className="flex flex-wrap gap-2">
              {quickViewProduct.sizes.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSize(sz)}
                  className={cn(
                    'min-w-[42px] h-9 px-2 text-xs font-medium border transition-colors',
                    size === sz
                      ? 'bg-burgundy text-cream border-burgundy'
                      : 'bg-ivory/60 text-charcoal border-cream-dark hover:border-burgundy',
                  )}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2.5 pt-2 mt-auto">
            <button
              type="button"
              onClick={() => {
                addToCart(quickViewProduct, size, activeColor.name, 1);
                closeQuickView();
                openCart();
              }}
              className="flex-1 bg-burgundy text-cream py-3 px-4 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-burgundy-dark transition-colors flex items-center justify-center gap-2 shadow-burgundy"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Bag
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(quickViewProduct)}
              className={cn(
                'w-11 h-11 border flex items-center justify-center transition-colors',
                wishlisted
                  ? 'border-burgundy bg-burgundy text-cream'
                  : 'border-cream-dark text-charcoal hover:border-forest hover:text-forest',
              )}
              aria-label="Toggle wishlist"
            >
              <Heart className={cn('w-4 h-4', wishlisted && 'fill-current')} />
            </button>
          </div>

          <Link
            to={`/product/${quickViewProduct.slug}`}
            onClick={closeQuickView}
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-forest hover:text-burgundy font-semibold pt-1"
          >
            View full details
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
