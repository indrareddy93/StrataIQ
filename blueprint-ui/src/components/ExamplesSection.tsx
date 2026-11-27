import { BookOpenCheck, Check, Code2, Copy, Scale } from 'lucide-react';
import { useState } from 'react';
import { ARCHITECTURAL_DECISIONS, CODE_EXAMPLES } from '../data/examplesData';
import { NavigateOptions } from '../types/blueprint';

interface ExamplesSectionProps {
  selectedExampleId?: string;
  onNavigate: (opts: NavigateOptions) => void;
  searchQuery: string;
}

export function ExamplesSection({ selectedExampleId, onNavigate, searchQuery }: ExamplesSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  const categories = [
    'ALL',
    'Backend & Auth',
    'RAG & Streaming',
    'Agents & MCP',
    'NL-to-SQL & Security',
    'Infrastructure',
  ];

  const q = searchQuery.trim().toLowerCase();
  const filteredExamples = CODE_EXAMPLES.filter((ex) => {
    const matchCat = categoryFilter === 'ALL' || ex.category === categoryFilter;
    if (!q) return matchCat;
    const hay = [ex.title, ex.summary, ex.whyItMatters, ex.category, ex.code].join(' ').toLowerCase();
    return matchCat && hay.includes(q);
  });

  const handleCopy = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="space-y-8">
      {/* Header & Filters */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Code2 className="h-5 w-5 text-brass-500" />
          <div>
            <div className="atlas-label">Reference patterns</div>
            <h1 className="mt-1.5 font-display text-2xl font-semibold text-graphite-900 dark:text-white">
              Code examples & ADRs
            </h1>
            <p className="text-sm text-graphite-500 dark:text-graphite-400">
              Production-ready patterns, SSE contracts, SQL validators, and decision records.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-brass-500 text-graphite-950'
                  : 'bg-white dark:bg-graphite-900 text-graphite-600 dark:text-graphite-300 border border-graphite-200 dark:border-graphite-800 hover:border-brass-500/50'
              }`}
            >
              {cat === 'ALL' ? 'All' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Code Examples */}
      <div className="space-y-5">
        {filteredExamples.map((ex) => {
          const isHighlighted = selectedExampleId === ex.id;
          return (
            <div
              key={ex.id}
              id={ex.id}
              className={`scroll-mt-28 rounded-2xl border p-5 space-y-3 transition ${
                isHighlighted
                  ? 'border-brass-500/70 bg-brass-500/[0.05]'
                  : 'border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900/70'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-brass-500/30 bg-brass-500/10 px-2.5 py-0.5 text-[11px] font-medium text-brass-700 dark:text-brass-300">
                    {ex.category}
                  </span>
                  <button
                    onClick={() => onNavigate({ tab: 'phases', phaseId: ex.phaseId })}
                    className="rounded-md border border-graphite-200 dark:border-graphite-700 px-2 py-0.5 font-mono text-[11px] text-graphite-600 dark:text-graphite-300 hover:border-brass-500/60 hover:text-brass-600 dark:hover:text-brass-400 cursor-pointer"
                  >
                    {ex.phaseId.replace('phase-', 'Phase ')}
                  </button>
                  <button
                    onClick={() => onNavigate({ tab: 'modules', moduleId: ex.moduleId })}
                    className="rounded-md border border-graphite-200 dark:border-graphite-700 px-2 py-0.5 font-mono text-[11px] text-graphite-600 dark:text-graphite-300 hover:border-brass-500/60 hover:text-brass-600 dark:hover:text-brass-400 cursor-pointer"
                  >
                    {ex.moduleId.replace('mod-', 'Module ')}
                  </button>
                </div>

                <button
                  onClick={() => handleCopy(ex.id, ex.code)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-graphite-200 dark:border-graphite-700 px-2.5 py-1 text-xs text-graphite-600 dark:text-graphite-300 hover:border-brass-500/60 cursor-pointer"
                >
                  {copiedId === ex.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy {ex.language}
                    </>
                  )}
                </button>
              </div>

              <h2 className="font-display text-lg font-semibold text-graphite-900 dark:text-white">
                {ex.title}
              </h2>
              <p className="text-xs leading-relaxed text-graphite-600 dark:text-graphite-300">
                {ex.summary}
              </p>

              <div className="rounded-lg border-l-2 border-brass-500/60 bg-brass-500/[0.06] px-3 py-2 text-xs text-graphite-700 dark:text-graphite-200">
                <span className="font-semibold text-brass-700 dark:text-brass-300">Why it matters.</span>{' '}
                {ex.whyItMatters}
              </div>

              <pre className="overflow-x-auto rounded-xl bg-graphite-950 p-4 text-xs leading-relaxed text-graphite-200 border border-graphite-800">
                <code>{ex.code}</code>
              </pre>
            </div>
          );
        })}
      </div>

      {/* Architectural Decision Records (ADRs) */}
      <section className="space-y-5">
        <div className="flex items-center gap-2.5">
          <Scale className="h-5 w-5 text-brass-500" />
          <div>
            <div className="atlas-label">Design rationale</div>
            <h2 className="mt-1.5 font-display text-2xl font-semibold text-graphite-900 dark:text-white">
              Architectural decision records
            </h2>
            <p className="text-sm text-graphite-500 dark:text-graphite-400">
              The trade-offs behind the design, ready for architecture reviews and interviews.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {ARCHITECTURAL_DECISIONS.map((adr) => (
            <div
              key={adr.id}
              className="rounded-xl border border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900/70 p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-graphite-900 dark:text-white">
                  <BookOpenCheck className="h-4 w-4 text-brass-500" />
                  {adr.title}
                </span>
                <button
                  onClick={() => onNavigate({ tab: 'phases', phaseId: adr.phaseId })}
                  className="font-mono text-[11px] text-brass-600 dark:text-brass-400 hover:underline cursor-pointer"
                >
                  {adr.phaseId.replace('phase-', 'Phase ')}
                </button>
              </div>
              <p className="text-xs font-medium text-graphite-800 dark:text-graphite-200">
                {adr.decision}
              </p>
              <p className="text-xs leading-relaxed text-graphite-500 dark:text-graphite-400">
                <span className="font-semibold text-graphite-700 dark:text-graphite-300">
                  Trade-off:
                </span>{' '}
                {adr.tradeOff}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
