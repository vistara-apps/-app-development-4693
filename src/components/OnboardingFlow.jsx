import React, { useState } from 'react'
import { ChevronRight, Sparkles, Target, Users, Zap } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function OnboardingFlow({ onComplete }) {
  const { dispatch, ACTIONS } = useApp()
  const [currentStep, setCurrentStep] = useState(0)
  const [preferences, setPreferences] = useState({
    categories: [],
    style: 'modern',
    budgetRange: [0, 500]
  })

  const categories = [
    'Electronics', 'Fashion', 'Home & Garden', 'Sports & Outdoors',
    'Books & Media', 'Beauty & Personal Care', 'Automotive', 'Travel',
    'Food & Beverages', 'Arts & Crafts'
  ]

  const styles = [
    { id: 'modern', label: 'Modern & Minimalist' },
    { id: 'classic', label: 'Classic & Timeless' },
    { id: 'trendy', label: 'Trendy & Bold' },
    { id: 'eco', label: 'Eco-Friendly' }
  ]

  const steps = [
    {
      title: 'Welcome to DiscoverSphere',
      subtitle: 'Curate your world, one discovery at a time',
      content: (
        <div className="text-center space-y-6">
          <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto">
            <Sparkles className="w-12 h-12 text-white" />
          </div>
          <div className="space-y-4">
            <h2 className="text-headline">Discover products you'll love</h2>
            <p className="text-body text-text-secondary max-w-md mx-auto">
              Our AI-powered platform learns your preferences to suggest products that match your style, needs, and budget.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="text-center p-4">
              <Target className="w-8 h-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold text-sm">Personalized</h3>
              <p className="text-xs text-text-secondary">AI learns your taste</p>
            </div>
            <div className="text-center p-4">
              <Users className="w-8 h-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold text-sm">Social</h3>
              <p className="text-xs text-text-secondary">Share collections</p>
            </div>
            <div className="text-center p-4">
              <Zap className="w-8 h-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold text-sm">Smart</h3>
              <p className="text-xs text-text-secondary">Conversational search</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'What interests you?',
      subtitle: 'Select categories you like to explore',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  const newCategories = preferences.categories.includes(category)
                    ? preferences.categories.filter(c => c !== category)
                    : [...preferences.categories, category]
                  setPreferences({ ...preferences, categories: newCategories })
                }}
                className={`p-4 rounded-lg border-2 transition-all duration-150 ${
                  preferences.categories.includes(category)
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <span className="font-medium text-sm">{category}</span>
              </button>
            ))}
          </div>
          <p className="text-caption text-text-secondary text-center">
            Selected {preferences.categories.length} categories
          </p>
        </div>
      )
    },
    {
      title: 'What\'s your style?',
      subtitle: 'Help us understand your aesthetic preferences',
      content: (
        <div className="space-y-6">
          <div className="space-y-3">
            {styles.map((style) => (
              <button
                key={style.id}
                onClick={() => setPreferences({ ...preferences, style: style.id })}
                className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-150 ${
                  preferences.style === style.id
                    ? 'border-primary bg-primary/10'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <span className="font-medium">{style.label}</span>
              </button>
            ))}
          </div>
        </div>
      )
    },
    {
      title: 'Budget preferences',
      subtitle: 'Set your typical spending range (USD)',
      content: (
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium">Price Range: ${preferences.budgetRange[0]} - ${preferences.budgetRange[1]}</label>
              <input
                type="range"
                min="0"
                max="2000"
                step="50"
                value={preferences.budgetRange[1]}
                onChange={(e) => setPreferences({
                  ...preferences,
                  budgetRange: [0, parseInt(e.target.value)]
                })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[100, 300, 500, 1000].map((amount) => (
                <button
                  key={amount}
                  onClick={() => setPreferences({
                    ...preferences,
                    budgetRange: [0, amount]
                  })}
                  className={`p-3 rounded-lg border transition-all duration-150 ${
                    preferences.budgetRange[1] === amount
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="font-medium text-sm">Up to ${amount}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )
    }
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      // Save preferences and complete onboarding
      dispatch({
        type: ACTIONS.SET_USER_PREFERENCES,
        payload: preferences
      })
      onComplete()
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return true
      case 1:
        return preferences.categories.length > 0
      case 2:
        return preferences.style
      case 3:
        return true
      default:
        return true
    }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        <div className="card">
          {/* Progress indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-caption text-text-secondary">
                Step {currentStep + 1} of {steps.length}
              </span>
              <span className="text-caption text-text-secondary">
                {Math.round(((currentStep + 1) / steps.length) * 100)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Step content */}
          <div className="text-center mb-8">
            <h1 className="text-headline mb-2">{steps[currentStep].title}</h1>
            <p className="text-body text-text-secondary">{steps[currentStep].subtitle}</p>
          </div>

          <div className="mb-8">
            {steps[currentStep].content}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className={`btn-secondary ${
                currentStep === 0 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              Previous
            </button>

            <button
              onClick={handleNext}
              disabled={!canProceed()}
              className={`btn-primary flex items-center space-x-2 ${
                !canProceed() ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <span>{currentStep === steps.length - 1 ? 'Get Started' : 'Next'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}