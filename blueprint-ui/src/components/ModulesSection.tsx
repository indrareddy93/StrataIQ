import { Boxes, Shield, Workflow } from 'lucide-react';
import { CORE_MODULES } from '../data/modulesData';
import { USE_CASES } from '../data/overviewData';
import { NavigateOptions } from '../types/blueprint';

interface ModulesSectionProps {
  searchQuery: string;
  selectedModuleId?: string;
  onNavigate: (opts: NavigateOptions) => void;
}

const MODULE_PHASE_MAP: Record<string, string> = {
  'mod-1': 'phase-1',
  'mod-2': 'phase-2',
  'mod-3': 'phase-3',
  'mod-4': 'phase-3',
  'mod-5': 'phase-4',
  'mod-6': 'phase-5',
  'mod-7': 'phase-6',
  'mod-8': 'phase-7',
  'mod-9': 'phase-8',
  'mod-10': 'phase-8',
};

export function ModulesSection({ searchQuery, selectedModuleId, onNavigate }: ModulesSectionProps) {
  const q = searchQuery.trim().toLowerCase();

  const modules = CORE_MODULES.filter((m) => {
    if (!q) return true;
    const hay = [
      m.name,
      m.summary,
      ...m.keyCapabilities,
      ...m.details.flatMap((d) => [d.label, ...d.items]),
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });

  const useCases = USE_CASES.filter((u) => {
    if (!q) return true;
    const hay = [u.title, u.department, u.userPrompt, u.capabilityType, ...u.executionFlow]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });

  return (
    <div className="space-y-10">
      {/* Use Cases */}
      <section className="space-y-5">
        <div className="flex items-center gap-2.5">
          <Workflow className="h-5 w-5 text-brass-500" />
          <div>
            <div className="atlas-label">Execution flows</div>
            <h1 className="mt-1.5 font-display text-2xl font-semibold text-graphite-900 dark:text-white">
              Enterprise use cases
            </h1>
            <p className="text-sm text-graphite-500 dark:text-graphite-400">
              How the platform handles informational, tool-based, analytical, and approval-gated
              requests.
            </p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {useCases.map((uc) => (
            <div
              key={uc.id}
              className="rounded-xl border border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900/70 p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-brass-500/30 bg-brass-500/10 px-2.5 py-0.5 text-xs font-medium text-brass-700 dark:text-brass-300">
                  {uc.capabilityType}
                </span>
                <span className="text-xs text-graphite-500 dark:text-graphite-400">
                  {uc.department}
                </span>
              </div>

              <h3 className="text-base font-semibold text-graphite-900 dark:text-white">
                {uc.title}
              </h3>

              <div className="rounded-lg border-l-2 border-brass-500/60 bg-graphite-100 dark:bg-graphite-950/70 px-3 py-2 text-xs italic text-graphite-700 dark:text-graphite-300">
                “{uc.userPrompt}”
              </div>

              <ol className="space-y-1.5">
                {uc.executionFlow.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-2 text-xs text-graphite-600 dark:text-graphite-300"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brass-500/15 font-mono text-[10px] font-bold text-brass-600 dark:text-brass-400">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="flex items-center gap-1.5 border-t border-graphite-100 dark:border-graphite-800 pt-2.5 text-[11px] text-emerald-700 dark:text-emerald-400">
                <Shield className="h-3.5 w-3.5 shrink-0" />
                <span>{uc.securityEnforced}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10 Core Modules */}
      <section className="space-y-5">
        <div className="flex items-center gap-2.5">
          <Boxes className="h-5 w-5 text-brass-500" />
          <div>
            <div className="atlas-label">Platform surface</div>
            <h2 className="mt-1.5 font-display text-2xl font-semibold text-graphite-900 dark:text-white">
              Ten core modules
            </h2>
            <p className="text-sm text-graphite-500 dark:text-graphite-400">
              Separated backend services, AI orchestration, MCP servers, and UI features.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {modules.map((mod) => {
            const isSelected = selectedModuleId === mod.id;
            const phaseId = MODULE_PHASE_MAP[mod.id] ?? 'phase-1';
            return (
              <div
                key={mod.id}
                id={mod.id}
                className={`scroll-mt-28 rounded-xl border p-5 space-y-3 transition ${
                  isSelected
                    ? 'border-brass-500/70 bg-brass-500/[0.06]'
                    : 'border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-2xl font-bold tabular-nums text-brass-500/90">
                    {String(mod.number).padStart(2, '0')}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onNavigate({ tab: 'phases', phaseId })}
                      className="rounded-md border border-graphite-200 dark:border-graphite-700 px-2 py-0.5 font-mono text-[11px] text-graphite-600 dark:text-graphite-300 hover:border-brass-500/60 hover:text-brass-600 dark:hover:text-brass-400 cursor-pointer"
                    >
                      {phaseId.replace('phase-', 'Phase ')}
                    </button>
                    <span className="rounded-md bg-graphite-100 dark:bg-graphite-800 px-2 py-0.5 text-[11px] text-graphite-600 dark:text-graphite-300">
                      {mod.stage.replace(/^Stage \d:\s*/, '')}
                    </span>
                  </div>
                </div>

                <h3 className="font-display text-lg font-semibold text-graphite-900 dark:text-white">
                  {mod.name}
                </h3>
                <p className="text-xs leading-relaxed text-graphite-600 dark:text-graphite-300">
                  {mod.summary}
                </p>

                <ul className="space-y-1.5">
                  {mod.keyCapabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2 text-xs text-graphite-600 dark:text-graphite-300"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brass-500" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2 pt-1">
                  {mod.details.map((d) => (
                    <div
                      key={d.label}
                      className="rounded-lg border border-graphite-200 dark:border-graphite-800 bg-graphite-50 dark:bg-graphite-950/60 p-2.5"
                    >
                      <div className="text-[11px] font-semibold text-graphite-700 dark:text-graphite-200">
                        {d.label}
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {d.items.map((item) => (
                          <span
                            key={item}
                            className="rounded border border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900 px-1.5 py-0.5 font-mono text-[11px] text-graphite-600 dark:text-graphite-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
