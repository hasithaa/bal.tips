// The project map's model (docs/design/editor/project-map.md in nbalc), read
// from the source text until the engine's `project.map` exists: the
// participants (who calls in, whom the project calls), the project's own
// nodes (entry points, then functions in call order) and the flows between
// them (calls inside the project; messages, with what they carry, across).
import type { ProjectFile } from './examples';

export type ParticipantKind = 'callers' | 'human' | 'agent' | 'system';

export interface Participant {
  id: string;
  kind: ParticipantKind;
  /** Above the project (it calls in) or below (the project calls it). */
  side: 'in' | 'out';
  label: string;
  /** Under the label: the connection's type, the listener's protocol. */
  detail: string;
  /** The doc comment of its declaration. */
  description?: string;
  file?: string;
  line?: number;
}

export interface MapNode {
  id: string;
  kind: 'service' | 'resource' | 'main' | 'listener' | 'function';
  name: string;
  /** Under the name: a resource's method, a function's signature. */
  detail: string;
  file: string;
  line: number;
  /** A service's resources. */
  parts?: MapNode[];
}

export interface Flow {
  from: string;
  to: string;
  /** Across the project's edge (dashed), or a call inside it. */
  message: boolean;
  /** What it carries, or the operation. */
  label?: string;
}

export interface ProjectMap {
  participants: Participant[];
  entries: MapNode[];
  /** The functions, a column per layer: each after the first thing that calls it. */
  layers: MapNode[][];
  flows: Flow[];
}

interface Body {
  node: MapNode;
  text: string;
}

const strip = (t: string) => t.replace(/\/\/.*$/gm, '').replace(/"(?:[^"\\]|\\.)*"/g, (s) => (s.length > 40 ? '""' : s));

/** The text of the block that opens on line `i` (from its `{` to the matching `}`), and the line it ends on. */
function block(lines: string[], i: number): { text: string; end: number } {
  let depth = 0;
  let seen = false;
  const out: string[] = [];
  for (let k = i; k < lines.length; k++) {
    const l = lines[k].replace(/\/\/.*$/, '').replace(/"(?:[^"\\]|\\.)*"/g, '""');
    out.push(strip(lines[k]));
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

/** The `@display` label and the doc comment just above line `i`. */
function annotations(lines: string[], i: number): { label?: string; description?: string } {
  const out: { label?: string; description?: string } = {};
  const doc: string[] = [];
  for (let k = i - 1; k >= 0; k--) {
    const t = lines[k].trim();
    const d = /^@display\s*\{([^}]*)\}/.exec(t);
    if (d) out.label = /label\s*:\s*"([^"]*)"/.exec(d[1])?.[1];
    else if (t.startsWith('#')) doc.unshift(t.replace(/^#\s?/, ''));
    else if (!t.startsWith('@')) break;
  }
  if (doc.length) out.description = doc.filter((l) => !l.startsWith('+')).join(' ').trim();
  return out;
}

/** Who answers a connection, by its module (the connector dictionary of the flow rail, in short). */
function kindOf(module: string): ParticipantKind {
  if (/(^|\/)(ai|openai|anthropic|azure\.openai|mistral|ollama)(\.|$)/.test(module) || /ballerinax\/ai\./.test(module)) return 'agent';
  if (/(^|\/)(email|slack|twilio|googleapis\.gmail|microsoft\.teams|discord)(\.|$)/.test(module)) return 'human';
  return 'system';
}

const PROTOCOLS: Record<string, string> = { http: 'HTTP', graphql: 'GraphQL', grpc: 'gRPC', websocket: 'WebSocket', kafka: 'Kafka', rabbitmq: 'RabbitMQ', tcp: 'TCP', udp: 'UDP', task: 'Schedule', ftp: 'FTP', mqtt: 'MQTT' };

/** A resource's payload: the type of its first parameter that is not the caller, the request or headers. */
function payload(params: string): string | undefined {
  for (const p of params.split(',')) {
    const t = p.replace(/@\w+(:\w+)?(\s*\{[^}]*\})?/g, '').trim().split(/\s+/)[0];
    if (t && !/^(http:Caller|http:Request|http:Headers|map<string>)$/.test(t)) return t;
  }
  return undefined;
}

