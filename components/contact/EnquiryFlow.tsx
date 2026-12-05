'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { site } from '@/lib/site'
import { EASE_EXPO } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { rememberLead } from '@/lib/track'
import type { Photo as PhotoData } from '@/lib/albums'
import { Photo } from '@/components/shared/Photo'
import { DatePicker, formatLongDate } from './DatePicker'
import { LocationInput } from './LocationInput'

type Answers = Record<string, string>

interface Step {
  id: string
  question: (a: Answers) => string
  hint?: string
  kind: 'choice' | 'multi' | 'text' | 'longtext' | 'date' | 'place' | 'contact'
  /** A short reassurance shown beside the question. Only say things that are true. */
  note: string
  options?: string[]
  placeholder?: string
  optional?: boolean
  /** Only ask when this returns true. */
  when?: (a: Answers) => boolean
}

const TYPES = ['Wedding', 'Engagement or couples', 'Portraits', 'Event', 'Commercial or brand', 'Real estate', 'Something else']
const isWedding = (a: Answers) => a.type === 'Wedding'
const firstName = (a: Answers) => (a.name ? a.name.trim().split(/[\s&,]+/)[0] : '')

// The questions, in order. Edit this list to change the flow.
const STEPS: Step[] = [
  {
    id: 'type',
    note: 'Photographing weddings, couples and families across the Greater Toronto Area since 2016.', kind: 'choice', question: () => 'What are you planning?', options: TYPES },
  {
    id: 'date',
    note: 'I take one wedding per day, so your date is yours alone.',
    kind: 'date',
    question: (a) => (isWedding(a) ? 'When is the wedding?' : 'When is it?'),
    hint: 'An approximate date is fine. Skip this if you have not chosen one.',
    optional: true,
  },
  {
    id: 'location',
    note: 'Based in Toronto and working across the GTA, with travel further on request.',
    kind: 'place',
    question: () => 'Where will it be?',
    hint: 'A venue, a city, or just an idea.',
    placeholder: 'Venue or city',
    optional: true,
  },
  {
    id: 'coverage',
    note: 'Nikkahs, mehndis, walimas and multi-day weddings, photographed as one story.',
    kind: 'multi',
    question: () => 'What would you like covered?',
    hint: 'Choose as many as apply.',
    options: ['The full wedding day', 'More than one day or event', 'A pre-shoot or engagement session', 'A wedding film as well'],
    optional: true,
    when: isWedding,
  },
  {
    id: 'message',
    note: 'Every enquiry is read and answered by me personally.',
    kind: 'longtext',
    question: () => 'Tell me a little about it.',
    hint: 'What matters most to you, and the kind of photographs you love.',
    placeholder: 'Anything you would like me to know',
    optional: true,
  },
  { id: 'name',
    note: 'Your photographs arrive in a private online gallery to keep and share.', kind: 'text', question: () => 'And your name?', placeholder: 'Your name, or both of yours' },
  {
    id: 'contact',
    note: 'No mailing lists. Your details are only used to reply to you.',
    kind: 'contact',
    question: (a) => `Lovely${firstName(a) ? `, ${firstName(a)}` : ''}. Where can I reach you?`,
    hint: 'I reply personally, usually within a day or two.',
  },
]

const SEND_TIMEOUT_MS = 12000

const input =
  'w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 font-display text-2xl font-light text-ink outline-none transition-colors placeholder:text-ink/25 focus:border-ink focus-visible:outline-none md:text-3xl'
const option = 'border px-5 py-4 text-left font-display text-xl font-light transition-colors duration-300'

interface EnquiryFlowProps {
  /** Tall photographs shown beside the questions, one per step. */
  photos: PhotoData[]
  /** Places suggested as the visitor types a location. */
  places: string[]
}

