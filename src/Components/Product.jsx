import { useContext } from "react";
import { cartContext } from "./cartContext";



const Product = ({ product }) => {
  const {cart,setCart}=useContext(cartContext);
  const name = product.name.length > 21 ? product.name.substring(0, 20) + ".." : product.name;

const addCart = ()=>{
  setCart([...cart,product]);
};
const removeCart = ()=>{
  setCart(cart.filter((c)=>c.id !== product.id))
};
  return (
    <div className='w-[200px] h-[250px]'>
      <div className='w-full h-[150px]'>
        <img src={product.pic} alt={product.name} className='w-full object-cover h-full' />
      </div>
      <div className='p-3 '>
        <h3 className='mb-2 '>{product.name}</h3>
        <p className='text-gray-600'>Price Rs : {product.amt}</p>
        {cart.includes(product) ? <button onClick={removeCart} className='mt-2 px-3 py-1 text-white cursor-pointer hover:bg-red-900 rounded-sm bg-red-700'>Remove from Cart</button> :
          <button onClick={addCart} className='mt-2 px-3 py-1 text-white cursor-pointer hover:bg-teal-900 rounded-sm bg-teal-700'>Add to cart</button>}
      </div>
    </div>
  )
}

export default Product
