'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { ZenState } from '@/types/game'

interface ZenSummaryScreenProps {
  state: ZenState
  onPlayAgain: () => void
}

function formatElapsed(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000)
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return m > 0 ? `${m}m ${s}s` : `${s}s`
}

export function ZenSummaryScreen({ state, onPlayAgain }: ZenSummaryScreenProps) {
  return (
    <Card className="w-full max-w-sm text-center">
      <CardHeader>
        <CardTitle className="text-2xl">Zen Session Done</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-2 text-sm">
          <StatCell label="Correct" value={state.correct} />
          <StatCell label="Wrong" value={state.wrong} />
          <StatCell label="Accuracy" value={`${state.accuracy.toFixed(1)}%`} />
          <StatCell label="Best Streak" value={state.bestStreak} />
          <StatCell label="Time" value={formatElapsed(state.elapsedMs)} className="col-span-2" />
        </div>

        <Button className="w-full" onClick={onPlayAgain}>
          Play Again
        </Button>
      </CardContent>
    </Card>
  )
}

function StatCell({
  label,
  value,
  className,
}: {
  label: string
  value: string | number
  className?: string
}) {
  return (
    <div className={`bg-muted rounded-lg p-2 ${className ?? ''}`}>
      <div className="text-muted-foreground text-xs">{label}</div>
      <div className="font-bold">{value}</div>
    </div>
  )
}
