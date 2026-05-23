"use client";
import Image from "next/image";
import Link from "next/link";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
  category: string;
  rating: { rate: number; count: number };
}

function ProductCard({ data }: { data: Product }) {
  return (

    // ----------------------------------------------------------------------------
    <Link href={`/product/${data.id}`}>
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-3 cursor-pointer border border-gray-100 hover:border-blue-200 h-full flex flex-col">

        <div className="flex justify-center items-center h-44 bg-gray-50 rounded-lg mb-3 ">
          <Image
            src={data.image}
            alt={data.title}
            
            width={100}
            height={100}
            objectFit="contain"
          />
        </div>


        <div className="flex flex-col flex-grow gap-1 text-center">
  
          <span className="text-xs text-blue-500 font-medium capitalize">
            {data.category}
          </span>

          <h3 className="font-semibold text-gray-800 text-sm leading-tight">
            {data.title.length > 50
              ? `${data.title.slice(0, 50)}...`
              : data.title}
          </h3>

          <div className="flex items-center gap-1 text-xs text-gray-500">
            <span className="text-yellow-400">★</span>
            <span>{data.rating.rate}</span>
            <span>({data.rating.count})</span>
          </div>

   
          <div className="mt-auto pt-2 text-center">
            <span className="text-lg font-bold text-green-600 ">
              Price:${data.price}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard