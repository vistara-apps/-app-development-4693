import React, { createContext, useContext, useState } from 'react'

const ProductContext = createContext()

export const useProducts = () => {
  const context = useContext(ProductContext)
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider')
  }
  return context
}

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([])
  const [collections, setCollections] = useState([
    {
      collectionId: 'demo-collection-1',
      userId: 'demo-user-1',
      name: 'Dream Tech Setup',
      description: 'My ideal workspace essentials',
      isPublic: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      products: []
    }
  ])
  const [loading, setLoading] = useState(false)

  // Demo products data
  const demoProducts = [
    {
      productId: 'product-1',
      name: 'Premium Wireless Headphones',
      description: 'High-quality noise-canceling headphones with premium sound',
      imageUrl: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=300&fit=crop',
      price: 299.99,
      affiliateLink: '#',
      category: 'Electronics'
    },
    {
      productId: 'product-2',
      name: 'Ergonomic Office Chair',
      description: 'Comfortable office chair with lumbar support',
      imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
      price: 449.99,
      affiliateLink: '#',
      category: 'Furniture'
    },
    {
      productId: 'product-3',
      name: 'Smart Watch Pro',
      description: 'Advanced smartwatch with health monitoring features',
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
      price: 399.99,
      affiliateLink: '#',
      category: 'Electronics'
    },
    {
      productId: 'product-4',
      name: 'Portable Coffee Maker',
      description: 'Compact espresso maker for perfect coffee anywhere',
      imageUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=300&fit=crop',
      price: 89.99,
      affiliateLink: '#',
      category: 'Kitchen'
    }
  ]

  const searchProducts = async (query, filters = {}) => {
    setLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))
    
    let filteredProducts = demoProducts
    
    if (query) {
      filteredProducts = demoProducts.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
      )
    }
    
    setProducts(filteredProducts)
    setLoading(false)
    return filteredProducts
  }

  const createCollection = (name, description, isPublic = false) => {
    const newCollection = {
      collectionId: `collection-${Date.now()}`,
      userId: 'demo-user-1',
      name,
      description,
      isPublic,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      products: []
    }
    setCollections(prev => [...prev, newCollection])
    return newCollection
  }

  const addToCollection = (collectionId, product) => {
    setCollections(prev => prev.map(collection => {
      if (collection.collectionId === collectionId) {
        const isAlreadyAdded = collection.products.some(p => p.productId === product.productId)
        if (!isAlreadyAdded) {
          return {
            ...collection,
            products: [...collection.products, product],
            updatedAt: new Date().toISOString()
          }
        }
      }
      return collection
    }))
  }

  const removeFromCollection = (collectionId, productId) => {
    setCollections(prev => prev.map(collection => {
      if (collection.collectionId === collectionId) {
        return {
          ...collection,
          products: collection.products.filter(p => p.productId !== productId),
          updatedAt: new Date().toISOString()
        }
      }
      return collection
    }))
  }

  const value = {
    products,
    collections,
    loading,
    searchProducts,
    createCollection,
    addToCollection,
    removeFromCollection
  }

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  )
}