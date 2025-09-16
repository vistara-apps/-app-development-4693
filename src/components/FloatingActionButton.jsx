import React from 'react'

const FloatingActionButton = ({ icon: Icon, label, onClick, variant = 'default' }) => {
  const variants = {
    default: 'w-14 h-14 rounded-full shadow-lg hover:shadow-xl',
    extended: 'px-6 py-3 rounded-full shadow-lg hover:shadow-xl'
  }

  return (
    <button
      onClick={onClick}
      className={`
        fixed bottom-6 right-6 z-30
        bg-primary text-white
        flex items-center justify-center gap-2
        transition-all duration-200 hover:scale-105
        ${variants[variant]}
      `}
      title={label}
    >
      <Icon className="w-5 h-5" />
      {variant === 'extended' && (
        <span className="font-medium text-sm">{label}</span>
      )}
    </button>
  )
}

export default FloatingActionButton