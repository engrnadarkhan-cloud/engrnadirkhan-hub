import { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  HERO_CREDENTIALS,
  HERO_IMAGE_PATH,
  PROFILE_IMAGE_PATH,
} from '../utils/platformData';
import { ArchitecturalMonogram } from './Navbar';

interface HeroSectionProps {
  onViewPortfolio: () => void;
  onExploreCapabilities: () => void;
}

export default function HeroSection({
  onViewPortfolio,
  onExploreCapabilities,
}: HeroSectionProps) {
  const [bgImgError, setBgImgError] = useState(false);
  const [profileImgError, setProfileImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden blueprint-grid-dark text-white border-b border-slate-800/90"
    >
      {/* Architectural Bridge Backdrop */}
      {!bgImgError && (
        <img
          src={HERO_IMAGE_PATH}
          alt="Cable-stayed civil engineering bridge structure at twilight"
          referrerPolicy="no-referrer"
          onError={() => setBgImgError(true)}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-22"
        />
      )}

      {/* Vibrant Atmospheric Cobalt + Gold + Emerald Depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#071024]/95 via-[#0B1733]/88 to-[#091226]/96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-12 h-80 w-80 rounded-full bg-amber-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 cad-grid-animated pointer-events-none"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Headline, Subtitle, Concise Bio, Dynamic Colorful Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <h1 className="font-display text-[2.6rem] sm:text-[3.4rem] lg:text-[3.9rem] font-bold leading-[1.04] tracking-tight text-white [text-wrap:balance]">
                Engr.{' '}
                <span className="bg-gradient-to-r from-white via-sky-200 to-amber-300 bg-clip-text text-transparent">
                  Nadar Khan
                </span>
              </h1>
              <p className="font-mono text-xs sm:text-sm font-semibold tracking-wide text-amber-300">
                Civil Engineer <span className="text-sky-400" aria-hidden="true">•</span> Project Controls &amp; Contracts{' '}
                <span className="text-emerald-400" aria-hidden="true">•</span> GenAI Solutions
              </p>
            </div>

            <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-slate-200/95">
              BS Civil Engineering (Gold Medalist, SUIT Peshawar) and MS in Construction Engineering &amp; Management (NUST Islamabad). Combining field execution, project controls, and Q1 research in circular construction with practical AI workflow automation.
            </p>

            {/* Primary CTA Row */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onViewPortfolio}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-amber-400 hover:to-amber-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <span>View Portfolio</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreCapabilities}
                className="inline-flex items-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/15 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300/70 hover:bg-sky-500/25 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Compass className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <span>Explore Capabilities</span>
              </button>
            </div>

            {/* Dynamic Focus Strip */}
            <div className="grid grid-cols-3 gap-3 pt-2 max-w-xl">
              <div className="rounded-xl border border-sky-400/25 bg-slate-900/65 px-3.5 py-2.5 backdrop-blur-md">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-300">
                  Design
                </p>
                <p className="mt-0.5 font-display text-xs sm:text-sm font-bold text-white">
                  AutoCAD &amp; Revit
                </p>
              </div>
              <div className="rounded-xl border border-amber-400/25 bg-slate-900/65 px-3.5 py-2.5 backdrop-blur-md">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                  Controls
                </p>
                <p className="mt-0.5 font-display text-xs sm:text-sm font-bold text-white">
                  Primavera P6
                </p>
              </div>
              <div className="rounded-xl border border-emerald-400/25 bg-slate-900/65 px-3.5 py-2.5 backdrop-blur-md">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                  Automation
                </p>
                <p className="mt-0.5 font-display text-xs sm:text-sm font-bold text-white">
                  Gen AI Workflows
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Elevated Cobalt-and-Gold Portrait Showcase + Color-Coded Credentials */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-sky-400/25 bg-gradient-to-b from-slate-900/90 to-[#081022]/95 p-5 backdrop-blur-xl shadow-2xl shadow-blue-950/60">
              {/* Architectural Corner Marks */}
              <span aria-hidden="true" className="absolute top-3 left-3 h-3.5 w-3.5 border-t-2 border-l-2 border-amber-400/75" />
              <span aria-hidden="true" className="absolute top-3 right-3 h-3.5 w-3.5 border-t-2 border-r-2 border-sky-400/75" />
              <span aria-hidden="true" className="absolute bottom-3 left-3 h-3.5 w-3.5 border-b-2 border-l-2 border-emerald-400/75" />
              <span aria-hidden="true" className="absolute bottom-3 right-3 h-3.5 w-3.5 border-b-2 border-r-2 border-amber-400/75" />

              <div className="flex flex-col items-center gap-4">
                {/* Rounded-Square Portrait Frame with New Studio Photo */}
                <div className="relative h-64 w-64 sm:h-72 sm:w-72 overflow-hidden rounded-2xl border-2 border-amber-400/45 bg-[#121824] shadow-xl shadow-blue-900/40">
                  {!profileImgError ? (
                    <img
                      src={PROFILE_IMAGE_PATH}
                      alt="Engr. Nadar Khan, PEC Registered Civil Engineer"
                      referrerPolicy="no-referrer"
                      onError={() => setProfileImgError(true)}
                      className="h-full w-full object-cover object-top scale-[1.16] origin-[50%_18%]"
                    />
                  ) : (
                    <div
                      data-testid="profile-fallback"
                      className="flex h-full w-full flex-col items-center justify-center p-6 text-center blueprint-grid-dark"
                    >
                      <ArchitecturalMonogram className="w-36" />
                      <p className="mt-3 font-display text-sm font-bold tracking-wider text-white">
                        ENGR. NADAR KHAN
                      </p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-[#091122]/45 via-transparent to-transparent ring-1 ring-inset ring-white/15"
                  />
                </div>

                {/* Verified Credential Badges Below Photo */}
                <div className="w-full space-y-2.5">
                  <div className="flex items-center justify-center rounded-xl border border-emerald-400/35 bg-gradient-to-r from-emerald-500/15 via-teal-500/15 to-sky-500/15 px-3.5 py-2.5">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-emerald-200">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                      <span>PEC Registered Civil Engineer</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {HERO_CREDENTIALS.slice(1).map((cred, index) => (
                      <div
                        key={cred.label}
                        className={`rounded-xl border px-3 py-2.5 backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 ${
                          index === 0
                            ? 'border-amber-400/30 bg-amber-500/10'
                            : index === 1
                              ? 'border-sky-400/30 bg-sky-500/10'
                              : 'col-span-2 flex items-center justify-between border-indigo-400/30 bg-indigo-500/10'
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          {index === 0 && (
                            <Award className="h-3.5 w-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                          )}
                          {index === 1 && (
                            <Layers className="h-3.5 w-3.5 text-sky-400 shrink-0" aria-hidden="true" />
                          )}
                          {index === 2 && (
                            <Sparkles className="h-3.5 w-3.5 text-indigo-300 shrink-0" aria-hidden="true" />
                          )}
                          <span className="font-mono text-[10px] font-medium text-slate-300">
                            {cred.label}
                          </span>
                        </div>
                        <p className="mt-0.5 font-display text-xs font-bold text-white">
                          {cred.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
