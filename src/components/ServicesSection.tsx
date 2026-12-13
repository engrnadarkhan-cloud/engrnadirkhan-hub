import { useState } from 'react';
import { Box, CalendarRange, Compass, Cpu } from 'lucide-react';
import { CORE_SERVICES, ServiceItem } from '../utils/platformData';

const CARD_THEME: Record<
  ServiceItem['accent'],
  {
    cardRing: string;
    topBar: string;
    visualBg: string;
    tagText: string;
    bannerTag: string;
    iconBox: string;
  }
> = {
  sky: {
    cardRing: 'hover:border-sky-300 hover:shadow-sky-100/80',
    topBar: 'from-sky-500 to-blue-600',
    visualBg: 'from-[#0B1733] via-[#0F244D] to-[#09152E]',
    tagText: 'text-sky-700',
    bannerTag: 'text-sky-300',
    iconBox: 'border-sky-400/40 bg-sky-500/20 text-sky-300',
  },
  emerald: {
    cardRing: 'hover:border-emerald-300 hover:shadow-emerald-100/80',
    topBar: 'from-emerald-500 to-teal-600',
    visualBg: 'from-[#091F24] via-[#0E333B] to-[#081A1F]',
    tagText: 'text-emerald-700',
    bannerTag: 'text-emerald-300',
    iconBox: 'border-emerald-400/40 bg-emerald-500/20 text-emerald-300',
  },
  amber: {
    cardRing: 'hover:border-amber-300 hover:shadow-amber-100/80',
    topBar: 'from-amber-500 to-orange-500',
    visualBg: 'from-[#1F170A] via-[#2D200C] to-[#171107]',
    tagText: 'text-amber-700',
    bannerTag: 'text-amber-300',
    iconBox: 'border-amber-400/40 bg-amber-500/20 text-amber-300',
  },
  indigo: {
    cardRing: 'hover:border-indigo-300 hover:shadow-indigo-100/80',
    topBar: 'from-indigo-500 to-blue-600',
    visualBg: 'from-[#121433] via-[#1B1F4D] to-[#0D1029]',
    tagText: 'text-indigo-700',
    bannerTag: 'text-indigo-300',
    iconBox: 'border-indigo-400/40 bg-indigo-500/20 text-indigo-300',
  },
};

