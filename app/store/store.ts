import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Product {
  id: string | number;
  name: string;
  price: number;
  quantity: number;
}

interface CartState {
  userCarts: Record<string, Product[]>;
  getCartItems: (userId: string | number) => Product[];
  addToCart: (userId: string | number, product: Product) => void;
  removeFromCart: (userId: string | number, productId: string | number) => void;
  updateQuantity: (userId: string | number, productId: string | number, delta: number) => void;
  clearCart: (userId: string | number) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      userCarts: {},

      getCartItems: (userId) => get().userCarts[userId] || [],

      addToCart: (userId, product) => {
        set((state) => {
          const currentCart = state.userCarts[userId] || [];
          const existingItem = currentCart.find((item) => item.id === product.id);

          let updatedCart;
          if (existingItem) {
            updatedCart = currentCart.map((item) =>
              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            );
          } else {
            updatedCart = [...currentCart, { ...product, quantity: 1 }];
          }

          return {
            userCarts: { ...state.userCarts, [userId]: updatedCart },
          };
        });
      },

      updateQuantity: (userId, productId, delta) => {
        set((state) => {
          const currentCart = state.userCarts[userId] || [];
          const updatedCart = currentCart.map((item) => {
            if (item.id === productId) {
              const newQty = item.quantity + delta;
              return { ...item, quantity: Math.max(0, newQty) };
            }
            return item;
          }).filter(item => item.quantity > 0); 

          return {
            userCarts: { ...state.userCarts, [userId]: updatedCart },
          };
        });
      },

      removeFromCart: (userId, productId) => {
        set((state) => ({
          userCarts: {
            ...state.userCarts,
            [userId]: (state.userCarts[userId] || []).filter((i) => i.id !== productId),
          },
        }));
      },

      clearCart: (userId) => {
        set((state) => ({
          userCarts: { ...state.userCarts, [userId]: [] },
        }));
      },
    }),
    {
      name: 'multi-user-cart-storage', // Key for LocalStorage
    }
  )
);
