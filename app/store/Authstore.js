"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCartStore = create(
  persist(
    (set, get) => ({
      carts: {},

      addItem: (userEmail, item) => {
        const carts = get().carts;

        const userCart = carts[userEmail] || [];

        set({
          carts: {
            ...carts,
            [userEmail]: [...userCart, item],
          },
        });
      },

      removeItem: (userEmail, id) => {
        const carts = get().carts;

        const updatedCart = (carts[userEmail] || []).filter(
          (item) => item.id !== id
        );

        set({
          carts: {
            ...carts,
            [userEmail]: updatedCart,
          },
        });
      },

      getCart: (userEmail) => {
        return get().carts[userEmail] || [];
      },

      clearCart: (userEmail) => {
        const carts = get().carts;

        set({
          carts: {
            ...carts,
            [userEmail]: [],
          },
        });
      },
    }),
    {
      name: "multi-user-cart",
    }
  )
);

export default useCartStore;
