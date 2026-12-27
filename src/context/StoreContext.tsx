import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem, OrderDemoRecord, Product } from '../types';
import { getProductById } from '../data/products';

interface ToastMessage {
  id: number;
  text: string;
  tone?: 'gold' | 'dark';
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  orders: OrderDemoRecord[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  toast: ToastMessage | null;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  addToCart: (product: Product, size: string, color: string, quantity?: number) => void;
  updateCartQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  placeDemoOrder: (order: Omit<OrderDemoRecord, 'orderNumber' | 'createdAt'>) => OrderDemoRecord;
  showToast: (text: string, tone?: 'gold' | 'dark') => void;
}

const STORAGE_CART = 'jico_shoes_cart_v1';
const STORAGE_WISHLIST = 'jico_shoes_wishlist_v1';
const STORAGE_ORDERS = 'jico_shoes_demo_orders_v1';

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_CART, []));
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage(STORAGE_WISHLIST, []));
  const [orders, setOrders] = useState<OrderDemoRecord[]>(() => readStorage(STORAGE_ORDERS, []));
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
    } catch {
      /* ignore quota errors */
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(wishlist));
    } catch {
      /* ignore quota errors */
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orders));
    } catch {
      /* ignore quota errors */
    }
  }, [orders]);

  const showToast = useCallback((text: string, tone: 'gold' | 'dark' = 'dark') => {
    const id = Date.now();
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 2800);
  }, []);

  const addToCart = useCallback(
    (product: Product, size: string, color: string, quantity = 1) => {
      const key = `${product.id}__${size}__${color}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
          );
        }
        return [...prev, { key, productId: product.id, size, color, quantity }];
      });
      showToast(`Added ${product.name} (${size}) to bag`, 'gold');
    },
    [showToast],
  );

  const updateCartQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item)),
    );
  }, []);

  const removeFromCart = useCallback(
    (key: string) => {
      setCart((prev) => prev.filter((item) => item.key !== key));
      showToast('Removed item from bag');
    },
    [showToast],
  );

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlist((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          showToast(`Removed ${product.name} from wishlist`);
          return prev.filter((id) => id !== product.id);
        }
        showToast(`Saved ${product.name} to wishlist`, 'gold');
        return [...prev, product.id];
      });
    },
    [showToast],
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist],
  );

  const placeDemoOrder = useCallback(
    (order: Omit<OrderDemoRecord, 'orderNumber' | 'createdAt'>): OrderDemoRecord => {
      const orderNumber = `JC-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
      const record: OrderDemoRecord = {
        ...order,
        orderNumber,
        createdAt: new Date().toISOString(),
      };
      setOrders((prev) => [record, ...prev]);
      setCart([]);
      showToast(`Demo order ${orderNumber} recorded`, 'gold');
      return record;
    },
    [showToast],
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = getProductById(item.productId);
        return sum + (product ? product.price * item.quantity : 0);
      }, 0),
    [cart],
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      orders,
      cartCount,
      cartSubtotal,
      isCartOpen,
      isSearchOpen,
      quickViewProduct,
      toast,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      openSearch: () => setIsSearchOpen(true),
      closeSearch: () => setIsSearchOpen(false),
      openQuickView: (product) => setQuickViewProduct(product),
      closeQuickView: () => setQuickViewProduct(null),
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      placeDemoOrder,
      showToast,
    }),
    [
      cart,
      wishlist,
      orders,
      cartCount,
      cartSubtotal,
      isCartOpen,
      isSearchOpen,
      quickViewProduct,
      toast,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      placeDemoOrder,
      showToast,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
