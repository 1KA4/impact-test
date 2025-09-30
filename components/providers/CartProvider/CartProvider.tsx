'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from 'react';
import { Product, CartItem } from '@/types';
import {
  CartContextValue,
  initialCartState,
  calculateCartTotals,
} from '@/lib/cart';
import { CART_CONFIG } from '@/lib/constants';
import { safeJsonParse } from '@/lib/utils';

const CartContext = createContext<CartContextValue | undefined>(undefined);

interface CartProviderProps {
  children: React.ReactNode;
}

export default function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const stored = localStorage.getItem(CART_CONFIG.STORAGE_KEY);
      if (stored) {
        const parsed = safeJsonParse<{ state: { items: CartItem[] } }>(stored, {
          state: { items: [] },
        });
        setItems(parsed.state.items || []);
      }
    } catch (error) {
      console.error('Failed to load cart from localStorage', error);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    try {
      const dataToStore = {
        state: { items },
        version: CART_CONFIG.STORAGE_VERSION,
      };
      localStorage.setItem(
        CART_CONFIG.STORAGE_KEY,
        JSON.stringify(dataToStore)
      );
    } catch (error) {
      console.error('Failed to save cart to localStorage', error);
    }
  }, [items, isHydrated]);

  const addItem = useCallback((product: Product, quantity: number = 1) => {
    setItems(prevItems => {
      const existingItem = prevItems.find(
        item => item.product.id === product.id
      );

      if (existingItem) {
        return prevItems.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevItems, { product, quantity }];
      }
    });
  }, []);

  const removeItem = useCallback((productId: number) => {
    setItems(prevItems =>
      prevItems.filter(item => item.product.id !== productId)
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: number, quantity: number) => {
      if (quantity <= 0) {
        removeItem(productId);
        return;
      }

      setItems(prevItems =>
        prevItems.map(item =>
          item.product.id === productId ? { ...item, quantity } : item
        )
      );
    },
    [removeItem]
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const isInCart = useCallback(
    (productId: number): boolean => {
      return items.some(item => item.product.id === productId);
    },
    [items]
  );

  const cartState = useMemo(() => calculateCartTotals(items), [items]);

  const value: CartContextValue = useMemo(
    () => ({
      ...cartState,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      isInCart,
    }),
    [cartState, addItem, removeItem, updateQuantity, clearCart, isInCart]
  );

  if (!isHydrated) {
    const emptyValue: CartContextValue = {
      ...initialCartState,
      addItem: () => {},
      removeItem: () => {},
      updateQuantity: () => {},
      clearCart: () => {},
      isInCart: () => false,
    };
    return (
      <CartContext.Provider value={emptyValue}>{children}</CartContext.Provider>
    );
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
