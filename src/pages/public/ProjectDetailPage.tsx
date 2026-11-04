import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { SEO } from '../../components/ui/SEO'
import { projectService } from '../../services/projectService'
import type { Project } from '../../types'

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const [project, setProject] = useState<Project | null>(null)
  const [relatedProjects, setRelatedProjects] = useState<Project[]>([])
  const [loadedSlug, setLoadedSlug] = useState<string | null>(null)
  const [loadError, setLoadError] = useState<{ slug: string; message: string } | null>(null)

  useEffect(() => {
    let active = true
    if (!slug) return

    Promise.all([projectService.getProjectBySlug(slug), projectService.getProjects()])
      .then(([selected, allProjects]) => {
        if (!active) return
        setLoadError(null)
        const visibleProject = selected?.status === 'archived' ? null : selected
        setProject(visibleProject)
        setRelatedProjects(
          allProjects
            .filter((item) => item.status !== 'archived' && item.slug !== slug)
            .sort((a, b) => Number(b.category === visibleProject?.category) - Number(a.category === visibleProject?.category))
            .slice(0, 3),
        )
      })
      .catch((error: unknown) => {
        console.error('Unable to load project details:', error)
        if (active) setLoadError({ slug, message: 'Project details could not be loaded. Please try again later.' })
      })
      .finally(() => {
        if (active) setLoadedSlug(slug)
      })

    return () => { active = false }
  }, [slug])

  const isLoading = loadedSlug !== slug
  const currentLoadError = loadError && loadError.slug === slug ? loadError.message : ''

  if (!slug) {
    return (
      <div className="dark-page px-4 py-28 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-[#F0F4FF]">Project not found</h1>
        <Link to="/projects" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#F28C28] px-5 py-3 text-sm font-semibold text-[#102A43] hover:bg-[#FDBA74]">
          <ArrowLeft className="h-4 w-4" /> Back to projects
        </Link>
      </div>
    )
  }

  if (isLoading) {
    return <div className="dark-page px-4 py-32 text-center text-sm font-medium text-[#8BA4C8]" aria-live="polite">Loading project...</div>
  }

  if (currentLoadError || !project) {
    return (
      <div className="dark-page px-4 py-28 text-center">
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#F0F4FF]">
          {currentLoadError ? 'Something went wrong' : 'Project not found'}
        </h1>
        <p role={currentLoadError ? 'alert' : undefined} className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#8BA4C8]">
          {currentLoadError || 'This project is unavailable or has been archived.'}
        </p>
        <Link to="/projects" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#F28C28] px-5 py-3 text-sm font-semibold text-[#102A43] hover:bg-[#FDBA74]">
          <ArrowLeft className="h-4 w-4" /> Back to projects
        </Link>
      </div>
    )
  }

  const screenshots = (project.screenshots ?? []).filter(Boolean)

  return (
    <div className="dark-page">
      <SEO title={`${project.name} | Projects & Products`} description={project.description} />

      <section className="dark-section-hero pb-12 pt-28 sm:pb-16 sm:pt-36">
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-medium text-[#8BA4C8] transition hover:text-[#FDBA74]">
            <ArrowLeft className="h-4 w-4" /> All projects
          </Link>
          <div className="mt-10 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-[#F0F4FF]">{project.category}</span>
            <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium text-[#8BA4C8]">{project.industry}</span>
            <span className="rounded-full border border-[#F28C28]/30 bg-[#F28C28]/10 px-3 py-1 text-[11px] font-medium capitalize text-[#FDBA74]">{project.status}</span>
          </div>
          <h1 className="mt-5 max-w-4xl text-[2.6rem] font-bold leading-[1.04] tracking-[-0.05em] sm:text-[4rem]">{project.name}</h1>
          <p className="mt-5 max-w-3xl text-[1rem] leading-[1.8] text-[#8BA4C8] sm:text-lg">{project.description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#F28C28] px-5 text-sm font-bold text-[#102A43] transition hover:bg-[#FDBA74]">
                Visit Live Project <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {project.caseStudySlug && (
              <Link to={`/case-studies/${project.caseStudySlug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold text-[#F0F4FF] transition hover:border-[#F28C28]/50 hover:text-[#FDBA74]">
                View Case Study <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold text-[#F0F4FF] transition hover:border-[#F28C28]/50 hover:text-[#FDBA74]">
                View Demo <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold text-[#F0F4FF] transition hover:border-[#F28C28]/50 hover:text-[#FDBA74]">
                GitHub <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {project.documentationUrl && (
              <a href={project.documentationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold text-[#F0F4FF] transition hover:border-[#F28C28]/50 hover:text-[#FDBA74]">
                Documentation <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="dark-section-b py-10 sm:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[16px] border border-white/[0.1] bg-[#11143C] shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
            <img src={project.image} alt={`${project.name} project`} className="max-h-[620px] min-h-[280px] w-full object-cover" />
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="space-y-6">
              {project.overview && (
                <section className="dark-card p-6 sm:p-8">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#60ABFF]">Overview</p>
                  <p className="mt-3 text-[0.95rem] leading-[1.85] text-[#8BA4C8]">{project.overview}</p>
                </section>
              )}
              {project.challenge && (
                <section className="dark-card p-6 sm:p-8">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#60ABFF]">Business challenge</p>
                  <p className="mt-3 text-[0.95rem] leading-[1.85] text-[#8BA4C8]">{project.challenge}</p>
                </section>
              )}
              {project.solution && (
                <section className="dark-card p-6 sm:p-8">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#60ABFF]">Solution</p>
                  <p className="mt-3 text-[0.95rem] leading-[1.85] text-[#8BA4C8]">{project.solution}</p>
                </section>
              )}
              {project.capabilities && project.capabilities.length > 0 && (
                <section className="dark-card p-6 sm:p-8">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#60ABFF]">Key capabilities</p>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {project.capabilities.map((capability) => (
                      <li key={capability} className="flex items-start gap-3 text-sm leading-6 text-[#8BA4C8]">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#F28C28]" /> {capability}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {project.results && project.results.length > 0 && (
                <section className="dark-card p-6 sm:p-8">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#60ABFF]">Results</p>
                  <ul className="mt-5 space-y-3">
                    {project.results.map((result) => (
                      <li key={result} className="flex items-start gap-3 text-sm leading-6 text-[#8BA4C8]">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#F28C28]" /> {result}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <aside className="space-y-5">
              <section className="dark-card p-6">
                <h2 className="text-sm font-bold text-[#F0F4FF]">Project details</h2>
                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex justify-between gap-4 border-b border-white/[0.08] pb-3">
                    <dt className="text-[#8BA4C8]">Industry</dt><dd className="text-right font-semibold text-[#F0F4FF]">{project.industry}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/[0.08] pb-3">
                    <dt className="text-[#8BA4C8]">Category</dt><dd className="text-right font-semibold text-[#F0F4FF]">{project.category}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#8BA4C8]">Status</dt><dd className="text-right font-semibold capitalize text-[#FDBA74]">{project.status}</dd>
                  </div>
                </dl>
                {project.technologies.length > 0 && (
                  <div className="mt-6 border-t border-white/[0.08] pt-5">
                    <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#8BA4C8]">Technology</h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span key={technology} className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-[#8BA4C8]">{technology}</span>
                      ))}
                    </div>
                  </div>
                )}
              </section>
              <section className="rounded-[12px] border border-[#F28C28]/20 bg-[#F28C28]/[0.08] p-6">
                <h2 className="text-base font-bold tracking-tight text-[#F0F4FF]">Have a similar challenge?</h2>
                <p className="mt-2 text-sm leading-6 text-[#8BA4C8]">Talk with our team about a digital solution for your organization.</p>
                <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#FDBA74] hover:text-white">
                  Talk to our team <ArrowRight className="h-4 w-4" />
                </Link>
              </section>
            </aside>
          </div>

          {screenshots.length > 0 && (
            <section className="mt-14">
              <div className="mb-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#60ABFF]">Gallery</p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F0F4FF]">Product screenshots</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {screenshots.map((screenshot, index) => (
                  <img key={`${screenshot}-${index}`} src={screenshot} alt={`${project.name} screenshot ${index + 1}`} loading="lazy" className="aspect-[16/10] w-full rounded-[12px] border border-white/[0.1] bg-[#11143C] object-cover" />
                ))}
              </div>
            </section>
          )}

          {relatedProjects.length > 0 && (
            <section className="mt-16 border-t border-white/[0.09] pt-12">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#60ABFF]">More work</p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F0F4FF]">Related projects</h2>
                </div>
                <Link to="/projects" className="hidden items-center gap-2 text-sm font-semibold text-[#FDBA74] sm:inline-flex">
                  All projects <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid gap-5 md:grid-cols-3">
                {relatedProjects.map((related) => (
                  <Link key={related.id} to={`/projects/${related.slug}`} className="dark-card group overflow-hidden transition hover:-translate-y-1">
                    <div className="aspect-[16/10] overflow-hidden bg-[#11143C]">
                      <img src={related.image} alt={`${related.name} project`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="p-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#60ABFF]">{related.category}</p>
                      <h3 className="mt-2 font-bold leading-snug text-[#F0F4FF]">{related.name}</h3>
                      <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#FDBA74]">View project <ArrowRight className="h-3.5 w-3.5" /></span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </section>
    </div>
  )
}

export default ProjectDetailPage
