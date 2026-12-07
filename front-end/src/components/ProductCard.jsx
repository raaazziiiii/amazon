import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const DEFAULT_SIZES = ['S', 'M', 'L', 'XL'];

const ProductCard = ({ product, onAddToCart }) => {
    const [size, setSize] = useState('');
    const [needSize, setNeedSize] = useState(false);
    const [justAdded, setJustAdded] = useState(false);
    const { wishlist, toggleWishlist, token, Navigate } = useContext(ShopContext);
    const liked = wishlist.some((saved) => saved._id === product._id);
    const image = Array.isArray(product.image) ? product.image[0] : product.image;
    const sizes = product.sizes?.length ? product.sizes : DEFAULT_SIZES;
    const href = `/product/${product._id}`;

    const handleAdd = () => {
        if (!token) {
            Navigate('/login');
            return;
        }
        if (!size) {
            setNeedSize(true);
            return;
        }
        onAddToCart?.(product, size);
        setJustAdded(true);
        window.setTimeout(() => setJustAdded(false), 900);
    };

    const handleWishlist = () => {
        if (!token) {
            Navigate('/login');
            return;
        }
        toggleWishlist(product);
    };

    return (
        <article className='product-card group min-w-0'>
            <div
                className='product-card-image relative aspect-[3/4] overflow-hidden rounded-lg bg-[#0f4f4a]'
            >
                <Link to={href} className='block h-full' aria-label={`View ${product.name}`}>
                    <img
                        src={image || ''}
                        alt={product.name || 'Product image'}
                        loading='lazy'
                        className='h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100'
                    />
                </Link>

                <button
                    type='button'
                    onClick={handleWishlist}
                    aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
                    aria-pressed={liked}
                    className='product-wishlist-button absolute right-2 top-2 z-20 grid h-9 w-9 place-items-center rounded-full bg-[#ffefb0] text-[#003d3a] shadow-md transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffefb0]'
                >
                    <svg viewBox='0 0 24 24' className='product-heart-icon h-4 w-4' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
                        <path className={liked ? 'is-liked' : ''} d='M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z' />
                    </svg>
                </button>

                <div className='product-card-controls'>
                    <div className='grid grid-cols-5 gap-1.5' role='group' aria-label='Select size'>
                        {sizes.map((itemSize) => (
                            <button
                                key={itemSize}
                                type='button'
                                onClick={() => { setSize(itemSize); setNeedSize(false); }}
                                aria-pressed={size === itemSize}
                                className={`flex h-8 min-w-0 items-center justify-center rounded-md border px-1 text-xs transition-colors ${size === itemSize ? 'border-[#003d3a] bg-[#003d3a] text-[#ffefb0]' : needSize ? 'border-red-700 hover:bg-[#003d3a]/10' : 'border-[#003d3a]/60 hover:bg-[#003d3a]/10'}`}
                            >
                                {itemSize}
                            </button>
                        ))}
                        <button
                            type='button'
                            onClick={handleAdd}
                            className={`col-span-5 h-8 rounded-md bg-[#003d3a] px-3 text-xs text-[#ffefb0] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003d3a] ${justAdded ? 'pulse-confirm' : ''}`}
                        >
                            {needSize ? 'Choose a size first' : justAdded ? 'Added to bag' : 'Add to bag'}
                        </button>
                    </div>
                </div>
            </div>

            <Link to={href} className='mt-3 block px-0.5 text-butter'>
                <h3 className='truncate text-sm font-normal capitalize sm:text-base'>{product.name}</h3>
                <p className='mt-0.5 text-sm font-semibold sm:text-base'>₹{product.price}</p>
            </Link>
        </article>
    );
};

export default ProductCard;
