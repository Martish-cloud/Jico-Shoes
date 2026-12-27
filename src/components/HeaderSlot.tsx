import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, Info, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { useStore } from '../context/StoreContext';
import { cn } from '../utils/format';

/**
 * ============================================================================
 * HEADER.DESIGN INTEGRATION SLOT (PHASE 2)
 * ----------------------------------------------------------------------------
 * Status: PENDING — The supplied Header.design API URL returned HTTP 404
 * ("This link is no longer valid"). Per project instructions, we MUST NOT
 * silently fabricate or substitute a homemade header claiming to be the
 * Header.design component.
 *
 * When you obtain a valid footwear Header.design `.tsx` source file:
 * 1. Save it unmodified as:  src/components/JicoShoes.tsx
 * 2. Uncomment the import below:
 *      // import JicoShoes from './JicoShoes';
 * 3. Render <JicoShoes /> at the top of the layout in place of the temporary
 *    utility navigation shell below.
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
  const [showSlotBanner, setShowSlotBanner] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      {showSlotBanner && (
        <div className="bg-champagne text-obsidian text-[11px] sm:text-xs font-medium tracking-wide">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-3">
            <p className="flex items-center gap-2 truncate">
              <Info className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                Demo Storefront · Temporary nav bar active pending Header.design{' '}
                <code className="font-mono text-[10px] bg-obsidian/10 px-1 py-0.5 rounded">
                  src/components/JicoShoes.tsx
                </code>
              </span>
            </p>
            <button
              type="button"
              onClick={() => setShowSlotBanner(false)}
              className="p-0.5 hover:bg-obsidian/10 rounded transition-colors shrink-0"
              aria-label="Dismiss header integration notice"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <header
        data-header-slot="temporary-nav-shell"
        className={cn(
          'sticky top-0 z-40 w-full transition-all duration-300 border-b',
          scrolled
            ? 'bg-obsidian/95 backdrop-blur-md border-champagne/20 shadow-luxury'
            : 'bg-obsidian border-white/10',
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Left: Mobile toggle + Brand */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 text-ivory hover:text-champagne transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link to="/" className="focus-visible:outline-champagne">
              <BrandMark variant="light" compact />
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative text-xs uppercase tracking-[0.2em] font-medium py-1 transition-colors',
                    isActive
                      ? 'text-champagne'
                      : 'text-ivory/80 hover:text-ivory',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={cn(
                        'absolute left-0 right-0 -bottom-0.5 h-[1px] bg-champagne transition-transform duration-300 origin-left',
                        isActive ? 'scale-x-100' : 'scale-x-0',
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Utility icons */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={openSearch}
              className="p-2 text-ivory/85 hover:text-champagne transition-colors"
              aria-label="Search products"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>
            <Link
              to="/wishlist"
              className="relative p-2 text-ivory/85 hover:text-champagne transition-colors"
              aria-label={`Wishlist (${wishlist.length} items)`}
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-champagne text-obsidian text-[10px] font-bold flex items-center justify-center leading-none">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={openCart}
              className="relative p-2 text-ivory/85 hover:text-champagne transition-colors flex items-center gap-1.5"
              aria-label={`Shopping bag (${cartCount} items)`}
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-champagne text-obsidian text-[10px] font-bold flex items-center justify-center leading-none">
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
            className="absolute inset-0 bg-obsidian/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-[82%] max-w-xs bg-obsidian text-ivory flex flex-col border-r border-champagne/20">
            <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
              <BrandMark variant="light" compact />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 text-ivory/75 hover:text-champagne"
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
                      'py-3 px-2 border-b border-white/5 text-sm uppercase tracking-[0.22em] transition-colors',
                      isActive ? 'text-champagne font-medium' : 'text-ivory/80 hover:text-ivory',
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink
                to="/wishlist"
                onClick={() => setMobileOpen(false)}
                className="py-3 px-2 border-b border-white/5 text-sm uppercase tracking-[0.22em] text-ivory/80 hover:text-ivory flex items-center justify-between"
              >
                Wishlist
                <span className="text-xs text-champagne">{wishlist.length}</span>
              </NavLink>
              <NavLink
                to="/cart"
                onClick={() => setMobileOpen(false)}
                className="py-3 px-2 border-b border-white/5 text-sm uppercase tracking-[0.22em] text-ivory/80 hover:text-ivory flex items-center justify-between"
              >
                Bag
                <span className="text-xs text-champagne">{cartCount}</span>
              </NavLink>
            </nav>
            <div className="p-5 border-t border-white/10 text-[11px] text-ivory/50 leading-relaxed">
              Demo catalogue storefront. Replace temporary nav once Header.design{' '}
              <code>src/components/JicoShoes.tsx</code> is supplied.
            </div>
          </div>
        </div>
      )}
    </>
  );
};
