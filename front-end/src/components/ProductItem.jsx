import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'

const ProductItem = ({ id, image, name, price, description }) => {
  const { currency } = useContext(ShopContext)
  const [ref, isVisible] = useScrollReveal()

  // Normalize `image` to a single string if it's an array
  const src = Array.isArray(image) ? image[0] : image

  return (
    <Link to={`/product/${id}`} className={`flip-card reveal-text ${isVisible ? 'visible' : ''}`}>
      <div ref={ref} className="flip-inner">
        {/* FRONT */}
        <div className="flip-front">
          <img src={src || ''} alt={name || 'Product image'} />
          <div className="glass-overlay">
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
