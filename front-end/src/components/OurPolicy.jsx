import React from 'react'
import { assets } from '../assets/asset'

const OurPolicy = () => {


  return (
    <div className='flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center py-20 text-xs sm:text-sm md:text-base text-gray-700'>
      <div>
        <img src={assets.exchange_icon} className='w-20 m-auto mb-1' alt=""/>
        <p className='font-semibold text-butter/70'>Easy Exchange Policy</p>
        <p className='text-butter/70'>We Offer Free Hassle Free Exchange Policy</p>
        </div>  
      <div>
        <img src={assets.quality_icon} className='w-25 m-auto mb-5' alt=""/>
        <p className='font-semibold text-butter/70'>7 Days Return Policy</p>
        <p className='text-butter/70'>We Provide 7 Days Free Return Policy</p>
        </div>  
        <div>
          <img src={assets.support_icon} className='w-20 m-auto mb-5' alt=""/>
        <p className='font-semibold text-butter/70'>Best Customer Support</p>
        <p className='text-butter/70'>We Provide 24/7 Customer Support</p>
        </div>  
      
    </div>
  )
}

export default OurPolicy
