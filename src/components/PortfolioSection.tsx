import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import {
  INTERACTIVE_PORTFOLIO_URL,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
  countPortfolioByCategory,
  filterPortfolioByCategory,
} from '../utils/platformData';

interface PortfolioSectionProps {
  activeCategory: PortfolioCategory;
  onCategoryChange: (category: PortfolioCategory) => void;
}

const CATEGORY_TABS: { key: PortfolioCategory; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'controls', label: 'Controls & Planning' },
  { key: 'research', label: 'Q1 Research' },
  { key: 'ai', label: 'AI Prototypes' },
];

const CARD_ACCENTS: Record<
  PortfolioProject['accent'],
  { topBar: string; categoryText: string; checkText: string; hoverBorder: string }
> = {
  amber: {
    topBar: 'from-amber-500 to-orange-500',
    categoryText: 'text-amber-300',
    checkText: 'text-amber-600',
    hoverBorder: 'hover:border-amber-300 hover:shadow-amber-100/80',
  },
  emerald: {
    topBar: 'from-emerald-500 to-teal-500',
    categoryText: 'text-emerald-300',
    checkText: 'text-emerald-600',
    hoverBorder: 'hover:border-emerald-300 hover:shadow-emerald-100/80',
  },
  sky: {
    topBar: 'from-sky-500 to-blue-600',
    categoryText: 'text-sky-300',
    checkText: 'text-sky-600',
    hoverBorder: 'hover:border-sky-300 hover:shadow-sky-100/80',
  },
};

function PortfolioCard({ project }: { project: PortfolioProject }) {
  const [imgError, setImgError] = useState(false);
  const accent = CARD_ACCENTS[project.accent];

  return (
    <article
      data-testid={`portfolio-card-${project.id}`}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${accent.hoverBorder}`}
    >
      <div
        aria-hidden="true"
        className={`relative z-10 h-1 w-full bg-gradient-to-r ${accent.topBar}`}
      />

      <div className="flex-1">
        <div className="relative h-48 w-full overflow-hidden bg-[#091122]">
          {!imgError ? (
            <img
              src={project.imagePath}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center blueprint-grid-dark text-slate-300">
              <Layers className="h-8 w-8 text-amber-400" aria-hidden="true" />
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091122]/90 via-[#091122]/30 to-transparent"
          />
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
            <span
              className={`font-mono text-[11px] font-semibold whitespace-nowrap shrink-0 ${accent.categoryText}`}
            >
              {project.categoryLabel}
            </span>
            <span className="font-mono text-[11px] text-slate-200 truncate">
              {project.metrics.join(' · ')}
            </span>
          </div>
        </div>

        <div className="p-5">
          <h3 className="font-display text-lg font-bold leading-snug text-slate-900">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {project.summary}
          </p>
        </div>
      </div>

      <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-700">
        {project.deliverables.map((item) => (
          <span key={item} className="inline-flex items-center gap-1.5 font-medium">
            <CheckCircle2 className={`h-3.5 w-3.5 shrink-0 ${accent.checkText}`} aria-hidden="true" />
            <span>{item}</span>
          </span>
        ))}
      </div>
    </article>
  );
}

export default function PortfolioSection({
  activeCategory,
  onCategoryChange,
}: PortfolioSectionProps) {
  const visibleProjects = filterPortfolioByCategory(PORTFOLIO_PROJECTS, activeCategory);
  const counts = countPortfolioByCategory(PORTFOLIO_PROJECTS);

  return (
    <section
      id="portfolio"
      className="scroll-mt-16 bg-white border-b border-slate-200 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-5 mb-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-semibold tracking-wider text-blue-700 uppercase">
                Portfolio Showcase
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Selected Engineering &amp; Research Work
              </h2>
            </div>

            <a
              href={INTERACTIVE_PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 self-start sm:self-auto rounded-xl bg-gradient-to-r from-[#0F172A] to-blue-900 px-5 py-2.5 text-xs font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:from-blue-900 hover:to-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              <span>Open Full Interactive Portfolio</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            </a>
          </div>

          <div
            role="tablist"
            aria-label="Filter Portfolio Projects"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(tab.key)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-700 to-sky-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono tabular-nums text-[11px] ${
                      isActive ? 'text-amber-300' : 'text-slate-400'
                    }`}
                  >
                    ({counts[tab.key]})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="portfolio-grid"
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleProjects.map((project) => (
            <PortfolioCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
