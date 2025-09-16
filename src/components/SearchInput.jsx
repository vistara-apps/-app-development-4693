import React, { useState } from 'react'
import { Search, Mic, X } from 'lucide-react'

export default function SearchInput({ 
  value, 
  onChange, 
  onSearch, 
  placeholder = "Search products...",
  variant = 'default' 
}) {
  const [isFocused, setIsFocused] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (onSearch) {
      onSearch(value)
    }
  }

  const handleClear = () => {
    onChange('')
    if (onSearch) {
      onSearch('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className={`relative flex items-center transition-all duration-150 ${
        isFocused ? 'shadow-lg' : 'shadow-card'
      }`}>
        <div className="absolute left-4 flex items-center pointer-events-none">
          <Search className="w-5 h-5 text-text-secondary" />
        </div>
        
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className="w-full pl-12 pr-20 py-4 bg-surface border border-gray-200 rounded-xl text-body placeholder:text-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all duration-150"
        />
        
        <div className="absolute right-2 flex items-center space-x-1">
          {value && (
            <button
              type="button"
              onClick={handleClear}
              className="p-2 text-text-secondary hover:text-text-primary rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          
          <button
            type="button"
            className="p-2 text-text-secondary hover:text-primary rounded-lg transition-colors"
          >
            <Mic className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Search suggestions */}
      {isFocused && value.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-gray-200 rounded-lg shadow-modal z-10 max-h-60 overflow-y-auto">
          <div className="p-2">
            <div className="px-3 py-2 text-xs text-text-secondary font-medium">Suggestions</div>
            {[
              `${value} for home`,
              `${value} under $100`,
              `best ${value} 2024`,
              `${value} reviews`
            ].map((suggestion, index) => (
              <button
                key={index}
                onClick={() => {
                  onChange(suggestion)
                  onSearch && onSearch(suggestion)
                }}
                className="w-full text-left px-3 py-2 text-sm text-text-primary hover:bg-gray-50 rounded-md transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <Search className="w-4 h-4 text-text-secondary" />
                  <span>{suggestion}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </form>
  )
}