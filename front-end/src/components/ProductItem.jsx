import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom'

const ProductItem = ({ id, image, name, price, description }) => {
  const { currency } = useContext(ShopContext)

  // Normalize `image` to a single string if it's an array
  const src = Array.isArray(image) ? image[0] : image

  return (
    <Link to={`/product/${id}`} className="flip-card">
      <div className="flip-inner">
        {/* FRONT */}
        <div className="flip-front">
          <img src={src || ''} alt={name || 'Product image'} />
          <div>
            <p className="front-name">{name}</p>
            <p className="front-price">{currency}{price}</p>
          </div>
        </div>

        {/* BACK */}
        <div className="flip-back">
          <img src={src || ''} alt={name || 'Product image'} />
          <p className="back-price">{currency}{price}</p>
          <p className="back-desc">{description || 'No description available'}</p>
        </div>
      </div>
    </Link>
  )
}

export default ProductItem
