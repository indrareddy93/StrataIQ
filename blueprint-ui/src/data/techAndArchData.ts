import { ApiGroup, DbTableGroup, PlatformItem, SecurityControl, TechCategory } from '../types/blueprint';

export const TECH_STACK: TechCategory[] = [
  {
    id: 'frontend',
    category: 'Frontend',
    items: [
      { name: 'React + TypeScript + Vite', role: 'Core SPA framework', phaseIntroduced: 'Phase 1', tier: 'MVP', rationale: 'Type-safe, fast builds, rich ecosystem for enterprise SaaS.' },
      { name: 'Tailwind CSS', role: 'Design system & dark/light themes', phaseIntroduced: 'Phase 1', tier: 'MVP', rationale: 'Rapid, consistent enterprise UI styling.' },
      { name: 'React Router + TanStack Query + Zustand', role: 'Routing, server state & client state', phaseIntroduced: 'Phase 1', tier: 'MVP', rationale: 'Clean separation of cached API state vs. lightweight UI state.' },
      { name: 'SSE / WebSockets', role: 'Real-time AI response streaming', phaseIntroduced: 'Phase 3', tier: 'MVP', rationale: 'Token-by-token streaming for responsive AI UX.' },
      { name: 'React Flow', role: 'Visual workflow builder', phaseIntroduced: 'Phase 6', tier: 'Advanced', rationale: 'Industry-standard node-graph editor for workflow automation.' },
      { name: 'Recharts', role: 'Analytics & monitoring charts', phaseIntroduced: 'Phase 7', tier: 'Advanced', rationale: 'Composable React charts for NL-to-SQL and cost dashboards.' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend & API',
    items: [
      { name: 'Python 3.12+ & FastAPI', role: 'Async REST & streaming API server', phaseIntroduced: 'Phase 1', tier: 'MVP', rationale: 'High-performance async Python with automatic OpenAPI docs.' },
      { name: 'Pydantic v2', role: 'Schema & structured output validation', phaseIntroduced: 'Phase 1', tier: 'MVP', rationale: 'Strict validation for API payloads, settings & LLM outputs.' },
      { name: 'SQLAlchemy 2.x + Alembic', role: 'Async ORM & schema migrations', phaseIntroduced: 'Phase 1', tier: 'MVP', rationale: 'Predictable relational modeling and versioned migrations.' },
    ],
  },
  {
    id: 'database',
    category: 'Database & Storage',
    items: [
      { name: 'PostgreSQL', role: 'Primary transactional source of truth', phaseIntroduced: 'Phase 1', tier: 'MVP', rationale: 'ACID compliance, JSONB, row-level security & relational integrity.' },
      { name: 'pgvector', role: 'Vector embeddings & similarity search', phaseIntroduced: 'Phase 2', tier: 'MVP', rationale: 'Keeps vectors alongside relational metadata for single-query permission filtering.' },
      { name: 'Redis', role: 'Caching, rate limiting & Celery broker', phaseIntroduced: 'Phase 1', tier: 'MVP', rationale: 'Low-latency transient state and reliable task queuing.' },
      { name: 'AWS S3', role: 'Original document & object storage', phaseIntroduced: 'Phase 2', tier: 'MVP', rationale: 'Durable, scalable blob storage for uploaded enterprise files.' },
    ],
  },
  {
    id: 'ai-orch',
    category: 'AI, RAG, Agents & MCP',
    items: [
      { name: 'Provider-Agnostic LLM Layer', role: 'OpenAI / Anthropic / compatible models', phaseIntroduced: 'Phase 3', tier: 'MVP', rationale: 'Prevents vendor lock-in; enables fallback, cost & token tracking.' },
      { name: 'LlamaIndex / LangChain (selective)', role: 'Document loaders & retrieval utilities', phaseIntroduced: 'Phase 2–3', tier: 'MVP', rationale: 'Used selectively for chunking/retrieval without framework bloat.' },
      { name: 'LangGraph', role: 'Multi-agent state & orchestration', phaseIntroduced: 'Phase 4', tier: 'Advanced', rationale: 'Deterministic graph control, human-in-the-loop & execution limits.' },
      { name: 'Official Python MCP SDK & FastMCP', role: 'MCP client hub & custom tool servers', phaseIntroduced: 'Phase 5', tier: 'Advanced', rationale: 'Standardized, permission-controlled enterprise tool integration.' },
    ],
  },
  {
    id: 'async-devops',
    category: 'Background Jobs, Observability & Testing',
    items: [
      { name: 'Celery', role: 'Async document ingestion & workflows', phaseIntroduced: 'Phase 2', tier: 'MVP', rationale: 'Reliable retries, scheduled jobs & persistent workflow execution.' },
      { name: 'OpenTelemetry + Langfuse', role: 'Distributed tracing & LLM observability', phaseIntroduced: 'Phase 8', tier: 'Production', rationale: 'Correlates API requests, agent steps, token usage & eval scores.' },
      { name: 'Pytest + RTL + Playwright', role: 'Unit, integration, UI & E2E testing', phaseIntroduced: 'Phase 1–9', tier: 'MVP', rationale: 'Mandatory automated verification across backend, UI & user journeys.' },
    ],
  },
];

export const PLATFORMS: PlatformItem[] = [
  { name: 'AWS ECS / EC2', category: 'Cloud Compute', purpose: 'Host containerized FastAPI backend, Celery workers & MCP servers', phaseIntroduced: 'Phase 9' },
  { name: 'AWS RDS (PostgreSQL + pgvector)', category: 'Database & Cache', purpose: 'Managed relational + vector database in private subnet', phaseIntroduced: 'Phase 9' },
  { name: 'AWS ElastiCache (Redis)', category: 'Database & Cache', purpose: 'Managed Redis for caching, rate limiting & Celery broker', phaseIntroduced: 'Phase 9' },
  { name: 'AWS S3', category: 'Storage & Secrets', purpose: 'Encrypted document & artifact object storage', phaseIntroduced: 'Phase 2 / 9' },
  { name: 'AWS Secrets Manager', category: 'Storage & Secrets', purpose: 'Secure storage for DB credentials, JWT keys & LLM API keys', phaseIntroduced: 'Phase 9' },
  { name: 'AWS ALB + Nginx + ECR', category: 'Cloud Compute', purpose: 'TLS termination, load balancing, reverse proxy & container registry', phaseIntroduced: 'Phase 9' },
  { name: 'AWS CloudWatch + OpenTelemetry + Langfuse', category: 'Observability & CI/CD', purpose: 'Infrastructure metrics, distributed traces & LLM evaluation', phaseIntroduced: 'Phase 8–9' },
  { name: 'GitHub Actions + Docker Compose', category: 'Observability & CI/CD', purpose: 'Local dev parity and automated test/build/deploy pipelines', phaseIntroduced: 'Phase 1 / 9' },
  { name: 'Netlify', category: 'Frontend Hosting', purpose: 'Static hosting for the StrataIQ Blueprint & Reference UI (and optional frontend)', phaseIntroduced: 'Now' },
];

export const DB_TABLE_GROUPS: DbTableGroup[] = [
  {
    group: 'Organization & Auth',
    tables: [
      { name: 'organizations', purpose: 'Root tenant entity' },
      { name: 'users', purpose: 'User identities & hashed credentials' },
      { name: 'departments', purpose: 'Org sub-units (HR, IT, Finance, etc.)' },
      { name: 'roles / permissions', purpose: 'RBAC definitions & granular capabilities' },
      { name: 'role_permissions / user_roles', purpose: 'Many-to-many RBAC mappings' },
      { name: 'organization_members', purpose: 'Tenant membership & status' },
      { name: 'refresh_tokens / invitations', purpose: 'Token rotation & onboarding invites' },
    ],
  },
  {
    group: 'Conversations',
    tables: [
      { name: 'conversations', purpose: 'User chat threads scoped to org' },
      { name: 'messages', purpose: 'User & assistant messages with citations' },
      { name: 'message_feedback', purpose: 'Thumbs up/down & quality ratings' },
      { name: 'attachments', purpose: 'Files linked to conversation turns' },
    ],
  },
  {
    group: 'Knowledge Management',
    tables: [
      { name: 'knowledge_bases', purpose: 'Logical document collections' },
      { name: 'documents / document_versions', purpose: 'File metadata, S3 keys & version history' },
      { name: 'document_chunks', purpose: 'Text chunks + pgvector embeddings' },
      { name: 'document_permissions', purpose: 'Role/dept-level access rules' },
      { name: 'ingestion_jobs / embedding_metadata', purpose: 'Async Celery job status & model info' },
    ],
  },
  {
    group: 'AI Agents & MCP',
    tables: [
      { name: 'ai_models / ai_provider_configs', purpose: 'Provider & model settings per org' },
      { name: 'agent_definitions / agent_executions', purpose: 'Agent configs & LangGraph run state' },
      { name: 'agent_execution_steps / tool_execution_logs', purpose: 'Step-by-step trace & tool audit' },
      { name: 'mcp_servers / mcp_connections', purpose: 'Registered MCP endpoints & health' },
      { name: 'mcp_tool_registry / mcp_execution_logs', purpose: 'Discovered tools & invocation audit' },
    ],
  },
  {
    group: 'Workflows & Monitoring',
    tables: [
      { name: 'workflows / workflow_versions', purpose: 'Versioned automation definitions' },
      { name: 'workflow_nodes / workflow_edges', purpose: 'React Flow graph topology' },
      { name: 'workflow_executions / steps / approvals', purpose: 'Persistent Celery run state & HITL' },
      { name: 'usage_metrics / token_usage / model_costs', purpose: 'SaaS metering & cost attribution' },
      { name: 'evaluation_datasets / evaluation_runs', purpose: 'RAG & agent quality benchmarks' },
      { name: 'audit_logs / system_events', purpose: 'Immutable security & operational audit' },
    ],
  },
];

export const API_GROUPS: ApiGroup[] = [
  {
    module: 'Authentication & Orgs',
    endpoints: [
      { method: 'POST', path: '/api/v1/auth/register', description: 'Register new user account' },
      { method: 'POST', path: '/api/v1/auth/login', description: 'Authenticate & issue JWT + refresh token' },
      { method: 'POST', path: '/api/v1/auth/refresh', description: 'Rotate refresh token' },
      { method: 'POST', path: '/api/v1/auth/logout', description: 'Revoke active session' },
      { method: 'GET', path: '/api/v1/organizations', description: 'List authorized organizations' },
      { method: 'POST', path: '/api/v1/organizations', description: 'Create new tenant organization' },
      { method: 'GET', path: '/api/v1/users', description: 'List organization users' },
      { method: 'PATCH', path: '/api/v1/users/{user_id}', description: 'Update user role or department' },
    ],
  },
  {
    module: 'Knowledge & Assistant',
    endpoints: [
      { method: 'POST', path: '/api/v1/knowledge/documents', description: 'Upload & queue async document ingestion' },
      { method: 'GET', path: '/api/v1/knowledge/documents', description: 'List permitted documents with status' },
      { method: 'DELETE', path: '/api/v1/knowledge/documents/{document_id}', description: 'Delete document & vector chunks' },
      { method: 'POST', path: '/api/v1/knowledge/search', description: 'Hybrid semantic + keyword search' },
      { method: 'POST', path: '/api/v1/assistant/chat', description: 'Stream routed RAG/agent response' },
      { method: 'GET', path: '/api/v1/assistant/conversations', description: 'List user conversation history' },
    ],
  },
  {
    module: 'Agents, MCP & Workflows',
    endpoints: [
      { method: 'GET', path: '/api/v1/agents', description: 'List available specialized agents' },
      { method: 'POST', path: '/api/v1/agents/execute', description: 'Trigger LangGraph multi-agent run' },
      { method: 'GET', path: '/api/v1/mcp/servers', description: 'List registered MCP servers' },
      { method: 'GET', path: '/api/v1/mcp/servers/{server_id}/tools', description: 'Discover user-authorized MCP tools' },
      { method: 'POST', path: '/api/v1/mcp/tools/execute', description: 'Invoke validated MCP tool' },
      { method: 'GET', path: '/api/v1/workflows', description: 'List automation workflows' },
      { method: 'POST', path: '/api/v1/workflows/{workflow_id}/execute', description: 'Start persistent workflow run' },
    ],
  },
  {
    module: 'Analytics & Monitoring',
    endpoints: [
      { method: 'POST', path: '/api/v1/analytics/query', description: 'Run NL-to-SQL read-only query' },
      { method: 'GET', path: '/api/v1/analytics/history', description: 'Retrieve past analytics queries' },
      { method: 'GET', path: '/api/v1/monitoring/overview', description: 'System health & request metrics' },
      { method: 'GET', path: '/api/v1/monitoring/ai-usage', description: 'Token consumption & estimated costs' },
      { method: 'GET', path: '/api/v1/monitoring/agent-executions', description: 'Agent execution durations & traces' },
    ],
  },
];

export const SECURITY_CONTROLS: SecurityControl[] = [
  { domain: 'Application & Auth', title: 'JWT + Refresh-Token Rotation', description: 'Short-lived access tokens with revocable rotating refresh tokens.' },
  { domain: 'Application & Auth', title: 'Backend-Enforced RBAC & Tenant Isolation', description: 'Every query and endpoint filters by organization_id and permission claims.' },
  { domain: 'Application & Auth', title: 'Rate Limiting, CORS & Secret Management', description: 'Redis-backed rate limits, strict CORS, and AWS Secrets Manager (zero hardcoded keys).' },
  { domain: 'AI & Prompt Defense', title: 'Untrusted Document Isolation', description: 'Uploaded documents are treated as untrusted data and cannot override system prompts.' },
  { domain: 'AI & Prompt Defense', title: 'Tool Authorization & HITL Gates', description: 'Retrieved text cannot trigger tools; sensitive actions require explicit human approval.' },
  { domain: 'AI & Prompt Defense', title: 'Structured Output Validation', description: 'All LLM tool arguments and structured responses are validated with Pydantic.' },
  { domain: 'Data & SQL Isolation', title: 'Read-Only NL-to-SQL Role', description: 'Dedicated PostgreSQL read-only role with table allowlists and query timeouts.' },
  { domain: 'Data & SQL Isolation', title: 'SQL Mutation Rejection', description: 'Parser blocks INSERT, UPDATE, DELETE, DROP, ALTER and multi-statement injections.' },
];

export const REPO_TREE = `strataiq-enterprise-ai-platform/
├── blueprint-ui/        # This interactive Blueprint & Roadmap UI (Netlify-ready)
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── core/ config/ database/ models/ schemas/
│   │   ├── api/v1/ services/ repositories/ auth/ middleware/
│   │   ├── knowledge/ rag/ agents/ mcp/ workflows/ analytics/
│   │   └── integrations/ monitoring/ utils/
│   ├── migrations/ tests/ scripts/ Dockerfile pyproject.toml
├── frontend/
│   ├── src/ (app/ components/ layouts/ pages/ features/ hooks/ services/ store/ types/)
│   └── Dockerfile package.json
├── mcp-servers/
│   ├── postgres/ hr/ documents/ notifications/
├── infrastructure/
│   ├── docker/ aws/ nginx/ monitoring/
├── docs/
│   ├── architecture/ api/ database/ security/ deployment/ development/
├── docker-compose.yml
├── .env.example
└── README.md`;

export const FINAL_ACCEPTANCE_CRITERIA = [
  'Administrator can create an organization, invite users, and assign roles.',
  'Users can securely access only authorized organization and document information.',
  'Users can upload and manage multi-format documents processed asynchronously.',
  'Users can ask questions about indexed documents and receive cited answers.',
  'Users can interact with specialized AI agents orchestrated by LangGraph.',
  'AI agents discover and invoke authorized MCP tools with audit trails.',
  'Sensitive actions pause for explicit human-in-the-loop approval.',
  'Users can build and execute visual workflows with persistent state.',
  'Users can analyze permitted business data via NL-to-SQL (read-only).',
  'Administrators can monitor AI usage, token costs, evaluations, and audit logs.',
  'Automated backend, frontend, and Playwright E2E tests pass.',
  'Runs locally via Docker Compose and has documented AWS deployment.',
];
