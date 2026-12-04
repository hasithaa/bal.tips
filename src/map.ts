// The project map: what the project has and how a message goes through it,
// read from the source text. Top to bottom: the entry points (services and
// their resources, listeners, main), the module's functions in layers (each
// below what calls it), and the connections and modules they use, with an
// arrow for each call. Each box goes to its code.
import type { ProjectFile } from './examples';

export interface MapNode {
  id: string;
  kind: 'service' | 'resource' | 'main' | 'listener' | 'function' | 'client' | 'module';
  name: string;
  /** Under the name: a resource's method, a function's signature, a client's type. */
  detail: string;
  file: string;
  line: number;
  /** A service's resources. */
  parts?: MapNode[];
}

export interface ProjectMap {
  entries: MapNode[];
  /** The functions, a row per layer: each below the first thing that calls it. */
  layers: MapNode[][];
  uses: MapNode[];
  /** From a node (or a service's part) to a node, by id. */
  edges: [string, string][];
}

interface Body {
  node: MapNode;
  text: string;
}

const strip = (t: string) => t.replace(/\/\/.*$/gm, '').replace(/"(?:[^"\\]|\\.)*"/g, '""');

/** The text of the block that opens on line `i` (from its `{` to the matching `}`), and the line it ends on. */
function block(lines: string[], i: number): { text: string; end: number } {
  let depth = 0;
  let seen = false;
  const out: string[] = [];
  for (let k = i; k < lines.length; k++) {
    const l = strip(lines[k]);
    out.push(l);
    for (const ch of l) {
      if (ch === '{') {
        depth++;
        seen = true;
      } else if (ch === '}') depth--;
    }
    if (seen && depth <= 0) return { text: out.join('\n'), end: k };
  }
  return { text: out.join('\n'), end: lines.length - 1 };
}

export function projectMap(files: ProjectFile[]): ProjectMap {
  const entries: MapNode[] = [];
  const functions: Body[] = [];
  const bodies: Body[] = [];
  const clients: MapNode[] = [];
  const imports = new Map<string, string>();
  for (const f of files.filter((f) => f.path.endsWith('.bal'))) {
    const lines = f.content.split('\n');
    for (let i = 0; i < lines.length; i++) {
      const t = lines[i].trim();
      if (/^\s/.test(lines[i]) && !t.startsWith('}')) continue;
      let m: RegExpExecArray | null;
      if ((m = /^import\s+([\w.]+)\/([\w.]+)(?:\s+as\s+(\w+))?/.exec(t))) {
        imports.set(m[3] ?? m[2].split('.').pop()!, `${m[1]}/${m[2]}`);
      } else if ((m = /^(?:public\s+)?(?:isolated\s+)?function\s+(\w+)\s*(\([^)]*\))\s*(returns\s+[^{]+)?/.exec(t))) {
        const b = block(lines, i);
        const node: MapNode = { id: `fn:${m[1]}`, kind: m[1] === 'main' ? 'main' : 'function', name: m[1], detail: `${m[2]}${m[3] ? ' ' + m[3].trim() : ''}`, file: f.path, line: i + 1 };
        (m[1] === 'main' ? entries : []).push(node);
        if (m[1] === 'main') bodies.push({ node, text: b.text });
        else functions.push({ node, text: b.text });
        i = b.end;
      } else if ((m = /^(?:isolated\s+)?service\s+(?:[\w:]+\s+)?([^\s{]*)\s*on\s+([^{]+)/.exec(t))) {
        const b = block(lines, i);
        const svc: MapNode = { id: `svc:${i}:${f.path}`, kind: 'service', name: m[1] || '/', detail: `on ${m[2].trim()}`, file: f.path, line: i + 1, parts: [] };
        const inner = lines.slice(i, b.end + 1);
        for (let k = 1; k < inner.length; k++) {
          const r = /^\s*(?:isolated\s+)?(resource|remote)\s+function\s+([\w.]+)\s*(.*?)\s*\(/.exec(inner[k]);
          if (!r) continue;
          const rb = block(inner, k);
          const part: MapNode = { id: `${svc.id}:${k}`, kind: 'resource', name: r[1] === 'resource' ? `${r[2]} ${svc.name === '/' ? '' : svc.name}/${r[3] === '.' ? '' : r[3]}`.replace(/\/+/g, '/') : r[2], detail: r[1], file: f.path, line: i + k + 1 };
          svc.parts!.push(part);
          bodies.push({ node: part, text: rb.text });
          k = rb.end;
        }
        entries.push(svc);
        i = b.end;
      } else if ((m = /^(?:public\s+)?listener\s+([\w:]+)\s+(\w+)/.exec(t))) {
        entries.push({ id: `lsn:${m[2]}`, kind: 'listener', name: m[2], detail: m[1], file: f.path, line: i + 1 });
      } else if ((m = /^(?:public\s+)?(?:final\s+)?(?:isolated\s+)?([\w]+:\w*Client|client\s+object\s*\{[^}]*\})\s+(\w+)\s*=/.exec(t))) {
        clients.push({ id: `cl:${m[2]}`, kind: 'client', name: m[2], detail: m[1], file: f.path, line: i + 1 });
      }
    }
  }
  const names = new Map(functions.map((b) => [b.node.name, b]));
  const edges: [string, string][] = [];
  const usedModules = new Map<string, MapNode>();
  const callsOf = (b: Body) => {
    const out = new Set<string>();
    for (const m of b.text.matchAll(/(?<![\w.:>])(\w+)\s*\(/g)) if (names.has(m[1]) && m[1] !== b.node.name) out.add(`fn:${m[1]}`);
    for (const m of b.text.matchAll(/(?:self\.)?(\w+)\s*->/g)) if (clients.some((c) => c.name === m[1])) out.add(`cl:${m[1]}`);
    for (const m of b.text.matchAll(/(?<![\w.])(\w+):\w+\s*\(/g)) {
      const mod = imports.get(m[1]);
      if (!mod) continue;
      if (!usedModules.has(m[1])) usedModules.set(m[1], { id: `mod:${m[1]}`, kind: 'module', name: mod, detail: `${m[1]}:`, file: b.node.file, line: 1 });
      out.add(`mod:${m[1]}`);
    }
    return out;
  };
  for (const b of [...bodies, ...functions]) for (const to of callsOf(b)) edges.push([b.node.id, to]);
  // Layers: a function one below the deepest thing calling it, from the entry points (cycles cut).
  const depth = new Map<string, number>();
  const visit = (id: string, d: number, path: Set<string>) => {
    if (path.has(id) || (depth.get(id) ?? -1) >= d) return;
    depth.set(id, d);
    path.add(id);
    for (const [from, to] of edges) if (from === id && to.startsWith('fn:')) visit(to, d + 1, path);
    path.delete(id);
  };
  for (const b of bodies) for (const [from, to] of edges) if (from === b.node.id && to.startsWith('fn:')) visit(to, 0, new Set([from]));
  // Functions nothing calls: a last layer of their own (called from elsewhere, or not yet).
  const layers: MapNode[][] = [];
  for (const b of functions) {
    const d = depth.get(b.node.id) ?? -1;
    (layers[d < 0 ? 999 : d] ??= []).push(b.node);
  }
  return { entries, layers: layers.filter(Boolean), uses: [...clients, ...usedModules.values()], edges };
}
