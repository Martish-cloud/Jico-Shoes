export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function availabilityLabel(
  status: 'in-stock-demo' | 'limited-demo' | 'coming-soon',
): { label: string; tone: string } {
  switch (status) {
    case 'in-stock-demo':
      return {
        label: 'Sample · Available',
        tone: 'bg-emerald-950/10 text-emerald-900 border-emerald-900/20',
      };
    case 'limited-demo':
      return {
        label: 'Sample · Limited',
        tone: 'bg-champagne/20 text-obsidian border-champagne/40',
      };
    case 'coming-soon':
      return {
        label: 'Preview Only',
        tone: 'bg-obsidian/10 text-charcoal border-obsidian/20',
      };
  }
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