export function projectMap(files: ProjectFile[]): ProjectMap {
  const participants: Participant[] = [];
  const entries: MapNode[] = [];
  const functions: Body[] = [];
  const bodies: Body[] = [];
  const flows: Flow[] = [];
  const imports = new Map<string, string>();
  const clients = new Map<string, Participant>();
  const callers = (protocol: string, to: string, label?: string) => {
    const id = `in:${protocol}`;
    if (!participants.some((p) => p.id === id)) participants.push({ id, kind: 'callers', side: 'in', label: 'Callers', detail: protocol });
    flows.push({ from: id, to, message: true, label });
  };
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
        if (m[1] === 'main') {
          entries.push(node);
          bodies.push({ node, text: b.text });
          callers('Command line', node.id, 'run');
        } else functions.push({ node, text: b.text });
        i = b.end;
      } else if ((m = /^(?:isolated\s+)?service\s+(?:[\w:]+\s+)?([^\s{]*)\s*on\s+([^{]+)/.exec(t))) {
        const b = block(lines, i);
        const on = m[2].trim();
        const protocol = PROTOCOLS[/(\w+):\w*Listener/.exec(on)?.[1] ?? ''] ?? (/(\w+):/.exec(on)?.[1] ?? on);
        const svc: MapNode = { id: `svc:${i}:${f.path}`, kind: 'service', name: annotations(lines, i).label ?? (m[1] || '/'), detail: `on ${on}`, file: f.path, line: i + 1, parts: [] };
        const inner = lines.slice(i, b.end + 1);
        for (let k = 1; k < inner.length; k++) {
          const r = /^\s*(?:isolated\s+)?(resource|remote)\s+function\s+([\w.]+)\s*(.*?)\s*\(([^)]*)\)/.exec(inner[k]);
          if (!r) continue;
          const rb = block(inner, k);
          const path = `${m[1] === '/' || !m[1] ? '' : m[1]}/${r[3] === '.' ? '' : r[3]}`.replace(/\/+/g, '/');
          const part: MapNode = { id: `${svc.id}:${k}`, kind: 'resource', name: r[1] === 'resource' ? `${r[2]} ${path}` : r[2], detail: r[1], file: f.path, line: i + k + 1 };
          svc.parts!.push(part);
          bodies.push({ node: part, text: rb.text });
          callers(protocol, part.id, payload(r[4]));
          k = rb.end;
        }
        if (!svc.parts!.length) callers(protocol, svc.id);
        entries.push(svc);
        i = b.end;
      } else if ((m = /^(?:public\s+)?listener\s+([\w:]+)\s+(\w+)/.exec(t))) {
        entries.push({ id: `lsn:${m[2]}`, kind: 'listener', name: m[2], detail: m[1], file: f.path, line: i + 1 });
      } else if ((m = /^(?:public\s+)?(?:final\s+)?(?:isolated\s+)?((\w+):\w*(?:Client|Agent|Provider))\s+(\w+)\s*=/.exec(t))) {
        const module = imports.get(m[2]) ?? m[2];
        const a = annotations(lines, i);
        const p: Participant = { id: `cl:${m[3]}`, kind: kindOf(module), side: 'out', label: a.label ?? m[3], detail: m[1], description: a.description, file: f.path, line: i + 1 };
        clients.set(m[3], p);
        participants.push(p);
      }
    }
  }
  const names = new Set(functions.map((b) => b.node.name));
  const console: Participant = { id: 'out:console', kind: 'system', side: 'out', label: 'Console', detail: 'ballerina/io' };
  for (const b of [...bodies, ...functions]) {
    const calls = new Set<string>();
    for (const m of b.text.matchAll(/(?<![\w.:>])(\w+)\s*\(/g)) if (names.has(m[1]) && m[1] !== b.node.name) calls.add(`fn:${m[1]}`);
    for (const to of calls) flows.push({ from: b.node.id, to, message: false });
    // A connection's operations: `c->get("/path")`, `c->/path.get()`, `c->op(…)`.
    const ops = new Map<string, Set<string>>();
    for (const m of b.text.matchAll(/(?:self\.)?(\w+)\s*->\s*(?:([\w/.\[\]]+?)\.(\w+)\s*\(|(\w+)\s*\(\s*(?:"([^"]*)")?)/g)) {
      if (!clients.has(m[1])) continue;
      const op = m[3] ? `${m[3]} ${m[2].startsWith('/') ? m[2] : '/' + m[2]}` : `${m[4]}${m[5] ? ' ' + m[5] : ''}`;
      (ops.get(m[1]) ?? ops.set(m[1], new Set()).get(m[1])!).add(op);
    }
    // An agent's or a model's methods: `support.run(…)`.
    for (const m of b.text.matchAll(/(?<![\w.])(\w+)\.(\w+)\s*\(/g)) {
      if (clients.get(m[1])?.kind !== 'agent') continue;
      (ops.get(m[1]) ?? ops.set(m[1], new Set()).get(m[1])!).add(m[2]);
    }
    for (const [c, set] of ops) flows.push({ from: b.node.id, to: `cl:${c}`, message: true, label: [...set].join(', ') });
    const io = [...b.text.matchAll(/(?<![\w.])(\w+):(print|println|fprint|fprintln)\s*\(/g)].filter((m) => imports.get(m[1]) === 'ballerina/io');
    if (io.length) {
      if (!participants.includes(console)) participants.push(console);
      flows.push({ from: b.node.id, to: console.id, message: true, label: 'text' });
    }
  }
  // Layers: a function one after the deepest thing calling it, from the entry points (cycles cut).
  const depth = new Map<string, number>();
  const visit = (id: string, d: number, path: Set<string>) => {
    if (path.has(id) || (depth.get(id) ?? -1) >= d) return;
    depth.set(id, d);
    path.add(id);
    for (const fl of flows) if (fl.from === id && fl.to.startsWith('fn:')) visit(fl.to, d + 1, path);
    path.delete(id);
  };
  for (const b of bodies) for (const fl of flows) if (fl.from === b.node.id && fl.to.startsWith('fn:')) visit(fl.to, 0, new Set([fl.from]));
  // Functions nothing calls: a last column of their own.
  const layers: MapNode[][] = [];
  for (const b of functions) {
    const d = depth.get(b.node.id) ?? -1;
    (layers[d < 0 ? 999 : d] ??= []).push(b.node);
  }
  return { participants, entries, layers: layers.filter(Boolean), flows };
}
