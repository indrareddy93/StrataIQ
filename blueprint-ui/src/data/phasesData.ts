import { Phase } from '../types/blueprint';

export const PHASES: Phase[] = [
  {
    id: 'phase-1',
    number: 1,
    title: 'Project Foundation, Auth & Multi-Tenant RBAC',
    stage: 'Stage 1: MVP',
    summary:
      'Establish the monorepo, Docker local environment, PostgreSQL + Alembic migrations, JWT authentication with refresh-token rotation, multi-tenant organizations, and flexible RBAC.',
    whyRequired:
      'Every enterprise SaaS feature—documents, RAG, agents, MCP tools, and analytics—depends on strict tenant isolation and backend-enforced permissions from day one.',
    deliverable: 'A working full-stack application with secure login, organization creation, invitations, and role-based access control.',
    requirements: [
      'JWT access + refresh-token rotation & secure password hashing',
      'Multi-tenant organization isolation at service & DB query layers',
      'Flexible RBAC (Super Admin, Org Admin, Dept Admin, Manager, Employee, Read-only)',
      'Audit logging for sensitive auth and admin actions',
      'Versioned REST APIs (/api/v1/auth, /organizations, /users) + OpenAPI docs',
    ],
    techUsed: ['Python 3.12+', 'FastAPI', 'SQLAlchemy 2.x', 'Alembic', 'PostgreSQL', 'React', 'TypeScript', 'Tailwind CSS', 'Docker Compose'],
    steps: [
      { id: 'p1-s1', label: 'Initialize backend/, frontend/, infrastructure/ and Docker Compose (Postgres + pgvector + Redis)' },
      { id: 'p1-s2', label: 'Configure SQLAlchemy 2.x async engine, Alembic migrations, and environment-based Pydantic settings' },
      { id: 'p1-s3', label: 'Implement User, Organization, Department, Role, Permission, RefreshToken & AuditLog models' },
      { id: 'p1-s4', label: 'Build JWT auth endpoints (register, login, refresh, logout, password reset) & RBAC dependency guards' },
      { id: 'p1-s5', label: 'Build React login, registration, org switcher, and user/role management UI' },
      { id: 'p1-s6', label: 'Write Pytest auth, tenant-isolation, and negative permission tests' },
    ],
    acceptanceCriteria: [
      'Admin can create an organization and invite users with assigned roles.',
      'Users cannot access resources from another organization (verified by tests).',
      'Frontend routes and backend endpoints both enforce role permissions.',
    ],
    filesToCreate: [
      'backend/app/main.py',
      'backend/app/auth/',
      'backend/app/models/organization.py',
      'backend/app/api/v1/auth.py',
      'docker-compose.yml',
      'frontend/src/features/auth/',
    ],
  },
  {
    id: 'phase-2',
    number: 2,
    title: 'Intelligent Knowledge Management & Ingestion',
    stage: 'Stage 1: MVP',
    summary:
      'Build the enterprise Knowledge Hub supporting multi-format uploads, S3 storage, async Celery ingestion, chunking, embedding generation, and pgvector storage.',
    whyRequired:
      'AI answers are only as reliable as the underlying knowledge pipeline. Async ingestion ensures large PDFs/XLSX files never block API requests.',
    deliverable: 'Fully functional document upload, background processing, versioning, and pgvector knowledge storage.',
    requirements: [
      'Support PDF, DOCX, TXT, Markdown, CSV, XLSX with file type & size validation',
      'Store original files in AWS S3 (or S3-compatible local storage in dev)',
      'Configurable chunk sizes, overlap, metadata extraction & duplicate detection',
      'Document-level permissions and department categorization',
      'Async Celery worker pipeline with status tracking & failed-document retry',
    ],
    techUsed: ['AWS S3 (boto3)', 'Celery', 'Redis', 'pgvector', 'PyPDF / python-docx / openpyxl', 'Embedding Models'],
    steps: [
      { id: 'p2-s1', label: 'Create KnowledgeBase, Document, DocumentVersion, DocumentChunk & IngestionJob tables' },
      { id: 'p2-s2', label: 'Implement S3 upload service with file type/size validation and hash-based duplicate detection' },
      { id: 'p2-s3', label: 'Build text extractors & normalizers for PDF, DOCX, TXT, MD, CSV, and XLSX' },
      { id: 'p2-s4', label: 'Implement configurable chunking strategy + embedding generation + pgvector persistence' },
      { id: 'p2-s5', label: 'Wire Celery background tasks for async ingestion, status updates, and retries' },
      { id: 'p2-s6', label: 'Build Knowledge Hub UI for uploads, status badges, versioning, and reprocessing' },
    ],
    acceptanceCriteria: [
      'Large documents upload immediately and process asynchronously via Celery.',
      'Chunks and vectors are stored in PostgreSQL pgvector with org & permission metadata.',
      'Failed jobs can be retried and processing history is visible in UI.',
    ],
    filesToCreate: [
      'backend/app/knowledge/',
      'backend/app/models/knowledge.py',
      'backend/app/api/v1/knowledge.py',
      'frontend/src/features/knowledge/',
    ],
  },
  {
    id: 'phase-3',
    number: 3,
    title: 'Advanced RAG Engine & Conversational AI Assistant',
    stage: 'Stage 1: MVP',
    summary:
      'Implement hybrid retrieval (semantic + keyword), metadata/permission filtering, reranking, citation generation, and a streaming conversational assistant UI.',
    whyRequired:
      'Delivers accurate, grounded answers with verifiable citations while preventing hallucinations and unauthorized cross-tenant leakage.',
    deliverable: 'A working document-grounded AI assistant with streaming responses, conversation history, and source citations.',
    requirements: [
      'Provider-independent LLM abstraction (OpenAI, Anthropic, etc.) with streaming',
      'Hybrid search (pgvector semantic + PostgreSQL full-text keyword search)',
      'Query rewriting, reranking, and context-window budget management',
      'Strict permission & tenant filtering before context reaches the LLM',
      'Conversational UI with SSE/WebSocket streaming, markdown, citations & feedback',
    ],
    techUsed: ['FastAPI SSE/WebSockets', 'pgvector', 'OpenAI / Anthropic SDKs', 'LlamaIndex / LangChain (selective)', 'TanStack Query', 'Zustand'],
    steps: [
      { id: 'p3-s1', label: 'Build LLM provider abstraction layer with streaming, timeouts, retries & token counting' },
      { id: 'p3-s2', label: 'Implement hybrid retriever (pgvector + keyword) with mandatory org & doc-permission filters' },
      { id: 'p3-s3', label: 'Add query rewriting, reranker stage, prompt-injection guardrails & citation formatter' },
      { id: 'p3-s4', label: 'Create Conversation, Message & MessageFeedback models and /api/v1/assistant endpoints' },
      { id: 'p3-s5', label: 'Build AI Assistant chat UI with conversation sidebar, streaming markdown, citation pills & feedback' },
      { id: 'p3-s6', label: 'Create RAG pipeline tests verifying citations, empty-knowledge fallback & permission isolation' },
    ],
    acceptanceCriteria: [
      'Users can ask questions about indexed docs and receive streamed answers with clickable citations.',
      'If knowledge is unavailable, the assistant states the limitation instead of fabricating facts.',
      'Retrieved text cannot override system instructions or leak across tenants.',
    ],
    filesToCreate: [
      'backend/app/rag/',
      'backend/app/services/llm/',
      'backend/app/api/v1/assistant.py',
      'frontend/src/features/assistant/',
    ],
  },
  {
    id: 'phase-4',
    number: 4,
    title: 'Agentic AI & Multi-Agent Orchestration',
    stage: 'Stage 2: Advanced AI',
    summary:
      'Build a LangGraph-powered multi-agent orchestration engine with Supervisor, Knowledge, Data Analyst, Workflow, and Research agents plus Human-in-the-Loop approvals.',
    whyRequired:
      'Enterprise requests often span multiple steps—retrieving docs, querying data, and preparing actions—requiring controlled state, limits, and human approval.',
    deliverable: 'A functional multi-agent execution system with routing, execution tracking, and approval checkpoints.',
    requirements: [
      'Smart routing layer (simple knowledge queries go straight to RAG; complex tasks invoke agents)',
      'LangGraph state graphs with execution limits, timeouts & retry policies',
      'Explicit per-agent tool allowlists and structured output validation',
      'Human-in-the-loop pause/resume before sensitive actions',
      'Persistent AgentExecution & AgentExecutionStep logs',
    ],
    techUsed: ['LangGraph', 'Pydantic (structured outputs)', 'FastAPI', 'PostgreSQL', 'React'],
    steps: [
      { id: 'p4-s1', label: 'Design AgentDefinition, AgentExecution, AgentExecutionStep & ToolExecutionLog schemas' },
      { id: 'p4-s2', label: 'Implement request router to separate direct RAG from multi-agent orchestration' },
      { id: 'p4-s3', label: 'Build Supervisor, Knowledge, Data Analyst, Workflow & Research agent nodes in LangGraph' },
      { id: 'p4-s4', label: 'Implement Human-in-the-Loop checkpointing and approval API/UI' },
      { id: 'p4-s5', label: 'Build AI Agents page showing agent catalog, live execution trace & step logs' },
    ],
    acceptanceCriteria: [
      'Supervisor delegates tasks to the right specialized agent based on user intent.',
      'Agents respect execution step limits and never run uncontrolled autonomous loops.',
      'Sensitive actions pause for explicit human approval.',
    ],
    filesToCreate: [
      'backend/app/agents/',
      'backend/app/models/agents.py',
      'backend/app/api/v1/agents.py',
      'frontend/src/features/agents/',
    ],
  },
  {
    id: 'phase-5',
    number: 5,
    title: 'MCP Integration Hub & Custom MCP Servers',
    stage: 'Stage 2: Advanced AI',
    summary:
      'Implement the Model Context Protocol (MCP) client hub and four custom MCP servers (PostgreSQL, HR, Document, Notification) with strict tool-level authorization.',
    whyRequired:
      'Decouples AI tool discovery and invocation from core business services using a standardized protocol while enforcing per-user permissions.',
    deliverable: 'AI agents discovering and invoking authorized enterprise tools through isolated MCP servers.',
    requirements: [
      'Official Python MCP SDK & FastMCP servers in mcp-servers/',
      '4 initial servers: PostgreSQL, HR, Document, and Notification MCP servers',
      'Tool discovery filtered by current user\'s RBAC permissions',
      'Structured argument validation, execution timeouts & MCP audit logs',
      'MCP resources and prompt templates where beneficial',
    ],
    techUsed: ['Official Python MCP SDK', 'FastMCP', 'FastAPI MCP Client Hub', 'Pydantic', 'PostgreSQL'],
    steps: [
      { id: 'p5-s1', label: 'Create mcp-servers/postgres, hr, documents, and notifications using FastMCP' },
      { id: 'p5-s2', label: 'Build backend MCP client manager, server registry & tool discovery service' },
      { id: 'p5-s3', label: 'Enforce user-level tool authorization, argument validation & timeout wrappers' },
      { id: 'p5-s4', label: 'Connect LangGraph agents to authorized MCP tools' },
      { id: 'p5-s5', label: 'Build MCP Integrations UI to register servers, inspect tools & view execution logs' },
    ],
    acceptanceCriteria: [
      'AI only discovers and invokes MCP tools the authenticated user is permitted to run.',
      'All MCP tool calls are validated, timeout-bounded, and recorded in mcp_execution_logs.',
      'Traditional REST APIs remain intact and decoupled from MCP servers.',
    ],
    filesToCreate: [
      'mcp-servers/postgres/',
      'mcp-servers/hr/',
      'mcp-servers/documents/',
      'mcp-servers/notifications/',
      'backend/app/mcp/',
      'frontend/src/features/mcp/',
    ],
  },
  {
    id: 'phase-6',
    number: 6,
    title: 'Visual AI Workflow Automation Engine',
    stage: 'Stage 2: Advanced AI',
    summary:
      'Build a React Flow visual workflow builder and a persistent Celery-backed execution engine supporting triggers, conditions, AI/MCP steps, and human approvals.',
    whyRequired:
      'Transforms one-off AI interactions into repeatable, auditable business automations across departments.',
    deliverable: 'Working visual workflow builder and persistent multi-step workflow execution engine.',
    requirements: [
      'Node types: Trigger, Condition, AI Task, API Call, MCP Tool, Doc Retrieval, Transform, Approval, Notification, Output',
      'Workflow validation, versioning, manual & scheduled (Celery Beat) execution',
      'Persistent execution state in PostgreSQL (never in-memory for long-running flows)',
      'Retry handling, failure notifications & approval checkpoints',
    ],
    techUsed: ['React Flow', 'Celery & Celery Beat', 'Redis', 'PostgreSQL', 'FastAPI'],
    steps: [
      { id: 'p6-s1', label: 'Create Workflow, WorkflowVersion, WorkflowNode, Edge, Execution & Approval DB models' },
      { id: 'p6-s2', label: 'Build graph validator & Celery-based step-by-step workflow runner with persistent state' },
      { id: 'p6-s3', label: 'Implement approval pause/resume webhooks and scheduled cron triggers' },
      { id: 'p6-s4', label: 'Build React Flow visual workflow editor, node config drawer & execution history view' },
    ],
    acceptanceCriteria: [
      'Authorized users can design, validate, version, and execute multi-step workflows visually.',
      'Workflows survive worker restarts because state is persisted in PostgreSQL.',
      'Approval steps halt execution until an authorized reviewer approves or rejects.',
    ],
    filesToCreate: [
      'backend/app/workflows/',
      'backend/app/api/v1/workflows.py',
      'frontend/src/features/workflows/',
    ],
  },
  {
    id: 'phase-7',
    number: 7,
    title: 'Natural Language to SQL & AI Analytics',
    stage: 'Stage 2: Advanced AI',
    summary:
      'Build a controlled NL-to-SQL analytics module that generates, validates, and executes read-only queries with row-level tenant isolation and interactive charts.',
    whyRequired:
      'Enables business users to analyze operational data safely without writing SQL or exposing the database to destructive queries.',
    deliverable: 'Functional AI-driven business analytics with query preview, Recharts visualizations, and CSV export.',
    requirements: [
      'Dedicated read-only PostgreSQL role & restricted schema/table allowlist',
      'AST/parser-based SQL validation rejecting INSERT, UPDATE, DELETE, DROP, ALTER',
      'Automatic tenant/row-level filter enforcement & strict query timeouts',
      'Query preview, history, Recharts visualizations & CSV/report export',
    ],
    techUsed: ['PostgreSQL Read-Only Role', 'sqlglot / SQL parser', 'Recharts', 'FastAPI', 'Data Analyst Agent'],
    steps: [
      { id: 'p7-s1', label: 'Provision restricted read-only PostgreSQL role and allowed-table metadata catalog' },
      { id: 'p7-s2', label: 'Implement NL-to-SQL generator, strict SQL validator & tenant-filter injector' },
      { id: 'p7-s3', label: 'Build /api/v1/analytics/query, /history, and CSV export endpoints' },
      { id: 'p7-s4', label: 'Build Data Analytics UI with SQL preview, Recharts charts, AI insights & export' },
    ],
    acceptanceCriteria: [
      'Mutating or unauthorized SQL statements are always rejected before execution.',
      'Queries run under a read-only DB role with enforced timeouts and tenant scoping.',
      'Users can visualize trends and export results to CSV.',
    ],
    filesToCreate: [
      'backend/app/analytics/',
      'backend/app/api/v1/analytics.py',
      'frontend/src/features/analytics/',
    ],
  },
  {
    id: 'phase-8',
    number: 8,
    title: 'AI Observability, Evaluation & Cost Analytics',
    stage: 'Stage 3: Production',
    summary:
      'Integrate OpenTelemetry and Langfuse for end-to-end tracing, track token usage and estimated model costs, and run repeatable RAG/agent evaluation suites.',
    whyRequired:
      'Production AI systems require measurable quality (faithfulness, recall) and financial governance (token & cost visibility).',
    deliverable: 'An AI monitoring, cost analytics, and evaluation dashboard.',
    requirements: [
      'OpenTelemetry distributed tracing across FastAPI, Celery, and MCP calls',
      'Langfuse (or equivalent) LLM trace capture & prompt/generation logging',
      'TokenUsage, ModelCost, UsageMetric, EvaluationDataset & EvaluationRun tables',
      'RAG evaluation metrics: precision, recall, context relevance, faithfulness, citation accuracy, latency',
    ],
    techUsed: ['OpenTelemetry', 'Langfuse', 'Recharts', 'Pytest evals', 'PostgreSQL'],
    steps: [
      { id: 'p8-s1', label: 'Instrument FastAPI, Celery & MCP clients with OpenTelemetry traces and structured logs' },
      { id: 'p8-s2', label: 'Integrate Langfuse tracing and persist TokenUsage & ModelCost records per org/user' },
      { id: 'p8-s3', label: 'Build evaluation dataset runner for RAG retrieval & answer faithfulness benchmarks' },
      { id: 'p8-s4', label: 'Build Monitoring & Enterprise Admin dashboards for usage, costs, health & audit logs' },
    ],
    acceptanceCriteria: [
      'Admins can monitor total AI requests, error rates, latency, token consumption & estimated costs.',
      'Repeatable evaluation runs score RAG and agent accuracy against test datasets.',
    ],
    filesToCreate: [
      'backend/app/monitoring/',
      'backend/app/api/v1/monitoring.py',
      'frontend/src/features/monitoring/',
      'frontend/src/features/admin/',
    ],
  },
  {
    id: 'phase-9',
    number: 9,
    title: 'Production Readiness, E2E Testing & AWS Deployment',
    stage: 'Stage 3: Production',
    summary:
      'Complete security hardening, Playwright E2E test suites, production Docker images, AWS infrastructure setup, CI/CD pipelines, and full technical documentation.',
    whyRequired:
      'Ensures StrataIQ is genuinely deployable, secure, and verifiable end-to-end rather than a local-only prototype.',
    deliverable: 'A deployed, tested, documented StrataIQ platform on AWS with automated CI/CD.',
    requirements: [
      'Pytest + React Testing Library + Playwright E2E test suite passing',
      'Security review: rate limiting, CORS, HTTPS, Secrets Manager, private DB/Redis subnets',
      'Production Dockerfiles, Nginx reverse proxy, GitHub Actions CI/CD',
      'AWS deployment: ECS/EC2, RDS PostgreSQL, ElastiCache Redis, S3, ALB, CloudWatch',
      'Complete 15-document documentation suite with Mermaid diagrams',
    ],
    techUsed: ['Playwright', 'GitHub Actions', 'AWS ECS/EC2', 'AWS RDS', 'AWS S3', 'ElastiCache', 'Nginx', 'Secrets Manager'],
    steps: [
      { id: 'p9-s1', label: 'Write & run Playwright E2E tests covering auth, upload, RAG, MCP, workflows & NL-to-SQL' },
      { id: 'p9-s2', label: 'Conduct security audit (rate limiting, prompt injection tests, secret scanning)' },
      { id: 'p9-s3', label: 'Finalize production Dockerfiles, Nginx config & GitHub Actions CI/CD workflows' },
      { id: 'p9-s4', label: 'Provision AWS infrastructure (RDS, S3, ElastiCache, ECS/EC2, ALB, CloudWatch)' },
      { id: 'p9-s5', label: 'Complete all 15 required architecture, database, API, security & deployment docs' },
    ],
    acceptanceCriteria: [
      'All automated unit, integration, and Playwright E2E tests pass.',
      'Application runs cleanly via Docker Compose locally and deploys to AWS.',
      'All 15 documentation artifacts and final demo journeys are verified.',
    ],
    filesToCreate: [
      'infrastructure/aws/',
      'infrastructure/nginx/',
      '.github/workflows/',
      'tests/e2e/',
      'docs/',
    ],
  },
];
