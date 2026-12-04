# bal.tips: Ballerina by example, in a live editor

The site is a full-window editor for Ballerina projects, kept in the
reader's browser (local storage). Each example is a project in
`examples/<id>/`:

- `README.md`: the title (`# …`), a one-line summary, the explanation, and an
  `## Output` section whose code block is what a run prints;
- `Ballerina.toml`: the package, with `distribution = "nbalc-preview-<nbalc commit>"`
  (`npm run sync` keeps it at the editor's nbalc commit);
- `main.bal` (or `service.bal`) and any other files.

`examples/index.json` lists them by category, in order. Opening a project
shows `main.bal` beside its README, or beside an overview of the project (its
package, imports, functions, services, types) when it has no README; About
this project shows the overview. Editing an example makes the reader's own
copy; New project starts a blank one.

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
