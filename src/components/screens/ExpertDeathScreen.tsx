'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { ExpertState } from '@/types/game'

interface ExpertDeathScreenProps {
  state: ExpertState
  onSaveScore: () => void
  onPlayAgain: () => void
}

export function ExpertDeathScreen({ state, onSaveScore, onPlayAgain }: ExpertDeathScreenProps) {
  return (
    <Card className="w-full max-w-sm text-center">
      <CardHeader>
        <CardTitle className="text-2xl text-red-500">Game Over</CardTitle>
        <p className="text-muted-foreground text-sm">One wrong answer — that's Expert mode.</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-5xl font-black">
          {state.stars.toFixed(1)} <span className="text-yellow-500">★</span>
        </div>
        <p className="text-muted-foreground text-sm">Star Rating</p>

        <div className="grid grid-cols-2 gap-2 text-sm">
          <StatCell label="Correct" value={state.correct} />
          <StatCell label="Avg Reaction" value={`${Math.round(state.avgReactionMs)}ms`} />
        </div>

        <div className="flex gap-2 pt-2">
          <Button className="flex-1" onClick={onSaveScore} disabled={state.correct === 0}>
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
