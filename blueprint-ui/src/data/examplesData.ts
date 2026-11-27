import { ArchitecturalDecision, CodeExample } from '../types/blueprint';

export const CODE_EXAMPLES: CodeExample[] = [
  {
    id: 'ex-tenant-rbac',
    title: 'Multi-Tenant RBAC & Query Isolation Dependency',
    category: 'Backend & Auth',
    phaseId: 'phase-1',
    moduleId: 'mod-1',
    language: 'python',
    summary: 'Backend-enforced tenant scoping and permission guard in FastAPI so no endpoint can leak cross-org data.',
    whyItMatters: 'Never rely on frontend route guards or client-supplied org IDs; derive tenant context from verified JWT claims.',
    code: `from fastapi import Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

def require_permission(permission_code: str):
    async def dependency(
        current_user: User = Depends(get_current_user),
        db: AsyncSession = Depends(get_db),
    ) -> TenantContext:
        # Verify active membership + role permission in current_user.org_id
        stmt = (
            select(Permission.code)
            .join(RolePermission)
            .join(UserRole)
            .where(
                UserRole.user_id == current_user.id,
                UserRole.organization_id == current_user.org_id,
                Permission.code == permission_code,
            )
        )
        allowed = (await db.execute(stmt)).scalar_one_or_none()
        if not allowed:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Insufficient permissions")
        return TenantContext(user=current_user, org_id=current_user.org_id)
    return dependency`,
  },
  {
    id: 'ex-sse-stream',
    title: 'Streaming AI Assistant Request & SSE Event Contract',
    category: 'RAG & Streaming',
    phaseId: 'phase-3',
    moduleId: 'mod-4',
    language: 'json',
    summary: 'Structured SSE contract for `/api/v1/assistant/chat` supporting tokens, citations, and HITL approval pauses.',
    whyItMatters: 'Frontend renders live markdown, clickable document citations, and approval cards from a single stream.',
    code: `// POST /api/v1/assistant/chat
{
  "conversation_id": "conv_9f2a1c",
  "message": "Prepare a report of pending leave requests and send it to HR.",
  "mode": "auto" // Router chooses: direct_rag | agent | nl_to_sql
}

// Server-Sent Events (SSE) Stream:
event: route_selected
data: {"route": "workflow_agent", "reason": "Requires HR data + external notification"}

event: token
data: {"delta": "I found 4 pending leave requests for this month. "}

event: citation
data: {"doc_id": "doc_104", "title": "Leave Policy 2026.pdf", "page": 3, "score": 0.91}

event: approval_required
data: {
  "execution_id": "exec_771b",
  "tool": "notifications.send_email",
  "preview": {"to": "hr@company.com", "subject": "Pending Leave Requests - Nov 2026"}
}`,
  },
  {
    id: 'ex-fastmcp',
    title: 'FastMCP HR Server Tool with User Authorization',
    category: 'Agents & MCP',
    phaseId: 'phase-5',
    moduleId: 'mod-6',
    language: 'python',
    summary: 'Isolated MCP tool exposing HR leave data with Pydantic validation and audit logging.',
    whyItMatters: 'Keeps business tools decoupled from FastAPI REST routes while enforcing per-user RBAC before execution.',
    code: `from mcp.server.fastmcp import FastMCP
from pydantic import BaseModel, Field

mcp = FastMCP("strataiq-hr-server")

class LeaveQueryInput(BaseModel):
    organization_id: str
    requester_role: str
    month: str = Field(pattern=r"^\\d{4}-\\d{2}$")

@mcp.tool()
async def list_pending_leave_requests(payload: LeaveQueryInput) -> dict:
    """List pending leave requests for the authorized organization and month."""
    if payload.requester_role not in {"HR_ADMIN", "MANAGER", "ORG_ADMIN"}:
        raise PermissionError("Role not authorized to view team leave requests")

    records = await hr_service.get_pending_leaves(
        org_id=payload.organization_id,
        month=payload.month,
    )
    await audit_logger.log_mcp_call("hr.list_pending_leave_requests", payload.organization_id)
    return {"count": len(records), "requests": records}`,
  },
  {
    id: 'ex-langgraph-hitl',
    title: 'LangGraph Supervisor & Human-in-the-Loop Gate',
    category: 'Agents & MCP',
    phaseId: 'phase-4',
    moduleId: 'mod-5',
    language: 'python',
    summary: 'Bounded LangGraph state machine that pauses before executing external side-effect tools.',
    whyItMatters: 'Prevents uncontrolled autonomous loops and guarantees human sign-off for emails or mutations.',
    code: `from langgraph.graph import StateGraph, END
from langgraph.checkpoint.postgres.aio import AsyncPostgresSaver

class AgentState(TypedDict):
    org_id: str
    user_id: str
    messages: list[dict]
    next_agent: str
    pending_approval: dict | None
    step_count: int

builder = StateGraph(AgentState)
builder.add_node("supervisor", supervisor_node)
builder.add_node("knowledge_agent", knowledge_node)
builder.add_node("workflow_agent", workflow_node)
builder.add_node("human_approval", approval_gate_node)

builder.set_entry_point("supervisor")
builder.add_conditional_edges("supervisor", route_to_specialist)
builder.add_edge("workflow_agent", "human_approval")

# Persist state in PostgreSQL and pause before sensitive external actions
graph = builder.compile(
    checkpointer=AsyncPostgresSaver(db_pool),
    interrupt_before=["human_approval"],
)`,
  },
  {
    id: 'ex-nlsql-guard',
    title: 'Controlled NL-to-SQL Validator & Read-Only Execution',
    category: 'NL-to-SQL & Security',
    phaseId: 'phase-7',
    moduleId: 'mod-8',
    language: 'python',
    summary: 'AST-based SQL validation rejecting mutations and enforcing tenant isolation + timeouts.',
    whyItMatters: 'Never execute raw LLM-generated SQL directly; validate AST, inject org scope, and use a read-only DB role.',
    code: `import sqlglot
from sqlglot import exp

ALLOWED_TABLES = {"employees", "attendance_records", "leave_requests", "departments"}

def validate_readonly_sql(sql: str) -> str:
    parsed = sqlglot.parse(sql, read="postgres")
    if len(parsed) != 1 or not isinstance(parsed[0], exp.Select):
        raise ValueError("Only a single SELECT statement is permitted")

    for node in parsed[0].walk():
        if isinstance(node, (exp.Insert, exp.Update, exp.Delete, exp.Drop, exp.Alter, exp.Create)):
            raise ValueError(f"Forbidden SQL operation: {type(node).__name__}")
        if isinstance(node, exp.Table) and node.name.lower() not in ALLOWED_TABLES:
            raise ValueError(f"Table '{node.name}' is not in the analytics allowlist")

    return parsed[0].sql(dialect="postgres")`,
  },
  {
    id: 'ex-docker-compose',
    title: 'Local Dev Docker Compose Baseline (Postgres + pgvector + Redis)',
    category: 'Infrastructure',
    phaseId: 'phase-1',
    moduleId: 'mod-2',
    language: 'yaml',
    summary: 'Reproducible local stack with PostgreSQL 16 + pgvector, Redis, FastAPI backend, and Celery worker.',
    whyItMatters: 'Gives every developer parity with production AWS RDS (pgvector) and ElastiCache (Redis) from Phase 1.',
    code: `services:
  postgres:
    image: pgvector/pgvector:pg16
    environment:
      POSTGRES_DB: strataiq
      POSTGRES_USER: strataiq
      POSTGRES_PASSWORD: devpassword
    ports: ["5432:5432"]
    volumes: ["pgdata:/var/lib/postgresql/data"]

  redis:
    image: redis:7-alpine
    ports: ["6379:6379"]

  backend:
    build: ./backend
    command: uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
    env_file: .env
    depends_on: [postgres, redis]
    ports: ["8000:8000"]

  celery-worker:
    build: ./backend
    command: celery -A app.workers.celery_app worker --loglevel=info
    env_file: .env
    depends_on: [postgres, redis]`,
  },
];

