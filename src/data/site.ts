export interface NavLink {
  label: string;
  href: string;
}

export interface ProofMetric {
  value: string;
  label: string;
  detail: string;
}

export interface PracticeDivision {
  id: string;
  index: string;
  tabLabel: string;
  title: string;
  summary: string;
  experienceHighlight: string;
  experienceContext: string;
  deliverables: string[];
  tools: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface PortfolioProject {
  name: string;
  sector: string;
  url: string;
  /** True when URL is a placeholder awaiting live deployment swap. */
  isPlaceholderUrl: boolean;
  statusLabel: string;
  summary: string;
  highlights: string[];
  ctaLabel: string;
}

export interface LeadershipPillar {
  index: string;
  role: string;
  credential: string;
  description: string;
}

export interface EngagementStep {
  step: string;
  title: string;
  detail: string;
}

export const siteConfig = {
  name: 'KAPS Innovations',
  wordmarkPrimary: 'KAPS',
  wordmarkSecondary: 'INNOVATIONS',
  location: 'Gurugram, Haryana, India',
  city: 'Gurugram',
  region: 'Haryana',
  country: 'India',
  countryCode: 'IN',
  tagline: 'Engineering Reliable Cloud Systems, Quality Software & Sound Financial Operations.',
  description:
    'KAPS Innovations is a registered multi-disciplinary Business & Technology Consulting firm in Gurugram, India offering Cloud/DevOps & Security, QA Automation & Web Engineering, and Finance & Accounts Advisory.',
  seo: {
    title: 'KAPS Innovations — Cloud, QA Engineering & Financial Advisory | Gurugram, India',
    description:
      'Executive B2B consulting firm in Gurugram, India combining 25+ years of Finance & Accounts leadership with AWS/Azure Cloud DevOps, QA Test Automation, and high-speed Web Engineering.',
    keywords:
      'KAPS Innovations, Gurugram consulting firm, Cloud DevOps India, AWS Azure migration Gurugram, QA automation testing India, Finance and Accounts advisory Gurugram, Astro web engineering',
    locale: 'en_IN',
    // TODO: Replace with production domain before launch
    siteUrl: 'https://kapsinnovations.in',
  },
  contact: {
    email: 'kapsinnovations@gmail.com',
    phoneDisplay: '+91 80762 29022',
    phoneHref: 'tel:+918076229022',
    whatsappDigits: '918076229022',
    whatsappPrefill:
      'Hi KAPS Innovations, I would like to discuss a consultation.',
    // TODO: Confirm and update official consultation hours
    hours: 'Mon – Sat · 9:30 AM – 6:30 PM IST',
  },
} as const;

export const navLinks: NavLink[] = [
  { label: 'Practices', href: '#practices' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const heroData = {
  eyebrow: 'Gurugram, India · Technology & Business Advisory',
  headline: 'Cloud Engineering, Quality Assurance & Financial Advisory Under One Roof.',
  subheadline:
    'KAPS Innovations pairs over 25 years of financial governance and commercial leadership with modern AWS/Azure DevOps, security hardening, and automated QA engineering—giving growing enterprises one accountable partner.',
  primaryCta: {
    label: 'Schedule a Discovery Call',
    href: '#contact',
  },
  secondaryCta: {
    label: 'Explore Practices',
    href: '#practices',
  },
  image: {
    src: '/images/hero-corporate.webp',
    alt: 'Minimalist corporate glass office architecture in deep navy and cool slate tones representing KAPS Innovations',
    width: 1152,
    height: 864,
  },
  credentialOverlay: {
    title: '3 Specialized Practices',
    subtitle: '30+ Combined Years of Expertise',
  },
} as const;

export const experienceMetrics: string[] = [
  '25+ Years in Finance, Accounts & Business Governance',
  '5+ Years in QA & Test Automation Engineering',
  '2+ Years in Cloud, DevOps & Security Architecture',
  'End-to-End Delivery — From Cloud Infrastructure to Financial Clarity',
];

export const proofBarMetrics: ProofMetric[] = [
  {
    value: '25+ Yrs',
    label: 'Finance & Accounts',
    detail: 'Governance, reconciliation, MIS reporting & cost discipline',
  },
  {
    value: '5+ Yrs',
    label: 'QA & Automation',
    detail: 'Web, API & regression suites for confident release sign-off',
  },
  {
    value: 'Multi-Cloud',
    label: 'Cloud & DevOps',
    detail: 'CI/CD pipelines, Kubernetes, security hardening & observability',
  },
  {
    value: 'Zero-Bloat',
    label: 'End-to-End Delivery',
    detail: 'Direct senior execution from cloud infrastructure to financial clarity',
  },
];

export const practices: PracticeDivision[] = [
  {
    id: 'finance-advisory',
    index: '01',
    tabLabel: 'Finance & Accounts',
    title: 'Finance, Accounts & Business Advisory',
    summary:
      'Executive-grade accounting oversight, management reporting, and commercial discipline that keep operations audit-ready and financially predictable.',
    experienceHighlight: '25+ Years',
    experienceContext: 'Finance, Accounts & Business Governance',
    deliverables: [
      'Financial Accounting, Bookkeeping Oversight & Reconciliation',
      'MIS Reporting, Cash-Flow Planning & Cost Optimization',
      'Commercial Operations, Vendor Coordination & Compliance Readiness',
    ],
    tools: [
      'Financial MIS',
      'Reconciliation',
      'Cash-Flow Planning',
      'Cost Optimization',
      'Bookkeeping Oversight',
      'Vendor Coordination',
      'Compliance Readiness',
    ],
    ctaLabel: 'Discuss This Practice',
    ctaHref: '#contact',
  },
  {
    id: 'qa-web',
    index: '02',
    tabLabel: 'QA & Web Engineering',
    title: 'Quality Engineering & Web Solutions',
    summary:
      'Structured test automation and release assurance paired with fast, modern corporate and local business websites built for clarity and conversion.',
    experienceHighlight: '5+ Years',
    experienceContext: 'QA & Test Automation Engineering',
    deliverables: [
      'Automated & Manual QA Testing (Web, API, Regression & Release Sign-off)',
      'Test Strategy, Bug Lifecycle Management & CI/CD QA Integration',
      'High-Speed Static & Corporate Websites (Astro, Cloudflare, Mobile-First Local Business Sites)',
    ],
    tools: [
      'Selenium',
      'Playwright',
      'API Testing',
      'Regression Suites',
      'CI/CD QA Gates',
      'Test Strategy',
      'Astro',
      'Cloudflare',
      'TypeScript',
    ],
    ctaLabel: 'Discuss This Practice',
    ctaHref: '#contact',
  },
  {
    id: 'cloud-devops',
    index: '03',
    tabLabel: 'Cloud & DevOps',
    title: 'Cloud, DevOps & Security',
    summary:
      'Resilient multi-cloud foundations, automated release pipelines, and hardened production operations engineered for uptime, visibility, and cost control.',
    experienceHighlight: '2+ Years',
    experienceContext: 'Cloud, DevOps & Security Architecture',
    deliverables: [
      'AWS & Microsoft Azure Architecture & Cloud Migrations',
      'CI/CD Pipeline Automation (Jenkins, GitHub Actions, GitOps / ArgoCD)',
      'Containerization & Infrastructure (Docker, Kubernetes/EKS, Linux Administration)',
      'Observability, Monitoring & Security Hardening (Grafana, Prometheus, WAF, Backup & Compliance)',
    ],
    tools: [
      'AWS',
      'Microsoft Azure',
      'Docker',
      'Kubernetes / EKS',
      'Jenkins',
      'GitHub Actions',
      'ArgoCD',
      'Grafana',
      'Prometheus',
      'Linux Admin',
      'WAF & Hardening',
    ],
    ctaLabel: 'Discuss This Practice',
    ctaHref: '#contact',
  },
];

// Clients & Industry Engagements (#work section)
export const portfolioProjects: PortfolioProject[] = [
  {
    name: 'Glued Tomatoes Gaming Studios',
    sector: 'Gaming, 3D & Emerging Tech',
    url: 'https://www.gluedtomatoes.com/',
    isPlaceholderUrl: false,
    statusLabel: 'Technology Partner',
    summary:
      'Gurugram-based multidisciplinary technology studio building 3D/game development pipelines, VR/AR, IoT hardware, and AI-driven web & mobile products.',
    highlights: [
      'Interactive 3D, VR/AR & Game Engineering',
      'IoT, AI/ML & Application Ecosystems',
      'Gurugram · Technology & Product Studio',
    ],
    ctaLabel: 'Visit Website',
  },
  {
    name: 'Rita Pad Printing Systems Pvt Ltd',
    sector: 'Industrial Manufacturing',
    url: 'https://ritapad.in/',
    isPlaceholderUrl: false,
    statusLabel: 'Enterprise Client',
    summary:
      'Leading Gurugram-based manufacturer and exporter of industrial pad printing machines, laser marking systems, and precision consumables.',
    highlights: [
      'Industrial Pad Printing & Laser Marking Systems',
      'Pan-India & International Installations',
      'Gurugram · Manufacturing & Commercial Operations',
    ],
    ctaLabel: 'Visit Website',
  },
];

// Verified leadership practices (#about section — no invented bios)
export const leadershipPillars: LeadershipPillar[] = [
  {
    index: '01',
    role: 'Finance, Accounts & Commercial Governance',
    credential: '25+ Years',
    description:
      'Led by 25+ years of senior accounting, MIS, and commercial leadership.',
  },
  {
    index: '02',
    role: 'Quality Engineering & Test Automation',
    credential: '5+ Years',
    description:
      'Led by 5+ years of dedicated QA, API, and release automation expertise.',
  },
  {
    index: '03',
    role: 'Cloud, DevOps & Security Architecture',
    credential: 'AWS-Certified',
    description:
      'Led by AWS-certified DevOps engineering (AWS, Azure, CI/CD, Docker/EKS, Observability & WAF).',
  },
];

export const engagementSteps: EngagementStep[] = [
  {
    step: '01',
    title: 'Discovery & Audit',
    detail:
      'Focused review of your cloud stack, QA workflow, website, or financial operations to pinpoint high-impact priorities.',
  },
  {
    step: '02',
    title: 'Fixed-Scope Proposal',
    detail:
      'Clear deliverables, realistic milestones, and transparent commercial terms with zero hidden agency overhead.',
  },
  {
    step: '03',
    title: 'Execution & Handover',
    detail:
      'Direct senior execution with clean documentation, observability, and structured operational handover.',
  },
];

export const contactSectionData = {
  eyebrow: 'Contact',
  heading: 'Schedule a Discovery Call',
  subheading:
    'Discuss your cloud infrastructure, QA automation, website build, or financial advisory mandate directly with our senior practice leads.',
  responseTime: 'Within 1 business day',
  idealForTitle: 'Ideal For',
  idealFor: [
    'Startups needing AWS/CI/CD setup',
    'Teams needing QA automation',
    'Local businesses needing fast websites',
    'SMBs needing financial & MIS advisory',
  ],
  formTitle: 'Request a Consultation',
  formSubtitle:
    'Share a brief outline of your requirement and preferred practice area.',
  practiceOptions: [
    'Cloud & DevOps',
    'QA & Test Automation',
    'Business Website',
    'Finance & Accounts Advisory',
    'Multiple Practices',
  ],
  submitLabel: 'Submit Consultation Request',
  formHelperNote:
    'Form ready to wire to your company email / Formspree or Web3Forms endpoint.',
} as const;

export const footerData = {
  summary:
    'Multi-disciplinary Business & Technology Consulting firm delivering Cloud/DevOps, QA & Web Engineering, and Finance & Accounts Advisory from Gurugram.',
  links: [
    { label: 'Core Practices', href: '#practices' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Selected Work', href: '#work' },
    { label: 'Leadership', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  copyright: '© 2026 KAPS Innovations. All rights reserved.',
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? siteConfig.contact.whatsappPrefill;
  return `https://wa.me/${siteConfig.contact.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
