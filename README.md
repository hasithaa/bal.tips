# bal.tips: Ballerina by example, in a live editor

The site is a full-window editor for Ballerina projects, kept in the
reader's browser (local storage). Each example is a scaffold in
`examples/<id>/`; opening one starts a new project from it:

- `README.md`: the title (`# …`), a one-line summary, the explanation, and an
  `## Output` section whose code block is what a run prints;
- `Ballerina.toml`: the package, with `distribution = "nbalc-preview-<nbalc commit>"`
  (`npm run sync` keeps it at the editor's nbalc commit);
- `main.bal` (or `service.bal`) and any other files.

`examples/index.json` lists them by category, in order. Opening a project
shows `main.bal` with its README at the right, or with the project map when
it has no README: its entry points (services and their resources, listeners,
`main`), its functions in layers by who calls whom, and the connections and
modules they use, each box going to its code. Project map shows it any time.
New project starts a blank one. Run runs `main` and, when the README has an
`## Output` section, says whether the output matches it.

The statement palette's "Generate with AI" runs nbalc's in-browser agent: a
worker (`public/nbalc/nbalc-agent-worker.js`) with a small model (Qwen3.5 2B on
WebGPU through WebLLM, about 1.1 GB, downloaded on first use and kept by the
browser) and the engine. Nothing is downloaded until it is first asked.

The editor and the engine wasm come from nbalc and are committed in
`public/nbalc/` (`VERSION` holds the nbalc commit). To update them, build
nbalc's engine wasm (`scripts/build-engine-wasm.sh --site`) and install its
editor (`npm ci` in `editor/`), then:

```sh
npm install
NBALC=/path/to/nbalc npm run sync   # rebuilds the editor bundle, copies it and the wasm
npm run dev                          # or: npm run build && npm run preview
```

`.github/workflows/gh-pages.yml` builds this site and publishes it as the
whole of https://hasithaa.github.io/bal.tips/ on pushes to `main`.

The earlier Hugo site is on the `oldmain` branch.
