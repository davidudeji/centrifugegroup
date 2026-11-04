import {
  activitySchema,
  activitiesSchema,
  categoriesSchema,
  followUpSchema,
  followUpsSchema,
  leadSchema,
  leadsSchema,
  newActivitySchema,
  newFollowUpSchema,
  newLeadSchema,
  repsSchema,
} from '../schema'
import type {
  Activity,
  Category,
  FollowUp,
  Lead,
  NewActivity,
  NewFollowUp,
  NewLead,
  Rep,
} from '../types'
import type { ZodType } from 'zod'
import { createDemoSeed, DEFAULT_CATEGORIES } from '../seed'
import type { LeadRepository } from './index'

const STORAGE_KEYS = {
  leads: 'lms.leads',
  activities: 'lms.activities',
  followUps: 'lms.followups',
  reps: 'lms.reps',
  categories: 'lms.categories',
  schemaVersion: 'lms.schemaVersion',
} as const

const CURRENT_SCHEMA_VERSION = '1'

function createId(): string {
  return globalThis.crypto.randomUUID()
}

function readCollection<T>(
  key: string,
  collectionName: string,
  schema: ZodType<T[]>,
): T[] {
  const raw = window.localStorage.getItem(key)
  if (raw === null) return []

  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error
    console.error(`[leadRepository] Invalid JSON in ${key}; using an empty ${collectionName} collection.`, error)
    return []
  }

  const result = schema.safeParse(parsed)
  if (!result.success) {
    console.error(
      `[leadRepository] Invalid ${collectionName} data in ${key}; using an empty collection.`,
      result.error,
    )
    return []
  }
  return result.data
}

export class LocalStorageRepository implements LeadRepository {
  private initialized = false

  private initialize(): void {
    if (this.initialized) return

    const storedVersion = window.localStorage.getItem(STORAGE_KEYS.schemaVersion)
    if (storedVersion !== null && storedVersion !== CURRENT_SCHEMA_VERSION) {
      throw new Error(
        `Unsupported lead-management storage version: ${storedVersion}.`,
      )
    }

    if (storedVersion === null) {
      const demoData = import.meta.env.DEV ? createDemoSeed() : undefined
      const defaults: Record<string, unknown> = {
        [STORAGE_KEYS.leads]: demoData?.leads ?? [],
        [STORAGE_KEYS.activities]: demoData?.activities ?? [],
        [STORAGE_KEYS.followUps]: demoData?.followUps ?? [],
        [STORAGE_KEYS.reps]: demoData?.reps ?? [],
        [STORAGE_KEYS.categories]: DEFAULT_CATEGORIES,
      }

      for (const [key, value] of Object.entries(defaults)) {
        if (window.localStorage.getItem(key) === null) {
          window.localStorage.setItem(key, JSON.stringify(value))
        }
      }
      window.localStorage.setItem(
        STORAGE_KEYS.schemaVersion,
        CURRENT_SCHEMA_VERSION,
      )
    }

    this.initialized = true
  }

  private read<T>(
    key: string,
    collectionName: string,
    schema: ZodType<T[]>,
  ): T[] {
    this.initialize()
    return readCollection<T>(key, collectionName, schema)
  }

  private write(key: string, value: unknown): void {
    this.initialize()
    window.localStorage.setItem(key, JSON.stringify(value))
  }

  async listLeads(): Promise<Lead[]> {
    return this.read(STORAGE_KEYS.leads, 'leads', leadsSchema)
  }

  async getLead(id: string): Promise<Lead | undefined> {
    return (await this.listLeads()).find((lead) => lead.id === id)
  }

  async createLead(input: NewLead): Promise<Lead> {
    const now = new Date().toISOString()
    const newLead = newLeadSchema.parse(input)
    const lead = leadSchema.parse({
      ...newLead,
      id: createId(),
      createdAt: newLead.createdAt ?? now,
      updatedAt: newLead.updatedAt ?? now,
    })

    const leads = await this.listLeads()
    this.write(STORAGE_KEYS.leads, [lead, ...leads])
    return lead
  }

  async updateLead(id: string, patch: Partial<Lead>): Promise<Lead> {
    const leads = await this.listLeads()
    const index = leads.findIndex((lead) => lead.id === id)
    if (index < 0) throw new Error(`Lead "${id}" was not found.`)

    const updated = leads[index]
    const lead = leadsSchema.element.parse({
      ...updated,
      ...patch,
      id,
      updatedAt: new Date().toISOString(),
    })
    const nextLeads = [...leads]
    nextLeads[index] = lead
    this.write(STORAGE_KEYS.leads, nextLeads)
    return lead
  }

  async listActivities(leadId: string): Promise<Activity[]> {
    return this.read(STORAGE_KEYS.activities, 'activities', activitiesSchema)
      .filter((activity) => activity.leadId === leadId)
      .sort((a, b) => b.at.localeCompare(a.at))
  }

  async addActivity(input: NewActivity): Promise<Activity> {
    const newActivity = newActivitySchema.parse(input)
    const activity = activitySchema.parse({
      ...newActivity,
      id: createId(),
      at: newActivity.at ?? new Date().toISOString(),
    })
    const activities = this.read(
      STORAGE_KEYS.activities,
      'activities',
      activitiesSchema,
    )
    this.write(STORAGE_KEYS.activities, [...activities, activity])
    return activity
  }

  async listFollowUps(): Promise<FollowUp[]> {
    return this.read(STORAGE_KEYS.followUps, 'follow-ups', followUpsSchema)
  }

  async saveFollowUp(input: FollowUp | NewFollowUp): Promise<FollowUp> {
    const newFollowUp = newFollowUpSchema.parse(input)
    const followUp = followUpSchema.parse({
      ...newFollowUp,
      id: newFollowUp.id ?? createId(),
    })
    const followUps = await this.listFollowUps()
    const index = followUps.findIndex((item) => item.id === followUp.id)
    const nextFollowUps =
      index < 0
        ? [...followUps, followUp]
        : followUps.map((item, itemIndex) =>
            itemIndex === index ? followUp : item,
          )
    this.write(STORAGE_KEYS.followUps, nextFollowUps)
    return followUp
  }

  async listReps(): Promise<Rep[]> {
    return this.read(STORAGE_KEYS.reps, 'reps', repsSchema)
  }

  async listCategories(): Promise<Category[]> {
    return this.read(STORAGE_KEYS.categories, 'categories', categoriesSchema)
  }
}
