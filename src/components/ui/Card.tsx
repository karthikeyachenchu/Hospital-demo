'use client'

import { cn } from '@/lib/utils'
import { motion, HTMLMotionProps } from 'framer-motion'
import React from 'react'

interface CardProps extends HTMLMotionProps<'div'> {
  hover?: boolean
  glass?: boolean
  children: React.ReactNode
}

export function Card({ 
  hover = true, 
  glass = false, 
  className, 
  children, 
  ...props 
}: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -8, scale: 1.02 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={cn(
        'rounded-2xl p-6',
        glass 
          ? 'bg-white/80 backdrop-blur-lg border border-white/20' 
          : 'bg-white shadow-lg border border-gray-100',
        hover && 'cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}
