import React, { useState } from 'react'
import { Search, Filter } from 'lucide-react'

const SearchInput = ({ onSearch, placeholder = "Search products..." }) => {
  const [query, setQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(query)
  }

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-text-secondary" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="w-full pl-10 pr-20 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-base"
          />
          <div className="absolute inset-y-0 right-0 flex items-center">
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="p-2 text-text-secondary hover:text-primary transition-colors"
              title="Filters"
            >
              <Filter className="h-5 w-5" />
            </button>
            <button
              type="submit"
              className="mr-2 px-4 py-2 bg-primary text-white rounded-md hover:opacity-90 transition-opacity text-sm font-medium"
            >
              Search
            </button>
          </div>
        </div>
      </form>

      {/* Quick Filters */}
      {showFilters && (
        <div className="mt-4 p-4 bg-surface rounded-lg border border-gray-200 animate-fade-in">
          <h3 className="text-sm font-medium text-text-primary mb-3">Quick Filters</h3>
          <div className="flex flex-wrap gap-2">
            {['Electronics', 'Furniture', 'Kitchen', 'Fashion', 'Sports', 'Books'].map((category) => (
              <button
                key={category}
                onClick={() => onSearch(category)}
                className="px-3 py-1 text-sm bg-gray-100 hover:bg-primary hover:text-white rounded-full transition-colors"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default SearchInput