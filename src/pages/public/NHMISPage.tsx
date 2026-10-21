import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Code2,
  Copy,
  Cpu,
  Database,
  ExternalLink,
  FileCheck,
  FileSpreadsheet,
  Globe2,
  HardDrive,
  Layers,
  Lock,
  Network,
  RefreshCw,
  Server,
  ShieldCheck,
  Users,
  Workflow,
  Zap,
} from 'lucide-react'
import { SEO } from '../../components/ui/SEO'
import { Reveal } from '../../components/ui/Reveal'
import {
  integrationModes,
  mandatoryDocLinks,
  microservicesList,
  nhmisDatasets,
  nhmisNavLinks,
  rbacRoles,
  rootNHMIS,
  verifiedMetrics,
  type NHMISPageKey,
} from '../../data/nhmis'

interface NHMISPageProps {
  page: NHMISPageKey
}

interface PageMetadata {
  title: string
  description: string
  eyebrow: string
  heading: string
  intro: string
}

const pageMeta: Record<NHMISPageKey, PageMetadata> = {
  overview: {
    title: 'NHMIS Integration Platform | Centrifuge Group',
    description:
      'National health data integration middleware connecting electronic medical records (EMR) to DHIS2 for the Federal Ministry of Health, Nigeria.',
    eyebrow: 'NATIONAL HEALTH INFORMATION INFRASTRUCTURE',
    heading: 'Unified health data integration for national HMIS reporting.',
    intro:
      'Developed by Centrifuge Information Technology Ltd on behalf of the Federal Ministry of Health (DHPRS), the NHMIS Integration Platform connects diverse healthcare software and EMR systems directly to the national DHIS2 instance with automated validation, retry resilience, and auditability.',
  },
  'how-it-works': {
    title: 'How It Works — Architecture & Data Flow | NHMIS Integration Platform',
    description:
      'Explore the 8 microservices, RabbitMQ message queues, metadata cache validation, and automated DHIS2 submission workflow.',
    eyebrow: 'ARCHITECTURE & DATA FLOW',
    heading: 'Resilient middleware between clinical systems and DHIS2.',
    intro:
      'Understand how incoming health data passes through secure authentication, live metadata verification, format transformation, asynchronous queuing, and automated retry before landing in the national DHIS2 database.',
  },
  'integration-and-standards': {
    title: 'Integration & Standards — APIs, FHIR R4 & SDKs | NHMIS Platform',
    description:
      'Integration methods for healthcare software: REST/JSON aggregate, HL7 FHIR R4 MeasureReport, CSV bulk upload, offline sync, and SDKs.',
    eyebrow: 'APIS, STANDARDS & INTEGRATION MODES',
    heading: 'Six flexible integration pathways for every clinical environment.',
    intro:
      'Whether your facility runs a modern HL7 FHIR-compliant hospital information system, a lightweight primary care EMR, or an offline clinic tool, the NHMIS platform provides a verified, reliable ingest pathway.',
  },
  'health-data-and-reporting': {
    title: 'Health Data & Reporting — 372 Elements & Quality Rules | NHMIS',
    description:
      'Verified coverage of 372 data elements across 37 report sections for PHC, SHF, and THF facilities in all 36 states and FCT.',
    eyebrow: 'REPORTING CAPABILITIES & DATA QUALITY',
    heading: 'High-integrity aggregate data for national public health decision-making.',
    intro:
      'Supporting the 2026 Monthly Summary Forms across Primary, Secondary, and Tertiary facilities. Live validation ensures only clean, complete, and deduplicated indicator values populate the national registry.',
  },
  'security-governance-deployment': {
    title: 'Security, Governance & Deployment | NHMIS Integration Platform',
    description:
      'Ministry data ownership, role-based access control (RBAC), OAuth2 security, and containerised OCI/Docker deployment.',
    eyebrow: 'TECHNICAL & OPERATIONAL READINESS',
    heading: 'Enterprise security, strict data ownership, and cloud-ready deployment.',
    intro:
      'Built with zero country-specific lock-in. Full OAuth2 RFC 6749 compliance, method-level RBAC, cryptographic webhook signatures, and reproducible container deployment for sovereign health systems.',
  },
  'stakeholders-and-implementation': {
    title: 'Stakeholders & Implementation — Adoption & Onboarding | NHMIS',
    description:
      'Implementation pathways and onboarding roadmaps for Ministries of Health, International Partners, EMR Vendors, and System Integrators.',
    eyebrow: 'ADOPTION, ONBOARDING & PARTNERSHIPS',
    heading: 'Clear implementation pathways for every healthcare stakeholder.',
    intro:
      'From national HMIS directors to clinical software developers and deployment engineers, find the technical prerequisites, onboarding steps, and documentation required for seamless adoption.',
  },
}

