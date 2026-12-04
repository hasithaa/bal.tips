// bal.tips: the examples (left), the open example or project with its notes,
// the editor and its output (right). Routes: #/example/<id>, #/project/<id>.
import './style.css';
import { categories, exampleById, examples, type Example, type ExampleFile } from './examples';
import * as store from './store';

/** nbalc's `mountEditor` (public/nbalc/nbalc-editor.js, from `npm run sync`). */
interface EditorHandle {
  setFiles(files: ExampleFile[]): void;
  run(): Promise<{ output: string; error: string | null; loadError?: string }>;
}
type Mount = (el: HTMLElement, o: { files: ExampleFile[]; engineBase?: string; onChange?(files: ExampleFile[]): void }) => EditorHandle;

const BLANK: ExampleFile[] = [{ path: 'main.bal', content: 'import ballerina/io;\n\npublic function main() {\n    io:println("Hello from my project");\n}\n' }];

type Route = { kind: 'example'; example: Example } | { kind: 'project'; project: store.Project };

const h = <K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.append(...kids);
  return el;
};

/** A note's markdown: `code`, **bold**, [text](url). */
function inline(md: string): DocumentFragment {
  const frag = document.createDocumentFragment();
  const re = /`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  for (const m of md.matchAll(re)) {
    frag.append(md.slice(last, m.index));
    if (m[1]) frag.append(h('code', {}, m[1]));
    else if (m[2]) frag.append(h('strong', {}, m[2]));
    else frag.append(h('a', { href: m[4], target: '_blank', rel: 'noopener' }, m[3]));
    last = (m.index ?? 0) + m[0].length;
  }
  frag.append(md.slice(last));
  return frag;
}

const same = (a: ExampleFile[], b: ExampleFile[]) => a.length === b.length && a.every((f, i) => f.path === b[i].path && f.content === b[i].content);

// ── The page ───────────────────────────────────────────────────────────────

const search = h('input', { type: 'search', placeholder: 'Search examples', 'aria-label': 'Search examples' });
const nav = h('nav', { class: 'list', 'aria-label': 'Examples' });
const mine = h('nav', { class: 'list', 'aria-label': 'My projects' });
const crumb = h('div', { class: 'crumb' });
const title = h('h1');
const summary = h('p', { class: 'summary' });
const notes = h('div', { class: 'notes' });
const state = h('span', { class: 'state', 'aria-live': 'polite' });
const runButton = h('button', { class: 'btn primary', type: 'button', title: 'Run main (Ctrl/Cmd+Enter)' }, '▶ Run');
const resetButton = h('button', { class: 'btn', type: 'button' }, 'Reset to example');
const renameButton = h('button', { class: 'btn', type: 'button' }, 'Rename');
const deleteButton = h('button', { class: 'btn danger', type: 'button' }, 'Delete');
const editorBox = h('div', { class: 'editor' });
const outHead = h('div', { class: 'out-head' }, 'Output');
const out = h('pre', { class: 'out', 'aria-live': 'polite' });
const newButton = h('button', { class: 'btn', type: 'button' }, '+ New project');

document.getElementById('app')!.append(
  h('header', { class: 'top' },
    h('a', { class: 'brand', href: '#/' }, 'bal', h('span', {}, '.tips')),
    h('span', { class: 'tag' }, 'Ballerina by example, in a live editor'),
    h('div', { class: 'grow' }),
    newButton,
  ),
  h('div', { class: 'layout' },
    h('aside', { class: 'side' }, search, nav, h('h2', {}, 'My projects'), mine),
    h('main', { class: 'main' },
      h('section', { class: 'intro' }, crumb, title, summary, notes),
      h('div', { class: 'bar' }, state, h('div', { class: 'grow' }), resetButton, renameButton, deleteButton, runButton),
      editorBox,
      h('section', { class: 'output' }, outHead, out),
    ),
  ),
);

// ── State ──────────────────────────────────────────────────────────────────

let route: Route | null = null;
/** The files shown, as last loaded or saved (an edit that changes nothing is not saved). */
let shown: ExampleFile[] = [];
let editor: EditorHandle | null = null;

function parse(): Route {
  const [, kind, id] = location.hash.split('/');
  if (kind === 'project') {
    const project = store.projectById(id ?? '');
    if (project) return { kind: 'project', project };
  }
  return { kind: 'example', example: exampleById(id ?? '') ?? examples[0] };
}

function files(r: Route): ExampleFile[] {
  if (r.kind === 'project') return r.project.files;
  return store.copyOf(r.example.id)?.files ?? r.example.files;
}

function edited(next: ExampleFile[]): void {
  if (!route || same(next, shown)) return;
  shown = next;
  if (route.kind === 'project') {
    route.project.files = next;
    store.save(route.project);
  } else {
    const copy = store.copyOf(route.example.id);
    if (copy) {
      copy.files = next;
      store.save(copy);
    } else store.newProject(route.example.title, next, route.example.id);
  }
  status();
  renderNav();
  renderMine();
}

function status(): void {
  if (!route) return;
  const r = route;
  const copy = r.kind === 'example' ? store.copyOf(r.example.id) : null;
  state.textContent = r.kind === 'project' ? `Your project · saved in this browser` : copy ? 'Your copy · saved in this browser' : 'The example · edits make your own copy';
  resetButton.hidden = !(r.kind === 'example' && copy);
  renameButton.hidden = deleteButton.hidden = r.kind !== 'project';
}

function expected(ex?: Example): void {
  outHead.textContent = 'Output';
  out.className = 'out';
  out.textContent = ex?.output ? ex.output : 'Press Run to run main.';
  if (ex?.output) {
    outHead.textContent = 'Expected output';
  }
}

function show(): void {
  route = parse();
  const r = route;
  const ex = r.kind === 'example' ? r.example : r.project.example ? exampleById(r.project.example) : undefined;
  crumb.textContent = r.kind === 'example' ? r.example.category : 'My project';
  title.textContent = r.kind === 'example' ? r.example.title : r.project.name;
  summary.textContent = r.kind === 'example' ? r.example.summary : ex ? `From the example ${ex.title}.` : '';
  notes.replaceChildren(...(r.kind === 'example' ? r.example.notes.map((n) => h('p', {}, inline(n))) : []));
  document.title = `${title.textContent} · bal.tips`;
  shown = files(r);
  editor?.setFiles(shown);
  expected(r.kind === 'example' ? r.example : undefined);
  status();
  renderNav();
  renderMine();
}

// ── Lists ──────────────────────────────────────────────────────────────────

function renderNav(): void {
  const q = search.value.trim().toLowerCase();
  const current = route?.kind === 'example' ? route.example.id : null;
  nav.replaceChildren();
  for (const c of categories()) {
    const items = examples.filter((e) => e.category === c && (!q || `${e.title} ${e.summary}`.toLowerCase().includes(q)));
    if (!items.length) continue;
    nav.append(h('h2', {}, c));
    for (const e of items) {
      const a = h('a', { href: `#/example/${e.id}`, title: e.summary }, e.title);
      if (e.id === current) a.setAttribute('aria-current', 'page');
      if (store.copyOf(e.id)) a.append(h('span', { class: 'dot', title: 'You changed it' }));
      nav.append(a);
    }
  }
  if (!nav.childElementCount) nav.append(h('p', { class: 'empty' }, 'No example matches.'));
}

