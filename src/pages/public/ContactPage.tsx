import React, { useState, useRef } from 'react'
import { SEO } from '../../components/ui/SEO'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react'
import { submitLead, type LeadPayload } from '../../services/leadService'

// ─── Constants ──────────────────────────────────────────────────────────────

const FALLBACK_EMAIL = 'enquiries@centrifugegroup.com'

const SERVICE_OPTIONS = [
  { value: 'Project Development & Management', label: 'Project Development & Management' },
  { value: 'Optimax ERP Platform', label: 'Optimax ERP Enterprise Platform' },
  { value: 'Healthcare & Hospital Informatics', label: 'Healthcare & Hospital Informatics' },
  { value: 'Logistics & Fleet Telematics', label: 'Logistics & Fleet Telematics' },
  { value: 'Hardware / Solar Power Backup', label: 'Hardware & Solar Inverter Systems' },
  { value: 'Custom Engineering & Consulting', label: 'Custom Engineering & Advisory' },
  { value: 'Other Inquiries', label: 'General Operational Inquiry' },
]

const BUDGET_OPTIONS = [
  { value: '', label: 'Select a budget range' },
  { value: 'Not sure yet', label: 'Not sure yet' },
  { value: 'Under ₦5 million', label: 'Under ₦5 million' },
  { value: '₦5 million – ₦20 million', label: '₦5 million – ₦20 million' },
  { value: '₦20 million – ₦100 million', label: '₦20 million – ₦100 million' },
  { value: 'Above ₦100 million', label: 'Above ₦100 million' },
  { value: 'Prefer to discuss', label: 'Prefer to discuss' },
]

const TIMELINE_OPTIONS = [
  { value: '', label: 'Select a timeline' },
  { value: 'ASAP (within 1 month)', label: 'ASAP (within 1 month)' },
  { value: '1 – 3 months', label: '1 – 3 months' },
  { value: '3 – 6 months', label: '3 – 6 months' },
  { value: '6 – 12 months', label: '6 – 12 months' },
  { value: 'Exploratory / no fixed date', label: 'Exploratory / no fixed date' },
]

const contactDetails = [
  {
    icon: MapPin,
    label: 'Principal Office',
    lines: [
      'Suite 203, 2nd Floor, Jinifa Plaza,',
      'Plot 1014, Samuel Adesoji Ademulegun St,',
      'Central Business District, Abuja, Nigeria.',
    ],
  },
  {
    icon: Mail,
    label: 'Enquiries',
    lines: ['enquiries@centrifugegroup.com', 'solutions@centrifugegroup.com'],
    hrefs: ['mailto:enquiries@centrifugegroup.com', 'mailto:solutions@centrifugegroup.com'],
  },
  {
    icon: Phone,
    label: 'Direct Telephone',
    lines: ['+234 815 5026 555'],
    hrefs: ['tel:+2348155026555'],
  },
  {
    icon: Clock,
    label: 'Operational Hours',
    lines: ['Monday – Friday: 08:00 – 17:30 WAT'],
    note: '24/7 Priority for active hospital & logistics clusters',
  },
]

// ─── Default message template (editable by the visitor) ─────────────────────

function buildDefaultMessage(service: string): string {
  return `Hello Centrifuge Group,

I am reaching out regarding ${service}.

Current situation:
[Describe your existing system or operational challenge]

Organisation type and scale:
[e.g. Federal ministry, private hospital network, logistics company — include facility count or user volume if applicable]

What we need:
[Describe the outcome or solution you are looking for]

Preferred implementation timeline:
[Add any deadlines or urgency]

I look forward to hearing from you.`
}

// ─── Validation ──────────────────────────────────────────────────────────────

/** Accepts Nigerian (+234) and international phone numbers, with or without spaces/dashes. */
const PHONE_RE = /^(\+?234|0)[789]\d{9}$|^\+?[1-9]\d{6,14}$/

