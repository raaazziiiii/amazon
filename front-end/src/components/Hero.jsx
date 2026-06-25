import React from 'react'
import { assets } from '../assets/asset'
import { useScrollReveal } from '../hooks/useScrollReveal'

const Hero = () => {
  const [heroRef, heroVisible] = useScrollReveal()
  return (
    <div className='flex flex-col sm:flex-row border border-butter/30'>
      {/* hero left side*/}
      <div className='w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0 '>
        <div ref={heroRef} className={`text-butter reveal-text ${heroVisible ? 'visible' : ''}`}>
          <div className='flex items-center gap-2'>
            <p className='w-8 md:w-11 h-[2px] bg-butter'></p>
            <p className='font-medium text-sm md:text-base'>OUR BESTSELLERS</p>
          </div>
          <h1 className='prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed text-butter'>Latest Arrivals</h1>
          <div className='flex items-center gap-2'>
            <p className='font-semibold text-sm md:text-base text-butter'>SHOP NOW</p>
            <p className='w-8 md:w-11 h-[1px] bg-butter'></p>
          </div>

        </div>


      </div>

      {/*hero right side*/}



      <img
        className="w-full sm:w-1/2 object-cover h-auto max-h-[200px] sm:max-h-[320px] md:max-h-[450px] p-1 sm:p-0"
        src={assets.hero_img}
        alt=""
      />
    </div>
  )
}

export default Hero
