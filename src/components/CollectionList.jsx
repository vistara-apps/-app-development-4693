import React from 'react'
import { Grid, Lock, Globe, Calendar, Package } from 'lucide-react'

export default function CollectionList({ collections, variant = 'grid', onCollectionClick }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  if (variant === 'list') {
    return (
      <div className="space-y-3">
        {collections.map((collection) => (
          <div
            key={collection.collectionId}
            onClick={() => onCollectionClick(collection)}
            className="card hover:shadow-lg transition-all duration-150 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 flex-1 min-w-0">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <Grid className="w-6 h-6 text-white" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold text-text-primary truncate">
                      {collection.name}
                    </h3>
                    {collection.isPublic ? (
                      <Globe className="w-4 h-4 text-green-500 flex-shrink-0" />
                    ) : (
                      <Lock className="w-4 h-4 text-text-secondary flex-shrink-0" />
                    )}
                  </div>
                  
                  {collection.description && (
                    <p className="text-sm text-text-secondary truncate">
                      {collection.description}
                    </p>
                  )}
                  
                  <div className="flex items-center space-x-4 mt-1 text-xs text-text-secondary">
                    <div className="flex items-center space-x-1">
                      <Package className="w-3 h-3" />
                      <span>{collection.products.length} items</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>Created {formatDate(collection.createdAt)}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Preview Images */}
              {collection.products.length > 0 && (
                <div className="flex items-center space-x-1 ml-4">
                  {collection.products.slice(0, 3).map((product, index) => (
                    <div
                      key={product.productId}
                      className="w-8 h-8 rounded border overflow-hidden"
                      style={{ marginLeft: index > 0 ? '-8px' : '0' }}
                    >
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                  {collection.products.length > 3 && (
                    <div className="w-8 h-8 rounded border bg-gray-100 flex items-center justify-center text-xs font-medium text-text-secondary"
                         style={{ marginLeft: '-8px' }}>
                      +{collection.products.length - 3}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {collections.map((collection) => (
        <div
          key={collection.collectionId}
          onClick={() => onCollectionClick(collection)}
          className="card hover:shadow-lg transition-all duration-150 cursor-pointer group"
        >
          {/* Collection Preview */}
          <div className="aspect-video bg-gray-100 rounded-lg mb-4 overflow-hidden relative">
            {collection.products.length > 0 ? (
              <div className="grid grid-cols-2 gap-1 h-full">
                {collection.products.slice(0, 4).map((product, index) => (
                  <div key={product.productId} className="relative overflow-hidden">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>
                ))}
                
                {/* Show remaining count if more than 4 items */}
                {collection.products.length > 4 && (
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    +{collection.products.length - 4} more
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full">
                <Grid className="w-8 h-8 text-text-secondary" />
              </div>
            )}
          </div>

          {/* Collection Info */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-text-primary truncate">
                {collection.name}
              </h3>
              {collection.isPublic ? (
                <Globe className="w-4 h-4 text-green-500 flex-shrink-0" />
              ) : (
                <Lock className="w-4 h-4 text-text-secondary flex-shrink-0" />
              )}
            </div>
            
            {collection.description && (
              <p className="text-sm text-text-secondary line-clamp-2">
                {collection.description}
              </p>
            )}
            
            <div className="flex items-center justify-between text-xs text-text-secondary pt-2">
              <div className="flex items-center space-x-1">
                <Package className="w-3 h-3" />
                <span>{collection.products.length} items</span>
              </div>
              <span>{formatDate(collection.createdAt)}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}