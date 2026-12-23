import { Compass, GraduationCap, Layers, Plane, Users } from 'lucide-react';
import consulting from '../assets/images/svc-consulting.webp';
import staffing from '../assets/images/svc-staffing.webp';
import training from '../assets/images/svc-training.webp';
import itSolutions from '../assets/images/svc-itsolutions.webp';
import visa from '../assets/images/svc-visa.webp';

export const services = [
  {
    slug: 'consulting',
    title: 'AI & Technology Consulting',
    short: 'Consulting',
    icon: Compass,
    image: consulting,
    accent: 'from-spectra-blue to-spectra-cyan',
    summary:
      'Find the AI and technology bets worth making. We map opportunities to value, assess readiness and build a roadmap your board and your engineers both believe in.',
    intro:
      'Most transformation programmes stall between the slide deck and production. Our consultants are engineers who ship, so every recommendation comes with a realistic path to delivery — scope, cost, risk and the team needed to get there.',
    capabilities: [
      'AI opportunity discovery & value sizing',
      'Digital transformation strategy',
      'Data and cloud readiness assessments',
      'Responsible AI, governance & risk frameworks',
      'Build vs. buy vs. partner evaluations',
      'Operating model & centre of excellence design',
    ],
    deliverables: [
      'Prioritised use-case portfolio with ROI estimates',
      '12-month delivery roadmap',
      'Reference architecture and vendor shortlist',
      'Governance playbook and policy templates',
    ],
  },
  {
    slug: 'staffing',
    title: 'IT Staffing & Talent Solutions',
    short: 'Staffing',
    icon: Users,
    image: staffing,
    accent: 'from-spectra-cyan to-spectra-blue',
    summary:
      'Vetted AI, data, cloud and software engineers on demand — contract, contract-to-hire or permanent — screened by people who do the work.',
    intro:
      'Great technology needs great people. We source, screen and place specialists who are productive from week one, and we stay involved with onboarding and check-ins so every placement succeeds for both sides.',
    capabilities: [
      'Contract, contract-to-hire and permanent placement',
      'Dedicated delivery pods and team extension',
      'Technical screening by practising engineers',
      'AI, data, cloud, DevOps and full-stack talent',
      'Executive and leadership search',
      'Bench of ready-to-deploy consultants',
    ],
    deliverables: [
      'Shortlist of screened candidates within days',
      'Structured technical and culture-fit interviews',
      'Onboarding support and performance check-ins',
      'Flexible scaling as your needs change',
    ],
  },
  {
    slug: 'training',
    title: 'Training & SpectraX Academy',
    short: 'Training',
    icon: GraduationCap,
    image: training,
    accent: 'from-spectra-blue to-spectra-navy',
    summary:
      'Hands-on, project-based programmes in AI, data, cloud and modern software — for career starters, working professionals and enterprise teams.',
    intro:
      'The SpectraX Academy is taught by practitioners, not just presenters. Learners build real projects on real tools, get mentored through every module and leave with a portfolio and the confidence to deliver on day one.',
    capabilities: [
      'Generative AI & machine learning',
      'Data engineering, analytics & data science',
      'Cloud, DevOps & Kubernetes',
      'Full-stack web and mobile development',
      'Salesforce, ServiceNow & QA automation',
      'Corporate upskilling & leadership AI literacy',
    ],
    deliverables: [
      'Live instructor-led and on-demand sessions',
      'Capstone projects on real use cases',
      'Certification preparation and mock interviews',
      'Placement support for eligible learners',
    ],
  },
  {
    slug: 'it-solutions',
    title: 'AI & IT Solutions',
    short: 'IT Solutions',
    icon: Layers,
    image: itSolutions,
    accent: 'from-spectra-cyan to-spectra-navy',
    summary:
      'Generative AI, data platforms, cloud and custom software — designed, built and run by one cross-functional team.',
    intro:
      'From the first prototype to scale, we pair product designers with AI, data, cloud and full-stack engineers. Intelligence is designed in from day one, and every system ships with the testing, monitoring and documentation needed to run it with confidence.',
    capabilities: [
      'Generative AI assistants, copilots & agents',
      'Data platforms, pipelines & analytics',
      'Machine learning & predictive models',
      'Cloud migration, DevOps & MLOps',
      'Web, mobile & enterprise application development',
      'Quality engineering & test automation',
    ],
    deliverables: [
      'Working pilot in weeks, not quarters',
      'Production-ready, tested codebase',
      'Monitoring, evaluation and quality dashboards',
      'Handover, documentation and support plan',
    ],
  },
  {
    slug: 'visa-sponsorship',
    title: 'Visa Sponsorship & Global Mobility',
    short: 'Visa Sponsorship',
    icon: Plane,
    image: visa,
    accent: 'from-spectra-navy to-spectra-blue',
    summary:
      'Sponsorship and mobility support that helps skilled technology professionals build their careers with SpectraX AI — wherever they are.',
    intro:
      'Talent is global. We support eligible professionals through work-authorisation and sponsorship processes in partnership with experienced immigration counsel, so they can focus on doing great work while we handle the paperwork with them.',
    capabilities: [
      'Work visa sponsorship for eligible roles',
      'Status transfers and extensions',
      'Permanent residency (green card) support',
      'Guidance for students on practical-training work authorisation',
      'Relocation and onboarding assistance',
      'Partnership with experienced immigration attorneys',
    ],
    deliverables: [
      'Eligibility review and clear next steps',
      'Document checklist and filing timeline',
      'Dedicated point of contact throughout',
      'Placement on meaningful client projects',
    ],
  },
];

export const legacyServiceSlugs = {
  'ai-strategy': 'consulting',
  'generative-ai': 'it-solutions',
  'data-engineering': 'it-solutions',
  'cloud-platforms': 'it-solutions',
  'product-engineering': 'it-solutions',
  'talent-academy': 'staffing',
};

export const getService = (slug) => services.find((s) => s.slug === slug);
