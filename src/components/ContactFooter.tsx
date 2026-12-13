import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
  User,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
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
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormInput, string>>>({});
  const [lastSubmitted, setLastSubmitted] = useState<SubmittedInquiry | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload: InquiryFormInput = { name, email, whatsapp, phone, message };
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
    setWhatsapp('');
    setPhone('');
    setMessage('');
    onInquirySubmitted(record);
  };

  const mailtoHref = lastSubmitted
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        `Website Inquiry from ${lastSubmitted.name} (${lastSubmitted.referenceId})`
      )}&body=${encodeURIComponent(
        `Name: ${lastSubmitted.name}\nEmail: ${lastSubmitted.email}\nWhatsApp: ${
          lastSubmitted.whatsapp || 'N/A'
        }\nPhone: ${lastSubmitted.phone || 'N/A'}\n\nQuery:\n${lastSubmitted.message}`
      )}`
    : `mailto:${CONTACT_EMAIL}`;

  return (
    <footer
      id="contact"
      className="scroll-mt-16 blueprint-grid-dark text-white py-12 border-t border-slate-800"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Compact Dark Glass Quick-Contact Card */}
        <div className="rounded-2xl border border-sky-400/20 bg-slate-900/80 p-6 sm:p-7 backdrop-blur-xl shadow-xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Side: Direct Email & Short Prompt */}
            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-1.5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                  Direct Contact
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                  Connect with Engr. Nadar Khan
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                  Send your engineering query directly here or reach out by email for CAD, Revit, Primavera P6, or AI workflow projects.
                </p>
              </div>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2.5 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-2.5 text-xs sm:text-sm font-mono font-semibold text-amber-300 transition-colors hover:border-amber-400/60 hover:bg-amber-500/15"
              >
                <Mail className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>

            {/* Right Side: Always-Visible Compact Query Form */}
            <div className="lg:col-span-7">
              {lastSubmitted ? (
                <div
                  data-testid="inquiry-confirmation"
                  className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-white">
                          Thank you, {lastSubmitted.name} — Query saved
                        </p>
                        <p className="font-mono text-xs text-emerald-300">
                          Ref: {lastSubmitted.referenceId}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLastSubmitted(null)}
                      className="rounded-lg border border-emerald-400/40 px-3 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/20 cursor-pointer"
                    >
                      New Query
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-400 px-3.5 py-2 text-xs font-bold text-slate-950 hover:from-amber-400 hover:to-amber-300 transition-all"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Send via Email App</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="Quick Contact Form"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  <div>
                    <label htmlFor="footer-name" className="mb-1 block font-mono text-[11px] font-medium text-slate-300">
                      Name
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                      <input
                        id="footer-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder="Your Name"
                        className="w-full rounded-lg border border-slate-700 bg-slate-950/80 pl-9 pr-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                    {errors.name && (
                      <p role="alert" className="mt-1 text-[11px] text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="footer-email" className="mb-1 block font-mono text-[11px] font-medium text-slate-300">
                      Email
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                      <input
                        id="footer-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-slate-700 bg-slate-950/80 pl-9 pr-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                    {errors.email && (
                      <p role="alert" className="mt-1 text-[11px] text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="footer-whatsapp" className="mb-1 block font-mono text-[11px] font-medium text-slate-300">
                      WhatsApp for Contact
                    </label>
                    <div className="relative">
                      <MessageCircle className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <input
                        id="footer-whatsapp"
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => {
                          setWhatsapp(e.target.value);
                          if (errors.whatsapp) setErrors((p) => ({ ...p, whatsapp: undefined }));
                        }}
                        placeholder="+92 3XX XXXXXXX"
                        className="w-full rounded-lg border border-slate-700 bg-slate-950/80 pl-9 pr-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                      />
                    </div>
                    {errors.whatsapp && (
                      <p role="alert" className="mt-1 text-[11px] text-rose-400">
                        {errors.whatsapp}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="footer-phone" className="mb-1 block font-mono text-[11px] font-medium text-slate-300">
                      Phone No
                    </label>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                      <input
                        id="footer-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                        }}
                        placeholder="Phone Number"
                        className="w-full rounded-lg border border-slate-700 bg-slate-950/80 pl-9 pr-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
                      />
                    </div>
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-[11px] text-rose-400">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="footer-message" className="mb-1 block font-mono text-[11px] font-medium text-slate-300">
                      Message / Query
                    </label>
                    <textarea
                      id="footer-message"
                      rows={2}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                      }}
                      placeholder="Write your query or project details..."
                      className="w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none resize-none"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1 text-[11px] text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2 flex justify-end pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-amber-500/15 transition-all hover:-translate-y-0.5 hover:from-amber-400 hover:to-amber-300 cursor-pointer whitespace-nowrap"
                    >
                      <span>Send Query</span>
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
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
