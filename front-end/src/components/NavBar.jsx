import React, { useContext, useState } from 'react'
import { assets } from '../assets/asset'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { useScrollReveal } from '../hooks/useScrollReveal'
const NavBar = () => {

  const [visible, setVisible] = useState(false);
  const { setShowSearch, getCartCount, logout, token } = useContext(ShopContext);
  const navigate = useNavigate();
  const [logoRef, logoVisible] = useScrollReveal()
  return (
    <div className='flex items-center justify-between pt-6 pb-5 font-medium'>


      <Link ref={logoRef} to='/' className={`logo-text text-3xl sm:text-4xl text-butter reveal-text ${logoVisible ? 'visible' : ''}`}>GLACÉ</Link>

      <ul className='hidden sm:flex gap-2 text-sm text-butter items-center' >
        <NavLink to='/' className={({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`}>
          Home
        </NavLink>
        <NavLink to='/collection' className={({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`}>
          Collection
        </NavLink>
        <NavLink to='/about' className={({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`}>
          About
        </NavLink>
        <NavLink to='/contact' className={({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`}>
          Contact
        </NavLink>
      </ul>

      <div className='flex items-center gap-6'>

        <img onClick={() => { navigate('/collection'); setShowSearch(true) }} src={assets.search_icon} className='w-5 invert' alt="" />

        <div className='group relative'>
          <img onClick={() => token ? null : navigate('/login')} className='w-6 cursor-pointer invert' src={assets.profile_icon} alt="" />
          {/*------Drop down menu ----- */}

          <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
            <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-deepgreen border border-butter/30 text-butter rounded'>
              {token ? (
                <p onClick={() => navigate('/order')} className='cursor-pointer hover:text-butter/70'>Orders</p>
              ) : (
                <Link to='/login'> <p className='cursor-pointer hover:text-butter/70'>Log In</p></Link>
              )}
            </div>
          </div>
        </div>

        <Link to='/cart' className='relative'>
          <img src={assets.cart_icon} className='w-8 min-w-5 invert' alt="" />
          <p className='absolute right-[-3px] bottom-[-2px] w-4 text-center leading-4 bg-butter text-deepgreen aspect-square rounded-full text-[10px]'>{getCartCount()}</p>
        </Link>

        {token && (
          <button onClick={logout} className='hidden md:inline-flex items-center justify-center bg-butter text-deepgreen rounded-md px-4 py-2 hover:bg-butter/90 transition'>Logout</button>
        )}

        <img onClick={() => setVisible(true)} src={assets.menu_icon} className='w-13 cursor-pointer sm:hidden invert' alt="" />


      </div>
      {/*sidebar menu for small screen*/}


      <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-deepgreen transition-all ${visible ? 'w-full' : 'w-0'}`}>

        <div onClick={() => setVisible(false)} className='flex items-center gap-4 p-3 cursor-pointer text-butter hover:bg-butter hover:text-deepgreen transition-colors'>
          <img className={`h-4 transition-transform duration-200 ${visible ? 'rotate-180' : 'rotate-0'} invert`} src={assets.dropdown_icon} alt="" />
          <p>Back</p>
        </div>

        <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border border-butter/20 flex text-butter hover:bg-butter hover:text-deepgreen transition-colors' to='./'>Home</NavLink>
        <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border border-butter/20 flex text-butter hover:bg-butter hover:text-deepgreen transition-colors' to='./collection'>Collection</NavLink>
        <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border border-butter/20 flex text-butter hover:bg-butter hover:text-deepgreen transition-colors' to='./about'>About</NavLink>
        <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border border-butter/20 flex text-butter hover:bg-butter hover:text-deepgreen transition-colors' to='./contact'>Contact</NavLink>
        {token && (
          <p onClick={() => { logout(); setVisible(false); }} className='py-3 pl-6 border border-butter/20 flex cursor-pointer text-butter hover:bg-butter hover:text-deepgreen transition-colors' to='./contact'>Logout</p>
        )}

      </div>



    </div>
  )
}

export default NavBar
