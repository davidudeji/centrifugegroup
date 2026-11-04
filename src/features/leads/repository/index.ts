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

export interface LeadRepository {
  listLeads(): Promise<Lead[]>
  getLead(id: string): Promise<Lead | undefined>
  createLead(input: NewLead): Promise<Lead>
  updateLead(id: string, patch: Partial<Lead>): Promise<Lead>
  listActivities(leadId: string): Promise<Activity[]>
  addActivity(activity: NewActivity): Promise<Activity>
  listFollowUps(): Promise<FollowUp[]>
  saveFollowUp(followUp: FollowUp | NewFollowUp): Promise<FollowUp>
  listReps(): Promise<Rep[]>
  listCategories(): Promise<Category[]>
}
