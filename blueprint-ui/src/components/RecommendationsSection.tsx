import { AlertTriangle, Lightbulb, Sparkles, Wrench } from 'lucide-react';
import {
  FEATURE_RECOMMENDATIONS,
  PITFALL_WARNINGS,
  STACK_RECOMMENDATIONS,
} from '../data/recommendationsData';
import { NavigateOptions } from '../types/blueprint';

interface RecommendationsSectionProps {
  onNavigate: (opts: NavigateOptions) => void;
  searchQuery: string;
}

const VERDICT_STYLE = {
  Upgrade: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30',
  Alternative: 'bg-brass-500/10 text-brass-700 dark:text-brass-300 border-brass-500/30',
  'Keep + Clarify': 'bg-graphite-200 dark:bg-graphite-800 text-graphite-600 dark:text-graphite-300 border-graphite-300 dark:border-graphite-700',
};

const PRIORITY_STYLE = {
  'High (Enterprise Must-Have)': 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/30',
  'Medium (SaaS Scale)': 'bg-brass-500/10 text-brass-700 dark:text-brass-300 border-brass-500/30',
  'Nice-to-Have': 'bg-graphite-200 dark:bg-graphite-800 text-graphite-600 dark:text-graphite-300 border-graphite-300 dark:border-graphite-700',
};

export function RecommendationsSection({ onNavigate, searchQuery }: RecommendationsSectionProps) {
  const q = searchQuery.trim().toLowerCase();

  const stackRecs = STACK_RECOMMENDATIONS.filter(
    (s) =>
      !q ||
      [s.area, s.currentBaseline, s.recommendedChoice, s.why].join(' ').toLowerCase().includes(q)
  );

  const featureRecs = FEATURE_RECOMMENDATIONS.filter(
    (f) =>
      !q ||
      [f.name, f.description, f.category, f.implementationHint].join(' ').toLowerCase().includes(q)
  );

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex items-center gap-2.5">
        <Lightbulb className="h-5 w-5 text-brass-500" />
        <div>
          <div className="atlas-label">Senior architect review</div>
          <h1 className="mt-1.5 font-display text-2xl font-semibold text-graphite-900 dark:text-white">
            Recommendations & upgrades
          </h1>
          <p className="text-sm text-graphite-500 dark:text-graphite-400">
            Stack refinements, high-value features worth adding, and production pitfalls to avoid.
          </p>
        </div>
      </div>

      {/* Tech Stack Upgrades & Alternatives */}
      <section className="space-y-5">
        <div className="flex items-center gap-2.5">
          <Wrench className="h-5 w-5 text-brass-500" />
          <h2 className="font-display text-xl font-semibold text-graphite-900 dark:text-white">
            Stack refinements
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {stackRecs.map((rec) => (
            <div
              key={rec.id}
              className="rounded-xl border border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900/70 p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-graphite-900 dark:text-white">
                  {rec.area}
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${VERDICT_STYLE[rec.verdict]}`}
                  >
                    {rec.verdict}
                  </span>
                  <button
                    onClick={() => onNavigate({ tab: 'phases', phaseId: rec.phaseId })}
                    className="rounded border border-graphite-200 dark:border-graphite-700 px-2 py-0.5 font-mono text-[11px] text-graphite-600 dark:text-graphite-300 hover:border-brass-500/60 hover:text-brass-600 dark:hover:text-brass-400 cursor-pointer"
                  >
                    {rec.phaseId.replace('phase-', 'Phase ')}
                  </button>
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2 text-xs">
                <div className="rounded-lg border border-graphite-200 dark:border-graphite-800 bg-graphite-50 dark:bg-graphite-950/60 p-2.5">
                  <div className="atlas-label">Baseline</div>
                  <div className="mt-1 text-graphite-700 dark:text-graphite-300">
                    {rec.currentBaseline}
                  </div>
                </div>
                <div className="rounded-lg border border-brass-500/25 bg-brass-500/[0.06] p-2.5">
                  <div className="atlas-label">Recommended</div>
                  <div className="mt-1 font-medium text-graphite-900 dark:text-graphite-100">
                    {rec.recommendedChoice}
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-graphite-600 dark:text-graphite-300">
                {rec.why}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended Additional Enterprise Features */}
      <section className="space-y-5">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-brass-500" />
          <h2 className="font-display text-xl font-semibold text-graphite-900 dark:text-white">
            High-impact features to add
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featureRecs.map((feat) => (
            <div
              key={feat.id}
              className="flex flex-col justify-between rounded-xl border border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900/70 p-4 space-y-3"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${PRIORITY_STYLE[feat.priority]}`}
                  >
                    {feat.priority}
                  </span>
                  <span className="text-[11px] text-graphite-500 dark:text-graphite-400">
                    {feat.category}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-graphite-900 dark:text-white">
                  {feat.name}
                </h3>
                <p className="text-xs leading-relaxed text-graphite-600 dark:text-graphite-300">
                  {feat.description}
                </p>
              </div>

              <div className="space-y-2 pt-1">
                <div className="rounded-lg border border-graphite-200 dark:border-graphite-800 bg-graphite-50 dark:bg-graphite-950/60 p-2.5 text-[11px] leading-relaxed text-graphite-600 dark:text-graphite-300">
                  <span className="font-semibold text-brass-700 dark:text-brass-300">How.</span>{' '}
                  {feat.implementationHint}
                </div>
                <button
                  onClick={() => onNavigate({ tab: 'phases', phaseId: feat.phaseId })}
                  className="text-xs font-medium text-brass-600 dark:text-brass-400 hover:underline cursor-pointer"
                >
                  Target: {feat.targetPhase}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Common Production Pitfalls */}
      <section className="rounded-2xl border border-rose-500/25 bg-rose-500/[0.05] p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <AlertTriangle className="h-5 w-5 text-rose-500" />
          <h2 className="font-display text-lg font-semibold text-graphite-900 dark:text-white">
            Production pitfalls to avoid
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {PITFALL_WARNINGS.map((p) => (
            <div
              key={p.title}
              className="rounded-xl border border-rose-500/20 bg-white/80 dark:bg-graphite-950/70 p-4 space-y-2"
            >
              <div className="text-sm font-semibold text-graphite-900 dark:text-white">{p.title}</div>
              <div className="text-xs text-rose-600 dark:text-rose-300">
                <span className="font-semibold">Risk:</span> {p.symptom}
              </div>
              <div className="text-xs text-emerald-700 dark:text-emerald-300">
                <span className="font-semibold">Fix:</span> {p.fix}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
