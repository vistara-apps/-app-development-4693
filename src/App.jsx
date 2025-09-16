import React, { useState, useEffect } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import Collections from './components/Collections'
import AgentChatInterface from './components/AgentChatInterface'
import OnboardingFlow from './components/OnboardingFlow'
import { AppProvider } from './context/AppContext'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [isOnboarded, setIsOnboarded] = useState(false)

  useEffect(() => {
    const onboarded = localStorage.getItem('discoversphere_onboarded')
    setIsOnboarded(!!onboarded)
  }, [])

  const handleOnboardingComplete = () => {
    localStorage.setItem('discoversphere_onboarded', 'true')
    setIsOnboarded(true)
  }

  if (!isOnboarded) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />
      case 'collections':
        return <Collections />
      case 'chat':
        return <AgentChatInterface />
      default:
        return <Dashboard />
    }
  }

  return (
    <AppProvider>
      <AppShell currentView={currentView} onViewChange={setCurrentView}>
        {renderCurrentView()}
      </AppShell>
    </AppProvider>
  )
}

export default App