import React, { useState, useRef, useEffect } from 'react'

export function Select({ children, value, onValueChange, ...props }) {
  const [open, setOpen] = useState(false)
  const selectRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={selectRef} className="relative" {...props}>
      {React.Children.map(children, child => {
        if (child.type === SelectTrigger) {
          return React.cloneElement(child, { open, setOpen, value })
        }
        if (child.type === SelectContent) {
          return React.cloneElement(child, { open, setOpen, value, onValueChange })
        }
        return child
      })}
    </div>
  )
}

export function SelectTrigger({ children, open, setOpen, value, className = '', ...props }) {
  return (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      className={`glass-effect w-full px-4 py-3 rounded-xl text-white bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/30 flex items-center justify-between ${className}`}
      {...props}
    >
      <span>{value || children}</span>
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  )
}

export function SelectValue({ placeholder, value }) {
  return <span>{value || placeholder}</span>
}

export function SelectContent({ children, open, setOpen, value, onValueChange, className = '' }) {
  if (!open) return null

  return (
    <div className={`absolute z-50 w-full mt-2 glass-card rounded-xl shadow-2xl overflow-hidden ${className}`}>
      <div className="max-h-60 overflow-auto">
        {React.Children.map(children, child => {
          if (child.type === SelectItem) {
            return React.cloneElement(child, { 
              selected: child.props.value === value,
              onSelect: (val) => {
                onValueChange?.(val)
                setOpen(false)
              }
            })
          }
          return child
        })}
      </div>
    </div>
  )
}

export function SelectItem({ children, value, selected, onSelect, className = '', ...props }) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(value)}
      className={`w-full px-4 py-3 text-left text-white hover:bg-white/20 transition-colors ${
        selected ? 'bg-white/20' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

