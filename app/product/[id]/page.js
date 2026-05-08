

import { products } from "@/app/component/data";

export default async function Page({ params }) {
  const { id } = await params; 
console.log(id);



  const product = products.find((p) => p.id === id);
console.log(product);

  if (!product) return <h1>Product Not Found</h1>;




 return (<>
    <div className="container-div  w-[97vw] h-[83vh] flex justify-center items-center ">

      <div className="flex flex-col  md:flex-row justify-center items-center   max-w-2xl mx-auto rounded-xl overflow-hidden bg-gray-300 p-6 gap-6">

        <div className="flex flex-col ">
                 <img src={product.images}  className="rounded-lg "/>
        </div>
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h2 className="text-2xl font-bold text-gray-800">
            {product.title}
          </h2>
          <p className="text-sm text-gray-500 my-2">
            {product.description}
          </p>
          <div className="text-lg font-semibold text-green-600">
            Price: ${product.price}
          </div>
        </div>
      </div>
    </div>
  </>
  )
}