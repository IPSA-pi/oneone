'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { blitzMultiplier, finalBlitzScore } from '@/lib/score'
import type { Binary, BlitzState, DisplayState } from '@/types/game'

const GAME_DURATION = 10 // seconds
const FEEDBACK_MS = 300

function randomBinary(): Binary {
  return Math.random() < 0.5 ? 0 : 1
}

const initialState: BlitzState = {
  phase: 'idle',
  timeLeft: GAME_DURATION,
  correct: 0,
  wrong: 0,
  currentStreak: 0,
  peakCombo: 0,
  score: 0,
  currentMultiplier: 1,
  currentNumber: randomBinary(),
  displayState: 'active',
  perfectRun: true,
}

export function useBlitzGame() {
  const [state, setState] = useState<BlitzState>(initialState)
  const feedbackTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const timerInterval = useRef<ReturnType<typeof setInterval> | null>(null)

  // Start countdown
  function startCountdown() {
    setState({ ...initialState, phase: 'countdown', currentNumber: randomBinary() })
  }

  // Countdown → playing
  useEffect(() => {
    if (state.phase !== 'countdown') return
    const id = setTimeout(() => {
      setState(s => ({ ...s, phase: 'playing' }))
    }, 1000)
    return () => clearTimeout(id)
  }, [state.phase])

  // Game timer
  useEffect(() => {
    if (state.phase !== 'playing') return

    timerInterval.current = setInterval(() => {
      setState(s => {
        const next = s.timeLeft - 0.1
        if (next <= 0) return { ...s, timeLeft: 0, phase: 'finished' }
        return { ...s, timeLeft: next }
      })
    }, 100)

    return () => {
      if (timerInterval.current) clearInterval(timerInterval.current)
    }
  }, [state.phase])

  const press = useCallback((value: 0 | 1) => {
    // Synchronous guard: block presses during the 300ms feedback window.
    // feedbackTimeout.current is null only when no feedback is in progress.
    if (feedbackTimeout.current !== null) return

    setState(s => {
      if (s.phase !== 'playing') return s
      if (s.displayState !== 'active') return s

      const isCorrect = value === s.currentNumber
      const newStreak = isCorrect ? s.currentStreak + 1 : 0
      const newPeak = Math.max(s.peakCombo, newStreak)
      const multiplier = blitzMultiplier(s.currentStreak)
      const newScore = isCorrect ? s.score + multiplier : s.score
      const displayState: DisplayState = isCorrect ? 'correct' : 'wrong'

      return {
        ...s,
        correct: isCorrect ? s.correct + 1 : s.correct,
        wrong: isCorrect ? s.wrong : s.wrong + 1,
        currentStreak: newStreak,
        peakCombo: newPeak,
        score: newScore,
        currentMultiplier: blitzMultiplier(newStreak),
        displayState,
        perfectRun: s.perfectRun && isCorrect,
      }
    })

    feedbackTimeout.current = setTimeout(() => {
      feedbackTimeout.current = null // clear ref before setState
      setState(s => {
        if (s.phase !== 'playing') return s
        return { ...s, displayState: 'active', currentNumber: randomBinary() }
      })
    }, FEEDBACK_MS)
  }, [])

  function reset() {
    if (feedbackTimeout.current) clearTimeout(feedbackTimeout.current)
    feedbackTimeout.current = null
    if (timerInterval.current) clearInterval(timerInterval.current)
    setState(initialState)
  }

  const finalScore = finalBlitzScore(state.score, state.wrong)

  return { state, finalScore, startCountdown, press, reset }
}
