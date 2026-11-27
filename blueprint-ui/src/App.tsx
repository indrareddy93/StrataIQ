import {
  Boxes,
  Code2,
  Compass,
  Cpu,
  Lightbulb,
  ListChecks,
  Menu,
  Moon,
  Network,
  Search,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArchitectureSection } from './components/ArchitectureSection';
import { ExamplesSection } from './components/ExamplesSection';
import { ModulesSection } from './components/ModulesSection';
import { OverviewSection } from './components/OverviewSection';
import { PhasesSection } from './components/PhasesSection';
import { RecommendationsSection } from './components/RecommendationsSection';
import { SecuritySection } from './components/SecuritySection';
import { TechStackSection } from './components/TechStackSection';
import { PHASES } from './data/phasesData';
import { NavigateOptions, TabId } from './types/blueprint';

const NAV_ITEMS: { id: TabId; label: string; icon: typeof Compass }[] = [
  { id: 'overview', label: 'Overview & Strategy', icon: Compass },
  { id: 'phases', label: 'Phases & Roadmap', icon: ListChecks },
  { id: 'modules', label: 'Modules & Use Cases', icon: Boxes },
  { id: 'tech', label: 'Tech Stack & Platforms', icon: Cpu },
  { id: 'architecture', label: 'Visual Architecture & DB', icon: Network },
  { id: 'examples', label: 'Examples & ADRs', icon: Code2 },
  { id: 'recommendations', label: 'Recommendations', icon: Lightbulb },
  { id: 'security', label: 'Security & Acceptance', icon: ShieldCheck },
];

const VALID_TABS = new Set<TabId>(NAV_ITEMS.map((n) => n.id));
const STORAGE_KEY = 'strataiq_blueprint_steps_v1';

function parseHash(): { tab: TabId; subId?: string } {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { tab: 'overview' };
  const [tabPart, subId] = raw.split('/');
  const tab = VALID_TABS.has(tabPart as TabId) ? (tabPart as TabId) : 'overview';
  return { tab, subId };
}

export default function App() {
  const initial = useMemo(() => parseHash(), []);
  const [activeTab, setActiveTab] = useState<TabId>(initial.tab);
  const [selectedPhaseId, setSelectedPhaseId] = useState<string>(
    initial.tab === 'phases' && initial.subId ? initial.subId : 'phase-1'
  );
  const [selectedModuleId, setSelectedModuleId] = useState<string | undefined>(
    initial.tab === 'modules' ? initial.subId : undefined
  );
  const [selectedExampleId, setSelectedExampleId] = useState<string | undefined>(
    initial.tab === 'examples' ? initial.subId : undefined
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedSteps));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedSteps]);

  useEffect(() => {
    const onHashChange = () => {
      const { tab, subId } = parseHash();
      setActiveTab(tab);
      if (tab === 'phases' && subId) setSelectedPhaseId(subId);
      if (tab === 'modules') setSelectedModuleId(subId);
      if (tab === 'examples') setSelectedExampleId(subId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((opts: NavigateOptions) => {
    setActiveTab(opts.tab);
    if (opts.phaseId) setSelectedPhaseId(opts.phaseId);
    setSelectedModuleId(opts.moduleId);
    setSelectedExampleId(opts.exampleId);
    if (opts.search !== undefined) setSearchQuery(opts.search);

    const sub = opts.phaseId ?? opts.moduleId ?? opts.exampleId;
    const nextHash = sub ? `#/${opts.tab}/${sub}` : `#/${opts.tab}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const totalSteps = useMemo(() => PHASES.reduce((sum, p) => sum + p.steps.length, 0), []);
  const doneSteps = useMemo(
    () => PHASES.reduce((sum, p) => sum + p.steps.filter((s) => completedSteps[s.id]).length, 0),
    [completedSteps]
  );

  const handleToggleStep = (stepId: string) => {
    setCompletedSteps((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  return (
    <div className="min-h-screen text-graphite-800 dark:text-graphite-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-graphite-200/80 dark:border-graphite-700/70 bg-graphite-50/80 dark:bg-graphite-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="rounded-lg p-1.5 text-graphite-400 hover:bg-graphite-200/60 dark:hover:bg-graphite-800 lg:hidden cursor-pointer"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <a
              href="#/overview"
              onClick={(e) => {
                e.preventDefault();
                navigate({ tab: 'overview', search: '' });
              }}
              className="flex items-center gap-2.5"
            >
              <span
                className="strata-bars text-brass-500 dark:text-brass-400"
                aria-hidden="true"
              >
                <span className="w-3" />
                <span className="w-5" />
                <span className="w-4" />
              </span>
              <span>
                <span className="block font-display text-sm font-bold leading-none tracking-tight">
                  StrataIQ
                </span>
                <span className="block text-[11px] text-graphite-500 dark:text-graphite-400">
                  Intelligence Atlas
                </span>
              </span>
            </a>
          </div>

          <div className="hidden sm:flex flex-1 max-w-md items-center gap-2 rounded-lg border border-graphite-200 dark:border-graphite-700 bg-white/70 dark:bg-graphite-900 px-3 py-1.5 focus-within:border-brass-500/70">
            <Search className="h-4 w-4 text-graphite-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter phases, modules, tech, examples…"
              className="w-full bg-transparent text-xs outline-none placeholder:text-graphite-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-graphite-400 hover:text-graphite-700 dark:hover:text-graphite-200 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#/phases"
              onClick={(e) => {
                e.preventDefault();
                navigate({ tab: 'phases' });
              }}
              className="hidden md:flex items-center gap-2 rounded-lg border border-graphite-200 dark:border-graphite-700 bg-white/70 dark:bg-graphite-900 px-3 py-1.5 text-xs hover:border-brass-500/60 transition"
            >
              <span className="text-graphite-500 dark:text-graphite-400">Build progress</span>
              <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                {doneSteps}/{totalSteps}
              </span>
            </a>

            <button
              onClick={() => setDarkMode((d) => !d)}
              className="rounded-lg border border-graphite-200 dark:border-graphite-700 p-2 text-graphite-500 dark:text-graphite-300 hover:border-brass-500/60 hover:text-brass-600 dark:hover:text-brass-400 transition cursor-pointer"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav
          className={`${
            mobileMenuOpen ? 'block' : 'hidden'
          } lg:block border-t border-graphite-200/70 dark:border-graphite-800`}
        >
          <div className="mx-auto flex max-w-7xl flex-col lg:flex-row lg:items-center gap-0.5 px-4 py-2 sm:px-6 overflow-x-auto">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <a
                  key={item.id}
                  href={`#/${item.id}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate({ tab: item.id, search: '' });
                  }}
                  className={`relative flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition ${
                    active
                      ? 'text-brass-700 dark:text-brass-300 bg-brass-500/10'
                      : 'text-graphite-500 dark:text-graphite-400 hover:text-graphite-800 dark:hover:text-graphite-100 hover:bg-graphite-200/50 dark:hover:bg-graphite-900'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${active ? 'text-brass-500' : ''}`} />
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-2 -bottom-px hidden h-0.5 rounded-full bg-brass-500 lg:block" />
                  )}
                </a>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === 'overview' && <OverviewSection onNavigate={navigate} />}
        {activeTab === 'phases' && (
          <PhasesSection
            selectedPhaseId={selectedPhaseId}
            onSelectPhase={(id) => navigate({ tab: 'phases', phaseId: id })}
            completedSteps={completedSteps}
            onToggleStep={handleToggleStep}
            searchQuery={searchQuery}
            onNavigate={navigate}
          />
        )}
        {activeTab === 'modules' && (
          <ModulesSection
            searchQuery={searchQuery}
            selectedModuleId={selectedModuleId}
            onNavigate={navigate}
          />
        )}
        {activeTab === 'tech' && <TechStackSection searchQuery={searchQuery} onNavigate={navigate} />}
        {activeTab === 'architecture' && <ArchitectureSection onNavigate={navigate} />}
        {activeTab === 'examples' && (
          <ExamplesSection
            selectedExampleId={selectedExampleId}
            onNavigate={navigate}
            searchQuery={searchQuery}
          />
        )}
        {activeTab === 'recommendations' && (
          <RecommendationsSection onNavigate={navigate} searchQuery={searchQuery} />
        )}
        {activeTab === 'security' && <SecuritySection />}
      </main>
    </div>
  );
}