export const ARCHITECTURAL_DECISIONS: ArchitecturalDecision[] = [
  {
    id: 'adr-1',
    title: 'ADR-01: pgvector inside PostgreSQL vs. Dedicated Vector DB',
    decision: 'Use pgvector in PostgreSQL as the unified store for relational metadata + vector embeddings.',
    tradeOff: 'Simpler ops & atomic permission/tenant filtering in one SQL query; can shard or offload to Qdrant/OpenSearch only at 50M+ chunks.',
    phaseId: 'phase-2',
  },
  {
    id: 'adr-2',
    title: 'ADR-02: Smart Query Router in Front of LangGraph',
    decision: 'Route simple knowledge questions directly to Hybrid RAG instead of invoking multi-agent orchestration.',
    tradeOff: 'Cuts P95 latency & LLM token cost by ~60-70% on standard Q&A while reserving LangGraph for multi-step/tool tasks.',
    phaseId: 'phase-3',
  },
  {
    id: 'adr-3',
    title: 'ADR-03: FastMCP Servers Alongside (Not Replacing) REST APIs',
    decision: 'Expose approved business tools via isolated FastMCP servers while keeping FastAPI REST for UI/clients.',
    tradeOff: 'Clean separation of concerns: AI discovers/invokes tools with per-user RBAC without coupling to frontend REST contracts.',
    phaseId: 'phase-5',
  },
  {
    id: 'adr-4',
    title: 'ADR-04: Persistent Celery + PostgreSQL Workflow State',
    decision: 'Store workflow execution state, node outputs, and HITL approval checkpoints in PostgreSQL.',
    tradeOff: 'Slightly more schema boilerplate than in-memory state, but workflows survive worker restarts and support long-lived approvals.',
    phaseId: 'phase-6',
  },
];
