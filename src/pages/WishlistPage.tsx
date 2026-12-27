import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export const WishlistPage: React.FC = () => {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="bg-cream min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 border-b border-cream-dark pb-6">
          <p className="text-[11px] uppercase tracking-[0.28em] text-forest font-mono font-bold">
            JICO SHOES · Saved Locally in Browser
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-burgundy mt-1">
            Your Wishlist ({savedProducts.length})
          </h1>
        </div>

        {savedProducts.length === 0 ? (
          <div className="bg-white border border-stonebg rounded-2xl p-12 sm:p-16 text-center space-y-5">
            <div className="w-16 h-16 mx-auto rounded-full border border-champagne/50 flex items-center justify-center text-champagne">
              <Heart className="w-7 h-7" />
            </div>
            <h2 className="font-display text-3xl text-obsidian">No saved styles yet</h2>
            <p className="text-sm text-charcoal/65 max-w-md mx-auto">
              Tap the heart icon on any shoe to bookmark it here. Saved items persist across
              visits using local browser storage.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-burgundy text-cream px-7 py-3.5 text-xs uppercase tracking-[0.22em] font-semibold hover:bg-burgundy-dark transition-colors shadow-burgundy"
            >
              Browse Footwear
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
