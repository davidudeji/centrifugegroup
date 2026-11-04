import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Archive, ArrowUpRight, BookOpen, Check, Edit2, Globe, GitBranch,
  ImagePlus, Play, Plus, Search, Star, Trash2, X,
} from 'lucide-react'
import { mockCaseStudies } from '../../data/mockData'
import { projectService } from '../../services/projectService'
import type { Project } from '../../types'

const statusColors: Record<Project['status'], string> = {
  live: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  development: 'border-amber-200 bg-amber-50 text-amber-700',
  archived: 'border-slate-200 bg-slate-100 text-slate-600',
}

const emptyProject = (displayOrder: number): Omit<Project, 'id'> => ({
  slug: '',
  name: '',
  category: '',
  industry: '',
  description: '',
  image: '',
  technologies: [],
  status: 'development',
  featured: false,
  displayOrder,
})

const externalUrlIsValid = (value: string) => {
  if (!value.trim()) return true
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:'
  } catch {
    return false
  }
}

const slugify = (value: string) => value
  .toLowerCase()
  .trim()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')

const inputClass = 'h-11 w-full rounded-lg border border-[#D5E0E8] bg-white px-3 text-sm text-[#102A43] outline-none focus:border-[#0756A5] focus:ring-2 focus:ring-[#0756A5]/15'
const labelClass = 'mb-1.5 block text-xs font-semibold text-[#344054]'

