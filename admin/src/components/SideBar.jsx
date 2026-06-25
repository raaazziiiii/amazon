import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/admin_assets/assets'

const SideBar = () => {
  return (
    <div className='w-[18%] min-h-screen border-r border-butter/20 bg-deepgreen'>
      <div className='flex flex-col gap-4 pt-6 pl-[20%] text-[15px]'>
        <NavLink className={({ isActive }) => `flex items-center gap-3 border px-3 py-2 rounded transition-colors ${isActive ? 'bg-butter text-deepgreen border-butter' : 'border-butter/30 text-butter hover:bg-butter/10'}`} to="/add">
          <img className='w-5 h-5 invert' src={assets.add_icon} alt='' />
          <p className='hidden md:block font-outfit'>Add Items</p>
        </NavLink>

        <NavLink className={({ isActive }) => `flex items-center gap-3 border px-3 py-2 rounded transition-colors ${isActive ? 'bg-butter text-deepgreen border-butter' : 'border-butter/30 text-butter hover:bg-butter/10'}`} to="/list">
          <img className='w-5 h-5 invert' src={assets.order_icon} alt='' />
          <p className='hidden md:block font-outfit'>List Items</p>
        </NavLink>

        <NavLink className={({ isActive }) => `flex items-center gap-3 border px-3 py-2 rounded transition-colors ${isActive ? 'bg-butter text-deepgreen border-butter' : 'border-butter/30 text-butter hover:bg-butter/10'}`} to="/order">
          <img className='w-5 h-5 invert' src={assets.order_icon} alt='' />
          <p className='hidden md:block font-outfit'>Order Items</p>
        </NavLink>
      </div>
    </div>
  )
}

export default SideBar
