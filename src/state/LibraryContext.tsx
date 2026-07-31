import React, {createContext, useContext, useEffect, useMemo, useState} from 'react';
import type {
  InsightHistoryItem,
  PlannerTask,
  ProjectRecord,
  WorkspaceEntry,
} from '../data/focusTemplates';
import {
  starterInsightHistory,
  starterPlannerTasks,
  starterProjects,
  starterWorkspaceEntries,
} from '../data/focusTemplates';
import {
  readBookmarks,
  readInsightHistory,
  readPlannerTasks,
  readProjects,
  readWorkspaceEntries,
  writeBookmarks,
  writeInsightHistory,
  writePlannerTasks,
  writeProjects,
  writeWorkspaceEntries,
} from '../services/storage/libraryStorage';

type LibraryContextValue = {
  bookmarks: string[];
  projects: ProjectRecord[];
  workspaceEntries: WorkspaceEntry[];
  plannerTasks: PlannerTask[];
  insightHistory: InsightHistoryItem[];
  ready: boolean;
  isBookmarked: (id: string) => boolean;
  toggleBookmark: (id: string) => Promise<void>;
  addWorkspaceEntry: (payload: Omit<WorkspaceEntry, 'id'>) => Promise<void>;
  updateWorkspaceStatus: (id: string) => Promise<void>;
  toggleWorkspacePinned: (id: string) => Promise<void>;
  addPlannerTask: (
    title: string,
    slot: string,
    options?: Partial<Pick<PlannerTask, 'priority' | 'projectId' | 'note'>>,
  ) => Promise<void>;
  togglePlannerTask: (id: string) => Promise<void>;
  addProject: (payload: Omit<ProjectRecord, 'id'>) => Promise<void>;
  saveInsightHistory: (payload: Omit<InsightHistoryItem, 'id'>) => Promise<void>;
};

type EntryStatus = WorkspaceEntry['status'];

function getNextStatus(status: EntryStatus): EntryStatus {
  if (status === 'Draft') {
    return 'In review';
  }
  if (status === 'In review') {
    return 'Ready';
  }
  return 'Draft';
}

const LibraryContext = createContext<LibraryContextValue | null>(null);

export function LibraryProvider({children}: {children: React.ReactNode}) {
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [workspaceEntries, setWorkspaceEntries] = useState<WorkspaceEntry[]>([]);
  const [plannerTasks, setPlannerTasks] = useState<PlannerTask[]>([]);
  const [insightHistory, setInsightHistory] = useState<InsightHistoryItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    Promise.all([
      readBookmarks().catch(() => []),
      readProjects().catch(() => starterProjects),
      readWorkspaceEntries().catch(() => starterWorkspaceEntries),
      readPlannerTasks().catch(() => starterPlannerTasks),
      readInsightHistory().catch(() => starterInsightHistory),
    ]).then(
      ([
        savedBookmarks,
        savedProjects,
        savedEntries,
        savedTasks,
        savedHistory,
      ]) => {
        setBookmarks(savedBookmarks);
        setProjects(savedProjects.length ? savedProjects : starterProjects);
        setWorkspaceEntries(
          savedEntries.length ? savedEntries : starterWorkspaceEntries,
        );
        setPlannerTasks(savedTasks.length ? savedTasks : starterPlannerTasks);
        setInsightHistory(
          savedHistory.length ? savedHistory : starterInsightHistory,
        );
        setReady(true);
      },
    );
  }, []);

  const value = useMemo<LibraryContextValue>(
    () => ({
      bookmarks,
      projects,
      workspaceEntries,
      plannerTasks,
      insightHistory,
      ready,
      isBookmarked: id => bookmarks.includes(id),
      toggleBookmark: async id => {
        setBookmarks(current => {
          const next = current.includes(id)
            ? current.filter(item => item !== id)
            : [...current, id];
          writeBookmarks(next).catch(error => {
            console.warn('Unable to save bookmarks', error);
          });
          return next;
        });
      },
      addWorkspaceEntry: async payload => {
        setWorkspaceEntries(current => {
          const next = [{id: `${Date.now()}`, ...payload}, ...current];
          writeWorkspaceEntries(next).catch(error => {
            console.warn('Unable to save workspace', error);
          });
          return next;
        });
      },
      updateWorkspaceStatus: async id => {
        setWorkspaceEntries(current => {
          const next = current.map(entry =>
            entry.id !== id
              ? entry
              : {...entry, status: getNextStatus(entry.status)},
          );
          writeWorkspaceEntries(next).catch(error => {
            console.warn('Unable to update workspace status', error);
          });
          return next;
        });
      },
      toggleWorkspacePinned: async id => {
        setWorkspaceEntries(current => {
          const next = current.map(entry =>
            entry.id === id ? {...entry, pinned: !entry.pinned} : entry,
          );
          writeWorkspaceEntries(next).catch(error => {
            console.warn('Unable to update pinned state', error);
          });
          return next;
        });
      },
      addPlannerTask: async (title, slot, options) => {
        setPlannerTasks(current => {
          const next = [
            {
              id: `${Date.now()}`,
              title,
              slot,
              completed: false,
              priority: options?.priority ?? 'Medium',
              projectId: options?.projectId ?? starterProjects[0].id,
              note: options?.note ?? '',
            },
            ...current,
          ];
          writePlannerTasks(next).catch(error => {
            console.warn('Unable to save planner tasks', error);
          });
          return next;
        });
      },
      togglePlannerTask: async id => {
        setPlannerTasks(current => {
          const next = current.map(task =>
            task.id === id ? {...task, completed: !task.completed} : task,
          );
          writePlannerTasks(next).catch(error => {
            console.warn('Unable to toggle planner task', error);
          });
          return next;
        });
      },
      addProject: async payload => {
        setProjects(current => {
          const next = [{id: `${Date.now()}`, ...payload}, ...current];
          writeProjects(next).catch(error => {
            console.warn('Unable to save project', error);
          });
          return next;
        });
      },
      saveInsightHistory: async payload => {
        setInsightHistory(current => {
          const next = [{id: `${Date.now()}`, ...payload}, ...current].slice(0, 20);
          writeInsightHistory(next).catch(error => {
            console.warn('Unable to save insight history', error);
          });
          return next;
        });
      },
    }),
    [bookmarks, insightHistory, plannerTasks, projects, ready, workspaceEntries],
  );

  return (
    <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>
  );
}

export function useLibrary() {
  const context = useContext(LibraryContext);
  if (!context) {
    throw new Error('useLibrary must be used inside LibraryProvider');
  }
  return context;
}
