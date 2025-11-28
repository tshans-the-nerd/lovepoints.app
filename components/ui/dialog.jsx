import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'

export function Dialog({ children, open, onOpenChange }) {
  const [isOpen, setIsOpen] = useState(open || false)

  useEffect(() => {
    setIsOpen(open || false)
  }, [open])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  return (
    <>
      {React.Children.map(children, child => {
        if (child.type === DialogTrigger) {
          return React.cloneElement(child, { 
            onClick: () => {
              setIsOpen(true)
              onOpenChange?.(true)
            }
          })
        }
        if (child.type === DialogContent) {
          return isOpen ? React.cloneElement(child, { 
            onClose: () => {
              setIsOpen(false)
              onOpenChange?.(false)
            }
          }) : null
        }
        return child
      })}
    </>
  )
}

export function DialogTrigger({ children, onClick, ...props }) {
  return (
    <div onClick={onClick} {...props}>
      {children}
    </div>
  )
}

export function DialogContent({ children, onClose, className = '', ...props }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className={`relative glass-card rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-auto ${className}`} {...props}>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>
        {children}
      </div>
    </div>
  )
}

export function DialogHeader({ children, className = '', ...props }) {
  return (
    <div className={`p-6 pb-4 ${className}`} {...props}>
      {children}
    </div>
  )
}

export function DialogTitle({ children, className = '', ...props }) {
  return (
    <h2 className={`text-2xl font-bold text-white ${className}`} {...props}>
      {children}
    </h2>
  )
}

