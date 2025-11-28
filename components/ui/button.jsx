import React from 'react'

export function Button({ children, className = '', ...props }) {
  return (
    <button
      className={`glass-effect px-6 py-3 rounded-xl text-white font-medium hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

