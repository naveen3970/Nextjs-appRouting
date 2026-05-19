import Link from "next/link";
interface Productitem {
  id: string | number;
  image: string;
  title: string;
  description:string;
  price:number;
}
interface ProductCardProps {
  data: Productitem;
}


function ProductCard({ data }:ProductCardProps) {
  return (

    <div className="shadow-lg rounded-lg p-2 shadow-blue-400 w-[210px] ">


        <Link href={`/product/${data.id}`}>
      <div className="text-center ">

          <img src={data.image}  className="rounded-lg object-fill w-[200px] h-[200px]" />
      </div>
        </Link>

      <div>
      <div className="font-bold">{data.title.length > 15 ? `${data.title.slice(0, 15)}...` : data.title}

      </div>

      <p>
        <span>

          {data.description.length > 20 ? `${data.description.slice(0, 20)}...` : data.description}
        </span>
      </p>
      <span>Price:${data.price}</span>

    </div >
    </div>
  );
}
export default ProductCard


