import {
  BarChart3,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  FlaskConical,
  Infinity as InfinityIcon,
  Smartphone,
  TestTube2,
  Workflow,
  CloudCog,
} from 'lucide-react';
import ai from '../assets/images/tech-ai.webp';
import dataScience from '../assets/images/tech-datascience.webp';
import bigData from '../assets/images/tech-bigdata.webp';
import analytics from '../assets/images/tech-analytics.webp';
import cloud from '../assets/images/tech-cloud.webp';
import devops from '../assets/images/tech-devops.webp';
import web from '../assets/images/tech-web.webp';
import mobile from '../assets/images/tech-mobile.webp';
import iot from '../assets/images/tech-iot.webp';
import salesforce from '../assets/images/tech-salesforce.webp';
import servicenow from '../assets/images/tech-servicenow.webp';
import qa from '../assets/images/tech-qa.webp';

export const technologies = [
  {
    slug: 'artificial-intelligence',
    name: 'Artificial Intelligence & GenAI',
    short: 'Artificial Intelligence',
    icon: BrainCircuit,
    image: ai,
    summary: 'Generative AI, agents and machine learning that turn knowledge and data into action.',
    intro:
      'We design and ship AI systems that hold up in production — retrieval-augmented assistants grounded in your data, agents that work safely with your systems, and evaluation that proves quality before launch.',
    capabilities: [
      'LLM assistants, copilots & chatbots',
      'Retrieval-augmented generation (RAG)',
      'Autonomous and tool-using agents',
      'Fine-tuning and model evaluation',
      'Computer vision & document AI',
      'Responsible AI guardrails',
    ],
    tools: ['OpenAI', 'Anthropic', 'Gemini', 'Llama', 'LangChain', 'Hugging Face', 'PyTorch'],
  },
  {
    slug: 'data-science',
    name: 'Data Science & Machine Learning',
    short: 'Data Science',
    icon: FlaskConical,
    image: dataScience,
    summary: 'Predictive models and experimentation that sharpen every business decision.',
    intro:
      'Our data scientists frame the right question, build models that answer it and put them into production with monitoring, so predictions keep improving as your business changes.',
    capabilities: [
      'Forecasting & demand planning',
      'Classification, scoring & propensity models',
      'Recommendation systems',
      'Optimisation & simulation',
      'A/B testing & causal inference',
      'Model monitoring & retraining',
    ],
    tools: ['Python', 'scikit-learn', 'XGBoost', 'PyTorch', 'MLflow', 'Databricks', 'SageMaker'],
  },
  {
    slug: 'big-data',
    name: 'Big Data Engineering',
    short: 'Big Data',
    icon: Database,
    image: bigData,
    summary: 'Lakehouse platforms and pipelines that handle data at any scale, in real time.',
    intro:
      'We build reliable, governed data platforms — batch and streaming — so every team works from the same trusted data, and AI has the foundation it needs.',
    capabilities: [
      'Lakehouse & warehouse architecture',
      'Batch and streaming pipelines',
      'Data quality, lineage & catalogues',
      'Data migration & modernisation',
      'Feature stores for ML',
      'Cost and performance tuning',
    ],
    tools: ['Spark', 'Kafka', 'Databricks', 'Snowflake', 'Airflow', 'dbt', 'Delta Lake'],
  },
  {
    slug: 'data-analytics',
    name: 'Data Analytics & BI',
    short: 'Data Analytics',
    icon: BarChart3,
    image: analytics,
    summary: 'Dashboards, semantic layers and analysis that put insight in everyone’s hands.',
    intro:
      'Our business and data analysts translate questions into metrics, models and dashboards people actually use — and add natural-language analytics so anyone can ask their data a question.',
    capabilities: [
      'KPI frameworks & metric design',
      'Executive and operational dashboards',
      'Semantic layers & self-serve BI',
      'Natural-language analytics',
      'Business process analysis',
      'Requirements & stakeholder management',
    ],
    tools: ['Power BI', 'Tableau', 'Looker', 'SQL', 'Excel', 'dbt'],
  },
  {
    slug: 'cloud-computing',
    name: 'Cloud Computing',
    short: 'Cloud Computing',
    icon: Cloud,
    image: cloud,
    summary: 'Secure, scalable cloud foundations, migrations and cost optimisation.',
    intro:
      'We help organisations move to and get the most from the cloud — landing zones, migrations, serverless and container platforms — with security and cost control built in.',
    capabilities: [
      'Cloud strategy & landing zones',
      'Application & data migration',
      'Serverless & container platforms',
      'Identity, security & compliance',
      'Multi-cloud & hybrid architecture',
      'FinOps & cost optimisation',
    ],
    tools: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Terraform', 'Kubernetes'],
  },
  {
    slug: 'devops',
    name: 'DevOps & MLOps',
    short: 'DevOps',
    icon: InfinityIcon,
    image: devops,
    summary: 'Automated delivery pipelines and platforms that let teams ship safely, every day.',
    intro:
      'We build the platforms and practices that make delivery fast and boring — CI/CD, infrastructure as code, observability and MLOps for continuous model delivery.',
    capabilities: [
      'CI/CD pipeline design',
      'Infrastructure as code',
      'Kubernetes & GitOps',
      'Observability & SRE',
      'DevSecOps & policy as code',
      'MLOps & model serving',
    ],
    tools: ['GitHub Actions', 'Jenkins', 'Terraform', 'Docker', 'Kubernetes', 'Argo CD', 'Prometheus'],
  },
  {
    slug: 'web-full-stack',
    name: 'Web & Full Stack (Java / Python)',
    short: 'Web & Full Stack',
    icon: Code2,
    image: web,
    summary: 'Modern web applications, APIs and microservices built to perform and scale.',
    intro:
      'Our full-stack engineers build fast, accessible front ends and robust back ends in Java, Python and JavaScript — designed for maintainability, security and growth.',
    capabilities: [
      'React & Next.js front ends',
      'Java / Spring Boot services',
      'Python / Django & FastAPI back ends',
      'REST & GraphQL APIs',
      'Microservices & event-driven design',
      'Performance & accessibility',
    ],
    tools: ['React', 'TypeScript', 'Java', 'Spring Boot', 'Python', 'Node.js', 'PostgreSQL'],
  },
  {
    slug: 'mobile-development',
    name: 'Mobile & Android Development',
    short: 'Mobile & Android',
    icon: Smartphone,
    image: mobile,
    summary: 'Native and cross-platform apps that customers and teams love to use.',
    intro:
      'We design and build mobile apps for Android and iOS — from consumer experiences to field-workforce tools — with offline support, security and analytics built in.',
    capabilities: [
      'Native Android (Kotlin)',
      'iOS (Swift)',
      'Cross-platform (Flutter & React Native)',
      'Offline-first & field apps',
      'On-device AI features',
      'App store release & analytics',
    ],
    tools: ['Kotlin', 'Jetpack Compose', 'Swift', 'Flutter', 'React Native', 'Firebase'],
  },
  {
    slug: 'internet-of-things',
    name: 'Internet of Things (IoT)',
    short: 'IoT',
    icon: Cpu,
    image: iot,
    summary: 'Connected devices, edge computing and real-time analytics for the physical world.',
    intro:
      'We connect machines, sensors and vehicles to the cloud and the edge, then turn their data into predictions and automated actions.',
    capabilities: [
      'Device connectivity & management',
      'Edge computing & on-device ML',
      'Real-time telemetry pipelines',
      'Digital twins',
      'Predictive maintenance',
      'IoT security',
    ],
    tools: ['AWS IoT', 'Azure IoT', 'MQTT', 'Node-RED', 'InfluxDB', 'Grafana'],
  },
  {
    slug: 'salesforce',
    name: 'Salesforce',
    short: 'Salesforce',
    icon: CloudCog,
    image: salesforce,
    summary: 'CRM implementations and AI-powered customer journeys on the Salesforce platform.',
    intro:
      'Our certified Salesforce consultants and developers implement, customise and integrate Sales, Service and Marketing Cloud — and bring AI into everyday customer workflows.',
    capabilities: [
      'Sales, Service & Marketing Cloud',
      'Custom development (Apex & LWC)',
      'Integrations & data migration',
      'AI & Einstein features',
      'Experience Cloud portals',
      'Managed services & support',
    ],
    tools: ['Apex', 'Lightning Web Components', 'MuleSoft', 'Data Cloud', 'Tableau'],
  },
  {
    slug: 'servicenow',
    name: 'ServiceNow',
    short: 'ServiceNow',
    icon: Workflow,
    image: servicenow,
    summary: 'Digital workflows for IT, HR and customer service on the ServiceNow platform.',
    intro:
      'We implement and extend ServiceNow to automate IT service management, HR and customer workflows — with integrations and AI that reduce manual effort across the enterprise.',
    capabilities: [
      'IT service management (ITSM)',
      'IT operations management (ITOM)',
      'HR & customer service management',
      'Custom apps & integrations',
      'Workflow automation & AI agents',
      'Platform upgrades & support',
    ],
    tools: ['ITSM', 'ITOM', 'HRSD', 'CSM', 'Flow Designer', 'Integration Hub'],
  },
  {
    slug: 'quality-assurance',
    name: 'Quality Assurance & Test Automation',
    short: 'QA & Testing',
    icon: TestTube2,
    image: qa,
    summary: 'Automated testing that lets you release faster with confidence.',
    intro:
      'Our QA engineers embed quality into every stage of delivery — automated functional, API, performance and security testing, plus evaluation for AI systems.',
    capabilities: [
      'Test strategy & planning',
      'UI & API test automation',
      'Performance & load testing',
      'Mobile & cross-browser testing',
      'Security testing',
      'AI & LLM evaluation',
    ],
    tools: ['Selenium', 'Playwright', 'Cypress', 'Postman', 'JMeter', 'Appium'],
  },
];

export const getTechnology = (slug) => technologies.find((t) => t.slug === slug);
