import React, { useState, useRef, useEffect } from 'react'
import { Send, Sparkles, User, Bot, Loader2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { generateMockProducts } from '../utils/mockData'

export default function AgentChatInterface({ variant = 'default' }) {
  const { state, dispatch, ACTIONS } = useApp()
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: "Hi! I'm your AI discovery assistant. I can help you find products, answer questions, and make personalized recommendations. What are you looking for today?",
      timestamp: new Date().toISOString()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!inputValue.trim() || isLoading) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue,
      timestamp: new Date().toISOString()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    // Log user activity
    dispatch({
      type: ACTIONS.LOG_ACTIVITY,
      payload: { type: 'chat_message', data: { message: inputValue } }
    })

    // Simulate AI response
    setTimeout(() => {
      const response = generateAIResponse(inputValue, state.user.preferences)
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: response.message,
        timestamp: new Date().toISOString(),
        products: response.products || null
      }

      setMessages(prev => [...prev, botMessage])
      setIsLoading(false)
    }, 1000 + Math.random() * 2000)
  }

  const generateAIResponse = (userInput, preferences) => {
    const input = userInput.toLowerCase()
    
    // Simple keyword matching for demo
    if (input.includes('chair') || input.includes('furniture')) {
      return {
        message: "I found some great chair options for you! Based on your preferences, here are some recommendations that match your style and budget:",
        products: generateMockProducts(3, { ...preferences, category: 'Home & Garden' })
      }
    }
    
    if (input.includes('laptop') || input.includes('computer')) {
      return {
        message: "Here are some excellent laptop options within your budget range. I've considered your preferences for modern design:",
        products: generateMockProducts(3, { ...preferences, category: 'Electronics' })
      }
    }
    
    if (input.includes('gift') || input.includes('present')) {
      return {
        message: "Gift ideas coming right up! Based on your interests, here are some thoughtful options:",
        products: generateMockProducts(4, preferences)
      }
    }
    
    if (input.includes('budget') || input.includes('cheap') || input.includes('affordable')) {
      return {
        message: "I understand you're looking for budget-friendly options. Here are some great products that offer excellent value:",
        products: generateMockProducts(3, { ...preferences, maxPrice: 100 })
      }
    }

    // Default response
    return {
      message: "I'd be happy to help you find what you're looking for! Could you tell me more about what type of product you need, your budget range, or any specific features you're interested in?",
      products: null
    }
  }

  const handleProductSave = (product) => {
    dispatch({
      type: ACTIONS.LOG_ACTIVITY,
      payload: { type: 'product_save', productId: product.productId, data: { source: 'chat' } }
    })
  }

  const isExpanded = variant === 'expanded'

  return (
    <div className={`flex flex-col ${isExpanded ? 'h-screen' : 'h-96 md:h-[500px]'} bg-surface rounded-lg border border-gray-200 shadow-card`}>
      {/* Header */}
      <div className="flex items-center space-x-3 p-4 border-b border-gray-200">
        <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-text-primary">AI Discovery Assistant</h3>
          <p className="text-xs text-text-secondary">Ask me anything about products</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex items-start space-x-2 max-w-xs sm:max-w-sm lg:max-w-md ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.type === 'user' 
                  ? 'bg-primary text-white' 
                  : 'bg-gradient-to-br from-primary to-accent text-white'
              }`}>
                {message.type === 'user' ? (
                  <User className="w-4 h-4" />
                ) : (
                  <Bot className="w-4 h-4" />
                )}
              </div>

              {/* Message */}
              <div className={`rounded-lg px-3 py-2 ${
                message.type === 'user' 
                  ? 'bg-primary text-white' 
                  : 'bg-gray-100 text-text-primary'
              }`}>
                <p className="text-sm">{message.content}</p>
                
                {/* Products */}
                {message.products && (
                  <div className="mt-3 space-y-2">
                    {message.products.map((product) => (
                      <div key={product.productId} className="bg-white rounded-lg p-3 border">
                        <div className="flex items-start space-x-3">
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-12 h-12 object-cover rounded-md flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-text-primary text-sm truncate">
                              {product.name}
                            </h4>
                            <p className="text-xs text-text-secondary">
                              {product.category}
                            </p>
                            <div className="flex items-center justify-between mt-1">
                              <span className="font-bold text-primary text-sm">
                                ${product.price}
                              </span>
                              <button
                                onClick={() => handleProductSave(product)}
                                className="text-xs text-primary hover:underline"
                              >
                                Save
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="text-xs opacity-70 mt-1">
                  {new Date(message.timestamp).toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Loading indicator */}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-start space-x-2 max-w-xs">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-gray-100 rounded-lg px-3 py-2">
                <div className="flex items-center space-x-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-sm text-text-secondary">Thinking...</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <form onSubmit={handleSubmit} className="flex items-center space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask me anything about products..."
            disabled={isLoading}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            className="p-2 bg-primary text-white rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  )
}