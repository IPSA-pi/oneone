'use client'

import { cn } from '@/lib/utils'
import type { Binary, DisplayState } from '@/types/game'

interface BinaryDisplayProps {
  value: Binary
  displayState: DisplayState
}

export function BinaryDisplay({ value, displayState }: BinaryDisplayProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-center w-48 h-48 rounded-2xl border-4 text-8xl font-black select-none transition-colors duration-100',
        displayState === 'active' && 'border-border text-foreground',
        displayState === 'correct' && 'border-green-500 text-green-500 animate-pop',
        displayState === 'wrong' && 'border-red-500 text-red-500 animate-shake'
      )}
    >
      {value}
    </div>
  )
}
