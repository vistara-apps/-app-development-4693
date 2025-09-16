import React, { useState, useRef, useEffect } from 'react'
import { X, Send, Loader2, Sparkles } from 'lucide-react'
import { useProducts } from '../context/ProductContext'

const AgentChatInterface = ({ onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      content: "Hi! I'm your AI discovery assistant. I can help you find products, answer questions, and make personalized recommendations. What are you looking for today?",
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const { searchProducts } = useProducts()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateAIResponse = async (userMessage) => {
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000))
    
    const lowerMessage = userMessage.toLowerCase()
    
    // Pattern matching for different types of queries
    if (lowerMessage.includes('headphones') || lowerMessage.includes('audio')) {
      await searchProducts('headphones')
      return "I found some great headphone options for you! Based on your query, I'd recommend checking out the Premium Wireless Headphones - they offer excellent noise cancellation and premium sound quality. Would you like me to show you more audio products or help you with specific features you're looking for?"
    }
    
    if (lowerMessage.includes('office') || lowerMessage.includes('work') || lowerMessage.includes('chair')) {
      await searchProducts('office')
      return "Perfect! I've found some excellent office equipment for you. The Ergonomic Office Chair caught my attention - it has great lumbar support which is essential for long work sessions. Are you setting up a home office or looking for specific ergonomic features?"
    }
    
    if (lowerMessage.includes('gift') || lowerMessage.includes('present')) {
      return "Great! I love helping with gift ideas. To give you the best recommendations, could you tell me:\n\n• Who is the gift for?\n• What's your budget range?\n• Any hobbies or interests they have?\n\nThis will help me suggest the perfect products!"
    }
    
    if (lowerMessage.includes('budget') || lowerMessage.includes('cheap') || lowerMessage.includes('affordable')) {
      await searchProducts('under 100')
      return "I understand you're looking for budget-friendly options! I've filtered products to show you great value items. The Portable Coffee Maker is excellent quality at under $90. Would you like me to show you more affordable options in specific categories?"
    }
    
    if (lowerMessage.includes('tech') || lowerMessage.includes('electronics') || lowerMessage.includes('gadget')) {
      await searchProducts('electronics')
      return "Tech enthusiast, I see! 🔧 I've pulled up our latest electronics. The Smart Watch Pro is particularly popular right now with its advanced health monitoring features. Are you interested in specific tech categories like smartphones, computers, or smart home devices?"
    }
    
    // Default responses for general queries
    const responses = [
      "That's an interesting request! Let me search for relevant products and see what I can find for you. What specific features or price range are you considering?",
      "I'd be happy to help you discover the perfect products! Could you give me a bit more detail about what you're looking for? For example, your budget range or specific use case?",
      "Great question! I can definitely help you with that. To provide the best recommendations, it would be helpful to know more about your preferences and requirements.",
      "I'm here to make your discovery journey easier! Let me know what specific aspects are most important to you - quality, price, brand, or particular features?"
    ]
    
    return responses[Math.floor(Math.random() * responses.length)]
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: input.trim(),
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const aiResponse = await generateAIResponse(userMessage.content)
      
      const assistantMessage = {
        id: Date.now() + 1,
        type: 'assistant',
        content: aiResponse,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error generating AI response:', error)
      const errorMessage = {
        id: Date.now() + 1,
        type: 'assistant',
        content: "I apologize, but I'm having trouble processing your request right now. Please try again in a moment.",
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const quickActions = [
    "Find me a gift under $100",
    "Show me office setup essentials",
    "I need workout equipment",
    "Looking for kitchen gadgets"
  ]

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-surface rounded-xl shadow-modal w-full max-w-2xl h-[600px] flex flex-col animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="font-semibold text-text-primary">AI Discovery Assistant</h2>
              <p className="text-sm text-text-secondary">Your personal product curator</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-text-secondary hover:text-text-primary hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-xl px-4 py-3 ${
                  message.type === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-text-primary'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                <p className={`text-xs mt-2 opacity-70 ${
                  message.type === 'user' ? 'text-white/70' : 'text-text-secondary'
                }`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 rounded-xl px-4 py-3 flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
                <span className="text-sm text-text-secondary">AI is thinking...</span>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        {messages.length === 1 && (
          <div className="px-6 pb-4">
            <p className="text-sm text-text-secondary mb-3">Try asking:</p>
            <div className="flex flex-wrap gap-2">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => setInput(action)}
                  className="text-sm bg-gray-100 hover:bg-gray-200 text-text-primary px-3 py-2 rounded-lg transition-colors"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-6 border-t border-gray-200">
          <form onSubmit={handleSubmit} className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything about products..."
              className="flex-1 input-field"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="p-3 bg-primary text-white rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AgentChatInterface