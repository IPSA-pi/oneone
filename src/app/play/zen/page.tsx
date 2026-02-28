'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { BinaryDisplay } from '@/components/game/BinaryDisplay'
import { GameButtons } from '@/components/game/GameButtons'
import { StatsBar } from '@/components/game/StatsBar'
import { ZenWinScreen } from '@/components/screens/ZenSummaryScreen'
import { UsernameModal } from '@/components/auth/UsernameModal'
import { useZenGame } from '@/hooks/useZenGame'

function formatElapsed(ms: number): string {
  if (ms < 60000) return (ms / 1000).toFixed(1) + 's'
  const m = Math.floor(ms / 60000)
  const s = ((ms % 60000) / 1000).toFixed(0)
  return `${m}m ${s}s`
}

export default function ZenPage() {
  const { state, start, reset, press } = useZenGame()
  const [showModal, setShowModal] = useState(false)

  if (state.phase === 'won') {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-4 gap-6">
        <ZenWinScreen
          state={state}
          onSaveScore={() => setShowModal(true)}
          onPlayAgain={reset}
        />
        {showModal && (
          <UsernameModal
            scorePayload={{
              mode: 'zen',
              correct_answers: state.correct,
              accuracy: state.accuracy,
              zen_time_ms: state.elapsedMs,
              zen_total_presses: state.correct + state.wrong,
            }}
            onClose={() => setShowModal(false)}
            onSaved={() => { setShowModal(false); reset() }}
          />
        )}
      </main>
    )
  }

  if (state.phase === 'idle') {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-4 gap-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-black">Zen</h1>
          <p className="text-muted-foreground">Reach 50% accuracy after 50 strokes to win.</p>
          <p className="text-muted-foreground text-sm">
            Top score goes to the fastest run with the fewest button presses.
          </p>
        </div>
        <Button size="lg" className="text-xl px-10 py-6" onClick={start}>
          Start
        </Button>
        <Link href="/">
          <Button variant="ghost">← Back</Button>
        </Link>
      </main>
    )
  }

  // Playing — show progress toward the win condition.
  const totalStrokes = state.correct + state.wrong
  const needValue = totalStrokes < 50
    ? `${50 - totalStrokes} strokes`
    : `${state.wrong - state.correct} more ✓`

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 gap-8">
      <StatsBar items={[
        { label: 'Time', value: formatElapsed(state.elapsedMs) },
        { label: 'Accuracy', value: `${state.accuracy.toFixed(1)}%` },
        { label: 'Need', value: needValue },
      ]} />

      <BinaryDisplay value={state.currentNumber} displayState={state.displayState} />

      <GameButtons onPress={press} />

      <StatsBar items={[
        { label: '✓', value: state.correct },
        { label: '✗', value: state.wrong },
        { label: 'Streak', value: state.currentStreak },
      ]} />
    </main>
  )
}
