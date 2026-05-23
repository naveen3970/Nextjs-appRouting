"use client"
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import useStore from "@/store/store";
import OrderCard from "../ordercard/page";
import { useMemo } from "react";

export default function OrdersPage() {
  const { data: session } = useSession();
  const router = useRouter();

  const userId = (session?.user )?.id?.toString() || session?.user?.email || "";

  
  const orders = useStore((state) => state.userOrders[userId]||[]);
  // const sortOrders=[...orders].sort((a,b)=>new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  const sortedOrders = useMemo(() => {
  return [...orders].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() -
      new Date(a.createdAt).getTime()
  );
}, [orders]);


  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] gap-4">
        <p className="text-xl text-gray-500">Please log in to view your orders</p>
        <button
          onClick={() => router.push("/login")}
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24 px-4 py-6">
      <div className="max-w-3xl mx-auto">
    
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => router.push("/product")}
            className="bg-blue-400 text-white px-4 py-2 rounded-lg hover:bg-blue-500 text-sm"
          >
             Shop
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Order History</h1>
            <p className="text-gray-500 text-sm">
              {sortedOrders.length === 0
                ? "No orders yet"
                : `${sortedOrders.length} order${sortedOrders.length > 1 ? "s" : ""} placed`}
            </p>
          </div>
        </div>
        {sortedOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
         
            <p className="text-xl text-gray-400">No orders yet</p>
            <p className="text-gray-400 text-sm text-center">
              Your past orders will appear here after you buy something
            </p>
            <button
              onClick={() => router.push("/product")}
              className="mt-2 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          
          <div className="flex flex-col gap-4">
            {sortedOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}






