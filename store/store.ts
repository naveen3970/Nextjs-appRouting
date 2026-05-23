

import  { create } from "zustand";
import { persist } from "zustand/middleware";

import { createCartSlice, type CartSlice } from "./cartSlice";
import { createOrdersSlice,type OrdersSlice } from "./ordersSlice";
import { createProductsSlice,type ProductsSlice } from "./productsSlice";

type StoreState = CartSlice & OrdersSlice & ProductsSlice;

const useStore = create<StoreState>()(
  persist(
    (set, get) => ({

      ...createCartSlice(set, get),
      ...createOrdersSlice(set, get),
      ...createProductsSlice(set),
    }),
    {
      name: "lingopolo-store", 

      partialize: (state) => ({
        userCarts: state.userCarts,
        userOrders: state.userOrders,
      }),
    }
  )
);

export default useStore;
