// Browser-side helpers for reporting visits and enquiries to Google and Meta.
// Every function is safe to call when a tool is switched off or blocked.
import { site } from './site'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

const { googleAdsId, googleAdsLeadLabel, ga4Id, metaPixelId } = site.tracking

const PENDING_KEY = '9thside-lead'

export interface PendingLead {
  /** Shared between the browser pixel and the server call so Meta counts the enquiry once. */
  eventId: string
  type: string
  email?: string
  phone?: string
}

/** Called just before leaving the enquiry flow, so the thank-you page knows a real enquiry was sent. */
export function rememberLead(lead: Omit<PendingLead, 'eventId'>) {
  const eventId = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
  try {
    sessionStorage.setItem(PENDING_KEY, JSON.stringify({ ...lead, eventId }))
  } catch {
    // Private browsing can refuse storage; the enquiry itself has still been sent.
  }
}

/**
 * Reports a completed enquiry once. Refreshing the thank-you page, or opening it
 * directly, reports nothing.
 */
export function reportLeadOnce() {
  let lead: PendingLead | null = null
  try {
    const raw = sessionStorage.getItem(PENDING_KEY)
    if (raw) lead = JSON.parse(raw) as PendingLead
    sessionStorage.removeItem(PENDING_KEY)
  } catch {
    return
  }
  if (!lead) return

  if (window.gtag) {
    // Lets Google match the enquiry to an ad click more reliably (enhanced conversions).
    if (lead.email) window.gtag('set', 'user_data', { email: lead.email, phone_number: lead.phone || undefined })
    if (ga4Id) window.gtag('event', 'generate_lead', { lead_type: lead.type })
    if (googleAdsLeadLabel) window.gtag('event', 'conversion', { send_to: googleAdsLeadLabel })
  }
  if (metaPixelId) {
    window.fbq?.('track', 'Lead', { content_category: lead.type }, { eventID: lead.eventId })
    // The same event sent from the server, which still arrives when a browser blocks the pixel.
    fetch('/api/meta-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...lead, url: window.location.origin + window.location.pathname }),
      keepalive: true,
    }).catch(() => {})
  }
}

/** A tap on the phone number or email address. */
export function reportContactClick(kind: 'phone' | 'email') {
  if (ga4Id || googleAdsId) window.gtag?.('event', kind === 'phone' ? 'phone_click' : 'email_click')
  if (metaPixelId) window.fbq?.('track', 'Contact', { method: kind })
}

/** A page view after moving between pages without a full reload. */
export function reportPageView() {
  // Google Analytics counts these itself (enhanced measurement), so only Meta needs telling.
  if (metaPixelId) window.fbq?.('track', 'PageView')
}
