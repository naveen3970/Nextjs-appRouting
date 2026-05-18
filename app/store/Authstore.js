import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create()(
  persist(
    (set, get) => ({

      userCarts: {},

      storedItems: (userId, product) => {
        if (!userId) return;
        
        set((state) => {
          const currentUserCart = state.userCarts[userId] || [];
          return {
            userCarts: {
              ...state.userCarts,
              [userId]: [...currentUserCart, product],
            },
          };
        });
      },
      getCartItems: (userId) => {
        const state = get();
        return userId ? state.userCarts[userId] || [] : [];
      },
    }),
    {
      name: 'multi-user-cart-storage', 
    }
  )
);
