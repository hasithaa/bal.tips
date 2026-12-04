#!/usr/bin/env bash
# Copies the editor (nbalc's editor/web-app embed build) and the engine in the
# browser (docs/assets/nb-engine) into public/nbalc/, which is committed: the
# site is built and deployed without nbalc.
#   NBALC=/path/to/nbalc npm run sync
set -euo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
NBALC="${NBALC:-$HERE/../../nbalc/nbalc_2026_nov}"
[ -d "$NBALC/editor/web-app" ] || { echo "no nbalc checkout at $NBALC (set NBALC)"; exit 1; }
(cd "$NBALC/editor/web-app" && npm run --silent build:embed >/dev/null)
OUT="$HERE/public/nbalc"
rm -rf "$OUT" && mkdir -p "$OUT/nb-engine"
# The editor, its stylesheet, the AI agent's worker and its chunks.
cp "$NBALC"/editor/web-app/dist/embed/*.js "$NBALC"/editor/web-app/dist/embed/*.css "$OUT/"
cp "$NBALC/docs/assets/nb-engine/nb_engine_wasm.js" "$NBALC/docs/assets/nb-engine/nb_engine_wasm_bg.wasm" "$OUT/nb-engine/"
REV="$(git -C "$NBALC" rev-parse --short HEAD)$(git -C "$NBALC" diff --quiet HEAD -- editor crates/nb-engine crates/nb-engine-wasm docs/assets/nb-engine || echo -dirty)"
echo "$REV" > "$OUT/VERSION"
# The examples are built with this nbalc: their Ballerina.toml names it.
for t in "$HERE"/examples/*/Ballerina.toml; do
  sed -i.bak "s/^distribution = .*/distribution = \"nbalc-preview-${REV%-dirty}\"/" "$t" && rm -f "$t.bak"
done
echo "nbalc $REV → public/nbalc"
