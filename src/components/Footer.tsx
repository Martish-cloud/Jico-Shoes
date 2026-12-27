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
    showToast('Demo newsletter signup recorded locally (no email sent)', 'gold');
    setEmail('');
  };

  return (
    <footer className="bg-obsidian text-ivory border-t border-champagne/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandMark variant="light" />
            <p className="text-sm text-ivory/65 leading-relaxed max-w-sm">
              Premium footwear storefront concept for men and women. All product listings,
              pricing, stock notes, and checkout steps are editable demo data ready for your
              live catalogue.
            </p>
            <div className="space-y-2 text-xs text-ivory/60">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-champagne" />
                <span>Showroom address placeholder — update in Footer.tsx</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-champagne" />
                <span>hello@jicoshoes.example (placeholder)</span>
              </p>
            </div>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-champagne font-sans font-semibold">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/70">
              <li>
                <Link to="/men" className="hover:text-champagne transition-colors">
                  Men’s Footwear
                </Link>
              </li>
              <li>
                <Link to="/women" className="hover:text-champagne transition-colors">
                  Women’s Footwear
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-champagne transition-colors">
                  Shop All Styles
                </Link>
              </li>
              <li>
                <Link to="/shop?filter=new" className="hover:text-champagne transition-colors">
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>

          {/* House */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-champagne font-sans font-semibold">
              The House
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/70">
              <li>
                <Link to="/about" className="hover:text-champagne transition-colors">
                  About JICO
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-champagne transition-colors">
                  Contact &amp; Inquiries
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-champagne transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-champagne transition-colors">
                  Shopping Bag
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Demo */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-champagne font-sans font-semibold">
              Atelier Dispatches (Demo)
            </h3>
            <p className="text-sm text-ivory/65 leading-relaxed">
              Preview the newsletter capture interface. Submissions remain strictly local in this
              demo build.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 bg-charcoal/80 border border-white/15 px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory/35 focus:outline-none focus:border-champagne"
              />
              <button
                type="submit"
                className="bg-champagne text-obsidian px-4 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-champagne-light transition-colors inline-flex items-center gap-1.5 shrink-0"
              >
                Join
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-ivory/45">
          <p>© {new Date().getFullYear()} JICO SHOES. Independent demonstration storefront.</p>
          <p>
            Sample pricing &amp; availability shown · No real payments processed · Ready for live
            inventory integration.
          </p>
        </div>
      </div>
    </footer>
  );
};
