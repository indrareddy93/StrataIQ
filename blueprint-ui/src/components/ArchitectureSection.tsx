import { Database, FolderTree, Network, Server } from 'lucide-react';
import { API_GROUPS, DB_TABLE_GROUPS, REPO_TREE } from '../data/techAndArchData';
import { NavigateOptions } from '../types/blueprint';
import { VisualArchitectureDiagrams } from './VisualArchitectureDiagrams';

interface ArchitectureSectionProps {
  onNavigate: (opts: NavigateOptions) => void;
}

// HTTP verbs are a real taxonomy, so color is meaningful — kept muted.
const METHOD_BADGE: Record<string, string> = {
  GET: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30',
  POST: 'bg-brass-500/10 text-brass-700 dark:text-brass-300 border-brass-500/30',
  PATCH: 'bg-graphite-200 dark:bg-graphite-800 text-graphite-700 dark:text-graphite-300 border-graphite-300 dark:border-graphite-700',
  DELETE: 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/30',
};

export function ArchitectureSection({ onNavigate }: ArchitectureSectionProps) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Network className="h-5 w-5 text-brass-500" />
          <div>
            <div className="atlas-label">System reference</div>
            <h1 className="mt-1.5 font-display text-2xl font-semibold text-graphite-900 dark:text-white">
              Architecture, database & APIs
            </h1>
            <p className="text-sm text-graphite-500 dark:text-graphite-400">
              System diagrams, repository layout, the pgvector schema, and the REST surface.
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigate({ tab: 'examples' })}
          className="rounded-lg border border-graphite-300 dark:border-graphite-700 px-3 py-1.5 text-xs font-semibold text-graphite-700 dark:text-graphite-200 hover:border-brass-500/70 cursor-pointer"
        >
          Code examples & ADRs
        </button>
      </div>

      {/* Interactive Visual Diagrams */}
      <VisualArchitectureDiagrams onNavigate={onNavigate} />

      {/* Repository Tree & Database Schema */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="lg:col-span-5 rounded-xl border border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900/70 p-5">
          <div className="flex items-center gap-2">
            <FolderTree className="h-4 w-4 text-brass-500" />
            <h2 className="font-display text-lg font-semibold text-graphite-900 dark:text-white">
              Repository structure
            </h2>
          </div>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-graphite-950 p-4 text-[11px] leading-relaxed text-graphite-200 border border-graphite-800">
            {REPO_TREE}
          </pre>
        </section>

        <section className="lg:col-span-7 rounded-xl border border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900/70 p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-brass-500" />
            <h2 className="font-display text-lg font-semibold text-graphite-900 dark:text-white">
              PostgreSQL + pgvector schema
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {DB_TABLE_GROUPS.map((grp) => (
              <div
                key={grp.group}
                className="rounded-lg border border-graphite-200 dark:border-graphite-800 bg-graphite-50 dark:bg-graphite-950/60 p-3"
              >
                <div className="text-xs font-semibold text-brass-700 dark:text-brass-300">
                  {grp.group}
                </div>
                <ul className="mt-2 space-y-1">
                  {grp.tables.map((t) => (
                    <li key={t.name} className="text-[11px] text-graphite-600 dark:text-graphite-300">
                      <code className="font-semibold text-graphite-800 dark:text-graphite-100">
                        {t.name}
                      </code>{' '}
                      — {t.purpose}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* REST API Reference */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Server className="h-4 w-4 text-brass-500" />
          <h2 className="font-display text-xl font-semibold text-graphite-900 dark:text-white">
            REST API surface <code className="text-base text-brass-600 dark:text-brass-400">/api/v1</code>
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {API_GROUPS.map((grp) => (
            <div
              key={grp.module}
              className="rounded-xl border border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900/70 p-4 space-y-2.5"
            >
              <h3 className="text-sm font-semibold text-graphite-900 dark:text-white">
                {grp.module}
              </h3>
              <div className="space-y-1.5">
                {grp.endpoints.map((ep) => (
                  <div
                    key={`${ep.method}-${ep.path}`}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-graphite-50 dark:bg-graphite-950/60 border border-graphite-200 dark:border-graphite-800 px-2.5 py-1.5"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${METHOD_BADGE[ep.method]}`}
                      >
                        {ep.method}
                      </span>
                      <code className="text-[11px] text-graphite-800 dark:text-graphite-200">
                        {ep.path}
                      </code>
                    </div>
                    <span className="text-[11px] text-graphite-500 dark:text-graphite-400">
                      {ep.description}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
