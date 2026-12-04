// bal.tips: a full-window editor for Ballerina projects kept in this browser.
// Each example is a scaffold (README.md, Ballerina.toml, main.bal…): opening
// one starts a new project from it. A project shows its main.bal (or
// service.bal), with its README at the right, or the project map when it has
// none (Project map shows it any time). The explorer (left) has the project's
// files and the projects; Examples (right) starts one from an example.
// Routes: #/example/<id> (makes the project, then goes to it), #/project/<id>.
import './style.css';
import { categories, exampleById, examples, fileOrder, type Example, type ProjectFile } from './examples';
import { outputOf, render, titleOf } from './markdown';
import { projectMap, type MapNode } from './map';
import { overview } from './overview';
import * as store from './store';

/** nbalc's `mountEditor` (public/nbalc/nbalc-editor.js, from `npm run sync`). */
interface EditorHandle {
  setFiles(files: ProjectFile[], active?: string): void;
  goTo(path: string, line: number): void;
  run(): Promise<{ output: string; error: string | null; loadError?: string }>;
}
type Mount = (el: HTMLElement, o: { files: ProjectFile[]; active?: string; engineBase?: string; onChange?(files: ProjectFile[]): void; agent?: unknown }) => EditorHandle;
/** nbalc's in-browser AI agent for the palette's Generate with AI: a worker with a small model (downloaded on first use) and the engine. */
type CreateAgent = (o: { worker: string; engineBase: string; model: { webllm: string } }) => unknown;

/** The nbalc commit the editor was built from (public/nbalc/VERSION): a new project's distribution. */
let NBALC = '';

function blank(name: string): ProjectFile[] {
  const pkg = name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'project';
  return [
    { path: 'Ballerina.toml', content: `[package]\norg = "me"\nname = "${/^[a-z]/.test(pkg) ? pkg : 'p_' + pkg}"\nversion = "0.1.0"\ndistribution = "nbalc-preview${NBALC ? '-' + NBALC : ''}"\n` },
    { path: 'main.bal', content: 'import ballerina/io;\n\npublic function main() {\n    io:println("Hello from my project");\n}\n' },
  ];
}

/** What the pane beside the code shows. */
type Side = { kind: 'readme'; editing: boolean } | { kind: 'overview' } | { kind: 'file'; path: string } | null;

const h = <K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.append(...kids);
  return el;
};
const button = (text: string, cls = 'btn', title = '') => h('button', { class: cls, type: 'button', ...(title ? { title } : {}) }, text);
const isBal = (p: string) => p.endsWith('.bal');
const same = (a: ProjectFile[], b: ProjectFile[]) => a.length === b.length && a.every((f, i) => f.path === b[i].path && f.content === b[i].content);

// ── The page ───────────────────────────────────────────────────────────────

const projectTitle = h('span', { class: 'project-title' });
const state = h('span', { class: 'state', 'aria-live': 'polite' });
const aboutButton = button('Project map', 'btn', 'The project at a glance: its entry points, functions and what they use; each goes to its code');
const examplesButton = button('Examples', 'btn', 'Load an example');
const newButton = button('+ New project');
const runButton = button('▶ Run', 'btn primary', 'Run main (Ctrl/Cmd+Enter)');

const fileList = h('nav', { class: 'files', 'aria-label': 'Files' });
const addFileButton = button('+ File', 'btn small');
const renameButton = button('Rename', 'btn small');
const deleteButton = button('Delete', 'btn small danger');
const mine = h('nav', { class: 'list', 'aria-label': 'My projects' });

const sideHead = h('div', { class: 'pane-head' });
const sideBody = h('div', { class: 'pane-body' });
const sidePane = h('section', { class: 'side-pane' }, sideHead, sideBody);
const codeHead = h('div', { class: 'pane-head' });
const editorBox = h('div', { class: 'editor' });
const codePane = h('section', { class: 'code-pane' }, codeHead, editorBox);
const split = h('div', { class: 'split' }, codePane, sidePane);
const outHead = h('div', { class: 'pane-head' });
const out = h('pre', { class: 'out', 'aria-live': 'polite' });

