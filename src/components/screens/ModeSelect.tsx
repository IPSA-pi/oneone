'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'

const modes = [
  {
    slug: 'blitz',
    title: 'Blitz',
    description: '10 seconds. Match bits as fast as you can. Combos multiply your score.',
    accent: 'border-orange-500',
    badge: '⚡',
  },
  {
    slug: 'zen',
    title: 'Zen',
    description: 'Reach 50% accuracy to win. Fastest time with fewest presses takes the top spot.',
    accent: 'border-green-500',
    badge: '☯',
  },
  {
    slug: 'expert',
    title: 'Expert',
    description: 'One wrong answer and it\'s over. Stars rate your reaction speed.',
    accent: 'border-red-500',
    badge: '💀',
  },
]

export function ModeSelect() {
  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        supabase.auth.signInAnonymously()
      }
    })
  }, [])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 gap-8">
      <div className="text-center">
        <h1 className="text-6xl font-black tracking-tight">Binary</h1>
        <p className="text-muted-foreground mt-2">Press the matching bit. As fast as you can.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl">
        {modes.map(mode => (
          <Link key={mode.slug} href={`/play/${mode.slug}`} className="block">
            <Card className={`h-full border-2 ${mode.accent} hover:scale-[1.02] transition-transform cursor-pointer`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span>{mode.badge}</span>
                  {mode.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{mode.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <Link href="/leaderboard">
        <Button variant="outline">View Leaderboard</Button>
      </Link>
    </main>
  )
}
