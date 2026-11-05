import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  CircleDollarSign,
  Cpu,
  Layers3,
  PackageCheck,
  Users,
} from 'lucide-react'

const modules = [
  { id: 'commerce', label: 'Commerce & POS', icon: PackageCheck, desc: 'Omnichannel B2B wholesale and retail operations from one system.' },
  { id: 'finance', label: 'Financial Ledgers', icon: CircleDollarSign, desc: 'Automated journals, ledgers, tax workflows, and reconciliation controls.' },
  { id: 'hr', label: 'HR & Payroll', icon: Users, desc: 'Workforce records, payroll processing, and compliance tracking.' },
  { id: 'inventory', label: 'Inventory Management', icon: Layers3, desc: 'Multi-location stock visibility, thresholds, and operational oversight.' },
  { id: 'analytics', label: 'Analytics & Reporting', icon: BarChart3, desc: 'KPI dashboards, board reporting, and live operational performance.' },
  { id: 'crm', label: 'CRM', icon: Cpu, desc: 'Customer relationships, pipeline visibility, and engagement workflows.' },
]

const pillars = [
  { label: 'Cloud-native platform', sub: 'Multi-region, always-on infrastructure' },
  { label: 'Fully customizable', sub: 'Modules adapt to your workflows' },
  { label: 'Multi-tenant ready', sub: 'Enterprise & SME configurations' },
]

const OPTIMAX_VIDEO_ID = "VTntzBr227k";

export const OptimaxShowcaseSection: React.FC = () => {
  const optimaxDashboard = new URL(
    "../../assets/optimax sales dashboard.PNG",
    import.meta.url,
  ).href;
  const [activeModule, setActiveModule] = useState("finance");
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const activeModData =
    modules.find((m) => m.id === activeModule) || modules[1];

  return (
    <section
      aria-labelledby="optimax-showcase-heading"
      className="relative border-b border-[#E2E8F0] bg-[#F7F9FB] py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: "radial-gradient(#0756A5 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-[760px] text-center sm:mb-12">
          
          <h2
            id="optimax-showcase-heading"
            className="text-[2.125rem] font-bold leading-[1.06] tracking-[-0.04em] text-[#0B1F33] sm:text-[2.75rem] lg:text-[3.25rem]"
          >
            See How Optimax Connects Your Entire Business
          </h2>
          <p className="mx-auto mt-5 max-w-[680px] text-[1rem] leading-[1.8] text-[#475569] sm:text-[1.0625rem]">
            Discover how Optimax simplifies business operations by bringing
            sales, inventory, finance, human resources, and business
            intelligence into one connected platform.
          </p>
          <Link
            to="/solutions/optimax"
            className="group mt-6 inline-flex items-center gap-2 rounded-[8px] bg-[#E87916] px-6 py-3.5 text-[0.9375rem] font-semibold text-white shadow-[0_10px_24px_rgba(232,121,22,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D0690E]"
          >
            <span>Explore Optimax Platform</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mx-auto mb-14 max-w-[1040px] overflow-hidden rounded-[20px] border border-[#CBD5E1] bg-[#0B1F33] shadow-[0_24px_70px_rgba(15,44,89,0.18)] sm:mb-20">
          <div className="relative aspect-video w-full bg-black">
            {isVideoPlaying ? (
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube.com/embed/${OPTIMAX_VIDEO_ID}?autoplay=1`}
                title="Optimax Platform Demonstration"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsVideoPlaying(true)}
                aria-label="Play Optimax platform demonstration"
                className="group absolute inset-0 flex h-full w-full items-center justify-center overflow-hidden bg-[#0B1F33] text-white focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-6px] focus-visible:outline-[#FBBF24]"
              >
                <img
                  src={optimaxDashboard}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover object-top opacity-70 transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#071526]/80 via-[#071526]/20 to-[#071526]/10"
                />
                <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#E87916] shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-transform duration-200 group-hover:scale-110 sm:h-20 sm:w-20">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8"
                  >
                    <path d="M8 5.5v13l10-6.5z" />
                  </svg>
                </span>
                <span className="absolute bottom-4 left-4 text-left text-xs font-medium text-white/90 sm:bottom-6 sm:left-6 sm:text-sm">
                  Watch the Optimax platform demonstration
                </span>
              </button>
            )}
          </div>

          <div className="flex flex-col gap-2 border-t border-white/10 bg-[#102A43] px-4 py-3 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <span>Explore a connected view of your business operations.</span>
            <a
              href={`https://www.youtube.com/watch?v=${OPTIMAX_VIDEO_ID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:text-[#FDBA74]"
            >
              Open video on YouTube
            </a>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0756A5]">
            One connected platform
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-[#0F2C59] sm:text-3xl">
            Explore the Optimax modules
          </h3>
        </div>

        {/* Module tabs */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {modules.map((m) => {
            const Icon = m.icon;
            const isActive = activeModule === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setActiveModule(m.id)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12.5px] font-semibold transition-all duration-200 ${
                  isActive
                    ? "border-[#0756A5] bg-[#0756A5] text-white shadow-[0_4px_12px_rgba(7,86,165,0.25)]"
                    : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#CBD5E1] hover:text-[#0B1F33]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mx-auto rounded-[20px] border border-[#E2E8F0] bg-white p-5 shadow-[0_20px_50px_rgba(15,44,89,0.07)] sm:p-7">
          <div className="mb-5 flex flex-col gap-4 border-b border-[#E2E8F0] pb-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0756A5]">
                Active Module
              </p>
              <h4 className="mt-1.5 text-[1.625rem] font-bold tracking-[-0.035em] text-[#0F2C59]">
                {activeModData.label}
              </h4>
              <p className="mt-1.5 text-[0.9375rem] text-[#475569]">
                {activeModData.desc}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F5F8FC] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#475569]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#0756A5]" />
              Live operations
            </div>
          </div>

          <div className="mb-5 grid gap-3 md:grid-cols-3">
            {pillars.map(({ label, sub }) => (
              <div
                key={label}
                className="rounded-[12px] border border-[#E8EDF3] bg-[#F8FAFC] p-4"
              >
                <div className="text-[1.125rem] font-bold tracking-[-0.025em] text-[#0F2C59]">
                  {label}
                </div>
                <div className="mt-1 text-[0.8125rem] text-[#64748B]">
                  {sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OptimaxShowcaseSection
