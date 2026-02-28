'use client'

import { Badge } from '@/components/ui/badge'

interface StatsBarProps {
  items: { label: string; value: string | number }[]
}

export function StatsBar({ items }: StatsBarProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {items.map(({ label, value }) => (
        <Badge key={label} variant="secondary" className="text-sm px-3 py-1">
          <span className="text-muted-foreground mr-1">{label}</span>
          <span className="font-bold">{value}</span>
        </Badge>
      ))}
    </div>
  )
}
