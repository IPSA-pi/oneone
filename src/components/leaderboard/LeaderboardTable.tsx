'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import type { LeaderboardRow } from '@/types/game'

interface LeaderboardTableProps {
  blitzRows: LeaderboardRow[]
  expertRows: LeaderboardRow[]
}

type Tab = 'blitz' | 'expert'

export function LeaderboardTable({ blitzRows, expertRows }: LeaderboardTableProps) {
  const [tab, setTab] = useState<Tab>('blitz')
  const rows = tab === 'blitz' ? blitzRows : expertRows

  return (
    <div className="w-full max-w-lg space-y-4">
      {/* Tabs */}
      <div className="flex gap-2">
        {(['blitz', 'expert'] as Tab[]).map(t => (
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
                {tab === 'blitz' ? (
                  <>
                    <th className="text-right px-4 py-2 font-medium text-muted-foreground">Score</th>
                    <th className="text-right px-4 py-2 font-medium text-muted-foreground">Combo</th>
                  </>
                ) : (
                  <>
                    <th className="text-right px-4 py-2 font-medium text-muted-foreground">Stars</th>
                    <th className="text-right px-4 py-2 font-medium text-muted-foreground">Avg ms</th>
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
                  {tab === 'blitz' ? (
                    <>
                      <td className="px-4 py-3 text-right font-bold">{row.blitz_score ?? '—'}</td>
                      <td className="px-4 py-3 text-right">×{row.peak_combo ?? 0}</td>
                    </>
                  ) : (
                    <>
                      <td className="px-4 py-3 text-right font-bold">
                        {row.expert_stars != null ? row.expert_stars.toFixed(1) + ' ★' : '—'}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {row.avg_reaction_ms != null ? Math.round(row.avg_reaction_ms) + 'ms' : '—'}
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
