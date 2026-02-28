'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { BinaryDisplay } from '@/components/game/BinaryDisplay'
import { GameButtons } from '@/components/game/GameButtons'
import { StatsBar } from '@/components/game/StatsBar'
import { ZenSummaryScreen } from '@/components/screens/ZenSummaryScreen'
import { useZenGame } from '@/hooks/useZenGame'

function formatElapsed(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000)
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return m > 0 ? `${m}m ${s}s` : `${s}s`
}

export default function ZenPage() {
  const { state, start, pause, resume, finish, reset, press } = useZenGame()

  if (state.phase === 'finished') {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-4">
        <ZenSummaryScreen state={state} onPlayAgain={reset} />
      </main>
    )
  }

  if (state.phase === 'idle') {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-4 gap-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-black">Zen</h1>
          <p className="text-muted-foreground">No timer. No pressure. Play until you're done.</p>
          <p className="text-muted-foreground text-sm">No score saved — just pure practice.</p>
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

  const isPaused = state.phase === 'paused'

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 gap-8">
      <StatsBar items={[
        { label: 'Time', value: formatElapsed(state.elapsedMs) },
        { label: 'Streak', value: state.currentStreak },
        { label: 'Best', value: state.bestStreak },
        { label: 'Accuracy', value: `${state.accuracy.toFixed(1)}%` },
      ]} />

      {isPaused ? (
        <div className="text-4xl font-black text-muted-foreground">Paused</div>
      ) : (
        <BinaryDisplay value={state.currentNumber} displayState={state.displayState} />
      )}

      <GameButtons onPress={press} disabled={isPaused} />

      <StatsBar items={[
        { label: '✓', value: state.correct },
        { label: '✗', value: state.wrong },
      ]} />

      <div className="flex gap-3">
        {isPaused ? (
          <Button variant="outline" onClick={resume}>Resume</Button>
        ) : (
          <Button variant="outline" onClick={pause}>Pause</Button>
        )}
        <Button variant="destructive" onClick={finish}>Done</Button>
      </div>
    </main>
  )
}
