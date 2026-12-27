import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { availabilityLabel, cn, formatPrice } from '../utils/format';

interface ProductCardProps {
  product: Product;
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Advanced 3D Perspective Product Card:
 * - True preserve-3d depth planes (media +26px, metadata +18px, badge +34px)
 * - Dynamic pointer-following specular lighting sheen
 * - Colour-swatch crossfade, smooth zoom, quick EU size selector, heart pop feedback
 */
export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  tone = 'light',
  className,
}) => {
  const { toggleWishlist, isWishlisted, addToCart, openQuickView } = useStore();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes[Math.min(2, product.sizes.length - 1)] ?? product.sizes[0],
  );
  const [hovering, setHovering] = useState(false);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [sheenPos, setSheenPos] = useState({ x: 50, y: 50 });
  const [heartPop, setHeartPop] = useState(false);

  const isDark = tone === 'dark';
  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const displayImage = activeColor?.image ?? product.images[0];
  const wishlisted = isWishlisted(product.id);
  const status = availabilityLabel(product.availability);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    const rx = -(ny - 0.5) * 9;
    const ry = (nx - 0.5) * 11;

    setHovering(true);
    setSheenPos({ x: nx * 100, y: ny * 100 });
    setTiltStyle({
      transform: `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px) scale3d(1.015, 1.015, 1.015)`,
    });
  };

  const handleMouseLeave = () => {
    setHovering(false);
    setTiltStyle({
      transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)',
    });
  };

  const handleHeart = () => {
    toggleWishlist(product);
    setHeartPop(true);
    window.setTimeout(() => setHeartPop(false), 320);
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className={cn(
        'group preserve-3d relative rounded-2xl border overflow-hidden flex flex-col transition-all duration-300 ease-out will-change-transform',
        isDark
          ? 'bg-obsidian/90 border-white/10 text-ivory hover:border-champagne/60 hover:shadow-gold'
          : 'bg-white border-stonebg text-obsidian hover:border-champagne/60 hover:shadow-card-3d',
        className,
      )}
    >
      {/* Dynamic pointer-tracking champagne specular sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: hovering ? 1 : 0,
          background: `radial-gradient(circle 220px at ${sheenPos.x}% ${sheenPos.y}%, rgba(212, 175, 101, ${isDark ? '0.18' : '0.14'}), transparent 72%)`,
        }}
      />

      {/* Media Layer (elevated in 3D Z-space) */}
      <div
        className={cn(
          'relative aspect-[4/3] overflow-hidden card-depth-media',
          isDark ? 'bg-void' : 'bg-ivory',
        )}
      >
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={displayImage}
            alt={`${product.name} in ${activeColor?.name ?? 'studio finish'}`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </Link>

        {/* Subtle depth vignette on hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Floating Badges (highest Z plane) */}
        <div className="card-depth-badge absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none z-10">
          {product.newArrival && (
            <span className="bg-obsidian text-champagne font-mono text-[9px] uppercase tracking-[0.18em] px-2.5 py-1 border border-champagne/40">
              New
            </span>
          )}
          {product.compareAtPrice && (
            <span className="bg-champagne text-obsidian font-mono text-[9px] uppercase tracking-[0.14em] px-2.5 py-1 font-bold">
              Sample Offer
            </span>
          )}
        </div>

        {/* Floating Wishlist & Quick View Controls */}
        <div className="card-depth-badge absolute top-3 right-3 flex flex-col gap-1.5 z-10">
          <button
            type="button"
            onClick={handleHeart}
            className={cn(
              'w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 border',
              heartPop && 'scale-125',
              wishlisted
                ? 'bg-obsidian text-champagne border-champagne shadow-gold'
                : 'bg-white/90 text-obsidian border-stonebg hover:bg-obsidian hover:text-champagne hover:border-champagne',
            )}
            aria-label={
              wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
            }
          >
            <Heart className={cn('w-4 h-4', wishlisted && 'fill-current')} />
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="w-9 h-9 rounded-full bg-white/90 text-obsidian border border-stonebg flex items-center justify-center backdrop-blur-md transition-all duration-300 opacity-100 sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 hover:bg-obsidian hover:text-champagne hover:border-champagne"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Floating Desktop Quick Add Bar */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-obsidian/92 via-obsidian/70 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 hidden sm:flex items-center justify-between gap-2 z-10">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {product.sizes.slice(0, 5).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setSelectedSize(sz)}
                className={cn(
                  'w-7 h-7 text-[10px] font-mono rounded border transition-colors shrink-0',
                  selectedSize === sz
                    ? 'bg-champagne text-obsidian border-champagne font-bold'
                    : 'bg-obsidian/70 text-ivory border-white/25 hover:border-champagne',
                )}
              >
                {sz}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => addToCart(product, selectedSize, activeColor.name, 1)}
            className="inline-flex items-center gap-1.5 bg-champagne text-obsidian px-3 py-1.5 rounded text-[10px] font-mono uppercase tracking-[0.12em] font-bold hover:bg-champagne-light shrink-0 shadow-gold"
          >
            <ShoppingBag className="w-3 h-3" />
            Add
          </button>
        </div>
      </div>

      {/* Floating Metadata Layer */}
      <div className="card-depth-meta p-4 sm:p-5 flex-1 flex flex-col gap-2.5 relative z-10">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              'font-mono text-[9px] uppercase tracking-[0.2em] font-medium',
              isDark ? 'text-champagne' : 'text-champagne-muted',
            )}
          >
            {product.gender === 'men' ? "Men's" : "Women's"} · {product.category}
          </span>
          <span
            className={cn(
              'text-[9px] uppercase tracking-[0.08em] px-1.5 py-0.5 border rounded-sm font-medium shrink-0',
              isDark ? 'bg-white/10 text-ivory/75 border-white/15' : status.tone,
            )}
          >
            {status.label}
          </span>
        </div>

        <Link to={`/product/${product.slug}`} className="group/title">
          <h3
            className={cn(
              'font-display text-xl sm:text-[23px] font-medium leading-tight transition-colors',
              isDark
                ? 'text-ivory group-hover/title:text-champagne'
                : 'text-obsidian group-hover/title:text-champagne-dark',
            )}
          >
            {product.name}
          </h3>
          <p
            className={cn(
              'text-xs mt-0.5 line-clamp-1',
              isDark ? 'text-ivory/60' : 'text-charcoal/65',
            )}
          >
            {product.subtitle}
          </p>
        </Link>

        {/* Swatches & Animated Price */}
        <div
          className={cn(
            'mt-auto pt-3 border-t flex items-center justify-between gap-3',
            isDark ? 'border-white/10' : 'border-stonebg',
          )}
        >
          <div className="flex items-center gap-1.5">
            {product.colors.map((color, idx) => (
              <button
                key={color.name}
                type="button"
                onClick={() => setSelectedColorIdx(idx)}
                title={color.name}
                aria-label={`Select color ${color.name}`}
                className={cn(
                  'w-4 h-4 rounded-full border transition-transform',
                  selectedColorIdx === idx
                    ? 'border-champagne scale-110 ring-1 ring-champagne ring-offset-1'
                    : 'border-charcoal/25 hover:scale-105',
                )}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>

          <div className="text-right flex items-baseline gap-2 transition-transform duration-300 group-hover:-translate-x-0.5">
            {product.compareAtPrice && (
              <span
                className={cn(
                  'text-xs line-through',
                  isDark ? 'text-ivory/40' : 'text-charcoal/45',
                )}
              >
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
            <span
              className={cn(
                'font-mono text-sm font-bold',
                isDark ? 'text-champagne' : 'text-obsidian',
              )}
            >
              {formatPrice(product.price)}
            </span>
          </div>
        </div>

        {/* Mobile Touch Add */}
        <button
          type="button"
          onClick={() => addToCart(product, selectedSize, activeColor.name, 1)}
          className={cn(
            'sm:hidden mt-1 w-full py-2.5 text-[10px] font-mono uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 transition-colors rounded-sm',
            isDark
              ? 'bg-champagne text-obsidian'
              : 'bg-obsidian text-champagne hover:bg-champagne hover:text-obsidian',
          )}
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          Add · EU {selectedSize}
        </button>
      </div>
    </article>
  );
};
