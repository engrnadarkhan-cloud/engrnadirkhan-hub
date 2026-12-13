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
  { key: 'research', label: 'Q1 Research' },
  { key: 'controls', label: 'Controls & Billing' },
  { key: 'ai', label: 'Applied GenAI' },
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

function SystemDynamicsVisual() {
  return (
    <div
      data-testid="portfolio-sdm-visual"
      className="relative h-full w-full bg-gradient-to-b from-[#0B1120] to-[#0F172A] px-3 pt-2 pb-10 select-none"
    >
      <svg
        viewBox="0 0 360 144"
        className="h-full w-full block overflow-visible"
        role="img"
        aria-label="Stella Architect style System Dynamics model showing Adoption and Social Sustainability Index S-curve and Circular Adoption stock-and-flow diagram"
      >
        <defs>
          <linearGradient id="sdmCurveArea" x1="0" y1="15" x2="0" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="sdmStockArea" x1="0" y1="117" x2="0" y2="132" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#F43F5E" stopOpacity="0.04" />
          </linearGradient>
          <marker id="arrowMagenta" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,1 L7,4 L0,7 Z" fill="#EC4899" />
          </marker>
          <marker id="arrowAmber" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,1 L7,4 L0,7 Z" fill="#F59E0B" />
          </marker>
        </defs>

        {/* TOP HALF: Simulation Graph Box */}
        <rect
          x="10"
          y="1"
          width="340"
          height="58"
          rx="5"
          fill="#091020"
          stroke="#334155"
          strokeWidth="1"
        />
        <text
          x="180"
          y="10.5"
          textAnchor="middle"
          fill="#E2E8F0"
          fontSize="7.4"
          fontWeight="700"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          Adoption &amp; Social Sustainability Index
        </text>

        {/* Subtle Plot Gridlines */}
        <line x1="50" y1="18" x2="275" y2="18" stroke="#1E293B" strokeWidth="0.7" strokeDasharray="2 2" />
        <line x1="50" y1="28" x2="275" y2="28" stroke="#1E293B" strokeWidth="0.7" strokeDasharray="2 2" />
        <line x1="50" y1="38" x2="275" y2="38" stroke="#1E293B" strokeWidth="0.7" strokeDasharray="2 2" />
        <line x1="125" y1="15" x2="125" y2="47" stroke="#1E293B" strokeWidth="0.7" />
        <line x1="200" y1="15" x2="200" y2="47" stroke="#1E293B" strokeWidth="0.7" />

        {/* Axes */}
        <line x1="50" y1="14" x2="50" y2="47" stroke="#64748B" strokeWidth="1" />
        <line x1="50" y1="47" x2="276" y2="47" stroke="#64748B" strokeWidth="1" />

        {/* Axis Ticks & Labels */}
        <text x="45" y="19" textAnchor="end" fill="#94A3B8" fontSize="6" fontFamily="ui-monospace, monospace">100</text>
        <text x="45" y="32" textAnchor="end" fill="#94A3B8" fontSize="6" fontFamily="ui-monospace, monospace">50</text>
        <text x="45" y="47" textAnchor="end" fill="#94A3B8" fontSize="6" fontFamily="ui-monospace, monospace">0</text>
        <text x="50" y="55" textAnchor="middle" fill="#94A3B8" fontSize="5.8" fontFamily="ui-monospace, monospace">0</text>
        <text x="163" y="55" textAnchor="middle" fill="#CBD5E1" fontSize="6.4" fontFamily="ui-monospace, monospace">
          Months (0 - 100)
        </text>
        <text x="274" y="55" textAnchor="end" fill="#94A3B8" fontSize="5.8" fontFamily="ui-monospace, monospace">100</text>

        {/* S-Shaped Growth Curve */}
        <path
          d="M 52 45 C 110 44.5, 146 39, 178 27.5 C 208 17.5, 240 16.5, 274 16.5 L 274 47 L 52 47 Z"
          fill="url(#sdmCurveArea)"
        />
        <path
          d="M 52 45 C 110 44.5, 146 39, 178 27.5 C 208 17.5, 240 16.5, 274 16.5"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Legend */}
        <line x1="286" y1="29" x2="300" y2="29" stroke="#22D3EE" strokeWidth="2" />
        <text x="304" y="31.5" fill="#7DD3FC" fontSize="6.5" fontWeight="600" fontFamily="ui-sans-serif, system-ui, sans-serif">
          Adoption
        </text>

        {/* BOTTOM HALF: Stella Stock-and-Flow Diagram */}
        {/* Left & Right Boundary Clouds */}
        <path
          d="M 16 125 C 12 125, 10 120, 14 117 C 13 113, 18 110, 22 112 C 25 109, 32 111, 32 116 C 35 117, 35 124, 30 125 Z"
          fill="#0F172A"
          stroke="#38BDF8"
          strokeWidth="1.2"
        />
        <path
          d="M 329 125 C 325 125, 324 120, 327 117 C 326 113, 331 110, 335 112 C 338 109, 345 111, 345 116 C 348 117, 348 124, 343 125 Z"
          fill="#0F172A"
          stroke="#38BDF8"
          strokeWidth="1.2"
        />

        {/* Double-Line Flow Pipes (Left Inflow & Right Outflow) */}
        <line x1="34" y1="116" x2="141" y2="116" stroke="#38BDF8" strokeWidth="1.2" />
        <line x1="34" y1="121" x2="141" y2="121" stroke="#38BDF8" strokeWidth="1.2" />
        <polygon points="140,113 149,118.5 140,124" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" />

        <line x1="212" y1="116" x2="318" y2="116" stroke="#38BDF8" strokeWidth="1.2" />
        <line x1="212" y1="121" x2="318" y2="121" stroke="#38BDF8" strokeWidth="1.2" />
        <polygon points="317,113 326,118.5 317,124" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" />

        {/* Inflow Valve / Regulator ("Adoption Rate") */}
        <line x1="81" y1="104" x2="93" y2="104" stroke="#38BDF8" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="87" y1="104" x2="87" y2="111" stroke="#38BDF8" strokeWidth="1.4" />
        <circle cx="87" cy="118.5" r="7.5" fill="#0B1120" stroke="#38BDF8" strokeWidth="1.3" />
        <path d="M 83 122 C 85 121.5, 87 119, 91 115" fill="none" stroke="#F43F5E" strokeWidth="1.1" />
        <text x="87" y="137" textAnchor="middle" fill="#BAE6FD" fontSize="6.7" fontWeight="600" fontFamily="ui-sans-serif, system-ui, sans-serif">
          Adoption Rate
        </text>

        {/* Outflow Valve / Regulator ("Linear Drop-off") */}
        <line x1="266" y1="104" x2="278" y2="104" stroke="#38BDF8" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="272" y1="104" x2="272" y2="111" stroke="#38BDF8" strokeWidth="1.4" />
        <circle cx="272" cy="118.5" r="7.5" fill="#0B1120" stroke="#38BDF8" strokeWidth="1.3" />
        <path d="M 268 122 C 270 121, 272 118, 276 115" fill="none" stroke="#F59E0B" strokeWidth="1.1" />
        <text x="272" y="137" textAnchor="middle" fill="#BAE6FD" fontSize="6.7" fontWeight="600" fontFamily="ui-sans-serif, system-ui, sans-serif">
          Linear Drop-off
        </text>

        {/* Central Stock Box ("Circular Adoption") with Mini S-Curve Sparkline */}
        <rect
          x="150"
          y="104"
          width="62"
          height="30"
          rx="3"
          fill="#0F172A"
          stroke="#38BDF8"
          strokeWidth="1.5"
        />
        <path
          d="M 155 129 C 168 128.5, 178 124, 186 117 C 193 111, 200 110, 207 110 L 207 131 L 155 131 Z"
          fill="url(#sdmStockArea)"
        />
        <path
          d="M 155 129 C 168 128.5, 178 124, 186 117 C 193 111, 200 110, 207 110"
          fill="none"
          stroke="#F43F5E"
          strokeWidth="1.3"
        />
        <text
          x="181"
          y="122"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="6.3"
          fontWeight="700"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          Circular Adoption
        </text>

        {/* Auxiliary / Policy Converter Nodes */}
        {/* Node 1: Workforce Upskilling */}
        <text x="48" y="74" textAnchor="middle" fill="#E2E8F0" fontSize="6.4" fontWeight="600" fontFamily="ui-sans-serif, system-ui, sans-serif">
          Workforce Upskilling
        </text>
        <circle cx="48" cy="86" r="7.5" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.3" />
        <circle cx="51" cy="84" r="1.4" fill="#38BDF8" />

        {/* Node 2: Social Impact Loop */}
        <circle cx="181" cy="73" r="8" fill="#0F172A" stroke="#EC4899" strokeWidth="1.3" />
        <path d="M 176.5 76.5 C 179 76, 182 72, 185 70" fill="none" stroke="#F472B6" strokeWidth="1.1" />
        <text x="225" y="75" textAnchor="middle" fill="#FBCFE8" fontSize="6.4" fontWeight="600" fontFamily="ui-sans-serif, system-ui, sans-serif">
          Social Impact Loop
        </text>

        {/* Node 3: Policy Incentives */}
        <text x="312" y="74" textAnchor="middle" fill="#FDE68A" fontSize="6.4" fontWeight="600" fontFamily="ui-sans-serif, system-ui, sans-serif">
          Policy Incentives
        </text>
        <circle cx="312" cy="86" r="7.5" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.3" />
        <circle cx="309" cy="84" r="1.4" fill="#F59E0B" />

        {/* Smooth Curved Magenta / Amber Causal Feedback Arrows */}
        {/* Workforce Upskilling -> Adoption Rate */}
        <path
          d="M 55 90 C 67 96, 75 103, 81 111"
          fill="none"
          stroke="#EC4899"
          strokeWidth="1.25"
          markerEnd="url(#arrowMagenta)"
        />
        {/* Circular Adoption Stock -> Social Impact Loop */}
        <path
          d="M 157 104 C 148 92, 155 77, 171 74"
          fill="none"
          stroke="#EC4899"
          strokeWidth="1.25"
          markerEnd="url(#arrowMagenta)"
        />
        {/* Social Impact Loop -> Adoption Rate */}
        <path
          d="M 172 76 C 142 82, 114 94, 96 112"
          fill="none"
          stroke="#EC4899"
          strokeWidth="1.2"
          markerEnd="url(#arrowMagenta)"
        />
        {/* Circular Adoption Stock -> Adoption Rate feedback */}
        <path
          d="M 150 128 C 132 135, 110 132, 95 123"
          fill="none"
          stroke="#EC4899"
          strokeWidth="1.2"
          markerEnd="url(#arrowMagenta)"
        />
        {/* Circular Adoption Stock -> Linear Drop-off feedback */}
        <path
          d="M 212 128 C 230 135, 250 132, 264 123"
          fill="none"
          stroke="#EC4899"
          strokeWidth="1.2"
          markerEnd="url(#arrowMagenta)"
        />
        {/* Social Impact Loop -> Linear Drop-off */}
        <path
          d="M 189 76 C 224 81, 252 93, 266 111"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="1.2"
          markerEnd="url(#arrowAmber)"
        />
        {/* Policy Incentives -> Linear Drop-off */}
        <path
          d="M 305 90 C 293 96, 285 103, 279 111"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="1.25"
          markerEnd="url(#arrowAmber)"
        />
      </svg>
    </div>
  );
}

