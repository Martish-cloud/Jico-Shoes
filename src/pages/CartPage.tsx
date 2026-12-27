import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';
import { formatPrice } from '../utils/format';

export const CartPage: React.FC = () => {
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart, clearCart } = useStore();
  const shipping = cartSubtotal >= 250 || cartSubtotal === 0 ? 0 : 15;
  const total = cartSubtotal + shipping;

  return (
    <div className="bg-cream min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-cream-dark pb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-forest font-mono font-bold">
              JICO SHOES · Shopping Bag · Demo Mode
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-burgundy mt-1">Your Bag</h1>
          </div>
          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs uppercase tracking-[0.18em] text-charcoal/60 hover:text-red-700 underline underline-offset-4"
            >
              Clear Bag
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="bg-white border border-stonebg rounded-2xl p-12 sm:p-16 text-center space-y-5">
            <div className="w-16 h-16 mx-auto rounded-full border border-champagne/50 flex items-center justify-center text-champagne">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <h2 className="font-display text-3xl text-obsidian">Your shopping bag is empty</h2>
            <p className="text-sm text-charcoal/65 max-w-md mx-auto">
              Browse sample styles across Men’s formal shoes, boots, sneakers, Women’s heels,
              wedges, and flats.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-obsidian text-champagne px-7 py-3.5 text-xs uppercase tracking-[0.22em] font-semibold hover:bg-champagne hover:text-obsidian transition-colors"
            >
              Explore Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                const matchedColor = product.colors.find((c) => c.name === item.color);
                const img = matchedColor?.image ?? product.images[0];

                return (
                  <div
                    key={item.key}
                    className="bg-white border border-stonebg rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center"
                  >
                    <Link
                      to={`/product/${product.slug}`}
                      className="w-full sm:w-28 aspect-[4/3] rounded-lg bg-ivory overflow-hidden shrink-0"
                    >
                      <img src={img} alt={product.name} className="w-full h-full object-cover" />
                    </Link>

                    <div className="flex-1 min-w-0 space-y-1">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-champagne-muted">
                        {product.gender} · {product.category}
                      </p>
                      <Link
                        to={`/product/${product.slug}`}
                        className="font-display text-2xl text-obsidian hover:text-champagne-dark block"
                      >
                        {product.name}
                      </Link>
                      <p className="text-xs text-charcoal/70">
                        Colour: <span className="text-obsidian">{item.color}</span> · Size:{' '}
                        <span className="text-obsidian">{item.size}</span>
                      </p>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3">
                      <span className="text-lg font-semibold text-obsidian">
                        {formatPrice(product.price * item.quantity)}
                      </span>
                      <div className="flex items-center gap-3">
                        <div className="inline-flex items-center border border-stonebg bg-ivory/60">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-stonebg"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-stonebg"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          className="p-2 text-charcoal/45 hover:text-red-700 transition-colors"
                          aria-label={`Remove ${product.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 bg-white border border-stonebg rounded-2xl p-6 space-y-5">
                <h2 className="font-display text-3xl text-obsidian">Order Summary</h2>
                <div className="space-y-3 text-sm border-y border-stonebg py-4">
                  <div className="flex justify-between text-charcoal/75">
                    <span>Subtotal (sample)</span>
                    <span>{formatPrice(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-charcoal/75">
                    <span>Estimated shipping (demo)</span>
                    <span>{shipping === 0 ? 'Complimentary' : formatPrice(shipping)}</span>
                  </div>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-xs uppercase tracking-[0.2em] font-semibold">Total</span>
                  <span className="text-2xl font-semibold text-obsidian">{formatPrice(total)}</span>
                </div>
                <p className="text-[11px] text-charcoal/60 leading-relaxed">
                  Complimentary demo shipping applied on sample orders of $250 or more. No live
                  billing is performed in this demonstration.
                </p>
                <Link
                  to="/checkout"
                  className="w-full py-3.5 bg-burgundy text-cream text-xs uppercase tracking-[0.22em] font-semibold hover:bg-burgundy-dark transition-colors flex items-center justify-center gap-2 shadow-burgundy"
                >
                  Proceed to Demo Checkout
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
