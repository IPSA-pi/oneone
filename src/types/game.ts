export type Binary = 0 | 1

export type DisplayState = 'active' | 'correct' | 'wrong'

// Blitz
export type BlitzPhase = 'idle' | 'countdown' | 'playing' | 'finished'

export interface BlitzState {
  phase: BlitzPhase
  timeLeft: number
  correct: number
  wrong: number
  currentStreak: number
  peakCombo: number
  score: number
  currentMultiplier: number
  currentNumber: Binary
  displayState: DisplayState
  perfectRun: boolean
}

// Zen
export type ZenPhase = 'idle' | 'playing' | 'paused' | 'finished'

export interface ZenState {
  phase: ZenPhase
  correct: number
  wrong: number
  currentStreak: number
  bestStreak: number
  elapsedMs: number
  accuracy: number
  currentNumber: Binary
  displayState: DisplayState
}

// Expert
export type ExpertPhase = 'idle' | 'playing' | 'dead'

export interface ExpertState {
  phase: ExpertPhase
  correct: number
  reactionTimes: number[]
  avgReactionMs: number
  stars: number
  currentNumber: Binary
  displayState: DisplayState
}

// Score submission
export interface ScorePayload {
  mode: 'blitz' | 'expert'
  correct_answers: number
  accuracy: number
  blitz_score?: number
  peak_combo?: number
  perfect_run?: boolean
  expert_stars?: number
  avg_reaction_ms?: number
}

// Profile
export interface Profile {
  id: string
  username: string | null
  is_anonymous: boolean
  created_at: string
}

// Leaderboard row
export interface LeaderboardRow {
  id: string
  username: string | null
  correct_answers: number
  accuracy: number
  blitz_score?: number
  peak_combo?: number
  perfect_run?: boolean
  expert_stars?: number
  avg_reaction_ms?: number
  created_at: string
}
