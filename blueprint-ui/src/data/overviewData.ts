import { UseCase } from '../types/blueprint';

export const PROJECT_META = {
  name: 'StrataIQ',
  subtitle: 'Enterprise AI Intelligence & Operations Platform',
  tagline: 'Connect knowledge. Orchestrate intelligence. Automate operations.',
  category: 'Enterprise SaaS / AI / Python Full-Stack / Agentic AI / RAG / MCP',
  level: 'Advanced, Production-Grade Enterprise Application',
  repoName: 'strataiq-enterprise-ai-platform',
  overview:
    'StrataIQ is a multi-tenant, enterprise-grade AI SaaS platform that acts as an intelligent operational layer between employees and enterprise systems. It combines Advanced RAG, LangGraph multi-agent orchestration, Model Context Protocol (MCP) integrations, visual workflow automation, and controlled Natural-Language-to-SQL analytics.',
  notAChatbot:
    'This is NOT a basic chatbot or simple RAG demo. It is a production-oriented SaaS product with strict tenant isolation, RBAC, background job processing, human-in-the-loop approvals, AI observability, automated testing, and AWS cloud deployment.',
};

export const BUILD_STAGES = [
  {
    stage: 'Stage 1: MVP First',
    phases: 'Phases 1 – 3 (+ Initial MCP)',
    goal: 'Deliver a working, secure, document-grounded StrataIQ product early.',
    priorities: [
      { priority: 1, feature: 'Authentication + RBAC', outcome: 'Secure multi-user application with JWT & permissions' },
      { priority: 2, feature: 'Organization Management', outcome: 'Multi-tenant isolation across organizations & departments' },
      { priority: 3, feature: 'Knowledge Hub', outcome: 'Async document upload, S3 storage, chunking & pgvector indexing' },
      { priority: 4, feature: 'Advanced RAG Engine', outcome: 'Hybrid search, reranking & citation-backed answers' },
      { priority: 5, feature: 'AI Assistant UI', outcome: 'Interactive conversational SaaS UI with streaming & citations' },
      { priority: 6, feature: 'Initial MCP Integration', outcome: 'Connect AI securely to backend tools via MCP' },
    ],
  },
  {
    stage: 'Stage 2: Advanced AI Engineering',
    phases: 'Phases 4 – 7',
    goal: 'Orchestrate multi-agent workflows, enterprise tools, and data analytics.',
    priorities: [
      { priority: 1, feature: 'LangGraph Multi-Agent Orchestration', outcome: 'Supervisor + Knowledge, Data Analyst, Workflow & Research agents' },
      { priority: 2, feature: 'Full MCP Integration Hub', outcome: 'PostgreSQL, HR, Document & Notification MCP servers' },
      { priority: 3, feature: 'Human-in-the-Loop Approvals', outcome: 'Pause & confirm before sensitive actions (emails, mutations)' },
      { priority: 4, feature: 'Visual Workflow Automation', outcome: 'React Flow builder + persistent Celery execution state' },
      { priority: 5, feature: 'Natural Language to SQL', outcome: 'Validated, read-only SQL queries + Recharts visualizations' },
    ],
  },
  {
    stage: 'Stage 3: Production-Grade Engineering',
    phases: 'Phases 8 – 9',
    goal: 'Ensure reliability, observability, cost control, security, and cloud readiness.',
    priorities: [
      { priority: 1, feature: 'AI Observability & Cost Tracking', outcome: 'OpenTelemetry + Langfuse traces, token & cost analytics' },
      { priority: 2, feature: 'RAG & Agent Evaluation', outcome: 'Repeatable evaluation datasets for faithfulness & recall' },
      { priority: 3, feature: 'Comprehensive Testing', outcome: 'Pytest, React Testing Library & Playwright E2E suites' },
      { priority: 4, feature: 'AWS Deployment & CI/CD', outcome: 'ECS/EC2, RDS pgvector, S3, ElastiCache, ALB & GitHub Actions' },
    ],
  },
];

export const DEPARTMENTS = [
  { name: 'Human Resources', focus: 'Policies, leave balances, onboarding workflows, employee directory' },
  { name: 'Information Technology', focus: 'Runbooks, access requests, incident triage, system health' },
  { name: 'Finance', focus: 'Expense policies, budget analytics, invoice summaries, audit trails' },
  { name: 'Operations', focus: 'SOP retrieval, cross-team approvals, automated reporting' },
  { name: 'Administration', focus: 'Organization setup, RBAC policies, compliance & vendor docs' },
  { name: 'Engineering', focus: 'Architecture docs, internal APIs, MCP developer portal' },
  { name: 'Management', focus: 'Executive dashboards, attendance/KPI trends, cost analytics' },
];

