/**
 * Single source of truth for portfolio projects.
 * Every entry is explicitly tagged with `kind: 'work' | 'personal'`.
 *
 * Confidential work projects: set `restricted: true` (and optional `restrictedNote`)
 * to display the "Details restricted" notice and suppress external links.
 */

import capitalplusImg from '../assets/projects/capitalplus.webp';
import flashTransferImg from '../assets/projects/flash-transfer.webp';
import mentplaceImg from '../assets/projects/mentplace.webp';
import madiavoImg from '../assets/projects/madiavo.webp';
import prescImg from '../assets/projects/presc.webp';
import horaceImg from '../assets/projects/horace.webp';
import dexturboImg from '../assets/projects/dexturbo.webp';
import metaLeadHunterImg from '../assets/projects/meta_lead_hunter.webp';
import streatImg from '../assets/projects/streat.webp';

export const projects = [
  // =========================================================================
  // WORK PROJECTS (reverse-chronological via sortOrder)
  // =========================================================================
  {
    code: 'W-03',
    kind: 'work',
    featured: true,
    title: 'MentorPlace',
    company: 'Careerlab Nigeria',
    role: 'Fullstack Developer',
    year: '2026',
    dates: '2026-2026',
    sortOrder: 202606,
    image: mentplaceImg,
    imageAlt: 'MentorPlace mentorship booking platform preview',
    stack: ['Nuxt', 'TypeScript', 'Laravel', 'PostgreSQL'],
    summary:
      'African-focused mentorship marketplace where clients book vetted career professionals for single sessions or renewable monthly mentorships.',
    problem:
      'Professionals and mentees lacked a structured platform for discovering vetted mentors, booking one-off sessions, and managing recurring monthly mentorship plans.',
    contribution:
      'Developed the full-stack application with Nuxt/TypeScript on the frontend and Laravel/PostgreSQL on the backend, covering mentor discovery, session booking, and recurring subscription flows.',
    constraints:
      'Handled payment integration with recurring billing, timezone-aware scheduling for mentors and mentees across Africa, and calendar conflict resolution.',
    outcome:
      'Shipped live marketplace at mentplace.com. [PLACEHOLDER: Add user/booking metrics if available]',
    demo: 'https://mentplace.com',
    demoLabel: 'Live Site',
    codeUrl: '',
    restricted: false,
    restrictedNote: '',
  },
  {
    code: 'W-01',
    kind: 'work',
    featured: true,
    title: 'Finance ERP & Investment Platform',
    company: 'CapitalPlus Asset Management',
    role: 'Fullstack Developer',
    year: '2025',
    dates: 'Feb 2025 – Present',
    sortOrder: 202502,
    image: capitalplusImg,
    imageAlt: 'Finance ERP & Investment Platform dashboard interface',
    stack: ['Nuxt', 'Vue.js', 'TypeScript', 'Laravel', 'PostgreSQL', 'WebSockets'],
    summary:
      'Full-stack ERP and investment management platform spanning Treasury, Accounting, Investments, KYC, Compliance, HR, and Document Management.',
    problem:
      'The firm needed a unified operational system to manage investor portfolios, treasury workflows, double-entry accounting, and regulatory compliance across web and mobile clients.',
    contribution:
      'Built 26+ Laravel API controllers and a 60-model relational schema; implemented a double-entry accounting engine with General Ledger, maker-checker approvals, period locking, portfolio/NAV valuation, KYC/AML/BVN/NIN workflows, and Nuxt/Vue ERP & analytics interfaces with typed TypeScript composables.',
    constraints:
      'Strict maker-checker segregation of duties so no single user can create, approve, and execute sensitive financial transactions, backed by immutable audit trails and compliance gating before wallet or investment activity.',
    outcome:
      'Delivered comprehensive financial reporting (Trial Balance, Income Statement, Balance Sheet, Cash Flow, NAV Ledger, Audit Reports) in live production.',
    demo: 'https://capital-plus-erp.vercel.app',
    demoLabel: 'Demo Link',
    codeUrl: '',
    restricted: false,
    restrictedNote: '',
  },
  {
    code: 'W-02',
    kind: 'work',
    featured: true,
    title: 'Flash Transfer',
    company: 'Apex Tech Services (Client)',
    role: 'Backend Developer',
    year: '2024',
    dates: '2024-2024',
    sortOrder: 202401,
    image: flashTransferImg,
    imageAlt: 'Flash Transfer cryptocurrency exchange interface',
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'WebSockets', 'Web3'],
    summary:
      'Cryptocurrency exchange platform featuring real-time asset exchange, non-custodial wallet management, and user administration.',
    problem:
      'Needed a reliable exchange backend capable of handling live cryptocurrency transfers, wallet operations, and real-time market updates securely.',
    contribution:
      'Built backend services and APIs for crypto exchange workflows, non-custodial wallet management, WebSocket updates, and user access controls.',
    constraints:
      'Wallet and transfer workflows required strict authorization and transaction-state validation, while real-time market updates needed to remain consistent across connected clients.',
    outcome:
      'Delivered backend APIs for exchange, wallet, and user-management workflows, with real-time updates supporting a responsive trading experience.',
    demo: 'https://flash-transfer.com',
    demoLabel: 'Live Site',
    codeUrl: '',
    restricted: false,
    restrictedNote: '',
  },
  {
    code: 'P-02',
    kind: 'work',
    featured: false,
    title: 'DexTurbo',
    company: 'Apex Tech Services (Client)',
    role: 'Fullstack Developer',
    year: '2023',
    dates: '2023-2023',
    image: dexturboImg,
    imageAlt: 'DexTurbo Web3 finance platform preview',
    stack: ['Vue.js', 'Inertia', 'Laravel', 'PostgreSQL', 'WebSockets', 'Web3'],
    summary:
      'Web3 finance and digital asset platform providing tokenization, staking, and decentralized trading workflows.',
    whyBuilt:
      'Built to explore practical digital-asset workflows and how a familiar Laravel and Inertia stack could support tokenization, staking, and decentralized trading.',
    learned:
      'Learned to keep wallet interactions and asynchronous transaction states clear in the Vue interface, while using real-time updates to keep users informed as activity changes.',
    demo: 'https://dexturbo.com',
    demoLabel: 'Live Site',
    codeUrl: '',
  },

  // =========================================================================
  // PERSONAL PROJECTS
  // =========================================================================
  {
    code: 'P-01',
    kind: 'personal',
    featured: true,
    title: 'Horace V-2',
    status: 'In Progress',
    year: '[Year]',
    dates: '[PLACEHOLDER: Year]',
    image: horaceImg,
    imageAlt: 'Horace V-2 school management platform interface',
    stack: ['Nuxt 3', 'Node.js', 'MySQL'],
    summary:
      'Multi-school management platform supporting multi-role access, student and teacher management, report generation, and online exams.',
    whyBuilt:
      'Built to overcome architectural limitations from the first iteration of Horace and explore multi-tenant school workflows, role separation, and automated academic reporting.',
    learned:
      '[PLACEHOLDER: Add key architectural or Nuxt 3 / Node.js lessons learned while building Horace V-2]',
    demo: '',
    codeUrl: 'https://github.com/adeife16/Horace-v2',
  },
  {
    code: 'P-03',
    kind: 'personal',
    featured: false,
    title: 'Meta Lead Hunter',
    status: 'Archived',
    year: '[Year]',
    dates: '[PLACEHOLDER: Year]',
    image: metaLeadHunterImg,
    imageAlt: 'Meta Lead Hunter interface preview',
    stack: ['[PLACEHOLDER: Stack]'],
    summary: '[PLACEHOLDER: One-sentence summary of Meta Lead Hunter.]',
    whyBuilt: '[PLACEHOLDER: Explain why you built Meta Lead Hunter.]',
    learned: '[PLACEHOLDER: Add key technical takeaways from this build.]',
    demo: '',
    codeUrl: '',
  },
  {
    code: 'P-04',
    kind: 'personal',
    featured: false,
    title: 'Streat',
    status: 'In Progress',
    year: '[Year]',
    dates: '[PLACEHOLDER: Year]',
    image: streatImg,
    imageAlt: 'Streat application preview',
    stack: ['[PLACEHOLDER: Stack]'],
    summary: '[PLACEHOLDER: One-sentence summary of Streat.]',
    whyBuilt: '[PLACEHOLDER: Explain why you built Streat.]',
    learned: '[PLACEHOLDER: Add key technical takeaways from this build.]',
    demo: '',
    codeUrl: '',
  },
];

export const workProjects = projects
  .filter((p) => p.kind === 'work')
  .sort((a, b) => (b.sortOrder || 0) - (a.sortOrder || 0));

export const personalProjects = projects.filter((p) => p.kind === 'personal');

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
