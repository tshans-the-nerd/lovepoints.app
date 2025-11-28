import React from 'react'

export function Input({ className = '', ...props }) {
  return (
    <input
      className={`glass-effect w-full px-4 py-3 rounded-xl text-white placeholder-white/50 bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/40 transition-all ${className}`}
      {...props}
    />
  )
}