const search = h('input', { type: 'search', placeholder: 'Search examples', 'aria-label': 'Search examples' });
const exampleList = h('nav', { class: 'list', 'aria-label': 'Examples' });
const drawer = h('aside', { class: 'drawer', hidden: '' }, h('div', { class: 'pane-head' }, h('span', {}, 'Examples'), h('span', { class: 'grow' }), closeButton(() => toggleDrawer(false), 'Close the examples')), h('div', { class: 'drawer-body' }, h('p', { class: 'empty' }, 'Opening an example starts a new project from it.'), search, exampleList));

function closeButton(onclick: () => void, label: string): HTMLButtonElement {
  const b = h('button', { class: 'x', type: 'button', 'aria-label': label, title: label }, '×');
  b.onclick = onclick;
  return b;
}

document.getElementById('app')!.append(
  h('header', { class: 'top' },
    h('a', { class: 'brand', href: '#/', title: 'bal.tips: Ballerina by example' }, 'bal', h('span', {}, '.tips')),
    projectTitle,
    state,
    h('div', { class: 'grow' }),
    aboutButton,
    examplesButton,
    newButton,
    runButton,
  ),
  h('div', { class: 'work' },
    h('aside', { class: 'explorer' },
      h('div', { class: 'section-head' }, h('h2', {}, 'Project'), h('span', { class: 'grow' }), addFileButton),
      fileList,
      h('div', { class: 'actions' }, renameButton, deleteButton),
      h('div', { class: 'section-head' }, h('h2', {}, 'My projects')),
      mine,
    ),
    h('main', { class: 'center' }, split, h('section', { class: 'output' }, outHead, out)),
    drawer,
  ),
);

// ── State ──────────────────────────────────────────────────────────────────

let route: store.Project | null = null;
/** The open project's files, as last loaded or saved. */
let files: ProjectFile[] = [];
/** The .bal file in the editor. */
let codePath = '';
let side: Side = null;
let editor: EditorHandle | null = null;

/** `title`, or `title (2)`, … : a name no project has. */
function freeName(title: string): string {
  const taken = new Set(store.projects().map((p) => p.name));
  let name = title;
  for (let k = 2; taken.has(name); k++) name = `${title} (${k})`;
  return name;
}

/** A new project from an example: its files as they are. */
function fromExample(e: Example): store.Project {
  return store.newProject(freeName(e.title), e.files.map((f) => ({ ...f })), e.id);
}

/** The project to open: the route's; an example's new project; else the last one, or one from the first example. */
function parse(): store.Project {
  const [, kind, id] = location.hash.split('/');
  let project = kind === 'project' ? store.projectById(id ?? '') : undefined;
  if (!project && kind === 'example') {
    const e = exampleById(id ?? '');
    if (e) project = fromExample(e);
  }
  project ??= store.projects()[0] ?? fromExample(examples[0]);
  const hash = `#/project/${project.id}`;
  if (location.hash !== hash) history.replaceState(null, '', hash);
  return project;
}

const bal = () => files.filter((f) => isBal(f.path));
const readme = () => files.find((f) => f.path === 'README.md');

/** Saves `next` as the open project's files. */
function save(next: ProjectFile[]): void {
  next = [...next].sort(fileOrder);
  if (!route || same(next, files)) return;
  files = next;
  route.files = next;
  store.save(route);
  renderFiles();
}

/** The editor's .bal files changed. */
function edited(next: ProjectFile[]): void {
  save([...files.filter((f) => !isBal(f.path)), ...next]);
}

function setFile(path: string, content: string): void {
  save(files.map((f) => (f.path === path ? { ...f, content } : f)));
}

// ── Rendering ──────────────────────────────────────────────────────────────

