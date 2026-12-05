'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

/** "Saturday, December 19, 2026" from "2026-12-19". */
export function formatLongDate(value: string) {
  const [y, m, d] = value.split('-').map(Number)
  if (!y || !m || !d) return value
  return new Date(y, m - 1, d).toLocaleDateString('en-CA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
}

interface DatePickerProps {
  /** Selected day as YYYY-MM-DD, or an empty string. */
  value: string
  onChange: (value: string) => void
}

/** A full-width month calendar in the site's own style. Past days cannot be chosen. */
export function DatePicker({ value, onChange }: DatePickerProps) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const selected = value ? new Date(`${value}T00:00:00`) : null
  const [view, setView] = useState(() => {
    const base = selected ?? today
    return new Date(base.getFullYear(), base.getMonth(), 1)
  })

  const year = view.getFullYear()
  const month = view.getMonth()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const leading = new Date(year, month, 1).getDay()
  const atStart = year === today.getFullYear() && month === today.getMonth()
  const move = (months: number) => setView(new Date(year, month + months, 1))
  const cells: (Date | null)[] = [
    ...Array<null>(leading).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1)),
  ]

  const arrow = 'flex h-11 w-11 items-center justify-center border border-ink/15 text-ink/70 transition-colors duration-300 hover:border-ink hover:text-ink disabled:pointer-events-none disabled:opacity-25'

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="font-display text-3xl font-light" aria-live="polite">
          {view.toLocaleDateString('en-CA', { month: 'long' })} <span className="text-ink/40">{year}</span>
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => move(-1)} disabled={atStart} aria-label="Previous month" className={arrow}>
            ←
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next month" className={arrow}>
            →
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-7 border-b border-ink/15 pb-3">
        {WEEKDAYS.map((d) => (
          <span key={d} className="eyebrow text-center text-ink/40">
            {d}
          </span>
        ))}
      </div>

      <div className="mt-2 grid grid-cols-7 gap-1" role="grid" aria-label="Choose a date">
        {cells.map((day, i) => {
          if (!day) return <span key={`blank-${i}`} />
          const past = day < today
          const isSelected = selected !== null && iso(day) === iso(selected)
          const isToday = iso(day) === iso(today)
          return (
            <button
              key={iso(day)}
              type="button"
              disabled={past}
              aria-pressed={isSelected}
              aria-label={day.toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
              onClick={() => onChange(isSelected ? '' : iso(day))}
              className={cn(
                'relative flex aspect-square items-center justify-center font-display text-xl font-light transition-colors duration-200 sm:aspect-[4/3] sm:text-2xl',
                past && 'pointer-events-none text-ink/20',
                !past && !isSelected && 'hover:bg-ink/[0.06]',
                isSelected && 'bg-ink text-paper'
              )}
            >
              {day.getDate()}
              {isToday && !isSelected && <span className="absolute bottom-1.5 h-1 w-1 rounded-full bg-accent sm:bottom-2.5" />}
            </button>
          )
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-5">
        <p className="font-display text-xl font-light text-ink/70" aria-live="polite">
          {value ? formatLongDate(value) : 'No date chosen yet'}
        </p>
        <div className="flex gap-6">
          {[6, 12].map((months) => (
            <button
              key={months}
              type="button"
              onClick={() => setView(new Date(today.getFullYear(), today.getMonth() + months, 1))}
              className="eyebrow text-ink/50 transition-colors hover:text-ink"
            >
              {months === 6 ? 'In 6 months' : 'Next year'}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
