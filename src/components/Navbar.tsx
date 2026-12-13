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

export function ArchitecturalMonogram({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* Deep Slate Structural Prism Badge */}
      <polygon
        points="22,2 40,12 40,32 22,42 4,32 4,12"
        fill="#0F172A"
        stroke="#F59E0B"
        strokeWidth="1.4"
      />
      {/* Isometric Prism Structural Facet Lines */}
      <path
        d="M4 12L22 21L40 12"
        stroke="#334155"
        strokeWidth="1"
      />
      <path
        d="M22 2V42"
        stroke="#1E293B"
        strokeWidth="1"
      />
      {/* Bridge-Arch Tension Chord */}
      <path
        d="M8.5 31C14 25.5 30 25.5 35.5 31"
        stroke="#F59E0B"
        strokeOpacity="0.85"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Precision Geometric N (Crisp White) */}
      <path
        d="M11.5 28.5V14L20.5 28.5V14"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Precision Geometric K Sharing Structural Pier (White + Brushed Gold Accent) */}
      <path
        d="M24 14V28.5"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="square"
      />
      <path
        d="M32.5 14L24.5 21.5L32.5 28.5"
        stroke="#F59E0B"
        strokeWidth="2.1"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Structural Keystone Vertex */}
      <polygon points="22,3.5 24,5.5 22,7.5 20,5.5" fill="#F59E0B" />
    </svg>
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
        {/* Zone 1: Isometric Prism / Bridge-Arch NK Monogram + Clean Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <ArchitecturalMonogram className="h-9 w-9 shrink-0" />
          <span className="font-display text-sm sm:text-base font-bold tracking-[0.08em] text-white">
            ENGR. NADIR KHAN
          </span>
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
