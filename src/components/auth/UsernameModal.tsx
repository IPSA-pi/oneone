'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'
import type { ScorePayload } from '@/types/game'

const schema = z.object({
  username: z
    .string()
    .min(3, 'At least 3 characters')
    .max(20, 'At most 20 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'Only letters, numbers, and underscores'),
})

type FormValues = z.infer<typeof schema>

interface UsernameModalProps {
  scorePayload: ScorePayload
  onClose: () => void
  onSaved: () => void
}

export function UsernameModal({ scorePayload, onClose, onSaved }: UsernameModalProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  async function onSubmit({ username }: FormValues) {
    setLoading(true)
    setError(null)

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      // Try anonymous sign-in if no session
      const { error: signInErr } = await supabase.auth.signInAnonymously()
      if (signInErr) {
        setError('Could not authenticate. Please try again.')
        setLoading(false)
        return
      }
    }

    // Check if user is still anonymous
    const { data: profile } = await supabase
      .from('profiles')
      .select('is_anonymous')
      .eq('id', user?.id ?? (await supabase.auth.getUser()).data.user!.id)
      .single()

    if (profile?.is_anonymous) {
      // Claim username
      const { error: updateErr } = await supabase
        .from('profiles')
        .update({ username, is_anonymous: false })
        .eq('id', user?.id ?? (await supabase.auth.getUser()).data.user!.id)

      if (updateErr) {
        setError(updateErr.message.includes('unique') ? 'Username taken.' : updateErr.message)
        setLoading(false)
        return
      }
    }

    // Save score via API route
    const res = await fetch('/api/scores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(scorePayload),
    })

    if (!res.ok) {
      const body = await res.json().catch(() => ({}))
      setError(body.error ?? 'Failed to save score.')
      setLoading(false)
      return
    }

    onSaved()
  }

  async function saveWithoutUsername() {
    setLoading(true)
    setError(null)

    const res = await fetch('/api/scores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(scorePayload),
    })

    if (!res.ok) {
      const body = await res.json().catch(() => ({}))
      setError(body.error ?? 'Failed to save score.')
      setLoading(false)
      return
    }

    onSaved()
  }

  return (
    <Dialog open onOpenChange={open => !open && onClose()}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Claim your username</DialogTitle>
          <DialogDescription>
            Pick a name so your score appears on the leaderboard.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <input
              {...register('username')}
              placeholder="e.g. binary_wizard"
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              autoFocus
            />
            {errors.username && (
              <p className="text-destructive text-xs mt-1">{errors.username.message}</p>
            )}
          </div>

          {error && <p className="text-destructive text-sm">{error}</p>}

          <div className="flex gap-2">
            <Button type="submit" className="flex-1" disabled={loading}>
              {loading ? 'Saving…' : 'Save & Submit'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={saveWithoutUsername}
              disabled={loading}
            >
              Skip
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
