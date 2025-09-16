import React, { useState } from 'react'
import { Plus, Grid, List, Search, Share, Trash2, Eye } from 'lucide-react'
import CollectionList from './CollectionList'
import ProductCard from './ProductCard'
import FloatingActionButton from './FloatingActionButton'
import { useApp } from '../context/AppContext'

export default function Collections() {
  const { state, dispatch, ACTIONS } = useApp()
  const [viewMode, setViewMode] = useState('grid')
  const [selectedCollection, setSelectedCollection] = useState(null)
  const [isCreating, setIsCreating] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [newCollectionName, setNewCollectionName] = useState('')
  const [newCollectionDescription, setNewCollectionDescription] = useState('')

  const filteredCollections = state.collections.filter(collection =>
    collection.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    collection.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleCreateCollection = () => {
    if (!newCollectionName.trim()) return

    dispatch({
      type: ACTIONS.CREATE_COLLECTION,
      payload: {
        name: newCollectionName,
        description: newCollectionDescription,
        isPublic: false
      }
    })

    setNewCollectionName('')
    setNewCollectionDescription('')
    setIsCreating(false)
  }

  const handleRemoveFromCollection = (collectionId, productId) => {
    dispatch({
      type: ACTIONS.REMOVE_FROM_COLLECTION,
      payload: { collectionId, productId }
    })
  }

  if (selectedCollection) {
    return (
      <div className="space-y-6 pb-20 md:pb-8">
        {/* Collection Header */}
        <div className="flex items-start justify-between">
          <div>
            <button
              onClick={() => setSelectedCollection(null)}
              className="text-primary hover:underline mb-2 text-sm"
            >
              ← Back to Collections
            </button>
            <h1 className="text-headline">{selectedCollection.name}</h1>
            {selectedCollection.description && (
              <p className="text-text-secondary mt-1">{selectedCollection.description}</p>
            )}
            <div className="flex items-center space-x-4 mt-2 text-sm text-text-secondary">
              <span>{selectedCollection.products.length} items</span>
              <span>Created {new Date(selectedCollection.createdAt).toLocaleDateString()}</span>
              <span className={`px-2 py-1 rounded-full text-xs ${
                selectedCollection.isPublic ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
              }`}>
                {selectedCollection.isPublic ? 'Public' : 'Private'}
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="btn-secondary">
              <Share className="w-4 h-4 mr-2" />
              Share
            </button>
            <button className="btn-secondary">
              <Eye className="w-4 h-4 mr-2" />
              {selectedCollection.isPublic ? 'Make Private' : 'Make Public'}
            </button>
          </div>
        </div>

        {/* Collection Products */}
        {selectedCollection.products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {selectedCollection.products.map((product) => (
              <div key={product.productId} className="relative">
                <ProductCard product={product} variant="withActions" />
                <button
                  onClick={() => handleRemoveFromCollection(selectedCollection.collectionId, product.productId)}
                  className="absolute top-2 left-2 p-1 bg-red-500 text-white rounded-full opacity-0 hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Grid className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No items in this collection</h3>
            <p className="text-text-secondary">Start adding products to build your collection</p>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-headline">My Collections</h1>
          <p className="text-text-secondary">Organize and manage your saved products</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-all duration-150 ${
                viewMode === 'grid' ? 'bg-white shadow-sm' : 'text-text-secondary'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-all duration-150 ${
                viewMode === 'list' ? 'bg-white shadow-sm' : 'text-text-secondary'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
          
          <button
            onClick={() => setIsCreating(true)}
            className="btn-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Collection
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search collections..."
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20"
        />
      </div>

      {/* Create Collection Modal */}
      {isCreating && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Create New Collection</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Collection Name *
                </label>
                <input
                  type="text"
                  value={newCollectionName}
                  onChange={(e) => setNewCollectionName(e.target.value)}
                  placeholder="e.g., My Dream PC Build"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Description (optional)
                </label>
                <textarea
                  value={newCollectionDescription}
                  onChange={(e) => setNewCollectionDescription(e.target.value)}
                  placeholder="What's this collection about?"
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 resize-none"
                />
              </div>
            </div>
            
            <div className="flex items-center justify-end space-x-3 mt-6">
              <button
                onClick={() => setIsCreating(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateCollection}
                disabled={!newCollectionName.trim()}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Collection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Collections */}
      {filteredCollections.length > 0 ? (
        <CollectionList
          collections={filteredCollections}
          variant={viewMode}
          onCollectionClick={setSelectedCollection}
        />
      ) : (
        <div className="text-center py-12">
          <Grid className="w-12 h-12 text-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">
            {searchQuery ? 'No collections found' : 'No collections yet'}
          </h3>
          <p className="text-text-secondary mb-6">
            {searchQuery 
              ? 'Try adjusting your search terms'
              : 'Create your first collection to start organizing products'
            }
          </p>
          {!searchQuery && (
            <button
              onClick={() => setIsCreating(true)}
              className="btn-primary"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Collection
            </button>
          )}
        </div>
      )}

      {/* Floating Action Button for Mobile */}
      <FloatingActionButton
        icon={Plus}
        onClick={() => setIsCreating(true)}
        className="md:hidden"
      />
    </div>
  )
}