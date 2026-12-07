import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';

import Home from './pages/Home'
import Collection from './pages/Collection'
import About from './pages/About'
import Contact from './pages/Contact'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Login from './pages/Login'
import PlaceOrder from './pages/PlaceOrder'
import Order from './pages/Order'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import SearchBar from './components/SearchBar'
import Verify from './pages/Verify';
import ResetPassword from './pages/ResetPassword';
import RequireAuth from './components/RequireAuth'

const App = () => {
  return (
    <div className='bg-deepgreen text-butter min-h-screen px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      <ToastContainer />
      <NavBar />
      <SearchBar />

      <div className='mt-6 sm:mt-10'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/collection' element={<Collection />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/product/:productId' element={<Product />} />
          <Route path='/cart' element={<RequireAuth><Cart /></RequireAuth>} />
          <Route path='/wishlist' element={<Wishlist />} />
          <Route path='/login' element={<Login />} />
          <Route path='/reset-password/:token' element={<ResetPassword />} />
          <Route path='/place-order' element={<RequireAuth><PlaceOrder /></RequireAuth>} />
          <Route path='/order' element={<RequireAuth><Order /></RequireAuth>} />
          <Route path='/verify' element={<RequireAuth><Verify /></RequireAuth>} />
        </Routes>
      </div>

      <Footer />
    </div>
  )
}

export default App