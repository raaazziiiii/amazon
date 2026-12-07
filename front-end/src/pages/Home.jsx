import React, { useContext } from 'react'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import BestSeller from '../components/BestSeller'
import OurPolicy from '../components/OurPolicy'
import NewsLetterBox from '../components/NewsLetterBox'
import { assets } from '../assets/asset'
import { ShopContext } from '../context/ShopContext'


const Home = () => {
  const { products } = useContext(ShopContext)

  return (
    <div>
      <Hero products={products.slice(0, 3)}>
        <img src={assets.hero_img} alt='' className='hero-leaf-image h-full w-full object-cover' />
      </Hero>
      <LatestCollection />
      <BestSeller />
      <OurPolicy />
      <NewsLetterBox />
    </div>
  )
}

export default Home
