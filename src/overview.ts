// About this project: the package (Ballerina.toml) and what each .bal file
// declares (imports, functions, services, types, module-level variables),
// read from the source text.
import type { ProjectFile } from './examples';

export interface Declaration {
  kind: 'function' | 'service' | 'type' | 'listener' | 'configurable' | 'constant' | 'variable';
  name: string;
  /** The rest of the declaration's head: parameters and return type, a service's listener, a type's kind. */
  detail: string;
  file: string;
  line: number;
}

export interface Overview {
  package: Record<string, string>;
  imports: string[];
  declarations: Declaration[];
  files: { path: string; lines: number }[];
}

/** `[package]` keys of a Ballerina.toml. */
function packageOf(toml: string): Record<string, string> {
  const out: Record<string, string> = {};
  let inPackage = false;
  for (const l of toml.split('\n')) {
    const t = l.trim();
    if (t.startsWith('[')) inPackage = t === '[package]';
    else if (inPackage) {
      const m = /^([\w-]+)\s*=\s*"([^"]*)"/.exec(t);
      if (m) out[m[1]] = m[2];
    }
  }
  return out;
}

const PATTERNS: [Declaration['kind'], RegExp, (m: RegExpExecArray) => [string, string]][] = [
  ['function', /^(?:public\s+)?(?:isolated\s+)?function\s+(\w+)\s*(\([^)]*\))\s*(returns\s+[^{]+)?/, (m) => [m[1], `${m[2]}${m[3] ? ' ' + m[3].trim() : ''}`]],
  ['service', /^(?:isolated\s+)?service\s+(?:([\w:]+)\s+)?([^\s{]*)\s*on\s+([^{]+)/, (m) => [m[2] || '/', `on ${m[3].trim()}${m[1] ? ` (${m[1]})` : ''}`]],
  ['type', /^(?:public\s+)?type\s+(\w+)\s+([^;{]+)/, (m) => [m[1], m[2].trim().split(/\s+/)[0]]],
  ['listener', /^(?:public\s+)?listener\s+([\w:]+)\s+(\w+)/, (m) => [m[2], m[1]]],
  ['configurable', /^configurable\s+([\w:\[\]<>|?]+)\s+(\w+)/, (m) => [m[2], m[1]]],
  ['constant', /^(?:public\s+)?const\s+(?:([\w:]+)\s+)?(\w+)\s*=/, (m) => [m[2], m[1] ?? '']],
  ['variable', /^(?:public\s+)?(?:final\s+)?(?:isolated\s+)?([\w:\[\]<>|?]+)\s+(\w+)\s*=/, (m) => [m[2], m[1]]],
];

export function overview(files: ProjectFile[]): Overview {
  const toml = files.find((f) => f.path === 'Ballerina.toml')?.content ?? '';
  const imports = new Set<string>();
  const declarations: Declaration[] = [];
  for (const f of files.filter((f) => f.path.endsWith('.bal'))) {
    let depth = 0;
    f.content.split('\n').forEach((text, i) => {
      // Only the module level: what is outside every block.
      const atTop = depth === 0;
      depth += (text.match(/{/g)?.length ?? 0) - (text.match(/}/g)?.length ?? 0);
      if (!atTop) return;
      const t = text.trim();
      const imp = /^import\s+([\w./]+)/.exec(t);
      if (imp) {
        imports.add(imp[1]);
        return;
      }
      for (const [kind, re, pick] of PATTERNS) {
        const m = re.exec(t);
        if (!m) continue;
        const [name, detail] = pick(m);
        declarations.push({ kind, name, detail, file: f.path, line: i + 1 });
        break;
      }
    });
  }
  return { package: packageOf(toml), imports: [...imports], declarations, files: files.map((f) => ({ path: f.path, lines: f.content.split('\n').length })) };
}
