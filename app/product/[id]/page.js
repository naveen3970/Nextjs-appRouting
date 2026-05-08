
export default async function Page({ params }) {
  const { id,name } = await params; 
  return (<>
  <div>Product ID is: {id}</div>;
  <div>Product ID is: {name}</div>;
  
  </>)
}


