import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

// Initial state
const initialState = {
  user: {
    userId: 'user-1',
    username: 'discoverer',
    email: 'user@example.com',
    preferences: {
      categories: [],
      brands: [],
      budgetRange: [0, 1000],
      style: 'modern'
    }
  },
  products: [],
  collections: [],
  activityLog: [],
  searchResults: [],
  isLoading: false,
  error: null
}

// Action types
const ACTIONS = {
  SET_USER_PREFERENCES: 'SET_USER_PREFERENCES',
  ADD_PRODUCT: 'ADD_PRODUCT',
  CREATE_COLLECTION: 'CREATE_COLLECTION',
  ADD_TO_COLLECTION: 'ADD_TO_COLLECTION',
  REMOVE_FROM_COLLECTION: 'REMOVE_FROM_COLLECTION',
  SET_SEARCH_RESULTS: 'SET_SEARCH_RESULTS',
  LOG_ACTIVITY: 'LOG_ACTIVITY',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  LOAD_STATE: 'LOAD_STATE'
}

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_USER_PREFERENCES:
      return {
        ...state,
        user: {
          ...state.user,
          preferences: { ...state.user.preferences, ...action.payload }
        }
      }
    
    case ACTIONS.ADD_PRODUCT:
      return {
        ...state,
        products: [...state.products, action.payload]
      }
    
    case ACTIONS.CREATE_COLLECTION:
      const newCollection = {
        collectionId: `collection-${Date.now()}`,
        userId: state.user.userId,
        name: action.payload.name,
        description: action.payload.description || '',
        isPublic: action.payload.isPublic || false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        products: []
      }
      return {
        ...state,
        collections: [...state.collections, newCollection]
      }
    
    case ACTIONS.ADD_TO_COLLECTION:
      return {
        ...state,
        collections: state.collections.map(collection =>
          collection.collectionId === action.payload.collectionId
            ? {
                ...collection,
                products: [...collection.products, action.payload.product],
                updatedAt: new Date().toISOString()
              }
            : collection
        )
      }
    
    case ACTIONS.REMOVE_FROM_COLLECTION:
      return {
        ...state,
        collections: state.collections.map(collection =>
          collection.collectionId === action.payload.collectionId
            ? {
                ...collection,
                products: collection.products.filter(p => p.productId !== action.payload.productId),
                updatedAt: new Date().toISOString()
              }
            : collection
        )
      }
    
    case ACTIONS.SET_SEARCH_RESULTS:
      return {
        ...state,
        searchResults: action.payload
      }
    
    case ACTIONS.LOG_ACTIVITY:
      const activity = {
        logId: `log-${Date.now()}`,
        userId: state.user.userId,
        activityType: action.payload.type,
        timestamp: new Date().toISOString(),
        relatedProductId: action.payload.productId || null,
        data: action.payload.data || {}
      }
      return {
        ...state,
        activityLog: [activity, ...state.activityLog.slice(0, 99)] // Keep last 100 activities
      }
    
    case ACTIONS.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload
      }
    
    case ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload
      }
    
    case ACTIONS.LOAD_STATE:
      return {
        ...state,
        ...action.payload
      }
    
    default:
      return state
  }
}

// Provider component
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('discoversphere_state')
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState)
        dispatch({ type: ACTIONS.LOAD_STATE, payload: parsedState })
      } catch (error) {
        console.error('Failed to load saved state:', error)
      }
    }
  }, [])

  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('discoversphere_state', JSON.stringify(state))
  }, [state])

  return (
    <AppContext.Provider value={{ state, dispatch, ACTIONS }}>
      {children}
    </AppContext.Provider>
  )
}

// Custom hook to use the context
export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}