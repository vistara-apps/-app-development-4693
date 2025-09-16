import React, { useState, useEffect } from 'react'
import { Search, Sparkles, TrendingUp, Heart, Plus } from 'lucide-react'
import ProductCard from './ProductCard'
import SearchInput from './SearchInput'
import FloatingActionButton from './FloatingActionButton'
import { useApp } from '../context/AppContext'
import { generateMockProducts } from '../utils/mockData'

export default function Dashboard() {
  const { state, dispatch, ACTIONS } = useApp()
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [trendingProducts, setTrendingProducts] = useState([])
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    // Generate personalized product recommendations based on user preferences
    const featured = generateMockProducts(6, state.user.preferences)
    const trending = generateMockProducts(4, { ...state.user.preferences, trending: true })
    
    setFeaturedProducts(featured)
    setTrendingProducts(trending)
  }, [state.user.preferences])

  const handleSearch = (query) => {
    setSearchQuery(query)
    if (query.trim()) {
      // Simulate search results
      const results = generateMockProducts(8, {
        ...state.user.preferences,
        searchQuery: query
      })
      dispatch({ type: ACTIONS.SET_SEARCH_RESULTS, payload: results })
      dispatch({
        type: ACTIONS.LOG_ACTIVITY,
        payload: { type: 'search', data: { query } }
      })
    } else {
      dispatch({ type: ACTIONS.SET_SEARCH_RESULTS, payload: [] })
    }
  }

  const handleProductSave = (product) => {
    // For now, just log the activity - collection selection would be in a modal
    dispatch({
      type: ACTIONS.LOG_ACTIVITY,
      payload: { type: 'product_save', productId: product.productId, data: { source: 'dashboard' } }
    })
  }

  const displayProducts = searchQuery ? state.searchResults : featuredProducts

  return (
    <div className="space-y-8 pb-20 md:pb-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-2">
          <Sparkles className="w-6 h-6 text-primary" />
          <h1 className="text-headline">Discover Amazing Products</h1>
        </div>
        <p className="text-body text-text-secondary max-w-2xl mx-auto">
          AI-powered recommendations tailored to your preferences and interests
        </p>
      </div>

      {/* Search */}
      <div className="max-w-2xl mx-auto">
        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          onSearch={handleSearch}
          placeholder="Search for products or tell us what you're looking for..."
        />
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary">{state.collections.length}</div>
          <div className="text-caption text-text-secondary">Collections</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary">
            {state.collections.reduce((acc, c) => acc + c.products.length, 0)}
          </div>
          <div className="text-caption text-text-secondary">Saved Items</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary">{state.activityLog.length}</div>
          <div className="text-caption text-text-secondary">Activities</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary">
            {state.user.preferences.categories.length}
          </div>
          <div className="text-caption text-text-secondary">Interests</div>
        </div>
      </div>

      {/* Trending Section */}
      {!searchQuery && trendingProducts.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-accent" />
            <h2 className="text-xl font-semibold">Trending Now</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((product) => (
              <ProductCard
                key={product.productId}
                product={product}
                variant="compact"
                onSave={() => handleProductSave(product)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Main Products Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            {searchQuery ? `Search Results for "${searchQuery}"` : 'Recommended for You'}
          </h2>
          {searchQuery && (
            <button
              onClick={() => handleSearch('')}
              className="text-sm text-primary hover:underline"
            >
              Clear search
            </button>
          )}
        </div>

        {displayProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayProducts.map((product) => (
              <ProductCard
                key={product.productId}
                product={product}
                variant="withActions"
                onSave={() => handleProductSave(product)}
              />
            ))}
          </div>
        ) : searchQuery ? (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No results found</h3>
            <p className="text-text-secondary">Try adjusting your search terms or browse our recommendations</p>
          </div>
        ) : (
          <div className="text-center py-12">
            <Sparkles className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">Loading personalized recommendations...</h3>
            <p className="text-text-secondary">We're curating products just for you</p>
          </div>
        )}
      </div>

      {/* Floating Action Button for Mobile */}
      <FloatingActionButton
        icon={Plus}
        onClick={() => {/* Open quick add modal */}}
        className="md:hidden"
      />
    </div>
  )
}