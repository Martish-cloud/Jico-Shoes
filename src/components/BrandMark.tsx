import React from 'react';
import { cn } from '../utils/format';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Official JICO SHOES typographic wordmark paired with a minimalist
 * footwear silhouette emblem in Burgundy (#702638), Forest Green (#355B43),
 * Cream (#F4EBDD), and muted champagne gold (#B99A62).
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'dark',
  compact = false,
  className,
}) => {
  const isLight = variant === 'light';

  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <svg
        width={compact ? 28 : 34}
        height={compact ? 20 : 25}
        viewBox="0 0 40 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M4 21.5C8.5 21.5 13 21.5 18 21.5C23 21.5 28.5 21.5 34.5 20.5C36.5 20.15 37.5 18.8 36.7 17.5C35.8 16.05 33.4 15.4 30.8 14.8C27.2 14 23.4 12.1 20.6 8.9C19.6 7.75 18.1 7.6 17.1 8.6L14.2 11.4C12.9 12.6 10.9 12.9 9.3 12.1L6.6 10.7C5.4 10.1 4 10.95 4 12.3V21.5Z"
          stroke={isLight ? '#D3BA8A' : '#702638'}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M3 24.5H37"
          stroke={isLight ? '#F4EBDD' : '#355B43'}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M16.5 13.5L21 15.6"
          stroke={isLight ? '#B99A62' : '#B99A62'}
          strokeWidth="1.45"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display tracking-[0.2em] font-semibold uppercase',
            compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-[23px]',
            isLight ? 'text-cream' : 'text-burgundy',
          )}
        >
          JICO{' '}
          <span className={isLight ? 'text-champagne-light' : 'text-forest'}>SHOES</span>
        </span>
        {!compact && (
          <span
            className={cn(
              'text-[9px] tracking-[0.34em] uppercase mt-1 font-sans',
              isLight ? 'text-cream/65' : 'text-charcoal/65',
            )}
          >
            Footwear Atelier
          </span>
        )}
      </span>
    </span>
  );
};