function validate(fields: typeof EMPTY_FORM): Partial<typeof EMPTY_FORM> {
  const errors: Partial<typeof EMPTY_FORM> = {}

  if (!fields.name.trim()) errors.name = 'Full name is required.'
  if (!fields.email.trim()) {
    errors.email = 'Work email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!fields.company.trim()) errors.company = 'Organisation / company is required.'
  if (fields.phone && !PHONE_RE.test(fields.phone.replace(/[\s\-()]/g, ''))) {
    errors.phone = 'Enter a valid Nigerian or international number (e.g. +234 803 000 0000).'
  }
  if (!fields.budget) errors.budget = 'Please select a budget range.'
  if (!fields.timeline) errors.timeline = 'Please select a timeline.'
  if (!fields.message.trim()) errors.message = 'Please describe your requirements.'

  return errors
}

// ─── Initial state ───────────────────────────────────────────────────────────

const INITIAL_SERVICE = SERVICE_OPTIONS[0].value

const EMPTY_FORM = {
  name: '',
  email: '',
  company: '',
  phone: '',
  service: INITIAL_SERVICE,
  budget: '',
  timeline: '',
  message: buildDefaultMessage(INITIAL_SERVICE),
}

// ─── Component ───────────────────────────────────────────────────────────────

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState<Partial<typeof EMPTY_FORM>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [statusMessage, setStatusMessage] = useState('')

  // Honeypot ref — rendered off-screen, invisible to real users
  const honeypotRef = useRef<HTMLInputElement>(null)

  const field = <K extends keyof typeof EMPTY_FORM>(key: K) => ({
    value: formData[key],
    error: errors[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const updated = { ...formData, [key]: e.target.value }
      // Refresh default message when service changes (only if user hasn't edited it yet)
      if (key === 'service') {
        const defaultMsg = buildDefaultMessage(formData.service)
        if (formData.message === defaultMsg || formData.message === buildDefaultMessage(updated.service)) {
          updated.message = buildDefaultMessage(e.target.value)
        }
      }
      setFormData(updated)
      if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
    },
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const validationErrors = validate(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      // Scroll to first error
      const firstErrorEl = document.querySelector('[data-haserror="true"]')
      firstErrorEl?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')

    const payload: LeadPayload = {
      name: formData.name,
      email: formData.email,
      company: formData.company,
      phone: formData.phone || undefined,
      service: formData.service,
      budget: formData.budget,
      timeline: formData.timeline,
      message: formData.message,
      _honeypot: honeypotRef.current?.value,
    }

    const result = await submitLead(payload)
    setIsSubmitting(false)

    if (result.ok) {
      setSubmitStatus('success')
      setStatusMessage(result.message)
      setFormData(EMPTY_FORM)
      setErrors({})
    } else {
      setSubmitStatus('error')
      setStatusMessage(result.message)
    }
  }

  return (
    <div className="dark-page">
      <SEO
        title="Contact Us | Centrifuge Group"
        description="Have a problem worth solving? Speak directly with Centrifuge enterprise systems architects and specialists."
      />

      {/* ─── Header Strip ─── */}
      <section className="dark-section-hero pt-32 pb-20 sm:pt-36 sm:pb-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-5">
            <span className="dark-badge">
              <span className="h-2 w-2 rounded-full bg-[#F28C28] ring-4 ring-[#F28C28]/20" aria-hidden="true" />
              Contact &amp; Enquiries
            </span>
            <h1 className="text-[32px] sm:text-[48px] font-bold text-[#F0F4FF] tracking-tight leading-[1.1]">
              Have an Operational Challenge Worth Solving?
            </h1>
            <p className="text-[17px] text-[#8BA4C8] leading-relaxed max-w-2xl">
              Whether you represent a federal ministry, commercial corporate group, or healthcare
              network, our senior technology architects are prepared to review your operational
              requirements and provide detailed implementation specifications.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Contact Body ─── */}
      <section className="dark-section-b py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

            {/* ── Lead Form ── */}
            <div className="lg:col-span-7 dark-card p-6 sm:p-10">
              <h2 className="text-[20px] font-bold text-[#F0F4FF] tracking-tight mb-1">
                Request a Quote or Demo
              </h2>
              <p className="text-[14px] text-[#8BA4C8] mb-6">
                Fields marked <span className="text-red-400">*</span> are required. Finish in
                about a minute.
              </p>

              {/* ── Success banner ── */}
              {submitStatus === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 p-4 mb-6"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[14px] font-semibold text-[#10B981]">Inquiry Sent</p>
                    <p className="text-[13px] text-[#8BA4C8] mt-0.5">{statusMessage}</p>
                  </div>
                </div>
              )}

              {/* ── Error banner ── */}
              {submitStatus === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-lg border border-red-500/30 bg-red-500/10 p-4 mb-6"
                >
                  <AlertTriangle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[14px] font-semibold text-red-400">Submission Failed</p>
                    <p className="text-[13px] text-[#8BA4C8] mt-0.5">
                      {statusMessage} Or email us directly at{' '}
                      <a
                        href={`mailto:${FALLBACK_EMAIL}`}
                        className="text-[#60ABFF] hover:text-[#F28C28] transition-colors underline underline-offset-2"
                      >
                        {FALLBACK_EMAIL}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate aria-label="Quote request form">

                {/* Honeypot — hidden from real users, catches bots */}
                <div aria-hidden="true" className="absolute -left-[9999px] -top-[9999px] overflow-hidden h-0 w-0 opacity-0 pointer-events-none" tabIndex={-1}>
                  <label htmlFor="website-url">Leave this field empty</label>
                  <input id="website-url" type="text" name="website-url" ref={honeypotRef} autoComplete="off" tabIndex={-1} />
                </div>

                {/* Row 1 — Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div data-haserror={!!errors.name}>
                    <Input
                      label="Full Name"
                      required
                      placeholder="e.g. Dr. Aliyu Ibrahim"
                      autoComplete="name"
                      {...field('name')}
                    />
                  </div>
                  <div data-haserror={!!errors.email}>
                    <Input
                      label="Work Email"
                      type="email"
                      required
                      placeholder="aliyu@organisation.gov.ng"
                      autoComplete="email"
                      {...field('email')}
                    />
                  </div>
                </div>

                {/* Row 2 — Company & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div data-haserror={!!errors.company}>
                    <Input
                      label="Organisation / Company"
                      required
                      placeholder="e.g. State Ministry of Health"
                      autoComplete="organization"
                      {...field('company')}
                    />
                  </div>
                  <div data-haserror={!!errors.phone}>
                    <Input
                      label="Phone Number"
                      type="tel"
                      placeholder="+234 803 000 0000 (optional)"
                      autoComplete="tel"
                      helperText="Nigerian or international formats accepted."
                      {...field('phone')}
                    />
                  </div>
                </div>

                {/* Service */}
                <div data-haserror={!!errors.service}>
                  <Select
                    label="Service Interested In"
                    required
                    options={SERVICE_OPTIONS}
                    {...field('service')}
                  />
                </div>

                {/* Row 3 — Budget & Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div data-haserror={!!errors.budget}>
                    <Select
                      label="Budget Range"
                      required
                      options={BUDGET_OPTIONS}
                      {...field('budget')}
                    />
                  </div>
                  <div data-haserror={!!errors.timeline}>
                    <Select
                      label="Implementation Timeline"
                      required
                      options={TIMELINE_OPTIONS}
                      {...field('timeline')}
                    />
                  </div>
                </div>

                {/* Message */}
                <div data-haserror={!!errors.message}>
                  <label htmlFor="lead-message" className="dark-label">
                    Message &amp; Project Details <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="lead-message"
                    rows={10}
                    required
                    aria-required="true"
                    aria-describedby={errors.message ? 'lead-message-error' : undefined}
                    className={`dark-input resize-y mt-1.5 ${errors.message ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/20' : ''}`}
                    {...field('message')}
                  />
                  {errors.message && (
                    <p id="lead-message-error" className="text-[12px] text-[#EF4444] font-medium flex items-center gap-1 mt-1">
                      <span>•</span> {errors.message}
                    </p>
                  )}
                  <p className="text-[11px] text-[#8BA4C8] mt-1.5">
                    The template above is pre-filled to help guide your response. Edit it freely.
                  </p>
                </div>

                {/* Submit */}
                <div className="pt-1">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    isLoading={isSubmitting}
                    rightIcon={<Send className="h-4 w-4" />}
                  >
                    {isSubmitting ? 'Sending…' : 'Send Inquiry'}
                  </Button>
                </div>
              </form>
            </div>

            {/* ── Contact Details ── */}
            <div className="lg:col-span-5 space-y-5">
              <div className="dark-card p-6 sm:p-8 space-y-6">
                <h3 className="text-[18px] font-bold text-[#F0F4FF] tracking-tight">
                  Headquarters &amp; Regional Reach
                </h3>

                <div className="space-y-5 text-[13px]">
                  {contactDetails.map((detail) => {
                    const Icon = detail.icon
                    return (
                      <div key={detail.label} className="flex items-start gap-3">
                        <div className="dark-icon-bubble mt-0.5 shrink-0">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-bold text-[#F0F4FF] text-[13px]">{detail.label}</p>
                          {detail.hrefs
                            ? detail.lines.map((line, i) => (
                              <a
                                key={i}
                                href={detail.hrefs![i]}
                                className="block mt-0.5 text-[#60ABFF] hover:text-[#F28C28] transition-colors"
                              >
                                {line}
                              </a>
                            ))
                            : detail.lines.map((line, i) => (
                              <p key={i} className="text-[#8BA4C8] mt-0.5 leading-relaxed">
                                {line}
                              </p>
                            ))}
                          {detail.note && (
                            <p className="text-[#60ABFF] text-[11px] font-mono font-semibold mt-1">
                              {detail.note}
                            </p>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Data Privacy / NDPA note */}
              <div className="dark-card p-6 space-y-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#10B981]" />
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#60ABFF]">
                    Confidentiality Assurance
                  </span>
                </div>
                <p className="text-xs text-[#8BA4C8] leading-relaxed">
                  All enterprise technical requests are safeguarded by strict institutional
                  non-disclosure standards in full compliance with the{' '}
                  <span className="text-[#F0F4FF]">Nigeria Data Protection Act (NDPA)</span>.
                  Your details are used solely to respond to your inquiry and will not be shared
                  with third parties.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
