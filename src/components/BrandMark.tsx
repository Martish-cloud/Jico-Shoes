import React from 'react';
import { cn } from '../utils/format';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Original JICO SHOES typographic wordmark paired with a minimalist
 * footwear silhouette emblem. Zero third-party branding.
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
        width={compact ? 26 : 32}
        height={compact ? 20 : 24}
        viewBox="0 0 40 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M4 21.5C8.5 21.5 13 21.5 18 21.5C23 21.5 28.5 21.5 34.5 20.5C36.5 20.15 37.5 18.8 36.7 17.5C35.8 16.05 33.4 15.4 30.8 14.8C27.2 14 23.4 12.1 20.6 8.9C19.6 7.75 18.1 7.6 17.1 8.6L14.2 11.4C12.9 12.6 10.9 12.9 9.3 12.1L6.6 10.7C5.4 10.1 4 10.95 4 12.3V21.5Z"
          stroke="#D4AF65"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M3 24.5H37"
          stroke={isLight ? '#F7F5F0' : '#101010'}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path d="M16.5 13.5L21 15.6" stroke="#D4AF65" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display tracking-[0.22em] font-semibold uppercase',
            compact ? 'text-lg' : 'text-xl sm:text-[22px]',
            isLight ? 'text-ivory' : 'text-obsidian',
          )}
        >
          JICO <span className="text-champagne">SHOES</span>
        </span>
        {!compact && (
          <span
            className={cn(
              'text-[9px] tracking-[0.34em] uppercase mt-1 font-sans',
              isLight ? 'text-ivory/55' : 'text-charcoal/60',
            )}
          >
            Footwear Atelier
          </span>
        )}
      </span>
    </span>
  );
};