function ContractRagVisual() {
  return (
    <div
      data-testid="portfolio-rag-visual"
      className="relative h-full w-full bg-gradient-to-b from-[#0B1120] to-[#0F172A] px-3 pt-2.5 pb-10 select-none"
    >
      <svg
        viewBox="0 0 360 140"
        className="h-full w-full block overflow-visible"
        role="img"
        aria-label="Clause-grounded Vector RAG workflow transforming FIDIC Contracts and KPPRA Rules through structured prompt engineering into a verified citation output"
      >
        <defs>
          <linearGradient id="ragNodeGlow" x1="130" y1="36" x2="226" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.14" />
          </linearGradient>
          <marker id="ragArrowAmber" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,1 L7,4 L0,7 Z" fill="#F59E0B" />
          </marker>
          <marker id="ragArrowEmerald" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,1 L7,4 L0,7 Z" fill="#10B981" />
          </marker>
        </defs>

        {/* Subtle Architectural Background Grid */}
        <line x1="0" y1="35" x2="360" y2="35" stroke="#1E293B" strokeWidth="0.6" />
        <line x1="0" y1="70" x2="360" y2="70" stroke="#1E293B" strokeWidth="0.6" />
        <line x1="0" y1="105" x2="360" y2="105" stroke="#1E293B" strokeWidth="0.6" />
        <line x1="120" y1="0" x2="120" y2="140" stroke="#1E293B" strokeWidth="0.6" />
        <line x1="236" y1="0" x2="236" y2="140" stroke="#1E293B" strokeWidth="0.6" />

        {/* Column Header Micro Labels */}
        <text x="54" y="11" textAnchor="middle" fill="#94A3B8" fontSize="6" fontWeight="700" letterSpacing="0.8" fontFamily="ui-monospace, monospace">
          SOURCE CORPUS
        </text>
        <text x="178" y="11" textAnchor="middle" fill="#FDE68A" fontSize="6" fontWeight="700" letterSpacing="0.8" fontFamily="ui-monospace, monospace">
          RETRIEVAL ENGINE
        </text>
        <text x="300" y="11" textAnchor="middle" fill="#6EE7B7" fontSize="6" fontWeight="700" letterSpacing="0.8" fontFamily="ui-monospace, monospace">
          VERIFIED OUTPUT
        </text>

        {/* LEFT NODE: Stacked Dark-Glass Document Badges */}
        {/* Document 1: FIDIC Contracts */}
        <rect x="6" y="19" width="98" height="48" rx="6" fill="#0F172A" stroke="#38BDF8" strokeOpacity="0.65" strokeWidth="1.2" />
        <rect x="13" y="25" width="9" height="11" rx="1.5" fill="#0284C7" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="0.9" />
        <line x1="15.5" y1="29" x2="19.5" y2="29" stroke="#BAE6FD" strokeWidth="0.8" />
        <line x1="15.5" y1="32" x2="19.5" y2="32" stroke="#BAE6FD" strokeWidth="0.8" />
        <text x="27" y="33.5" fill="#F8FAFC" fontSize="7.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">
          FIDIC Contracts
        </text>
        {/* Indexed Text-Chunk Lines */}
        <rect x="13" y="42" width="22" height="4" rx="1.5" fill="#38BDF8" fillOpacity="0.8" />
        <rect x="38" y="42" width="56" height="4" rx="1.5" fill="#334155" />
        <rect x="13" y="50" width="46" height="4" rx="1.5" fill="#334155" />
        <rect x="62" y="50" width="28" height="4" rx="1.5" fill="#38BDF8" fillOpacity="0.45" />
        <rect x="13" y="58" width="66" height="3.5" rx="1.5" fill="#1E293B" />

        {/* Document 2: KPPRA Rules */}
        <rect x="6" y="76" width="98" height="48" rx="6" fill="#0F172A" stroke="#F59E0B" strokeOpacity="0.65" strokeWidth="1.2" />
        <rect x="13" y="82" width="9" height="11" rx="1.5" fill="#D97706" fillOpacity="0.25" stroke="#F59E0B" strokeWidth="0.9" />
        <line x1="15.5" y1="86" x2="19.5" y2="86" stroke="#FDE68A" strokeWidth="0.8" />
        <line x1="15.5" y1="89" x2="19.5" y2="89" stroke="#FDE68A" strokeWidth="0.8" />
        <text x="27" y="90.5" fill="#F8FAFC" fontSize="7.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">
          KPPRA Rules
        </text>
        {/* Indexed Text-Chunk Lines */}
        <rect x="13" y="99" width="44" height="4" rx="1.5" fill="#334155" />
        <rect x="60" y="99" width="32" height="4" rx="1.5" fill="#F59E0B" fillOpacity="0.8" />
        <rect x="13" y="107" width="28" height="4" rx="1.5" fill="#F59E0B" fillOpacity="0.45" />
        <rect x="44" y="107" width="50" height="4" rx="1.5" fill="#334155" />
        <rect x="13" y="115" width="60" height="3.5" rx="1.5" fill="#1E293B" />

        {/* Data Flow Lines: Left -> Center */}
        <path
          d="M 104 43 C 118 43, 118 64, 130 66"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="1.4"
          strokeDasharray="3 2"
          markerEnd="url(#ragArrowAmber)"
        />
        <path
          d="M 104 100 C 118 100, 118 79, 130 77"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="1.4"
          strokeDasharray="3 2"
          markerEnd="url(#ragArrowAmber)"
        />

        {/* CENTER NODE: Glowing Slate/Gold Retrieval & Prompt Engine */}
        <rect
          x="132"
          y="33"
          width="92"
          height="78"
          rx="9"
          fill="url(#ragNodeGlow)"
          stroke="#F59E0B"
          strokeOpacity="0.7"
          strokeWidth="1.3"
        />
        <rect
          x="136"
          y="37"
          width="84"
          height="70"
          rx="6"
          fill="#0F172A"
          fillOpacity="0.9"
          stroke="#334155"
          strokeWidth="0.9"
        />
        {/* Vector Geometry Emblem */}
        <circle cx="163" cy="54" r="3.5" fill="#38BDF8" fillOpacity="0.3" stroke="#38BDF8" strokeWidth="1.1" />
        <circle cx="178" cy="48" r="4" fill="#F59E0B" fillOpacity="0.35" stroke="#FBBF24" strokeWidth="1.2" />
        <circle cx="193" cy="54" r="3.5" fill="#10B981" fillOpacity="0.3" stroke="#34D399" strokeWidth="1.1" />
        <line x1="166" y1="53" x2="174" y2="49.5" stroke="#94A3B8" strokeWidth="1" />
        <line x1="182" y1="49.5" x2="190" y2="53" stroke="#94A3B8" strokeWidth="1" />

        <text x="178" y="72" textAnchor="middle" fill="#FEF3C7" fontSize="7.6" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">
          Vector RAG +
        </text>
        <text x="178" y="83" textAnchor="middle" fill="#F8FAFC" fontSize="7.6" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">
          Structured Prompt
        </text>
        <text x="178" y="96" textAnchor="middle" fill="#94A3B8" fontSize="5.8" fontFamily="ui-monospace, monospace">
          Clause-Grounded Index
        </text>

        {/* Data Flow Line: Center -> Right */}
        <path
          d="M 224 72 L 241 72"
          fill="none"
          stroke="#10B981"
          strokeWidth="1.6"
          markerEnd="url(#ragArrowEmerald)"
        />

        {/* RIGHT NODE: Verified Response Card */}
        <rect
          x="244"
          y="21"
          width="110"
          height="102"
          rx="7"
          fill="#0F172A"
          stroke="#10B981"
          strokeOpacity="0.7"
          strokeWidth="1.25"
        />

        {/* Prominent Emerald-Green Verification Badge */}
        <rect
          x="250"
          y="27"
          width="98"
          height="25"
          rx="4.5"
          fill="#059669"
          fillOpacity="0.28"
          stroke="#10B981"
          strokeWidth="1"
        />
        <text x="255" y="37" fill="#6EE7B7" fontSize="6.4" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">
          ✓ Verified Citation:
        </text>
        <text x="255" y="47" fill="#ECFDF5" fontSize="6.4" fontWeight="700" fontFamily="ui-monospace, monospace">
          Clause 44.1 / Rule 36(b)
        </text>

        {/* Extracted Clause Text Lines */}
        <text x="251" y="65" fill="#E2E8F0" fontSize="6.2" fontWeight="600" fontFamily="ui-sans-serif, system-ui, sans-serif">
          Extension of Time &amp; Bid
        </text>
        <text x="251" y="75" fill="#CBD5E1" fontSize="6" fontFamily="ui-sans-serif, system-ui, sans-serif">
          Evaluation criteria matched
        </text>
        <text x="251" y="85" fill="#CBD5E1" fontSize="6" fontFamily="ui-sans-serif, system-ui, sans-serif">
          to statutory contract text.
        </text>

        <line x1="251" y1="95" x2="347" y2="95" stroke="#1E293B" strokeWidth="1" />
        <rect x="251" y="102" width="52" height="3.5" rx="1.5" fill="#334155" />
        <text x="251" y="115" fill="#34D399" fontSize="5.8" fontWeight="600" fontFamily="ui-monospace, monospace">
          Source Verified · 100% Grounded
        </text>
      </svg>
    </div>
  );
}

function PortfolioCard({ project }: { project: PortfolioProject }) {
  const [imgError, setImgError] = useState(false);
  const accent = CARD_ACCENTS[project.accent];
  const isCustomDiagram =
    project.id === 'circular-construction-sd' || project.id === 'applied-ai-prototypes';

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
        <div className="relative h-48 w-full overflow-hidden bg-[#0B1120]">
          {project.id === 'circular-construction-sd' ? (
            <SystemDynamicsVisual />
          ) : project.id === 'applied-ai-prototypes' ? (
            <ContractRagVisual />
          ) : !imgError ? (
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
            className={`pointer-events-none absolute inset-x-0 bottom-0 ${
              isCustomDiagram
                ? 'h-12 bg-gradient-to-t from-[#091122] via-[#091122]/80 to-transparent'
                : 'inset-0 bg-gradient-to-t from-[#091122]/90 via-[#091122]/30 to-transparent'
            }`}
          />
          <div className="absolute bottom-2.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
            <span
              className={`font-mono text-[11px] font-semibold whitespace-nowrap shrink-0 ${accent.categoryText}`}
            >
              {project.categoryLabel}
            </span>
            <span className="font-mono text-[10.5px] text-slate-200 whitespace-nowrap">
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
