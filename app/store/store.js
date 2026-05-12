import { create } from "zustand";
import { persist } from "zustand/middleware";
const UserCart = create(
    persist(
    (set, get) => ({
        cartItems: [],
        addToCart: (product) => {
            const { cartItems } = get();
            const existingItem = cartItems.find((item) => item.id === product.id);

            if (existingItem) {
                const updatedCart = cartItems.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
                set({ cartItems: updatedCart });
            }
            else {
                set({ cartItems: [...cartItems, { ...product, quantity: 1 }] });
            }
        },
        updateQuantity: (product) => {
          if(product.quantity > 0){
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
    }
    ),
    { name: 'shopping-cart' }
)
)
export default UserCart