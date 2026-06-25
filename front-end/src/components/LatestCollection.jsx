import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const LatestCollection = () => {

  const { products } = useContext(ShopContext);
  const [latestProducts, setLatestProducts] = useState([]);

  console.log('LatestCollection - products from context:', products);
  console.log('LatestCollection - latestProducts state:', latestProducts);

  useEffect(() => {
    if (products && products.length > 0) {
      console.log('Products available, setting to state');
      setLatestProducts(products.slice(0, 10));
    }
  }, [products])
  return (
    <div className='my-10'>
      <div className='text-center py-8 text-3xl'>
        <Title text1={'LATEST'} text2={'COLLECTIONS'} />
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-butter/70'>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. At inventore debitis eveniet pariatur

        </p>

      </div>

      {/* rendering product */}

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {

          latestProducts.map((item, index) => (
            <ProductItem
              key={index}
              id={item._id}
              image={Array.isArray(item.image) ? item.image[0] : item.image}
              name={item.name}
              description={item.description}
              price={item.price}
            />
          ))

        }

      </div>




    </div>
  )
}

export default LatestCollection
