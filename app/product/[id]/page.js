'use client';

import { useEffect, useState , use } from 'react';
import UserCart from '@/app/store/store';
import Link from 'next/link';

export default function Page({ params }) {

  const { id } = use(params);

  const addToCart = UserCart((state) => state.addToCart);

  const [product, setProduct] = useState(null);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        const data = await res.json();

        setProduct(data);

      } catch (error) {
        console.error('Failed to fetch product:', error);
      }
    }

    if (id) {
      fetchProduct();
    }
  }, [id]);

  if (!product) {
    return (
      <div className="flex justify-center items-center h-screen text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="w-[97vw] min-h-screen flex justify-center items-center p-6">

      <div className="flex flex-col md:flex-row gap-8 bg-gray-200 p-6 rounded-xl shadow-lg max-w-4xl">

        {/* Product Image */}
        <div className="flex justify-center items-center w-full md:w-1/2">
          <img
            src={product.image}
            alt={product.title}
            className="h-72 object-contain bg-white p-4 rounded-lg"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-center w-full md:w-1/2">

          <h1 className="text-2xl font-bold text-gray-800">
            {product.title}
          </h1>

          <p className="text-gray-600 mt-4">
            {product.description}
          </p>

          <h2 className="text-2xl font-semibold text-green-600 mt-4">
            ${product.price}
          </h2>

          <div className="flex gap-4 mt-6">

            <button
              onClick={() => addToCart(product)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
            >
              Add To Cart
            </button>

            <Link href="/cart">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg">
                Go To Cart
              </button>
            </Link>

          </div>
        </div>
      </div>
    </div>
  );
}