function renderMine(): void {
  const current = route?.kind === 'project' ? route.project.id : null;
  const own = store.projects().filter((p) => !p.example);
  mine.replaceChildren(
    ...own.map((p) => {
      const a = h('a', { href: `#/project/${p.id}` }, p.name);
      if (p.id === current) a.setAttribute('aria-current', 'page');
      return a;
    }),
  );
  if (!own.length) mine.append(h('p', { class: 'empty' }, 'New project starts one; changed examples are marked •.'));
}

// ── Actions ────────────────────────────────────────────────────────────────

async function run(): Promise<void> {
  if (!editor) return;
  runButton.disabled = true;
  outHead.textContent = 'Output';
  out.className = 'out running';
  out.textContent = 'Compiling and running…';
  const r = await editor.run();
  out.className = r.error || r.loadError ? 'out failed' : 'out';
  out.textContent = r.loadError ?? (r.error ? `${r.output}${r.output ? '\n' : ''}error: ${r.error}` : r.output || '(no output)');
  runButton.disabled = false;
}

runButton.onclick = () => void run();
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
    e.preventDefault();
    void run();
  }
});
resetButton.onclick = () => {
  if (route?.kind !== 'example') return;
  const copy = store.copyOf(route.example.id);
  if (copy && confirm(`Put back the example ${route.example.title}? Your changes to it are lost.`)) {
    store.remove(copy.id);
    show();
  }
};
newButton.onclick = () => {
  const name = prompt('Name of the new project', 'My project')?.trim();
  if (!name) return;
  const p = store.newProject(name, structuredClone(BLANK));
  location.hash = `#/project/${p.id}`;
};
renameButton.onclick = () => {
  if (route?.kind !== 'project') return;
  const name = prompt('New name', route.project.name)?.trim();
  if (!name) return;
  route.project.name = name;
  store.save(route.project);
  show();
};
deleteButton.onclick = () => {
  if (route?.kind !== 'project' || !confirm(`Delete ${route.project.name}? It cannot be brought back.`)) return;
  store.remove(route.project.id);
  location.hash = '#/';
};
search.oninput = renderNav;
window.addEventListener('hashchange', show);

// ── The editor ─────────────────────────────────────────────────────────────

show();
const base = new URL('./nbalc/', document.baseURI).href;
import(/* @vite-ignore */ base + 'nbalc-editor.js').then(
  (m: { mountEditor: Mount }) => {
    editor = m.mountEditor(editorBox, { files: shown, engineBase: base + 'nb-engine/', onChange: edited });
  },
  () => {
    editorBox.append(h('p', { class: 'empty' }, 'The editor did not load (run `npm run sync` to copy it from nbalc).'));
  },
);
