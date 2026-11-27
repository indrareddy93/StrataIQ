export type StageLabel = 'Stage 1: MVP' | 'Stage 2: Advanced AI' | 'Stage 3: Production';

export type TabId =
  | 'overview'
  | 'phases'
  | 'modules'
  | 'tech'
  | 'architecture'
  | 'examples'
  | 'recommendations'
  | 'security';

export interface NavigateOptions {
  tab: TabId;
  phaseId?: string;
  moduleId?: string;
  search?: string;
  exampleId?: string;
}

export interface CodeExample {
  id: string;
  title: string;
  category: 'Backend & Auth' | 'RAG & Streaming' | 'Agents & MCP' | 'NL-to-SQL & Security' | 'Infrastructure';
  phaseId: string;
  moduleId: string;
  language: string;
  summary: string;
  whyItMatters: string;
  code: string;
}

export interface ArchitecturalDecision {
  id: string;
  title: string;
  decision: string;
  tradeOff: string;
  phaseId: string;
}

export interface PhaseStep {
  id: string;
  label: string;
}

export interface Phase {
  id: string;
  number: number;
  title: string;
  stage: StageLabel;
  summary: string;
  whyRequired: string;
  deliverable: string;
  requirements: string[];
  techUsed: string[];
  steps: PhaseStep[];
  acceptanceCriteria: string[];
  filesToCreate: string[];
}

export interface CoreModule {
  id: string;
  number: number;
  name: string;
  stage: StageLabel;
  summary: string;
  keyCapabilities: string[];
  details: {
    label: string;
    items: string[];
  }[];
}

export interface UseCase {
  id: string;
  title: string;
  department: string;
  userPrompt: string;
  capabilityType: 'RAG + Citations' | 'MCP Tool Call' | 'Human-in-the-Loop' | 'NL-to-SQL Analytics' | 'Workflow Automation';
  executionFlow: string[];
  securityEnforced: string;
}

export interface TechItem {
  name: string;
  role: string;
  phaseIntroduced: string;
  tier: 'MVP' | 'Advanced' | 'Production';
  rationale: string;
}

export interface TechCategory {
  id: string;
  category: string;
  items: TechItem[];
}

export interface PlatformItem {
  name: string;
  category: 'Cloud Compute' | 'Database & Cache' | 'Storage & Secrets' | 'Observability & CI/CD' | 'Frontend Hosting';
  purpose: string;
  phaseIntroduced: string;
}

export interface DbTableGroup {
  group: string;
  tables: {
    name: string;
    purpose: string;
  }[];
}

export interface ApiGroup {
  module: string;
  endpoints: {
    method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
    path: string;
    description: string;
  }[];
}

export interface SecurityControl {
  domain: 'Application & Auth' | 'AI & Prompt Defense' | 'Data & SQL Isolation';
  title: string;
  description: string;
}
