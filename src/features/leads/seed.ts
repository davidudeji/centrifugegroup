import type {
  Activity,
  Category,
  FollowUp,
  Lead,
  Rep,
} from './types'

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'enterprise-erp', name: 'Enterprise ERP', kind: 'service' },
  { id: 'logistics-management', name: 'Logistics Management', kind: 'service' },
  { id: 'hrhis', name: 'HRHIS', kind: 'product' },
  {
    id: 'electronic-hospital-management',
    name: 'Electronic Hospital Management',
    kind: 'product',
  },
  { id: 'geospatial-mapping', name: 'Geospatial & Mapping', kind: 'service' },
  { id: 'iot-solutions', name: 'IoT Solutions', kind: 'product' },
  { id: 'optimaxcloud', name: 'Cloud (OptimaXCloud)', kind: 'service' },
  { id: 'shop-hardware', name: 'Shop / Hardware', kind: 'product' },
  { id: 'other', name: 'Other', kind: 'service' },
]

export const DEMO_REPS: Rep[] = [
  {
    id: 'rep-admin',
    name: 'Demo Admin',
    email: 'admin@example.test',
    role: 'admin',
  },
  {
    id: 'rep-manager',
    name: 'Demo Manager',
    email: 'manager@example.test',
    role: 'manager',
  },
  {
    id: 'rep-ada',
    name: 'Ada Okafor',
    email: 'ada@example.test',
    role: 'rep',
  },
  {
    id: 'rep-tunde',
    name: 'Tunde Bello',
    email: 'tunde@example.test',
    role: 'rep',
  },
]

const leadExamples = [
  ['Amara Okoye', 'amara@northstar.example.test', 'Northstar Foods', 'enterprise-erp', 'proposal', 'contact_form', 'rep-ada'],
  ['David Adebayo', 'david@harborline.example.test', 'Harborline Logistics', 'logistics-management', 'qualified', 'contact_form', 'rep-tunde'],
  ['Zara Ibrahim', 'zara@cedarhealth.example.test', 'Cedar Health Network', 'hrhis', 'contacted', 'chat', 'rep-ada'],
  ['Emeka Nnadi', 'emeka@sunvale.example.test', 'Sunvale Medical', 'electronic-hospital-management', 'new', 'contact_form', undefined],
  ['Nneka Eze', 'nneka@atlasfield.example.test', 'Atlas Fieldworks', 'geospatial-mapping', 'won', 'manual', 'rep-tunde'],
  ['Musa Lawal', 'musa@brightgrid.example.test', 'BrightGrid Energy', 'iot-solutions', 'lost', 'contact_form', 'rep-ada', 'price'],
  ['Tomi Adeyemi', 'tomi@bluepeak.example.test', 'Blue Peak Media', 'optimaxcloud', 'new', 'chat', undefined],
  ['Chidi Ofor', 'chidi@oakandiron.example.test', 'Oak & Iron Supply', 'shop-hardware', 'contacted', 'shop', 'rep-tunde'],
  ['Lara Danjuma', 'lara@meridian.example.test', 'Meridian Advisory', 'other', 'qualified', 'manual', 'rep-ada'],
  ['Kola Yusuf', 'kola@ridgeway.example.test', 'Ridgeway Manufacturing', 'enterprise-erp', 'won', 'contact_form', 'rep-tunde'],
  ['Ifeoma Umeh', 'ifeoma@wellroot.example.test', 'Wellroot Clinics', 'electronic-hospital-management', 'proposal', 'contact_form', 'rep-ada'],
  ['Boma Briggs', 'boma@coastway.example.test', 'Coastway Freight', 'logistics-management', 'lost', 'chat', 'rep-tunde', 'chose competitor'],
  ['Seyi Balogun', 'seyi@peoplecraft.example.test', 'PeopleCraft Group', 'hrhis', 'new', 'contact_form', undefined],
  ['Kene Nwosu', 'kene@mapline.example.test', 'Mapline Africa', 'geospatial-mapping', 'contacted', 'manual', 'rep-ada'],
  ['Rita Okoro', 'rita@evergreen.example.test', 'Evergreen Estates', 'iot-solutions', 'qualified', 'contact_form', 'rep-tunde'],
  ['Femi Ajayi', 'femi@cloudworks.example.test', 'CloudWorks Studio', 'optimaxcloud', 'lost', 'contact_form', 'rep-ada', 'not a fit'],
  ['Yewande Cole', 'yewande@openhand.example.test', 'Open Hand Foundation', 'other', 'new', 'chat', undefined],
  ['Ikenna Obi', 'ikenna@northstar.example.test', 'Northstar Foods', 'shop-hardware', 'proposal', 'shop', 'rep-tunde'],
  ['Sade Garba', 'sade@horizoncare.example.test', 'Horizon Care', 'hrhis', 'new', 'manual', undefined],
  ['Kunle Martins', 'kunle@cargolink.example.test', 'CargoLink West', 'logistics-management', 'contacted', 'contact_form', 'rep-ada'],
] as const

