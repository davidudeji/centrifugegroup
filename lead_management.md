# SPEC: Lead Management Dashboard (v1)

Status: Draft v1 | Stack: React + TypeScript, no database | Host: existing Centrifuge Group dashboard


## 2. Goal

An internal dashboard for managing website enquiries so the sales team can:

- See incoming enquiries
- Categorize leads by product or service
- Assign leads to sales reps
- Track follow-ups
<!-- - Update lead status -->
- View lead conversion statistics

Success = a rep can open the dashboard, see what needs action today, work a lead from New to Won/Lost, and a manager can see how the pipeline performs.

---

## 3. Scope

### In scope (v1)
- Lead list, detail, follow-ups, stats screens
- Manual lead entry, JSON/CSV import, CSV export
- localStorage persistence behind a repository interface
- UI-level roles (admin, manager, rep)
- Demo seed data (development only)

### Out of scope (v1)
- Any database or backend
- Automatic intake from public website forms (a staff browser cannot receive them without a backend)
- Email/SMS sending, calendar sync, push notifications
- Real authentication or server-side authorization (reuse the existing dashboard auth only to identify the current user)
- Storing real client data (see Risks)

---

## 4. Users and permissions (UI-only)

| Role | Can see | Can do |
|---|---|---|
| rep | Own assigned leads and follow-ups | Update status, add notes, schedule follow-ups on own leads |
| manager | All leads | Everything a rep can, plus assign/reassign, view all stats, import/export |
| admin | All leads | Everything, plus manage categories and reps |

Add a code comment where roles are enforced: "UI-only; not a security boundary."

---

## 5. Data model

```ts
type Status = 'new' | 'contacted' | 'qualified' | 'proposal' | 'won' | 'lost'
type Source = 'contact_form' | 'shop' | 'chat' | 'manual' | 'import'

interface Category { id: string; name: string; kind: 'product' | 'service' }

interface Lead {
  id: string
  name: string
  email: string
  phone?: string
  company?: string
  message: string
  source: Source
  categoryId: string
  status: Status
  lostReason?: string          // required when status === 'lost'
  assigneeId?: string
  createdAt: string            // ISO
  updatedAt: string            // ISO
  firstResponseAt?: string     // ISO
}

interface Activity {
  id: string
  leadId: string
  type: 'note' | 'call' | 'email' | 'status' | 'assign'
  text: string
  authorId: string
  at: string                   // ISO
}

interface FollowUp {
  id: string
  leadId: string
  dueAt: string                // ISO
  note: string
  assigneeId: string
  doneAt?: string
}

interface Rep { id: string; name: string; email: string; role: 'admin' | 'manager' | 'rep' }
```

Default categories (editable by admin): Enterprise ERP, Logistics Management, HRHIS, Electronic Hospital Management, Geospatial & Mapping, IoT Solutions, Cloud (OptimaXCloud), Shop / Hardware, Other.

Validation: define Zod schemas for every type in `schema.ts`. All forms and imports must pass through them.

---

## 6. Architecture

### Data layer
```ts
interface LeadRepository {
  listLeads(): Promise<Lead[]>
  getLead(id: string): Promise<Lead | undefined>
  createLead(input: NewLead): Promise<Lead>
  updateLead(id: string, patch: Partial<Lead>): Promise<Lead>
  listActivities(leadId: string): Promise<Activity[]>
  addActivity(a: NewActivity): Promise<Activity>
  listFollowUps(): Promise<FollowUp[]>
  saveFollowUp(f: FollowUp | NewFollowUp): Promise<FollowUp>
  listReps(): Promise<Rep[]>
  listCategories(): Promise<Category[]>
}
```
- `LocalStorageRepository` implements it. Keys: `lms.leads`, `lms.activities`, `lms.followups`, `lms.reps`, `lms.categories`, `lms.schemaVersion`.
- Safe parse: wrap JSON.parse in try/catch, validate with Zod, fall back to empty on failure.
- State management calls ONLY the interface, never localStorage directly.
- A future `ApiRepository` must be swappable with no UI changes.

### Libraries
Use what the repo already has. If nothing exists: Zustand (state), Zod (validation), date-fns (dates), Recharts (charts), React Router (routing). Report any choice you make.

### Folder structure
```
src/features/leads/
  types.ts
  schema.ts
  repository/index.ts
  repository/localStorage.ts
  store.ts
  stats.ts                 // pure functions, unit tested
  seed.ts                  // dev only
  pages/LeadList.tsx
  pages/LeadDetail.tsx
  pages/FollowUps.tsx
  pages/Stats.tsx
  components/StatusBadge.tsx
  components/AssignSelect.tsx
  components/Timeline.tsx
  components/FollowUpForm.tsx
  components/LeadFilters.tsx
```

---

## 7. Functional requirements

Each requirement has an ID and acceptance criteria (AC).

### FR-1 View enquiries
Route `/leads`.
- AC: Table shows name, company, category, status, assignee, source, created date.
- AC: Search matches name, email, company, message.
- AC: Filters: status, category, assignee, date range. Sort by created date and status. Pagination at 20 per page.
- AC: Unactioned leads (status `new`, no assignee) show a "New" badge.
- AC: Reps see only their own leads.

