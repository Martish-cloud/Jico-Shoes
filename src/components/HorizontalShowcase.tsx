import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { KineticText } from './KineticText';

gsap.registerPlugin(ScrollTrigger);

interface HorizontalShowcaseProps {
  products: Product[];
}

/**
 * Scroll-linked horizontal showcase reel for New Arrivals.
 * On desktop, ScrollTrigger applies a gentle horizontal glide while preserving
 * natural vertical scrolling (zero scroll hijacking!). Manual prev/next buttons
 * allow quick browsing on every screen size.
 */
export const HorizontalShowcase: React.FC<HorizontalShowcaseProps> = ({ products }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || window.innerWidth < 1024) return;
    const section = sectionRef.current;
    const rail = railRef.current;
    if (!section || !rail) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        rail,
        { x: 36 },
        {
          x: -54,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'bottom 15%',
            scrub: 0.7,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollRail = (dir: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="bg-ivory py-20 sm:py-24 overflow-hidden border-b border-stonebg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-champagne-muted">
            04 // Horizontal Reel · Fresh Drops
          </p>
          <KineticText
            as="h2"
            mode="words"
            text="New Arrivals Showcase"
            className="font-display text-4xl sm:text-5xl text-obsidian mt-1"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollRail(-1)}
            className="w-10 h-10 rounded-full border border-obsidian/20 text-obsidian hover:bg-obsidian hover:text-champagne flex items-center justify-center transition-colors"
            aria-label="Scroll new arrivals left"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollRail(1)}
            className="w-10 h-10 rounded-full border border-obsidian/20 text-obsidian hover:bg-obsidian hover:text-champagne flex items-center justify-center transition-colors"
            aria-label="Scroll new arrivals right"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
          <Link
            to="/shop?filter=new"
            className="ml-2 text-xs font-mono uppercase tracking-[0.18em] text-obsidian hover:text-champagne-dark underline underline-offset-4"
          >
            All New
          </Link>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={railRef}
          className="flex gap-6 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory will-change-transform"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="snap-start shrink-0 w-[82vw] sm:w-[340px] lg:w-[350px]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
