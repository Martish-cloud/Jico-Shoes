import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Layers, Palette, ShieldCheck } from 'lucide-react';
import { MENS_CATEGORIES, WOMENS_CATEGORIES } from '../data/categories';
import { Reveal } from '../components/Reveal';
import { KineticText } from '../components/KineticText';

const PILLARS = [
  {
    icon: Palette,
    title: 'Obsidian & Champagne Identity',
    text: 'Deep matte black (#101010) and restrained champagne gold (#D4AF65) anchor the editorial moments, balanced against warm ivory (#F7F5F0) and crisp white shopping surfaces.',
  },
  {
    icon: Layers,
    title: 'Built for Real Inventory',
    text: 'Every product card, size chart, price, colour swatch, and category family reads from a single centralized TypeScript data file so your live SKU catalogue drops in effortlessly.',
  },
  {
    icon: Compass,
    title: 'Guided by Both Reference Sheets',
    text: 'Men’s formal, loafer, boot, athletic, and sandal families alongside Women’s heels, block sandals, wedges, sneakers, flats, and loafers mirror the two supplied catalogue references.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest Demo Framing',
    text: 'No fabricated founding years, invented customer reviews, fake live stock counters, or simulated real payment claims. Every placeholder is clearly marked for replacement.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-ivory min-h-screen">
      {/* Dark Hero */}
      <section className="bg-obsidian text-ivory border-b border-champagne/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <KineticText
              as="p"
              mode="typewriter"
              immediate
              staggerMs={26}
              text="ABOUT // JICO SHOES ATELIER"
              className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-champagne"
            />
            <KineticText
              as="h1"
              mode="chars"
              immediate
              staggerMs={22}
              text="Crafted Presence, Everyday Confidence."
              className="font-display text-5xl sm:text-6xl leading-[1.02]"
            />
            <p className="text-sm sm:text-base text-ivory/75 leading-relaxed max-w-xl">
              JICO SHOES is positioned as a refined footwear destination spanning tailored
              men’s leathers, modern minimalist sneakers, and architectural women’s heels and
              flats. This storefront demonstrates the brand system, interactive shopping flows,
              and modular catalogue architecture ready for live launch.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-champagne/25 shadow-luxury bg-charcoal">
              <img
                src="/images/editorial-atelier.jpg"
                alt="JICO SHOES footwear atelier aesthetic"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] uppercase tracking-[0.28em] text-champagne-muted">
              Brand Architecture
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-obsidian mt-1">
              Storefront Pillars
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PILLARS.map(({ icon: Icon, title, text }, idx) => (
            <Reveal key={title} delay={((idx % 2) + 1) as 1 | 2}>
              <div className="bg-white border border-stonebg rounded-2xl p-7 h-full space-y-3">
                <div className="w-11 h-11 rounded-full bg-obsidian text-champagne flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-2xl sm:text-3xl text-obsidian">{title}</h3>
                <p className="text-sm text-charcoal/75 leading-relaxed">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Palette Showcase */}
      <section className="bg-white border-y border-stonebg py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: 'Deep Black', hex: '#101010', cls: 'bg-[#101010] text-ivory' },
              { name: 'Charcoal', hex: '#252525', cls: 'bg-[#252525] text-ivory' },
              { name: 'Champagne Gold', hex: '#D4AF65', cls: 'bg-[#D4AF65] text-obsidian' },
              { name: 'Warm Ivory', hex: '#F7F5F0', cls: 'bg-[#F7F5F0] text-obsidian border border-stonebg' },
              { name: 'Light Stone', hex: '#EAE8E2', cls: 'bg-[#EAE8E2] text-obsidian' },
              { name: 'Pure White', hex: '#FFFFFF', cls: 'bg-white text-obsidian border border-stonebg' },
            ].map((swatch) => (
              <div key={swatch.hex} className={`rounded-xl p-4 h-28 flex flex-col justify-between ${swatch.cls}`}>
                <span className="text-xs font-medium">{swatch.name}</span>
                <span className="font-mono text-[11px] opacity-75">{swatch.hex}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reference Scope */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-champagne-muted">
              Catalogue Coverage
            </p>
            <h2 className="font-display text-4xl text-obsidian mt-1">
              Men’s &amp; Women’s Reference Scope
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-obsidian hover:text-champagne-dark"
          >
            Explore Sample Shop
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-stonebg rounded-2xl p-6 space-y-3">
            <h3 className="font-display text-3xl text-obsidian">Men’s Families (60 Ref. Styles)</h3>
            <ul className="space-y-2 text-xs text-charcoal/75">
              {MENS_CATEGORIES.map((c) => (
                <li key={c.id}>
                  <strong className="text-obsidian">{c.label}:</strong> {c.styles.join(', ')}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white border border-stonebg rounded-2xl p-6 space-y-3">
            <h3 className="font-display text-3xl text-obsidian">Women’s Families (50 Ref. Styles)</h3>
            <ul className="space-y-2 text-xs text-charcoal/75">
              {WOMENS_CATEGORIES.map((c) => (
                <li key={c.id}>
                  <strong className="text-obsidian">{c.label}:</strong> {c.styles.join(', ')}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
