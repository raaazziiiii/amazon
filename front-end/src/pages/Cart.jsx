import React, { useEffect, useState } from 'react'
import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title';
import { assets } from '../assets/asset';
import CartTotal from '../components/CartTotal';
import { Link } from 'react-router-dom';

const Cart = () => {

  const { products, currency, cartItems, updateQuantity, Navigate, wishlist } = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);

  useEffect(() => {

    const tempData = [];
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        if (cartItems[items][item] > 0) {
          tempData.push({
            _id: items,
            size: item,
            quantity: cartItems[items][item]
          })
        }
      }
    }
    setCartData(tempData);
  }, [cartItems])

  return (
    <div className='border-t pt-14'>

      <div className='mb-3 flex flex-wrap items-center justify-between gap-4'>
        <div className='text-2xl'><Title text1={'YOUR'} text2={'CART'} /></div>
        <Link to='/wishlist' className='header-action flex w-auto grid-cols-none items-center gap-2 px-4 text-sm text-butter'>
          <span aria-hidden='true'>❤️</span> Wishlist ({wishlist.length})
        </Link>
      </div>

      <div>
        {
          cartData.map((item, index) => {

            const productData = products.find((product) => product._id === item._id);

            return (
              <div key={index} className='py-4 border-t border-b border-butter/20 text-butter grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4'>
                <div className='flex items-start gap-6'>
                  <img className='w-16 sm:w-20' src={productData.image[0]} />
                  <div>
                    <p className='text-xs sm:text-lg font-medium'>{productData.name}</p>
                    <div className='flex items-center gap-5 mt-2'>
                      <p>{currency}{productData.price}</p>
                      <p className='px-2 sm:px-3 sm:py-1 border border-butter/30 bg-deepgreen text-butter'>{item.size}</p>

                    </div>

                  </div>

                </div>
                <input onChange={(e) => e.target.value === '' || e.target.value === '0' ? null : updateQuantity(item._id, item.size,
                  Number(e.target.value))} className='border border-butter/30 bg-deepgreen text-butter max-w-10 sm:max-w-20 px-1 sm:px-2 py-1' type='number' min={1} defaultValue={item.quantity} />
                <img onClick={() => updateQuantity(item._id, item.size, 0)} className='w-10 mr-4 sm:w-13 cursor-pointer hover:scale-110 transition-transform' src={assets.bin_icon} alt='' />
              </div>
            )
          })
        }
      </div>
      <div className='flex justify-end my-20'>
        <div className='w-full sm:w-[450px]'>
          <CartTotal />
          <div className='w-full text-end'>
            <button onClick={() => Navigate('/place-order')} className='bg-butter text-deepgreen text-sm my-10 px-8 py-3 font-medium hover:bg-butter/80'>PROCEED TO CHECKOUT</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