export const NHMISPage: React.FC<NHMISPageProps> = ({ page }) => {
  const meta = pageMeta[page]

  return (
    <div className="dark-page min-h-screen bg-[#0B0A26] text-[#E0E7FF] selection:bg-[#059669] selection:text-white">
      <SEO title={meta.title} description={meta.description} />

      {/* Flag accent stripe */}
      <div className="h-1 flex w-full fixed top-0 left-0 right-0 z-50 pointer-events-none" aria-hidden="true">
        <div className="flex-1 bg-[#008751]" />
        <div className="flex-1 bg-white/[0.85]" />
        <div className="flex-1 bg-[#008751]" />
      </div>

      {/* Hero Section */}
      <NHMISHero page={page} />

      {/* Subnavigation Bar */}
      <NHMISSubNav currentPage={page} />

      {/* Page Content Switcher */}
      <main id="nhmis-content" className="relative z-10">
        {page === 'overview' && <OverviewView />}
        {page === 'how-it-works' && <HowItWorksView />}
        {page === 'integration-and-standards' && <IntegrationsView />}
        {page === 'health-data-and-reporting' && <ReportingView />}
        {page === 'security-governance-deployment' && <SecurityView />}
        {page === 'stakeholders-and-implementation' && <StakeholdersView />}
      </main>

      {/* Universal Mandatory Documentation Section */}
      <NHMISDocumentationBanner />

      {/* Contact / Consultation CTA */}
      <NHMISGlobalCTA />
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   SUBNAV BAR
───────────────────────────────────────────────────────────── */
function NHMISSubNav({ currentPage }: { currentPage: NHMISPageKey }) {
  const [docsOpen, setDocsOpen] = useState(false)

  return (
    <div className="sticky top-16 z-30 border-y border-white/[0.08] bg-[#0E0D32]/95 backdrop-blur-md transition-all">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 py-2.5 overflow-x-auto scrollbar-none">
        {/* Brand identity pill */}
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="flex h-2.5 w-2.5 rounded-full bg-[#10B981] ring-4 ring-[#10B981]/20 animate-pulse" aria-hidden="true" />
          <Link
            to={`${rootNHMIS}/`}
            className="font-mono text-xs font-bold uppercase tracking-wider text-white hover:text-[#10B981] transition-colors"
          >
            NHMIS Platform
          </Link>
          <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-emerald-950/70 border border-emerald-500/30 text-emerald-300">
            v1.0
          </span>
        </div>

        {/* Tab links */}
        <nav aria-label="NHMIS Product Pages" className="flex items-center gap-1.5">
          {nhmisNavLinks.map((item) => {
            const isActive = currentPage === item.key
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-[#059669] text-white shadow-sm ring-1 ring-emerald-400/40'
                    : 'text-[#94A3B8] hover:bg-white/[0.06] hover:text-[#F0F4FF]'
                }`}
              >
                {item.label}
              </Link>
            )
          })}

          {/* Quick Docs Dropdown */}
          <div className="relative ml-2 shrink-0">
            <button
              type="button"
              onClick={() => setDocsOpen((prev) => !prev)}
              className="flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-all"
              aria-expanded={docsOpen}
            >
              <BookOpen size={13} aria-hidden="true" />
              <span>Docs Hub</span>
              <span className="text-[10px] text-emerald-400">▾</span>
            </button>

            {docsOpen && (
              <div
                className="absolute right-0 mt-2 w-80 rounded-xl border border-white/[0.12] bg-[#0E0D32] p-3 shadow-2xl backdrop-blur-xl z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                onMouseLeave={() => setDocsOpen(false)}
              >
                <div className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-[#94A3B8]">
                  Official Integration Documentation
                </div>
                <div className="mt-1 space-y-1">
                  {mandatoryDocLinks.map((doc) => (
                    <a
                      key={doc.url}
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-2.5 rounded-lg p-2 text-left text-xs transition-colors hover:bg-white/[0.06]"
                    >
                      <ExternalLink size={14} className="mt-0.5 text-emerald-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                      <div>
                        <div className="font-semibold text-white group-hover:text-emerald-300">
                          {doc.title}
                        </div>
                        <div className="text-[11px] text-[#94A3B8] line-clamp-1">
                          {doc.audience}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   HERO COMPONENT
───────────────────────────────────────────────────────────── */
function NHMISHero({ page }: { page: NHMISPageKey }) {
  const meta = pageMeta[page]

  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-20 bg-gradient-to-b from-[#09081E] via-[#0E0D32] to-[#0B0A26] border-b border-white/[0.06]">
      {/* Background ambient mesh */}
      <div className="absolute top-0 right-1/4 -z-10 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-10 left-10 -z-10 h-80 w-80 rounded-full bg-[#0756A5]/15 blur-[100px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#94A3B8]">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span className="text-white/30">/</span>
          <Link to="/solutions/healthcare" className="hover:text-white transition-colors">Healthcare Systems</Link>
          <span className="text-white/30">/</span>
          <Link to={`${rootNHMIS}/`} className="hover:text-white transition-colors">NHMIS Platform</Link>
          {page !== 'overview' && (
            <>
              <span className="text-white/30">/</span>
              <span className="text-emerald-400 font-medium capitalize">
                {page.replace(/-/g, ' ')}
              </span>
            </>
          )}
        </nav>

        <Reveal className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]" duration={450}>
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/60 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <span>{meta.eyebrow}</span>
            </div>

            <h1 className="text-[32px] sm:text-[46px] font-bold text-[#F0F4FF] tracking-tight leading-[1.16]">
              {meta.heading}
            </h1>

            <p className="text-[16px] text-[#A5B4FC] leading-relaxed max-w-2xl">
              {meta.intro}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to={page === 'overview' ? `${rootNHMIS}/how-it-works/` : `${rootNHMIS}/integration-and-standards/`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#059669] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/30 hover:bg-[#047857] hover:scale-[1.02] transition-all"
              >
                <span>{page === 'overview' ? 'Explore Architecture' : 'View Integration APIs'}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href="https://nhmis.optimaxsuites.com/docs/emr-vendors.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.14] bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white hover:bg-white/[0.08] hover:border-emerald-400/40 transition-all"
              >
                <span>EMR Developer Guide</span>
                <ExternalLink size={14} className="text-emerald-400" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-5 py-3 text-sm font-semibold text-amber-300 hover:bg-amber-500/20 transition-all"
              >
                <span>Consult Informatics Team</span>
              </Link>
            </div>
          </div>

          {/* Right Hero Visual / Status Card */}
          <div className="rounded-2xl border border-white/[0.12] bg-[#0E0D32]/80 p-6 sm:p-7 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-5">
              <div className="flex items-center gap-2.5">
                <span className="h-3 w-3 rounded-full bg-[#10B981]" />
                <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                  National HMIS Gateway · Active
                </span>
              </div>
              <span className="text-[11px] font-mono text-emerald-400">DHIS2 v36-v42</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {verifiedMetrics.slice(0, 6).map((m) => (
                <div key={m.label} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-center">
                  <div className="font-mono text-xl font-extrabold text-emerald-300">{m.value}</div>
                  <div className="mt-1 text-[11px] font-medium text-[#94A3B8] leading-tight">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-lg border border-emerald-500/20 bg-emerald-950/40 p-3 text-xs text-emerald-200/90 leading-relaxed">
              <strong className="block font-semibold text-white mb-0.5">Federal Ministry of Health Mandate:</strong>
              Facilitating direct, automated monthly summary submission across electronic healthcare facilities in 36 states and FCT.
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────
   PAGE 1: OVERVIEW
───────────────────────────────────────────────────────────── */
function OverviewView() {
  return (
    <div className="space-y-20 py-16">
      {/* 1. Problem & National Solution */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            The Health Data Integration Challenge
          </h2>
          <p className="mt-3 text-base text-[#94A3B8] leading-relaxed">
            Prior to the central middleware, electronic health reporting faced critical structural barriers across Nigeria's public and private health facilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-red-500/20 bg-red-950/10 p-6 sm:p-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-red-400 uppercase tracking-wider">
              <span>Historical Challenges</span>
            </div>
            <h3 className="text-xl font-bold text-white">Fragmented, Fragile Point-to-Point Sync</h3>
            <ul className="space-y-3 text-sm text-[#CBD5E1]">
              <li className="flex items-start gap-2.5">
                <span className="text-red-400 mt-0.5 shrink-0">✕</span>
                <span><strong>Inconsistent Data Formats:</strong> Dozens of disparate EMRs formatting payloads differently, triggering DHIS2 import rejections.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-red-400 mt-0.5 shrink-0">✕</span>
                <span><strong>No Network Resilience:</strong> Rural facilities with unstable connectivity suffered dropped submissions without automatic queuing or exponential retry.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-red-400 mt-0.5 shrink-0">✕</span>
                <span><strong>Blind Spots in Reporting:</strong> State HMIS officers lacked real-time visibility into which clinics reported and why errors occurred.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-red-400 mt-0.5 shrink-0">✕</span>
                <span><strong>Double Data Entry:</strong> Clinicians and data clerks forced to transcribe digital records manually onto paper summary forms.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-6 sm:p-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
              <span>The NHMIS Middleware Architecture</span>
            </div>
            <h3 className="text-xl font-bold text-white">Central Gateway, Live Cache &amp; Automated Delivery</h3>
            <ul className="space-y-3 text-sm text-[#CBD5E1]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-400 mt-0.5 shrink-0" />
                <span><strong>One Unified Gateway:</strong> EMRs connect once to a single secure API endpoint rather than implementing DHIS2 internals.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-400 mt-0.5 shrink-0" />
                <span><strong>Pre-Flight Metadata Validation:</strong> Facility UIDs, periods, and data elements validated against live DHIS2 metadata cache before hitting DHIS2.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-400 mt-0.5 shrink-0" />
                <span><strong>Resilient Queue &amp; Retry:</strong> RabbitMQ AMQP message broker guarantees store-and-forward delivery with exponential backoff.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-400 mt-0.5 shrink-0" />
                <span><strong>Cryptographic Auditability:</strong> Timestamp, payload hash, facility code, and DHIS2 response counts preserved for data governance.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Verified Capabilities vs. Scope Limitations */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8 sm:p-10">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
              Evidence Register &amp; Scope Integrity
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
              Verified Platform Scope &amp; Responsibilities
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Accurate technical qualification of what the middleware handles versus what remains under Ministry and EMR custody.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
            <div className="space-y-3">
              <h3 className="font-semibold text-emerald-300 flex items-center gap-2">
                <CheckCircle2 size={16} /> Verified Capabilities
              </h3>
              <p className="text-[#CBD5E1]">
                • Ingestion of aggregate indicator datasets for PHC, SHF, and THF facilities.<br />
                • In-memory caching of DHIS2 metadata (data elements, org units, category combos).<br />
                • Automated transformation of HL7 FHIR R4 MeasureReport bundles and CSV files.<br />
                • Offline store-and-forward batch ingestion with automatic period deduplication.<br />
                • OAuth2 client_credentials token flow and HMAC-SHA256 signed webhooks.<br />
                • Asynchronous retry pipeline with Dead Letter Queue (DLQ) for failed payloads.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-amber-300 flex items-center gap-2">
                <ShieldCheck size={16} /> Data Governance Boundaries
              </h3>
              <p className="text-[#CBD5E1]">
                • <strong>No Clinical Record Storage:</strong> The platform does not store individual patient health records or medical notes; only monthly summary aggregate figures are forwarded.<br />
                • <strong>Exclusive Ministry Ownership:</strong> All data flows to the national DHIS2 managed by DHPRS. Centrifuge Group does not monetize or distribute submitted data.<br />
                • <strong>No Fictional SLAs:</strong> We do not claim 100% real-time guarantees; delivery is robustly resilient via asynchronous queues with exponential backoff.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Four Core Audiences Pathways */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
            Audience Navigation
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
            Tailored Pathways for Every Health Stakeholder
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mandatoryDocLinks.map((doc) => (
            <div
              key={doc.title}
              className="group rounded-xl border border-white/[0.08] bg-[#0E0D32] p-6 hover:border-emerald-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <span className="inline-block rounded-full bg-emerald-950/70 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300 mb-3">
                  {doc.badge}
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                  {doc.title}
                </h3>
                <p className="mt-2 text-xs font-medium text-emerald-400/80">
                  {doc.audience}
                </p>
                <p className="mt-3 text-xs text-[#94A3B8] leading-relaxed">
                  {doc.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06]">
                <a
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-emerald-300 transition-colors"
                >
                  <span>Open Official Guide</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   PAGE 2: HOW IT WORKS (ARCHITECTURE & DATA FLOW)
───────────────────────────────────────────────────────────── */
function HowItWorksView() {
  const [selectedService, setSelectedService] = useState<string>(microservicesList[0].name)

  const activeSvc = microservicesList.find((s) => s.name === selectedService) || microservicesList[0]

  return (
    <div className="space-y-20 py-16">
      {/* 1. Architecture Flow Diagram */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
            System Topology &amp; Sequence
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
            End-to-End Submission Architecture
          </h2>
          <p className="mt-2 text-sm text-[#94A3B8]">
            Incoming data moves through six distinct phases of verification, transformation, queuing, and delivery to the national DHIS2.
          </p>
        </div>

        {/* Responsive Interactive Flow */}
        <div className="rounded-2xl border border-white/[0.1] bg-[#0E0D32] p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
            {[
              { step: '1', title: 'EMR Ingest', desc: 'REST, FHIR R4, CSV or offline sync via Gateway', badge: 'Entry' },
              { step: '2', title: 'OAuth2 Auth', desc: 'Validates JWT client_credentials and RBAC role', badge: 'Security' },
              { step: '3', title: 'Cache Validation', desc: 'OrgUnit & dataElement check against DHIS2 cache', badge: 'Pre-flight' },
              { step: '4', title: 'Transform Engine', desc: 'FHIR MeasureReport / CSV mapped to dataValueSets', badge: 'Pipeline' },
              { step: '5', title: 'RabbitMQ Bus', desc: 'AMQP queues with retry and dead letter routing', badge: 'Resilience' },
              { step: '6', title: 'DHIS2 Ingest', desc: 'Native push to DHIS2 Web API + Webhook dispatch', badge: 'Destination' },
            ].map((st, i) => (
              <div
                key={st.step}
                className="relative rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="h-6 w-6 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-xs flex items-center justify-center font-bold">
                      {st.step}
                    </span>
                    <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-white/[0.05] text-[#94A3B8]">
                      {st.badge}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-white">{st.title}</h4>
                  <p className="mt-1 text-xs text-[#94A3B8] leading-snug">{st.desc}</p>
                </div>
                {i < 5 && (
                  <div className="hidden md:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 text-emerald-400 text-xs">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Queue & Error Details */}
          <div className="mt-8 pt-6 border-t border-white/[0.08] grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs text-[#94A3B8]">
            <div className="rounded-lg bg-white/[0.02] p-4 border border-white/[0.06]">
              <strong className="text-white block text-sm mb-1">RabbitMQ AMQP Exchange</strong>
              Routes submission messages to <code>nhmis.submission.queue</code>, <code>nhmis.transform.queue</code>, and <code>nhmis.notification.queue</code>.
            </div>
            <div className="rounded-lg bg-white/[0.02] p-4 border border-white/[0.06]">
              <strong className="text-white block text-sm mb-1">Exponential Backoff Retry</strong>
              Network timeouts or downstream DHIS2 maintenance trigger automatic retries via <code>nhmis.submission.retry.queue</code> before exhaustion.
            </div>
            <div className="rounded-lg bg-white/[0.02] p-4 border border-white/[0.06]">
              <strong className="text-white block text-sm mb-1">Dead Letter Queue (DLQ)</strong>
              Unrecoverable payloads transition to <code>nhmis.submission.dlq</code> for manual review and reconciliation by DHPRS National Admins.
            </div>
          </div>
        </div>
      </section>

      {/* 2. Microservices Directory */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8">
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
            Domain-Driven Services
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
            The 8 Microservices Engine
          </h2>
          <p className="mt-2 text-sm text-[#94A3B8]">
            Each microservice is purpose-built with isolated concerns, communicating internally through Netflix Eureka service discovery and RabbitMQ.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-6">
          {/* Service Selector List */}
          <div className="space-y-2">
            {microservicesList.map((svc) => {
              const active = svc.name === selectedService
              return (
                <button
                  key={svc.name}
                  type="button"
                  onClick={() => setSelectedService(svc.name)}
                  className={`w-full text-left rounded-xl p-3.5 transition-all flex items-center justify-between border ${
                    active
                      ? 'border-emerald-500/50 bg-emerald-950/30 text-white shadow-md'
                      : 'border-white/[0.06] bg-[#0E0D32] text-[#94A3B8] hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Server size={16} className={active ? 'text-emerald-400' : 'text-[#64748B]'} />
                    <div>
                      <div className="font-mono text-xs font-bold">{svc.name}</div>
                      <div className="text-[11px] text-[#64748B]">{svc.technology}</div>
                    </div>
                  </div>
                  <ChevronRight size={14} className={active ? 'text-emerald-400' : 'text-transparent'} />
                </button>
              )
            })}
          </div>

          {/* Active Service Card Detail */}
          <div className="rounded-2xl border border-emerald-500/30 bg-[#0E0D32] p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
                <div>
                  <h3 className="font-mono text-xl font-bold text-white">{activeSvc.name}</h3>
                  <div className="text-xs text-emerald-400 font-mono mt-1">{activeSvc.technology}</div>
                </div>
                <span className="rounded-full bg-emerald-950/70 border border-emerald-500/30 px-3 py-1 text-xs font-mono text-emerald-300">
                  {activeSvc.portDescription}
                </span>
              </div>

              <div className="space-y-4 text-sm text-[#CBD5E1]">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#94A3B8] mb-1">
                    Core Responsibility
                  </h4>
                  <p className="leading-relaxed">{activeSvc.responsibility}</p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#94A3B8] mb-1">
                    Deployment &amp; Health
                  </h4>
                  <p className="font-mono text-xs text-[#94A3B8] bg-black/40 rounded p-2 border border-white/[0.06]">
                    GET /api/v1/health → 200 OK &#123; status: &quot;UP&quot;, service: &quot;{activeSvc.name}&quot; &#125;
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-[#94A3B8]">
              <span>Spring Boot 3 · Java 21 / OCI Container</span>
              <a
                href="https://nhmis.optimaxsuites.com/docs/system-integrators.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:underline flex items-center gap-1 font-semibold"
              >
                <span>Integrator Reference</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   PAGE 3: INTEGRATION & STANDARDS
───────────────────────────────────────────────────────────── */
function IntegrationsView() {
  const [activeTab, setActiveTab] = useState<string>(integrationModes[0].id)
  const [copied, setCopied] = useState(false)

  const currentMode = integrationModes.find((m) => m.id === activeTab) || integrationModes[0]

  const handleCopy = () => {
    navigator.clipboard.writeText(currentMode.codeSnippet)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-20 py-16">
      {/* 1. Interactive Integration Modes Explorer */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
            Developer Reference &amp; Payload Schemas
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
            Six Verified Ingest Pathways
          </h2>
          <p className="mt-2 text-sm text-[#94A3B8]">
            Select an integration method to view real curl commands, JSON payload structures, and SDK syntax verified against the production gateway.
          </p>
        </div>

        {/* Tab selection buttons */}
        <div className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-4 mb-6">
          {integrationModes.map((mode) => {
            const active = mode.id === activeTab
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setActiveTab(mode.id)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-white/[0.04] text-[#94A3B8] hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                {mode.name}
              </button>
            )
          })}
        </div>

        {/* Mode Detail Container */}
        <div className="rounded-2xl border border-white/[0.1] bg-[#0E0D32] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-[1.1fr_1.3fr] gap-8">
          <div className="space-y-6">
            <div>
              <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-950/70 border border-emerald-500/30 text-emerald-300">
                {currentMode.protocol}
              </span>
              <h3 className="text-xl font-bold text-white mt-2">{currentMode.name}</h3>
              <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">
                {currentMode.summary}
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#94A3B8] block">
                Primary Use Case
              </span>
              <p className="text-xs text-[#CBD5E1]">{currentMode.idealFor}</p>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#94A3B8] block">
                Target Endpoint
              </span>
              <code className="text-xs font-mono text-emerald-300 break-all">
                {currentMode.endpoint}
              </code>
            </div>

            <div className="pt-2">
              <a
                href="https://nhmis.optimaxsuites.com/docs/emr-vendors.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <span>Read complete EMR Vendor specification</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          {/* Code Viewer */}
          <div className="relative rounded-xl border border-white/[0.1] bg-black/60 p-5 font-mono text-xs overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-4">
              <span className="text-[#94A3B8] text-[11px]">{currentMode.language.toUpperCase()}</span>
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center gap-1.5 rounded bg-white/[0.06] hover:bg-white/[0.12] px-2.5 py-1 text-[11px] text-[#CBD5E1] transition-colors"
              >
                <Copy size={12} />
                <span>{copied ? 'Copied!' : 'Copy snippet'}</span>
              </button>
            </div>

            <pre className="overflow-x-auto text-[#E2E8F0] leading-relaxed text-[12px] scrollbar-thin">
              <code>{currentMode.codeSnippet}</code>
            </pre>

            <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between text-[11px] text-[#64748B]">
              <span>Authentication required: Bearer JWT</span>
              <span>OpenAPI 3.0 /swagger-ui</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Error Reference & HTTP Codes */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8">
          <h3 className="text-xl font-bold text-white mb-6">Standard Gateway Error Responses</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[#CBD5E1]">
              <thead className="border-b border-white/[0.1] text-emerald-400 uppercase font-mono tracking-wider">
                <tr>
                  <th className="py-3 px-4">HTTP Status</th>
                  <th className="py-3 px-4">Code</th>
                  <th className="py-3 px-4">Root Cause</th>
                  <th className="py-3 px-4">Recommended Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                <tr>
                  <td className="py-3 px-4 font-mono text-amber-400">400</td>
                  <td className="py-3 px-4 font-mono font-bold">VALIDATION_ERROR</td>
                  <td className="py-3 px-4">Missing mandatory field, invalid period format (YYYYMM), or unmapped element UID</td>
                  <td className="py-3 px-4">Verify facilityCode in DHIS2 hierarchy and ensure period matches historical/current month.</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-mono text-red-400">401</td>
                  <td className="py-3 px-4 font-mono font-bold">UNAUTHORIZED</td>
                  <td className="py-3 px-4">Missing, malformed, or expired JWT bearer token (1-hour TTL)</td>
                  <td className="py-3 px-4">Call <code>POST /api/v1/auth/token</code> with client_credentials to refresh token.</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-mono text-red-400">403</td>
                  <td className="py-3 px-4 font-mono font-bold">FORBIDDEN</td>
                  <td className="py-3 px-4">Attempting to access another EMR vendor&apos;s facilities or submissions</td>
                  <td className="py-3 px-4">Verify that facility is linked to your registered clientId in the portal.</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-mono text-amber-400">404</td>
                  <td className="py-3 px-4 font-mono font-bold">NOT_FOUND</td>
                  <td className="py-3 px-4">Unknown facilityCode or submissionId query</td>
                  <td className="py-3 px-4">Confirm facility code against the national registry.</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-mono text-blue-400">503</td>
                  <td className="py-3 px-4 font-mono font-bold">SERVICE_UNAVAILABLE</td>
                  <td className="py-3 px-4">Downstream DHIS2 maintenance or temporary network timeout</td>
                  <td className="py-3 px-4">Automatic retry is queued. Check webhook callback or polling status endpoint.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   PAGE 4: HEALTH DATA & REPORTING
───────────────────────────────────────────────────────────── */
function ReportingView() {
  return (
    <div className="space-y-20 py-16">
      {/* 1. Three National Monthly Summary Datasets */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
            National Health Reporting Datasets
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
            2026 Monthly Summary Form Coverage
          </h2>
          <p className="mt-2 text-sm text-[#94A3B8]">
            The platform supports all three tiers of Nigeria&apos;s health delivery structure, standardising 372 data elements across 37 report sections.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {nhmisDatasets.map((ds) => (
            <div key={ds.code} className="rounded-2xl border border-white/[0.08] bg-[#0E0D32] p-6 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-950/70 border border-emerald-500/30 text-emerald-300">
                  {ds.reportingFrequency}
                </span>
                <h3 className="text-lg font-bold text-white mt-3">{ds.name}</h3>
                <div className="text-xs font-semibold text-emerald-400 mt-1">{ds.facilityLevel}</div>
                <code className="block text-[11px] font-mono text-[#94A3B8] my-3 bg-black/40 p-2 rounded">
                  {ds.code}
                </code>
                <p className="text-xs text-[#CBD5E1] leading-relaxed">
                  {ds.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06] text-xs text-[#94A3B8]">
                Maps to live DHIS2 dataSet UIDs
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Data Quality Pipeline */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/[0.1] bg-[#0E0D32] p-8 sm:p-10">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
              Verification Engine
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
              Automated Data Quality Assurance Rules
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Before any record touches DHIS2, the middleware runs rigorous structural checks to maintain national indicator integrity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm text-[#CBD5E1]">
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
              <FileCheck size={20} className="text-emerald-400 mb-2" />
              <h4 className="font-bold text-white">Organisation Unit Validation</h4>
              <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">
                The facilityCode must match a registered DHIS2 OrgUnit UID within the national administrative hierarchy (State → LGA → Ward → Facility).
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
              <RefreshCw size={20} className="text-emerald-400 mb-2" />
              <h4 className="font-bold text-white">Period Boundary Rules</h4>
              <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">
                Period must adhere strictly to <code>YYYYMM</code> format. Future reporting periods are rejected automatically to prevent clock skew errors.
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
              <Database size={20} className="text-emerald-400 mb-2" />
              <h4 className="font-bold text-white">Data Element Cache Check</h4>
              <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">
                Each dataElement and categoryOptionCombo is cross-referenced with the local PostgreSQL metadata cache seeded directly from DHIS2.
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
              <Layers size={20} className="text-emerald-400 mb-2" />
              <h4 className="font-bold text-white">Deduplication Guard</h4>
              <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">
                Offline batches and repeat requests are deduplicated by composite key (orgUnit + period + dataSet), protecting against accidental double counts.
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
              <Activity size={20} className="text-emerald-400 mb-2" />
              <h4 className="font-bold text-white">DHIS2 Import Count Auditing</h4>
              <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">
                DHIS2 responses (imported, updated, ignored, deleted) are captured in full and surfaced in the State &amp; LGA analytics dashboards.
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
              <Lock size={20} className="text-emerald-400 mb-2" />
              <h4 className="font-bold text-white">Aggregate vs Clinical Boundary</h4>
              <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">
                Individual patient medical histories and identifiers remain inside the facility EMR; only aggregate statistical counts cross the gateway.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   PAGE 5: SECURITY, GOVERNANCE & DEPLOYMENT
───────────────────────────────────────────────────────────── */
function SecurityView() {
  return (
    <div className="space-y-20 py-16">
      {/* 1. Governance & Data Ownership */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
              Sovereignty &amp; Custody
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Federal Ministry of Health Data Ownership
            </h2>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              All health data submitted through the NHMIS Integration Platform belongs exclusively to the Federal Ministry of Health (DHPRS).
            </p>
            <div className="space-y-3 text-xs text-[#94A3B8]">
              <div className="flex items-start gap-2.5">
                <ShieldCheck size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>No Commercial Intermediation:</strong> Data passes through the middleware directly into the national DHIS2 without sharing or aggregation for commercial purposes.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Vendor Scoping:</strong> EMR vendors are restricted strictly to their own submission statuses; cross-vendor data exposure is physically blocked at the database repository query layer.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Full Revocation Control:</strong> DHPRS administrators can revoke OAuth2 credentials immediately if a facility terminates a vendor agreement.</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.1] bg-[#0E0D32] p-6 sm:p-8 space-y-4">
            <h3 className="text-lg font-bold text-white">Cryptographic Standards</h3>
            <div className="space-y-3 text-xs text-[#CBD5E1]">
              <div className="rounded-lg bg-white/[0.02] p-3 border border-white/[0.06]">
                <strong className="text-white block font-mono">OAuth2 (RFC 6749) client_credentials</strong>
                HS256 signed JWT Bearer tokens with 1-hour expiration and secret rotation.
              </div>
              <div className="rounded-lg bg-white/[0.02] p-3 border border-white/[0.06]">
                <strong className="text-white block font-mono">HMAC-SHA256 Webhook Signatures</strong>
                Outbound callbacks signed with <code>X-NHMIS-Signature</code>. Constant-time comparison prevents timing attacks.
              </div>
              <div className="rounded-lg bg-white/[0.02] p-3 border border-white/[0.06]">
                <strong className="text-white block font-mono">TLS 1.3 In-Flight Encryption</strong>
                Mandatory HTTPS enforcement on external gateways with modern cipher suites.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. RBAC Model */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0E0D32] p-8">
          <div className="max-w-3xl mb-6">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
              Method-Level Authorization
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-1">
              Role-Based Access Control (RBAC) Matrix
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[#CBD5E1]">
              <thead className="border-b border-white/[0.1] text-emerald-400 uppercase font-mono tracking-wider">
                <tr>
                  <th className="py-3 px-4">Role Key</th>
                  <th className="py-3 px-4">Assigned To</th>
                  <th className="py-3 px-4">Authorized Scope &amp; Permissions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {rbacRoles.map((r) => (
                  <tr key={r.role}>
                    <td className="py-3 px-4 font-mono font-bold text-white">{r.role}</td>
                    <td className="py-3 px-4 text-emerald-300">{r.holder}</td>
                    <td className="py-3 px-4 text-[#94A3B8]">{r.permissions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. Global Deployability & Containers */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-8 sm:p-10">
          <div className="max-w-3xl mb-6">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
              Zero Country-Specific Lock-in
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
              Globally Deployable for Any DHIS2-Based HMIS
            </h2>
            <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">
              Every facility identifier regex, dataset code, DHIS2 org unit level, RabbitMQ topology, and credential parameter is 100% environment-variable driven (<code>.env</code>).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#CBD5E1]">
            <div className="rounded-xl bg-black/40 p-4 border border-white/[0.08]">
              <strong className="text-white block font-mono mb-1">Docker Compose &amp; Helm</strong>
              Ships with turnkey <code>docker-compose.yml</code> for single-host VM deployment and Helm charts for enterprise Kubernetes clusters.
            </div>
            <div className="rounded-xl bg-black/40 p-4 border border-white/[0.08]">
              <strong className="text-white block font-mono mb-1">International Reusability</strong>
              Adaptable for Ghana, Kenya, Uganda, Tanzania, Ethiopia, Senegal, or any nation operating national DHIS2 instances.
            </div>
            <div className="rounded-xl bg-black/40 p-4 border border-white/[0.08]">
              <strong className="text-white block font-mono mb-1">Centrifuge Engineering</strong>
              Developed by Centrifuge Information Technology Ltd in collaboration with PATH-MACEPA and PEPFAR technical partners.
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   PAGE 6: STAKEHOLDERS & IMPLEMENTATION
───────────────────────────────────────────────────────────── */
function StakeholdersView() {
  return (
    <div className="space-y-20 py-16">
      {/* 1. Onboarding Roadmap for EMRs */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
            Practical Implementation
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
            Five Steps to Production EMR Integration
          </h2>
          <p className="mt-2 text-sm text-[#94A3B8]">
            The standard onboarding workflow designed by Centrifuge and DHPRS to get electronic medical systems certified and reporting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            {
              step: 'Step 1',
              title: 'Register EMR Profile',
              desc: 'Submit company profile, software version, and technical contact to receive sandbox client credentials.',
            },
            {
              step: 'Step 2',
              title: 'Map OrgUnit UIDs',
              desc: 'Link each serviced clinic to its exact DHIS2 Organisation Unit code in the facility registry.',
            },
            {
              step: 'Step 3',
              title: 'Obtain OAuth2 Token',
              desc: 'Generate JWT bearer tokens via POST /api/v1/auth/token using client_id and client_secret.',
            },
            {
              step: 'Step 4',
              title: 'Sandbox Validation',
              desc: 'Submit test payloads for past reporting periods to verify data elements and category option combos.',
            },
            {
              step: 'Step 5',
              title: 'Production Cutover',
              desc: 'Receive live production credentials and enable automated monthly dispatch with signed webhooks.',
            },
          ].map((s) => (
            <div
              key={s.step}
              className="rounded-xl border border-white/[0.08] bg-[#0E0D32] p-5 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-mono font-bold text-emerald-400">{s.step}</span>
                <h4 className="font-bold text-sm text-white mt-1 mb-2">{s.title}</h4>
                <p className="text-xs text-[#94A3B8] leading-snug">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Stakeholder Responsibilities Table */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0E0D32] p-8">
          <h3 className="text-xl font-bold text-white mb-6">
            Institutional Responsibilities &amp; Readiness
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#CBD5E1]">
            <div className="rounded-xl bg-white/[0.02] p-5 border border-white/[0.06] space-y-2">
              <span className="font-bold text-emerald-400 block text-sm">For Federal &amp; State Ministries</span>
              <p>• Maintain the national DHIS2 server and API availability.</p>
              <p>• Keep dataset metadata, indicator definitions, and org units synchronized.</p>
              <p>• Monitor submission completeness dashboards and follow up on non-reporting health facilities.</p>
            </div>

            <div className="rounded-xl bg-white/[0.02] p-5 border border-white/[0.06] space-y-2">
              <span className="font-bold text-emerald-400 block text-sm">For EMR Software Vendors</span>
              <p>• Implement automated monthly aggregate extraction for PHC, SHF, or THF summary forms.</p>
              <p>• Securely store OAuth2 credentials and handle 1-hour token refresh cycles.</p>
              <p>• Provide offline queuing if operating in low-connectivity facilities.</p>
            </div>

            <div className="rounded-xl bg-white/[0.02] p-5 border border-white/[0.06] space-y-2">
              <span className="font-bold text-emerald-400 block text-sm">For Development Partners</span>
              <p>• Support facility-level digital readiness and hardware capacity.</p>
              <p>• Align health programme reporting indicators with national DHIS2 datasets.</p>
              <p>• Review read-only audit logs and completeness reports for programme monitoring.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   UNIVERSAL DOCUMENTATION BANNER (All 4 Mandatory Guides)
───────────────────────────────────────────────────────────── */
function NHMISDocumentationBanner() {
  return (
    <section className="border-t border-white/[0.08] bg-[#09081E] py-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider mb-2">
              <BookOpen size={14} />
              <span>Mandatory Documentation Guides</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Official Technical &amp; Operational Documentation
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8] max-w-2xl">
              Access the four comprehensive documentation portals developed for government authorities, development partners, software vendors, and deployment engineers.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mandatoryDocLinks.map((doc) => (
            <a
              key={doc.url}
              href={doc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/[0.1] bg-[#0E0D32] p-6 hover:border-emerald-400/60 hover:bg-[#12113D] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="rounded-full bg-emerald-950/70 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                    {doc.badge}
                  </span>
                  <ExternalLink size={14} className="text-[#94A3B8] group-hover:text-emerald-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                  {doc.title}
                </h3>
                <p className="mt-2 text-xs font-medium text-emerald-400/90">
                  {doc.audience}
                </p>
                <p className="mt-3 text-xs text-[#94A3B8] leading-relaxed">
                  {doc.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-emerald-400">
                <span>View Documentation</span>
                <span aria-hidden="true">→</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────
   GLOBAL CTA
───────────────────────────────────────────────────────────── */
function NHMISGlobalCTA() {
  return (
    <section className="border-t border-white/[0.08] bg-gradient-to-b from-[#0E0D32] to-[#080718] py-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
        <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
          Centrifuge Health Informatics Practice
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2">
          Partner with Centrifuge on Health Data Integration
        </h2>
        <p className="mt-3 text-sm text-[#CBD5E1] leading-relaxed">
          Whether you represent a Ministry of Health seeking to deploy middleware for national DHIS2 reporting, an international partner supporting public health systems, or an EMR provider integrating clinical records, our informatics advisory team is ready to assist.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#E87916] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-950/40 hover:bg-[#D0690E] transition-all"
          >
            <span>Consult Our Health Informatics Team</span>
            <ArrowRight size={16} />
          </Link>
          <a
            href="http://nhmis.optimaxsuites.com/docs/ministry-of-health.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/[0.14] bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white hover:bg-white/[0.08] transition-all"
          >
            <span>Ministry of Health Overview</span>
            <ExternalLink size={14} className="text-emerald-400" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default NHMISPage
