import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const NotFoundPage: React.FC = () => (
  <div className="bg-ivory min-h-[65vh] flex items-center justify-center px-4 py-20">
    <div className="text-center space-y-5 max-w-md">
      <p className="font-display text-7xl text-champagne">404</p>
      <h1 className="font-display text-4xl text-obsidian">Page Not Found</h1>
      <p className="text-sm text-charcoal/70">
        The route you opened does not exist in this JICO SHOES storefront.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 bg-obsidian text-champagne px-6 py-3 text-xs uppercase tracking-[0.22em] font-semibold hover:bg-champagne hover:text-obsidian transition-colors"
      >
        Return Home
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  </div>
);
