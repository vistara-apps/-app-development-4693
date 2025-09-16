import React from 'react'
import { Search, Heart, MessageCircle, Crown, Menu, X } from 'lucide-react'
import { useUser } from '../context/UserContext'

const AppShell = ({ children, currentView, onViewChange, onShowChat, onShowSubscription }) => {
  const { user, isSubscribed } = useUser()
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  const navigation = [
    { name: 'Discover', id: 'discover', icon: Search },
    { name: 'Collections', id: 'collections', icon: Heart },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-xl font-bold text-primary">DiscoverSphere</h1>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => onViewChange(item.id)}
                    className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      currentView === item.id
                        ? 'text-primary bg-primary/10'
                        : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {item.name}
                  </button>
                )
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              <button
                onClick={onShowChat}
                className="p-2 text-text-secondary hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                title="AI Assistant"
              >
                <MessageCircle className="w-5 h-5" />
              </button>
              
              {!isSubscribed && (
                <button
                  onClick={onShowSubscription}
                  className="hidden sm:flex items-center px-3 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  <Crown className="w-4 h-4 mr-2" />
                  Upgrade Pro
                </button>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-text-secondary hover:text-text-primary"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-surface">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onViewChange(item.id)
                      setMobileMenuOpen(false)
                    }}
                    className={`flex items-center w-full px-3 py-2 rounded-md text-base font-medium transition-colors ${
                      currentView === item.id
                        ? 'text-primary bg-primary/10'
                        : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {item.name}
                  </button>
                )
              })}
              {!isSubscribed && (
                <button
                  onClick={() => {
                    onShowSubscription()
                    setMobileMenuOpen(false)
                  }}
                  className="flex items-center w-full px-3 py-2 bg-accent text-white rounded-md text-base font-medium hover:opacity-90 transition-opacity mt-4"
                >
                  <Crown className="w-5 h-5 mr-3" />
                  Upgrade to Pro
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  )
}

export default AppShell