'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { ZenState } from '@/types/game'

interface ZenWinScreenProps {
  state: ZenState
  onSaveScore: () => void
  onPlayAgain: () => void
}

function formatWinTime(ms: number): string {
  if (ms < 60000) return (ms / 1000).toFixed(2) + 's'
  const m = Math.floor(ms / 60000)
  const s = ((ms % 60000) / 1000).toFixed(1)
  return `${m}m ${s}s`
}

export function ZenWinScreen({ state, onSaveScore, onPlayAgain }: ZenWinScreenProps) {
  const totalPresses = state.correct + state.wrong

  return (
    <Card className="w-full max-w-sm text-center">
      <CardHeader>
        <CardTitle className="text-2xl">50% Reached!</CardTitle>
        <p className="text-muted-foreground text-sm">You found balance.</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-5xl font-black">{formatWinTime(state.elapsedMs)}</div>
        <p className="text-muted-foreground text-sm">Time to reach 50% accuracy</p>

        <div className="grid grid-cols-2 gap-2 text-sm">
          <StatCell label="Total Presses" value={totalPresses} />
          <StatCell label="Accuracy" value={`${state.accuracy.toFixed(1)}%`} />
          <StatCell label="Correct" value={state.correct} />
          <StatCell label="Wrong" value={state.wrong} />
        </div>

        <div className="flex gap-2 pt-2">
          <Button className="flex-1" onClick={onSaveScore}>
            Save Score
          </Button>
          <Button variant="outline" className="flex-1" onClick={onPlayAgain}>
            Play Again
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function StatCell({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-muted rounded-lg p-2">
      <div className="text-muted-foreground text-xs">{label}</div>
      <div className="font-bold">{value}</div>
    </div>
  )
}
