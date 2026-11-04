export type Status =
  | 'new'
  | 'contacted'
  | 'qualified'
  | 'proposal'
  | 'won'
  | 'lost'

export type Source = 'contact_form' | 'shop' | 'chat' | 'manual' | 'import'

export interface Category {
  id: string
  name: string
  kind: 'product' | 'service'
}

export interface Lead {
  id: string
  name: string
  email: string
  phone?: string
  company?: string
  message: string
  source: Source
  categoryId: string
  status: Status
  lostReason?: string
  assigneeId?: string
  createdAt: string
  updatedAt: string
  firstResponseAt?: string
}

export interface Activity {
  id: string
  leadId: string
  type: 'note' | 'call' | 'email' | 'status' | 'assign'
  text: string
  authorId: string
  at: string
}

export interface FollowUp {
  id: string
  leadId: string
  dueAt: string
  note: string
  assigneeId: string
  doneAt?: string
}

export interface Rep {
  id: string
  name: string
  email: string
  role: 'admin' | 'manager' | 'rep'
}

export type NewLead = Omit<Lead, 'id' | 'createdAt' | 'updatedAt'> & {
  createdAt?: string
  updatedAt?: string
}

export type NewActivity = Omit<Activity, 'id' | 'at'> & {
  at?: string
}

export type NewFollowUp = Omit<FollowUp, 'id'> & {
  id?: string
}
