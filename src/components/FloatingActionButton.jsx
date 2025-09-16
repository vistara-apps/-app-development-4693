import React from 'react'

export default function FloatingActionButton({ 
  icon: Icon, 
  onClick, 
  variant = 'default',
  className = '' 
}) {
  const baseClasses = "fixed bottom-20 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-150 flex items-center justify-center z-40"
  
  const variantClasses = {
    default: baseClasses,
    extended: "fixed bottom-20 right-6 bg-primary text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-150 flex items-center justify-center space-x-2 px-6 py-3 z-40"
  }

  return (
    <button
      onClick={onClick}
      className={`${variantClasses[variant]} ${className}`}
    >
      <Icon className="w-6 h-6" />
    </button>
  )
}