import Link from "next/link";
function ProductCard({ product }) {
  return (

    <div className="shadow-lg rounded-lg p-2 shadow-blue-400 w-[210px] ">


        <Link href={`/product/${product.id}`}>
      <div className="text-center ">

          <img src={product.images}  className="rounded-lg object-fill w-[200px] h-[200px]" />
      </div>
        </Link>

      <div>
      <div className="font-bold">{product.title}

      </div>

      <p>
        <span>

          {product.description.length > 20 ? `${product.description.slice(0, 20)}...` : product.description}
        </span>
      </p>
      <span>Price:${product.price}</span>

    </div >
    </div>
  );
}
export default ProductCard


