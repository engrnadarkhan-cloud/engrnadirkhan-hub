import { Layers, Sparkles } from 'lucide-react';
import { AI_TOOL_PLACEHOLDER_SLOTS } from '../utils/platformData';

const SLOT_STYLE = {
  sky: {
    border: 'border-sky-400/35 hover:border-sky-300/60',
    glow: 'from-sky-500/15 via-blue-600/5 to-transparent',
    icon: 'border-sky-400/40 bg-sky-500/15 text-sky-300',
    label: 'text-sky-200',
  },
  amber: {
    border: 'border-amber-400/35 hover:border-amber-300/60',
    glow: 'from-amber-500/15 via-orange-500/5 to-transparent',
    icon: 'border-amber-400/40 bg-amber-500/15 text-amber-300',
    label: 'text-amber-200',
  },
  emerald: {
    border: 'border-emerald-400/35 hover:border-emerald-300/60',
    glow: 'from-emerald-500/15 via-teal-500/5 to-transparent',
    icon: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300',
    label: 'text-emerald-200',
  },
} as const;

export default function AIToolsPlaceholderSection() {
  return (
    <section
      id="ai-tools"
      className="blueprint-grid-light border-b border-slate-200 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          data-testid="ai-tools-placeholder"
          className="relative overflow-hidden rounded-2xl border border-sky-400/25 blueprint-grid-dark p-6 sm:p-10 text-white shadow-2xl shadow-blue-950/30"
        >
          {/* Ambient multi-color radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-16 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-8 h-64 w-64 rounded-full bg-amber-500/15 blur-3xl"
          />

          <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-8">
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-semibold tracking-wider text-sky-300 uppercase">
                AI Tools
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Applied Engineering Software Hub
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl border border-amber-400/40 bg-gradient-to-r from-amber-500/15 to-sky-500/15 px-4 py-2.5 backdrop-blur-md">
              <Sparkles className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold tracking-wide text-amber-200 whitespace-nowrap">
                COMING SOON — Modular AI Tools Under Development
              </span>
            </div>
          </div>

          <div className="relative grid grid-cols-1 gap-5 md:grid-cols-3">
            {AI_TOOL_PLACEHOLDER_SLOTS.map((slot) => {
              const style = SLOT_STYLE[slot.accent];
              return (
                <div
                  key={slot.id}
                  className={`relative flex h-44 flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed ${style.border} bg-gradient-to-b ${style.glow} bg-slate-900/65 p-6 text-center backdrop-blur-md transition-all duration-200 hover:-translate-y-1`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border ${style.icon} shadow-lg`}
                  >
                    <Layers className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className={`mt-3 font-mono text-xs font-semibold ${style.label}`}>
                    {slot.label}
                  </span>
                  <span className="mt-1 font-mono text-[10px] text-slate-400">
                    Reserved for Upcoming Release
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
