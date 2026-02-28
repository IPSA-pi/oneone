'use client'

import { useCallback, useRef, useState } from 'react'
import { expertStars } from '@/lib/score'
import type { Binary, ExpertState, DisplayState } from '@/types/game'

const FEEDBACK_MS = 300

function randomBinary(): Binary {
  return Math.random() < 0.5 ? 0 : 1
}

const initialState: ExpertState = {
  phase: 'idle',
  correct: 0,
  reactionTimes: [],
  avgReactionMs: 0,
  stars: 0,
  currentNumber: randomBinary(),
  displayState: 'active',
}

export function useExpertGame() {
  const [state, setState] = useState<ExpertState>(initialState)
  const feedbackTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const lastPressTime = useRef<number>(0)

  function start() {
    lastPressTime.current = Date.now()
    feedbackTimeout.current = null
    setState({ ...initialState, phase: 'playing', currentNumber: randomBinary() })
  }

  function reset() {
    if (feedbackTimeout.current) clearTimeout(feedbackTimeout.current)
    feedbackTimeout.current = null
    setState(initialState)
  }

  const press = useCallback((value: 0 | 1) => {
    // Synchronous guard: block presses during the 300ms feedback window.
    if (feedbackTimeout.current !== null) return

    // Capture reaction time outside the setState updater to avoid StrictMode
    // double-invocation corrupting lastPressTime.
    const now = Date.now()
    const reactionMs = now - lastPressTime.current
    lastPressTime.current = now

    setState(s => {
      if (s.phase !== 'playing') return s
      if (s.displayState !== 'active') return s

      const isCorrect = value === s.currentNumber

      if (!isCorrect) {
        return { ...s, displayState: 'wrong', phase: 'dead' }
      }

      const newReactions = [...s.reactionTimes, reactionMs]
      const newCorrect = s.correct + 1
      const avg = newReactions.reduce((a, b) => a + b, 0) / newReactions.length

      return {
        ...s,
        correct: newCorrect,
        reactionTimes: newReactions,
        avgReactionMs: avg,
        stars: expertStars(newCorrect, avg),
        displayState: 'correct',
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

  return { state, start, reset, press }
}
