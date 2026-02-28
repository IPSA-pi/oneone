'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import type { LeaderboardRow } from '@/types/game'

interface LeaderboardTableProps {
  blitzRows: LeaderboardRow[]
  expertRows: LeaderboardRow[]
  zenRows: LeaderboardRow[]
}

type Tab = 'blitz' | 'expert' | 'zen'

function formatWinTime(ms: number): string {
  if (ms < 60000) return (ms / 1000).toFixed(2) + 's'
  const m = Math.floor(ms / 60000)
  const s = ((ms % 60000) / 1000).toFixed(1)
  return `${m}m ${s}s`
}

export function LeaderboardTable({ blitzRows, expertRows, zenRows }: LeaderboardTableProps) {
  const [tab, setTab] = useState<Tab>('blitz')

  const rows = tab === 'blitz' ? blitzRows : tab === 'expert' ? expertRows : zenRows

  return (
    <div className="w-full max-w-lg space-y-4">
      {/* Tabs */}
      <div className="flex gap-2">
        {(['blitz', 'zen', 'expert'] as Tab[]).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 rounded-lg py-2 text-sm font-semibold capitalize transition-colors ${
              tab === t
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-xl border overflow-hidden">
        {rows.length === 0 ? (
          <p className="text-center text-muted-foreground py-8 text-sm">No scores yet.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left px-4 py-2 font-medium text-muted-foreground">#</th>
                <th className="text-left px-4 py-2 font-medium text-muted-foreground">Player</th>
                {tab === 'blitz' && (
                  <>
                    <th className="text-right px-4 py-2 font-medium text-muted-foreground">Score</th>
                    <th className="text-right px-4 py-2 font-medium text-muted-foreground">Combo</th>
                  </>
                )}
                {tab === 'expert' && (
                  <>
                    <th className="text-right px-4 py-2 font-medium text-muted-foreground">Stars</th>
                    <th className="text-right px-4 py-2 font-medium text-muted-foreground">Avg ms</th>
                  </>
                )}
                {tab === 'zen' && (
                  <>
                    <th className="text-right px-4 py-2 font-medium text-muted-foreground">Time</th>
                    <th className="text-right px-4 py-2 font-medium text-muted-foreground">Presses</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.id} className="border-t">
                  <td className="px-4 py-3 text-muted-foreground">{i + 1}</td>
                  <td className="px-4 py-3 font-medium">
                    {row.username ?? <span className="text-muted-foreground italic">Guest</span>}
                    {tab === 'blitz' && row.perfect_run && (
                      <Badge className="ml-2 text-xs bg-yellow-500 text-yellow-950">Perfect</Badge>
                    )}
                  </td>
                  {tab === 'blitz' && (
                    <>
                      <td className="px-4 py-3 text-right font-bold">{row.blitz_score ?? '—'}</td>
                      <td className="px-4 py-3 text-right">×{row.peak_combo ?? 0}</td>
                    </>
                  )}
                  {tab === 'expert' && (
                    <>
                      <td className="px-4 py-3 text-right font-bold">
                        {row.expert_stars != null ? row.expert_stars.toFixed(1) + ' ★' : '—'}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {row.avg_reaction_ms != null ? Math.round(row.avg_reaction_ms) + 'ms' : '—'}
                      </td>
                    </>
                  )}
                  {tab === 'zen' && (
                    <>
                      <td className="px-4 py-3 text-right font-bold">
                        {row.zen_time_ms != null ? formatWinTime(row.zen_time_ms) : '—'}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {row.zen_total_presses ?? '—'}
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
