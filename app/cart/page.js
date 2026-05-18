'use client';

import { useSession } from 'next-auth/react';
import UserCart from '@/app/store/store';
import { useRouter } from 'next/navigation';

export default function Cartpage() {
  const { data: session } = useSession();
  const userid=UserCart((state)=>state.cartItems.id)
  const cartItems = UserCart((state) => state.cartItems);
  const addToCart = UserCart((state) => state.addToCart);
  const clearCart = UserCart((state) => state.clearCart);
  const updateQuantity = UserCart((state) => state.updateQuantity)
  const removeFromCart = UserCart((state) => state.removeFromCart)
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const handleDelete = (item) => {
    removeFromCart(item)
    handleCheckout()
  }
  const handleCheckout = async () => {
    const response = await fetch("http://localhost:3000/ApiGeneration/cart", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: cartItems }),
    });

    if (response.ok) {

      alert('Order successful!');
    }
  };


  const handleClear = () => {
    handleCheckout()
    clearCart()
    console.log(session.user.id);
    
  }




  if (!session || cartItems.length === 0) return (
    <div className="flex items-center justify-between bg-white shadow p-4 rounded-lg">
      <div className="text-center text-gray-500 mt-10">
        No items in the Cart
      </div>
    </div>
  )
  const router = useRouter()
  return (<>

    <div className="flex justify-center items-center h-[92vh] ">


      <div className="w-full max-w-sm sm:max-w-md md:max-w-lg p-6 rounded-lg bg-white">


        <button
          onClick={() => router.push("/dashboard")}
          className="bg-blue-400 mb-4 px-4 py-2 border rounded hover:bg-blue-400 text-white"
        >
          Back 
        </button>

        <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

        {cartItems.length === 0 ? (

          <div className="text-center text-gray-500 mt-10 ">
            No items in the Cart
          </div>

        ) : (
          <>

            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-evenly bg-white shadow-lg shadow-blue-400 p-4 rounded-lg gap-5"
                >

                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20  rounded"
                    />

                    <div className='gap-2'>

                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-gray-500">
                        ${item.price} x {item.quantity}
                      </p>
                    </div>
                  </div>


                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        updateQuantity(item)
                      }
                      className="px-2 py-1 bg-gray-200 rounded"
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        addToCart(item)
                      }
                      className="px-2 py-1 bg-gray-200 rounded"
                    >
                      +
                    </button>
                  </div>


                  <button
                    onClick={() => removeFromCart(item)}
                    className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-700"
                  >
                    Remove
                  </button>
                  <button
                    onClick={() => handleDelete(item)}
                    className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-700"
                  >
                    Buy
                  </button>
                </div>

              ))}
            </div>


            <div className="mt-6 p-4 bg-gray-100 rounded-lg flex justify-between items-center">
              <h3 className="text-lg font-semibold">
                Total: ${total.toFixed(2)}
              </h3>
<div className="font-bold text-xl">
                     {session?.user?.name}
                     
                </div>
              <button
                onClick={handleClear}
                className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-700"
              >
                Buy All
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  </>
  );
};

