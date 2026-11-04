import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDown,
  ArrowUp,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  Target,
  X,
} from 'lucide-react'
import { useAuthStore } from '../../../stores/authStore'
import { Button } from '../../../components/ui/Button'
import { useLeadStore } from '../store'
import { ManualLeadModal } from '../components/ManualLeadModal'
import type { Lead, Rep, Source, Status } from '../types'

const PAGE_SIZE = 20

const STATUS_OPTIONS: Array<{ value: Status; label: string }> = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'qualified', label: 'Qualified' },
  { value: 'proposal', label: 'Proposal' },
  { value: 'won', label: 'Won' },
  { value: 'lost', label: 'Lost' },
]

const STATUS_STYLES: Record<Status, string> = {
  new: 'border-[#B8D7F2] bg-[#EAF3FC] text-[#0756A5]',
  contacted: 'border-[#D5DEE8] bg-[#F5F7FA] text-[#475569]',
  qualified: 'border-[#B6E3D0] bg-[#ECFDF5] text-[#047857]',
  proposal: 'border-[#F5D7AE] bg-[#FFF7ED] text-[#B45309]',
  won: 'border-[#A7D9B6] bg-[#F0FDF4] text-[#15803D]',
  lost: 'border-[#F0B7B7] bg-[#FEF2F2] text-[#B91C1C]',
}

const LOST_REASONS = [
  'price',
  'no response',
  'chose competitor',
  'not a fit',
  'other',
]

type SortField = 'createdAt' | 'status'
type SortDirection = 'asc' | 'desc'

function getRole(userRole: string): Rep['role'] {
  if (userRole === 'super_admin') return 'admin'
  if (userRole === 'store_manager') return 'manager'
  return 'rep'
}

function formatDate(value: string): string {
  return new Date(value).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function sourceLabel(source: Source): string {
  return {
    contact_form: 'Contact form',
    shop: 'Shop',
    chat: 'Chat',
    manual: 'Manual',
    import: 'Import',
  }[source]
}

function compareLeads(a: Lead, b: Lead, field: SortField): number {
  if (field === 'status') {
    const statusOrder = STATUS_OPTIONS.map(({ value }) => value)
    return statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status)
  }
  return a.createdAt.localeCompare(b.createdAt)
}

