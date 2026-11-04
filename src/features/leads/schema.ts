import { z } from 'zod'
import type {
  Activity,
  Category,
  FollowUp,
  Lead,
  NewActivity,
  NewFollowUp,
  NewLead,
  Rep,
} from './types'

export const statusSchema = z.enum([
  'new',
  'contacted',
  'qualified',
  'proposal',
  'won',
  'lost',
])

export const sourceSchema = z.enum([
  'contact_form',
  'shop',
  'chat',
  'manual',
  'import',
])

const isoDateTimeSchema = z.string().datetime({ offset: true })

export const categorySchema: z.ZodType<Category> = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1),
  kind: z.enum(['product', 'service']),
})

export const leadSchema: z.ZodType<Lead> = z
  .object({
    id: z.string().min(1),
    name: z.string().trim().min(1),
    email: z.string().trim().email(),
    phone: z.string().trim().optional(),
    company: z.string().trim().optional(),
    message: z.string().trim().min(1),
    source: sourceSchema,
    categoryId: z.string().min(1),
    status: statusSchema,
    lostReason: z.string().trim().optional(),
    assigneeId: z.string().min(1).optional(),
    createdAt: isoDateTimeSchema,
    updatedAt: isoDateTimeSchema,
    firstResponseAt: isoDateTimeSchema.optional(),
  })
  .superRefine((lead, context) => {
    if (lead.status === 'lost' && !lead.lostReason?.trim()) {
      context.addIssue({
        code: 'custom',
        path: ['lostReason'],
        message: 'A lost reason is required for lost leads.',
      })
    }
  })

export const newLeadSchema: z.ZodType<NewLead> = z
  .object({
    name: z.string().trim().min(1),
    email: z.string().trim().email(),
    phone: z.string().trim().optional(),
    company: z.string().trim().optional(),
    message: z.string().trim().min(1),
    source: sourceSchema,
    categoryId: z.string().min(1),
    status: statusSchema,
    lostReason: z.string().trim().optional(),
    assigneeId: z.string().min(1).optional(),
    createdAt: isoDateTimeSchema.optional(),
    updatedAt: isoDateTimeSchema.optional(),
    firstResponseAt: isoDateTimeSchema.optional(),
  })
  .superRefine((lead, context) => {
    if (lead.status === 'lost' && !lead.lostReason?.trim()) {
      context.addIssue({
        code: 'custom',
        path: ['lostReason'],
        message: 'A lost reason is required for lost leads.',
      })
    }
  })

export const activitySchema: z.ZodType<Activity> = z.object({
  id: z.string().min(1),
  leadId: z.string().min(1),
  type: z.enum(['note', 'call', 'email', 'status', 'assign']),
  text: z.string().trim().min(1),
  authorId: z.string().min(1),
  at: isoDateTimeSchema,
})

export const newActivitySchema: z.ZodType<NewActivity> = z.object({
  leadId: z.string().min(1),
  type: z.enum(['note', 'call', 'email', 'status', 'assign']),
  text: z.string().trim().min(1),
  authorId: z.string().min(1),
  at: isoDateTimeSchema.optional(),
})

export const followUpSchema: z.ZodType<FollowUp> = z.object({
  id: z.string().min(1),
  leadId: z.string().min(1),
  dueAt: isoDateTimeSchema,
  note: z.string().trim().min(1),
  assigneeId: z.string().min(1),
  doneAt: isoDateTimeSchema.optional(),
})

export const newFollowUpSchema: z.ZodType<NewFollowUp> = z.object({
  id: z.string().min(1).optional(),
  leadId: z.string().min(1),
  dueAt: isoDateTimeSchema,
  note: z.string().trim().min(1),
  assigneeId: z.string().min(1),
  doneAt: isoDateTimeSchema.optional(),
})

export const repSchema: z.ZodType<Rep> = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1),
  email: z.string().trim().email(),
  role: z.enum(['admin', 'manager', 'rep']),
})

export const categoriesSchema = z.array(categorySchema)
export const leadsSchema = z.array(leadSchema)
export const activitiesSchema = z.array(activitySchema)
export const followUpsSchema = z.array(followUpSchema)
export const repsSchema = z.array(repSchema)
