import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';
import { formatPrice } from '../utils/format';

const FREE_SHIPPING_THRESHOLD = 250;

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    isCartOpen,
    closeCart,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  useEffect(() => {
    if (!isCartOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div
        className="absolute inset-0 bg-obsidian/65 backdrop-blur-sm"
        onClick={closeCart}
      />
      <aside className="absolute inset-y-0 right-0 w-full max-w-md bg-cream text-charcoal shadow-luxury flex flex-col border-l border-cream-dark">
        {/* Header */}
        <div className="px-6 py-5 bg-burgundy text-cream flex items-center justify-between border-b border-champagne/30">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-champagne-light" />
            <h2 className="font-display text-2xl tracking-wide">JICO SHOES Bag</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="p-1.5 text-cream/80 hover:text-champagne-light transition-colors"
            aria-label="Close shopping bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Shipping demo meter */}
        <div className="px-6 py-3 bg-sage/60 border-b border-sage-dark/50">
          <p className="text-[11px] text-forest-dark font-medium mb-1.5">
            {remainingForFree > 0
              ? `Demo shipping note: Add ${formatPrice(remainingForFree)} more for complimentary shipping.`
              : 'Complimentary demo shipping unlocked.'}
          </p>
          <div className="h-1.5 w-full bg-ivory rounded-full overflow-hidden">
            <div
              className="h-full bg-forest transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 gap-4">
              <div className="w-16 h-16 rounded-full border border-champagne/40 flex items-center justify-center text-champagne">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <div>
                <p className="font-display text-2xl text-obsidian">Your bag is empty</p>
                <p className="text-xs text-charcoal/65 mt-1 max-w-[230px]">
                  Explore sample footwear across our Men’s and Women’s collections.
                </p>
              </div>
              <Link
                to="/shop"
                onClick={closeCart}
                className="bg-obsidian text-ivory px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-champagne hover:text-obsidian transition-colors"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            cart.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              const matchedColor = product.colors.find((c) => c.name === item.color);
              const img = matchedColor?.image ?? product.images[0];

              return (
                <div
                  key={item.key}
                  className="flex gap-4 bg-white p-3.5 rounded-lg border border-stonebg"
                >
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={closeCart}
                    className="w-20 h-20 rounded bg-ivory overflow-hidden shrink-0"
                  >
                    <img src={img} alt={product.name} className="w-full h-full object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={closeCart}
                        className="font-display text-lg leading-tight text-obsidian hover:text-champagne-dark truncate"
                      >
                        {product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        className="text-charcoal/40 hover:text-red-700 transition-colors p-0.5"
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-charcoal/65 mt-0.5">
                      {item.color} · Size {item.size}
                    </p>
                    <div className="mt-auto pt-2 flex items-center justify-between">
                      <div className="inline-flex items-center border border-stonebg bg-ivory/60">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center hover:bg-stonebg transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center hover:bg-stonebg transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-obsidian">
                        {formatPrice(product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 bg-white border-t border-stonebg space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-charcoal/70 uppercase tracking-[0.16em] text-xs">
                Subtotal (Sample)
              </span>
              <span className="font-semibold text-lg text-obsidian">
                {formatPrice(cartSubtotal)}
              </span>
            </div>
            <p className="text-[11px] text-charcoal/55">
              Demo checkout only. No real payment or live order fulfilment occurs.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <Link
                to="/cart"
                onClick={closeCart}
                className="py-3 text-center border border-forest text-forest text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-forest hover:text-cream transition-colors"
              >
                View Bag
              </Link>
              <Link
                to="/checkout"
                onClick={closeCart}
                className="py-3 bg-burgundy text-cream text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-burgundy-dark transition-colors flex items-center justify-center gap-1.5"
              >
                Checkout Demo
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
