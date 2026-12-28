// Vercel function: POST /api/contact
// Validates the form, drops bots, then emails the enquiry through Resend (https://resend.com).
// The email is the only record: nothing is stored here and personal data is never logged.
//
// Vercel environment variables:
//   RESEND_API_KEY  required. Without it the form tells the visitor to use WhatsApp or email instead.
//   LEADS_FROM      optional. Resend's shared sender (the default) only delivers to the Resend account's own
//                   address. After verifying regallogix.com in Resend, use "RegalLogix <leads@regallogix.com>".
import { isEmail, validateContact, type ContactPayload } from '../src/shared/contact.js' // Node ESM needs .js

const TO = 'ahmad@regallogix.com'
const DEFAULT_FROM = 'RegalLogix website <onboarding@resend.dev>'
const RATE = { max: 5, windowMs: 10 * 60_000 }
const EMAIL_TIMEOUT_MS = 9000

const reply = (status: number, body: object, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { 'cache-control': 'no-store', ...headers } })

// Per server instance only: a light brake on repeat submissions, not a hard limit.
const hits = new Map<string, { n: number; until: number }>()
function limited(ip: string): boolean {
  const now = Date.now()
  for (const [k, v] of hits) if (v.until < now) hits.delete(k)
  const entry = hits.get(ip) ?? { n: 0, until: now + RATE.windowMs }
  entry.n++
  hits.set(ip, entry)
  return entry.n > RATE.max
}

export async function POST(request: Request): Promise<Response> {
  let body: Partial<ContactPayload> & { website?: unknown }
  try {
    const text = await request.text()
    if (text.length > 12_000) return reply(413, { ok: false, error: 'too_large' })
    body = JSON.parse(text)
    if (typeof body !== 'object' || body === null) throw new Error('not an object')
  } catch {
    return reply(400, { ok: false, error: 'invalid_json' })
  }

  // Hidden field that only bots fill. Answer "ok" so they learn nothing.
  if (body.website) return reply(200, { ok: true })

  const errors = validateContact(body)
  if (Object.keys(errors).length) return reply(422, { ok: false, errors })

  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown'
  if (limited(ip)) return reply(429, { ok: false, error: 'rate_limited' })

  const key = process.env.RESEND_API_KEY
  if (!key) {
    console.error('contact: RESEND_API_KEY is not set')
    return reply(503, { ok: false, error: 'not_configured' })
  }

  // Single line, so one value can't pass itself off as another field.
  const line = (v: unknown) => String(v ?? '').replace(/\s+/g, ' ').trim()
  const contact = line(body.contact)

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: process.env.LEADS_FROM || DEFAULT_FROM,
        to: [TO],
        ...(isEmail(contact) && { reply_to: contact }),
        subject: `New enquiry: ${line(body.name)}${line(body.company) && ` (${line(body.company)})`}`,
        text: [
          `Name: ${line(body.name)}`,
          `Company: ${line(body.company) || '-'}`,
          `Email or WhatsApp: ${contact}`,
          '',
          'What they make:',
          String(body.makes).trim(),
        ].join('\n'),
      }),
      signal: AbortSignal.timeout(EMAIL_TIMEOUT_MS),
    })
    if (!res.ok) {
      console.error('contact: email failed', res.status)
      return reply(502, { ok: false, error: 'email_failed' })
    }
  } catch (err) {
    console.error('contact: email error', (err as Error).name)
    return reply(504, { ok: false, error: 'email_failed' })
  }
  return reply(200, { ok: true })
}

export function GET(): Response {
  return reply(405, { ok: false, error: 'method_not_allowed' }, { allow: 'POST' })
}