export const USE_CASES: UseCase[] = [
  {
    id: 'uc-wfh',
    title: 'Policy Q&A with Verified Citations',
    department: 'Human Resources',
    userPrompt: 'Summarize the company\'s work-from-home policy.',
    capabilityType: 'RAG + Citations',
    executionFlow: [
      'Validate user JWT, organization tenant ID, and document-level permissions.',
      'Query router classifies request as a knowledge query (skips unnecessary agent overhead).',
      'Rewrite query & run hybrid search (pgvector semantic + keyword) with metadata filters.',
      'Rerank top chunks, construct bounded context, and stream LLM answer with exact source citations.',
    ],
    securityEnforced: 'Tenant isolation + document permission filtering + untrusted-document prompt defense.',
  },
  {
    id: 'uc-leave',
    title: 'Authorized Business Data Retrieval via MCP',
    department: 'Human Resources / Management',
    userPrompt: 'Show me all pending leave requests for this month.',
    capabilityType: 'MCP Tool Call',
    executionFlow: [
      'Supervisor / Assistant identifies an action-oriented HR data request.',
      'MCP client discovers tools authorized for the user\'s role (Manager / HR Admin).',
      'Invokes HR MCP Server tool `list_pending_leave_requests` with validated structured args.',
      'Formats structured results in the UI and logs the tool execution in audit_logs.',
    ],
    securityEnforced: 'Tool-level RBAC check + input schema validation + audit logging.',
  },
  {
    id: 'uc-hitl',
    title: 'Report Generation with Human-in-the-Loop Approval',
    department: 'HR & Operations',
    userPrompt: 'Prepare a report of pending leave requests and send it to HR.',
    capabilityType: 'Human-in-the-Loop',
    executionFlow: [
      'Workflow Agent breaks task into steps: fetch data -> summarize -> notify HR.',
      'Invokes HR MCP Server to gather pending leave requests and drafts report.',
      'Detects sensitive external action (`send_email` via Notification MCP Server).',
      'Pauses execution at approval checkpoint; dispatches email only after explicit user confirmation.',
    ],
    securityEnforced: 'Mandatory Human-in-the-Loop gate before external side effects.',
  },
  {
    id: 'uc-nlsql',
    title: 'Natural-Language-to-SQL Trend Analytics',
    department: 'Management / HR',
    userPrompt: 'Show monthly employee attendance trends for the last six months.',
    capabilityType: 'NL-to-SQL Analytics',
    executionFlow: [
      'Data Analyst Agent inspects authorized table schemas via PostgreSQL MCP / schema registry.',
      'Generates parameterized SELECT query and passes it through strict SQL validator.',
      'Executes query using a dedicated read-only PostgreSQL role with row-level tenant filter & timeout.',
      'Returns tabular data, renders interactive Recharts trend chart, and provides CSV export.',
    ],
    securityEnforced: 'Blocks INSERT/UPDATE/DELETE/DROP/ALTER; dedicated read-only DB role; no DB credentials in LLM prompt.',
  },
  {
    id: 'uc-onboard',
    title: 'Automated New Employee Onboarding Workflow',
    department: 'HR & IT',
    userPrompt: 'Trigger: New employee joins organization.',
    capabilityType: 'Workflow Automation',
    executionFlow: [
      'Trigger node starts persistent workflow execution in Celery + PostgreSQL.',
      'Document Retrieval node fetches latest onboarding handbook & IT setup checklist.',
      'AI Task node tailors onboarding plan by department and role.',
      'Human Approval node confirms checklist, then Notification MCP alerts HR & IT.',
    ],
    securityEnforced: 'Persistent state in PostgreSQL, retry policies, failure alerts, and approval checkpoints.',
  },
];

export const RECOMMENDED_EXTRA_FEATURES = [
  { name: 'Multi-LLM Provider Switching', reason: 'Demonstrates clean provider-independent abstraction (OpenAI, Anthropic, etc.).' },
  { name: 'Model Fallback', reason: 'Automatic failover when a primary LLM provider hits rate limits or outages.' },
  { name: 'Prompt Version Management', reason: 'Track, test, and roll back system prompts like code.' },
  { name: 'Agent Execution Replay', reason: 'Step-by-step inspection for debugging complex multi-agent runs.' },
  { name: 'Knowledge Access Policies', reason: 'Granular department and role-based document visibility.' },
  { name: 'Usage Quotas & Billing Hooks', reason: 'SaaS-ready tenant token & request limits.' },
  { name: 'Developer API & Integration Portal', reason: 'Generate API keys, inspect OpenAPI docs, and monitor webhook/API usage.' },
  { name: 'Automated Evaluation Datasets', reason: 'CI-runnable RAG & agent quality benchmarks.' },
];

export const REQUIRED_DOCS = [
  'README.md',
  'PROJECT_OVERVIEW.md',
  'ARCHITECTURE.md',
  'DATABASE_DESIGN.md',
  'ER_DIAGRAM.md',
  'API_DOCUMENTATION.md',
  'RAG_ARCHITECTURE.md',
  'AGENT_ARCHITECTURE.md',
  'MCP_ARCHITECTURE.md',
  'WORKFLOW_ARCHITECTURE.md',
  'SECURITY.md',
  'DEPLOYMENT.md',
  'TESTING.md',
  'DEVELOPMENT_ROADMAP.md',
  'CHANGELOG.md',
];