### FR-2 Categorize
- AC: Every lead has exactly one category, set on creation and editable on detail page.
- AC: Category filter and category stats update when categories change.

### FR-3 Assign
- AC: Manager/admin can assign or reassign via dropdown on the detail page and as a bulk action on the list.
- AC: Each assignment creates an `assign` Activity ("Assigned to X by Y").
- AC: After assigning a lead that has no open follow-up, prompt "Set a follow-up?".

### FR-4 Track follow-ups
Route `/follow-ups`.
- AC: Grouped into Overdue, Today, Upcoming. Overdue first.
- AC: One-click "Mark done" sets `doneAt`.
- AC: Sidebar "Leads" item shows a red badge with the overdue count for the current user.
- AC: Follow-ups can be created from the lead detail page with a due date and note.

### FR-5 Update status
- AC: Status dropdown on detail page and list row.
- AC: Every change creates a `status` Activity ("new -> contacted").
- AC: Moving to `lost` requires a reason (dropdown plus optional text); blocked without it.
- AC: Set `firstResponseAt` the first time status leaves `new`, or the first `call`/`email` Activity is logged, whichever is first.
- AC: `updatedAt` updates on every change.

### FR-6 Conversion statistics
Route `/leads/stats`. Pure functions in `stats.ts`.
- AC: Date range filter (7, 30, 90 days, custom).
- AC: Conversion rate = won / (won + lost). Also show won / total leads.
- AC: Leads by category and by source (bar charts).
- AC: Funnel counts per status.
- AC: Median time to first response.
- AC: Per-rep win rate and open lead count.
- AC: Lost reasons breakdown.
- AC: Division by zero shows "—", never NaN or Infinity.
- AC: Reps see only their own numbers; managers/admins see all.

### FR-7 Intake
- AC: "Add lead" form (Zod validated). Duplicate email within 24h shows a warning and requires confirmation.
- AC: Import accepts JSON or CSV. Show a preview, per-row errors, and import only valid rows. Reject duplicate emails within 24h.
- AC: Export CSV of the currently filtered list.

### FR-8 Lead detail
Route `/leads/:id`.
- AC: Shows all lead fields, status, assignee, category, activity timeline (newest first), note box, follow-up list and scheduler.
- AC: Adding a note creates a `note` Activity.

---

## 8. Non-functional requirements

- TypeScript strict, zero `any` without a comment explaining why.
- Every screen has loading, empty and error states.
- Keyboard accessible, visible focus, labels on all inputs, status not conveyed by color alone.
- Responsive down to tablet width; table scrolls horizontally on small screens.
- Match existing dashboard styling and components; do not introduce a new design system.
- No `console.log` left in committed code.
- Dates stored as ISO strings, displayed in the user's local time (Africa/Lagos by default).

---

## 9. Seed data (development only)

- 20 realistic fake leads across all categories, statuses and 4 fake reps (1 admin, 1 manager, 2 reps).
- Include: 2 overdue follow-ups, 2 today, 3 upcoming; 3 lost with different reasons; leads with and without `firstResponseAt`.
- "Reset demo data" button visible only when `import.meta.env.DEV` (or the repo's equivalent) is true.

---

## 10. Edge cases the AI must handle

- Corrupt or missing localStorage data
- Lead assigned to a rep who is later removed (show "Unassigned (former rep)")
- Follow-up due date in the past when created (warn, allow)
- Status moved backwards (allowed, logged)
- Import file with missing columns, extra columns, wrong types, or 1000+ rows
- Stats with zero leads, or only one lead
- Two tabs open at once (listen to the `storage` event and refresh state)

---

## 11. Milestones (one at a time, stop after each)

1. Types, Zod schemas, repository interface, LocalStorageRepository, store, seed data
2. Lead list with search, filters, sort, pagination
3. Lead detail: status, assign, category, notes, activity timeline
4. Follow-ups page, scheduler, sidebar badge
5. `stats.ts` with unit tests first, then Stats page
6. Add lead, import, export CSV
7. Empty/error/loading states, accessibility pass, cleanup

---

## 12. Verification (run after every milestone)

- `tsc --noEmit` passes
- Lint passes
- Unit tests pass (stats functions tested against the seed dataset with hand-calculated expected values)
- Manual check list for the milestone, reported as pass/fail
- Refresh keeps data
- Changing a status logs an Activity and stats update without reload

### Definition of done
- All FR acceptance criteria met
- Swapping in a mock `ApiRepository` requires no UI changes
- No TS or lint errors
- Short README section in the feature folder: how it works, how to swap the repository, known limits

---

## 13. Risks and known limits

- localStorage is editable by anyone with browser access, and roles are UI-only. Do NOT store real client data in v1.
- Data lives in one browser. Clearing site data erases it. Keep the Export CSV button prominent.
- No automatic intake until a backend exists. Next step after v1: implement `ApiRepository` and a public endpoint for the website forms.

---

## 14. Open questions (answer before or during build)

- Exact list of product/service categories to use?
- Who are the real reps and managers, and how does the existing auth identify the current user?
- Lost-reason options (suggested: price, no response, chose competitor, not a fit, other)?
- Target response time for first contact (for a later SLA indicator)?