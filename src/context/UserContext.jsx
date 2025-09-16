import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [preferences, setPreferences] = useState({
    categories: [],
    priceRange: { min: 0, max: 1000 },
    brands: []
  })

  // Simulate user login for demo
  useEffect(() => {
    const demoUser = {
      userId: 'demo-user-1',
      username: 'demo_user',
      email: 'demo@discoversphere.com',
      preferences: preferences,
      savedCollections: [],
      activityLog: []
    }
    setUser(demoUser)
  }, [])

  const updatePreferences = (newPreferences) => {
    setPreferences(prev => ({ ...prev, ...newPreferences }))
  }

  const subscribe = () => {
    setIsSubscribed(true)
  }

  const value = {
    user,
    isSubscribed,
    preferences,
    updatePreferences,
    subscribe
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}