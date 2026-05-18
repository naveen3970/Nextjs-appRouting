import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const UserCart = create(
  persist(
    (set, get) => ({
      cartItems: [],
      userCarts: {},
      addToCart: (product) => {
        const { cartItems } = get();
        const existingItem = cartItems.find((item) => item.id === product.id);
        if (existingItem) {
          const updatedCart = cartItems.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          );
          set({ cartItems: updatedCart });
        } else {
          set({ cartItems: [...cartItems, { ...product, quantity: 1 }] });
        }
      },
      updateQuantity: (product) => {
        if (product.quantity > 0) {
          const { cartItems } = get();
          const updatedCart = cartItems.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity - 1 } : item
          );
          set({ cartItems: updatedCart });
        }
      },
      removeFromCart: (product) =>
        set({ cartItems: get().cartItems.filter((item) => item.id !== product.id) }),
      clearCart: () => set({ cartItems: [] }),

      // From Store 2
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
      name: 'cart-storage', 
    }
  )
);

export default UserCart;
