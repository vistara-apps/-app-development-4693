import React, { useState, useEffect } from 'react'
import AppShell from './components/AppShell'
import ProductDiscovery from './components/ProductDiscovery'
import Collections from './components/Collections'
import AgentChatInterface from './components/AgentChatInterface'
import SubscriptionModal from './components/SubscriptionModal'
import { UserProvider } from './context/UserContext'
import { ProductProvider } from './context/ProductContext'

function App() {
  const [currentView, setCurrentView] = useState('discover')
  const [showChat, setShowChat] = useState(false)
  const [showSubscription, setShowSubscription] = useState(false)

  const renderCurrentView = () => {
    switch (currentView) {
      case 'discover':
        return <ProductDiscovery />
      case 'collections':
        return <Collections />
      default:
        return <ProductDiscovery />
    }
  }

  return (
    <UserProvider>
      <ProductProvider>
        <div className="min-h-screen bg-bg">
          <AppShell 
            currentView={currentView}
            onViewChange={setCurrentView}
            onShowChat={() => setShowChat(true)}
            onShowSubscription={() => setShowSubscription(true)}
          >
            {renderCurrentView()}
          </AppShell>
          
          {showChat && (
            <AgentChatInterface onClose={() => setShowChat(false)} />
          )}
          
          {showSubscription && (
            <SubscriptionModal onClose={() => setShowSubscription(false)} />
          )}
        </div>
      </ProductProvider>
    </UserProvider>
  )
}

export default App