import { Check, CheckSquare, FolderCode, Layers, ShieldCheck, Square, Wrench } from 'lucide-react';
import { useState } from 'react';
import { PHASES } from '../data/phasesData';
import { NavigateOptions, StageLabel } from '../types/blueprint';

interface PhasesSectionProps {
  selectedPhaseId: string;
  onSelectPhase: (id: string) => void;
  completedSteps: Record<string, boolean>;
  onToggleStep: (stepId: string) => void;
  searchQuery: string;
  onNavigate: (opts: NavigateOptions) => void;
}

const STAGE_BADGE: Record<StageLabel, string> = {
  'Stage 1: MVP': 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30',
  'Stage 2: Advanced AI': 'bg-brass-500/10 text-brass-700 dark:text-brass-300 border-brass-500/30',
  'Stage 3: Production': 'bg-graphite-200 dark:bg-graphite-800 text-graphite-700 dark:text-graphite-300 border-graphite-300 dark:border-graphite-700',
};

export function PhasesSection({
  selectedPhaseId,
  onSelectPhase,
  completedSteps,
  onToggleStep,
  searchQuery,
  onNavigate,
}: PhasesSectionProps) {
  const [stageFilter, setStageFilter] = useState<'ALL' | StageLabel>('ALL');

  const filteredPhases = PHASES.filter((p) => {
    const matchesStage = stageFilter === 'ALL' || p.stage === stageFilter;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return matchesStage;
    const hay = [
      p.title,
      p.summary,
      p.deliverable,
      ...p.requirements,
      ...p.techUsed,
      ...p.steps.map((s) => s.label),
    ]
      .join(' ')
      .toLowerCase();
    return matchesStage && hay.includes(q);
  });

  const activePhase =
    filteredPhases.find((p) => p.id === selectedPhaseId) ?? filteredPhases[0] ?? PHASES[0];

  const activeDoneCount = activePhase.steps.filter((s) => completedSteps[s.id]).length;

  return (
    <div className="space-y-6">
      {/* Header & Stage Filters */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="atlas-label">Build roadmap</div>
          <h1 className="mt-2 font-display text-2xl font-semibold text-graphite-900 dark:text-white">
            Development phases 1–9
          </h1>
          <p className="text-sm text-graphite-500 dark:text-graphite-400">
            Requirements, per-phase stack, and a checklist that saves to this browser.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['ALL', 'Stage 1: MVP', 'Stage 2: Advanced AI', 'Stage 3: Production'] as const).map(
            (stage) => (
              <button
                key={stage}
                onClick={() => setStageFilter(stage)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                  stageFilter === stage
                    ? 'bg-brass-500 text-graphite-950'
                    : 'bg-white dark:bg-graphite-900 text-graphite-600 dark:text-graphite-300 border border-graphite-200 dark:border-graphite-800 hover:border-brass-500/50'
                }`}
              >
                {stage === 'ALL' ? 'All phases' : stage}
              </button>
            )
          )}
        </div>
      </div>

      {/* Master-Detail Layout */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Phase List */}
        <div className="lg:col-span-4 space-y-2">
          {filteredPhases.map((phase) => {
            const done = phase.steps.filter((s) => completedSteps[s.id]).length;
            const total = phase.steps.length;
            const isSelected = activePhase.id === phase.id;

            return (
              <button
                key={phase.id}
                onClick={() => onSelectPhase(phase.id)}
                className={`w-full text-left rounded-xl border p-3.5 transition cursor-pointer ${
                  isSelected
                    ? 'border-brass-500/70 bg-brass-500/[0.07]'
                    : 'border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900/60 hover:border-graphite-300 dark:hover:border-graphite-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-brass-600 dark:text-brass-400">
                    Phase {String(phase.number).padStart(2, '0')}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${STAGE_BADGE[phase.stage]}`}
                  >
                    {phase.stage.replace(/^Stage \d:\s*/, '')}
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-semibold text-graphite-900 dark:text-white">
                  {phase.title}
                </div>
                <div className="mt-2.5 flex items-center gap-2.5 text-xs text-graphite-500 dark:text-graphite-400">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-graphite-200 dark:bg-graphite-800">
                    <div
                      className={`h-full transition-all ${done === total ? 'bg-emerald-500' : 'bg-brass-500'}`}
                      style={{ width: `${total ? (done / total) * 100 : 0}%` }}
                    />
                  </div>
                  <span className="font-mono tabular-nums">
                    {done}/{total}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Phase Detail */}
        <div className="lg:col-span-8 rounded-2xl border border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900/70 p-6 space-y-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${STAGE_BADGE[activePhase.stage]}`}
              >
                {activePhase.stage}
              </span>
              <span className="font-mono text-xs text-graphite-500 dark:text-graphite-400">
                {activeDoneCount} / {activePhase.steps.length} steps done
              </span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold text-graphite-900 dark:text-white">
              <span className="text-brass-500">{String(activePhase.number).padStart(2, '0')}</span>{' '}
              {activePhase.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-graphite-600 dark:text-graphite-300">
              {activePhase.summary}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-graphite-200 dark:border-graphite-800 bg-graphite-50 dark:bg-graphite-950/50 p-4">
              <div className="atlas-label">Why it is required</div>
              <p className="mt-2 text-xs leading-relaxed text-graphite-600 dark:text-graphite-300">
                {activePhase.whyRequired}
              </p>
            </div>
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] p-4">
              <div className="atlas-label">Phase deliverable</div>
              <p className="mt-2 text-xs leading-relaxed text-graphite-700 dark:text-graphite-200">
                {activePhase.deliverable}
              </p>
            </div>
          </div>

          {/* Requirements & Tech */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <h3 className="flex items-center gap-1.5 text-sm font-semibold text-graphite-900 dark:text-white">
                <Layers className="h-4 w-4 text-brass-500" />
                Requirements
              </h3>
              <ul className="mt-2.5 space-y-2">
                {activePhase.requirements.map((req) => (
                  <li
                    key={req}
                    className="flex items-start gap-2 text-xs leading-relaxed text-graphite-600 dark:text-graphite-300"
                  >
                    <Check className="h-3.5 w-3.5 text-brass-500 mt-0.5 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="flex items-center gap-1.5 text-sm font-semibold text-graphite-900 dark:text-white">
                <Wrench className="h-4 w-4 text-brass-500" />
                Stack in this phase
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {activePhase.techUsed.map((tech) => (
                  <button
                    key={tech}
                    onClick={() => onNavigate({ tab: 'tech', search: tech.split(' ')[0] })}
                    className="rounded-md border border-graphite-200 dark:border-graphite-700 bg-graphite-50 dark:bg-graphite-800 px-2.5 py-1 text-xs font-medium text-graphite-700 dark:text-graphite-200 hover:border-brass-500/60 hover:text-brass-600 dark:hover:text-brass-400 transition cursor-pointer"
                  >
                    {tech}
                  </button>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  onClick={() => onNavigate({ tab: 'architecture' })}
                  className="text-xs font-semibold text-brass-600 dark:text-brass-400 hover:underline cursor-pointer"
                >
                  Visual architecture
                </button>
                <button
                  onClick={() => onNavigate({ tab: 'examples' })}
                  className="text-xs font-semibold text-brass-600 dark:text-brass-400 hover:underline cursor-pointer"
                >
                  Code examples & ADRs
                </button>
              </div>

              <h3 className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-graphite-900 dark:text-white">
                <FolderCode className="h-4 w-4 text-brass-500" />
                Key paths
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {activePhase.filesToCreate.map((f) => (
                  <code
                    key={f}
                    className="rounded bg-graphite-100 dark:bg-graphite-950 px-2 py-0.5 text-[11px] text-graphite-700 dark:text-graphite-300 border border-graphite-200 dark:border-graphite-800"
                  >
                    {f}
                  </code>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Implementation Steps */}
          <div>
            <h3 className="text-sm font-semibold text-graphite-900 dark:text-white">
              Implementation checklist
            </h3>
            <div className="mt-2.5 space-y-2">
              {activePhase.steps.map((step, i) => {
                const checked = !!completedSteps[step.id];
                return (
                  <button
                    key={step.id}
                    onClick={() => onToggleStep(step.id)}
                    className={`w-full flex items-start gap-3 rounded-xl border p-3 text-left transition cursor-pointer ${
                      checked
                        ? 'border-emerald-500/30 bg-emerald-500/[0.08]'
                        : 'border-graphite-200 dark:border-graphite-800 bg-graphite-50 dark:bg-graphite-950/40 hover:border-graphite-300 dark:hover:border-graphite-700'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                    ) : (
                      <Square className="h-4 w-4 text-graphite-400 mt-0.5 shrink-0" />
                    )}
                    <span
                      className={`text-xs sm:text-sm ${
                        checked
                          ? 'line-through text-graphite-400 dark:text-graphite-500'
                          : 'text-graphite-800 dark:text-graphite-200'
                      }`}
                    >
                      <span className="mr-2 font-mono text-[11px] font-semibold text-brass-600 dark:text-brass-400">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {step.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Acceptance Criteria */}
          <div className="rounded-xl border border-graphite-200 dark:border-graphite-800 bg-graphite-50 dark:bg-graphite-950/60 p-4">
            <h3 className="flex items-center gap-1.5 text-sm font-semibold text-graphite-900 dark:text-white">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              Acceptance criteria
            </h3>
            <ul className="mt-2.5 space-y-1.5">
              {activePhase.acceptanceCriteria.map((ac) => (
                <li
                  key={ac}
                  className="flex items-start gap-2 text-xs leading-relaxed text-graphite-600 dark:text-graphite-300"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brass-500" />
                  {ac}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
