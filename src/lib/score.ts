/**
 * Blitz multiplier: floor(streak / 5) + 1, capped at 4
 */
export function blitzMultiplier(streak: number): number {
  return Math.min(4, Math.floor(streak / 5) + 1)
}

/**
 * Final Blitz score: sum of per-answer multipliers × 1.5 if perfect run
 */
export function finalBlitzScore(score: number, wrong: number): number {
  return wrong === 0 ? Math.round(score * 1.5) : score
}

/**
 * Expert star rating: min(10, correct × (150 / avgReactionMs))
 * Measured reaction times include the 300 ms feedback window, so realistic
 * "instant" presses yield ~300–350 ms avg. Calibration:
 *   10 correct @ 300 ms avg → 5.0 ★
 *   20 correct @ 300 ms avg → 10.0 ★  (fast, sustained)
 *   20 correct @ 400 ms avg → 7.5 ★
 *   30 correct @ 400 ms avg → 10.0 ★  (capped)
 */
export function expertStars(correct: number, avgReactionMs: number): number {
  if (correct === 0 || avgReactionMs === 0) return 0
  return Math.min(10, correct * (150 / avgReactionMs))
}

/**
 * Accuracy: correct / (correct + wrong) × 100
 */
export function accuracy(correct: number, wrong: number): number {
  const total = correct + wrong
  if (total === 0) return 0
  return (correct / total) * 100
}
