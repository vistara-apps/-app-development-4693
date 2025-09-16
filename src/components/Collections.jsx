import React, { useState } from 'react'
import { Plus, Grid, List, Share2, Lock, Globe } from 'lucide-react'
import { useProducts } from '../context/ProductContext'
import ProductCard from './ProductCard'
import CreateCollectionModal from './CreateCollectionModal'

const Collections = () => {
  const { collections } = useProducts()
  const [viewMode, setViewMode] = useState('grid')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedCollection, setSelectedCollection] = useState(null)

  const handleCollectionClick = (collection) => {
    setSelectedCollection(collection)
  }

  const handleBackToCollections = () => {
    setSelectedCollection(null)
  }

  if (selectedCollection) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Collection Header */}
        <div className="mb-8">
          <button
            onClick={handleBackToCollections}
            className="text-primary hover:text-primary/80 mb-4 text-sm font-medium"
          >
            ← Back to Collections
          </button>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-text-primary flex items-center gap-2">
                {selectedCollection.name}
                {selectedCollection.isPublic ? (
                  <Globe className="w-5 h-5 text-green-600" />
                ) : (
                  <Lock className="w-5 h-5 text-text-secondary" />
                )}
              </h1>
              <p className="text-text-secondary mt-1">{selectedCollection.description}</p>
              <p className="text-sm text-text-secondary mt-2">
                {selectedCollection.products.length} items • Updated {new Date(selectedCollection.updatedAt).toLocaleDateString()}
              </p>
            </div>
            
            <button className="btn-secondary flex items-center gap-2">
              <Share2 className="w-4 h-4" />
              Share Collection
            </button>
          </div>
        </div>

        {/* Collection Products */}
        {selectedCollection.products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {selectedCollection.products.map((product) => (
              <ProductCard 
                key={product.productId} 
                product={product}
                variant="withActions"
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-text-secondary text-lg">This collection is empty</p>
            <p className="text-text-secondary mt-2">Start adding products to build your collection</p>
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">My Collections</h1>
            <p className="text-text-secondary mt-1">Organize and share your favorite discoveries</p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* View Mode Toggle */}
            <div className="flex border border-gray-200 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
            
            <button
              onClick={() => setShowCreateModal(true)}
              className="btn-primary flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              New Collection
            </button>
          </div>
        </div>

        {/* Collections Grid/List */}
        {collections.length > 0 ? (
          <div className={viewMode === 'grid' 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            : "space-y-4"
          }>
            {collections.map((collection) => (
              <div
                key={collection.collectionId}
                onClick={() => handleCollectionClick(collection)}
                className="card p-6 cursor-pointer hover:shadow-lg transition-shadow duration-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-semibold text-text-primary">{collection.name}</h3>
                  {collection.isPublic ? (
                    <Globe className="w-4 h-4 text-green-600" />
                  ) : (
                    <Lock className="w-4 h-4 text-text-secondary" />
                  )}
                </div>
                
                <p className="text-text-secondary text-sm mb-4 line-clamp-2">
                  {collection.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-text-secondary">
                  <span>{collection.products.length} items</span>
                  <span>Updated {new Date(collection.updatedAt).toLocaleDateString()}</span>
                </div>
                
                {/* Preview Images */}
                {collection.products.length > 0 && (
                  <div className="flex gap-1 mt-4 overflow-hidden">
                    {collection.products.slice(0, 4).map((product, index) => (
                      <img
                        key={product.productId}
                        src={product.imageUrl}
                        alt=""
                        className="w-12 h-12 object-cover rounded flex-shrink-0"
                      />
                    ))}
                    {collection.products.length > 4 && (
                      <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center flex-shrink-0">
                        <span className="text-xs text-text-secondary">+{collection.products.length - 4}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-text-secondary text-lg">No collections yet</p>
            <p className="text-text-secondary mt-2 mb-6">Create your first collection to start organizing your discoveries</p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="btn-primary flex items-center gap-2 mx-auto"
            >
              <Plus className="w-4 h-4" />
              Create Collection
            </button>
          </div>
        )}
      </div>

      {showCreateModal && (
        <CreateCollectionModal onClose={() => setShowCreateModal(false)} />
      )}
    </>
  )
}

export default Collections