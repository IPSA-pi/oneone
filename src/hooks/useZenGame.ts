'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { Binary, ZenState, DisplayState } from '@/types/game'

const FEEDBACK_MS = 300

function randomBinary(): Binary {
  return Math.random() < 0.5 ? 0 : 1
}

const initialState: ZenState = {
  phase: 'idle',
  correct: 0,
  wrong: 0,
  currentStreak: 0,
  bestStreak: 0,
  elapsedMs: 0,
  accuracy: 0,
  currentNumber: randomBinary(),
  displayState: 'active',
}

export function useZenGame() {
  const [state, setState] = useState<ZenState>(initialState)
  const feedbackTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const timerInterval = useRef<ReturnType<typeof setInterval> | null>(null)
  const startTimeRef = useRef<number>(0)

  function start() {
    startTimeRef.current = Date.now()
    feedbackTimeout.current = null
    setState({ ...initialState, phase: 'playing', currentNumber: randomBinary() })
  }

  function reset() {
    if (feedbackTimeout.current) clearTimeout(feedbackTimeout.current)
    feedbackTimeout.current = null
    if (timerInterval.current) clearInterval(timerInterval.current)
    setState(initialState)
  }

  // Elapsed timer — stops when won
  useEffect(() => {
    if (state.phase === 'playing') {
      timerInterval.current = setInterval(() => {
        setState(s => {
          if (s.phase !== 'playing') return s
          return { ...s, elapsedMs: Date.now() - startTimeRef.current }
        })
      }, 100)
    } else {
      if (timerInterval.current) clearInterval(timerInterval.current)
    }

    return () => {
      if (timerInterval.current) clearInterval(timerInterval.current)
    }
  }, [state.phase])

  const press = useCallback((value: 0 | 1) => {
    // Synchronous guard: block presses during the feedback window.
    if (feedbackTimeout.current !== null) return

    // Capture elapsed time now for an accurate win timestamp.
    const elapsedAtPress = Date.now() - startTimeRef.current

    setState(s => {
      if (s.phase !== 'playing') return s
      if (s.displayState !== 'active') return s

      const isCorrect = value === s.currentNumber
      const newCorrect = isCorrect ? s.correct + 1 : s.correct
      const newWrong = isCorrect ? s.wrong : s.wrong + 1
      const newStreak = isCorrect ? s.currentStreak + 1 : 0
      const displayState: DisplayState = isCorrect ? 'correct' : 'wrong'

      // Win: accuracy >= 50% after at least 50 total strokes
      const totalStrokes = newCorrect + newWrong
      const hasWon = totalStrokes >= 50 && newCorrect >= newWrong

      return {
        ...s,
        correct: newCorrect,
        wrong: newWrong,
        currentStreak: newStreak,
        bestStreak: Math.max(s.bestStreak, newStreak),
        accuracy: (newCorrect / (newCorrect + newWrong)) * 100,
        displayState,
        phase: hasWon ? 'won' : 'playing',
        // Snapshot exact elapsed time at win moment
        elapsedMs: hasWon ? elapsedAtPress : s.elapsedMs,
      }
    })

    feedbackTimeout.current = setTimeout(() => {
      feedbackTimeout.current = null
      setState(s => {
        if (s.phase !== 'playing') return s
        return { ...s, displayState: 'active', currentNumber: randomBinary() }
      })
    }, FEEDBACK_MS)
  }, [])

  return { state, start, reset, press }
}
