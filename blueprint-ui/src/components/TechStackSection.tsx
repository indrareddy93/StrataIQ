import { Cloud, Cpu } from 'lucide-react';
import { PLATFORMS, TECH_STACK } from '../data/techAndArchData';
import { NavigateOptions } from '../types/blueprint';

interface TechStackSectionProps {
  searchQuery: string;
  onNavigate: (opts: NavigateOptions) => void;
}

const TIER_STYLE = {
  MVP: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30',
  Advanced: 'bg-brass-500/10 text-brass-700 dark:text-brass-300 border-brass-500/30',
  Production: 'bg-graphite-200 dark:bg-graphite-800 text-graphite-600 dark:text-graphite-300 border-graphite-300 dark:border-graphite-700',
};

export function TechStackSection({ searchQuery, onNavigate }: TechStackSectionProps) {
  const q = searchQuery.trim().toLowerCase();

  return (
    <div className="space-y-10">
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Cpu className="h-5 w-5 text-brass-500" />
            <div>
              <div className="atlas-label">Engineering choices</div>
              <h1 className="mt-1.5 font-display text-2xl font-semibold text-graphite-900 dark:text-white">
                Technology stack
              </h1>
              <p className="text-sm text-graphite-500 dark:text-graphite-400">
                Every library and service mapped to its role, phase, and rationale.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate({ tab: 'recommendations' })}
            className="rounded-lg border border-graphite-300 dark:border-graphite-700 px-3 py-1.5 text-xs font-semibold text-graphite-700 dark:text-graphite-200 hover:border-brass-500/70 cursor-pointer"
          >
            Stack upgrades
          </button>
        </div>

        <div className="space-y-5">
          {TECH_STACK.map((group) => {
            const items = group.items.filter((it) => {
              if (!q) return true;
              return [it.name, it.role, it.rationale, it.phaseIntroduced]
                .join(' ')
                .toLowerCase()
                .includes(q);
            });
            if (items.length === 0) return null;

            return (
              <div
                key={group.id}
                className="rounded-xl border border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900/70 p-5"
              >
                <h2 className="font-display text-base font-semibold text-graphite-900 dark:text-white">
                  {group.category}
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-xl border border-graphite-200 dark:border-graphite-800 bg-graphite-50 dark:bg-graphite-950/60 p-3.5 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-graphite-900 dark:text-white">
                          {item.name}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${TIER_STYLE[item.tier]}`}
                        >
                          {item.tier}
                        </span>
                      </div>
                      <button
                        onClick={() =>
                          onNavigate({
                            tab: 'phases',
                            phaseId: `phase-${item.phaseIntroduced.match(/\d+/)?.[0] ?? '1'}`,
                          })
                        }
                        className="text-xs font-medium text-brass-600 dark:text-brass-400 hover:underline cursor-pointer"
                      >
                        {item.role} · {item.phaseIntroduced}
                      </button>
                      <p className="text-xs leading-relaxed text-graphite-500 dark:text-graphite-400">
                        {item.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Platforms & Hosting */}
      <section className="space-y-5">
        <div className="flex items-center gap-2.5">
          <Cloud className="h-5 w-5 text-brass-500" />
          <div>
            <div className="atlas-label">Infrastructure</div>
            <h2 className="mt-1.5 font-display text-2xl font-semibold text-graphite-900 dark:text-white">
              Cloud, hosting & DevOps
            </h2>
            <p className="text-sm text-graphite-500 dark:text-graphite-400">
              Production AWS infrastructure plus Netlify for static UI hosting.
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PLATFORMS.filter(
            (p) =>
              !q ||
              [p.name, p.category, p.purpose, p.phaseIntroduced].join(' ').toLowerCase().includes(q)
          ).map((platform) => (
            <div
              key={platform.name}
              className="rounded-xl border border-graphite-200 dark:border-graphite-800 bg-white dark:bg-graphite-900/70 p-4 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-brass-700 dark:text-brass-300">
                  {platform.category}
                </span>
                <span className="font-mono text-[11px] text-graphite-500 dark:text-graphite-400">
                  {platform.phaseIntroduced}
                </span>
              </div>
              <div className="text-sm font-semibold text-graphite-900 dark:text-white">
                {platform.name}
              </div>
              <p className="text-xs leading-relaxed text-graphite-500 dark:text-graphite-400">
                {platform.purpose}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
