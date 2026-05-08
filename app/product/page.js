import { products } from "../component/data";
import ErrorPage from "../error/page";
import ProductCard from "../productCard/page";
async function Product(){

  try{

    const res=await fetch("https://fakestoreapi.com/products")
      
    
  
  const data=await res.json();
  console.log("data1---> ",data);
  
  
  
   return (
    
     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-7  pb-15 pl-3 ">
       {data.map((product) => (
         <ProductCard key={product.id} 
         data={product}
         />
        ))}
   
        
       
      </div>
    );
  }
  catch(e){
return(<>
<div>
  <ErrorPage/>
</div>
</>)
  }
}
export default Product



     
     