import React, { useEffect, useState } from 'react'


import { ToastContainer } from 'react-toastify';
import Navbar from './components/Navbar'
import SideBar from './components/SideBar'
import { Routes, Route } from 'react-router-dom'
import Orders from './pages/Orders'

import Login from './components/Login'
import Lists from './pages/Lists'
import AddOn from './pages/AddOn'

export const backendUrl = import.meta.env.VITE_BACKEND_URL
export const currency = '₹'

const App = () => {


  const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : '');

  useEffect(() => {
    localStorage.setItem('token', token)
  }, [token])


  return (
    <div className='bg-deepgreen min-h-screen text-butter'>
      <ToastContainer />
      {token === ""
        ? <Login setToken={setToken} />
        : <>
          <Navbar setToken={setToken} />
          <hr className='border-butter/20' />
          <div className='flex w-full'>
            <SideBar />
            <div className='w-[70%] mx-auto ml-[max(5vw,25px)] my-8 text-butter text-base'>
              <Routes>
                <Route path='/add' element={<AddOn token={token} />} />
                <Route path='/list' element={< Lists token={token} />} />
                <Route path='/order' element={<Orders token={token} />} />

              </Routes >
            </div>
          </div>
        </>
      }

    </div >
  )
}

export default App
