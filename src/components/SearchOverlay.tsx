import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';

const QUICK_TERMS = ['Oxford', 'Loafer', 'Chelsea Boot', 'Sneaker', 'Stiletto', 'Espadrille'];

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isSearchOpen) return;
    window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.categoryGroup.toLowerCase().includes(q) ||
        p.gender.toLowerCase().includes(q) ||
        p.referenceNote.toLowerCase().includes(q),
    );
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Search JICO SHOES">
      <div
        className="absolute inset-0 bg-obsidian/75 backdrop-blur-sm"
        onClick={closeSearch}
      />
      <div className="relative bg-ivory border-b border-champagne/30 shadow-luxury max-h-[85vh] overflow-y-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
          <div className="flex items-center gap-3 border-b-2 border-obsidian pb-3">
            <Search className="w-5 h-5 text-champagne-dark shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Oxfords, loafers, sneakers, stilettos, boots..."
              className="flex-1 bg-transparent text-lg sm:text-xl font-display text-obsidian placeholder:text-charcoal/40 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-xs uppercase tracking-widest text-charcoal/60 hover:text-obsidian px-2"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={closeSearch}
              className="p-2 text-obsidian hover:text-champagne-dark transition-colors"
              aria-label="Close search"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal/55 mr-1">
              Popular:
            </span>
            {QUICK_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="px-3 py-1 rounded-full bg-white border border-stonebg text-xs text-charcoal hover:border-champagne hover:text-obsidian transition-colors"
              >
                {term}
              </button>
            ))}
          </div>

          {results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-display text-2xl text-obsidian">No matching sample styles</p>
              <p className="text-xs text-charcoal/60 mt-1">
                Try searching for a category like “Loafer”, “Boot”, “Pump”, or “Sneaker”.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {results.slice(0, 9).map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.slug}`}
                  onClick={closeSearch}
                  className="group flex items-center gap-3.5 bg-white p-3 rounded-lg border border-stonebg hover:border-champagne transition-colors"
                >
                  <div className="w-16 h-16 rounded bg-ivory overflow-hidden shrink-0">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-champagne-muted">
                      {product.gender} · {product.category}
                    </p>
                    <p className="font-display text-lg text-obsidian truncate group-hover:text-champagne-dark">
                      {product.name}
                    </p>
                    <p className="text-xs font-semibold text-charcoal">
                      {formatPrice(product.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="pt-2 flex justify-end">
            <Link
              to={query ? `/shop?q=${encodeURIComponent(query)}` : '/shop'}
              onClick={closeSearch}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-obsidian hover:text-champagne-dark"
            >
              Browse full catalogue
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
