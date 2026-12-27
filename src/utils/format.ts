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
        tone: 'bg-sage text-forest-dark border-forest/25',
      };
    case 'limited-demo':
      return {
        label: 'Sample · Limited',
        tone: 'bg-burgundy/10 text-burgundy border-burgundy/25',
      };
    case 'coming-soon':
      return {
        label: 'Preview Only',
        tone: 'bg-cream-dark text-charcoal border-charcoal/20',
      };
  }
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
