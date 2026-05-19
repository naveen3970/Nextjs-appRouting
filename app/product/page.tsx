interface ProductType {
  id: number;
  title: string;
  price: number;
  image: string;
 description:string
}

import ProductCard from "../productCard/page";

async function Product() {
  const res = await fetch("http://localhost:3000/ApiGeneration/data");
  const data: ProductType[] = await res.json();

  console.log("data1--->", data);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-7 pb-15 pl-3">
      {data.map((product) => (
        <ProductCard key={product.id} data={product} />
      ))}
    </div>
  );
}

export default Product;




     
     