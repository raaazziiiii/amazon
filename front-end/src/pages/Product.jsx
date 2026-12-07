import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/asset';
import RelatedProduct from '../components/RelatedProduct';

const Product = () => {

  const { productId } = useParams();
  const navigate = useNavigate();
  const { products, currency, addCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('')
  const [size, setSize] = useState('')
  const [activeImage, setActiveImage] = useState(0);
  const [openDetails, setOpenDetails] = useState('description');
  const [zoomOrigin, setZoomOrigin] = useState('50% 50%');
  const [isZooming, setIsZooming] = useState(false);
  const galleryTouchStart = useRef(null);
  const touchStart = useRef(null);

  const goBack = useCallback(() => {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate('/collection');
  }, [navigate]);

  useEffect(() => {
    const onTouchStart = (event) => {
      if (event.touches.length !== 1 || event.touches[0].clientX > 28) {
        touchStart.current = null;
        return;
      }
      touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    };
    const onTouchEnd = (event) => {
      if (!touchStart.current) return;
      const dx = event.changedTouches[0].clientX - touchStart.current.x;
      const dy = event.changedTouches[0].clientY - touchStart.current.y;
      if (dx > 90 && Math.abs(dy) < 70) goBack();
      touchStart.current = null;
    };
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [goBack]);

  const fetchProductData = async () => {
    const p = products.find((item) => item._id === productId);
    if (p) {
      setProductData(p);
      setImage(p.image?.[0] || '');
      setActiveImage(0);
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
      <button
        type='button'
        onClick={goBack}
        className='mb-5 inline-grid h-11 w-11 place-items-center rounded-full border border-butter/40 bg-butter/10 text-butter transition-colors hover:bg-butter/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-butter'
        aria-label='Go back to the previous page'
      >
        <span aria-hidden='true' className='text-2xl leading-none'>←</span>
      </button>
      {/*product data */}
      <div className='product-detail-layout flex gap-12 sm:gap-12 flex-col sm:flex-row'>

        {/*product image */}
          <div className='product-gallery flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          <div className='hidden sm:flex sm:flex-col overflow-x-auto sm:overflow-y-auto justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {
              productData.image.map((item, index) => (
                <img
                  onClick={() => { setImage(item); setActiveImage(index); }}
                  src={item}
                  key={index}
                  className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer object-cover'
                  alt={"thumb-" + index}
                />
              ))
            }
          </div>

          <div
            className='product-main-photo w-full sm:w-[80%]'
            onMouseEnter={() => setIsZooming(true)}
            onMouseLeave={() => { setIsZooming(false); setZoomOrigin('50% 50%'); }}
            onMouseMove={(event) => {
              const bounds = event.currentTarget.getBoundingClientRect();
              const x = ((event.clientX - bounds.left) / bounds.width) * 100;
              const y = ((event.clientY - bounds.top) / bounds.height) * 100;
              setZoomOrigin(`${x}% ${y}%`);
            }}
            onTouchStart={(event) => { galleryTouchStart.current = event.touches[0].clientX; }}
            onTouchEnd={(event) => {
              if (galleryTouchStart.current === null || productData.image.length < 2) return;
              const delta = event.changedTouches[0].clientX - galleryTouchStart.current;
              if (Math.abs(delta) > 45) {
                const next = (activeImage + (delta < 0 ? 1 : -1) + productData.image.length) % productData.image.length;
                setActiveImage(next);
                setImage(productData.image[next]);
              }
              galleryTouchStart.current = null;
            }}
          >
            <img
              src={image}
              className={`product-zoom-image w-full h-auto max-h-[600px] object-contain ${isZooming ? 'is-zoomed' : ''}`}
              style={{ transformOrigin: zoomOrigin }}
              alt={productData.name}
            />
            {productData.image.length > 0 && <div className='product-gallery-dots' aria-label={`Photo ${activeImage + 1} of ${productData.image.length}`}>
              {productData.image.map((_, index) => <button key={index} type='button' onClick={() => { setActiveImage(index); setImage(productData.image[index]); }} className={index === activeImage ? 'is-active' : ''} aria-label={`Show photo ${index + 1}`} />)}
            </div>}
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

            <p className='ml-2 text-sm text-butter'>4.5 (120 sample reviews)</p>
          </div>
          <p className='desktop-product-price mt-5 text-3xl sm:text-3xl font-medium'>{currency}{productData.price}</p>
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
          <button onClick={() => addCart(productData._id, size)} className='desktop-product-add bg-butter text-deepgreen px-3 py-3 text-xs rounded-md mt-4 active:bg-butter/80'>ADD TO CART</button>
          <hr className='mt-8 sm:w-4/5 border-butter/30' />

          <div className='text-sm text-butter/90 mt-5 flex flex-col gap-1'>
            <p>100% Original Product</p>
            <p>Cash on delivery is available on this product</p>
            <p>Easy return and exchange policy within 7days</p>
          </div>
        </div>
      </div>

      {/*description and review section */}
      <section className='product-info-panel mt-20 rounded-2xl border border-butter/15 bg-[#00443e] p-5 sm:p-7' aria-label='Product details and reviews'>
        <div className='product-info-columns'>
          <div className='divide-y divide-butter/25'>
            {[['description', 'Description', productData.description || 'Details for this product are coming soon.'], ['fabric', 'Fabric and care', 'See the product label for fabric composition and care instructions.'], ['delivery', 'Delivery and returns', 'Delivery options and return eligibility are shown during checkout.']].map(([key, title, body]) => (
              <div key={key} className='py-4 first:pt-0'>
                <button type='button' onClick={() => setOpenDetails(openDetails === key ? '' : key)} className='flex w-full items-center justify-between text-left text-lg' aria-expanded={openDetails === key}>
                  <span>{title}</span><span aria-hidden='true'>{openDetails === key ? '−' : '+'}</span>
                </button>
                {openDetails === key && <p className='mt-2 max-w-prose text-sm leading-6 text-butter/90'>{body}</p>}
              </div>
            ))}
          </div>
          <div className='product-reviews-summary border-t border-butter/20 pt-5 sm:border-l sm:border-t-0 sm:pl-7 sm:pt-0'>
            <div className='mb-3 flex items-center gap-4'><span className='text-5xl'>4.5</span><div><div className='tracking-widest text-amber-400'>★★★★★</div><div className='text-sm'>120 reviews</div></div></div>
            <p className='mb-3 text-xs text-butter/65'>Sample rating breakdown</p>
            {[[5, 68], [4, 20], [3, 7], [2, 3], [1, 2]].map(([stars, percent]) => <div key={stars} className='mb-2 grid grid-cols-[16px_1fr_36px] items-center gap-3 text-sm'><span>{stars}</span><span className='h-2 overflow-hidden rounded-full bg-butter/20'><span className='block h-full rounded-full bg-butter' style={{ width: `${percent}%` }} /></span><span className='text-right'>{percent}%</span></div>)}
          </div>
        </div>
      </section>

      {/*display related products */}

      <RelatedProduct category={productData.category} currentProductId={productData._id} />
      <div className='mobile-sticky-buy' aria-label='Quick add to cart'>
        <span className='text-lg font-medium'>{currency}{productData.price}</span>
        <button type='button' onClick={() => addCart(productData._id, size)} className='rounded-xl bg-deepgreen px-5 py-3 text-sm text-butter'>Add to cart</button>
      </div>
    </div>
  ) : <div className='opacity-0'></div>
}

export default Product
