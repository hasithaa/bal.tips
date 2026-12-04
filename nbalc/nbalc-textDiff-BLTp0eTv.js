function T(n, g, h) {
  if (g === h) return [];
  const l = g.split(`
`), c = h.split(`
`), o = l.length, i = c.length, a = Array.from({ length: o + 1 }, () => new Uint32Array(i + 1));
  for (let t = o - 1; t >= 0; t--)
    for (let f = i - 1; f >= 0; f--)
      a[t][f] = l[t] === c[f] ? a[t + 1][f + 1] + 1 : Math.max(a[t + 1][f], a[t][f + 1]);
  const r = [0];
  for (const t of l) r.push(r[r.length - 1] + t.length + 1);
  const d = (t) => ({ line: t, column: 0, offset: r[t] }), m = [];
  let e = 0, s = 0;
  for (; e < o || s < i; ) {
    if (e < o && s < i && l[e] === c[s]) {
      e++, s++;
      continue;
    }
    const [t, f] = [e, s];
    for (; (e < o || s < i) && !(e < o && s < i && l[e] === c[s]); )
      s < i && (e >= o || a[e][s + 1] >= a[e + 1][s]) ? s++ : e++;
    const p = c.slice(f, s);
    if (e < o)
      m.push({ range: { file: n, start: d(t), end: d(e) }, newText: p.map((u) => u + `
`).join("") });
    else {
      const u = { line: o - 1, column: l[o - 1].length, offset: g.length }, w = t > 0 ? { line: t - 1, column: l[t - 1].length, offset: r[t] - 1 } : d(0), j = (t > 0 ? `
` : "") + p.join(`
`);
      m.push({ range: { file: n, start: w, end: u }, newText: j });
    }
  }
  return m.length ? [{ op: "edit", file: n, edits: m }] : [];
}
function y(n, g) {
  let { line: h } = n, [l, c] = [n.statement.start.line, n.statement.end.line];
  const o = n.line + 1;
  for (const i of g)
    if (!(i.op !== "edit" || i.file !== n.file))
      for (const a of i.edits) {
        const r = (a.newText.match(/\n/g) ?? []).length;
        a.range.start.line <= n.statement.start.line ? (l += r, c += r, h += r) : a.range.start.line === o && (h += r);
      }
  return { ...n, line: h, statement: { ...n.statement, start: { ...n.statement.start, line: l }, end: { ...n.statement.end, line: c } } };
}
export {
  y as s,
  T as t
};
