import { create } from 'zustand'
import { LocalStorageRepository } from './repository/localStorage'
import type { LeadRepository } from './repository'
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

let repository: LeadRepository = new LocalStorageRepository()

interface LeadState {
  leads: Lead[]
  activities: Activity[]
  followUps: FollowUp[]
  reps: Rep[]
  categories: Category[]
  isLoading: boolean
  error: string | null
  load: () => Promise<void>
  getVisibleLeads: (currentUser: Rep, leads?: Lead[]) => Lead[]
  createLead: (input: NewLead) => Promise<Lead>
  updateLead: (id: string, patch: Partial<Lead>) => Promise<Lead>
  updateLeadStatus: (
    id: string,
    status: Lead['status'],
    authorId: string,
    lostReason?: string,
  ) => Promise<Lead>
  listActivities: (leadId: string) => Promise<Activity[]>
  addActivity: (activity: NewActivity) => Promise<Activity>
  saveFollowUp: (followUp: FollowUp | NewFollowUp) => Promise<FollowUp>
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Lead data could not be loaded.'
}

export const useLeadStore = create<LeadState>((set, get) => ({
  leads: [],
  activities: [],
  followUps: [],
  reps: [],
  categories: [],
  isLoading: false,
  error: null,

  load: async () => {
    set({ isLoading: true, error: null })
    try {
      const [leads, followUps, reps, categories] = await Promise.all([
        repository.listLeads(),
        repository.listFollowUps(),
        repository.listReps(),
        repository.listCategories(),
      ])
      const activities = (
        await Promise.all(leads.map((lead) => repository.listActivities(lead.id)))
      ).flat()
      set({ leads, activities, followUps, reps, categories, isLoading: false })
    } catch (error) {
      set({ isLoading: false, error: errorMessage(error) })
      throw error
    }
  },

  getVisibleLeads: (currentUser, leads = get().leads) => {
    // UI-only; not a security boundary.
    return currentUser.role === 'rep'
      ? leads.filter((lead) => lead.assigneeId === currentUser.id)
      : leads
  },

  createLead: async (input) => {
    const lead = await repository.createLead(input)
    set((state) => ({ leads: [lead, ...state.leads], error: null }))
    return lead
  },

  updateLead: async (id, patch) => {
    const lead = await repository.updateLead(id, patch)
    set((state) => ({
      leads: state.leads.map((item) => (item.id === id ? lead : item)),
      error: null,
    }))
    return lead
  },

  updateLeadStatus: async (id, status, authorId, lostReason) => {
    const previousLead = get().leads.find((item) => item.id === id)
    if (!previousLead) throw new Error(`Lead "${id}" was not found.`)
    if (status === 'lost' && !lostReason?.trim()) {
      throw new Error('A lost reason is required.')
    }
    if (previousLead.status === status) return previousLead

    const lead = await repository.updateLead(id, {
      status,
      lostReason: status === 'lost' ? lostReason?.trim() : undefined,
      ...(previousLead.status === 'new' && status !== 'new' && !previousLead.firstResponseAt
        ? { firstResponseAt: new Date().toISOString() }
        : {}),
    })
    set((state) => ({
      leads: state.leads.map((item) => (item.id === id ? lead : item)),
      error: null,
    }))
    const activity = await repository.addActivity({
      leadId: id,
      type: 'status',
      text: `${previousLead.status} -> ${status}`,
      authorId,
    })
    set((state) => ({
      activities: [activity, ...state.activities],
      error: null,
    }))
    return lead
  },

  listActivities: async (leadId) => {
    return repository.listActivities(leadId)
  },

  addActivity: async (input) => {
    const activity = await repository.addActivity(input)
    set((state) => ({
      activities: [activity, ...state.activities],
      error: null,
    }))
    return activity
  },

  saveFollowUp: async (input) => {
    const followUp = await repository.saveFollowUp(input)
    set((state) => ({
      followUps: [
        followUp,
        ...state.followUps.filter((item) => item.id !== followUp.id),
      ],
      error: null,
    }))
    return followUp
  },
}))

export function setLeadRepository(nextRepository: LeadRepository): void {
  repository = nextRepository
  useLeadStore.setState({
    leads: [],
    activities: [],
    followUps: [],
    reps: [],
    categories: [],
    error: null,
  })
}
