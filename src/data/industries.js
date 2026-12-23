import {
  Building2,
  Car,
  GraduationCap,
  HeartPulse,
  Landmark,
  Plane,
  RadioTower,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Zap,
  Fuel,
} from 'lucide-react';
import banking from '../assets/images/ind-banking.webp';
import insurance from '../assets/images/ind-insurance.webp';
import healthcare from '../assets/images/ind-healthcare.webp';
import retail from '../assets/images/ind-retail.webp';
import manufacturing from '../assets/images/ind-manufacturing.webp';
import telecom from '../assets/images/ind-telecom.webp';
import energy from '../assets/images/ind-energy.webp';
import oilgas from '../assets/images/ind-oilgas.webp';
import logistics from '../assets/images/ind-logistics.webp';
import travel from '../assets/images/ind-travel.webp';
import education from '../assets/images/ind-education.webp';
import government from '../assets/images/ind-government.webp';

export const industries = [
  {
    slug: 'banking-financial',
    name: 'Banking & Financial Services',
    short: 'Banking & Financial',
    icon: Landmark,
    image: banking,
    summary: 'Smarter risk, compliance and customer experiences across retail, commercial and investment banking.',
    intro:
      'Banks and financial institutions are under pressure to personalise every interaction, fight increasingly sophisticated fraud and meet ever-changing regulation — all while modernising decades-old core systems. We help them do all three without compromising security.',
    challenges: [
      'Fraud patterns that evolve faster than rules can be written',
      'Legacy core systems that slow down digital products',
      'Heavy, manual regulatory reporting and KYC workloads',
    ],
    solutions: [
      { title: 'Real-time fraud detection', text: 'Streaming ML models that score every transaction in milliseconds and explain each decision.' },
      { title: 'KYC & onboarding automation', text: 'Document intelligence that verifies identities and extracts data in minutes, not days.' },
      { title: 'Regulatory reporting copilots', text: 'GenAI assistants that draft, check and trace regulatory submissions back to source data.' },
      { title: 'Customer 360 & personalisation', text: 'Unified customer data powering next-best-action and tailored product offers.' },
    ],
    technologies: ['artificial-intelligence', 'data-science', 'big-data', 'cloud-computing'],
  },
  {
    slug: 'insurance',
    name: 'Insurance',
    short: 'Insurance',
    icon: ShieldCheck,
    image: insurance,
    summary: 'Faster claims, sharper underwriting and policyholder experiences that build loyalty.',
    intro:
      'Insurers sit on vast amounts of data yet still rely on manual review for claims and underwriting. We bring AI into the core of the value chain so decisions are faster, fairer and fully auditable.',
    challenges: [
      'Slow, paper-heavy claims processing',
      'Pricing models that miss emerging risk signals',
      'Fragmented policy and customer data across systems',
    ],
    solutions: [
      { title: 'Claims triage & automation', text: 'AI that reads claim documents and photos, flags fraud and routes simple claims for straight-through processing.' },
      { title: 'Underwriting intelligence', text: 'Risk models enriched with third-party and behavioural data for more accurate pricing.' },
      { title: 'Policyholder assistants', text: 'Conversational agents that answer coverage questions and guide customers through claims 24/7.' },
      { title: 'Policy administration modernisation', text: 'Cloud-native platforms that replace brittle legacy systems step by step.' },
    ],
    technologies: ['artificial-intelligence', 'data-analytics', 'servicenow', 'cloud-computing'],
  },
  {
    slug: 'healthcare-life-sciences',
    name: 'Healthcare & Life Sciences',
    short: 'Healthcare & Life Sciences',
    icon: HeartPulse,
    image: healthcare,
    summary: 'Safer, faster care and research with AI that respects privacy and regulation.',
    intro:
      'From hospitals to pharmaceutical research, healthcare organisations need technology that reduces administrative burden and accelerates discovery — while protecting sensitive patient data at every step.',
    challenges: [
      'Clinicians overwhelmed by documentation and admin',
      'Siloed clinical, claims and research data',
      'Strict privacy and compliance requirements',
    ],
    solutions: [
      { title: 'Clinical document intelligence', text: 'Summarisation and coding assistants that give clinicians back hours every week.' },
      { title: 'Patient engagement', text: 'Scheduling, reminders and triage assistants that improve access and reduce no-shows.' },
      { title: 'Research data platforms', text: 'Governed data platforms that speed up trial analysis and real-world evidence studies.' },
      { title: 'Medical imaging AI', text: 'Computer-vision models that support radiologists with prioritisation and detection.' },
    ],
    technologies: ['artificial-intelligence', 'data-science', 'cloud-computing', 'internet-of-things'],
  },
  {
    slug: 'retail-ecommerce',
    name: 'Retail & E-Commerce',
    short: 'Retail & E-Commerce',
    icon: ShoppingBag,
    image: retail,
    summary: 'Personalised journeys and leaner operations from shelf to doorstep.',
    intro:
      'Shoppers expect relevance in every channel, while margins demand ruthless efficiency in inventory and fulfilment. We help retailers and e-commerce brands use data and AI to win on both fronts.',
    challenges: [
      'Generic experiences that fail to convert',
      'Stock-outs and overstock from inaccurate forecasts',
      'Disconnected online and in-store data',
    ],
    solutions: [
      { title: 'Demand forecasting', text: 'SKU- and store-level forecasts that factor in promotions, seasonality and weather.' },
      { title: 'Search & recommendations', text: 'Semantic product search and recommendations that lift basket size and conversion.' },
      { title: 'Conversational commerce', text: 'Shopping assistants that answer questions, compare products and complete orders.' },
      { title: 'Headless commerce platforms', text: 'Fast, scalable storefronts and APIs built for omnichannel growth.' },
    ],
    technologies: ['artificial-intelligence', 'data-analytics', 'web-full-stack', 'salesforce'],
  },
  {
    slug: 'manufacturing-automotive',
    name: 'Manufacturing & Automotive',
    short: 'Manufacturing & Automotive',
    icon: Car,
    image: manufacturing,
    summary: 'Connected factories and vehicles that predict problems before they stop the line.',
    intro:
      'Manufacturers and automotive companies are turning machines, vehicles and supply chains into data sources. We connect, analyse and act on that data to raise quality, uptime and efficiency.',
    challenges: [
      'Unplanned downtime from equipment failure',
      'Manual quality inspection that misses defects',
      'Supply chains exposed to disruption',
    ],
    solutions: [
      { title: 'Predictive maintenance', text: 'Sensor-driven models that forecast failures and schedule maintenance before breakdowns.' },
      { title: 'Visual quality inspection', text: 'Computer vision that spots defects on the line in real time.' },
      { title: 'Connected vehicle platforms', text: 'Telematics data pipelines powering diagnostics and new digital services.' },
      { title: 'Supply-chain optimisation', text: 'Planning models that balance cost, service level and risk.' },
    ],
    technologies: ['internet-of-things', 'artificial-intelligence', 'big-data', 'devops'],
  },
  {
    slug: 'telecom-media',
    name: 'Telecom & Media',
    short: 'Telecom & Media',
    icon: RadioTower,
    image: telecom,
    summary: 'Network intelligence and content experiences built for massive scale.',
    intro:
      'Telecom operators and media companies serve millions of customers in real time. We help them run smarter networks, reduce churn and create content experiences that keep audiences engaged.',
    challenges: [
      'Customer churn in highly competitive markets',
      'Complex networks that are costly to operate',
      'Huge content libraries that are hard to monetise',
    ],
    solutions: [
      { title: 'Churn prediction & retention', text: 'Models that identify at-risk customers and trigger the right offer at the right time.' },
      { title: 'Network anomaly detection', text: 'Real-time monitoring that finds and explains network issues before customers notice.' },
      { title: 'Content intelligence', text: 'Automated tagging, summarisation and generation that make content easier to find and reuse.' },
      { title: 'Self-service care', text: 'Agents that resolve billing and service queries across chat and voice.' },
    ],
    technologies: ['artificial-intelligence', 'big-data', 'cloud-computing', 'devops'],
  },
  {
    slug: 'energy-utilities',
    name: 'Energy & Utilities',
    short: 'Energy & Utilities',
    icon: Zap,
    image: energy,
    summary: 'Data-driven grids and assets for a cleaner, more reliable energy future.',
    intro:
      'The energy transition is reshaping how power is generated, distributed and consumed. We help utilities and energy providers forecast demand, maintain assets and engage customers with data and AI.',
    challenges: [
      'Volatile demand and renewable generation',
      'Ageing infrastructure and field assets',
      'Rising customer expectations for digital service',
    ],
    solutions: [
      { title: 'Load & price forecasting', text: 'Forecasting models that improve trading, balancing and grid planning.' },
      { title: 'Asset health monitoring', text: 'IoT and ML that prioritise inspections and prevent outages.' },
      { title: 'Field-service copilots', text: 'Assistants that give technicians instant access to manuals, history and procedures.' },
      { title: 'Smart-meter analytics', text: 'Platforms that turn meter data into insight for customers and operations.' },
    ],
    technologies: ['internet-of-things', 'data-science', 'big-data', 'cloud-computing'],
  },
  {
    slug: 'oil-gas',
    name: 'Oil & Gas',
    short: 'Oil & Gas',
    icon: Fuel,
    image: oilgas,
    summary: 'Safer operations, optimised production and digital oilfields.',
    intro:
      'Oil and gas operators run complex, high-risk assets in remote locations. We help them use sensor data, analytics and AI to improve safety, reduce downtime and optimise production.',
    challenges: [
      'High cost of unplanned downtime',
      'Safety risks in remote and hazardous sites',
      'Massive volumes of under-used sensor data',
    ],
    solutions: [
      { title: 'Production optimisation', text: 'Models that recommend operating set-points to maximise output safely.' },
      { title: 'Remote monitoring', text: 'IoT platforms that bring real-time visibility to distributed assets.' },
      { title: 'Safety & compliance analytics', text: 'Computer vision and analytics that detect hazards and track compliance.' },
      { title: 'Engineering knowledge assistants', text: 'GenAI that searches decades of reports, drawings and procedures.' },
    ],
    technologies: ['internet-of-things', 'big-data', 'artificial-intelligence', 'data-analytics'],
  },
  {
    slug: 'logistics-transportation',
    name: 'Logistics & Transportation',
    short: 'Logistics & Transportation',
    icon: Truck,
    image: logistics,
    summary: 'Real-time visibility and optimisation across fleets, warehouses and networks.',
    intro:
      'Logistics and transportation businesses win on speed, reliability and cost. We help them see every shipment, optimise every route and automate warehouse operations.',
    challenges: [
      'Limited real-time visibility across partners',
      'Rising fuel and labour costs',
      'Manual, error-prone warehouse processes',
    ],
    solutions: [
      { title: 'Route & load optimisation', text: 'Algorithms that cut miles driven and improve on-time delivery.' },
      { title: 'Shipment visibility platforms', text: 'Live tracking and ETA prediction across carriers and modes.' },
      { title: 'Warehouse automation', text: 'Slotting, picking and labour-planning models that raise throughput.' },
      { title: 'Document automation', text: 'AI that processes bills of lading, invoices and customs paperwork.' },
    ],
    technologies: ['internet-of-things', 'data-analytics', 'mobile-development', 'cloud-computing'],
  },
  {
    slug: 'travel-hospitality',
    name: 'Travel & Hospitality',
    short: 'Travel & Hospitality',
    icon: Plane,
    image: travel,
    summary: 'Memorable guest experiences and smarter revenue management.',
    intro:
      'Airlines, hotels and travel brands compete on experience. We help them personalise every touchpoint, price dynamically and run operations more efficiently.',
    challenges: [
      'Generic guest journeys across channels',
      'Complex pricing in fast-moving markets',
      'Operational disruption and service recovery',
    ],
    solutions: [
      { title: 'Dynamic pricing', text: 'Revenue-management models that respond to demand in real time.' },
      { title: 'Guest personalisation', text: 'Unified guest profiles powering tailored offers and service.' },
      { title: 'Travel assistants', text: 'Conversational agents that handle bookings, changes and disruption.' },
      { title: 'Mobile experiences', text: 'Apps for check-in, digital keys, loyalty and on-trip services.' },
    ],
    technologies: ['artificial-intelligence', 'mobile-development', 'salesforce', 'data-analytics'],
  },
  {
    slug: 'education',
    name: 'Education',
    short: 'Education',
    icon: GraduationCap,
    image: education,
    summary: 'Personalised learning and efficient institutions powered by data and AI.',
    intro:
      'Schools, universities and ed-tech providers are reinventing how people learn. We build platforms and AI tools that personalise learning and free educators to focus on students.',
    challenges: [
      'One-size-fits-all learning experiences',
      'Administrative workload for educators',
      'Disconnected student information systems',
    ],
    solutions: [
      { title: 'AI tutors & learning assistants', text: 'Guard-railed assistants that support students with practice and feedback.' },
      { title: 'Learning analytics', text: 'Dashboards that identify students who need help early.' },
      { title: 'Learning platforms', text: 'Modern LMS and content platforms built for scale and accessibility.' },
      { title: 'Admissions & student services', text: 'Automation that speeds up enquiries, applications and support.' },
    ],
    technologies: ['artificial-intelligence', 'web-full-stack', 'data-analytics', 'cloud-computing'],
  },
  {
    slug: 'government-public-sector',
    name: 'Government & Public Sector',
    short: 'Government',
    icon: Building2,
    image: government,
    summary: 'Secure, accessible digital services that citizens trust.',
    intro:
      'Public-sector organisations must deliver better services with limited budgets and the highest standards of security, transparency and accessibility. We help them modernise responsibly.',
    challenges: [
      'Legacy systems and paper-based processes',
      'High expectations for security and transparency',
      'Growing demand with constrained budgets',
    ],
    solutions: [
      { title: 'Digital citizen services', text: 'Accessible portals and apps that make public services simple to use.' },
      { title: 'Case-work automation', text: 'AI that classifies, routes and summarises cases for faster resolution.' },
      { title: 'Data & analytics platforms', text: 'Secure platforms that support evidence-based policy and planning.' },
      { title: 'Cloud modernisation', text: 'Secure migration of legacy workloads to compliant cloud environments.' },
    ],
    technologies: ['cloud-computing', 'servicenow', 'web-full-stack', 'artificial-intelligence'],
  },
];

export const getIndustry = (slug) => industries.find((i) => i.slug === slug);
