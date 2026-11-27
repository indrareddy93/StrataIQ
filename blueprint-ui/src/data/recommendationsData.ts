export interface StackRecommendation {
  id: string;
  area: string;
  currentBaseline: string;
  recommendedChoice: string;
  verdict: 'Upgrade' | 'Alternative' | 'Keep + Clarify';
  phaseId: string;
  why: string;
}

export interface FeatureRecommendation {
  id: string;
  name: string;
  priority: 'High (Enterprise Must-Have)' | 'Medium (SaaS Scale)' | 'Nice-to-Have';
  targetPhase: string;
  phaseId: string;
  category: 'Security & Identity' | 'AI Quality & Cost' | 'Integrations & DevEx';
  description: string;
  implementationHint: string;
}

export interface PitfallWarning {
  title: string;
  symptom: string;
  fix: string;
}

export const STACK_RECOMMENDATIONS: StackRecommendation[] = [
  {
    id: 'rec-litellm',
    area: 'LLM Provider Abstraction',
    currentBaseline: 'Custom OpenAI / Anthropic wrappers',
    recommendedChoice: 'LiteLLM (behind a thin internal interface)',
    verdict: 'Upgrade',
    phaseId: 'phase-3',
    why: 'Gives unified streaming, automatic model fallback, token counting, and per-model cost calculation across OpenAI, Anthropic, Bedrock, and local Ollama without maintaining custom SDK adapters.',
  },
  {
    id: 'rec-docling',
    area: 'Document Parsing (PDF/DOCX)',
    currentBaseline: 'Basic PyPDF text extraction',
    recommendedChoice: 'Docling or PyMuPDF (fitz) + Table Extraction',
    verdict: 'Upgrade',
    phaseId: 'phase-2',
    why: 'Enterprise HR/Finance PDFs contain multi-column layouts and tables. Basic PyPDF scrambles table columns, hurting RAG accuracy. Docling/PyMuPDF preserves Markdown structure.',
  },
  {
    id: 'rec-rag-sql',
    area: 'Hybrid RAG Retrieval',
    currentBaseline: 'LlamaIndex + LangChain together',
    recommendedChoice: 'Direct pgvector + PostgreSQL FTS (RRF) + Reranker',
    verdict: 'Upgrade',
    phaseId: 'phase-3',
    why: 'Avoids heavy framework overlap. Using SQLAlchemy + pgvector cosine + PostgreSQL tsvector with Reciprocal Rank Fusion (RRF) + FlashRank/Cohere Rerank is faster, easier to debug, and enforces tenant ACLs in one SQL query.',
  },
  {
    id: 'rec-minio',
    area: 'Local S3 Object Storage',
    currentBaseline: 'AWS S3 only (harder local testing)',
    recommendedChoice: 'MinIO in Docker Compose (S3-compatible)',
    verdict: 'Upgrade',
    phaseId: 'phase-2',
    why: 'Lets you test presigned URLs, multipart uploads, and boto3 S3 pipelines 100% locally in Docker without AWS credentials or cloud costs during development.',
  },
  {
    id: 'rec-workers',
    area: 'Async Background Workers',
    currentBaseline: 'Celery + Redis',
    recommendedChoice: 'Keep Celery for Beat/maturity OR use Taskiq/ARQ for native async',
    verdict: 'Keep + Clarify',
    phaseId: 'phase-2',
    why: 'FastAPI & SQLAlchemy 2.x are async-first, while Celery workers are sync by default. Either standardize on Taskiq/ARQ for pure async, or keep Celery with a clean sync DB session pool for ingestion/workflows.',
  },
  {
    id: 'rec-shadcn',
    area: 'Frontend Component Library',
    currentBaseline: 'Generic reusable component library',
    recommendedChoice: 'shadcn/ui (Radix UI + Tailwind CSS)',
    verdict: 'Keep + Clarify',
    phaseId: 'phase-1',
    why: 'Provides accessible dialogs, data tables, command palettes (Cmd+K), and form primitives that you own in-repo with zero runtime lock-in.',
  },
];

