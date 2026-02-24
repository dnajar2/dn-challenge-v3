'use client';
import { createContext, useContext, useState, ReactNode } from 'react';
import { Product, ProductVariant } from '@/lib/types/product';

export type CartItem = { 
  product: Product; 
  variant: ProductVariant | null;
  quantity: number;
};

export const ADD_TO_CART_DELAY = 1200;

type CartContextType = {
  items: CartItem[];
  addToCart: (product: Product, variant: ProductVariant | null, onDone?: () => void) => void;
  removeFromCart: (productId: string) => void;
  totalItems: number;
  bagTotal: number;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const addToCart = (product: Product, variant: ProductVariant | null, onDone?: () => void) => {
    setTimeout(() => {
      setItems((prev) => {
        const existing = prev.find((i) => 
          variant ? i.variant?.id === variant.id : i.product.id === product.id
        );
        if (existing) {
          return prev.map((i) =>
            (variant ? i.variant?.id === variant.id : i.product.id === product.id)
              ? { ...i, quantity: i.quantity + 1 }
              : i
          );
        }
        return [...prev, { product, variant, quantity: 1 }];
      });
      const variantTitle = variant ? ` (${variant.title})` : '';
      setToast(`${product.title}${variantTitle} added to bag`);
      setTimeout(() => setToast(null), 3000);
      onDone?.();
    }, ADD_TO_CART_DELAY);
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  const bagTotal = items.reduce(
    (sum, i) => {
      const price = i.variant?.price?.amount ?? i.product.priceRange?.minVariantPrice?.amount ?? 0;
      return sum + price * i.quantity;
    },
    0,
  );

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, totalItems, bagTotal }}>
      {children}
      {toast && (
        <div className='fixed bottom-6 right-6 z-[9999] flex items-center gap-2 bg-gray-900 text-white text-sm px-4 py-3 rounded-xl shadow-xl'>
          <span>✓</span>
          <span>{toast}</span>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
