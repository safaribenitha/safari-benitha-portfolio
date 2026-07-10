export type Project = {
  title: string;
  url: string;
  description: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    title: 'Real-Time Transaction Fraud Detection Pipeline',
    url: 'https://github.com/safaribenitha/real-time-transaction-fraud-detection-pipeline',
    description:
      'Streaming-style fraud detection data engineering pipeline with transaction ingestion, validation, Dockerized services, and operational monitoring concepts.',
    tags: ['Python', 'Docker', 'PostgreSQL', 'Data Engineering', 'Fraud Detection'],
  },
  {
    title: 'Agency Operations Data Pipeline',
    url: 'https://github.com/safaribenitha/agency-operations-data-pipeline',
    description:
      'Portfolio-ready data pipeline that reconciles HubSpot CRM and Scoro PSA data, validates operational records, calculates utilization and revenue leakage KPIs, and exports BI-ready CSV outputs.',
    tags: ['Python', 'pandas', 'SQLAlchemy', 'PostgreSQL', 'Data Validation'],
  },
  {
    title: 'Multi-Agent Creative Routing Engine',
    url: 'https://github.com/safaribenitha/multi-agent-creative-routing-engine',
    description:
      'Production-style FastAPI middleware connecting HubSpot and Scoro workflows with validation, routing logic, business rules, and REST API endpoints.',
    tags: ['FastAPI', 'Pydantic', 'Uvicorn', 'CRM', 'PSA', 'Backend'],
  },
  {
    title: 'Agentic Account Executive Pitch Analyzer',
    url: 'https://github.com/safaribenitha/agentic-account-executive-pitch-analyzer',
    description:
      'AI-inspired FastAPI application that analyzes client briefs for scope creep, hidden requirements, resource alignment, estimated effort, risk score, and Go/No-Go recommendations.',
    tags: ['FastAPI', 'AI Automation', 'Pydantic', 'Prompt Engineering', 'Python'],
  },
  {
    title: 'Physical-to-Digital Operations Gateway',
    url: 'https://github.com/safaribenitha/Physical-to-Digital-Operations-Gateway',
    description:
      'Telemetry gateway for physical hardware assets that simulates IoT event ingestion, state-machine maintenance logic, async HubSpot and Scoro updates, structured logging, and automated tests.',
    tags: ['Python', 'IoT', 'asyncio', 'State Machine', 'Ops Technology'],
  },
  {
    title: 'Multi-Currency Ledger API',
    url: 'https://github.com/safaribenitha/multi-currency-ledger-api',
    description:
      'Backend API project for ledger-style financial records, multi-currency transaction handling, validation, and structured service design.',
    tags: ['Backend', 'API', 'Python', 'Finance', 'Validation'],
  },
  {
    title: 'Vampire Survival Game',
    url: 'https://github.com/safaribenitha/game-project1',
    description:
      'C++ and SFML game project demonstrating object-oriented programming, inheritance, polymorphism, game loops, collision logic, and interactive gameplay.',
    tags: ['C++', 'SFML', 'OOP', 'Game Development'],
  },
];
