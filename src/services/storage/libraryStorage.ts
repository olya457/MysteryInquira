import {readJson, writeJson} from './typedStorage';
import type {
  InsightHistoryItem,
  PlannerTask,
  ProjectRecord,
  WorkspaceEntry,
} from '../../data/focusTemplates';

const BOOKMARKS_KEY = 'mystery-inquira:bookmarks';
const WORKSPACE_KEY = 'mystery-inquira:workspace';
const PLANNER_KEY = 'mystery-inquira:planner';
const PROJECTS_KEY = 'mystery-inquira:projects';
const INSIGHT_HISTORY_KEY = 'mystery-inquira:insight-history';

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every(item => typeof item === 'string');

const isWorkspaceEntryArray = (value: unknown): value is WorkspaceEntry[] =>
  Array.isArray(value) &&
  value.every(
    item =>
      typeof item === 'object' &&
      item !== null &&
      typeof item.id === 'string' &&
      typeof item.title === 'string' &&
      typeof item.summary === 'string' &&
      typeof item.status === 'string' &&
      typeof item.owner === 'string' &&
      typeof item.projectId === 'string' &&
      typeof item.priority === 'string' &&
      typeof item.pinned === 'boolean' &&
      typeof item.dueLabel === 'string',
  );

const isPlannerTaskArray = (value: unknown): value is PlannerTask[] =>
  Array.isArray(value) &&
  value.every(
    item =>
      typeof item === 'object' &&
      item !== null &&
      typeof item.id === 'string' &&
      typeof item.title === 'string' &&
      typeof item.slot === 'string' &&
      typeof item.completed === 'boolean' &&
      typeof item.priority === 'string' &&
      typeof item.projectId === 'string' &&
      typeof item.note === 'string',
  );

const isProjectArray = (value: unknown): value is ProjectRecord[] =>
  Array.isArray(value) &&
  value.every(
    item =>
      typeof item === 'object' &&
      item !== null &&
      typeof item.id === 'string' &&
      typeof item.name === 'string' &&
      typeof item.summary === 'string' &&
      typeof item.status === 'string',
  );

const isInsightHistoryArray = (value: unknown): value is InsightHistoryItem[] =>
  Array.isArray(value) &&
  value.every(
    item =>
      typeof item === 'object' &&
      item !== null &&
      typeof item.id === 'string' &&
      typeof item.title === 'string' &&
      typeof item.summary === 'string' &&
      typeof item.createdAt === 'string' &&
      typeof item.projectId === 'string',
  );

export function readBookmarks() {
  return readJson(BOOKMARKS_KEY, [], isStringArray);
}

export function writeBookmarks(value: string[]) {
  return writeJson(BOOKMARKS_KEY, value);
}

export function readWorkspaceEntries() {
  return readJson(WORKSPACE_KEY, [], isWorkspaceEntryArray);
}

export function writeWorkspaceEntries(value: WorkspaceEntry[]) {
  return writeJson(WORKSPACE_KEY, value);
}

export function readPlannerTasks() {
  return readJson(PLANNER_KEY, [], isPlannerTaskArray);
}

export function writePlannerTasks(value: PlannerTask[]) {
  return writeJson(PLANNER_KEY, value);
}

export function readProjects() {
  return readJson(PROJECTS_KEY, [], isProjectArray);
}

export function writeProjects(value: ProjectRecord[]) {
  return writeJson(PROJECTS_KEY, value);
}

export function readInsightHistory() {
  return readJson(INSIGHT_HISTORY_KEY, [], isInsightHistoryArray);
}

export function writeInsightHistory(value: InsightHistoryItem[]) {
  return writeJson(INSIGHT_HISTORY_KEY, value);
}
