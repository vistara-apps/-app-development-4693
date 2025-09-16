import React from 'react'
import { X, Check, Crown, Sparkles, Zap, Users } from 'lucide-react'
import { useUser } from '../context/UserContext'

const SubscriptionModal = ({ onClose }) => {
  const { subscribe } = useUser()

  const handleSubscribe = () => {
    subscribe()
    onClose()
  }

  const features = [
    {
      icon: Sparkles,
      title: 'Advanced AI Recommendations',
      description: 'Get hyper-personalized product suggestions powered by advanced AI'
    },
    {
      icon: Zap,
      title: 'Unlimited Collections',
      description: 'Create unlimited collections and organize products without limits'
    },
    {
      icon: Users,
      title: 'Priority Support',
      description: 'Get priority customer support and early access to new features'
    }
  ]

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-surface rounded-xl shadow-modal w-full max-w-lg animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <Crown className="w-4 h-4 text-white" />
            </div>
            <h2 className="font-semibold text-text-primary">Upgrade to Pro</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-text-secondary hover:text-text-primary hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Pricing */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-4xl font-bold text-text-primary">$7</span>
              <div className="text-left">
                <div className="text-text-secondary">per month</div>
                <div className="text-sm text-green-600">First month free</div>
              </div>
            </div>
            <p className="text-text-secondary">
              Unlock the full power of DiscoverSphere with advanced AI features
            </p>
          </div>

          {/* Features */}
          <div className="space-y-4 mb-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="flex gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-text-primary">{feature.title}</h3>
                    <p className="text-text-secondary text-sm">{feature.description}</p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Free vs Pro Comparison */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="font-medium text-text-primary mb-3">What you get:</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600" />
                <span>AI-powered product discovery</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600" />
                <span>Unlimited collections</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600" />
                <span>Advanced personalization</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600" />
                <span>Priority support</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600" />
                <span>Early access to new features</span>
              </div>
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={handleSubscribe}
            className="w-full bg-accent text-white py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Start Free Trial
          </button>
          
          <p className="text-center text-xs text-text-secondary mt-3">
            Cancel anytime. No commitments.
          </p>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionModal