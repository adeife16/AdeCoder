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
import dexturboImg from '../assets/projects/dexturbo.webp';
import lerggaImg from '../assets/projects/lergga.png';
import oshowoImg from '../assets/projects/oshowo-placeholder.svg';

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
    featured: false,
    title: 'Lergga',
    status: 'Live',
    year: '2026',
    dates: '2026',
    image: lerggaImg,
    imageAlt: 'Lergga multi-tenant investment operations platform preview placeholder',
    stack: ['Nuxt 4', 'Vue 3', 'TypeScript', 'Express 5', 'PostgreSQL', 'Redis / BullMQ', 'Tailwind CSS'],
    summary:
      'Multi-tenant investment operations platform for fund and financial-services teams, uniting IAM, KYC/AML compliance, double-entry general ledger, NAV valuation, treasury, HR, documents, and reporting across 24 backend modules and 55 staff views.',
    whyBuilt:
      'Built as an end-to-end reference architecture for regulated financial operations where tenant isolation, maker-checker approvals, reversible financial postings, and tamper-evident audit trails must be enforced at the database layer rather than relying on application conventions alone.',
    learned:
      'Enforcing tenant isolation with PostgreSQL RLS and a non-superuser runtime role, guarding append-only hash-chained audits and immutable posted journals with database triggers, and preventing API/client drift via CI-verified OpenAPI contract generation.',
    demo: 'https://lergga-cient.vercel.app',
    codeUrl: 'https://github.com/adeife16/Lergga',
  },
  {
    code: 'P-03',
    kind: 'personal',
    featured: false,
    title: 'Oshowo',
    status: 'Live',
    year: '2025',
    dates: '2025',
    image: oshowoImg,
    imageAlt: 'Oshowo offline-first retail and POS platform preview placeholder',
    stack: ['Node.js', 'Express 5', 'PostgreSQL', 'Kysely', 'Next.js 15', 'React Native / Expo', 'Tauri v2', 'SQLite'],
    summary:
      'Multi-tenant, offline-first retail management and Point-of-Sale (POS) platform spanning an Express 5/PostgreSQL event-sourced sync engine, Next.js 15 BFF admin dashboard, Expo mobile POS, Tauri v2 desktop POS, and shared TypeScript contracts.',
    whyBuilt:
      'Built to solve unreliable checkout connectivity, multi-store inventory drift, and floating-point currency errors for retail and wholesale businesses—allowing cashiers to ring up sales, print Bluetooth thermal receipts, and track stock completely offline with deterministic reconciliation.',
    learned:
      'Standardizing on integer minor-unit (kobo) accounting early eliminates rounding drift across discounts and split payments; extracting shared Zod contracts and an adapter-based sync engine keeps mobile, desktop, and server aligned; and a Next.js BFF with HttpOnly cookies and EdDSA JWTs closes XSS token-theft vectors.',
    demo: 'https://oshowo-admin-web.vercel.app/',
    codeUrl: 'https://github.com/adeife16/Oshowo',
  },
];

export const workProjects = projects
  .filter((p) => p.kind === 'work')
  .sort((a, b) => (b.sortOrder || 0) - (a.sortOrder || 0));

export const personalProjects = projects.filter((p) => p.kind === 'personal');

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
