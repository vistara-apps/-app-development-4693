import React, { useState, useEffect } from 'react'
import SearchInput from './SearchInput'
import ProductCard from './ProductCard'
import FloatingActionButton from './FloatingActionButton'
import { useProducts } from '../context/ProductContext'
import { MessageCircle } from 'lucide-react'

const ProductDiscovery = () => {
  const { products, loading, searchProducts } = useProducts()
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    // Load initial products
    searchProducts('')
  }, [])

  const handleSearch = (query) => {
    setSearchQuery(query)
    searchProducts(query)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
          Curate your world, one discovery at a time
        </h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-8">
          Discover products you'll love with AI-powered personalization and social curation
        </p>
        
        {/* Search */}
        <div className="max-w-2xl mx-auto">
          <SearchInput 
            onSearch={handleSearch}
            placeholder="What are you looking for today?"
          />
        </div>
      </div>

      {/* Products Grid */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-text-primary mb-6">
          {searchQuery ? `Results for "${searchQuery}"` : 'Recommended for you'}
        </h2>
        
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="card p-4 animate-pulse">
                <div className="w-full h-48 bg-gray-200 rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded mb-4"></div>
                <div className="h-6 bg-gray-200 rounded w-20"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard 
                key={product.productId} 
                product={product}
                variant="withActions"
              />
            ))}
          </div>
        )}

        {!loading && products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-secondary text-lg">
              {searchQuery ? 'No products found for your search.' : 'No products available.'}
            </p>
            <p className="text-text-secondary mt-2">
              Try adjusting your search or browse our categories.
            </p>
          </div>
        )}
      </div>

      {/* Floating Action Button for AI Chat */}
      <FloatingActionButton 
        icon={MessageCircle}
        label="Ask AI Assistant"
        onClick={() => {
          // This will be handled by the parent component
          const event = new CustomEvent('showChat')
          window.dispatchEvent(event)
        }}
      />
    </div>
  )
}

export default ProductDiscovery