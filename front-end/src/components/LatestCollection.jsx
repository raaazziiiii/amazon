import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductCard from './ProductCard';

const LatestCollection = () => {

  const { products, addCart } = useContext(ShopContext);
  const latestProducts = products.slice(0, 10);
  return (
    <div className='my-10'>
      <div className='text-center py-8 text-3xl'>
        <Title text1={'LATEST'} text2={'COLLECTIONS'} />
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-butter/70'>
          Discover cozy winter styles for men, women, and kids.
        </p>

      </div>

      {/* rendering product */}

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {

          latestProducts.map((item, index) => (
            <ProductCard
              key={index}
              product={item}
              onAddToCart={(product, size) => addCart(product._id, size)}
            />
          ))

        }

      </div>




    </div>
  )
}

export default LatestCollection
