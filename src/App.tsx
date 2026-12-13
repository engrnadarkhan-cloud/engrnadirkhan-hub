import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import AIToolsPlaceholderSection from './components/AIToolsPlaceholderSection';
import PortfolioSection from './components/PortfolioSection';
import ContactFooter from './components/ContactFooter';
import AuthModal from './components/AuthModal';
import {
  AuthMode,
  DemoUser,
  NavSectionId,
  PortfolioCategory,
  SubmittedInquiry,
} from './utils/platformData';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [portfolioCategory, setPortfolioCategory] = useState<PortfolioCategory>('all');
  const [authModal, setAuthModal] = useState<{ open: boolean; mode: AuthMode }>({
    open: false,
    mode: 'signup',
  });
  const [currentUser, setCurrentUser] = useState<DemoUser | null>(null);
  const [toastMessage, setToastMessage] = useState<{
    title: string;
    detail: string;
  } | null>(null);

  const navigateToSection = useCallback((sectionId: NavSectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenInteractivePortfolio = useCallback(() => {
    setPortfolioCategory('all');
    setActiveSection('portfolio');
    setToastMessage({
      title: 'Portfolio Ready',
      detail: 'All project tracks displayed below',
    });
  }, []);

  const handleAuthenticated = useCallback((user: DemoUser) => {
    setCurrentUser(user);
    setToastMessage({
      title: `Welcome, ${user.fullName}`,
      detail: user.provider === 'google' ? 'Google session active' : user.email,
    });
  }, []);

  const handleInquirySubmitted = useCallback((record: SubmittedInquiry) => {
    setToastMessage({
      title: 'Inquiry Confirmed',
      detail: record.referenceId,
    });
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage(null);
    }, 5500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar
        activeSection={activeSection}
        currentUser={currentUser}
        onNavigate={navigateToSection}
        onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
        onSignOut={() => {
          setCurrentUser(null);
          setToastMessage({ title: 'Signed Out', detail: 'Session closed' });
        }}
      />

      <main className="flex-1">
        <HeroSection
          onViewPortfolio={() => navigateToSection('portfolio')}
          onExploreCapabilities={() => navigateToSection('services')}
        />

        <ServicesSection />

        <AIToolsPlaceholderSection />

        <PortfolioSection
          activeCategory={portfolioCategory}
          onCategoryChange={setPortfolioCategory}
          onOpenInteractivePortfolio={handleOpenInteractivePortfolio}
        />
      </main>

      <ContactFooter
        onNavigate={navigateToSection}
        onInquirySubmitted={handleInquirySubmitted}
      />

      <AuthModal
        isOpen={authModal.open}
        initialMode={authModal.mode}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
        onAuthenticated={handleAuthenticated}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          data-testid="confirmation-toast"
          className="fixed bottom-5 right-5 z-50 flex max-w-xs items-start gap-3 rounded-xl border border-emerald-200 bg-white p-4 shadow-xl"
        >
          <CheckCircle2
            className="h-5 w-5 text-emerald-600 mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <div className="flex-1 text-xs">
            <p className="font-semibold text-slate-900">{toastMessage.title}</p>
            <p className="mt-0.5 font-mono text-slate-600">{toastMessage.detail}</p>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Dismiss notification"
            className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
