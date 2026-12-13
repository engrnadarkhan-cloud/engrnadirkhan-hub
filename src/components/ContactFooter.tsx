import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Github,
  Linkedin,
  MessageSquare,
  Send,
  X,
} from 'lucide-react';
import {
  InquiryFormInput,
  NavSectionId,
  SubmittedInquiry,
  createInquiryRecord,
  validateInquiryForm,
} from '../utils/platformData';

interface ContactFooterProps {
  onNavigate: (section: NavSectionId) => void;
  onInquirySubmitted: (record: SubmittedInquiry) => void;
}

const STORAGE_KEY = 'enk_submitted_inquiries';

const QUICK_TABS: { id: NavSectionId; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'ai-tools', label: 'AI Tools', href: '#ai-tools' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function ContactFooter({
  onNavigate,
  onInquirySubmitted,
}: ContactFooterProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormInput, string>>>({});
  const [lastSubmitted, setLastSubmitted] = useState<SubmittedInquiry | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload: InquiryFormInput = { name, email, message };
    const validation = validateInquiryForm(payload);

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const record = createInquiryRecord(payload);
    setErrors({});
    setLastSubmitted(record);

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing: SubmittedInquiry[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 10)));
    } catch {
      // Ignore storage restrictions
    }

    setName('');
    setEmail('');
    setMessage('');
    onInquirySubmitted(record);
  };

  return (
    <footer id="contact" className="blueprint-grid-dark text-white py-10 border-t border-slate-800">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Minimal Dark Glass Inquiry Bar */}
        <div className="rounded-2xl border border-sky-400/20 bg-slate-900/75 p-5 sm:p-6 backdrop-blur-xl shadow-xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                Connect with Engr. Nadar Khan
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Direct email:{' '}
                <a
                  href="mailto:nkhan.ms22@gmail.com"
                  className="font-mono text-amber-300 hover:underline"
                >
                  nkhan.ms22@gmail.com
                </a>
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setFormOpen((prev) => !prev);
                setLastSubmitted(null);
              }}
              aria-expanded={formOpen}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-amber-500/15 transition-all hover:from-amber-400 hover:to-amber-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {formOpen ? (
                <>
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Close Inquiry</span>
                </>
              ) : (
                <>
                  <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Direct Inquiry</span>
                </>
              )}
            </button>
          </div>

          {formOpen && (
            <div className="mt-5 pt-5 border-t border-slate-800">
              {lastSubmitted ? (
                <div
                  data-testid="inquiry-confirmation"
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3"
                >
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" aria-hidden="true" />
                    <span className="font-semibold text-white">
                      Received, {lastSubmitted.name}
                    </span>
                    <span className="font-mono text-xs text-emerald-300">
                      {lastSubmitted.referenceId}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLastSubmitted(null)}
                    className="rounded-md border border-emerald-400/40 px-3 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/20 cursor-pointer"
                  >
                    New Note
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start"
                >
                  <div className="sm:col-span-3">
                    <label htmlFor="footer-name" className="sr-only">
                      Name
                    </label>
                    <input
                      id="footer-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder="Name"
                      className="w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-amber-400 focus:outline-none"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1 text-[11px] text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-3">
                    <label htmlFor="footer-email" className="sr-only">
                      Email
                    </label>
                    <input
                      id="footer-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="Email"
                      className="w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-amber-400 focus:outline-none"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-[11px] text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-4">
                    <label htmlFor="footer-message" className="sr-only">
                      Message
                    </label>
                    <input
                      id="footer-message"
                      type="text"
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                      }}
                      placeholder="Project brief or question"
                      className="w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-amber-400 focus:outline-none"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1 text-[11px] text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 cursor-pointer whitespace-nowrap"
                    >
                      <span>Send</span>
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Minimal Tab Links & Social Icons */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-5">
            <span>&copy; {new Date().getFullYear()} ENGR. NADAR KHAN</span>
            <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-4">
              {QUICK_TABS.map((tab) => (
                <a
                  key={tab.id}
                  href={tab.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(tab.id);
                  }}
                  className="hover:text-white transition-colors"
                >
                  {tab.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/engrnadirkhan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-slate-300 hover:border-slate-600 hover:text-white transition-colors"
            >
              <Linkedin className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://github.com/engrnadirkhan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-slate-300 hover:border-slate-600 hover:text-white transition-colors"
            >
              <Github className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
