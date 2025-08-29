import React, { useState } from 'react'
import data from "../assets/Products.json";
import Product from './Product';


const Home = () => {
    const [products] = useState(data);
  return (
    <div className='flex flex-wrap gap-10 justify-center'>
      {products.map((product)=>(
<Product key={product.id} product={product} />
      ))}
    </div>
  )
}

export default Home
