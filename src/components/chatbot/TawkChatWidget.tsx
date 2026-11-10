import { useEffect } from 'react'

const propertyId = import.meta.env.VITE_TAWK_PROPERTY_ID?.trim()
const widgetId = import.meta.env.VITE_TAWK_WIDGET_ID?.trim()
const scriptId = 'tawk-messenger-script'
const humanRequestTag = 'human-request'
const humanRequestEvent = 'human-agent-requested'
let humanRequestListenerInstalled = false

const humanRequestPatterns = [
  /\b(?:speak|talk|chat|connect|transfer|handover|hand over|escalate|call)\b.{0,60}\b(?:human|person|staff|agent|representative|someone|somebody)\b/i,
  /\b(?:want|need|request|prefer|ask for)\b.{0,40}\b(?:human|person|staff|agent|representative|someone|somebody)\b/i,
  /\b(?:human|real person|live agent|staff member|representative)\b.{0,30}\b(?:please|now|instead|available|help|connect|talk|speak|call)\b/i,
]

function getMessageText(message: unknown): string {
  if (typeof message === 'string') return message
  if (typeof message !== 'object' || message === null) return ''

  if ('message' in message && typeof message.message === 'string') {
    return message.message
  }
  if ('text' in message && typeof message.text === 'string') {
    return message.text
  }

  return ''
}

function isHumanRequest(message: unknown): boolean {
  const text = getMessageText(message)
  return humanRequestPatterns.some((pattern) => pattern.test(text))
}

function markHumanRequest(api: TawkApi) {
  if (typeof api.addTags !== 'function' || typeof api.addEvent !== 'function') {
    console.error('Tawk.to chat API does not support human-agent request tagging')
    return
  }

  api.addTags([humanRequestTag], (error) => {
    if (error) console.error('Failed to tag Tawk.to chat for staff follow-up', error)
  })

  api.addEvent(humanRequestEvent, { source: 'visitor-chat' }, (error) => {
    if (error) console.error('Failed to record Tawk.to human-agent request', error)
  })
}

function installHumanRequestListener(api: TawkApi) {
  if (humanRequestListenerInstalled) return

  const previousVisitorMessageHandler = api.onChatMessageVisitor
  let humanRequestRecorded = false

  api.onChatMessageVisitor = (message) => {
    previousVisitorMessageHandler?.(message)
    if (humanRequestRecorded || !isHumanRequest(message)) return

    humanRequestRecorded = true
    markHumanRequest(api)
  }
  humanRequestListenerInstalled = true
}

export default function TawkChatWidget() {
  useEffect(() => {
    if (!propertyId || !widgetId) return

    window.Tawk_API = window.Tawk_API ?? {}
    window.Tawk_LoadStart = window.Tawk_LoadStart ?? new Date()

    const api = window.Tawk_API
    installHumanRequestListener(api)

    if (document.getElementById(scriptId)) return

    const script = document.createElement('script')
    script.id = scriptId
    script.async = true
    script.src = `https://embed.tawk.to/${encodeURIComponent(propertyId)}/${encodeURIComponent(widgetId)}`
    script.charset = 'UTF-8'
    script.setAttribute('crossorigin', '*')
    script.addEventListener('error', () => {
      console.error('Failed to load the Tawk.to chat widget')
      script.remove()
    }, { once: true })

    document.head.appendChild(script)
  }, [])

  return null
}