export function EnquiryFlow({ photos, places }: EnquiryFlowProps) {
  const router = useRouter()
  const requested = useSearchParams().get('type') ?? ''
  const preset = requested
    ? TYPES.find((t) => t.toLowerCase().startsWith(requested.toLowerCase().replace(/s$/, '')))
    : undefined
  const [answers, setAnswers] = useState<Answers>(preset ? { type: preset } : {})
  const [index, setIndex] = useState(preset ? 1 : 0)
  const [status, setStatus] = useState<'asking' | 'sending' | 'failed'>('asking')
  const [error, setError] = useState('')
  const field = useRef<HTMLInputElement & HTMLTextAreaElement>(null)

  const steps = useMemo(() => STEPS.filter((s) => !s.when || s.when(answers)), [answers])
  const step = steps[Math.min(index, steps.length - 1)]
  const value = answers[step.id] ?? ''
  const last = index >= steps.length - 1
  const set = (id: string, v: string) => {
    setError('')
    setAnswers((a) => ({ ...a, [id]: v }))
  }

  // Put the cursor in the field on each new question (not on first load, to avoid scrolling the page).
  const moved = useRef(false)
  useEffect(() => {
    if (!moved.current) return
    const id = setTimeout(() => field.current?.focus({ preventScroll: true }), 500)
    return () => clearTimeout(id)
  }, [index])

  function go(to: number) {
    setError('')
    moved.current = true
    setIndex(Math.max(0, Math.min(to, steps.length - 1)))
  }

  function next() {
    if (step.kind === 'contact') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email ?? '')) {
        return setError('Please enter an email address so I can reply.')
      }
      return send()
    }
    if (!step.optional && !value.trim()) return setError('Please answer this one to continue.')
    go(index + 1)
  }

  const summary = () =>
    [
      ['Name', answers.name],
      ['Email', answers.email],
      ['Phone', answers.phone],
      ['Planning', answers.type],
      ['Date', answers.date ? formatLongDate(answers.date) : ''],
      ['Location', answers.location],
      ['Coverage', answers.coverage],
      ['Details', answers.message],
    ].filter(([, v]) => v) as [string, string][]

  const subject = () => `${answers.type ?? 'New'} enquiry — ${answers.name ?? ''}`.trim()

  async function send() {
    setError('')
    // A hidden field real visitors never see; if it is filled in, it is a bot.
    if (answers.website) return router.push('/contact/thank-you')
    setStatus('sending')
    try {
      const body: Record<string, string> = {
        _subject: subject(),
        _template: 'table',
        _captcha: 'false',
        _replyto: answers.email,
      }
      for (const [label, v] of summary()) body[label] = v
      const res = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
        // The mail service can stall; give up after a few seconds and offer the fallback instead.
        signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
      })
      if (!res.ok) throw new Error(String(res.status))
      // A page of its own, so the visit can be counted as a completed enquiry.
      rememberLead({ type: answers.type ?? '', email: answers.email, phone: answers.phone })
      router.push(`/contact/thank-you${firstName(answers) ? `?name=${encodeURIComponent(firstName(answers))}` : ''}`)
    } catch {
      setStatus('failed')
    }
  }

  const mailto = () =>
    `mailto:${site.email}?subject=${encodeURIComponent(subject())}&body=${encodeURIComponent(
      summary()
        .map(([k, v]) => `${k}: ${v}`)
        .join('\n')
    )}`

  if (status === 'failed') {
    return (
      <div className="mx-auto max-w-2xl py-10 text-center" role="status">
        <p className="eyebrow text-accent">One more step</p>
        <h2 className="display mt-6 text-[clamp(2.25rem,5vw,4rem)]">
          That didn&rsquo;t <em>send.</em>
        </h2>
        <p className="prose-body mx-auto mt-6 max-w-sm text-ink/60">
          Something went wrong on the way. Your answers are not lost: send them by email, or call or text me directly.
        </p>
        <div className="mt-8 flex flex-col items-center gap-5">
          <a href={mailto()} className="btn-dark">
            Send by email
          </a>
          <a href={`tel:${site.phoneHref}`} className="text-sm text-ink/60 hover:text-ink">
            {site.phone}
          </a>
        </div>
      </div>
    )
  }

  const chosen = value ? value.split('; ') : []
  const panel = photos.length ? photos[Math.min(index, steps.length - 1) % photos.length] : undefined

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        next()
      }}
      className="flex min-h-[27rem] w-full max-w-2xl flex-col lg:py-6"
    >
      {/* Progress */}
      <div className="flex items-center gap-4">
        <span className="eyebrow tabular-nums text-ink/45">
          {String(index + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
        </span>
        <span className="h-px flex-1 bg-ink/10">
          <span
            className="block h-px bg-ink transition-[width] duration-700 ease-expo"
            style={{ width: `${((index + 1) / steps.length) * 100}%` }}
          />
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step.id}
          className="flex-1 pt-10 md:pt-14"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease: EASE_EXPO }}
        >
          <label htmlFor={`q-${step.id}`} className="display block text-[clamp(2rem,4.6vw,3.5rem)]">
            {step.question(answers)}
          </label>
          {step.hint && <p className="prose-body mt-3 text-ink/55">{step.hint}</p>}
          {/* On phones the photograph is hidden, so the reassurance sits with the question. */}
          <p className="mt-3 border-l border-accent pl-3 text-sm leading-relaxed text-ink/55 lg:hidden">{step.note}</p>

          <div className="mt-8">
            {step.kind === 'choice' && (
              <div className="grid gap-2 sm:grid-cols-2">
                {step.options!.map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => {
                      set(step.id, o)
                      go(index + 1)
                    }}
                    className={cn(option, value === o ? 'border-ink bg-ink text-paper' : 'border-ink/20 hover:border-ink')}
                  >
                    {o}
                  </button>
                ))}
              </div>
            )}

            {step.kind === 'multi' && (
              <div className="grid gap-2">
                {step.options!.map((o) => {
                  const on = chosen.includes(o)
                  return (
                    <button
                      key={o}
                      type="button"
                      aria-pressed={on}
                      onClick={() => set(step.id, (on ? chosen.filter((c) => c !== o) : [...chosen, o]).join('; '))}
                      className={cn(
                        option,
                        'flex items-center justify-between',
                        on ? 'border-ink bg-ink text-paper' : 'border-ink/20 hover:border-ink'
                      )}
                    >
                      {o}
                      <span aria-hidden className="text-sm">
                        {on ? '✓' : ''}
                      </span>
                    </button>
                  )
                })}
              </div>
            )}

            {step.kind === 'date' && <DatePicker value={value} onChange={(v) => set(step.id, v)} />}

            {step.kind === 'place' && (
              <LocationInput
                id={`q-${step.id}`}
                ref={field}
                value={value}
                onChange={(v) => set(step.id, v)}
                suggestions={places}
                placeholder={step.placeholder}
                className={input}
              />
            )}

            {step.kind === 'text' && (
              <input
                id={`q-${step.id}`}
                ref={field}
                type="text"
                value={value}
                onChange={(e) => set(step.id, e.target.value)}
                placeholder={step.placeholder}
                autoComplete={step.id === 'name' ? 'name' : 'off'}
                className={input}
              />
            )}

            {step.kind === 'longtext' && (
              <textarea
                id={`q-${step.id}`}
                ref={field}
                rows={4}
                value={value}
                onChange={(e) => set(step.id, e.target.value)}
                placeholder={step.placeholder}
                className={`${input} resize-none`}
              />
            )}

            {step.kind === 'contact' && (
              <div className="grid gap-6">
                <input
                  id={`q-${step.id}`}
                  ref={field}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={answers.email ?? ''}
                  onChange={(e) => set('email', e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address"
                  className={input}
                />
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={answers.phone ?? ''}
                  onChange={(e) => set('phone', e.target.value)}
                  placeholder="Phone (optional)"
                  aria-label="Phone, optional"
                  className={input}
                />
                {/* Honeypot: hidden from people, tempting to bots. */}
                <input
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden
                  value={answers.website ?? ''}
                  onChange={(e) => set('website', e.target.value)}
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                />
              </div>
            )}
          </div>

          {error && (
            <p className="mt-4 text-sm text-[#a03a2c]" role="alert">
              {error}
            </p>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="mt-10 flex items-center justify-between">
        <button
          type="button"
          onClick={() => go(index - 1)}
          className={cn('eyebrow py-3 text-ink/55 transition-colors hover:text-ink', index === 0 && 'invisible')}
        >
          ← Back
        </button>
        {step.kind !== 'choice' && (
          <div className="flex items-center gap-6">
            {step.optional && !value && (
              <button type="button" onClick={next} className="eyebrow py-3 text-ink/55 transition-colors hover:text-ink">
                Skip
              </button>
            )}
            <button type="submit" disabled={status === 'sending'} className="btn-dark disabled:opacity-50">
              {status === 'sending' ? 'Sending…' : last ? 'Send enquiry' : 'Continue'}
            </button>
          </div>
        )}
      </div>
    </form>

    {/* Photograph and reassurance beside the question, changing with each step */}
    {panel && (
      <aside className="relative hidden lg:block" aria-hidden>
        <div className="sticky top-28">
          <div className="relative aspect-[4/5] overflow-hidden bg-paper-deep">
            <AnimatePresence initial={false}>
              <motion.div
                key={panel.src}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
              >
                <Photo photo={panel} fill quality={85} sizes="40vw" className="kenburns" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={step.id}
                className="statement absolute inset-x-0 bottom-0 p-8 text-[1.45rem] leading-snug text-cream"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                {step.note}
              </motion.p>
            </AnimatePresence>
          </div>
          <p className="eyebrow mt-4 text-ink/40">{site.founder} · {site.name}</p>
        </div>
      </aside>
    )}
    </div>
  )
}