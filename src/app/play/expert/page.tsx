'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { BinaryDisplay } from '@/components/game/BinaryDisplay'
import { GameButtons } from '@/components/game/GameButtons'
import { StatsBar } from '@/components/game/StatsBar'
import { ExpertDeathScreen } from '@/components/screens/ExpertDeathScreen'
import { UsernameModal } from '@/components/auth/UsernameModal'
import { useExpertGame } from '@/hooks/useExpertGame'

export default function ExpertPage() {
  const { state, start, reset, press } = useExpertGame()
  const [showModal, setShowModal] = useState(false)

  function handleSaveScore() {
    setShowModal(true)
  }

  function handlePlayAgain() {
    reset()
  }

  if (state.phase === 'dead') {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-4 gap-6">
        <ExpertDeathScreen
          state={state}
          onSaveScore={handleSaveScore}
          onPlayAgain={handlePlayAgain}
        />
        {showModal && (
          <UsernameModal
            scorePayload={{
              mode: 'expert',
              correct_answers: state.correct,
              accuracy: 100, // Every answer was correct until death
              expert_stars: state.stars,
              avg_reaction_ms: state.avgReactionMs,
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
          <h1 className="text-4xl font-black">Expert</h1>
          <p className="text-muted-foreground">One wrong answer ends the game.</p>
          <p className="text-muted-foreground text-sm">Stars = correct answers × (300ms / avg reaction). 300ms = perfect.</p>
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

  // Playing
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 gap-8">
      <StatsBar items={[
        { label: 'Correct', value: state.correct },
        { label: 'Avg', value: state.avgReactionMs > 0 ? `${Math.round(state.avgReactionMs)}ms` : '—' },
        { label: 'Stars', value: state.stars > 0 ? state.stars.toFixed(1) + ' ★' : '—' },
      ]} />

      <BinaryDisplay value={state.currentNumber} displayState={state.displayState} />

      <GameButtons onPress={press} />
    </main>
  )
}
