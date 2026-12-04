// The project map as a full view (docs/design/editor/project-map.md in
// nbalc): swim lanes. Whoever calls in is above, the project's pool (entry
// points, then functions in call order, left to right) in the middle, and
// whoever it calls below, a lane each. Dashed arrows are messages across
// the project's edge, labelled with what they carry; solid ones are calls
// inside it. Every box goes to its code.
import { projectMap, type MapNode, type Participant } from './map';
import type { ProjectFile } from './examples';

const h = <K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.append(...kids);
  return el;
};

const NODE_ICONS: Record<MapNode['kind'], string> = { service: '⇄', resource: '·', main: '▶', listener: '◎', function: 'ƒ' };
const KIND: Record<Participant['kind'], { icon: string; name: string }> = {
  callers: { icon: '→', name: 'callers' },
  human: { icon: '☺', name: 'people' },
  agent: { icon: '✦', name: 'AI agent' },
  system: { icon: '▣', name: 'system' },
};

export function mapView(files: ProjectFile[], goTo: (file: string, line: number) => void): HTMLElement {
  const m = projectMap(files);
  const root = h('div', { class: 'mv' });
  const canvas = h('div', { class: 'mv-canvas' });
  root.append(canvas);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.classList.add('mv-edges');
  canvas.append(svg);

  const lane = (cls: string, title: string, sub: string, body: HTMLElement, icon?: string) =>
    h('section', { class: `mv-lane ${cls}` }, h('header', { class: 'mv-lane-head' }, h('span', { class: 'mv-lane-title' }, icon ? h('span', { class: 'mv-kind' }, icon) : '', title), h('span', { class: 'mv-lane-sub' }, sub)), body);

  const nodeBox = (n: MapNode): HTMLElement => {
    const box = h('button', { type: 'button', class: `mv-node ${n.kind}`, 'data-id': n.id, title: `${n.file}:${n.line}` },
      h('span', { class: 'mv-icon' }, NODE_ICONS[n.kind]),
      h('span', { class: 'mv-text' }, h('span', { class: 'mv-name' }, n.name), n.detail && n.kind !== 'service' ? h('span', { class: 'mv-detail' }, n.detail) : ''),
    );
    box.onclick = () => goTo(n.file, n.line);
    if (!n.parts?.length) return box;
    const parts = n.parts.map((p) => {
      const [method, ...rest] = p.name.split(' ');
      const b = h('button', { type: 'button', class: 'mv-part', 'data-id': p.id, title: `${p.file}:${p.line}` }, h('span', { class: 'mv-method' }, p.detail === 'remote' ? 'remote' : method), h('span', {}, p.detail === 'remote' ? p.name : rest.join(' ') || '/'));
      b.onclick = () => goTo(p.file, p.line);
      return b;
    });
    return h('div', { class: 'mv-service', 'data-group': n.id }, box, h('span', { class: 'mv-detail mv-on' }, n.detail), ...parts);
  };

  // In a participant's lane: how the project meets it (the connection: its variable and type; for callers, their protocol).
  const partyBox = (p: Participant): HTMLElement => {
    const name = p.kind === 'callers' ? (p.detail === 'Command line' ? 'nb run' : `${p.detail} request`) : p.id.startsWith('cl:') ? p.id.slice(3) : p.label;
    const detail = p.kind === 'callers' ? '' : p.detail;
    const box = h('button', { type: 'button', class: `mv-party ${p.kind}`, 'data-id': p.id, title: p.description ?? (p.file ? `${p.file}:${p.line}` : p.detail) },
      h('span', { class: 'mv-icon' }, KIND[p.kind].icon),
      h('span', { class: 'mv-text' }, h('span', { class: 'mv-name' }, name), detail ? h('span', { class: 'mv-detail' }, detail) : ''),
    );
    if (p.file) box.onclick = () => goTo(p.file!, p.line!);
    return box;
  };

  // Above: who calls in (one lane each).
  const ins = m.participants.filter((p) => p.side === 'in');
  const outs = m.participants.filter((p) => p.side === 'out');
  const placed: [HTMLElement, string][] = [];
  for (const p of ins) {
    const body = h('div', { class: 'mv-lane-body mv-free' });
    const box = partyBox(p);
    body.append(box);
    placed.push([box, p.id]);
    canvas.append(lane('in', p.label, p.detail, body));
  }
  // The project: entry points, then each layer of functions, left to right.
  const cols = h('div', { class: 'mv-lane-body mv-cols' });
  const column = (title: string, nodes: MapNode[]) => cols.append(h('div', { class: 'mv-col' }, h('div', { class: 'mv-col-title' }, title), ...nodes.map(nodeBox)));
  if (m.entries.length) column('Entry points', m.entries);
  m.layers.forEach((l, k) => column(k === 0 ? 'Functions' : '', l));
  if (!cols.childElementCount) cols.append(h('p', { class: 'muted' }, 'Nothing here yet: add a main function or a service.'));
  const pkg = /name\s*=\s*"([^"]*)"/.exec(files.find((f) => f.path === 'Ballerina.toml')?.content ?? '')?.[1] ?? 'This project';
  canvas.append(lane('pool', pkg, 'this project', cols));
  // Below: whom it calls, a lane each.
  for (const p of outs) {
    const body = h('div', { class: 'mv-lane-body mv-free' });
    const box = partyBox(p);
    body.append(box);
    placed.push([box, p.id]);
    canvas.append(lane(`out ${p.kind}`, p.label, p.description ? `${KIND[p.kind].name} · ${p.description}` : KIND[p.kind].name, body, KIND[p.kind].icon));
  }
  if (!m.participants.length && !m.entries.length) root.classList.add('empty');

  const el = (id: string) => canvas.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]`);
  const NS = 'http://www.w3.org/2000/svg';
  const R = 6;
  /** An orthogonal path through `pts`, its corners rounded. */
  const orth = (pts: [number, number][]) => {
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const [px, py] = pts[i - 1], [x, y] = pts[i], [nx, ny] = pts[i + 1];
      const r1 = Math.min(R, Math.hypot(x - px, y - py) / 2), r2 = Math.min(R, Math.hypot(nx - x, ny - y) / 2);
      const ax = x - Math.sign(x - px) * r1, ay = y - Math.sign(y - py) * r1;
      const bx = x + Math.sign(nx - x) * r2, by = y + Math.sign(ny - y) * r2;
      d += `L${ax} ${ay}Q${x} ${y} ${bx} ${by}`;
    }
    const [lx, ly] = pts[pts.length - 1];
    return d + `L${lx} ${ly}`;
  };
  const draw = () => {
    if (!canvas.isConnected) return observer.disconnect();
    const base = canvas.getBoundingClientRect();
    const box = (e: Element) => {
      const x = e.getBoundingClientRect();
      return { l: x.left - base.left, r: x.right - base.left, t: x.top - base.top, b: x.bottom - base.top, cx: x.left + x.width / 2 - base.left, cy: x.top + x.height / 2 - base.top };
    };
    // Messages run in the gaps: out of a column's right side down to a lane, into a column's left side from above.
    const channels = new Map<Element, number>();
    const channel = (node: Element, side: 'l' | 'r') => {
      const col = node.closest('.mv-col') ?? node;
      const key = col.querySelector(`.mv-col-title`) ?? col;
      const k = channels.get(key) ?? 0;
      channels.set(key, k + 1);
      const c = box(col);
      return side === 'r' ? c.r + 14 + k * 9 : c.l - 14 - k * 9;
    };
    const routes = m.flows.filter((f) => f.message).map((f) => {
      const inward = f.from.startsWith('in:');
      const node = el(inward ? f.to : f.from);
      return { f, inward, node, x: node ? channel(node, inward ? 'l' : 'r') : 0 };
    });
    // Each participant's box where its first message comes into its lane.
    for (const [b, id] of placed) {
      const r = routes.find((r) => (r.inward ? r.f.from : r.f.to) === id && r.node);
      const lanes = box(b.parentElement!);
      b.style.left = `${Math.max(0, (r ? r.x - (r.inward ? b.offsetWidth / 2 : 16) : 0) - lanes.l)}px`;
    }
    svg.setAttribute('width', String(canvas.scrollWidth));
    svg.setAttribute('height', String(canvas.scrollHeight));
    svg.innerHTML = '<defs><marker id="mv-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#64748b"/></marker></defs>';
    const add = (d: string, cls: string, label?: string, lx = 0, ly = 0) => {
      const path = document.createElementNS(NS, 'path');
      path.setAttribute('d', d);
      path.setAttribute('class', cls);
      path.setAttribute('marker-end', 'url(#mv-arrow)');
      svg.appendChild(path);
      if (!label) return;
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('x', String(lx));
      t.setAttribute('y', String(ly));
      t.setAttribute('class', 'mv-label');
      t.textContent = label.length > 34 ? label.slice(0, 33) + '…' : label;
      svg.appendChild(t);
    };
    for (const { f, inward, node, x } of routes) {
      const other = el(inward ? f.from : f.to);
      if (!node || !other) continue;
      const N = box(node), P = box(other);
      if (inward) {
        // Down from the caller, then right into the entry point.
        add(orth([[x, P.b], [x, N.cy], [N.l - 2, N.cy]]), 'mv-edge message', f.label, x + 5, P.b + 14);
      } else {
        // Out of the node's right side, along the gap, down into the participant (from its side when the gap misses it).
        const lane = other.closest('.mv-lane')!;
        const top = box(lane).t;
        const pts: [number, number][] = x >= P.l + 4 && x <= P.r - 4 ? [[N.r, N.cy], [x, N.cy], [x, P.t - 2]] : [[N.r, N.cy], [x, N.cy], [x, P.cy], [x < P.l ? P.l - 2 : P.r + 2, P.cy]];
        add(orth(pts), 'mv-edge message', f.label, x + 5, top + 14);
      }
    }
    // Calls inside the project: left to right, or round the right side back.
    for (const f of m.flows.filter((f) => !f.message)) {
      const a = el(f.from), b = el(f.to);
      if (!a || !b) continue;
      const A = box(a), B = box(b);
      const d = B.l > A.r ? `M${A.r} ${A.cy}C${(A.r + B.l) / 2} ${A.cy} ${(A.r + B.l) / 2} ${B.cy} ${B.l - 2} ${B.cy}` : `M${A.r} ${A.cy}C${A.r + 40} ${A.cy} ${B.r + 40} ${B.cy} ${B.r + 2} ${B.cy}`;
      add(d, 'mv-edge');
    }
  };
  const observer = new ResizeObserver(() => requestAnimationFrame(draw));
  requestAnimationFrame(() => {
    observer.observe(canvas);
    draw();
  });
  return root;
}
