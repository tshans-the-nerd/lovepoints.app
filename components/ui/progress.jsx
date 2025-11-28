import React from 'react'

export function Progress({ value = 0, max = 100, className = '', ...props }) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100)
  
  return (
    <div 
      className={`w-full h-2 bg-white/10 rounded-full overflow-hidden ${className}`}
      {...props}
    >
      <div
        className="h-full bg-gradient-to-r from-pink-400 to-purple-400 transition-all duration-500 ease-out rounded-full"
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}

