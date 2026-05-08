

import { products } from "@/app/component/data";
import ErrorPage from "@/app/error/page";

export default async function Page({ params }) {
  const { id } = await params; 
  try{

    const productData=await fetch(`https://fakestoreapi.com/products/${id}`)

    const product=await productData.json()
     return (<>
    <div className="container-div  w-[97vw] h-[83vh] flex justify-center items-center pb-6">

      <div className="flex flex-col  md:flex-row justify-center items-center   max-w-2xl mx-auto rounded-xl overflow-hidden bg-gray-300 p-6 gap-6">

        <div className="flex flex-col ">
                 <img src={product.image}  className="rounded-lg bg-white "/>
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

  catch(e) {
   
    return <div>
      <ErrorPage/>
    </div>;
  }
}



