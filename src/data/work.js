import health from '../assets/images/work-health.webp';
import finance from '../assets/images/work-finance.webp';
import retail from '../assets/images/work-retail.webp';

export const caseStudies = [
  {
    slug: 'clinical-intelligence',
    industrySlug: 'healthcare-life-sciences',
    sector: 'Healthcare',
    title: 'Clinical document intelligence',
    image: health,
    summary:
      'A secure generative AI assistant that reads, summarises and codes clinical documents so care teams spend time with patients, not paperwork.',
    challenge:
      'Clinicians were spending hours each day reviewing long, unstructured notes and referral letters spread across multiple systems.',
    approach:
      'We built a privacy-first retrieval pipeline over de-identified records, a summarisation and coding agent with clinician-in-the-loop review, and an evaluation suite benchmarked against expert annotations.',
    outcomes: ['Faster document review', 'Consistent, auditable summaries', 'Human approval on every output'],
    stack: ['RAG', 'LLM evaluation', 'HIPAA-aligned cloud', 'React'],
  },
  {
    slug: 'fraud-signals',
    industrySlug: 'banking-financial',
    sector: 'Financial Services',
    title: 'Real-time fraud signals',
    image: finance,
    summary:
      'A streaming risk platform that scores transactions in milliseconds and explains every decision to analysts.',
    challenge:
      'Rule-based checks were missing new fraud patterns while flagging too many legitimate customers.',
    approach:
      'We unified transaction, device and behavioural data into a real-time feature store, trained gradient-boosted and graph models, and gave analysts an explainability console with case-summary copilots.',
    outcomes: ['Sub-second scoring', 'Fewer false positives', 'Explainable decisions for auditors'],
    stack: ['Streaming', 'Feature store', 'Graph ML', 'MLOps'],
  },
  {
    slug: 'demand-forecasting',
    industrySlug: 'retail-ecommerce',
    sector: 'Retail',
    title: 'Demand forecasting at scale',
    image: retail,
    summary:
      'Store- and SKU-level forecasts that help planners order the right stock for every location, every week.',
    challenge:
      'Spreadsheet forecasting could not keep up with thousands of products, promotions and regional demand swings.',
    approach:
      'We built a governed lakehouse, a hierarchical forecasting engine with promotion and weather signals, and a planner workspace with a natural-language assistant for what-if questions.',
    outcomes: ['Automated weekly forecasts', 'Less waste and fewer stock-outs', 'Planners ask questions in plain English'],
    stack: ['Lakehouse', 'Time-series ML', 'Semantic layer', 'GenAI assistant'],
  },
];