function dateAtOffset(now: Date, dayOffset: number, hour: number): string {
  const date = new Date(now)
  date.setDate(date.getDate() + dayOffset)
  date.setHours(hour, 0, 0, 0)
  return date.toISOString()
}

export function createDemoSeed(now = new Date()): {
  leads: Lead[]
  activities: Activity[]
  followUps: FollowUp[]
  reps: Rep[]
} {
  const leads = leadExamples.map((example, index) => {
    const [name, email, company, categoryId, status, source, assigneeId, lostReason] =
      example
    const createdAt = dateAtOffset(now, -((index * 3) % 46), 9 + (index % 8))
    const lead: Lead = {
      id: `demo-lead-${index + 1}`,
      name,
      email,
      company,
      message: `We are reviewing options for ${company}'s ${categoryId.replaceAll('-', ' ')} requirements. Please share a suitable next step.`,
      source,
      categoryId,
      status,
      createdAt,
      updatedAt: dateAtOffset(now, -((index * 3) % 10), 10),
      ...(assigneeId ? { assigneeId } : {}),
      ...(lostReason ? { lostReason } : {}),
      ...((index + 1) % 3 !== 0
        ? { firstResponseAt: dateAtOffset(now, -((index * 3) % 46), 11) }
        : {}),
      ...(index % 4 === 0 ? { phone: `+234 800 555 0${index + 1}` } : {}),
    }
    return lead
  })

  const activities: Activity[] = leads.map((lead, index) => ({
    id: `demo-activity-${index + 1}`,
    leadId: lead.id,
    type: lead.status === 'new' ? 'note' : 'status',
    text:
      lead.status === 'new'
        ? 'Initial enquiry received.'
        : `Lead currently ${lead.status}.`,
    authorId: index % 2 === 0 ? 'rep-ada' : 'rep-tunde',
    at: lead.updatedAt,
  }))

  const followUpAssignments = [
    { leadId: 'demo-lead-2', dayOffset: -2, assigneeId: 'rep-tunde', note: 'Confirm requirements workshop availability.' },
    { leadId: 'demo-lead-3', dayOffset: -1, assigneeId: 'rep-ada', note: 'Share the HRHIS implementation overview.' },
    { leadId: 'demo-lead-1', dayOffset: 0, assigneeId: 'rep-ada', note: 'Review proposal scope with the client.' },
    { leadId: 'demo-lead-4', dayOffset: 0, assigneeId: 'rep-tunde', note: 'Make an initial qualification call.' },
    { leadId: 'demo-lead-7', dayOffset: 2, assigneeId: 'rep-ada', note: 'Discuss cloud migration priorities.' },
    { leadId: 'demo-lead-9', dayOffset: 4, assigneeId: 'rep-ada', note: 'Send the service capability brief.' },
    { leadId: 'demo-lead-13', dayOffset: 6, assigneeId: 'rep-tunde', note: 'Book a discovery conversation.' },
  ]

  const followUps: FollowUp[] = followUpAssignments.map((item, index) => ({
    id: `demo-follow-up-${index + 1}`,
    leadId: item.leadId,
    dueAt: dateAtOffset(now, item.dayOffset, 10),
    assigneeId: item.assigneeId,
    note: item.note,
  }))

  return { leads, activities, followUps, reps: DEMO_REPS }
}
