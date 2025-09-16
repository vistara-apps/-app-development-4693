// Mock data generator for products
export function generateMockProducts(count = 6, preferences = {}) {
  const categories = [
    'Electronics', 'Fashion', 'Home & Garden', 'Sports & Outdoors',
    'Books & Media', 'Beauty & Personal Care', 'Automotive', 'Travel',
    'Food & Beverages', 'Arts & Crafts'
  ]

  const products = [
    {
      name: 'Wireless Bluetooth Headphones',
      description: 'Premium noise-cancelling headphones with 30-hour battery life',
      category: 'Electronics',
      price: 199.99,
      tags: ['wireless', 'audio', 'premium']
    },
    {
      name: 'Ergonomic Office Chair',
      description: 'Comfortable mesh office chair with lumbar support',
      category: 'Home & Garden',
      price: 299.99,
      tags: ['furniture', 'office', 'comfort']
    },
    {
      name: 'Minimalist Coffee Maker',
      description: 'Single-serve coffee maker with sleek design',
      category: 'Home & Garden',
      price: 89.99,
      tags: ['coffee', 'minimalist', 'appliance']
    },
    {
      name: 'Fitness Tracking Smartwatch',
      description: 'Advanced fitness tracker with heart rate monitoring',
      category: 'Electronics',
      price: 249.99,
      tags: ['fitness', 'health', 'smartwatch']
    },
    {
      name: 'Organic Cotton T-Shirt',
      description: 'Sustainable and comfortable everyday wear',
      category: 'Fashion',
      price: 29.99,
      tags: ['organic', 'sustainable', 'casual']
    },
    {
      name: 'Portable Laptop Stand',
      description: 'Adjustable aluminum laptop stand for better ergonomics',
      category: 'Electronics',
      price: 49.99,
      tags: ['laptop', 'ergonomic', 'portable']
    },
    {
      name: 'Ceramic Plant Pot Set',
      description: 'Set of 3 modern ceramic planters for indoor plants',
      category: 'Home & Garden',
      price: 39.99,
      tags: ['plants', 'ceramic', 'decor']
    },
    {
      name: 'Resistance Band Set',
      description: 'Complete resistance training kit with multiple bands',
      category: 'Sports & Outdoors',
      price: 24.99,
      tags: ['fitness', 'home-gym', 'resistance']
    },
    {
      name: 'LED Desk Lamp',
      description: 'Adjustable LED lamp with USB charging port',
      category: 'Home & Garden',
      price: 59.99,
      tags: ['lighting', 'desk', 'led']
    },
    {
      name: 'Bamboo Cutting Board',
      description: 'Eco-friendly bamboo cutting board with juice groove',
      category: 'Home & Garden',
      price: 34.99,
      tags: ['bamboo', 'kitchen', 'eco-friendly']
    },
    {
      name: 'Wireless Phone Charger',
      description: 'Fast wireless charging pad for all Qi-enabled devices',
      category: 'Electronics',
      price: 19.99,
      tags: ['wireless', 'charging', 'phone']
    },
    {
      name: 'Memory Foam Pillow',
      description: 'Contoured memory foam pillow for better sleep',
      category: 'Home & Garden',
      price: 79.99,
      tags: ['sleep', 'memory-foam', 'comfort']
    }
  ]

  const shuffled = [...products].sort(() => 0.5 - Math.random())
  
  return shuffled.slice(0, count).map((product, index) => ({
    productId: `product-${Date.now()}-${index}`,
    ...product,
    imageUrl: `https://picsum.photos/400/400?random=${Date.now() + index}`,
    affiliateLink: `https://example.com/product/${product.name.toLowerCase().replace(/\s+/g, '-')}`,
    rating: 4 + Math.random(),
    reviewCount: Math.floor(Math.random() * 500) + 50,
    inStock: Math.random() > 0.1 // 90% chance of being in stock
  }))
}

// Mock AI response generator
export function generateAIResponse(input, preferences = {}) {
  const responses = [
    "I found some great options that match your preferences!",
    "Based on your interests, here are some recommendations:",
    "These products align with your style and budget:",
    "I think you'll love these curated selections:",
    "Here are some trending items in your preferred categories:"
  ]

  return responses[Math.floor(Math.random() * responses.length)]
}