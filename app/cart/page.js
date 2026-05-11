'use client';

import UserCart from '../store/store';
import { useRouter } from 'next/navigation';

export default function Cartpage() {

  const router = useRouter();

  const cartItems = UserCart((state) => state.cartItems);

  const addToCart = UserCart((state) => state.addToCart);

  const removeFromCart = UserCart((state) => state.removeFromCart);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">

      <div className="w-full max-w-3xl bg-white p-6 rounded-xl shadow-lg">

        {/* Back Button */}
        <button
          onClick={() => router.push('/dashboard')}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded mb-6"
        >
          Back
        </button>

        <h1 className="text-3xl font-bold mb-6">
          Your Cart
        </h1>

        {cartItems.length === 0 ? (

          <div className="text-center text-gray-500 text-xl py-10">
            No items in cart
          </div>

        ) : (

          <>
            <div className="space-y-5">

              {cartItems.map((item) => (

                <div
                  key={item.id}
                  className="flex flex-col md:flex-row justify-between items-center gap-4 bg-gray-50 p-4 rounded-lg shadow"
                >

                  {/* Product Info */}
                  <div className="flex items-center gap-4">

                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-24 h-24 object-contain bg-white rounded p-2"
                    />

                    <div>
                      <h2 className="font-semibold text-lg">
                        {item.title}
                      </h2>

                      <p className="text-gray-600">
                        ${item.price}
                      </p>

                      <p className="text-gray-600">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">

                    <button
                      onClick={() => addToCart(item)}
                      className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
                    >
                      +
                    </button>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                    >
                      Remove
                    </button>

                  </div>

                </div>
              ))}
            </div>

            {/* Total */}
            <div className="mt-8 flex justify-between items-center bg-gray-200 p-4 rounded-lg">

              <h2 className="text-2xl font-bold">
                Total: ${total.toFixed(2)}
              </h2>

              <button
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
              >
                Order Now
              </button>

            </div>
          </>
        )}
      </div>
    </div>
  );
}
