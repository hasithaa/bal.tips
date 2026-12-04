// The examples: each is a project in examples/<id>/ (README.md, Ballerina.toml,
// main.bal and any other files), listed by category in examples/index.json,
// bundled at build time.
import index from '../examples/index.json';
import { outputOf, summaryOf, titleOf } from './markdown';

export interface ProjectFile {
  path: string;
  content: string;
}

export interface Example {
  id: string;
  title: string;
  category: string;
  summary: string;
  /** What a run prints: the README's Output section. */
  output?: string;
  files: ProjectFile[];
}

const sources = import.meta.glob<string>(['../examples/*/*.bal', '../examples/*/*.md', '../examples/*/*.toml'], { eager: true, query: '?raw', import: 'default' });

const idOf = (path: string) => path.split('/').at(-2) ?? '';

/** README.md, Ballerina.toml, main.bal, service.bal, then the rest by name. */
export function fileOrder(a: ProjectFile, b: ProjectFile): number {
  const rank = (p: string) => {
    const i = ['README.md', 'Ballerina.toml', 'main.bal', 'service.bal'].indexOf(p);
    return i < 0 ? 9 : i;
  };
  return rank(a.path) - rank(b.path) || a.path.localeCompare(b.path);
}

export const examples: Example[] = (index as { category: string; examples: string[] }[]).flatMap(({ category, examples }) =>
  examples.map((id) => {
    const files = Object.entries(sources)
      .filter(([p]) => idOf(p) === id)
      .map(([p, content]) => ({ path: p.split('/').at(-1) ?? '', content }))
      .sort(fileOrder);
    const readme = files.find((f) => f.path === 'README.md')?.content ?? '';
    return { id, category, title: titleOf(readme) ?? id, summary: summaryOf(readme) ?? '', output: outputOf(readme), files };
  }),
);

/** The categories, in the order of the index. */
export function categories(): string[] {
  return [...new Set(examples.map((e) => e.category))];
}

export const exampleById = (id: string) => examples.find((e) => e.id === id);
