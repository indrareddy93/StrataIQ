import { ArrowRight, Layers } from 'lucide-react';
import { useState } from 'react';
import { NavigateOptions } from '../types/blueprint';

interface VisualArchitectureDiagramsProps {
  onNavigate: (opts: NavigateOptions) => void;
}

type DiagramId = 'request-flow' | 'rag-pipeline' | 'agent-mcp' | 'aws-infra';

const DIAGRAM_TABS: { id: DiagramId; label: string }[] = [
  { id: 'request-flow', label: 'Request & routing' },
  { id: 'rag-pipeline', label: 'RAG pipeline' },
  { id: 'agent-mcp', label: 'Agents · MCP · HITL' },
  { id: 'aws-infra', label: 'AWS topology' },
];

// Shared node styles — neutral by default, brass when it's a live link.
const nodeBase =
  'rounded-xl border p-3 text-left transition cursor-pointer bg-white dark:bg-graphite-900/60 border-graphite-200 dark:border-graphite-800 hover:border-brass-500/70';
const nodeTag = 'text-[10px] font-semibold uppercase tracking-wide text-graphite-400';

export function VisualArchitectureDiagrams({ onNavigate }: VisualArchitectureDiagramsProps) {
  const [activeDiagram, setActiveDiagram] = useState<DiagramId>('request-flow');

  return (
    <div className="rounded-2xl border border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900/70 p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Layers className="h-5 w-5 text-brass-500" />
          <div>
            <h2 className="font-display text-lg font-bold text-graphite-900 dark:text-white">
              Visual architecture
            </h2>
            <p className="text-xs text-graphite-500 dark:text-graphite-400">
              Select any linked node to jump to its module, phase, or code example.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {DIAGRAM_TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveDiagram(t.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                activeDiagram === t.id
                  ? 'bg-brass-500 text-graphite-950'
                  : 'bg-graphite-50 dark:bg-graphite-950 text-graphite-600 dark:text-graphite-300 border border-graphite-200 dark:border-graphite-800 hover:border-brass-500/50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. END-TO-END REQUEST FLOW */}
      {activeDiagram === 'request-flow' && (
        <div className="space-y-4">
          <div className="grid gap-3 md:grid-cols-5 items-stretch">
            <button onClick={() => onNavigate({ tab: 'modules', moduleId: 'mod-4' })} className={nodeBase}>
              <div className={nodeTag}>Client UI</div>
              <div className="mt-1 text-xs font-semibold text-graphite-900 dark:text-white">
                React SaaS + SSE
              </div>
              <div className="mt-1 text-[11px] text-graphite-500 dark:text-graphite-400">
                Assistant, Knowledge Hub, Workflows, Analytics
              </div>
            </button>

            <button onClick={() => onNavigate({ tab: 'modules', moduleId: 'mod-1' })} className={nodeBase}>
              <div className={nodeTag}>API gateway</div>
              <div className="mt-1 text-xs font-semibold text-graphite-900 dark:text-white">
                FastAPI + RBAC guard
              </div>
              <div className="mt-1 text-[11px] text-graphite-500 dark:text-graphite-400">
                JWT verify, tenant isolation, rate limit
              </div>
            </button>

            <button
              onClick={() => onNavigate({ tab: 'examples', exampleId: 'ex-sse-stream' })}
              className={`${nodeBase} ring-1 ring-brass-500/30`}
            >
              <div className={nodeTag}>Smart router</div>
              <div className="mt-1 text-xs font-semibold text-graphite-900 dark:text-white">
                Intent classifier
              </div>
              <div className="mt-1 text-[11px] text-graphite-500 dark:text-graphite-400">
                Direct RAG vs. agents vs. NL-to-SQL
              </div>
            </button>

            <div className="rounded-xl border border-graphite-200 dark:border-graphite-700 bg-graphite-50 dark:bg-graphite-950/60 p-3 space-y-1.5">
              <div className={nodeTag}>Execution engines</div>
              <button
                onClick={() => onNavigate({ tab: 'modules', moduleId: 'mod-3' })}
                className="w-full rounded-md border border-graphite-200 dark:border-graphite-700 bg-white dark:bg-graphite-900 px-2 py-1 text-left text-[11px] font-medium text-graphite-700 dark:text-graphite-200 hover:border-brass-500/60 cursor-pointer"
              >
                Hybrid RAG engine
              </button>
              <button
                onClick={() => onNavigate({ tab: 'modules', moduleId: 'mod-5' })}
                className="w-full rounded-md border border-graphite-200 dark:border-graphite-700 bg-white dark:bg-graphite-900 px-2 py-1 text-left text-[11px] font-medium text-graphite-700 dark:text-graphite-200 hover:border-brass-500/60 cursor-pointer"
              >
                LangGraph + MCP
              </button>
              <button
                onClick={() => onNavigate({ tab: 'modules', moduleId: 'mod-8' })}
                className="w-full rounded-md border border-graphite-200 dark:border-graphite-700 bg-white dark:bg-graphite-900 px-2 py-1 text-left text-[11px] font-medium text-graphite-700 dark:text-graphite-200 hover:border-brass-500/60 cursor-pointer"
              >
                NL-to-SQL engine
              </button>
            </div>

            <button onClick={() => onNavigate({ tab: 'modules', moduleId: 'mod-9' })} className={nodeBase}>
              <div className={nodeTag}>Observability</div>
              <div className="mt-1 text-xs font-semibold text-graphite-900 dark:text-white">
                OTel + Langfuse
              </div>
              <div className="mt-1 text-[11px] text-graphite-500 dark:text-graphite-400">
                Traces, token cost, evals, audit_logs
              </div>
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-graphite-500 dark:text-graphite-400">
            <span>Persistent layer:</span>
            <button
              onClick={() => onNavigate({ tab: 'architecture' })}
              className="font-mono underline decoration-dotted hover:text-brass-600 dark:hover:text-brass-400 cursor-pointer"
            >
              PostgreSQL + pgvector
            </button>
            <span className="text-graphite-300 dark:text-graphite-600">/</span>
            <span className="font-mono">Redis + Celery</span>
            <span className="text-graphite-300 dark:text-graphite-600">/</span>
            <span className="font-mono">AWS S3</span>
          </div>
        </div>
      )}

      {/* 2. RAG INGESTION & HYBRID RETRIEVAL */}
      {activeDiagram === 'rag-pipeline' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="atlas-label">Write path · async ingestion (Phase 2)</span>
              <button
                onClick={() => onNavigate({ tab: 'phases', phaseId: 'phase-2' })}
                className="text-xs font-semibold text-brass-600 dark:text-brass-400 hover:underline cursor-pointer"
              >
                Phase 2
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {['Upload (PDF/DOCX/XLSX)', 'Validate & hash', 'AWS S3', 'Celery worker', 'Extract & chunk', 'Embed', 'pgvector + metadata'].map(
                (step, idx, arr) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 font-medium text-graphite-800 dark:text-graphite-100">
                      {step}
                    </span>
                    {idx < arr.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 text-emerald-500/70" />
                    )}
                  </div>
                )
              )}
            </div>
          </div>

          <div className="rounded-xl border border-brass-500/25 bg-brass-500/[0.05] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="atlas-label">Read path · hybrid retrieval (Phase 3)</span>
              <button
                onClick={() => onNavigate({ tab: 'phases', phaseId: 'phase-3' })}
                className="text-xs font-semibold text-brass-600 dark:text-brass-400 hover:underline cursor-pointer"
              >
                Phase 3
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {['User query + JWT', 'Query rewrite', 'Hybrid search (vector + FTS)', 'Org & doc ACL filter', 'Reranker', 'Prompt-injection guard', 'LLM stream + citations'].map(
                (step, idx, arr) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="rounded-md border border-brass-500/30 bg-brass-500/10 px-2.5 py-1.5 font-medium text-graphite-800 dark:text-graphite-100">
                      {step}
                    </span>
                    {idx < arr.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-brass-500/70" />}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. MULTI-AGENT + MCP + HITL */}
      {activeDiagram === 'agent-mcp' && (
        <div className="grid gap-4 md:grid-cols-3">
          <button
            onClick={() => onNavigate({ tab: 'examples', exampleId: 'ex-langgraph-hitl' })}
            className={`${nodeBase} p-4`}
          >
            <div className={nodeTag}>LangGraph orchestrator</div>
            <ul className="mt-2 space-y-1 text-xs text-graphite-700 dark:text-graphite-200">
              <li>Supervisor agent (router & state)</li>
              <li>Knowledge agent</li>
              <li>Data Analyst agent</li>
              <li>Workflow & Research agents</li>
            </ul>
          </button>

          <button
            onClick={() => onNavigate({ tab: 'examples', exampleId: 'ex-fastmcp' })}
            className={`${nodeBase} p-4`}
          >
            <div className={nodeTag}>MCP client hub & servers</div>
            <ul className="mt-2 space-y-1 text-xs text-graphite-700 dark:text-graphite-200">
              <li>RBAC tool-discovery filter</li>
              <li>PostgreSQL MCP server</li>
              <li>HR MCP server</li>
              <li>Document & Notification MCP</li>
            </ul>
          </button>

          <button onClick={() => onNavigate({ tab: 'security' })} className={`${nodeBase} p-4`}>
            <div className={nodeTag}>Human-in-the-loop & audit</div>
            <ul className="mt-2 space-y-1 text-xs text-graphite-700 dark:text-graphite-200">
              <li>Pause before send_email / writes</li>
              <li>User confirms preview payload</li>
              <li>Resume from Postgres checkpointer</li>
              <li>Immutable mcp_execution_logs</li>
            </ul>
          </button>
        </div>
      )}

      {/* 4. AWS PRODUCTION TOPOLOGY */}
      {activeDiagram === 'aws-infra' && (
        <div className="space-y-4">
          <div className="grid gap-3 md:grid-cols-3">
            {[
              {
                tag: 'Public edge',
                items: [
                  'Netlify / CloudFront (React SPA)',
                  'AWS Application Load Balancer (HTTPS/TLS)',
                  'Nginx reverse proxy',
                ],
              },
              {
                tag: 'Private app subnet (ECS / EC2)',
                items: [
                  'FastAPI backend containers',
                  'Celery workers + Beat scheduler',
                  'Isolated FastMCP server containers',
                ],
              },
              {
                tag: 'Private data subnet & secrets',
                items: [
                  'AWS RDS PostgreSQL + pgvector',
                  'AWS ElastiCache Redis',
                  'S3 + Secrets Manager + CloudWatch',
                ],
              },
            ].map((col) => (
              <div
                key={col.tag}
                className="rounded-xl border border-graphite-200 dark:border-graphite-800 bg-graphite-50 dark:bg-graphite-950/60 p-4 space-y-2"
              >
                <div className={nodeTag}>{col.tag}</div>
                <div className="space-y-1 text-xs text-graphite-700 dark:text-graphite-200">
                  {col.items.map((it) => (
                    <div key={it} className="flex items-start gap-1.5">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brass-500" />
                      {it}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-end">
            <button
              onClick={() => onNavigate({ tab: 'phases', phaseId: 'phase-9' })}
              className="text-xs font-semibold text-brass-600 dark:text-brass-400 hover:underline cursor-pointer"
            >
              Phase 9 AWS deployment checklist
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
