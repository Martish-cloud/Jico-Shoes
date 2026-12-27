import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast('JICO SHOES demo newsletter signup saved locally (no email sent)', 'gold');
    setEmail('');
  };

  return (
    <footer className="bg-burgundy-deep text-cream border-t-4 border-forest relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-5">
            <BrandMark variant="light" />
            <p className="text-sm text-cream/70 leading-relaxed max-w-sm">
              JICO SHOES heritage footwear storefront concept for men and women. All listings,
              prices, and checkout steps are editable demo data prepared for live inventory.
            </p>
            <div className="space-y-2 text-xs text-cream/60">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-champagne-light" />
                <span>Showroom address placeholder — update in Footer.tsx</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-champagne-light" />
                <span>hello@jicoshoes.example (placeholder)</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.26em] text-champagne-light">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/75">
              <li>
                <Link to="/men" className="hover:text-champagne-light transition-colors">
                  Men’s Footwear
                </Link>
              </li>
              <li>
                <Link to="/women" className="hover:text-champagne-light transition-colors">
                  Women’s Footwear
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-champagne-light transition-colors">
                  Shop All Styles
                </Link>
              </li>
              <li>
                <Link to="/shop?filter=new" className="hover:text-champagne-light transition-colors">
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.26em] text-champagne-light">
              The House
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/75">
              <li>
                <Link to="/about" className="hover:text-champagne-light transition-colors">
                  About JICO SHOES
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-champagne-light transition-colors">
                  Contact &amp; FAQ
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-champagne-light transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-champagne-light transition-colors">
                  Shopping Bag
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.26em] text-champagne-light">
              JICO SHOES Dispatches (Demo)
            </h3>
            <p className="text-sm text-cream/70 leading-relaxed">
              Preview the newsletter capture flow. Submissions stay strictly local in browser
              storage.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 bg-charcoal-deep/80 border border-cream/20 px-3.5 py-2.5 text-sm text-cream placeholder:text-cream/40 focus:outline-none focus:border-champagne"
              />
              <button
                type="submit"
                className="bg-burgundy border border-champagne/40 text-cream px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] font-bold hover:bg-forest transition-colors inline-flex items-center gap-1.5 shrink-0"
              >
                Join
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-14 mb-6 overflow-hidden select-none text-center border-t border-cream/15 pt-8"
        >
          <span className="font-display text-[13vw] sm:text-[11vw] leading-[0.85] tracking-[0.14em] uppercase text-stroke-cream block whitespace-nowrap">
            JICO SHOES
          </span>
        </div>

        <div className="pt-4 border-t border-cream/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-cream/55">
          <p>© {new Date().getFullYear()} JICO SHOES. Independent demonstration storefront.</p>
          <p className="font-mono text-[10px]">
            3D Shoe Model: MaterialsVariantsShoe.glb © 2021 Shopify (
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-champagne-light"
            >
              CC BY 4.0
            </a>
            )
          </p>
        </div>
      </div>
    </footer>
  );
};
