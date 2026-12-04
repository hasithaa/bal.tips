# bal.tips: Ballerina by example, in a live editor

Each example is a folder in `examples/<id>/`: `main.bal` (and any other `.bal`
files) and `example.json` (`title`, `category`, `order`, `summary`, `notes`,
`output`). The list picks it up on its own. A reader's edits are kept in their
browser's local storage, as their own copy of the example or as a project.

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
