import { CheckCircle2, FlaskConical, ShieldAlert } from 'lucide-react';
import { FINAL_ACCEPTANCE_CRITERIA, SECURITY_CONTROLS } from '../data/techAndArchData';

const TEST_LANES = [
  {
    title: 'Backend — Pytest',
    items: [
      'Unit, integration & API contract tests',
      'Auth, tenant isolation & negative RBAC tests',
      'RAG retrieval, MCP tool & workflow execution tests',
    ],
  },
  {
    title: 'Frontend — React Testing Library',
    items: [
      'Component rendering & accessibility checks',
      'Form validation & API integration mocks',
      'Loading, error & empty-state verification',
    ],
  },
  {
    title: 'End-to-end — Playwright',
    items: [
      'Registration, login & org creation',
      'Document upload, indexing & RAG citations',
      'MCP tool calls, workflow approval & NL-to-SQL',
    ],
  },
];

export function SecuritySection() {
  return (
    <div className="space-y-10">
      {/* Security Controls */}
      <section className="space-y-5">
        <div className="flex items-center gap-2.5">
          <ShieldAlert className="h-5 w-5 text-brass-500" />
          <div>
            <div className="atlas-label">Defense in depth</div>
            <h1 className="mt-1.5 font-display text-2xl font-semibold text-graphite-900 dark:text-white">
              Security architecture
            </h1>
            <p className="text-sm text-graphite-500 dark:text-graphite-400">
              Layered across authentication, tenant isolation, untrusted RAG documents, and NL-to-SQL.
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SECURITY_CONTROLS.map((ctrl) => (
            <div
              key={ctrl.title}
              className="rounded-xl border border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900/70 p-4 space-y-1.5"
            >
              <span className="atlas-label !text-brass-600 dark:!text-brass-400">{ctrl.domain}</span>
              <h3 className="text-sm font-semibold text-graphite-900 dark:text-white">
                {ctrl.title}
              </h3>
              <p className="text-xs leading-relaxed text-graphite-500 dark:text-graphite-400">
                {ctrl.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Testing Strategy */}
      <section className="space-y-5">
        <div className="flex items-center gap-2.5">
          <FlaskConical className="h-5 w-5 text-brass-500" />
          <div>
            <div className="atlas-label">Verification</div>
            <h2 className="mt-1.5 font-display text-2xl font-semibold text-graphite-900 dark:text-white">
              Testing strategy
            </h2>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {TEST_LANES.map((lane) => (
            <div
              key={lane.title}
              className="rounded-xl border border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900/70 p-4 space-y-2.5"
            >
              <h3 className="text-sm font-semibold text-graphite-900 dark:text-white">
                {lane.title}
              </h3>
              <ul className="space-y-1.5">
                {lane.items.map((it) => (
                  <li
                    key={it}
                    className="flex items-start gap-2 text-xs text-graphite-600 dark:text-graphite-300"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brass-500" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Final Acceptance Criteria */}
      <section className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.05] p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          <h2 className="font-display text-lg font-semibold text-graphite-900 dark:text-white">
            Final product acceptance criteria
          </h2>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {FINAL_ACCEPTANCE_CRITERIA.map((item) => (
            <div
              key={item}
              className="flex items-start gap-2 rounded-lg border border-emerald-500/20 bg-white/70 dark:bg-graphite-950/60 p-2.5 text-xs text-graphite-700 dark:text-graphite-200"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