export function LeadList() {
  const user = useAuthStore((state) => state.user)
  const load = useLeadStore((state) => state.load)
  const allLeads = useLeadStore((state) => state.leads)
  const reps = useLeadStore((state) => state.reps)
  const categories = useLeadStore((state) => state.categories)
  const isLoading = useLeadStore((state) => state.isLoading)
  const loadError = useLeadStore((state) => state.error)
  const getVisibleLeads = useLeadStore((state) => state.getVisibleLeads)
  const updateLeadStatus = useLeadStore((state) => state.updateLeadStatus)

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<Status | 'all'>('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [assigneeFilter, setAssigneeFilter] = useState('all')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [sortField, setSortField] = useState<SortField>('createdAt')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')
  const [page, setPage] = useState(1)
  const [actionError, setActionError] = useState<string | null>(null)
  const [lostLead, setLostLead] = useState<Lead | null>(null)
  const [lostReason, setLostReason] = useState('')
  const [lostReasonNote, setLostReasonNote] = useState('')
  const [savingStatus, setSavingStatus] = useState(false)
  const [isAddLeadOpen, setIsAddLeadOpen] = useState(false)

  useEffect(() => {
    void load().catch(() => undefined)
    const handleStorage = (event: StorageEvent) => {
      if (event.key === null || event.key.startsWith('lms.')) {
        void load().catch(() => undefined)
      }
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [load])

  const currentRep = useMemo<Rep | undefined>(() => {
    if (!user) return undefined
    const knownRep = reps.find(
      (rep) => rep.email.toLowerCase() === user.email.toLowerCase(),
    )
    return {
      id: knownRep?.id ?? user.id,
      name: user.name,
      email: user.email,
      role: getRole(user.role),
    }
  }, [reps, user])

  const visibleLeads = useMemo(
    () => (currentRep ? getVisibleLeads(currentRep, allLeads) : []),
    [currentRep, getVisibleLeads, allLeads],
  )

  const filteredLeads = useMemo(() => {
    const query = search.trim().toLowerCase()
    const results = visibleLeads.filter((lead) => {
      const matchesSearch =
        !query ||
        [lead.name, lead.email, lead.company, lead.message]
          .filter(Boolean)
          .some((value) => value?.toLowerCase().includes(query))
      const matchesStatus = statusFilter === 'all' || lead.status === statusFilter
      const matchesCategory =
        categoryFilter === 'all' || lead.categoryId === categoryFilter
      const matchesAssignee =
        assigneeFilter === 'all' ||
        (assigneeFilter === 'unassigned'
          ? !lead.assigneeId
          : lead.assigneeId === assigneeFilter)
      const createdDate = lead.createdAt.slice(0, 10)
      const matchesFrom = !fromDate || createdDate >= fromDate
      const matchesTo = !toDate || createdDate <= toDate
      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory &&
        matchesAssignee &&
        matchesFrom &&
        matchesTo
      )
    })

    return results.sort((a, b) => {
      const order = compareLeads(a, b, sortField)
      return sortDirection === 'asc' ? order : -order
    })
  }, [
    visibleLeads,
    search,
    statusFilter,
    categoryFilter,
    assigneeFilter,
    fromDate,
    toDate,
    sortField,
    sortDirection,
  ])

  const totalPages = Math.max(1, Math.ceil(filteredLeads.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pagedLeads = filteredLeads.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  )

  const updateFilter = (update: () => void) => {
    update()
    setPage(1)
  }

  const toggleSort = (field: SortField) => {
    setSortDirection((direction) =>
      sortField === field && direction === 'desc' ? 'asc' : 'desc',
    )
    setSortField(field)
    setPage(1)
  }

  const changeStatus = async (lead: Lead, value: string) => {
    const nextStatus = value as Status
    setActionError(null)
    if (nextStatus === lead.status) return
    if (nextStatus === 'lost') {
      setLostLead(lead)
      setLostReason('')
      setLostReasonNote('')
      return
    }
    if (!user) return
    try {
      await updateLeadStatus(lead.id, nextStatus, user.id)
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : 'Could not update lead status.',
      )
    }
  }

  const confirmLost = async () => {
    if (!lostLead || !lostReason || !user) return
    const reason = lostReasonNote.trim()
      ? `${lostReason}: ${lostReasonNote.trim()}`
      : lostReason
    setSavingStatus(true)
    setActionError(null)
    try {
      await updateLeadStatus(lostLead.id, 'lost', user.id, reason)
      setLostLead(null)
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : 'Could not update lead status.',
      )
    } finally {
      setSavingStatus(false)
    }
  }

  const clearFilters = () => {
    setSearch('')
    setStatusFilter('all')
    setCategoryFilter('all')
    setAssigneeFilter('all')
    setFromDate('')
    setToDate('')
    setPage(1)
  }

  const hasFilters =
    !!search ||
    statusFilter !== 'all' ||
    categoryFilter !== 'all' ||
    assigneeFilter !== 'all' ||
    !!fromDate ||
    !!toDate

  const renderSortIcon = (field: SortField) => {
    const Icon = sortField === field && sortDirection === 'asc' ? ArrowUp : ArrowDown
    return <Icon aria-hidden="true" className="ml-1 inline h-3.5 w-3.5" />
  }

  return (
    <div className="space-y-6">
      <header className="relative overflow-hidden rounded-xl border border-[#D7E2EA] bg-white px-6 py-6 sm:px-8">
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-20 h-56 w-56 rounded-full border-[28px] border-[#EAF3FC]"
        />
        <div className="relative flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0756A5]">
              <Target className="h-4 w-4" />
              Sales pipeline
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-[#102A43]">
              Website enquiries
            </h1>
            <p className="mt-1 text-sm text-[#667085]">
              Search, qualify, and move each enquiry to its next step.
            </p>
          </div>
          <div className="relative z-10 flex flex-wrap items-center gap-3">
            <Button
              type="button"
              leftIcon={<Plus aria-hidden="true" className="h-4 w-4" />}
              onClick={() => setIsAddLeadOpen(true)}
            >
              Add lead
            </Button>
            <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#667085]">
                Showing
              </p>
              <p className="mt-0.5 text-xl font-bold tabular-nums text-[#102A43]">
                {filteredLeads.length}
                <span className="ml-1 text-xs font-medium text-[#667085]">
                  / {visibleLeads.length} leads
                </span>
              </p>
            </div>
          </div>
        </div>
      </header>

      <ManualLeadModal
        isOpen={isAddLeadOpen}
        onClose={() => setIsAddLeadOpen(false)}
        onCreated={clearFilters}
        categories={categories}
        reps={reps}
        existingLeads={allLeads}
        currentRep={currentRep}
      />

      {(loadError || actionError) && (
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#F0B7B7] bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]"
          role="alert"
        >
          <span>{actionError ?? loadError}</span>
          {loadError && (
            <button
              type="button"
              onClick={() => void load().catch(() => undefined)}
              className="font-semibold underline underline-offset-2"
            >
              Try again
            </button>
          )}
        </div>
      )}

      <section
        aria-label="Lead filters"
        className="space-y-3 rounded-xl border border-[#E2E8F0] bg-white p-4"
      >
        <div className="flex flex-col gap-3 xl:flex-row">
          <label className="relative min-w-[220px] flex-1">
            <span className="sr-only">Search leads</span>
            <Search
              aria-hidden="true"
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]"
            />
            <input
              type="search"
              value={search}
              onChange={(event) =>
                updateFilter(() => setSearch(event.currentTarget.value))
              }
              placeholder="Search name, email, company, or message"
              className="h-10 w-full rounded-lg border border-[#D5E0E8] bg-[#F8FAFC] pl-9 pr-3 text-sm text-[#102A43] placeholder:text-[#7B8DA0] focus:border-[#0756A5] focus:outline-none focus:ring-2 focus:ring-[#0756A5]/15"
            />
          </label>
          <label>
            <span className="sr-only">Filter by status</span>
            <select
              value={statusFilter}
              onChange={(event) =>
                updateFilter(() =>
                  setStatusFilter(event.currentTarget.value as Status | 'all'),
                )
              }
              className="h-10 w-full min-w-[145px] rounded-lg border border-[#D5E0E8] bg-white px-3 text-sm text-[#344054] focus:border-[#0756A5] focus:outline-none focus:ring-2 focus:ring-[#0756A5]/15"
            >
              <option value="all">All statuses</option>
              {STATUS_OPTIONS.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Filter by category</span>
            <select
              value={categoryFilter}
              onChange={(event) =>
                updateFilter(() => setCategoryFilter(event.currentTarget.value))
              }
              className="h-10 w-full min-w-[175px] rounded-lg border border-[#D5E0E8] bg-white px-3 text-sm text-[#344054] focus:border-[#0756A5] focus:outline-none focus:ring-2 focus:ring-[#0756A5]/15"
            >
              <option value="all">All categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Filter by assignee</span>
            <select
              value={assigneeFilter}
              onChange={(event) =>
                updateFilter(() => setAssigneeFilter(event.currentTarget.value))
              }
              className="h-10 w-full min-w-[155px] rounded-lg border border-[#D5E0E8] bg-white px-3 text-sm text-[#344054] focus:border-[#0756A5] focus:outline-none focus:ring-2 focus:ring-[#0756A5]/15"
            >
              <option value="all">All assignees</option>
              <option value="unassigned">Unassigned</option>
              {reps.map((rep) => (
                <option key={rep.id} value={rep.id}>
                  {rep.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#667085]">
            <CalendarDays aria-hidden="true" className="h-4 w-4" />
            Created
          </span>
          <label className="flex items-center gap-2 text-xs text-[#667085]">
            <span>From</span>
            <input
              aria-label="Created from date"
              type="date"
              value={fromDate}
              max={toDate || undefined}
              onChange={(event) =>
                updateFilter(() => setFromDate(event.currentTarget.value))
              }
              className="h-9 rounded-lg border border-[#D5E0E8] bg-white px-2 text-xs text-[#344054] focus:border-[#0756A5] focus:outline-none focus:ring-2 focus:ring-[#0756A5]/15"
            />
          </label>
          <label className="flex items-center gap-2 text-xs text-[#667085]">
            <span>To</span>
            <input
              aria-label="Created to date"
              type="date"
              value={toDate}
              min={fromDate || undefined}
              onChange={(event) =>
                updateFilter(() => setToDate(event.currentTarget.value))
              }
              className="h-9 rounded-lg border border-[#D5E0E8] bg-white px-2 text-xs text-[#344054] focus:border-[#0756A5] focus:outline-none focus:ring-2 focus:ring-[#0756A5]/15"
            />
          </label>
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[#0756A5] hover:text-[#073B70]"
            >
              <X aria-hidden="true" className="h-3.5 w-3.5" />
              Clear filters
            </button>
          )}
        </div>
      </section>

      <section
        aria-label="Leads"
        className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1040px] text-left text-sm">
            <thead className="border-b border-[#E2E8F0] bg-[#F5F8FC]">
              <tr>
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[#667085]">
                  Lead
                </th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[#667085]">
                  Company
                </th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[#667085]">
                  Category
                </th>
                <th
                  scope="col"
                  aria-sort={
                    sortField === 'status'
                      ? sortDirection === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[#667085]"
                >
                  <button
                    type="button"
                    onClick={() => toggleSort('status')}
                    className="rounded-sm hover:text-[#0756A5] focus-visible:outline-2 focus-visible:outline-[#0756A5]"
                  >
                    Status{renderSortIcon('status')}
                  </button>
                </th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[#667085]">
                  Assignee
                </th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[#667085]">
                  Source
                </th>
                <th scope="col" aria-sort={sortField === 'createdAt' ? (sortDirection === 'asc' ? 'ascending' : 'descending') : 'none'} className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[#667085]">
                  <button
                    type="button"
                    onClick={() => toggleSort('createdAt')}
                    className="rounded-sm hover:text-[#0756A5] focus-visible:outline-2 focus-visible:outline-[#0756A5]"
                  >
                    Created{renderSortIcon('createdAt')}
                  </button>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-14 text-center text-sm text-[#667085]" aria-live="polite">
                    Loading leads…
                  </td>
                </tr>
              ) : pagedLeads.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-14 text-center">
                    <p className="font-semibold text-[#344054]">
                      {hasFilters ? 'No leads match these filters' : 'No leads yet'}
                    </p>
                    <p className="mt-1 text-sm text-[#667085]">
                      {hasFilters
                        ? 'Adjust your search or clear the filters to see more enquiries.'
                        : 'Enquiries added to the sales pipeline will appear here.'}
                    </p>
                  </td>
                </tr>
              ) : (
                pagedLeads.map((lead) => {
                  const category = categories.find(
                    (item) => item.id === lead.categoryId,
                  )
                  const assignee = reps.find(
                    (rep) => rep.id === lead.assigneeId,
                  )
                  return (
                    <tr key={lead.id} className="align-top transition-colors hover:bg-[#F8FAFC]">
                      <td className="max-w-[240px] px-4 py-3.5">
                        <p className="font-semibold text-[#102A43]">{lead.name}</p>
                        <p className="truncate text-xs text-[#667085]">{lead.email}</p>
                        {lead.status === 'new' && !lead.assigneeId && (
                          <span className="mt-1.5 inline-flex rounded border border-[#F5D7AE] bg-[#FFF7ED] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#9A4D0A]">
                            New · Unassigned
                          </span>
                        )}
                      </td>
                      <td className="max-w-[180px] truncate px-4 py-3.5 text-[#344054]">
                        {lead.company || '—'}
                      </td>
                      <td className="px-4 py-3.5 text-[#344054]">
                        {category?.name ?? 'Unknown category'}
                      </td>
                      <td className="px-4 py-3.5">
                        <label className="sr-only" htmlFor={`lead-status-${lead.id}`}>
                          Status for {lead.name}
                        </label>
                        <select
                          id={`lead-status-${lead.id}`}
                          value={lead.status}
                          onChange={(event) =>
                            void changeStatus(lead, event.currentTarget.value)
                          }
                          className={`max-w-[145px] rounded-full border px-2.5 py-1 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0756A5]/25 ${STATUS_STYLES[lead.status]}`}
                        >
                          {STATUS_OPTIONS.map(({ value, label }) => (
                            <option key={value} value={value}>
                              {label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3.5 text-[#344054]">
                        {lead.assigneeId
                          ? assignee?.name ?? 'Unassigned (former rep)'
                          : 'Unassigned'}
                      </td>
                      <td className="px-4 py-3.5 text-[#667085]">
                        {sourceLabel(lead.source)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-[#667085]">
                        {formatDate(lead.createdAt)}
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] px-4 py-3">
          <p className="text-xs text-[#667085]" aria-live="polite">
            {filteredLeads.length === 0
              ? '0 leads'
              : `${(currentPage - 1) * PAGE_SIZE + 1}–${Math.min(
                  currentPage * PAGE_SIZE,
                  filteredLeads.length,
                )} of ${filteredLeads.length} leads`}
          </p>
          <nav aria-label="Lead list pages" className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((value) => Math.max(1, value - 1))}
              disabled={currentPage === 1}
              className="inline-flex h-8 items-center gap-1 rounded-md border border-[#D5E0E8] px-2.5 text-xs font-semibold text-[#344054] hover:bg-[#F5F8FC] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
              Previous
            </button>
            <span className="min-w-[72px] text-center text-xs tabular-nums text-[#667085]">
              Page {currentPage} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() =>
                setPage((value) => Math.min(totalPages, value + 1))
              }
              disabled={currentPage === totalPages}
              className="inline-flex h-8 items-center gap-1 rounded-md border border-[#D5E0E8] px-2.5 text-xs font-semibold text-[#344054] hover:bg-[#F5F8FC] disabled:cursor-not-allowed disabled:opacity-45"
            >
              Next
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </nav>
        </footer>
      </section>

      {lostLead && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#102A43]/45 p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !savingStatus) {
              setLostLead(null)
            }
          }}
        >
          <section
            aria-labelledby="lost-reason-title"
            aria-modal="true"
            className="w-full max-w-md rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-2xl"
            role="dialog"
          >
            <h2 id="lost-reason-title" className="text-lg font-bold text-[#102A43]">
              Why was this lead lost?
            </h2>
            <p className="mt-1 text-sm text-[#667085]">
              Select a reason for {lostLead.name} before saving the status.
            </p>
            <label className="mt-5 block text-xs font-semibold text-[#344054]">
              Lost reason
              <select
                autoFocus
                value={lostReason}
                onChange={(event) => setLostReason(event.currentTarget.value)}
                className="mt-1.5 h-10 w-full rounded-lg border border-[#D5E0E8] bg-white px-3 text-sm focus:border-[#0756A5] focus:outline-none focus:ring-2 focus:ring-[#0756A5]/15"
              >
                <option value="">Choose a reason</option>
                {LOST_REASONS.map((reason) => (
                  <option key={reason} value={reason}>
                    {reason}
                  </option>
                ))}
              </select>
            </label>
            <label className="mt-4 block text-xs font-semibold text-[#344054]">
              Additional context <span className="font-normal text-[#667085]">(optional)</span>
              <textarea
                value={lostReasonNote}
                onChange={(event) => setLostReasonNote(event.currentTarget.value)}
                rows={3}
                className="mt-1.5 w-full resize-y rounded-lg border border-[#D5E0E8] bg-white px-3 py-2 text-sm focus:border-[#0756A5] focus:outline-none focus:ring-2 focus:ring-[#0756A5]/15"
              />
            </label>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                disabled={savingStatus}
                onClick={() => setLostLead(null)}
                className="h-9 rounded-lg border border-[#D5E0E8] px-3 text-sm font-semibold text-[#344054] hover:bg-[#F5F8FC] disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!lostReason || savingStatus}
                onClick={() => void confirmLost()}
                className="h-9 rounded-lg bg-[#B91C1C] px-3 text-sm font-semibold text-white hover:bg-[#991B1B] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {savingStatus ? 'Saving…' : 'Mark as lost'}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
