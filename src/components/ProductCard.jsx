import React, { useState } from 'react'
import { Heart, Plus, ExternalLink, Share2 } from 'lucide-react'
import { useProducts } from '../context/ProductContext'
import SaveToCollectionModal from './SaveToCollectionModal'

const ProductCard = ({ product, variant = 'default' }) => {
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  const handleSave = () => {
    setShowSaveModal(true)
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      })
    } else {
      // Fallback to copying to clipboard
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  const cardClasses = {
    default: 'card hover:shadow-lg transition-shadow duration-200',
    compact: 'card hover:shadow-md transition-shadow duration-200',
    withActions: 'card hover:shadow-lg transition-shadow duration-200 group'
  }

  return (
    <>
      <div className={cardClasses[variant]}>
        {/* Product Image */}
        <div className="relative">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-48 object-cover rounded-t-lg"
          />
          
          {variant === 'withActions' && (
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <button
                onClick={handleSave}
                className="p-2 bg-surface/90 backdrop-blur-sm rounded-full shadow-md hover:bg-surface transition-colors"
                title="Save to collection"
              >
                <Heart className={`w-4 h-4 ${isSaved ? 'fill-red-500 text-red-500' : 'text-text-secondary'}`} />
              </button>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4">
          <h3 className="font-semibold text-text-primary mb-2 line-clamp-2">
            {product.name}
          </h3>
          <p className="text-text-secondary text-sm mb-3 line-clamp-3">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-primary">
              ${product.price}
            </span>
            <span className="text-xs text-text-secondary bg-gray-100 px-2 py-1 rounded-full">
              {product.category}
            </span>
          </div>

          {variant === 'withActions' && (
            <div className="flex gap-2 mt-4">
              <a
                href={product.affiliateLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 btn-primary text-center text-sm py-2 px-3"
              >
                <ExternalLink className="w-4 h-4 inline mr-1" />
                View Product
              </a>
              <button
                onClick={handleShare}
                className="btn-secondary p-2"
                title="Share product"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {showSaveModal && (
        <SaveToCollectionModal
          product={product}
          onClose={() => setShowSaveModal(false)}
          onSaved={() => setIsSaved(true)}
        />
      )}
    </>
  )
}

export default ProductCard