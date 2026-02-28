import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { LeaderboardTable } from '@/components/leaderboard/LeaderboardTable'
import { Button } from '@/components/ui/button'
import type { LeaderboardRow } from '@/types/game'

export const revalidate = 60

export default async function LeaderboardPage() {
  const supabase = await createClient()

  const [blitzResult, expertResult, zenResult] = await Promise.all([
    supabase
      .from('scores')
      .select('id, blitz_score, peak_combo, perfect_run, correct_answers, accuracy, created_at, profiles(username)')
      .eq('mode', 'blitz')
      .not('blitz_score', 'is', null)
      .order('blitz_score', { ascending: false })
      .limit(10),
    supabase
      .from('scores')
      .select('id, expert_stars, avg_reaction_ms, correct_answers, accuracy, created_at, profiles(username)')
      .eq('mode', 'expert')
      .not('expert_stars', 'is', null)
      .order('expert_stars', { ascending: false })
      .limit(10),
    supabase
      .from('scores')
      .select('id, zen_time_ms, zen_total_presses, correct_answers, accuracy, created_at, profiles(username)')
      .eq('mode', 'zen')
      .not('zen_time_ms', 'is', null)
      .order('zen_time_ms', { ascending: true })
      .order('zen_total_presses', { ascending: true })
      .limit(10),
  ])

  function flattenProfile(row: Record<string, unknown>): LeaderboardRow {
    const profiles = row.profiles as { username: string | null } | null
    return {
      ...(row as Omit<LeaderboardRow, 'username'>),
      username: profiles?.username ?? null,
    }
  }

  const blitzRows: LeaderboardRow[] = (blitzResult.data ?? []).map(flattenProfile)
  const expertRows: LeaderboardRow[] = (expertResult.data ?? []).map(flattenProfile)
  const zenRows: LeaderboardRow[] = (zenResult.data ?? []).map(flattenProfile)

  return (
    <main className="flex min-h-screen flex-col items-center py-12 px-4 gap-8">
      <div className="text-center">
        <h1 className="text-4xl font-black">Leaderboard</h1>
        <p className="text-muted-foreground mt-1">Top 10 per mode</p>
      </div>

      <LeaderboardTable blitzRows={blitzRows} expertRows={expertRows} zenRows={zenRows} />

      <Link href="/">
        <Button variant="ghost">← Back to Home</Button>
      </Link>
    </main>
  )
}
