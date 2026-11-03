import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { projectService } from '../../services/projectService'
import type { Project } from '../../types'

export const ProjectsShowcaseSection: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([])

  useEffect(() => {
    projectService.getProjects().then((items) => {
      setProjects(items.filter((project) => project.status !== 'archived'))
    }).catch((error: unknown) => {
      console.error('Unable to load homepage projects:', error)
    })
  }, [])

  const featuredProject = projects.find((project) => project.slug === 'optimax-enterprise-erp')
    ?? projects.find((project) => project.featured)
    ?? projects[0]
  const secondaryProjects = projects
    .filter((project) => project.id !== featuredProject?.id)
    .slice(0, 3)

  if (!featuredProject) return null

  return (
    <section className="border-b border-white/[0.07] bg-[#11143C] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[680px]">
            <h2 className="text-[2.4rem] font-bold leading-[1.02] tracking-[-0.055em] text-[#F0F4FF] sm:text-[3.25rem]">
              What we&apos;ve built.
            </h2>
            <p className="mt-4 max-w-[590px] text-[1rem] leading-[1.8] text-[#8BA4C8]">
              Explore the platforms, products and digital systems we&apos;ve designed and delivered.
            </p>
          </div>
          <Link
            to="/projects"
            className="group inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-[#FDBA74] transition-colors hover:text-white"
          >
            Explore all projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <article className="overflow-hidden rounded-[16px] border border-white/[0.1] bg-white/[0.035] shadow-[0_16px_50px_rgba(0,0,0,0.22)]">
          <Link
            to={`/projects/${featuredProject.slug}`}
            aria-label={`View ${featuredProject.name} project`}
            className="group grid focus-visible:outline-offset-[-4px] lg:grid-cols-[1.15fr_0.85fr]"
          >
            <div className="relative min-h-[280px] overflow-hidden bg-[#102A43] sm:min-h-[380px]">
              <img
                src={featuredProject.image}
                alt={`${featuredProject.name} project`}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071A2E]/75 via-transparent to-[#071A2E]/10" />
              <div className="absolute left-5 top-5 flex flex-wrap gap-2 sm:left-7 sm:top-7">
                <span className="rounded-full bg-[#F28C28] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#102A43]">
                  Featured project
                </span>
                <span className="rounded-full border border-white/30 bg-[#102A43]/45 px-3 py-1 text-[10px] font-semibold capitalize text-white backdrop-blur-sm">
                  {featuredProject.status}
                </span>
              </div>
              <p className="absolute bottom-6 left-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75 sm:bottom-8 sm:left-8">
                {featuredProject.industry}
              </p>
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#60ABFF]">
                {featuredProject.category}
              </p>
              <h3 className="mt-3 text-[2rem] font-bold leading-[1.06] tracking-[-0.045em] text-[#F0F4FF] transition-colors group-hover:text-[#FDBA74] sm:text-[2.65rem]">
                OPTIMAX
              </h3>
              <p className="mt-2 text-lg font-medium tracking-[-0.02em] text-[#C8D8F0]">
                Your business. Connected.
              </p>
              <p className="mt-5 max-w-[520px] text-[0.95rem] leading-[1.8] text-[#8BA4C8]">
                {featuredProject.description}
              </p>
              {featuredProject.technologies.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {featuredProject.technologies.slice(0, 4).map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[#8BA4C8]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              )}
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#FDBA74]">
                View Project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          {(featuredProject.liveUrl || featuredProject.demoUrl || featuredProject.githubUrl || featuredProject.documentationUrl || featuredProject.caseStudySlug) && (
            <div className="flex flex-wrap gap-x-6 gap-y-3 border-t border-white/[0.08] bg-white/[0.025] px-6 py-4 sm:px-8">
              {featuredProject.liveUrl && (
                <a href={featuredProject.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FDBA74] hover:text-white">
                  Live Site <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {featuredProject.demoUrl && (
                <a href={featuredProject.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8BA4C8] hover:text-white">
                  View Demo <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {featuredProject.githubUrl && (
                <a href={featuredProject.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8BA4C8] hover:text-white">
                  GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {featuredProject.documentationUrl && (
                <a href={featuredProject.documentationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8BA4C8] hover:text-white">
                  Documentation <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {featuredProject.caseStudySlug && (
                <Link to={`/case-studies/${featuredProject.caseStudySlug}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8BA4C8] hover:text-white">
                  Case Study <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          )}
        </article>

        {secondaryProjects.length > 0 && (
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {secondaryProjects.map((project) => (
              <article
                key={project.id}
                className="dark-card group overflow-hidden transition-all duration-300 hover:-translate-y-1"
              >
                <Link to={`/projects/${project.slug}`} className="block">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#11143C]">
                    <img
                      src={project.image}
                      alt={`${project.name} project`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#11143C]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#F0F4FF] backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#60ABFF]">
                      {project.industry}
                    </p>
                    <h3 className="mt-2 text-[1.15rem] font-bold leading-snug tracking-[-0.025em] text-[#F0F4FF]">
                      {project.name}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[0.85rem] leading-[1.7] text-[#8BA4C8]">
                      {project.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[0.8125rem] font-bold text-[#FDBA74]">
                      View Project <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
                {(project.liveUrl || project.demoUrl || project.githubUrl) && (
                  <div className="flex gap-4 border-t border-white/[0.08] px-5 py-3 sm:px-6">
                    {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-[11px] font-semibold text-[#8BA4C8] hover:text-[#FDBA74]">Live Site ↗</a>}
                    {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="text-[11px] font-semibold text-[#8BA4C8] hover:text-[#FDBA74]">Demo ↗</a>}
                    {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-[11px] font-semibold text-[#8BA4C8] hover:text-[#FDBA74]">GitHub ↗</a>}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default ProjectsShowcaseSection
