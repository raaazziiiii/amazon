import React, { useContext, useState } from 'react'
import { assets } from '../assets/asset'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
const NavBar = () => {

  const [visible, setVisible] = useState(false);
  const { setShowSearch, getCartCount, logout, token } = useContext(ShopContext);
  const navigate = useNavigate();
  return (
    <div className='flex items-center justify-between pt-0 pb-3 font-medium'>


      <Link to='/'> <img src={assets.logo} className='w-40' alt='' /></Link>

      <ul className='hidden sm:flex gap-5 text-sm text-gray-700' >
        <NavLink to='/' className='flex flex-col items-center gap-1' >
          {({ isActive }) => (
            <>
              <p>Home</p>
              {isActive && <hr className='w-2/4 border-none h-[1.5px] bg-gray-700' />}
            </>
          )}
        </NavLink>
        <NavLink to='/collection' className='flex flex-col items-center gap-1' >
          {({ isActive }) => (
            <>
              <p>Collection</p>
              {isActive && <hr className='w-2/4 border-none h-[1.5px] bg-gray-700' />}
            </>
          )}
        </NavLink>
        <NavLink to='/about' className='flex flex-col items-center gap-1' >
          {({ isActive }) => (
            <>
              <p>About</p>
              {isActive && <hr className='w-2/4 border-none h-[1.5px] bg-gray-700' />}
            </>
          )}
        </NavLink>
        <NavLink to='/contact' className='flex flex-col items-center gap-1' >
          {({ isActive }) => (
            <>
              <p>Contact</p>
              {isActive && <hr className='w-2/4 border-none h-[1.5px] bg-gray-700' />}
            </>
          )}
        </NavLink>



      </ul>

      <div className='flex items-center gap-6'>

        <img onClick={() => { navigate('/collection'); setShowSearch(true) }} src={assets.search_icon} className='w-5 ' alt="" />

        <div className='group relative'>
          <img onClick={() => token ? null : navigate('/login')} className='w-6 cursor-pointer' src={assets.profile_icon} alt="" />
          {/*------Drop down menu ----- */}

          <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
            <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded '>
              {token ? (
                <p onClick={() => navigate('/order')} className='cursor-pointer hover:text-black'>Orders</p>
              ) : (
                <Link to='/login'> <p className='cursor-pointer hover:text-black'>Log In</p></Link>
              )}
            </div>


          </div>
        </div>

        <Link to='/cart' className='relative'>
          <img src={assets.cart_icon} className='w-8 min-w-5' alt="" />
          <p className='absolute right-[-3px] bottom-[-2px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[10px]'>{getCartCount()}</p>
        </Link>

        {token && (
          <button onClick={logout} className='hidden md:inline-flex items-center justify-center bg-gray-200 text-gray-800 rounded-md px-4 py-2 hover:bg-gray-300 transition'>Logout</button>
        )}

        <img onClick={() => setVisible(true)} src={assets.menu_icon} className='w-13 cursor-pointer sm:hidden' alt="" />


      </div>
      {/*sidebar menu for small screen*/}


      <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>


        <div onClick={() => setVisible(false)} className='flex items-center gap-4 p-3 cursor-pointer'>
          <img className={`h-4 transition-transform duration-200 ${visible ? 'rotate-180' : 'rotate-0'}`} src={assets.dropdown_icon} alt="" />
          <p>Back</p>
        </div>

        <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border flex' to='./'>Home</NavLink>
        <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border flex' to='./collection'>Collection</NavLink>
        <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border flex' to='./about'>About</NavLink>
        <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border flex' to='./contact'>Contact</NavLink>
        {token && (
          <p onClick={() => { logout(); setVisible(false); }} className='py-3 pl-6 border flex cursor-pointer text-gray-700 hover:text-black'>Logout</p>
        )}

      </div>



    </div>
  )
}

export default NavBar
