// Projects, kept in this browser (localStorage): each started blank or from
// an example (a scaffold).
import type { ProjectFile } from './examples';

export interface Project {
  id: string;
  name: string;
  /** The example it was started from. */
  example?: string;
  files: ProjectFile[];
  created: number;
  updated: number;
}

const KEY = 'baltips.projects.v1';

interface Stored {
  projects: Project[];
}

function read(): Stored {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? '') as Stored;
    return Array.isArray(s.projects) ? s : { projects: [] };
  } catch {
    return { projects: [] };
  }
}

function write(s: Stored): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    // Full or unavailable: the work stays in the page until it is closed.
  }
}

export function projects(): Project[] {
  return read().projects.sort((a, b) => b.updated - a.updated);
}

export const projectById = (id: string) => read().projects.find((p) => p.id === id);

export function save(p: Project): void {
  const s = read();
  p.updated = Date.now();
  s.projects = [...s.projects.filter((x) => x.id !== p.id), p];
  write(s);
}

export function remove(id: string): void {
  const s = read();
  s.projects = s.projects.filter((p) => p.id !== id);
  write(s);
}

export function newProject(name: string, files: ProjectFile[], example?: string): Project {
  const now = Date.now();
  const p: Project = { id: `p${now.toString(36)}${Math.random().toString(36).slice(2, 6)}`, name, example, files, created: now, updated: now };
  save(p);
  return p;
}
