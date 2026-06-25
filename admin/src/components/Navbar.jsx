import React from 'react'

const Navbar = ({ setToken }) => {
  return (
    <>
      <div className='flex items-center py-1 px-[4%] justify-between border-b border-butter/20 bg-deepgreen'>
        <p className='logo-text text-2xl sm:text-3xl text-butter'>GLACÉ</p>
        <p className='text-3xl font-bold tracking-widest text-butter'>
          ADMIN PANEL
        </p>
        <button onClick={() => setToken('')} className='bg-butter text-deepgreen px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm font-medium hover:bg-butter/80 transition'>Logout</button>
      </div>
    </>
  )
}

export default Navbar