function ServiceVisualFallback({ service }: { service: ServiceItem }) {
  const theme = CARD_THEME[service.accent];

  return (
    <div
      className={`flex h-full w-full items-center justify-between bg-gradient-to-br ${theme.visualBg} px-4`}
    >
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${theme.iconBox} shadow-inner`}
      >
        {service.id === '2d-drawing' && <Compass className="h-5 w-5" aria-hidden="true" />}
        {service.id === '3d-modeling' && <Box className="h-5 w-5" aria-hidden="true" />}
        {service.id === 'project-planning-controls' && (
          <CalendarRange className="h-5 w-5" aria-hidden="true" />
        )}
        {service.id === 'gen-ai-solutions' && <Cpu className="h-5 w-5" aria-hidden="true" />}
      </div>

      {service.id === '2d-drawing' && (
        <svg viewBox="0 0 120 48" className="h-12 w-28" fill="none" aria-hidden="true">
          <rect x="14" y="8" width="92" height="32" stroke="#38BDF8" strokeWidth="1.5" fill="#0EA5E9" fillOpacity="0.14" />
          <line x1="56" y1="8" x2="56" y2="40" stroke="#BAE6FD" strokeWidth="1.2" />
          <line x1="14" y1="24" x2="56" y2="24" stroke="#BAE6FD" strokeWidth="1.2" />
          <path d="M56 24 H76 A14 14 0 0 1 90 38" stroke="#FBBF24" strokeWidth="1.4" strokeDasharray="2.5 2" />
        </svg>
      )}

      {service.id === '3d-modeling' && (
        <svg viewBox="0 0 120 48" className="h-12 w-28" fill="none" aria-hidden="true">
          <polygon points="60,5 98,19 60,33 22,19" stroke="#34D399" strokeWidth="1.6" fill="#10B981" fillOpacity="0.2" />
          <path d="M22 19V34L60 44L98 34V19M60 33V44" stroke="#A7F3D0" strokeWidth="1.3" />
        </svg>
      )}

      {service.id === 'project-planning-controls' && (
        <svg viewBox="0 0 120 48" className="h-12 w-28" fill="none" aria-hidden="true">
          <rect x="10" y="10" width="44" height="6.5" rx="2.5" fill="#38BDF8" />
          <rect x="34" y="21" width="52" height="6.5" rx="2.5" fill="#FBBF24" />
          <rect x="64" y="32" width="46" height="6.5" rx="2.5" fill="#34D399" />
          <path d="M12 41 C38 38, 62 18, 108 10" stroke="#FEF3C7" strokeOpacity="0.7" strokeWidth="1.4" strokeDasharray="3 2" />
        </svg>
      )}

      {service.id === 'gen-ai-solutions' && (
        <svg viewBox="0 0 120 48" className="h-12 w-28" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="6.5" fill="#38BDF8" fillOpacity="0.3" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="62" cy="14" r="6.5" fill="#FBBF24" fillOpacity="0.3" stroke="#FBBF24" strokeWidth="1.5" />
          <circle cx="62" cy="34" r="6.5" fill="#34D399" fillOpacity="0.3" stroke="#34D399" strokeWidth="1.5" />
          <circle cx="98" cy="24" r="6.5" fill="#A5B4FC" fillOpacity="0.3" stroke="#A5B4FC" strokeWidth="1.5" />
          <path d="M30 22L56 15M30 26L56 33M68 16L92 22M68 32L92 26" stroke="#CBD5E1" strokeWidth="1.3" />
        </svg>
      )}
    </div>
  );
}

function ServiceCard({ service }: { service: ServiceItem }) {
  const [imgError, setImgError] = useState(false);
  const theme = CARD_THEME[service.accent];

  return (
    <article
      data-testid={`service-card-${service.id}`}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${theme.cardRing}`}
    >
      <div
        aria-hidden="true"
        className={`relative z-10 h-1 w-full bg-gradient-to-r ${theme.topBar}`}
      />

      <div className="flex-1 flex flex-col">
        {/* Realistic High-Resolution Visual Thumbnail Banner */}
        <div className="relative h-40 w-full overflow-hidden bg-[#091122]">
          {!imgError ? (
            <img
              src={service.imagePath}
              alt={service.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
            />
          ) : (
            <ServiceVisualFallback service={service} />
          )}

          {/* Subtle Dark Gradient Framing so Titles & Tags Stay Sharp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091122]/90 via-[#091122]/30 to-[#091122]/15"
          />

          <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
            <span className={`font-mono text-[11px] font-semibold ${theme.bannerTag}`}>
              {service.tag}
            </span>
            <span className={`flex h-7 w-7 items-center justify-center rounded-lg border backdrop-blur-md ${theme.iconBox}`}>
              {service.id === '2d-drawing' && <Compass className="h-3.5 w-3.5" aria-hidden="true" />}
              {service.id === '3d-modeling' && <Box className="h-3.5 w-3.5" aria-hidden="true" />}
              {service.id === 'project-planning-controls' && (
                <CalendarRange className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {service.id === 'gen-ai-solutions' && <Cpu className="h-3.5 w-3.5" aria-hidden="true" />}
            </span>
          </div>
        </div>

        <div className="flex-1 p-5">
          <h3 className="font-display text-base font-bold text-slate-900">
            {service.title}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            {service.caption}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white border-b border-slate-200 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <p className="font-mono text-xs font-semibold tracking-wider text-blue-700 uppercase">
              Services
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Engineering Design, Project Controls &amp; AI Automation
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-500">
            AutoCAD · Revit · Primavera P6 · Applied AI
          </p>
        </div>

        <div
          data-testid="services-grid"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {CORE_SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
