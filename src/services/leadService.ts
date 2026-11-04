/**
 * leadService.ts
 * Handles lead/quote form submissions via Web3Forms (free tier, no card required).
 * Approach A from lead-form-design.md — swap the submit function here to move to
 * Approach B (own Vercel serverless endpoint) or the Swagger API later.
 *
 * Setup:
 *   1. Sign up at https://web3forms.com and grab your free Access Key.
 *   2. Add it to .env.local:  VITE_WEB3FORMS_KEY=<your-key>
 *   3. That's it — no server code needed.
 */

export interface LeadPayload {
  name: string
  email: string
  company: string
  phone?: string
  service: string
  budget: string
  timeline: string
  message: string
  /** Honeypot — must be empty; populated by bots. */
  _honeypot?: string
}

export interface SubmitResult {
  ok: boolean
  /** Human-readable message shown to the visitor */
  message: string
}

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

export async function submitLead(payload: LeadPayload): Promise<SubmitResult> {
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined

  if (!accessKey) {
    console.error(
      '[leadService] VITE_WEB3FORMS_KEY is not set. ' +
      'Get a free key at https://web3forms.com and add it to .env.local.'
    )
    return {
      ok: false,
      message:
        'Form configuration error. Please email us directly at enquiries@centrifugegroup.com.',
    }
  }

  // Honeypot check — abort silently if filled by a bot
  if (payload._honeypot) {
    // Return success so bots think it worked
    return { ok: true, message: 'Thank you for your message.' }
  }

  const body = new FormData()
  body.append('access_key', accessKey)
  body.append('subject', `[Centrifuge Website] Quote request — ${payload.service}`)
  body.append('from_name', payload.name)
  body.append('name', payload.name)
  body.append('email', payload.email)
  body.append('company', payload.company)
  if (payload.phone) body.append('phone', payload.phone)
  body.append('service', payload.service)
  body.append('budget', payload.budget)
  body.append('timeline', payload.timeline)
  body.append('message', payload.message)
  // Web3Forms built-in spam filtering
  body.append('botcheck', '')

  try {
    const res = await fetch(WEB3FORMS_ENDPOINT, { method: 'POST', body })
    const json = (await res.json()) as { success: boolean; message?: string }

    if (json.success) {
      return {
        ok: true,
        message:
          'Your inquiry has been received. A senior specialist will respond within 24 business hours.',
      }
    }

    return {
      ok: false,
      message:
        json.message ||
        'Submission failed. Please try again or email enquiries@centrifugegroup.com.',
    }
  } catch {
    return {
      ok: false,
      message:
        'Network error. Please check your connection or email enquiries@centrifugegroup.com.',
    }
  }
}

