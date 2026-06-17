import React from 'react'
import { assets } from '../assets/admin_assets/assets'

const Navbar = ({ setToken }) => {
  return (
    <>
      <div className='flex items-center py-1 px-[4%] justify-between border-b border-gray-400'>
        <img className='w-[max(10%,175px)]' src={assets.logo} alt='' />
        <p className='text-3xl font-bold tracking-widest text-gray-700'>
          ADMIN PANEL
        </p>
        <button onClick={() => setToken('')} className='bg-gray-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm'>Logout</button>
      </div>
    </>
  )
}

export default Navbar