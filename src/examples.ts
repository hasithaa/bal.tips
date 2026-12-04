// The examples: examples/<id>/example.json (title, category, order, summary,
// notes, output) and its files (*.bal), bundled at build time.

export interface ExampleFile {
  path: string;
  content: string;
}

export interface Example {
  id: string;
  title: string;
  category: string;
  order: number;
  summary: string;
  notes: string[];
  /** What a run prints. */
  output?: string;
  files: ExampleFile[];
}

const metas = import.meta.glob<Omit<Example, 'id' | 'files'>>('../examples/*/example.json', { eager: true, import: 'default' });
const sources = import.meta.glob<string>('../examples/*/*.bal', { eager: true, query: '?raw', import: 'default' });

const idOf = (path: string) => path.split('/').at(-2) ?? '';

export const examples: Example[] = Object.entries(metas)
  .map(([path, meta]) => {
    const id = idOf(path);
    const files = Object.entries(sources)
      .filter(([p]) => idOf(p) === id)
      .map(([p, content]) => ({ path: p.split('/').at(-1) ?? 'main.bal', content }))
      .sort((a, b) => (a.path === 'main.bal' ? -1 : b.path === 'main.bal' ? 1 : a.path.localeCompare(b.path)));
    return { ...meta, id, files };
  })
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

/** The categories, in the order of their first example. */
export function categories(): string[] {
  return [...new Set(examples.map((e) => e.category))];
}

export const exampleById = (id: string) => examples.find((e) => e.id === id);
