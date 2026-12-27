import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { useStore } from '../context/StoreContext';
import { cn } from '../utils/format';

/**
 * ============================================================================
 * HEADER.DESIGN INTEGRATION SLOT
 * ----------------------------------------------------------------------------
 * Status: PENDING — The previously supplied Header.design URL returned 404.
 * When a valid footwear Header.design `.tsx` file is supplied:
 * 1. Save it unmodified as: src/components/JicoShoes.tsx
 * 2. Import its default export here and render <JicoShoes /> above the site.
 * ============================================================================
 */

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/men', label: 'Men' },
  { to: '/women', label: 'Women' },
  { to: '/shop', label: 'Shop All' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const HeaderSlot: React.FC = () => {
  const { cartCount, wishlist, openCart, openSearch } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        data-header-slot="temporary-nav-shell"
        className={cn(
          'sticky top-0 z-40 w-full transition-all duration-300 border-b',
          scrolled
            ? 'bg-ivory/95 backdrop-blur-xl border-cream-dark shadow-card'
            : 'bg-ivory border-cream-dark/80',
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Brand & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 text-charcoal hover:text-burgundy transition-colors"
              aria-label="Open JICO SHOES navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link to="/" className="focus-visible:outline-burgundy" aria-label="JICO SHOES Home">
              <BrandMark variant="dark" compact />
            </Link>
          </div>

          {/* Center Nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative font-mono text-[10px] uppercase tracking-[0.22em] py-1.5 transition-colors',
                    isActive
                      ? 'text-burgundy font-bold'
                      : 'text-charcoal/80 hover:text-burgundy',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={cn(
                        'absolute left-0 right-0 -bottom-0.5 h-[2px] bg-burgundy transition-transform duration-300 origin-left',
                        isActive ? 'scale-x-100' : 'scale-x-0',
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <span
              title="Temporary navigation shell active pending valid Header.design src/components/JicoShoes.tsx"
              className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-forest/25 bg-sage font-mono text-[9px] uppercase tracking-[0.16em] text-forest-dark mr-1"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-forest" />
              Demo Nav
            </span>

            <button
              type="button"
              onClick={openSearch}
              className="p-2 text-charcoal hover:text-burgundy transition-colors"
              aria-label="Search JICO SHOES"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>
            <Link
              to="/wishlist"
              className="relative p-2 text-charcoal hover:text-burgundy transition-colors"
              aria-label={`Wishlist (${wishlist.length} items)`}
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-forest text-cream font-mono text-[9px] font-bold flex items-center justify-center leading-none">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={openCart}
              className="relative p-2 text-charcoal hover:text-burgundy transition-colors"
              aria-label={`Shopping bag (${cartCount} items)`}
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-burgundy text-cream font-mono text-[9px] font-bold flex items-center justify-center leading-none">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-charcoal-deep/65 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-[82%] max-w-xs bg-ivory text-charcoal flex flex-col border-r border-cream-dark shadow-luxury">
            <div className="h-16 px-5 flex items-center justify-between border-b border-cream-dark bg-cream/60">
              <BrandMark variant="dark" compact />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 text-charcoal/75 hover:text-burgundy"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 py-6 px-5 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'py-3 px-2 border-b border-cream-dark/70 font-mono text-xs uppercase tracking-[0.22em] transition-colors',
                      isActive
                        ? 'text-burgundy font-bold'
                        : 'text-charcoal/80 hover:text-burgundy',
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink
                to="/wishlist"
                onClick={() => setMobileOpen(false)}
                className="py-3 px-2 border-b border-cream-dark/70 font-mono text-xs uppercase tracking-[0.22em] text-charcoal/80 hover:text-forest flex items-center justify-between"
              >
                Wishlist
                <span className="text-forest font-bold">{wishlist.length}</span>
              </NavLink>
              <NavLink
                to="/cart"
                onClick={() => setMobileOpen(false)}
                className="py-3 px-2 border-b border-cream-dark/70 font-mono text-xs uppercase tracking-[0.22em] text-charcoal/80 hover:text-burgundy flex items-center justify-between"
              >
                Bag
                <span className="text-burgundy font-bold">{cartCount}</span>
              </NavLink>
            </nav>
            <div className="p-5 border-t border-cream-dark bg-cream/50 text-[10px] font-mono text-charcoal/60 leading-relaxed">
              JICO SHOES demo storefront · Temporary nav shell pending Header.design{' '}
              <code>src/components/JicoShoes.tsx</code>.
            </div>
          </div>
        </div>
      )}
    </>
  );
};
