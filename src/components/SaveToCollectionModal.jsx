import React, { useState } from 'react'
import { X, Plus } from 'lucide-react'
import { useProducts } from '../context/ProductContext'

const SaveToCollectionModal = ({ product, onClose, onSaved }) => {
  const { collections, addToCollection, createCollection } = useProducts()
  const [showNewCollection, setShowNewCollection] = useState(false)
  const [newCollectionName, setNewCollectionName] = useState('')
  const [newCollectionDescription, setNewCollectionDescription] = useState('')

  const handleSaveToExisting = (collectionId) => {
    addToCollection(collectionId, product)
    onSaved()
    onClose()
  }

  const handleCreateAndSave = (e) => {
    e.preventDefault()
    if (!newCollectionName.trim()) return

    const newCollection = createCollection(
      newCollectionName.trim(),
      newCollectionDescription.trim()
    )
    addToCollection(newCollection.collectionId, product)
    onSaved()
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-surface rounded-xl shadow-modal w-full max-w-md animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="font-semibold text-text-primary">Save to Collection</h2>
          <button
            onClick={onClose}
            className="p-2 text-text-secondary hover:text-text-primary hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Product Preview */}
          <div className="flex gap-3 mb-6 p-3 bg-gray-50 rounded-lg">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-12 h-12 object-cover rounded"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-text-primary text-sm line-clamp-1">
                {product.name}
              </h3>
              <p className="text-text-secondary text-xs">${product.price}</p>
            </div>
          </div>

          {!showNewCollection ? (
            <>
              {/* Existing Collections */}
              <div className="space-y-2 mb-4">
                {collections.map((collection) => (
                  <button
                    key={collection.collectionId}
                    onClick={() => handleSaveToExisting(collection.collectionId)}
                    className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <div className="font-medium text-text-primary">{collection.name}</div>
                    <div className="text-text-secondary text-sm">{collection.products.length} items</div>
                  </button>
                ))}
              </div>

              {/* Create New Collection Button */}
              <button
                onClick={() => setShowNewCollection(true)}
                className="w-full flex items-center gap-2 p-3 border-2 border-dashed border-gray-300 rounded-lg text-text-secondary hover:text-text-primary hover:border-gray-400 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Create new collection
              </button>
            </>
          ) : (
            /* New Collection Form */
            <form onSubmit={handleCreateAndSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Collection Name
                </label>
                <input
                  type="text"
                  value={newCollectionName}
                  onChange={(e) => setNewCollectionName(e.target.value)}
                  placeholder="e.g., My Dream Setup"
                  className="input-field"
                  autoFocus
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Description (optional)
                </label>
                <textarea
                  value={newCollectionDescription}
                  onChange={(e) => setNewCollectionDescription(e.target.value)}
                  placeholder="What's this collection about?"
                  className="input-field h-20 resize-none"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowNewCollection(false)}
                  className="flex-1 btn-secondary"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={!newCollectionName.trim()}
                  className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Create & Save
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default SaveToCollectionModal