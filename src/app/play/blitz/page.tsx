'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { BinaryDisplay } from '@/components/game/BinaryDisplay'
import { GameButtons } from '@/components/game/GameButtons'
import { StatsBar } from '@/components/game/StatsBar'
import { BlitzEndScreen } from '@/components/screens/BlitzEndScreen'
import { UsernameModal } from '@/components/auth/UsernameModal'
import { useBlitzGame } from '@/hooks/useBlitzGame'
import { blitzMultiplier } from '@/lib/score'

export default function BlitzPage() {
  const { state, finalScore, startCountdown, press, reset } = useBlitzGame()
  const [showModal, setShowModal] = useState(false)

  function handleSaveScore() {
    setShowModal(true)
  }

  function handlePlayAgain() {
    reset()
  }

  if (state.phase === 'finished') {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-4 gap-6">
        <BlitzEndScreen
          state={state}
          finalScore={finalScore}
          onSaveScore={handleSaveScore}
          onPlayAgain={handlePlayAgain}
        />
        {showModal && (
          <UsernameModal
            scorePayload={{
              mode: 'blitz',
              correct_answers: state.correct,
              accuracy: state.correct + state.wrong > 0
                ? (state.correct / (state.correct + state.wrong)) * 100
                : 0,
              blitz_score: finalScore,
              peak_combo: state.peakCombo,
              perfect_run: state.perfectRun,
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
          <h1 className="text-4xl font-black">Blitz</h1>
          <p className="text-muted-foreground">10 seconds. Press the matching key as fast as you can.</p>
          <p className="text-muted-foreground text-sm">Combos multiply your score. No mistakes = ×1.5 bonus.</p>
        </div>
        <Button size="lg" className="text-xl px-10 py-6" onClick={startCountdown}>
          Start
        </Button>
        <Link href="/">
          <Button variant="ghost">← Back</Button>
        </Link>
      </main>
    )
  }

  if (state.phase === 'countdown') {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-4 gap-8">
        <div className="text-8xl font-black animate-ping">GO</div>
      </main>
    )
  }

  // Playing
  const multiplier = blitzMultiplier(state.currentStreak)

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 gap-8">
      <StatsBar items={[
        { label: 'Time', value: state.timeLeft.toFixed(1) + 's' },
        { label: 'Score', value: state.score },
        { label: 'Combo', value: `×${multiplier}` },
        { label: 'Streak', value: state.currentStreak },
      ]} />

      <BinaryDisplay value={state.currentNumber} displayState={state.displayState} />

      <GameButtons onPress={press} />

      <StatsBar items={[
        { label: '✓', value: state.correct },
        { label: '✗', value: state.wrong },
      ]} />
    </main>
  )
}
