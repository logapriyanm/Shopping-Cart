
import { Link } from 'react-router-dom'

const Header = ({cart}) => {
  return (
    <div className='flex px-20 items-center justify-between w-full h-[50px] bg-gray-600'>
       <div className='text-xl text-white'>Food Cart</div>
       <ul className='flex gap-10 text-white'>
        <li>
            <Link to={"/"}>Home</Link>
        </li>
        <li>
            <Link to={"/Cart"} className='flex items-center gap-1 '><span className='bg-yellow-300 p-2 flex items-center rounded-full h-[25px] w-[25px]  text-sm text-center'>{cart.length}</span>View Cart</Link>
        </li>
       </ul>
    </div>
  )
}

export default Header