export const AdminProjectsPage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [form, setForm] = useState<Omit<Project, 'id'>>(emptyProject(1))
  const [techInput, setTechInput] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [notice, setNotice] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    let active = true
    projectService.getProjects()
      .then((items) => {
        if (active) setProjects(items)
      })
      .catch((error: unknown) => {
        console.error('Unable to load project records:', error)
        if (active) setErrorMessage('Project records could not be loaded.')
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })
    return () => { active = false }
  }, [])

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase()
    return projects.filter((project) => !query || [
      project.name,
      project.category,
      project.industry,
      project.description,
    ].join(' ').toLowerCase().includes(query))
  }, [projects, search])

  const beginCreate = () => {
    setEditId(null)
    setForm(emptyProject(projects.length + 1))
    setTechInput('')
    setErrorMessage('')
    setShowForm(true)
  }

  const beginEdit = (project: Project) => {
    setEditId(project.id)
    setForm({ ...project, technologies: [...project.technologies] })
    setTechInput('')
    setErrorMessage('')
    setShowForm(true)
  }

  const closeForm = () => {
    setShowForm(false)
    setEditId(null)
    setErrorMessage('')
  }

  const handleSave = async () => {
    const normalizedName = form.name.trim()
    const normalizedSlug = slugify(form.slug || normalizedName)
    if (!normalizedName || !form.category.trim() || !form.industry.trim() || !form.description.trim()) {
      setErrorMessage('Name, category, industry, and description are required.')
      return
    }
    if (!normalizedSlug) {
      setErrorMessage('Enter a valid project name or slug.')
      return
    }
    if (projects.some((project) => project.slug === normalizedSlug && project.id !== editId)) {
      setErrorMessage('That project slug is already in use.')
      return
    }
    const externalUrls = [
      form.liveUrl,
      form.demoUrl,
      form.githubUrl,
      form.documentationUrl,
      ...(form.screenshots ?? []),
    ]
    if (externalUrls.some((url) => !externalUrlIsValid(url ?? ''))) {
      setErrorMessage('Project links must use a valid http:// or https:// URL.')
      return
    }
    if (form.image && !form.image.startsWith('data:image/') && !externalUrlIsValid(form.image)) {
      setErrorMessage('The image URL must use http:// or https://, or upload an image file.')
      return
    }

    setIsSaving(true)
    setErrorMessage('')
    try {
      const normalizedForm = { ...form, name: normalizedName, slug: normalizedSlug }
      if (editId) {
        const updated = await projectService.updateProject(editId, normalizedForm)
        setProjects((current) => current.map((project) => project.id === editId ? updated : project))
        setNotice('Project changes saved.')
      } else {
        const created = await projectService.createProject(normalizedForm)
        setProjects((current) => [...current, created].sort((a, b) => (a.displayOrder ?? 9999) - (b.displayOrder ?? 9999)))
        setNotice('Project created.')
      }
      closeForm()
    } catch (error) {
      console.error('Unable to save project:', error)
      setErrorMessage('Project could not be saved. Check available browser storage and try again.')
    } finally {
      setIsSaving(false)
    }
  }

  const updateProject = async (project: Project, changes: Partial<Project>, successMessage: string) => {
    setErrorMessage('')
    setNotice('')
    try {
      const updated = await projectService.updateProject(project.id, changes)
      setProjects((current) => current
        .map((item) => item.id === project.id ? updated : item)
        .sort((a, b) => (a.displayOrder ?? 9999) - (b.displayOrder ?? 9999)))
      setNotice(successMessage)
    } catch (error) {
      console.error('Unable to update project:', error)
      setErrorMessage('Project could not be updated.')
    }
  }

  const handleDelete = async (project: Project) => {
    if (!window.confirm(`Permanently delete "${project.name}"?`)) return
    setErrorMessage('')
    setNotice('')
    try {
      await projectService.deleteProject(project.id)
      setProjects((current) => current.filter((item) => item.id !== project.id))
      setNotice('Project deleted.')
    } catch (error) {
      console.error('Unable to delete project:', error)
      setErrorMessage('Project could not be deleted.')
    }
  }

  const addTechnology = () => {
    const technology = techInput.trim()
    if (!technology || form.technologies.includes(technology)) return
    setForm((current) => ({ ...current, technologies: [...current.technologies, technology] }))
    setTechInput('')
  }

  const handleImageUpload = (file?: File) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setErrorMessage('Choose an image file.')
      return
    }
    if (file.size > 1_500_000) {
      setErrorMessage('Image files must be 1.5 MB or smaller for browser storage.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result
      if (typeof result === 'string') {
        setForm((current) => ({ ...current, image: result }))
        setErrorMessage('')
      } else {
        setErrorMessage('The selected image could not be read.')
      }
    }
    reader.onerror = () => setErrorMessage('The selected image could not be read.')
    reader.readAsDataURL(file)
  }

  const setListField = (key: 'capabilities' | 'results' | 'screenshots', value: string) => {
    const items = value.split('\n').map((item) => item.trim()).filter(Boolean)
    setForm((current) => ({ ...current, [key]: items }))
  }

  return (
    <div className="space-y-7">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#0756A5]">Content &amp; Showcase</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#102A43]">Projects &amp; Products</h1>
          <p className="mt-1 text-sm text-[#667085]">{projects.length} projects managed in this browser</p>
        </div>
        <button type="button" onClick={beginCreate} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#0756A5] px-4 text-sm font-bold text-white transition hover:bg-[#073B70]">
          <Plus className="h-4 w-4" /> Add project
        </button>
      </header>

      {notice && <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice}</p>}
      {errorMessage && !showForm && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{errorMessage}</p>}

      {showForm && (
        <section className="rounded-2xl border border-[#DCE5ED] bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#0756A5]">{editId ? 'Edit project' : 'New project'}</p>
              <h2 className="mt-1 text-lg font-bold text-[#102A43]">{form.name || 'Project details'}</h2>
            </div>
            <button type="button" onClick={closeForm} aria-label="Close form" className="rounded-full p-2 text-[#667085] hover:bg-[#F1F5F9] hover:text-[#102A43]"><X className="h-4 w-4" /></button>
          </div>

          {errorMessage && <p role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{errorMessage}</p>}

          <div className="grid gap-5 md:grid-cols-2">
            <label><span className={labelClass}>Project name *</span><input className={inputClass} value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value, slug: current.slug || slugify(event.target.value) }))} /></label>
            <label><span className={labelClass}>Slug *</span><input className={inputClass} value={form.slug} onChange={(event) => setForm((current) => ({ ...current, slug: slugify(event.target.value) }))} /></label>
            <label><span className={labelClass}>Category *</span><input className={inputClass} value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))} placeholder="e.g. Enterprise ERP" /></label>
            <label><span className={labelClass}>Industry *</span><input className={inputClass} value={form.industry} onChange={(event) => setForm((current) => ({ ...current, industry: event.target.value }))} placeholder="e.g. Healthcare" /></label>
            <label className="md:col-span-2"><span className={labelClass}>Short description *</span><textarea className={`${inputClass} h-24 resize-y py-3`} value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} /></label>

            <div className="md:col-span-2">
              <span className={labelClass}>Project image</span>
              <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
                <input className={inputClass} value={form.image.startsWith('data:image/') ? '' : form.image} onChange={(event) => setForm((current) => ({ ...current, image: event.target.value }))} placeholder="https://... image URL" />
                <label className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D5E0E8] bg-white px-4 text-sm font-semibold text-[#344054] hover:bg-[#F8FAFC]">
                  <ImagePlus className="h-4 w-4" /> Upload image
                  <input type="file" accept="image/*" className="sr-only" onChange={(event) => handleImageUpload(event.target.files?.[0])} />
                </label>
              </div>
              {form.image && <img src={form.image} alt="Project preview" className="mt-3 h-40 w-full rounded-lg border border-[#DCE5ED] object-cover sm:max-w-sm" />}
              <p className="mt-2 text-[11px] text-[#7B8DA0]">Uploaded images are stored in this browser; files must be 1.5 MB or smaller.</p>
            </div>

            <label><span className={labelClass}>Live project URL</span><input type="url" className={inputClass} value={form.liveUrl ?? ''} onChange={(event) => setForm((current) => ({ ...current, liveUrl: event.target.value }))} placeholder="https://..." /></label>
            <label><span className={labelClass}>Demo URL</span><input type="url" className={inputClass} value={form.demoUrl ?? ''} onChange={(event) => setForm((current) => ({ ...current, demoUrl: event.target.value }))} placeholder="https://..." /></label>
            <label><span className={labelClass}>GitHub URL</span><input type="url" className={inputClass} value={form.githubUrl ?? ''} onChange={(event) => setForm((current) => ({ ...current, githubUrl: event.target.value }))} placeholder="https://github.com/..." /></label>
            <label><span className={labelClass}>Documentation URL</span><input type="url" className={inputClass} value={form.documentationUrl ?? ''} onChange={(event) => setForm((current) => ({ ...current, documentationUrl: event.target.value }))} placeholder="https://..." /></label>

            <label><span className={labelClass}>Status</span><select className={inputClass} value={form.status} onChange={(event) => setForm((current) => ({ ...current, status: event.target.value as Project['status'] }))}><option value="live">Live</option><option value="development">In development</option><option value="archived">Archived</option></select></label>
            <label><span className={labelClass}>Display order</span><input type="number" min="1" className={inputClass} value={form.displayOrder ?? ''} onChange={(event) => setForm((current) => ({ ...current, displayOrder: Number(event.target.value) }))} /></label>

            <div className="md:col-span-2">
              <span className={labelClass}>Technologies</span>
              <div className="flex gap-2">
                <input className={inputClass} value={techInput} onChange={(event) => setTechInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); addTechnology() } }} placeholder="Add a technology" />
                <button type="button" onClick={addTechnology} className="rounded-lg border border-[#D5E0E8] px-4 text-sm font-semibold text-[#344054] hover:bg-[#F8FAFC]">Add</button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {form.technologies.map((technology) => (
                  <span key={technology} className="inline-flex items-center gap-2 rounded-full bg-[#E9F2FD] px-3 py-1.5 text-xs font-medium text-[#0756A5]">
                    {technology}
                    <button type="button" aria-label={`Remove ${technology}`} onClick={() => setForm((current) => ({ ...current, technologies: current.technologies.filter((item) => item !== technology) }))}><X className="h-3 w-3" /></button>
                  </span>
                ))}
              </div>
            </div>

            <label className="md:col-span-2"><span className={labelClass}>Link to case study</span><select className={inputClass} value={form.caseStudySlug ?? ''} onChange={(event) => setForm((current) => ({ ...current, caseStudySlug: event.target.value || undefined }))}><option value="">No case study</option>{mockCaseStudies.map((caseStudy) => <option key={caseStudy.id} value={caseStudy.slug}>{caseStudy.title}</option>)}</select></label>
            <label><span className={labelClass}>Overview</span><textarea className={`${inputClass} h-24 resize-y py-3`} value={form.overview ?? ''} onChange={(event) => setForm((current) => ({ ...current, overview: event.target.value }))} /></label>
            <label><span className={labelClass}>Business challenge</span><textarea className={`${inputClass} h-24 resize-y py-3`} value={form.challenge ?? ''} onChange={(event) => setForm((current) => ({ ...current, challenge: event.target.value }))} /></label>
            <label><span className={labelClass}>Solution</span><textarea className={`${inputClass} h-24 resize-y py-3`} value={form.solution ?? ''} onChange={(event) => setForm((current) => ({ ...current, solution: event.target.value }))} /></label>
            <label><span className={labelClass}>Key capabilities (one per line)</span><textarea className={`${inputClass} h-24 resize-y py-3`} value={(form.capabilities ?? []).join('\n')} onChange={(event) => setListField('capabilities', event.target.value)} /></label>
            <label><span className={labelClass}>Verified outcomes (one per line)</span><textarea className={`${inputClass} h-24 resize-y py-3`} value={(form.results ?? []).join('\n')} onChange={(event) => setListField('results', event.target.value)} /></label>
            <label><span className={labelClass}>Screenshot URLs (one per line)</span><textarea className={`${inputClass} h-24 resize-y py-3`} value={(form.screenshots ?? []).join('\n')} onChange={(event) => setListField('screenshots', event.target.value)} /></label>

            <label className="flex min-h-11 items-center gap-3 md:col-span-2">
              <input type="checkbox" checked={form.featured} onChange={(event) => setForm((current) => ({ ...current, featured: event.target.checked }))} className="h-4 w-4 rounded border-[#CBD5E1] accent-[#0756A5]" />
              <span className="text-sm font-semibold text-[#344054]">Feature on the homepage</span>
            </label>
          </div>

          <div className="mt-7 flex flex-wrap gap-3 border-t border-[#E7EDF2] pt-5">
            <button type="button" disabled={isSaving} onClick={handleSave} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#0756A5] px-5 text-sm font-bold text-white disabled:opacity-60">
              <Check className="h-4 w-4" /> {isSaving ? 'Saving...' : editId ? 'Save changes' : 'Create project'}
            </button>
            <button type="button" onClick={closeForm} className="min-h-11 rounded-lg border border-[#D5E0E8] px-5 text-sm font-semibold text-[#526579] hover:bg-[#F8FAFC]">Cancel</button>
          </div>
        </section>
      )}

      <section className="rounded-2xl border border-[#DCE5ED] bg-white p-4 sm:p-5">
        <label className="relative block max-w-sm">
          <span className="sr-only">Search projects</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7B8DA0]" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search projects" className={`${inputClass} pl-10`} />
        </label>
      </section>

      {isLoading ? (
        <p className="py-12 text-center text-sm text-[#667085]">Loading projects...</p>
      ) : filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#C8D5E0] bg-white px-6 py-14 text-center text-sm text-[#667085]">No projects match your search.</div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <article key={project.id} className="overflow-hidden rounded-2xl border border-[#DCE5ED] bg-white shadow-sm">
              <div className="relative aspect-[16/10] bg-[#EAF1F6]">
                {project.image ? <img src={project.image} alt={`${project.name} project`} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-sm text-[#7B8DA0]">No image uploaded</div>}
                <span className={`absolute right-3 top-3 rounded-full border px-3 py-1 text-[10px] font-bold capitalize ${statusColors[project.status]}`}>{project.status}</span>
                {project.featured && <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#FFF7ED] px-3 py-1 text-[10px] font-bold text-[#9A4D0B]"><Star className="h-3 w-3" /> Featured</span>}
              </div>
              <div className="space-y-4 p-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0756A5]">{project.category} <span className="px-1 text-[#A0AEC0]">/</span> {project.industry}</p>
                  <h2 className="mt-2 font-bold leading-snug text-[#102A43]">{project.name}</h2>
                  <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#667085]">{project.description}</p>
                </div>
                {project.technologies.length > 0 && <div className="flex flex-wrap gap-1.5">{project.technologies.slice(0, 4).map((technology) => <span key={technology} className="rounded-full bg-[#F1F5F9] px-2.5 py-1 text-[10px] font-medium text-[#526579]">{technology}</span>)}</div>}
                <div className="flex flex-wrap gap-3 text-[11px] font-semibold text-[#526579]">
                  {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#0756A5]"><Globe className="h-3 w-3" /> Live</a>}
                  {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#0756A5]"><Play className="h-3 w-3" /> Demo</a>}
                  {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#0756A5]"><GitBranch className="h-3 w-3" /> GitHub</a>}
                  {project.documentationUrl && <a href={project.documentationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#0756A5]"><BookOpen className="h-3 w-3" /> Docs</a>}
                </div>
                <div className="flex items-center gap-1 border-t border-[#E7EDF2] pt-3">
                  <button type="button" onClick={() => void updateProject(project, { featured: !project.featured }, project.featured ? 'Project removed from homepage features.' : 'Project featured on homepage.')} aria-label={project.featured ? 'Unfeature project' : 'Feature project'} className={`rounded-lg p-2 transition hover:bg-[#FFF7ED] ${project.featured ? 'text-[#D97706]' : 'text-[#7B8DA0] hover:text-[#D97706]'}`}><Star className="h-4 w-4" /></button>
                  <button type="button" onClick={() => beginEdit(project)} aria-label="Edit project" className="rounded-lg p-2 text-[#7B8DA0] hover:bg-[#F1F5F9] hover:text-[#102A43]"><Edit2 className="h-4 w-4" /></button>
                  {project.status !== 'archived' && <button type="button" onClick={() => void updateProject(project, { status: 'archived', featured: false }, 'Project archived.')} aria-label="Archive project" className="rounded-lg p-2 text-[#7B8DA0] hover:bg-[#F1F5F9] hover:text-[#102A43]"><Archive className="h-4 w-4" /></button>}
                  <button type="button" onClick={() => void handleDelete(project)} aria-label="Delete project" className="rounded-lg p-2 text-[#7B8DA0] hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                  <Link to={`/projects/${project.slug}`} target="_blank" rel="noopener noreferrer" aria-label="View public project page" className="ml-auto rounded-lg p-2 text-[#7B8DA0] hover:bg-[#F1F5F9] hover:text-[#0756A5]"><ArrowUpRight className="h-4 w-4" /></Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
      <p className="text-xs leading-5 text-[#7B8DA0]">Project edits are stored in this browser only. Connect a server-side content store before using this admin tool across multiple users or production environments.</p>
    </div>
  )
}

export default AdminProjectsPage
