
function ProductCard({ product }){
     return (
        
        <div className="shadow-lg rounded-lg p-2 shadow-blue-400">

        
    <div  className="text-center">
        <img src={product.images} className="rounded-lg"/>

      <div className="font-bold">{product.title}</div>
      
      <p>
        <span>
           
        {product.description.length>25?`${product.description.slice(0,25)}...`:product.description}
        </span>
        </p>
      <span>Price:${product.price}</span>
    </div>

    </div>
  );
}
export default ProductCard


