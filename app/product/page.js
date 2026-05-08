import { products } from "../component/data";
import ProductCard from "../productCard/page";
function Product(){

 return (
   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-7   ">
     {products.map((product) => (
       <ProductCard key={product.id} 
       product={product}
       />
      ))}
     
      
     
    </div>
  );

}
export default Product



     
     