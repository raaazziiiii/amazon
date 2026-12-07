import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import ProductCard from './ProductCard';

const RelatedProduct = ({ category, currentProductId }) => {
  const { products, addCart } = useContext(ShopContext);
  const related = products
    .filter((item) => item._id !== currentProductId && item.category === category)
    .slice(0, 5);

  if (!related.length) return null;

  return (
    <section className='my-16' aria-labelledby='related-products-heading'>
      <h2 id='related-products-heading' className='mb-5 text-2xl text-butter'>You may also like</h2>
      <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'>
        {related.map((item) => (
          <ProductCard key={item._id} product={item} onAddToCart={(product, size) => addCart(product._id, size)} />
        ))}
      </div>
    </section>
  );
};

export default RelatedProduct;
