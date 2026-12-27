import React from 'react';
import { Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { cn } from '../utils/format';

export const Toast: React.FC = () => {
  const { toast } = useStore();
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[60] max-w-sm animate-fade-up"
    >
      <div
        className={cn(
          'flex items-center gap-2.5 px-4 py-3 rounded-lg shadow-luxury border text-xs tracking-wide font-medium',
          toast.tone === 'gold'
            ? 'bg-obsidian text-champagne border-champagne/40'
            : 'bg-charcoal text-ivory border-white/15',
        )}
      >
        <Check className="w-4 h-4 shrink-0" />
        <span>{toast.text}</span>
      </div>
    </div>
  );
};