function renderHead(): void {
  if (!route) return;
  const from = route.example ? exampleById(route.example) : undefined;
  projectTitle.textContent = route.name;
  state.textContent = from ? `Saved in this browser · from the example ${from.title}` : 'Saved in this browser';
  document.title = `${route.name} · bal.tips`;
  aboutButton.classList.toggle('on', side?.kind === 'overview');
}

function renderFiles(): void {
  fileList.replaceChildren(
    ...files.map((f) => {
      const open = isBal(f.path) ? f.path === codePath : (f.path === 'README.md' && side?.kind === 'readme') || (side?.kind === 'file' && side.path === f.path);
      const a = h('button', { type: 'button', class: `file ${f.path.split('.').pop()}`, 'data-path': f.path, ...(open ? { 'aria-current': 'true' } : {}) }, h('span', { class: 'icon' }), h('span', { class: 'name' }, f.path));
      a.onclick = () => openFile(f.path);
      if (f.path !== 'Ballerina.toml' && !(isBal(f.path) && bal().length === 1)) {
        const del = closeButton(() => deleteFile(f.path), `Delete ${f.path}`);
        del.onclick = (e) => {
          e.stopPropagation();
          deleteFile(f.path);
        };
        a.append(del);
      }
      return a;
    }),
  );
  const current = route?.id ?? null;
  const own = store.projects();
  mine.replaceChildren(
    ...own.map((p) => {
      const a = h('a', { href: `#/project/${p.id}` }, p.name);
      if (p.id === current) a.setAttribute('aria-current', 'page');
      return a;
    }),
  );
}

function renderCodeHead(): void {
  codeHead.replaceChildren(h('span', { class: 'file-name' }, codePath));
}

function renderSide(): void {
  split.classList.toggle('single', !side);
  if (!side) return;
  sideBody.className = 'pane-body';
  if (side.kind === 'readme') {
    const r = readme();
    const s = side;
    const edit = button(s.editing ? 'Preview' : 'Edit', 'btn small');
    edit.onclick = () => {
      side = { kind: 'readme', editing: !s.editing };
      renderSide();
    };
    sideHead.replaceChildren(h('span', { class: 'file-name' }, 'README.md'), h('span', { class: 'grow' }), edit, closeButton(() => showSide(null), 'Close'));
    if (s.editing) sideBody.replaceChildren(textEditor('README.md', r?.content ?? ''));
    else {
      sideBody.classList.add('doc');
      sideBody.innerHTML = render(r?.content ?? '');
    }
  } else if (side.kind === 'overview') {
    sideHead.replaceChildren(h('span', { class: 'file-name' }, 'Project map'), h('span', { class: 'grow' }), closeButton(() => showSide(null), 'Close'));
    sideBody.classList.add('doc');
    sideBody.replaceChildren(...overviewView());
  } else {
    const path = side.path;
    sideHead.replaceChildren(h('span', { class: 'file-name' }, path), h('span', { class: 'grow' }), closeButton(() => showSide(null), 'Close'));
    sideBody.replaceChildren(textEditor(path, files.find((f) => f.path === path)?.content ?? ''));
  }
}

function textEditor(path: string, content: string): HTMLTextAreaElement {
  const t = h('textarea', { class: 'text', spellcheck: path.endsWith('.md') ? 'true' : 'false', 'aria-label': path });
  t.value = content;
  t.oninput = () => setFile(path, t.value);
  return t;
}

