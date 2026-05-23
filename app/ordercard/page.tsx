"use client";
import type { Order } from "@/store/ordersSlice";

function OrderCard({ order }: { order: Order }) {

  const formattedDate = new Date(order.createdAt).toLocaleString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  const statusColors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-700",
    confirmed: "bg-green-100 text-green-700",
    delivered: "bg-blue-100 text-blue-700",
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
    
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <div>
          <p className="text-xs text-gray-400 mb-1">Order ID</p>
          <p className="font-mono text-sm font-semibold text-gray-700">{order.id}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400">{formattedDate}</p>
          <span
            className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-semibold capitalize ${
              statusColors[order.status] || "bg-gray-100 text-gray-600"
            }`}
          >
            {order.status}
          </span>
        </div>
      </div>


      <hr className="border-gray-100 mb-4" />

      <div className="flex flex-col gap-3">
        {order.items.map((item) => (
          <div key={item.id} className="flex items-center gap-3">

            <img
              src={item.image}
              alt={item.name}
              className="w-14 h-14 object-contain rounded-lg bg-gray-50 border border-gray-100"
            />

            <div className="flex-grow">
              <p className="text-sm font-medium text-gray-700 leading-tight">
                {item.name.length > 45
                  ? `${item.name.slice(0, 45)}...`
                  : item.name}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                ${item.price} × {item.quantity}
              </p>
            </div>
           
            <p className="text-sm font-semibold text-gray-700 ml-auto">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}
      </div>

     
      <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
        <span className="text-gray-500 text-sm">
          {order.items.reduce((sum, item) => sum + item.quantity, 0)} item(s)
        </span>
        <div className="text-right">
          <p className="text-xs text-gray-400">Order Total</p>
          <p className="text-lg font-bold text-green-600">
            ${order.total.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default OrderCard