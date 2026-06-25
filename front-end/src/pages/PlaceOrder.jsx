import React, { useContext, useState } from 'react'
import { toast } from 'react-toastify'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/asset'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'


const PlaceOrder = () => {

  const { Navigate, backendUrl, token, cartItems, setCartItems, placeOrder, getCartAmount, delivery_fee, products } = useContext(ShopContext);
  const [method, setMethod] = useState('cod');
  const [deliveryInfo, setDeliveryInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    country: '',
    phone: ''
  });

  const handleChange = (field) => (event) => {
    setDeliveryInfo(prev => ({ ...prev, [field]: event.target.value }));
  }

  const validateDeliveryInfo = () => {
    const requiredFields = ['firstName', 'lastName', 'email', 'street', 'city', 'state', 'pincode', 'country', 'phone'];

    for (const field of requiredFields) {
      if (!deliveryInfo[field]?.trim()) {
        toast.error('Please fill all delivery information fields.');
        return false;
      }
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(deliveryInfo.email)) {
      toast.error('Please enter a valid email address.');
      return false;
    }

    if (!/^[0-9]+$/.test(deliveryInfo.pincode)) {
      toast.error('Please enter a valid pin code.');
      return false;
    }

    if (!/^[0-9]+$/.test(deliveryInfo.phone)) {
      toast.error('Please enter a valid phone number.');
      return false;
    }

    return true;
  }

  const handlePlaceOrder = () => {
    if (!validateDeliveryInfo()) return;
    placeOrder();
    Navigate('/order');
  }

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    if (!validateDeliveryInfo()) return;
    try {

      let orderItems = []
      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            const itemInfo = structuredClone(products.find(product => product._id === items));
            if (itemInfo) {
              itemInfo.size = item;
              itemInfo.quantity = cartItems[items][item];
              orderItems.push(itemInfo);
            }


          }
        }
      }
      let orderData = {

        address: deliveryInfo,
        items: orderItems,
        amount: getCartAmount() + delivery_fee,

      }

      switch (method) {
        //api calls for COD
        case 'cod':
          const response = await axios.post(
            backendUrl + '/api/order/place',
            orderData,
            { headers: { Authorization: `Bearer ${token}` } });


          if (response.data.success) {
            setCartItems({})
            Navigate('/order')
          } else {
            toast.error(response.data.message)

          }
          break;


        case 'stripe':
          const responseStripe = await axios.post(
            backendUrl + '/api/order/stripe',
            orderData,
            { headers: { Authorization: `Bearer ${token}` } });

          if (responseStripe.data.success) {
            const { url } = responseStripe.data
            window.location.replace(url)

          } else {
            toast.error(responseStripe.data.message)
          }

          break;


        default:
          break;
      }


    } catch (error) {
      console.error(error);
      console.error("Backend error:", error.response?.data)  // add this line
      toast.error('Failed to place order. Please try again.');
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>
      {/* LEFT SIDE */}
      <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>
        <div className='text-xl sm:text-2xl my-3'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'} />
        </div>
        <div className='flex gap-3'>
          <input
            className='border border-butter/30 bg-butter/10 text-butter placeholder-butter/50 rounded py-1.5 px-3.5 w-full'
            type='text'
            placeholder='First Name'
            value={deliveryInfo.firstName}
            onChange={handleChange('firstName')}
          />
          <input
            className='border border-butter/30 bg-butter/10 text-butter placeholder-butter/50 rounded py-1.5 px-3.5 w-full'
            type='text'
            placeholder='Last Name'
            value={deliveryInfo.lastName}
            onChange={handleChange('lastName')}
          />

        </div>
        <input
          className='border border-butter/30 bg-butter/10 text-butter placeholder-butter/50 rounded py-1.5 px-3.5 w-full'
          type='email'
          placeholder='Email Address'
          value={deliveryInfo.email}
          onChange={handleChange('email')}
        />
        <input
          className='border border-butter/30 bg-butter/10 text-butter placeholder-butter/50 rounded py-1.5 px-3.5 w-full'
          type='text'
          placeholder='Street'
          value={deliveryInfo.street}
          onChange={handleChange('street')}
        />

        <div className='flex gap-3'>
          <input
            className='border border-butter/30 bg-butter/10 text-butter placeholder-butter/50 rounded py-1.5 px-3.5 w-full'
            type='text'
            placeholder='City'
            value={deliveryInfo.city}
            onChange={handleChange('city')}
          />
          <input
            className='border border-butter/30 bg-butter/10 text-butter placeholder-butter/50 rounded py-1.5 px-3.5 w-full'
            type='text'
            placeholder='State'
            value={deliveryInfo.state}
            onChange={handleChange('state')}
          />

        </div>
        <div className='flex gap-3'>
          <input
            className='border border-butter/30 bg-butter/10 text-butter placeholder-butter/50 rounded py-1.5 px-3.5 w-full'
            type='text'
            placeholder='PinCode'
            value={deliveryInfo.pincode}
            onChange={handleChange('pincode')}
          />
          <input
            className='border border-butter/30 bg-butter/10 text-butter placeholder-butter/50 rounded py-1.5 px-3.5 w-full'
            type='text'
            placeholder='Country'
            value={deliveryInfo.country}
            onChange={handleChange('country')}
          />

        </div>
        <input
          className='border border-butter/30 bg-butter/10 text-butter placeholder-butter/50 rounded py-1.5 px-3.5 w-full'
          type='text'
          placeholder='Phone'
          value={deliveryInfo.phone}
          onChange={handleChange('phone')}
        />
      </div>
      {/* RIGHT SIDE */}
      <div className='mt-8'>
        <div className='mt-8 min-w-80'>
          <CartTotal />

        </div>
        <div className='mt-12'>
          <Title text1={'PAYMENT'} text2={'METHOD'} />
          {/*payment method selection */}
          <div className='flex gap-3 flex-col lg:flex-row'>
            <div onClick={() => setMethod('stripe')} className='flex items-center gap-3 border border-butter/30 p-2 px-3 cursor-pointer h-8'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'stripe' ? 'bg-green-400' : ''}`}></p>
              <img className='h-15 w-auto mx-4 object-contain' src={assets.stripe_logo} alt='' />
            </div>



            <div onClick={() => setMethod('cod')} className='flex item-center gap-3 border border-butter/30 p-2 px-3 cursor-pointer h-8'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'cod' ? 'bg-green-400' : ''}`}></p>
              <p className='text-butter text-sm font-medium mx-4'>CASH ON DELIVERY</p>
            </div>
          </div>
          <div className='w-full text-end mt-8'>
            <button type='submit' className='bg-butter text-deepgreen px-7 py-2 text-sm font-medium rounded hover:bg-butter/80'>PLACE ORDER</button>
          </div>
        </div>
      </div>
    </form>
  )
}


export default PlaceOrder