/** A box of the map: its icon, name and detail; a click goes to its code. */
function mapBox(n: MapNode): HTMLElement {
  const box = h('button', { type: 'button', class: `map-box ${n.kind}`, 'data-node': n.id, title: `${n.file}:${n.line}` },
    h('span', { class: 'map-icon' }, MAP_ICONS[n.kind]),
    h('span', { class: 'map-text' }, h('span', { class: 'map-name' }, n.name), n.detail ? h('span', { class: 'map-detail' }, n.detail) : ''),
  );
  box.onclick = () => goTo(n.file, n.line);
  if (!n.parts?.length) return box;
  const parts = n.parts.map((p) => {
    const b = h('button', { type: 'button', class: 'map-part', 'data-node': p.id, title: `${p.file}:${p.line}` }, h('span', { class: 'map-method' }, p.detail === 'remote' ? 'remote' : p.name.split(' ')[0]), h('span', {}, p.detail === 'remote' ? p.name : p.name.split(' ').slice(1).join(' ')));
    b.onclick = () => goTo(p.file, p.line);
    return b;
  });
  return h('div', { class: 'map-service', 'data-node': n.id }, box, h('div', { class: 'map-parts' }, ...parts));
}

const MAP_ICONS: Record<MapNode['kind'], string> = { service: '⇄', resource: '·', main: '▶', listener: '◎', function: 'ƒ', client: '⇢', module: '▣' };

function goTo(file: string, line: number): void {
  if (!isBal(file)) return openFile(file);
  if (file !== codePath) {
    codePath = file;
    renderCodeHead();
    renderFiles();
  }
  editor?.goTo(file, line);
}

/** The project map, then the package and the files. */
function overviewView(): Node[] {
  const m = projectMap(files);
  const o = overview(files);
  const nodes: Node[] = [];
  const r = readme();
  if (r) {
    const b = h('a', { href: '#' }, 'README.md');
    b.onclick = (e) => {
      e.preventDefault();
      showSide({ kind: 'readme', editing: false });
    };
    nodes.push(h('p', { class: 'muted' }, titleOf(r.content) ?? '', ' · ', b));
  }
  const map = h('div', { class: 'map' });
  const row = (title: string, boxes: MapNode[]) => (boxes.length ? map.append(h('div', { class: 'map-row' }, h('div', { class: 'map-row-title' }, title), h('div', { class: 'map-boxes' }, ...boxes.map(mapBox)))) : undefined);
  row('Entry points', m.entries);
  m.layers.forEach((l, k) => row(k === 0 ? 'Functions' : '', l));
  row('Uses', m.uses);
  if (!map.childElementCount) map.append(h('p', { class: 'muted' }, 'Nothing here yet: add a main function or a service.'));
  nodes.push(map);
  // The arrows, once the boxes are laid out (and again when the pane changes size).
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.classList.add('map-edges');
  map.prepend(svg);
  const draw = () => {
    if (!map.isConnected) return observer.disconnect();
    const base = map.getBoundingClientRect();
    svg.setAttribute('width', String(map.scrollWidth));
    svg.setAttribute('height', String(map.scrollHeight));
    const rect = (id: string) => map.querySelector<HTMLElement>(`[data-node="${CSS.escape(id)}"]:not(.map-service)`)?.getBoundingClientRect();
    svg.innerHTML = '<defs><marker id="map-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#94a3b8"/></marker></defs>';
    for (const [from, to] of m.edges) {
      const a = rect(from), b = rect(to);
      if (!a || !b) continue;
      const x1 = a.left + a.width / 2 - base.left, y1 = a.bottom - base.top;
      const x2 = b.left + b.width / 2 - base.left, y2 = b.top - base.top;
      // Downwards only: an arrow back up (a call into an earlier layer) curves round the side.
      const d = y2 > y1 ? `M${x1} ${y1}C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2 - 2}` : `M${a.right - base.left} ${a.top + a.height / 2 - base.top}C${a.right - base.left + 40} ${a.top - base.top} ${b.right - base.left + 40} ${b.bottom - base.top} ${b.right - base.left} ${b.top + b.height / 2 - base.top}`;
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      path.setAttribute('class', to.startsWith('mod:') ? 'map-edge module' : 'map-edge');
      path.setAttribute('marker-end', 'url(#map-arrow)');
      svg.appendChild(path);
    }
  };
  const observer = new ResizeObserver(() => requestAnimationFrame(draw));
  requestAnimationFrame(() => {
    observer.observe(map);
    draw();
  });
  const pkg = Object.entries(o.package);
  nodes.push(h('h3', {}, 'Package'));
  nodes.push(
    pkg.length
      ? h('dl', {}, ...pkg.flatMap(([k, v]) => [h('dt', {}, k), h('dd', {}, k === 'distribution' && v.startsWith('nbalc-preview') ? `${v} (the native Ballerina compiler, preview)` : v)]))
      : h('p', { class: 'muted' }, 'No Ballerina.toml.'),
  );
  const types = o.declarations.filter((d) => d.kind === 'type' || d.kind === 'configurable' || d.kind === 'constant');
  if (types.length) {
    nodes.push(
      h('h3', {}, 'Types and values'),
      h('div', { class: 'map-boxes' }, ...types.map((d) => mapBox({ id: `t:${d.name}`, kind: 'module', name: d.name, detail: `${d.kind} ${d.detail}`.trim(), file: d.file, line: d.line }))),
    );
  }
  return nodes;
}

