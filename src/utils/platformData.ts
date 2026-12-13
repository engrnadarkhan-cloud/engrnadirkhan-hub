export type PortfolioCategory = 'all' | 'controls' | 'research' | 'ai';
export type AuthMode = 'signin' | 'signup';
export type NavSectionId = 'home' | 'portfolio' | 'services' | 'ai-tools' | 'contact';

export interface PortfolioProject {
  id: string;
  category: Exclude<PortfolioCategory, 'all'>;
  categoryLabel: string;
  title: string;
  summary: string;
  imagePath: string;
  imageAlt: string;
  metrics: string[];
  deliverables: string[];
  accent: 'amber' | 'emerald' | 'sky';
}

export interface ServiceItem {
  id: string;
  title: string;
  caption: string;
  accent: 'sky' | 'emerald' | 'amber' | 'indigo';
  tag: string;
}

export interface InquiryFormInput {
  name: string;
  email: string;
  whatsapp?: string;
  phone?: string;
  message: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormInput, string>>;
}

export interface SubmittedInquiry extends InquiryFormInput {
  referenceId: string;
  submittedAt: string;
}

export interface AuthFormInput {
  mode: AuthMode;
  fullName: string;
  email: string;
  password: string;
}

export interface AuthValidationResult {
  valid: boolean;
  errors: Partial<Record<'fullName' | 'email' | 'password', string>>;
}

export interface DemoUser {
  fullName: string;
  email: string;
  provider: 'email' | 'google';
}

export const PROFILE_IMAGE_PATH = '/assets/aistudio/1772925336733_1__97a3410b.png';
export const HERO_IMAGE_PATH =
  '/src/assets/images/hero_engineering_bridge_1797159671578.jpg';
export const PORTFOLIO_CONTROLS_IMAGE_PATH =
  '/src/assets/images/bento_civil_construction_1797159672264.jpg';
export const PORTFOLIO_BLUEPRINT_IMAGE_PATH =
  '/src/assets/images/bento_structural_blueprint_1797159672572.jpg';
export const INTERACTIVE_PORTFOLIO_URL = 'https://nadar-khan-portfolio.vercel.app';
export const CONTACT_EMAIL = 'ce16.nadarkhan@gmail.com';

export const HERO_CREDENTIALS = [
  { label: 'PEC Registered', value: 'Civil Engineer', tone: 'emerald' },
  { label: 'SUIT Peshawar', value: 'BS Civil Gold Medalist', tone: 'amber' },
  { label: 'NUST Islamabad', value: 'MS Construction Engineering & Management', tone: 'sky' },
  { label: 'Q1 Elsevier', value: 'Social Sustainability in Circular Construction', tone: 'indigo' },
] as const;

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: '2d-drawing',
    title: '2D Drawing',
    caption: 'Architectural floor plans, working drawings & CAD drafting (AutoCAD).',
    accent: 'sky',
    tag: 'AutoCAD',
  },
  {
    id: '3d-modeling',
    title: '3D Modeling',
    caption: 'Residential 3D building modeling & exterior visualization (Revit).',
    accent: 'emerald',
    tag: 'Revit BIM',
  },
  {
    id: 'project-planning-controls',
    title: 'Project Planning & Controls',
    caption: 'Primavera P6 scheduling, baselines & progress tracking.',
    accent: 'amber',
    tag: 'Primavera P6',
  },
  {
    id: 'gen-ai-solutions',
    title: 'Gen AI Solutions',
    caption: 'Custom AI workflows & automation tools for engineering tasks.',
    accent: 'indigo',
    tag: 'AI Workflows',
  },
];

export const AI_TOOL_PLACEHOLDER_SLOTS = [
  { id: 'slot-01', label: 'Module Slot 01', accent: 'sky' },
  { id: 'slot-02', label: 'Module Slot 02', accent: 'amber' },
  { id: 'slot-03', label: 'Module Slot 03', accent: 'emerald' },
] as const;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'planning-project-controls',
    category: 'controls',
    categoryLabel: 'Project Controls',
    title: 'Construction Planning & Controls',
    summary:
      'Primavera P6 baseline schedules, S-curve tracking, and structured progress monitoring workflows.',
    imagePath: PORTFOLIO_CONTROLS_IMAGE_PATH,
    imageAlt: 'Civil infrastructure viaduct construction and site execution at dusk',
    metrics: ['Primavera P6', 'S-Curves'],
    deliverables: ['Baseline Schedules', 'Progress Tracking', 'Delay Analysis'],
    accent: 'amber',
  },
  {
    id: 'circular-construction-sd',
    category: 'research',
    categoryLabel: 'Q1 Research',
    title: 'Circular Construction System Dynamics',
    summary:
      'Peer-reviewed Q1 Elsevier research modeling material circularity and lifecycle feedback loops.',
    imagePath: PORTFOLIO_BLUEPRINT_IMAGE_PATH,
    imageAlt: 'Precision structural engineering blueprint and architectural CAD layout',
    metrics: ['Elsevier Q1', 'System Dynamics'],
    deliverables: ['Causal Loop Modeling', 'Material Reuse Flows', 'Policy Simulation'],
    accent: 'emerald',
  },
  {
    id: 'applied-ai-prototypes',
    category: 'ai',
    categoryLabel: 'Applied AI',
    title: 'Applied AI Workflow Prototypes',
    summary:
      'Structured prompt engineering and automated workflow pipelines tailored for engineering tasks.',
    imagePath: HERO_IMAGE_PATH,
    imageAlt: 'Cable-stayed civil engineering bridge structure representing applied structural AI',
    metrics: ['Prompt Systems', 'Automation'],
    deliverables: ['Document Parsing', 'Structured Prompts', 'Workflow Automation'],
    accent: 'sky',
  },
];

export function filterPortfolioByCategory(
  projects: PortfolioProject[],
  category: PortfolioCategory
): PortfolioProject[] {
  if (category === 'all') return projects;
  return projects.filter((project) => project.category === category);
}

export function countPortfolioByCategory(
  projects: PortfolioProject[]
): Record<PortfolioCategory, number> {
  return {
    all: projects.length,
    controls: projects.filter((p) => p.category === 'controls').length,
    research: projects.filter((p) => p.category === 'research').length,
    ai: projects.filter((p) => p.category === 'ai').length,
  };
}

export function validateInquiryForm(
  input: InquiryFormInput
): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormInput, string>> = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Enter your name.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = 'Enter a valid email.';
  }

  const whatsapp = (input.whatsapp ?? '').trim();
  if (whatsapp.length > 0 && whatsapp.replace(/\D/g, '').length < 7) {
    errors.whatsapp = 'Enter a valid WhatsApp number.';
  }

  const phone = (input.phone ?? '').trim();
  if (phone.length > 0 && phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Enter a valid phone number.';
  }

  if (input.message.trim().length < 5) {
    errors.message = 'Add your query or message.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateAuthForm(input: AuthFormInput): AuthValidationResult {
  const errors: Partial<Record<'fullName' | 'email' | 'password', string>> = {};

  if (input.mode === 'signup' && input.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (input.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createInquiryRecord(
  input: InquiryFormInput,
  now: Date = new Date()
): SubmittedInquiry {
  const year = now.getFullYear();
  const suffix = String(now.getTime()).slice(-5);
  return {
    name: input.name.trim(),
    email: input.email.trim(),
    whatsapp: (input.whatsapp ?? '').trim(),
    phone: (input.phone ?? '').trim(),
    message: input.message.trim(),
    referenceId: `ENK-${year}-${suffix}`,
    submittedAt: now.toISOString(),
  };
}
