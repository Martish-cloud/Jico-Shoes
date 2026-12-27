import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { availabilityLabel, cn, formatPrice } from '../utils/format';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, className }) => {
  const { toggleWishlist, isWishlisted, addToCart, openQuickView } = useStore();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes[Math.min(2, product.sizes.length - 1)] ?? product.sizes[0],
  );
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const displayImage = activeColor?.image ?? product.images[0];
  const wishlisted = isWishlisted(product.id);
  const status = availabilityLabel(product.availability);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTiltStyle({
      transform: `perspective(900px) rotateX(${-py * 4.5}deg) rotateY(${px * 5.5}deg) translateY(-3px)`,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({ transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)' });
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className={cn(
        'group bg-white border border-stonebg rounded-xl overflow-hidden flex flex-col transition-all duration-300 ease-out hover:border-champagne/60 hover:shadow-card',
        className,
      )}
    >
      {/* Image Frame */}
      <div className="relative aspect-[4/3] bg-ivory overflow-hidden">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={displayImage}
            alt={`${product.name} in ${activeColor?.name ?? 'studio finish'}`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
          {product.newArrival && (
            <span className="bg-obsidian text-champagne text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 font-medium">
              New
            </span>
          )}
          {product.compareAtPrice && (
            <span className="bg-champagne text-obsidian text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 font-semibold">
              Sample Offer
            </span>
          )}
        </div>

        {/* Wishlist & Quick View */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            className={cn(
              'w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-all border',
              wishlisted
                ? 'bg-obsidian text-champagne border-champagne'
                : 'bg-white/90 text-obsidian border-stonebg hover:bg-obsidian hover:text-champagne',
            )}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          >
            <Heart className={cn('w-4 h-4', wishlisted && 'fill-current')} />
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="w-9 h-9 rounded-full bg-white/90 text-obsidian border border-stonebg flex items-center justify-center backdrop-blur-sm transition-all opacity-100 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 hover:bg-obsidian hover:text-champagne"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Hover Quick Add Bar */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-obsidian/85 via-obsidian/55 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 hidden sm:flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {product.sizes.slice(0, 5).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setSelectedSize(sz)}
                className={cn(
                  'w-7 h-7 text-[10px] font-medium rounded border transition-colors shrink-0',
                  selectedSize === sz
                    ? 'bg-champagne text-obsidian border-champagne'
                    : 'bg-obsidian/60 text-ivory border-white/25 hover:border-champagne',
                )}
              >
                {sz}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => addToCart(product, selectedSize, activeColor.name, 1)}
            className="inline-flex items-center gap-1.5 bg-champagne text-obsidian px-3 py-1.5 rounded text-[10px] uppercase tracking-[0.14em] font-semibold hover:bg-champagne-light shrink-0"
          >
            <ShoppingBag className="w-3 h-3" />
            Add
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-[0.2em] text-champagne-muted font-medium">
            {product.gender === 'men' ? "Men's" : "Women's"} · {product.category}
          </span>
          <span
            className={cn(
              'text-[9px] uppercase tracking-[0.1em] px-1.5 py-0.5 border rounded-sm font-medium shrink-0',
              status.tone,
            )}
          >
            {status.label}
          </span>
        </div>

        <Link to={`/product/${product.slug}`} className="group/title">
          <h3 className="font-display text-xl sm:text-[22px] font-medium text-obsidian leading-tight group-hover/title:text-champagne-dark transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-charcoal/70 mt-0.5 line-clamp-1">{product.subtitle}</p>
        </Link>

        {/* Bottom row: Swatches & Price */}
        <div className="mt-auto pt-3 border-t border-stonebg flex items-center justify-between gap-3">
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
                    ? 'border-obsidian scale-110 ring-1 ring-champagne ring-offset-1'
                    : 'border-charcoal/25 hover:scale-105',
                )}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>

          <div className="text-right flex items-baseline gap-2">
            {product.compareAtPrice && (
              <span className="text-xs text-charcoal/45 line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
            <span className="text-sm font-semibold text-obsidian">
              {formatPrice(product.price)}
            </span>
          </div>
        </div>

        {/* Mobile Add Button */}
        <button
          type="button"
          onClick={() => addToCart(product, selectedSize, activeColor.name, 1)}
          className="sm:hidden mt-1 w-full py-2.5 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 hover:bg-champagne hover:text-obsidian transition-colors rounded-sm"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          Add to Bag · Size {selectedSize}
        </button>
      </div>
    </article>
  );
};
