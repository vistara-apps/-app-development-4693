import React, { useState } from 'react'
import { Heart, ExternalLink, Plus, Star, ShoppingCart } from 'lucide-react'

export default function ProductCard({ product, variant = 'default', onSave, onAddToCollection }) {
  const [isLiked, setIsLiked] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const handleLike = () => {
    setIsLiked(!isLiked)
  }

  const handleSave = () => {
    if (onSave) {
      onSave(product)
    }
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price)
  }

  const getVariantClasses = () => {
    switch (variant) {
      case 'compact':
        return 'card hover:shadow-lg transition-all duration-150 cursor-pointer'
      case 'withActions':
        return 'card hover:shadow-lg transition-all duration-150 group'
      default:
        return 'card hover:shadow-lg transition-all duration-150'
    }
  }

  return (
    <div className={getVariantClasses()}>
      {/* Product Image */}
      <div className="relative aspect-square mb-4 bg-gray-100 rounded-lg overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-pulse bg-gray-200 w-full h-full" />
          </div>
        )}
        <img
          src={product.imageUrl}
          alt={product.name}
          className={`w-full h-full object-cover transition-opacity duration-200 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageLoaded(true)}
        />
        
        {/* Overlay Actions */}
        {variant === 'withActions' && (
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-150 flex items-center justify-center space-x-2">
            <button
              onClick={handleLike}
              className={`p-2 rounded-full transition-all duration-150 ${
                isLiked ? 'bg-red-500 text-white' : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={handleSave}
              className="p-2 bg-white/20 text-white rounded-full hover:bg-white/30 transition-all duration-150"
            >
              <Plus className="w-4 h-4" />
            </button>
            <a
              href={product.affiliateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white/20 text-white rounded-full hover:bg-white/30 transition-all duration-150"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}

        {/* Price Badge */}
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md">
          <span className="font-bold text-primary">{formatPrice(product.price)}</span>
        </div>

        {/* Category Badge */}
        <div className="absolute top-2 left-2 bg-primary/90 text-white px-2 py-1 rounded-md">
          <span className="text-xs font-medium">{product.category}</span>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <h3 className="font-semibold text-text-primary line-clamp-2 leading-tight">
          {product.name}
        </h3>
        
        {variant !== 'compact' && (
          <p className="text-sm text-text-secondary line-clamp-2">
            {product.description}
          </p>
        )}

        {/* Rating */}
        <div className="flex items-center space-x-1">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating || 4.5)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-text-secondary">
            ({product.reviewCount || 127} reviews)
          </span>
        </div>

        {/* Actions */}
        {variant === 'default' && (
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handleLike}
              className={`p-2 rounded-lg transition-all duration-150 ${
                isLiked ? 'text-red-500' : 'text-text-secondary hover:text-red-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
            </button>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={handleSave}
                className="btn-secondary text-sm px-3 py-1.5"
              >
                Save
              </button>
              <a
                href={product.affiliateLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm px-3 py-1.5 flex items-center space-x-1"
              >
                <ShoppingCart className="w-3 h-3" />
                <span>Buy</span>
              </a>
            </div>
          </div>
        )}

        {variant === 'compact' && (
          <div className="flex items-center justify-between pt-1">
            <button
              onClick={handleLike}
              className={`p-1 rounded transition-all duration-150 ${
                isLiked ? 'text-red-500' : 'text-text-secondary hover:text-red-500'
              }`}
            >
              <Heart className={`w-3 h-3 ${isLiked ? 'fill-current' : ''}`} />
            </button>
            <a
              href={product.affiliateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-primary hover:underline"
            >
              View →
            </a>
          </div>
        )}
      </div>
    </div>
  )
}