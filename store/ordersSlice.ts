

import type{ Product } from "./cartSlice";

export interface Order {
  id: string;           
  userId: string;      
  items: Product[];    
  total: number;       
  status: "pending" | "confirmed" | "delivered";
  createdAt: string;    
}

export interface OrdersSlice {
  userOrders: Record<string, Order[]>;
  // getOrders: (userId: string) => Order[];

  placeOrder: (userId: string, items: Product[], total: number) => Order;

  clearOrders: (userId: string) => void;
}

export const createOrdersSlice = (set: any, get: any): OrdersSlice => ({
  userOrders: {},




  placeOrder: (userId: string, items: Product[], total: number) => {

    const newOrder: Order = {

      id: `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      userId,
      items: [...items], 
      total,
      status: "confirmed", 
      createdAt: new Date().toISOString(), 
    };

    set((state: any) => {
      const existingOrders = state.userOrders[userId] || [];
      return {
        userOrders: {
          ...state.userOrders,
          [userId]: [...existingOrders, newOrder],
        },
      };
    });

    return newOrder; 
  },

  clearOrders: (userId: string) => {
    set((state: any) => ({
      userOrders: {
        ...state.userOrders,
        [userId]: [],
      },
    }));
  },
});