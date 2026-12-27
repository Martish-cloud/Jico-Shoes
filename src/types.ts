export type Gender = 'men' | 'women';

export type AvailabilityStatus = 'in-stock-demo' | 'limited-demo' | 'coming-soon';

export interface ColorOption {
  name: string;
  hex: string;
  image?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  gender: Gender;
  category: string;
  categoryGroup: string;
  price: number;
  compareAtPrice?: number;
  currency: 'USD';
  description: string;
  highlights: string[];
  materials: string;
  soleType: string;
  fitNotes: string;
  images: string[];
  sizes: string[];
  colors: ColorOption[];
  availability: AvailabilityStatus;
  featured: boolean;
  newArrival: boolean;
  bestSellerDemo: boolean;
  isDemoProduct: true;
  referenceNote: string;
}

export interface CategoryMeta {
  id: string;
  label: string;
  gender: Gender;
  group: string;
  image: string;
  styles: string[];
  description: string;
}

export interface CartItem {
  key: string;
  productId: string;
  size: string;
  color: string;
  quantity: number;
}

export interface OrderDemoRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  paymentMethod: 'card-demo' | 'upi-demo' | 'cod-demo';
  items: Array<{
    productId: string;
    name: string;
    image: string;
    size: string;
    color: string;
    quantity: number;
    unitPrice: number;
  }>;
  subtotal: number;
  shipping: number;
  total: number;
}

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'name-asc';
