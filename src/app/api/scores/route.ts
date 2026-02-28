import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import type { ScorePayload } from '@/types/game'

export async function POST(request: NextRequest) {
  const supabase = await createClient()

  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  }

  const payload: ScorePayload = await request.json()

  if (!['blitz', 'expert'].includes(payload.mode)) {
    return NextResponse.json({ error: 'Invalid mode' }, { status: 400 })
  }

  const { error } = await supabase.from('scores').insert({
    user_id: user.id,
    mode: payload.mode,
    correct_answers: payload.correct_answers,
    accuracy: payload.accuracy,
    blitz_score: payload.blitz_score ?? null,
    peak_combo: payload.peak_combo ?? null,
    perfect_run: payload.perfect_run ?? null,
    expert_stars: payload.expert_stars ?? null,
    avg_reaction_ms: payload.avg_reaction_ms ?? null,
  })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
