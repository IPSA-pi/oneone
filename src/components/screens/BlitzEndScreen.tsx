'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { BlitzState } from '@/types/game'

interface BlitzEndScreenProps {
  state: BlitzState
  finalScore: number
  onSaveScore: () => void
  onPlayAgain: () => void
}

export function BlitzEndScreen({ state, finalScore, onSaveScore, onPlayAgain }: BlitzEndScreenProps) {
  const accuracy = state.correct + state.wrong > 0
    ? ((state.correct / (state.correct + state.wrong)) * 100).toFixed(1)
    : '0.0'

  return (
    <Card className="w-full max-w-sm text-center">
      <CardHeader>
        <CardTitle className="text-2xl">Blitz Over!</CardTitle>
        {state.perfectRun && (
          <Badge className="mx-auto bg-yellow-500 text-yellow-950">Perfect Run!</Badge>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-6xl font-black">{finalScore}</div>
        <p className="text-muted-foreground text-sm">Final Score{state.perfectRun ? ' ×1.5' : ''}</p>

        <div className="grid grid-cols-2 gap-2 text-sm">
          <StatCell label="Correct" value={state.correct} />
          <StatCell label="Wrong" value={state.wrong} />
          <StatCell label="Peak Combo" value={`×${state.peakCombo}`} />
          <StatCell label="Accuracy" value={`${accuracy}%`} />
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
