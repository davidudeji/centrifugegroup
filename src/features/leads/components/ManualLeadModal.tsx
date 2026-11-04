import { useState, type FormEvent } from 'react'
import { AlertTriangle, Plus } from 'lucide-react'
import { Modal } from '../../../components/ui/Modal'
import { useLeadStore } from '../store'
import { newLeadSchema } from '../schema'
import type { Category, Lead, Rep } from '../types'

interface ManualLeadModalProps {
  isOpen: boolean
  onClose: () => void
  onCreated: () => void
  categories: Category[]
  reps: Rep[]
  existingLeads: Lead[]
  currentRep?: Rep
}

interface LeadFormValues {
  name: string
  email: string
  phone: string
  company: string
  categoryId: string
  message: string
  assigneeId: string
}

const EMPTY_FORM: LeadFormValues = {
  name: '',
  email: '',
  phone: '',
  company: '',
  categoryId: '',
  message: '',
  assigneeId: '',
}

const inputClassName =
  'w-full rounded-lg border border-[#D5E0E8] bg-white px-3 py-2.5 text-sm text-[#102A43] placeholder:text-[#98A2B3] focus:border-[#0756A5] focus:outline-none focus:ring-2 focus:ring-[#0756A5]/15'

export function ManualLeadModal({
  isOpen,
  onClose,
  onCreated,
  categories,
  reps,
  existingLeads,
  currentRep,
}: ManualLeadModalProps) {
  const createLead = useLeadStore((state) => state.createLead)
  const [values, setValues] = useState<LeadFormValues>(EMPTY_FORM)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [duplicateWarning, setDuplicateWarning] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const resetAndClose = () => {
    setValues(EMPTY_FORM)
    setFieldErrors({})
    setDuplicateWarning(false)
    setSubmitError(null)
    onClose()
  }

  const close = () => {
    if (isSaving) return
    resetAndClose()
  }

  const updateField = (field: keyof LeadFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    setFieldErrors((current) => {
      const next = { ...current }
      delete next[field]
      return next
    })
    setDuplicateWarning(false)
    setSubmitError(null)
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitError(null)

    const assigneeId =
      currentRep?.role === 'rep'
        ? currentRep.id
        : values.assigneeId || undefined
    const parsed = newLeadSchema.safeParse({
      name: values.name,
      email: values.email,
      phone: values.phone || undefined,
      company: values.company || undefined,
      message: values.message,
      source: 'manual',
      categoryId: values.categoryId || categories[0]?.id || '',
      status: 'new',
      assigneeId,
    })

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {}
      for (const issue of parsed.error.issues) {
        const field = issue.path[0]
        if (typeof field === 'string' && !nextErrors[field]) {
          nextErrors[field] = issue.message
        }
      }
      setFieldErrors(nextErrors)
      return
    }

    const normalizedEmail = parsed.data.email.toLowerCase()
    const now = Date.now()
    const duplicate = existingLeads.some((lead) => {
      const createdAt = Date.parse(lead.createdAt)
      return (
        lead.email.trim().toLowerCase() === normalizedEmail &&
        createdAt >= now - 24 * 60 * 60 * 1000 &&
        createdAt <= now
      )
    })

    if (duplicate && !duplicateWarning) {
      setDuplicateWarning(true)
      return
    }

    setIsSaving(true)
    try {
      await createLead(parsed.data)
      onCreated()
      resetAndClose()
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'The lead could not be saved.',
      )
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={close}
      title="Add a lead"
      description="Capture an enquiry and add it to the sales pipeline."
      maxWidth="xl"
    >
      <form
        onSubmit={(event) => void submit(event)}
        className="max-h-[calc(100vh-12rem)] space-y-4 overflow-y-auto pr-1"
        noValidate
      >
        {duplicateWarning && (
          <div
            className="flex items-start gap-2 rounded-lg border border-[#F5D7AE] bg-[#FFF7ED] p-3 text-sm text-[#9A4D0A]"
            role="alert"
          >
            <AlertTriangle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              A lead with this email was added in the last 24 hours. Review the
              details, then select “Add lead anyway” to continue.
            </p>
          </div>
        )}

        {submitError && (
          <p
            className="rounded-lg border border-[#F0B7B7] bg-[#FEF2F2] px-3 py-2 text-sm text-[#991B1B]"
            role="alert"
          >
            {submitError}
          </p>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-1.5 text-left">
            <span className="block text-xs font-medium text-[#475569]">
              Full name <span className="text-[#B91C1C]">*</span>
            </span>
            <input
              autoFocus
              autoComplete="name"
              required
              value={values.name}
              onChange={(event) => updateField('name', event.currentTarget.value)}
              className={inputClassName}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? 'manual-lead-name-error' : undefined}
            />
            {fieldErrors.name && (
              <span id="manual-lead-name-error" className="block text-xs text-[#B91C1C]">
                {fieldErrors.name}
              </span>
            )}
          </label>

          <label className="space-y-1.5 text-left">
            <span className="block text-xs font-medium text-[#475569]">
              Email address <span className="text-[#B91C1C]">*</span>
            </span>
            <input
              type="email"
              autoComplete="email"
              required
              value={values.email}
              onChange={(event) => updateField('email', event.currentTarget.value)}
              className={inputClassName}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={
                fieldErrors.email ? 'manual-lead-email-error' : undefined
              }
            />
            {fieldErrors.email && (
              <span id="manual-lead-email-error" className="block text-xs text-[#B91C1C]">
                {fieldErrors.email}
              </span>
            )}
          </label>

          <label className="space-y-1.5 text-left">
            <span className="block text-xs font-medium text-[#475569]">Phone</span>
            <input
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(event) => updateField('phone', event.currentTarget.value)}
              className={inputClassName}
            />
          </label>

          <label className="space-y-1.5 text-left">
            <span className="block text-xs font-medium text-[#475569]">Company</span>
            <input
              autoComplete="organization"
              value={values.company}
              onChange={(event) => updateField('company', event.currentTarget.value)}
              className={inputClassName}
            />
          </label>

          <label className="space-y-1.5 text-left">
            <span className="block text-xs font-medium text-[#475569]">
              Product or service <span className="text-[#B91C1C]">*</span>
            </span>
            <select
              required
              value={values.categoryId || categories[0]?.id || ''}
              onChange={(event) =>
                updateField('categoryId', event.currentTarget.value)
              }
              className={inputClassName}
              aria-invalid={Boolean(fieldErrors.categoryId)}
              aria-describedby={
                fieldErrors.categoryId
                  ? 'manual-lead-category-error'
                  : undefined
              }
            >
              {categories.length === 0 && <option value="">No categories available</option>}
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            {fieldErrors.categoryId && (
              <span
                id="manual-lead-category-error"
                className="block text-xs text-[#B91C1C]"
              >
                {fieldErrors.categoryId}
              </span>
            )}
          </label>

          {currentRep?.role !== 'rep' && (
            <label className="space-y-1.5 text-left">
              <span className="block text-xs font-medium text-[#475569]">
                Assign to
              </span>
              <select
                value={values.assigneeId}
                onChange={(event) =>
                  updateField('assigneeId', event.currentTarget.value)
                }
                className={inputClassName}
              >
                <option value="">Unassigned</option>
                {reps
                  .filter((rep) => rep.role === 'rep')
                  .map((rep) => (
                    <option key={rep.id} value={rep.id}>
                      {rep.name}
                    </option>
                  ))}
              </select>
            </label>
          )}

          <label className="space-y-1.5 text-left sm:col-span-2">
            <span className="block text-xs font-medium text-[#475569]">
              Enquiry details <span className="text-[#B91C1C]">*</span>
            </span>
            <textarea
              required
              rows={4}
              value={values.message}
              onChange={(event) =>
                updateField('message', event.currentTarget.value)
              }
              className={`${inputClassName} resize-y`}
              aria-invalid={Boolean(fieldErrors.message)}
              aria-describedby={
                fieldErrors.message ? 'manual-lead-message-error' : undefined
              }
            />
            {fieldErrors.message && (
              <span
                id="manual-lead-message-error"
                className="block text-xs text-[#B91C1C]"
              >
                {fieldErrors.message}
              </span>
            )}
          </label>
        </div>

        <p className="text-xs text-[#667085]">
          New leads are added with the manual source and New status.
        </p>

        <div className="flex flex-col-reverse justify-end gap-2 border-t border-[#E2E8F0] pt-4 sm:flex-row">
          <button
            type="button"
            onClick={close}
            disabled={isSaving}
            className="rounded-lg border border-[#D5E0E8] px-4 py-2.5 text-sm font-semibold text-[#344054] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-[#0756A5] disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving || categories.length === 0}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0756A5] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#073B70] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0756A5] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus aria-hidden="true" className="h-4 w-4" />
            {isSaving
              ? 'Saving…'
              : duplicateWarning
                ? 'Add lead anyway'
                : 'Add lead'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
