'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { accuracy } from '@/lib/score'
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
  const lastTickRef = useRef<number>(0)

  function start() {
    lastTickRef.current = Date.now()
    feedbackTimeout.current = null
    setState({ ...initialState, phase: 'playing', currentNumber: randomBinary() })
  }

  function pause() {
    setState(s => s.phase === 'playing' ? { ...s, phase: 'paused' } : s)
  }

  function resume() {
    lastTickRef.current = Date.now()
    setState(s => s.phase === 'paused' ? { ...s, phase: 'playing' } : s)
  }

  function finish() {
    if (feedbackTimeout.current) clearTimeout(feedbackTimeout.current)
    feedbackTimeout.current = null
    if (timerInterval.current) clearInterval(timerInterval.current)
    setState(s => ({ ...s, phase: 'finished' }))
  }

  function reset() {
    if (feedbackTimeout.current) clearTimeout(feedbackTimeout.current)
    feedbackTimeout.current = null
    if (timerInterval.current) clearInterval(timerInterval.current)
    setState(initialState)
  }

  // Elapsed timer — only ticks while playing
  useEffect(() => {
    if (state.phase === 'playing') {
      lastTickRef.current = Date.now()
      timerInterval.current = setInterval(() => {
        const now = Date.now()
        const delta = now - lastTickRef.current
        lastTickRef.current = now
        setState(s => ({ ...s, elapsedMs: s.elapsedMs + delta }))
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

    setState(s => {
      if (s.phase !== 'playing') return s
      if (s.displayState !== 'active') return s

      const isCorrect = value === s.currentNumber
      const newCorrect = isCorrect ? s.correct + 1 : s.correct
      const newWrong = isCorrect ? s.wrong : s.wrong + 1
      const newStreak = isCorrect ? s.currentStreak + 1 : 0
      const displayState: DisplayState = isCorrect ? 'correct' : 'wrong'

      return {
        ...s,
        correct: newCorrect,
        wrong: newWrong,
        currentStreak: newStreak,
        bestStreak: Math.max(s.bestStreak, newStreak),
        accuracy: accuracy(newCorrect, newWrong),
        displayState,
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

  return { state, start, pause, resume, finish, reset, press }
}
