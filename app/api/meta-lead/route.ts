import { createHash } from 'node:crypto'
import { site } from '@/lib/site'

// Meta Conversions API: reports a completed enquiry to Meta from the server, so it
// is still counted when a browser blocks the pixel. Needs META_CAPI_TOKEN set in the
// hosting environment (never in the code); without it this does nothing.

const sha256 = (value: string) => createHash('sha256').update(value).digest('hex')
const cookie = (header: string, name: string) => header.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`))?.[1]

export async function POST(request: Request) {
  const pixelId = site.tracking.metaPixelId
  const token = process.env.META_CAPI_TOKEN
  if (!pixelId || !token) return new Response(null, { status: 204 })

  let body: { eventId?: string; type?: string; email?: string; phone?: string; url?: string }
  try {
    body = await request.json()
  } catch {
    return new Response(null, { status: 400 })
  }
  if (!body.eventId || typeof body.eventId !== 'string' || body.eventId.length > 64) return new Response(null, { status: 400 })

  const cookies = request.headers.get('cookie') ?? ''
  // Contact details are hashed before they leave the server; Meta never receives them in the clear.
  const email = body.email?.trim().toLowerCase()
  const phone = body.phone?.replace(/\D/g, '')
  const userData: Record<string, unknown> = {
    client_ip_address: request.headers.get('x-forwarded-for')?.split(',')[0]?.trim(),
    client_user_agent: request.headers.get('user-agent') ?? undefined,
    fbp: cookie(cookies, '_fbp'),
    fbc: cookie(cookies, '_fbc'),
  }
  if (email) userData.em = [sha256(email)]
  if (phone) userData.ph = [sha256(phone.length === 10 ? `1${phone}` : phone)]

  const payload = {
    data: [
      {
        event_name: 'Lead',
        event_time: Math.floor(Date.now() / 1000),
        event_id: body.eventId,
        action_source: 'website',
        event_source_url: body.url?.startsWith(site.url) ? body.url : `${site.url}/contact/thank-you`,
        user_data: userData,
        custom_data: { content_category: String(body.type ?? '').slice(0, 60) },
      },
    ],
  }

  try {
    const res = await fetch(`https://graph.facebook.com/${pixelId}/events?access_token=${encodeURIComponent(token)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    })
    return new Response(null, { status: res.ok ? 204 : 502 })
  } catch {
    return new Response(null, { status: 502 })
  }
}
