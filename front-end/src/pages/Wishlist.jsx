import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import Title from '../components/Title';

const Wishlist = () => {
  const { products, wishlist, addCart } = useContext(ShopContext);
  const savedProducts = wishlist.map((saved) => products.find((product) => product._id === saved._id) || saved);

  return (
    <main className='border-t border-butter/30 pt-12'>
      <div className='mb-8 flex flex-wrap items-center justify-between gap-4'>
        <div className='text-2xl'><Title text1='YOUR' text2='WISHLIST' /></div>
        <p className='text-sm text-butter/70'>❤️ {savedProducts.length} saved {savedProducts.length === 1 ? 'piece' : 'pieces'}</p>
      </div>

      {savedProducts.length ? (
        <div className='grid grid-cols-2 gap-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'>
          {savedProducts.map((product) => (
            <ProductCard key={product._id} product={product} onAddToCart={(item, size) => addCart(item._id, size)} />
          ))}
        </div>
      ) : (
        <div className='flex min-h-64 flex-col items-center justify-center gap-4 border-y border-butter/20 text-center'>
          <p className='text-4xl' aria-hidden='true'>♡</p>
          <p className='prata-regular text-xl'>Your wishlist is waiting for its first favorite.</p>
          <Link to='/collection' className='explore-jobs-btn rounded-full px-6 py-3 text-sm'>Browse collection</Link>
        </div>
      )}
    </main>
  );
};

export default Wishlist;