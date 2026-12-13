import { useState } from 'react';
import { LogOut, Menu, UserCheck, X } from 'lucide-react';
import { AuthMode, DemoUser, NavSectionId } from '../utils/platformData';

interface NavbarProps {
  activeSection: NavSectionId;
  currentUser: DemoUser | null;
  onNavigate: (section: NavSectionId) => void;
  onOpenAuth: (mode: AuthMode) => void;
  onSignOut: () => void;
}

const NAV_TABS: { id: NavSectionId; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'ai-tools', label: 'AI Tools', href: '#ai-tools' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function ArchitecturalMonogram({ className = 'w-[112px]' }: { className?: string }) {
  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox="0 0 138 38"
        className="w-full h-auto block overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="enkWhiteSheen" x1="0" y1="2" x2="0" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
          <linearGradient id="enkCyanWing" x1="15" y1="15" x2="37" y2="23" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id="enkEmeraldTruss" x1="46" y1="2" x2="85" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="55%" stopColor="#14B8A6" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          <linearGradient id="enkGoldChevron" x1="103.5" y1="2" x2="136" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="48%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>

        {/* Sculpted E: Chamfered White Spine + Parallel Forward-Slanted Cantilevers */}
        <path
          d="M6 2H42L38.5 10H11.5V28H40L36.5 36H2V6L6 2Z"
          fill="url(#enkWhiteSheen)"
        />
        <path
          d="M15 15H37L33.5 23H15V15Z"
          fill="url(#enkCyanWing)"
        />

        {/* Sculpted N: Crisp Upright Piers + Flush Corner-to-Corner Emerald-Sky Diagonal Truss */}
        <path
          d="M46 2H56V36H46V2Z"
          fill="url(#enkWhiteSheen)"
        />
        <path
          d="M75 2H85V36H75V2Z"
          fill="url(#enkWhiteSheen)"
        />
        <path
          d="M46 2H56.5L85 36H74.5L46 2Z"
          fill="url(#enkEmeraldTruss)"
        />

        {/* Sculpted K: Upright Structural Pier + Kinetic Brushed-Gold Chevron */}
        <path
          d="M90 2H100V36H90V2Z"
          fill="url(#enkWhiteSheen)"
        />
        <path
          d="M103.5 16.5L122.5 2H136L112.5 19L136 36H122L103.5 21.5V16.5Z"
          fill="url(#enkGoldChevron)"
        />
      </svg>

      {/* Architectural Datum Line + Widely-Tracked LAB Wordmark */}
      <div className="mt-1.5 flex w-full items-center gap-1.5">
        <span
          aria-hidden="true"
          className="h-1 w-1 rounded-full bg-sky-400 transition-transform duration-200 group-hover:scale-125"
        />
        <span
          aria-hidden="true"
          className="h-[1.5px] flex-1 rounded-full bg-gradient-to-r from-sky-400/90 via-emerald-400/80 to-emerald-400/30 transition-all duration-300 group-hover:from-sky-300 group-hover:to-amber-300"
        />
        <span className="font-display text-[8.5px] font-bold uppercase leading-none tracking-[0.62em] pl-[0.62em] text-slate-200 transition-colors duration-200 group-hover:text-amber-300">
          LAB
        </span>
        <span
          aria-hidden="true"
          className="h-[1.5px] flex-1 rounded-full bg-gradient-to-r from-amber-400/30 via-amber-400/85 to-orange-400/95 transition-all duration-300 group-hover:from-sky-300 group-hover:to-amber-300"
        />
        <span
          aria-hidden="true"
          className="h-1 w-1 rounded-full bg-amber-400 transition-transform duration-200 group-hover:scale-125"
        />
      </div>
    </div>
  );
}

export default function Navbar({
  activeSection,
  currentUser,
  onNavigate,
  onOpenAuth,
  onSignOut,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-sky-400/15 bg-[#091122]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Interactive Architectural ENK LAB Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          aria-label="ENK LAB — Engr. Nadar Khan"
          className="group relative inline-flex items-center rounded-xl px-1.5 py-1 whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-xl bg-gradient-to-r from-sky-500/0 via-emerald-500/0 to-amber-500/0 blur-md transition-all duration-300 group-hover:from-sky-500/20 group-hover:via-emerald-500/15 group-hover:to-amber-500/20"
          />
          <ArchitecturalMonogram className="relative w-[98px] sm:w-[106px]" />
          <span className="sr-only">ENK LAB</span>
        </a>

        {/* Zone 2: Clean Top Navigation Tabs */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_TABS.map((tab) => {
            const isActive = activeSection === tab.id;
            return (
              <a
                key={tab.id}
                href={tab.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(tab.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-slate-300 hover:text-amber-300'
                }`}
              >
                <span>{tab.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-sky-400 via-amber-400 to-emerald-400"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Auth Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          {currentUser ? (
            <div className="hidden sm:flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-100 whitespace-nowrap">
                <UserCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span className="max-w-[130px] truncate">{currentUser.fullName}</span>
              </span>
              <button
                type="button"
                onClick={onSignOut}
                aria-label="Sign out"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:bg-slate-800 hover:text-white whitespace-nowrap cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenAuth('signin')}
                className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="rounded-lg bg-gradient-to-r from-amber-500 to-amber-400 px-4 py-2 text-xs font-bold text-slate-950 shadow-md shadow-amber-500/20 transition-all hover:from-amber-400 hover:to-amber-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                Sign Up
              </button>
            </div>
          )}

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-200 transition-colors hover:bg-slate-800 md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="border-t border-slate-800 bg-[#0F172A] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_TABS.map((tab) => {
              const isActive = activeSection === tab.id;
              return (
                <a
                  key={tab.id}
                  href={tab.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    onNavigate(tab.id);
                  }}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  {tab.label}
                </a>
              );
            })}

            {currentUser ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onSignOut();
                }}
                className="mt-2 w-full rounded-lg border border-slate-700 px-4 py-2.5 text-center text-sm font-semibold text-slate-200 hover:bg-slate-800 cursor-pointer"
              >
                Sign Out ({currentUser.fullName})
              </button>
            ) : (
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('signin');
                  }}
                  className="rounded-lg border border-slate-700 px-4 py-2.5 text-center text-sm font-semibold text-slate-200 hover:bg-slate-800 cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('signup');
                  }}
                  className="rounded-lg bg-amber-500 px-4 py-2.5 text-center text-sm font-semibold text-slate-950 hover:bg-amber-400 cursor-pointer"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