function renderExamples(): void {
  const q = search.value.trim().toLowerCase();
  exampleList.replaceChildren();
  for (const c of categories()) {
    const items = examples.filter((e) => e.category === c && (!q || `${e.title} ${e.summary}`.toLowerCase().includes(q)));
    if (!items.length) continue;
    exampleList.append(h('h2', {}, c));
    for (const e of items) {
      const a = h('a', { href: `#/example/${e.id}` }, h('span', { class: 'title' }, e.title), h('span', { class: 'summary' }, e.summary));
      exampleList.append(a);
    }
  }
  if (!exampleList.childElementCount) exampleList.append(h('p', { class: 'empty' }, 'No example matches.'));
}

function expected(): void {
  const want = outputOf(readme()?.content ?? '');
  outHead.replaceChildren(h('span', {}, want ? 'Expected output' : 'Output'));
  out.className = 'out';
  out.textContent = want ?? 'Press Run to run main.';
}

// ── Actions ────────────────────────────────────────────────────────────────

function showSide(next: Side): void {
  side = next;
  renderSide();
  renderFiles();
  renderHead();
}

function openFile(path: string): void {
  if (isBal(path)) {
    if (path !== codePath) {
      codePath = path;
      editor?.setFiles(bal(), path);
      renderCodeHead();
    }
    renderFiles();
  } else if (path === 'README.md') showSide({ kind: 'readme', editing: false });
  else showSide({ kind: 'file', path });
}

function deleteFile(path: string): void {
  if (!confirm(`Delete ${path}?`)) return;
  save(files.filter((f) => f.path !== path));
  if (path === codePath) {
    codePath = bal()[0]?.path ?? '';
    editor?.setFiles(bal(), codePath);
    renderCodeHead();
  }
  if ((side?.kind === 'readme' && path === 'README.md') || (side?.kind === 'file' && side.path === path)) side = readme() ? { kind: 'readme', editing: false } : { kind: 'overview' };
  renderSide();
  renderFiles();
}

/** Opens the route: main.bal (or service.bal) beside the README, or beside the overview when there is none. */
function show(): void {
  route = parse();
  files = [...route.files].sort(fileOrder);
  const b = bal();
  codePath = (b.find((f) => f.path === 'main.bal') ?? b.find((f) => f.path === 'service.bal') ?? b[0])?.path ?? '';
  side = readme() ? { kind: 'readme', editing: false } : { kind: 'overview' };
  editor?.setFiles(b, codePath);
  localStorage.setItem('baltips.last', location.hash);
  renderHead();
  renderFiles();
  renderCodeHead();
  renderSide();
  renderExamples();
  expected();
}

function toggleDrawer(open = drawer.hidden): void {
  drawer.hidden = !open;
  examplesButton.classList.toggle('on', open);
  if (open) search.focus();
}

