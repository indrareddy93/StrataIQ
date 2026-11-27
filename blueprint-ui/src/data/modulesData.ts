import { CoreModule } from '../types/blueprint';

export const CORE_MODULES: CoreModule[] = [
  {
    id: 'mod-1',
    number: 1,
    name: 'Authentication & Organization Management',
    stage: 'Stage 1: MVP',
    summary: 'Multi-tenant identity, JWT with refresh-token rotation, invitations, departments, and flexible RBAC.',
    keyCapabilities: [
      'Registration, login/logout, email verification, password reset',
      'Organization creation, invitations & session management',
      'Backend-enforced RBAC with permission tables (no hardcoded role checks)',
    ],
    details: [
      { label: 'Initial Roles', items: ['Super Admin', 'Organization Admin', 'Department Admin', 'Manager', 'Employee', 'Read-only User'] },
      { label: 'Security Guarantees', items: ['Strict org tenant isolation', 'Audit logs for sensitive operations'] },
    ],
  },
  {
    id: 'mod-2',
    number: 2,
    name: 'Intelligent Knowledge Management',
    stage: 'Stage 1: MVP',
    summary: 'Multi-format document ingestion pipeline with S3 storage, chunking, embeddings, and pgvector indexing.',
    keyCapabilities: [
      'Supports PDF, DOCX, TXT, Markdown, CSV, XLSX',
      'Async Celery ingestion for large files with retry & duplicate detection',
      'Document versioning, categorization & document-level permissions',
    ],
    details: [
      { label: 'Ingestion Pipeline', items: ['Validate file -> Store in S3 -> Extract & normalize -> Chunk -> Embed -> Store in pgvector -> Mark indexed'] },
    ],
  },
  {
    id: 'mod-3',
    number: 3,
    name: 'Advanced RAG Engine',
    stage: 'Stage 1: MVP',
    summary: 'Production RAG with hybrid search, metadata/permission filtering, reranking, citations, and evaluation.',
    keyCapabilities: [
      'Semantic + keyword hybrid retrieval with query rewriting',
      'Reranking, context-window management & source citation generation',
      'Refuses to fabricate unsupported facts when context is insufficient',
    ],
    details: [
      { label: 'Evaluation Metrics', items: ['Retrieval precision & recall', 'Context relevance', 'Answer faithfulness', 'Citation correctness', 'Response latency'] },
    ],
  },
  {
    id: 'mod-4',
    number: 4,
    name: 'AI Assistant & Conversational Interface',
    stage: 'Stage 1: MVP',
    summary: 'Polished SaaS conversational workspace with streaming, routing, citations, attachments, and feedback.',
    keyCapabilities: [
      'Multiple conversations, history, search, titles & deletion',
      'Real-time SSE/WebSocket streaming with markdown & code blocks',
      'Smart routing layer (direct RAG vs. agent/tool/analytics execution)',
    ],
    details: [
      { label: 'Supported Modes', items: ['Knowledge Q&A', 'Business data queries', 'Tool operations', 'Workflow initiation', 'Analytics'] },
    ],
  },
  {
    id: 'mod-5',
    number: 5,
    name: 'Agentic AI & Multi-Agent Orchestration',
    stage: 'Stage 2: Advanced AI',
    summary: 'LangGraph multi-agent system with specialized agents, execution limits, and Human-in-the-Loop approvals.',
    keyCapabilities: [
      'State management, structured outputs, timeouts & retry policies',
      'Explicit per-agent permissions and tool allowlists',
      'Human approval checkpoints before sensitive actions',
    ],
    details: [
      { label: 'Specialized Agents', items: ['Supervisor / Orchestrator', 'Knowledge Agent', 'Data Analyst Agent', 'Workflow Agent', 'Research Agent'] },
    ],
  },
  {
    id: 'mod-6',
    number: 6,
    name: 'MCP Integration Hub',
    stage: 'Stage 2: Advanced AI',
    summary: 'Independent Model Context Protocol layer using Python MCP SDK & FastMCP for secure enterprise tool access.',
    keyCapabilities: [
      'Tool discovery, structured arguments, timeouts & audit logging',
      'User-level tool authorization (AI only sees permitted tools)',
      'Clean separation between MCP clients, MCP servers & REST APIs',
    ],
    details: [
      { label: 'PostgreSQL MCP', items: ['get_table_schema', 'list_allowed_tables', 'execute_readonly_query', 'get_record_details', 'get_aggregated_statistics'] },
      { label: 'HR MCP', items: ['get_employee_details', 'get_leave_balance', 'get_attendance_summary', 'list_pending_leave_requests', 'create_leave_request'] },
      { label: 'Document & Notification MCP', items: ['search_documents', 'get_document_metadata', 'retrieve_document_content', 'summarize_document', 'send_email', 'create_notification', 'get_notification_status'] },
    ],
  },
  {
    id: 'mod-7',
    number: 7,
    name: 'AI Workflow Automation Engine',
    stage: 'Stage 2: Advanced AI',
    summary: 'React Flow visual workflow builder backed by persistent Celery + PostgreSQL execution state.',
    keyCapabilities: [
      'Visual drag-and-drop node configuration, validation & versioning',
      'Manual, scheduled, and event-driven execution with approval checkpoints',
      'Persistent execution state & failure notifications',
    ],
    details: [
      { label: 'Node Types', items: ['Trigger', 'Condition', 'AI Task', 'API Call', 'MCP Tool Call', 'Document Retrieval', 'Data Transform', 'Human Approval', 'Notification', 'Final Output'] },
    ],
  },
  {
    id: 'mod-8',
    number: 8,
    name: 'Natural Language to SQL & AI Analytics',
    stage: 'Stage 2: Advanced AI',
    summary: 'Controlled NL-to-SQL engine with read-only DB role, SQL validation, Recharts visuals, and CSV export.',
    keyCapabilities: [
      'Schema-aware SQL generation with query preview & history',
      'Strict read-only enforcement (blocks INSERT/UPDATE/DELETE/DROP/ALTER)',
      'Tenant row-level filtering, timeouts, charts & CSV export',
    ],
    details: [
      { label: 'Security', items: ['Dedicated read-only DB role', 'No DB credentials exposed to LLM', 'Mandatory SQL validation'] },
    ],
  },
  {
    id: 'mod-9',
    number: 9,
    name: 'AI Monitoring & Evaluation',
    stage: 'Stage 3: Production',
    summary: 'Observability dashboard powered by OpenTelemetry and Langfuse with token/cost tracking and eval datasets.',
    keyCapabilities: [
      'Track total/successful/failed AI requests, latency, tokens & model costs',
      'Distributed tracing + separate app, security audit & AI execution logs',
      'Repeatable evaluation datasets for RAG and agent accuracy',
    ],
    details: [
      { label: 'Telemetry Stack', items: ['OpenTelemetry', 'Langfuse', 'Structured JSON Logs', 'Evaluation Runner'] },
    ],
  },
  {
    id: 'mod-10',
    number: 10,
    name: 'Enterprise Administration Dashboard',
    stage: 'Stage 3: Production',
    summary: 'Centralized control plane for organizations, RBAC, knowledge bases, LLM configs, MCP servers & audit logs.',
    keyCapabilities: [
      'User, department, role & permission management',
      'AI model/provider config, MCP server registry & integration management',
      'System health, usage analytics, cost analytics & audit trails',
    ],
    details: [
      { label: 'Governance', items: ['Every administrative action is permission-controlled and auditable'] },
    ],
  },
];
