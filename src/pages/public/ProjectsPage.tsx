import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Search } from 'lucide-react'
import { SEO } from '../../components/ui/SEO'
import { projectService } from '../../services/projectService'
import type { Project } from '../../types'

export const ProjectsPage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    let active = true
    projectService.getProjects()
      .then((items) => {
        if (active) setProjects(items.filter((project) => project.status !== 'archived'))
      })
      .catch((error: unknown) => {
        console.error('Unable to load projects:', error)
        if (active) setLoadError('Projects could not be loaded. Please try again later.')
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })
    return () => { active = false }
  }, [])

  const categories = useMemo(
    () => ['all', ...new Set(projects.map((project) => project.category).filter(Boolean))],
    [projects],
  )

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return projects.filter((project) => {
      const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory
      const searchableText = [
        project.name,
        project.description,
        project.industry,
        project.category,
        ...project.technologies,
      ].join(' ').toLowerCase()
      return matchesCategory && (!query || searchableText.includes(query))
    })
  }, [projects, searchQuery, selectedCategory])

  return (
    <div className="dark-page">
      <SEO
        title="What we've built | Projects & Products"
        description="Explore the platforms, products and digital systems designed and delivered by Centrifuge Group."
      />

      <section className="dark-section-hero pb-16 pt-32 sm:pb-20 sm:pt-36">
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <h1 className="mt-5 max-w-3xl text-[2.75rem] font-bold leading-[1.02] tracking-[-0.055em] text-[#F0F4FF] sm:text-[4.25rem]">
            What we&apos;ve built.
          </h1>
          <p className="mt-5 max-w-[620px] text-[1rem] leading-[1.8] text-[#8BA4C8] sm:text-[1.1rem]">
            Explore the platforms, products and digital systems we&apos;ve designed and delivered.
          </p>
        </div>
      </section>

      <section className="dark-section-b py-10 sm:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col gap-5 border-b border-white/[0.09] pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-wrap gap-2" aria-label="Filter projects by category">
              {categories.map((category) => {
                const active = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={`dark-pill min-h-10 rounded-full px-4 ${active ? 'is-active' : ''}`}
                  >
                    {category === 'all' ? 'All projects' : category}
                  </button>
                )
              })}
            </div>
            <label className="relative block w-full lg:max-w-[300px]">
              <span className="sr-only">Search projects</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8BA4C8]" />
              <input
                type="search"
                placeholder="Search projects"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="dark-input h-11 rounded-full pl-11 pr-4"
              />
            </label>
          </div>

          {isLoading ? (
            <div className="py-20 text-center text-sm text-[#8BA4C8]" aria-live="polite">
              Loading projects...
            </div>
          ) : loadError ? (
            <div role="alert" className="dark-card p-8 text-center text-sm text-red-200">
              {loadError}
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="dark-card px-6 py-16 text-center">
              <p className="text-lg font-semibold text-[#F0F4FF]">No projects found</p>
              <p className="mt-2 text-sm text-[#8BA4C8]">Try another search or category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="dark-card group overflow-hidden transition-all duration-300 hover:-translate-y-1"
                >
                  <Link to={`/projects/${project.slug}`} className="group grid h-full">
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#11143C]">
                      <img
                        src={project.image}
                        alt={`${project.name} project`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A2A]/65 to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#11143C]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#F0F4FF] backdrop-blur-sm">
                        {project.category}
                      </span>
                      <span className="absolute bottom-4 right-4 rounded-full border border-white/20 bg-[#11143C]/75 px-3 py-1 text-[10px] font-semibold capitalize text-[#F0F4FF] backdrop-blur-sm">
                        {project.status}
                      </span>
                    </div>
                    <div className="flex h-full flex-col p-5 sm:p-6">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#60ABFF]">
                        {project.industry}
                      </p>
                      <h2 className="mt-2 text-lg font-bold leading-snug tracking-[-0.03em] text-[#F0F4FF] transition-colors group-hover:text-[#FDBA74]">
                        {project.name}
                      </h2>
                      <p className="mt-3 line-clamp-3 flex-1 text-[0.86rem] leading-[1.75] text-[#8BA4C8]">
                        {project.description}
                      </p>
                      {project.technologies.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.technologies.slice(0, 3).map((technology) => (
                            <span key={technology} className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1 text-[10px] font-medium text-[#8BA4C8]">
                              {technology}
                            </span>
                          ))}
                        </div>
                      )}
                      <span className="mt-6 inline-flex items-center gap-2 text-[0.8125rem] font-bold text-[#FDBA74]">
                        View Project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                  {(project.liveUrl || project.demoUrl || project.githubUrl || project.caseStudySlug) && (
                    <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-white/[0.08] bg-white/[0.025] px-5 py-3 sm:px-6">
                      {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8BA4C8] hover:text-[#FDBA74]">Live Site <ArrowUpRight className="h-3 w-3" /></a>}
                      {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8BA4C8] hover:text-[#FDBA74]">View Demo <ArrowUpRight className="h-3 w-3" /></a>}
                      {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8BA4C8] hover:text-[#FDBA74]">GitHub <ArrowUpRight className="h-3 w-3" /></a>}
                      {project.caseStudySlug && <Link to={`/case-studies/${project.caseStudySlug}`} className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8BA4C8] hover:text-[#FDBA74]">Case Study <ArrowRight className="h-3 w-3" /></Link>}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default ProjectsPage
