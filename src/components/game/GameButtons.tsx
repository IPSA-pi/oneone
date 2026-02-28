'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'

interface GameButtonsProps {
  onPress: (value: 0 | 1) => void
  disabled?: boolean
}

export function GameButtons({ onPress, disabled }: GameButtonsProps) {
  useEffect(() => {
    if (disabled) return

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === '0' || e.code === 'Numpad0') onPress(0)
      if (e.key === '1' || e.code === 'Numpad1') onPress(1)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onPress, disabled])

  return (
    <div className="flex gap-6">
      <Button
        size="lg"
        variant="outline"
        className="w-28 h-28 text-5xl font-black rounded-2xl"
        onClick={() => onPress(0)}
        disabled={disabled}
      >
        0
      </Button>
      <Button
        size="lg"
        variant="outline"
        className="w-28 h-28 text-5xl font-black rounded-2xl"
        onClick={() => onPress(1)}
        disabled={disabled}
      >
        1
      </Button>
    </div>
  )
}
