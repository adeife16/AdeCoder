/**
 * Career timeline and grouped skills sourced from Opeyemi_Dada.pdf.
 */

export const careerTimeline = [
  {
    id: 'capitalplus',
    organization: 'CapitalPlus Asset Management',
    role: 'Fullstack Developer',
    location: 'Lagos, NG',
    dates: 'Feb 2025 – Present',
    stack: ['Laravel', 'Nuxt', 'Vue.js', 'TypeScript', 'PostgreSQL', 'REST API'],
    highlights: [
      'Develop Laravel backend across 26+ API controllers covering Treasury, Accounting, Investments, KYC, Compliance, HR, and Document Management.',
      'Implemented a double-entry accounting engine with General Ledger, Chart of Accounts, maker-checker approvals, period locking, and event-triggered journal posting.',
      'Delivered financial reporting across Trial Balance, Income Statement, Balance Sheet, Cash Flow, bank reconciliation, fixed assets, portfolio valuation, NAV ledger, and audit reports.',
      'Built Nuxt/Vue ERP and analytics interfaces backed by typed TypeScript composables and a 60-model relational database schema.',
    ],
  },
  {
    id: 'apextech',
    organization: 'Apex Tech Services',
    role: 'Fullstack Developer',
    location: 'Lagos, NG',
    dates: 'Oct 2021 – Dec 2024',
    stack: ['Vue.js', 'React', 'Next.js', 'Node.js', 'Express.js', 'Laravel', 'PHP', 'SQL / NoSQL'],
    highlights: [
      'Designed, developed, and maintained scalable web applications and cross-platform mobile integrations tailored to diverse client requirements.',
      'Built responsive frontends with Vue.js, React.js, and Next.js, paired with RESTful APIs and backend business logic in Node.js, Express.js, Laravel, and PHP.',
      'Designed and optimized relational and NoSQL databases, integrating third-party services, payment gateways, authentication systems, and RBAC security controls.',
      'Led production troubleshooting, debugging, performance optimization, and Linux/cloud server deployments alongside code reviews and technical documentation.',
    ],
  },
  {
    id: 'fpi',
    organization: 'The Federal Polytechnic, Ilaro',
    role: 'HND — Computer Engineering',
    location: 'Ilaro, NG',
    dates: 'Education',
    stack: ['Computer Architecture', 'Software Engineering', 'Network Security', 'Embedded Systems', 'Machine Learning'],
    highlights: [
      'Relevant coursework: Embedded System Design, Machine Learning and Data Mining, Computer Architecture, Network Security, Software Engineering, and Electronic Circuit Design.',
    ],
  },
];

export const skillGroups = [
  {
    area: 'Languages & Frameworks',
    items: [
      'PHP / Laravel',
      'JavaScript / TypeScript',
      'Node.js / Express.js',
      'Vue.js / Nuxt',
      'React / Next.js',
      'Python / FastAPI',
    ],
  },
  {
    area: 'Architecture & Data',
    items: [
      'System Design & Architecture',
      'Database Schema Design',
      'PostgreSQL / MySQL',
      'REST API Design',
      'Microservices & Event-Driven Systems',
      'AWS Lambda & Message Queues',
    ],
  },
  {
    area: 'Delivery & Practices',
    items: [
      'Production Debugging & Root-Cause Analysis',
      'Performance Optimization & Caching',
      'Unit & End-to-End Testing',
      'Load Testing & Search Optimization',
      'Code Review & Release Management',
    ],
  },
];
