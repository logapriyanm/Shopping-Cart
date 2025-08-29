import { useEffect, useState, useContext } from "react"
import { cartContext } from "./cartContext";

const ViewCart = () => {
  const {cart}=useContext(cartContext);

  const [total, setTotal] = useState(0);
  useEffect(()=>{
    setTotal(cart.reduce((acc,curr)=>acc+parseInt(curr.amt),0));
  },[cart])
  return (
    <>
      <h1 className="text-2xl font-semibold">Cart Products</h1>
      <div className="flex flex-col p-4">
        {
          cart.map((product) => (
            <div className="flex gap-2 items-center mb-5 border border-gray-300" key={product.id}>
              <div className="w-[100px] h-[100px]">
                <img src={product.pic} alt="image" className="w-full h-full" />
              </div>
              <div>
                <h3>{product.name}</h3>
                <p>{product.amt}</p>
              </div>
            </div>
          ))
        }

      </div>
      <h3 className="text-base font-semibold">Total Amount Rs: {total}</h3>
    </>
  )
}

export default ViewCart
