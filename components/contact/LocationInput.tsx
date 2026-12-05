'use client'

import { forwardRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface LocationInputProps {
  id: string
  value: string
  onChange: (value: string) => void
  /** Places offered as suggestions. Anything else can still be typed. */
  suggestions: string[]
  placeholder?: string
  className?: string
}

/** A text field that suggests known places as you type. */
export const LocationInput = forwardRef<HTMLInputElement, LocationInputProps>(function LocationInput(
  { id, value, onChange, suggestions, placeholder, className },
  ref
) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)

  const query = value.trim().toLowerCase()
  const matches = query
    ? [
        ...suggestions.filter((s) => s.toLowerCase().startsWith(query)),
        ...suggestions.filter((s) => !s.toLowerCase().startsWith(query) && s.toLowerCase().includes(query)),
      ]
        .filter((s) => s.toLowerCase() !== query)
        .slice(0, 6)
    : []
  const showing = open && matches.length > 0

  const choose = (place: string) => {
    onChange(place)
    setOpen(false)
    setActive(-1)
  }

  return (
    <div className="relative">
      <input
        id={id}
        ref={ref}
        type="text"
        role="combobox"
        aria-expanded={showing}
        aria-controls={`${id}-list`}
        aria-autocomplete="list"
        autoComplete="off"
        value={value}
        placeholder={placeholder}
        className={className}
        onChange={(e) => {
          onChange(e.target.value)
          setOpen(true)
          setActive(-1)
        }}
        onFocus={() => setOpen(true)}
        // Delay so a click on a suggestion registers before the list closes.
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => {
          if (!showing) return
          if (e.key === 'ArrowDown') {
            e.preventDefault()
            setActive((i) => (i + 1) % matches.length)
          } else if (e.key === 'ArrowUp') {
            e.preventDefault()
            setActive((i) => (i <= 0 ? matches.length - 1 : i - 1))
          } else if (e.key === 'Enter' && active >= 0) {
            // Take the highlighted suggestion instead of moving to the next question.
            e.preventDefault()
            choose(matches[active])
          } else if (e.key === 'Escape') {
            setOpen(false)
          }
        }}
      />
      {showing && (
        <ul id={`${id}-list`} role="listbox" className="absolute inset-x-0 top-full z-20 border border-t-0 border-ink/15 bg-paper shadow-[0_18px_40px_-20px_rgba(0,0,0,0.25)]">
          {matches.map((place, i) => (
            <li key={place} role="option" aria-selected={i === active}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(place)}
                onMouseEnter={() => setActive(i)}
                className={cn(
                  'flex w-full items-baseline justify-between px-4 py-3 text-left font-display text-xl font-light transition-colors',
                  i === active ? 'bg-ink text-paper' : 'text-ink'
                )}
              >
                {place}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
})