async function run(): Promise<void> {
  if (!editor) return;
  runButton.disabled = true;
  outHead.replaceChildren(h('span', {}, 'Output'));
  out.className = 'out running';
  out.textContent = 'Compiling and running…';
  const r = await editor.run();
  const text = r.loadError ?? (r.error ? `${r.output}${r.output ? '\n' : ''}error: ${r.error}` : r.output || '(no output)');
  out.className = r.error || r.loadError ? 'out failed' : 'out';
  out.textContent = text;
  const want = outputOf(readme()?.content ?? '');
  if (want !== undefined && !r.error && !r.loadError) outHead.append(h('span', { class: want.trim() === r.output.trim() ? 'match' : 'differs' }, want.trim() === r.output.trim() ? 'as expected' : 'differs from the README'));
  runButton.disabled = false;
}

runButton.onclick = () => void run();
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
    e.preventDefault();
    void run();
  } else if (e.key === 'Escape' && !drawer.hidden && drawer.contains(document.activeElement)) toggleDrawer(false);
});
aboutButton.onclick = () => showSide(side?.kind === 'overview' ? null : { kind: 'overview' });
examplesButton.onclick = () => toggleDrawer();
exampleList.onclick = (e) => {
  if ((e.target as HTMLElement).closest('a') && matchMedia('(max-width: 1100px)').matches) toggleDrawer(false);
};
newButton.onclick = () => {
  const name = prompt('Name of the new project', 'My project')?.trim();
  if (!name) return;
  const p = store.newProject(freeName(name), blank(name));
  location.hash = `#/project/${p.id}`;
};
renameButton.onclick = () => {
  if (!route) return;
  const name = prompt('New name', route.name)?.trim();
  if (!name) return;
  route.name = name;
  store.save(route);
  renderHead();
  renderFiles();
};
deleteButton.onclick = () => {
  if (!route || !confirm(`Delete ${route.name}? It cannot be brought back.`)) return;
  store.remove(route.id);
  location.hash = '#/';
};
addFileButton.onclick = () => {
  const path = prompt('File name (a .bal file, README.md, …)', bal().length ? 'utils.bal' : 'main.bal')?.trim();
  if (!path) return;
  if (!/^[\w.-]+$/.test(path)) return alert('A file name has letters, digits, _, - and dots.');
  if (files.some((f) => f.path === path)) return openFile(path);
  const content = path === 'README.md' ? `# ${projectTitle.textContent}\n\n` : '';
  save([...files, { path, content }]);
  if (isBal(path)) {
    codePath = path;
    editor?.setFiles(bal(), path);
    renderCodeHead();
    renderFiles();
  } else openFile(path);
};
search.oninput = renderExamples;
window.addEventListener('hashchange', show);

// ── The editor ─────────────────────────────────────────────────────────────

if (!location.hash || location.hash === '#/') {
  const last = localStorage.getItem('baltips.last');
  if (last?.startsWith('#/project/')) history.replaceState(null, '', last);
}
show();
const base = new URL('./nbalc/', document.baseURI).href;
fetch(base + 'VERSION').then((r) => (r.ok ? r.text() : '')).then((v) => (NBALC = v.trim().replace(/-dirty$/, '')), () => undefined);
import(/* @vite-ignore */ base + 'nbalc-editor.js').then(
  (m: { mountEditor: Mount; createWorkerAgentHost?: CreateAgent }) => {
    const engineBase = base + 'nb-engine/';
    const agent = m.createWorkerAgentHost?.({ worker: base + 'nbalc-agent-worker.js', engineBase, model: { webllm: 'Qwen3.5-2B-q4f16_1-MLC' } });
    editor = m.mountEditor(editorBox, { files: bal(), active: codePath, engineBase, onChange: edited, agent });
  },
  () => {
    editorBox.append(h('p', { class: 'empty' }, 'The editor did not load (run `npm run sync` to copy it from nbalc).'));
  },
);
