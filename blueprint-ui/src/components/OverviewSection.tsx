import { Building2, CheckCircle2, FileText, Layers } from 'lucide-react';
import {
  BUILD_STAGES,
  DEPARTMENTS,
  PROJECT_META,
  RECOMMENDED_EXTRA_FEATURES,
  REQUIRED_DOCS,
} from '../data/overviewData';
import { PHASES } from '../data/phasesData';
import { CORE_MODULES } from '../data/modulesData';
import { NavigateOptions } from '../types/blueprint';

interface OverviewSectionProps {
  onNavigate: (opts: NavigateOptions) => void;
}

const STAGE_LINK_PHASE = ['phase-1', 'phase-4', 'phase-8'];

const ATLAS_STATS = [
  { value: String(PHASES.length), label: 'build phases', width: 'w-full' },
  { value: String(CORE_MODULES.length), label: 'core modules', width: 'w-5/6' },
  { value: '3', label: 'delivery stages', width: 'w-2/3' },
  { value: '15', label: 'doc artifacts', width: 'w-1/2' },
];

export function OverviewSection({ onNavigate }: OverviewSectionProps) {
  return (
    <div className="space-y-12">
      {/* ------------------------------------------------------------- *
       * Hero — editorial masthead + strata motif
       * ------------------------------------------------------------- */}
      <section className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end">
        <div>
          <div className="atlas-label">Enterprise AI · Agentic · RAG · MCP</div>
          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-graphite-900 dark:text-white sm:text-5xl">
            {PROJECT_META.name}
          </h1>
          <p className="mt-2 font-display text-xl font-medium text-brass-600 dark:text-brass-400 sm:text-2xl">
            {PROJECT_META.subtitle}
          </p>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-graphite-600 dark:text-graphite-300 sm:text-base">
            {PROJECT_META.overview}
          </p>

          <div className="mt-6 rule-brass pl-4">
            <p className="text-xs leading-relaxed text-graphite-600 dark:text-graphite-300 sm:text-sm">
              <span className="font-semibold text-graphite-900 dark:text-white">
                This is not a chatbot.
              </span>{' '}
              {PROJECT_META.notAChatbot}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => onNavigate({ tab: 'phases', phaseId: 'phase-1' })}
              className="inline-flex items-center gap-2 rounded-lg bg-brass-500 px-4 py-2 text-xs font-semibold text-graphite-950 hover:bg-brass-400 transition cursor-pointer"
            >
              Open the Phase 1 roadmap
            </button>
            <button
              onClick={() => onNavigate({ tab: 'architecture' })}
              className="inline-flex items-center gap-2 rounded-lg border border-graphite-300 dark:border-graphite-700 px-4 py-2 text-xs font-semibold text-graphite-800 dark:text-graphite-200 hover:border-brass-500/70 transition cursor-pointer"
            >
              See the architecture
            </button>
            <button
              onClick={() => onNavigate({ tab: 'recommendations' })}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-graphite-500 dark:text-graphite-400 hover:text-brass-600 dark:hover:text-brass-400 transition cursor-pointer"
            >
              Stack upgrades
            </button>
          </div>
        </div>

        {/* Stat strata — the signature element */}
        <div className="rounded-2xl border border-graphite-200 dark:border-graphite-800 bg-white/60 dark:bg-graphite-900/50 p-6">
          <div className="atlas-label mb-5">Atlas at a glance</div>
          <div className="space-y-4">
            {ATLAS_STATS.map((s, i) => (
              <div key={s.label} className="flex items-center gap-4">
                <div className="w-14 shrink-0 text-right font-display text-2xl font-bold tabular-nums text-graphite-900 dark:text-white">
                  {s.value}
                </div>
                <div className="flex-1">
                  <div className="text-xs font-medium text-graphite-600 dark:text-graphite-300">
                    {s.label}
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-graphite-200 dark:bg-graphite-800">
                    <div
                      className={`h-full rounded-full bg-brass-500 ${s.width} origin-left`}
                      style={{
                        animation: `strata-rise 0.7s cubic-bezier(0.22,1,0.36,1) ${0.15 + i * 0.1}s both`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[11px] leading-relaxed text-graphite-500 dark:text-graphite-400">
            {PROJECT_META.tagline}
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------- *
       * 3-Stage Build Strategy
       * ------------------------------------------------------------- */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="atlas-label">Delivery plan</div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-graphite-900 dark:text-white">
              Three stages, nine phases
            </h2>
          </div>
          <button
            onClick={() => onNavigate({ tab: 'phases', phaseId: 'phase-1' })}
            className="text-xs font-semibold text-brass-600 hover:text-brass-500 dark:text-brass-400 cursor-pointer"
          >
            Explore all phases
          </button>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {BUILD_STAGES.map((item, idx) => (
            <div
              key={item.stage}
              className="flex flex-col rounded-xl border border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900/60 p-5"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-3xl font-bold tabular-nums text-brass-500/90">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <button
                  onClick={() => onNavigate({ tab: 'phases', phaseId: STAGE_LINK_PHASE[idx] })}
                  className="rounded-md bg-graphite-100 dark:bg-graphite-800 px-2 py-0.5 font-mono text-[11px] text-graphite-600 dark:text-graphite-300 hover:text-brass-600 dark:hover:text-brass-400 cursor-pointer"
                >
                  {item.phases}
                </button>
              </div>
              <h3 className="mt-2 font-display text-lg font-semibold text-graphite-900 dark:text-white">
                {item.stage.replace(/^Stage \d:\s*/, '')}
              </h3>
              <p className="mt-1 text-xs text-graphite-500 dark:text-graphite-400">{item.goal}</p>

              <ul className="mt-4 space-y-px flex-1 border-t border-graphite-100 dark:border-graphite-800">
                {item.priorities.map((p) => (
                  <li
                    key={p.feature}
                    className="border-b border-graphite-100 dark:border-graphite-800 py-2.5"
                  >
                    <div className="text-xs font-semibold text-graphite-900 dark:text-graphite-100">
                      {p.feature}
                    </div>
                    <div className="mt-0.5 text-xs text-graphite-500 dark:text-graphite-400">
                      {p.outcome}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------- *
       * Target departments
       * ------------------------------------------------------------- */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-brass-500" />
          <h2 className="font-display text-2xl font-semibold text-graphite-900 dark:text-white">
            Who it serves
          </h2>
        </div>
        <div className="grid gap-px overflow-hidden rounded-xl border border-graphite-200 dark:border-graphite-800 bg-graphite-200 dark:bg-graphite-800 sm:grid-cols-2 lg:grid-cols-4">
          {DEPARTMENTS.map((dept) => (
            <div key={dept.name} className="bg-white dark:bg-graphite-900/70 p-4">
              <div className="text-sm font-semibold text-graphite-900 dark:text-white">
                {dept.name}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-graphite-500 dark:text-graphite-400">
                {dept.focus}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------- *
       * Differentiators + required docs
       * ------------------------------------------------------------- */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900/60 p-5">
          <div className="atlas-label">Portfolio differentiators</div>
          <h2 className="mt-2 font-display text-lg font-semibold text-graphite-900 dark:text-white">
            Features that set it apart
          </h2>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {RECOMMENDED_EXTRA_FEATURES.map((feat) => (
              <div
                key={feat.name}
                className="rounded-lg border border-graphite-100 dark:border-graphite-800 bg-graphite-50 dark:bg-graphite-950/50 p-3"
              >
                <div className="flex items-center gap-1.5 text-xs font-semibold text-graphite-900 dark:text-graphite-100">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  {feat.name}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-graphite-500 dark:text-graphite-400">
                  {feat.reason}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900/60 p-5">
          <div className="atlas-label">Documentation suite</div>
          <h2 className="mt-2 flex items-center gap-2 font-display text-lg font-semibold text-graphite-900 dark:text-white">
            <FileText className="h-4 w-4 text-brass-500" />
            15 artifacts to maintain
          </h2>
          <p className="mt-1 text-xs text-graphite-500 dark:text-graphite-400">
            Keep these current with Mermaid diagrams as each phase lands.
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {REQUIRED_DOCS.map((doc) => (
              <span
                key={doc}
                className="inline-flex items-center gap-1 rounded-md border border-graphite-200 dark:border-graphite-800 bg-graphite-50 dark:bg-graphite-950/60 px-2 py-1 font-mono text-[11px] text-graphite-600 dark:text-graphite-300"
              >
                <Layers className="h-3 w-3 text-brass-500/80" />
                {doc}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
