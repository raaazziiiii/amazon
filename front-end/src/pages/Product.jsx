import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/asset';
import RelatedProduct from '../components/RelatedProduct';

const Product = () => {

  const { productId } = useParams();
  const { products, currency, addCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('')
  const [size, setSize] = useState('')

  const fetchProductData = async () => {
    const p = products.find((item) => item._id === productId);
    if (p) {
      setProductData(p);
      setImage(p.image[0]);
    }
  }

  useEffect(() => {
    fetchProductData();
  }, [productId])

  const sortedSizes = productData?.sizes
    ? [...productData.sizes].sort((a, b) => {
      const order = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
      const indexA = order.indexOf(a.toUpperCase());
      const indexB = order.indexOf(b.toUpperCase());
      if (indexA === -1 && indexB === -1) return a.localeCompare(b);
      if (indexA === -1) return 1;
      if (indexB === -1) return -1;
      return indexA - indexB;
    })
    : [];

  return productData ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      {/*product data */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>

        {/*product image */}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-auto justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {
              productData.image.map((item, index) => (
                <img
                  onClick={() => setImage(item)}
                  src={item}
                  key={index}
                  className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer object-cover'
                  alt={"thumb-" + index}
                />
              ))
            }
          </div>

          <div className='w-full sm:w-[80%]'>
            <img src={image} className='w-full h-auto max-h-[600px] object-contain' alt='product' />
          </div>
        </div>

        {/*product details */}
        <div className='flex-1'>
          <h1 className='text-2xl font-medium mt-2'>{productData.name}</h1>
          <div className='flex items-center gap-1 mt-2'>
            <img src={assets.star_icon} className='w-3.5' alt='' />
            <img src={assets.star_icon} className='w-3.5' alt='' />
            <img src={assets.star_icon} className='w-3.5' alt='' />
            <img src={assets.star_icon} className='w-3.5' alt='' />
            <img src={assets.star_dull_icon} className='w-3.5' alt='' />

            <p className='ml-2 text-sm text-butter'>4.5 (120)</p>
          </div>
          <p className='mt-5 text-3xl sm:text-3xl font-medium'>{currency}{productData.price}</p>
          <p className='mt-5 text-butter md:w-4/5'>{productData.description}</p>
          <p className='mt-10'>Select Sizes</p>
          <div className='flex gap-2 mt-5'>
            {sortedSizes.map((item, index) => (
              <button
                key={index}
                onClick={() => setSize(item)}
                className={`border py-1 px-3 rounded-md text-sm transition-colors ${
                  item === size
                    ? 'bg-deepgreen text-butter border-deepgreen'
                    : 'bg-white text-deepgreen border-butter/30'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <button onClick={() => addCart(productData._id, size)} className='bg-butter text-deepgreen px-3 py-3 text-xs rounded-md mt-4 active:bg-butter/80'>ADD TO CART</button>
          <hr className='mt-8 sm:w-4/5 border-butter/30' />

          <div className='text-sm text-butter/90 mt-5 flex flex-col gap-1'>
            <p>100% Original Product</p>
            <p>Cash on delivery is available on this product</p>
            <p>Easy return and exchange policy within 7days</p>
          </div>
        </div>
      </div>

      {/*description and review section */}
      <div className='mt-20'>
        <div className='flex'>
          <b className='border border-butter/30 px-10 py-3 text-sm text-butter'>Description</b>
          <p className='border border-butter/30 px-10 py-3 text-sm text-butter/80'>Reviews (122)</p>
        </div>
        <div className='flex flex-col gap-4 border border-butter/30 px-6 py-6 text-sm text-butter/90'>
          <p>An e-commerce website is an online platform that facilitates the buying and selling of products or services over the internet. It serves as a virtual marketplace where business and individuals can showcase their products, interact with customers, and conduct transaction without the need for a physical presence. E-commerce websites have gained emmense popularity due to their convenience, accessibility, and the global reach their offer.</p>
          <p>E-commerce websites typically display products or services along with detailed descriptions, prices,images, and any available variation (e.g: sizes, colour ). Each product usually has its own dedicated page with relevant information. </p>

        </div>

      </div>

      {/*display related products */}

      <RelatedProduct category={productData.category} subCategory={productData.subCategory} />
    </div>
  ) : <div className='opacity-0'></div>
}

export default Product
