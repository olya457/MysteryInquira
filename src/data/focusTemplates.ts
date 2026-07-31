export type ProjectRecord = {
  id: string;
  name: string;
  summary: string;
  status: 'Active' | 'Planning' | 'Review';
};

export type WorkspaceEntry = {
  id: string;
  title: string;
  summary: string;
  status: 'Draft' | 'In review' | 'Ready';
  owner: string;
  projectId: string;
  priority: 'Low' | 'Medium' | 'High';
  pinned: boolean;
  dueLabel: string;
};

export type PlannerTask = {
  id: string;
  title: string;
  completed: boolean;
  slot: string;
  priority: 'Low' | 'Medium' | 'High';
  projectId: string;
  note: string;
};

export type InsightHistoryItem = {
  id: string;
  title: string;
  summary: string;
  createdAt: string;
  projectId: string;
};

export const starterProjects: ProjectRecord[] = [
  {
    id: 'project-hospitality',
    name: 'Hospitality Patterns',
    summary: 'Recurring experience, ritual, and service-system references.',
    status: 'Active',
  },
  {
    id: 'project-packaging',
    name: 'Packaging Signals',
    summary: 'Research on packaging, naming, and retail communication cues.',
    status: 'Planning',
  },
];

export const starterWorkspaceEntries: WorkspaceEntry[] = [
  {
    id: 'brief-01',
    title: 'Weekly category scan',
    summary: 'Collect five notable references and reduce them into reusable product cues.',
    status: 'Draft',
    owner: 'Editorial desk',
    projectId: 'project-hospitality',
    priority: 'High',
    pinned: true,
    dueLabel: 'Today',
  },
  {
    id: 'brief-02',
    title: 'Service ritual audit',
    summary: 'Document what makes a hospitality moment memorable, repeatable, and brand-safe.',
    status: 'In review',
    owner: 'Experience team',
    projectId: 'project-hospitality',
    priority: 'Medium',
    pinned: false,
    dueLabel: 'Mon',
  },
];

export const starterPlannerTasks: PlannerTask[] = [
  {
    id: 'task-01',
    title: 'Review saved references',
    completed: false,
    slot: '09:00',
    priority: 'Medium',
    projectId: 'project-hospitality',
    note: 'Pull 3 strong examples before noon.',
  },
  {
    id: 'task-02',
    title: 'Capture 3 product insights',
    completed: false,
    slot: '11:30',
    priority: 'High',
    projectId: 'project-packaging',
    note: 'Convert findings into actionable cues.',
  },
  {
    id: 'task-03',
    title: 'Prepare tomorrow brief',
    completed: true,
    slot: '16:00',
    priority: 'Low',
    projectId: 'project-hospitality',
    note: 'Draft is already assembled.',
  },
];

export const starterInsightHistory: InsightHistoryItem[] = [
  {
    id: 'insight-01',
    title: 'Ritual brief',
    summary: 'Comfort and repeatable rituals drive perceived value in hospitality systems.',
    createdAt: '2026-07-30',
    projectId: 'project-hospitality',
  },
];