export const FEATURE_RECOMMENDATIONS: FeatureRecommendation[] = [
  {
    id: 'feat-sso',
    name: 'Enterprise SSO (OIDC / SAML 2.0)',
    priority: 'High (Enterprise Must-Have)',
    targetPhase: 'Phase 1 / 9',
    phaseId: 'phase-1',
    category: 'Security & Identity',
    description: 'Support Okta, Microsoft Entra ID (Azure AD), and Google Workspace login alongside JWT.',
    implementationHint: 'Use Authlib / OIDC discovery in FastAPI and map IdP groups to StrataIQ Roles.',
  },
  {
    id: 'feat-pii',
    name: 'PII & Secret Redaction Before LLM Calls',
    priority: 'High (Enterprise Must-Have)',
    targetPhase: 'Phase 3 / 6',
    phaseId: 'phase-3',
    category: 'Security & Identity',
    description: 'Automatically detect and mask SSNs, credit cards, API keys, and sensitive HR fields before sending text to external LLMs.',
    implementationHint: 'Integrate Microsoft Presidio or regex + NER sanitizer in the LLM gateway.',
  },
  {
    id: 'feat-rls',
    name: 'PostgreSQL Row-Level Security (RLS)',
    priority: 'High (Enterprise Must-Have)',
    targetPhase: 'Phase 1',
    phaseId: 'phase-1',
    category: 'Security & Identity',
    description: 'Enforce tenant_id isolation at the database engine level in addition to application-level WHERE clauses.',
    implementationHint: 'Set `SET LOCAL app.current_org_id = ...` per SQLAlchemy transaction.',
  },
  {
    id: 'feat-semcache',
    name: 'Tenant-Scoped Semantic Caching (Redis)',
    priority: 'Medium (SaaS Scale)',
    targetPhase: 'Phase 3 / 8',
    phaseId: 'phase-3',
    category: 'AI Quality & Cost',
    description: 'Cache frequent policy Q&A responses per organization + permission tier to slash LLM latency and token spend.',
    implementationHint: 'Use Redis Vector / hash key `(org_id, permission_hash, normalized_query)`.',
  },
  {
    id: 'feat-finops',
    name: 'Org Token Quotas & FinOps Spend Alerts',
    priority: 'Medium (SaaS Scale)',
    targetPhase: 'Phase 8',
    phaseId: 'phase-8',
    category: 'AI Quality & Cost',
    description: 'Configurable monthly token/dollar budgets per organization with 80% warning webhooks and hard caps.',
    implementationHint: 'Track atomic token counters in Redis and flush to `token_usage` table.',
  },
  {
    id: 'feat-devportal',
    name: 'Developer API Keys & Signed Webhooks',
    priority: 'Medium (SaaS Scale)',
    targetPhase: 'Phase 6 / 8',
    phaseId: 'phase-6',
    category: 'Integrations & DevEx',
    description: 'Let org admins issue scoped `sk_strataiq_...` API keys and trigger workflows from Slack, Jira, or HRIS webhooks.',
    implementationHint: 'Store SHA-256 hashed keys, verify HMAC-SHA256 webhook signatures, and enforce per-key rate limits.',
  },
];

export const PITFALL_WARNINGS: PitfallWarning[] = [
  {
    title: 'Mixing Sync & Async in Celery + SQLAlchemy',
    symptom: 'Event loop closed errors or connection pool exhaustion under load.',
    fix: 'Use dedicated sync SQLAlchemy sessions inside Celery tasks, or adopt an async-native worker like Taskiq/ARQ.',
  },
  {
    title: 'Filtering RAG Permissions After Retrieval',
    symptom: 'Top-K chunks are fetched first and unauthorized chunks are dropped afterward, leaving 0 context.',
    fix: 'Always apply `organization_id` and `document_permissions` filters INSIDE the pgvector SQL query before `LIMIT K`.',
  },
  {
    title: 'Unbounded LangGraph Tool Loops',
    symptom: 'An agent repeatedly calls a failing tool and burns thousands of tokens.',
    fix: 'Set `recursion_limit` in LangGraph, enforce per-tool timeouts, and fail gracefully to a human-readable message.',
  },
];
