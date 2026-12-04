function z(t) {
  const e = t.constrained ?? !0;
  return {
    id: `${t.model ?? "server"}@${t.baseUrl}${e ? "" : " (unconstrained)"}`,
    async complete(n, r = {}) {
      var s, l;
      const a = {
        model: t.model,
        messages: n,
        temperature: 0,
        max_tokens: r.maxTokens ?? 512,
        // Qwen3/3.5: answer directly; the answer's `thought` field is the reasoning.
        chat_template_kwargs: { enable_thinking: !1 }
      };
      e && r.schema && (a.response_format = { type: "json_schema", json_schema: { name: "answer", schema: r.schema } });
      const i = await fetch(`${t.baseUrl.replace(/\/$/, "")}/v1/chat/completions`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...t.apiKey ? { Authorization: `Bearer ${t.apiKey}` } : {} },
        body: JSON.stringify(a),
        signal: r.signal
      });
      if (!i.ok) throw new Error(`model server: ${i.status} ${await i.text()}`);
      const o = await i.json();
      return { text: o.choices[0].message.content ?? "", promptTokens: (s = o.usage) == null ? void 0 : s.prompt_tokens, completionTokens: (l = o.usage) == null ? void 0 : l.completion_tokens };
    }
  };
}
function F(t) {
  const e = t.indexOf("{");
  if (e < 0) throw new Error("no JSON object in the answer");
  let n = 0, r = !1;
  for (let a = e; a < t.length; a++) {
    const i = t[a];
    if (r)
      i === "\\" ? a++ : i === '"' && (r = !1);
    else if (i === '"') r = !0;
    else if (i === "{") n++;
    else if (i === "}" && --n === 0) return JSON.parse(t.slice(e, a + 1));
  }
  throw new Error("the answer's JSON is cut off");
}
const N = (t) => `${t.name}(${t.params.map((e) => `${e.type} ${e.name}`).join(", ")})${t.returns ? ` returns ${t.returns}` : ""}`;
function G(t, e) {
  var w, u;
  const n = t.handle("module.outline", { statements: !0 }), r = (t.handle("module.functions", {}).functions ?? []).filter((d) => d.file === e.file && d.kind === "function").map((d) => ({ name: d.name, params: d.params.map((y) => ({ name: y.name, type: y.type })), returns: d.returnType ?? void 0 })), [a, i] = [e.statement.start.line, e.statement.end.line];
  let o;
  const s = (d, y) => {
    for (const f of d) {
      if (o) return;
      const v = [...y, f];
      f.span.start.line === a && f.span.end.line === i && (f.kind === "statement" || f.kind === "function") ? o = v : f.span.start.line <= a && f.span.end.line >= i && s(f.children ?? [], v);
    }
  };
  s(n, []);
  const l = { index: 0, variables: [], functions: r, inside: !1 };
  if (!o) return l;
  const h = o[o.length - 1], g = o.find((d) => d.kind === "function"), m = (d) => d.slice(d.indexOf("::") + 2);
  g && (l.function = r.find((d) => d.name === m(g.nodeId)) ?? { name: m(g.nodeId), params: [] });
  const p = (d) => (d.children ?? []).filter((y) => y.kind === "statement");
  if (h.kind === "function" || e.where === "inside")
    l.parent = m(h.nodeId), l.index = p(h).filter((d) => d.span.end.line <= e.line).length, l.anchor = h.kind === "function" ? void 0 : C(h.source), l.inside = h.kind !== "function";
  else {
    const d = o[o.length - 2];
    l.parent = m(d.nodeId), l.index = p(d).indexOf(h) + 1, l.anchor = C(h.source);
  }
  const c = e.text.split(`
`)[e.line] ?? "";
  try {
    const d = t.handle("node.variables", { file: e.file, at: { line: e.line, column: c.length, offset: 0 } });
    for (const y of d.categories ?? [])
      for (const f of y.types ?? []) l.variables.push({ name: f.name, type: ((w = f.type) == null ? void 0 : w.name) ?? ((u = f.type) == null ? void 0 : u.kind) ?? "?" });
  } catch {
  }
  return l;
}
const C = (t) => t == null ? void 0 : t.split(`
`)[0].trim(), P = [
  {
    name: "variable",
    keywords: ["variable", "var", "store", "keep", "set", "declare", "save", "value", "list", "array", "map", "count", "total", "sum", "name", "price", "flag"],
    text: `## Variables
Types: int (whole numbers: 18, -3), float (1.5), decimal (money: 9.99d), string ("text", always in double quotes), boolean (true, false),
arrays (int[] = [1, 2, 3], string[] = ["a", "b"]), maps (map<int> = {"a": 1}).
Pick the type from the value: an age or a count is int, a price is decimal, a name is string, a yes/no is boolean.
The value is an expression: a literal, a variable in scope, or a calculation (a + b, price * 2, first + " " + last, items.length()).
To use a function, call it: add(y, 10), square(x).
Names are lowerCamelCase (userAge, totalPrice), never a name already in scope.
Example: "keep the user's age, 18" → {"tool":"add_variable","type":"int","name":"age","value":"18"}`
  },
  {
    name: "if",
    keywords: ["if", "when", "check", "otherwise", "else", "unless", "condition", "greater", "less", "equal", "empty", "even", "odd", "between"],
    text: `## If
The condition is a boolean expression over variables in scope: x > 10, age >= 18, a == b, name != "", done (a boolean),
x > 1 && x < 10 (and), a || b (or), !done (not), n % 2 == 0 (even), items.length() == 0 (empty list), name == "" (empty string).
Strings compare with == ("admin"), never with equals().
What happens inside the if goes "in" its id; "otherwise" goes in "<id>.else" (give else: true).
Example: "if total is over 100, print big, otherwise print small" →
[{"tool":"add_if","id":"if1","condition":"total > 100","else":true},
 {"tool":"add_print","value":"\\"big\\"","in":"if1"},
 {"tool":"add_print","value":"\\"small\\"","in":"if1.else"}]`
  },
  {
    name: "function",
    keywords: ["function", "method", "helper", "returns", "return", "compute", "calculate", "takes", "given"],
    text: `## Functions
A function has a lowerCamelCase name, parameters (each a name and a type) and an optional return type.
When it returns a value, give return_value: the expression it returns, using its parameters (a + b, n % 2 == 0, "Hello, " + name).
To choose between two values use cond ? x : y, e.g. the larger of a and b is a > b ? a : b.
A function that only prints has no returns; put its statements "in" the function's name, e.g.
[{"tool":"add_function","name":"sayHi","params":[]},{"tool":"add_print","value":"\\"hi\\"","in":"sayHi"}]
Example: "a function that adds two ints" →
{"tool":"add_function","name":"add","params":[{"name":"a","type":"int"},{"name":"b","type":"int"}],"returns":"int","return_value":"a + b"}`
  },
  {
    name: "print",
    keywords: ["print", "show", "log", "display", "output", "say", "write"],
    text: `## Printing
add_print prints one value: a string literal ("\\"Hello\\""), a variable (total), or text joined with + ("\\"Total: \\" + total.toString()").
A number or boolean joined to a string needs .toString().`
  }
];
function D(t, e = P) {
  const n = new Set(t.toLowerCase().match(/[a-z]+/g) ?? []), r = e.filter((a) => a.keywords.some((i) => n.has(i)));
  return r.length ? r : e;
}
function K(t, e, n) {
  if (e === n) return [];
  const r = e.split(`
`), a = n.split(`
`), i = r.length, o = a.length, s = Array.from({ length: i + 1 }, () => new Uint32Array(o + 1));
  for (let c = i - 1; c >= 0; c--)
    for (let w = o - 1; w >= 0; w--)
      s[c][w] = r[c] === a[w] ? s[c + 1][w + 1] + 1 : Math.max(s[c + 1][w], s[c][w + 1]);
  const l = [0];
  for (const c of r) l.push(l[l.length - 1] + c.length + 1);
  const h = (c) => ({ line: c, column: 0, offset: l[c] }), g = [];
  let m = 0, p = 0;
  for (; m < i || p < o; ) {
    if (m < i && p < o && r[m] === a[p]) {
      m++, p++;
      continue;
    }
    const [c, w] = [m, p];
    for (; (m < i || p < o) && !(m < i && p < o && r[m] === a[p]); )
      p < o && (m >= i || s[m][p + 1] >= s[m + 1][p]) ? p++ : m++;
    const u = a.slice(w, p);
    if (m < i)
      g.push({ range: { file: t, start: h(c), end: h(m) }, newText: u.map((d) => d + `
`).join("") });
    else {
      const d = { line: i - 1, column: r[i - 1].length, offset: e.length }, y = c > 0 ? { line: c - 1, column: r[c - 1].length, offset: l[c] - 1 } : h(0), f = (c > 0 ? `
` : "") + u.join(`
`);
      g.push({ range: { file: t, start: y, end: d }, newText: f });
    }
  }
  return g.length ? [{ op: "edit", file: t, edits: g }] : [];
}
const x = { type: "string" }, E = { type: "string", description: 'Optional: the id of an if (its then block), "<id>.else" (its else block), or a function added before; default: where the user is.' }, k = (t, e, n) => ({
  type: "object",
  properties: { tool: { const: t }, ...e },
  required: ["tool", ...n],
  additionalProperties: !1
}), V = {
  type: "object",
  properties: {
    thought: { type: "string", description: "One short sentence: what to add." },
    actions: {
      type: "array",
      items: {
        anyOf: [
          k("add_variable", { type: x, name: x, value: x, in: E }, ["type", "name", "value"]),
          k("set_variable", { name: x, value: x, in: E }, ["name", "value"]),
          k("add_if", { id: x, condition: x, else: { type: "boolean" }, in: E }, ["id", "condition"]),
          k("add_print", { value: x, in: E }, ["value"]),
          k("add_return", { value: x, in: E }, []),
          k("add_function", {
            name: x,
            params: { type: "array", items: { type: "object", properties: { name: x, type: x }, required: ["name", "type"], additionalProperties: !1 } },
            returns: x,
            return_value: x
          }, ["name", "params"])
        ]
      }
    }
  },
  required: ["thought", "actions"],
  additionalProperties: !1
}, Y = `- add_variable {type, name, value}: a new variable, e.g. {"tool":"add_variable","type":"int","name":"count","value":"0"}
- set_variable {name, value}: give an existing variable a new value
- add_if {id, condition, else?}: an if; id is your name for it ("if1"), so later actions can go "in" it; else: true adds an else block ("if1.else")
- add_print {value}: print a value, e.g. {"tool":"add_print","value":"\\"Hello\\""}
- add_return {value?}: return from the function
- add_function {name, params, returns?, return_value?}: a new function after the others; return_value is the expression it returns
Every statement action takes an optional "in" (see add_if); without it, it goes where the user is, after the previous action.`;
class Q {
  constructor(e, n) {
    this.engine = e, this.refs = /* @__PURE__ */ new Map(), this.cursor = { parent: n.parent, index: n.index };
  }
  run(e) {
    e = ee(e);
    try {
      return { action: e, ok: !0, note: this.apply(e) };
    } catch (n) {
      const r = n instanceof Error ? n.message : String(n);
      return { action: e, ok: !1, note: [r, ...te(e, r)].join(" ") };
    }
  }
  apply(e) {
    var i, o;
    if (e.tool === "add_function") {
      const s = (i = e.return_value) != null && i.trim() ? [`return ${e.return_value.trim()};`] : e.returns ? void 0 : [], l = this.op("function.add", { name: e.name, params: e.params, returns: e.returns || void 0, body: s });
      return this.refs.set(e.name, e.name), l;
    }
    const n = this.target(e.in), r = { parent: n.parent, index: n.index };
    switch (e.tool) {
      case "add_variable":
        r.node = j("VARIABLE", { type: e.type, variable: e.name, expression: e.value }), this.check([
          { op: "stmt.add", params: r },
          { op: "node.insert", params: { parent: n.parent, index: n.index === void 0 ? void 0 : n.index + 1, source: `_ = ${e.name};` } }
        ]);
        break;
      case "set_variable":
        r.node = j("ASSIGN", { variable: e.name, expression: e.value });
        break;
      case "add_if": {
        const s = [{ label: "Then", properties: { condition: { value: e.condition } }, children: [] }];
        e.else && s.push({ label: "Else", properties: {}, children: [] }), r.node = { codedata: { node: "IF" }, branches: s };
        break;
      }
      case "add_print":
        Object.assign(r, { function: "io:println", args: [e.value], import: "ballerina/io" });
        break;
      case "add_return":
        r.node = j("RETURN", (o = e.value) != null && o.trim() ? { expression: e.value } : {});
        break;
    }
    const a = this.op("stmt.add", r, (s) => {
      if (e.tool === "add_if" && (this.refs.set(e.id, s), e.else)) {
        const l = this.elseOf(s);
        l && this.refs.set(`${e.id}.else`, l);
      }
    });
    return n.atCursor && this.cursor.index++, a;
  }
  /** Where a statement goes: into a named if or function, else at the cursor. */
  target(e) {
    if (e) {
      const n = this.refs.get(e);
      if (!n) throw new Error(`no if or function "${e}" was added; use an id from an earlier action, or leave "in" out`);
      return { parent: n, atCursor: !1 };
    }
    if (!this.cursor.parent) throw new Error("the code goes outside any function here: only add_function works");
    return { parent: this.cursor.parent, index: this.cursor.index, atCursor: !0 };
  }
  /** Previews `steps` as one batch; throws with the reasons when it would break the code. */
  check(e) {
    const n = this.engine.handle("op.preview", { op: "batch", params: { steps: e }, strict: !0 });
    if (n.verdict !== "ok") throw new Error(I(n));
  }
  /** Applies one operation strictly; returns the lines it wrote. */
  op(e, n, r) {
    var s;
    const a = this.engine.handle("op.preview", { op: e, params: n, strict: !0 });
    if (a.verdict !== "ok") throw new Error(I(a));
    const o = (s = this.engine.handle("op.apply", { op: e, params: n, strict: !0 }).nodes) == null ? void 0 : s.focus;
    return o && r && r(o.slice(o.indexOf("::") + 2)), ne(a.diff);
  }
  elseOf(e) {
    const n = (r) => {
      for (const a of r) {
        if (a.nodeId.endsWith(`::${e}`)) {
          const o = (a.children ?? []).find((s) => s.kind !== "statement" && (s.source ?? "").startsWith("else"));
          return o == null ? void 0 : o.nodeId.slice(o.nodeId.indexOf("::") + 2);
        }
        const i = n(a.children ?? []);
        if (i) return i;
      }
    };
    return n(this.engine.handle("module.outline", { statements: !0 }));
  }
}
const X = { bool: "boolean", str: "string", integer: "int", double: "float", number: "int" }, q = (t) => X[t.trim()] ?? t.trim(), Z = /* @__PURE__ */ new Set(["", "void", "()", "nil", "none", "null"]);
function ee(t) {
  switch (t.tool) {
    case "add_variable":
      return { ...t, type: q(t.type) };
    case "add_function": {
      const e = t.returns && !Z.has(t.returns.trim()) ? q(t.returns) : void 0;
      return { ...t, params: t.params.map((n) => ({ ...n, type: q(n.type) })), returns: e, return_value: e ? t.return_value : void 0 };
    }
    default:
      return t;
  }
}
function te(t, e) {
  const n = [], r = Object.entries(t).filter(([a, i]) => ["value", "condition", "return_value"].includes(a) && typeof i == "string");
  for (const [a, i] of r)
    (i.match(/"/g) ?? []).length % 2 === 1 ? n.push(`Hint: ${a} ${JSON.stringify(i)} has an odd number of double quotes; each text literal needs one quote before and one after.`) : /^".*"$/.test(i.trim()) && /[+*\/<>=(]|\b[a-z]\w*\b.*\b[a-z]\w*\b/.test(i.slice(1, -1)) && /incompatible type/.test(e) && n.push(`Hint: ${a} ${i} is in quotes, so it is text; write the expression without the outer quotes: ${i.slice(1, -1)}`);
  if (/already (defined|exists)/i.test(e)) {
    const a = "name" in t ? t.name : "";
    n.push(`Hint: ${a || "it"} already exists: use it; do not add it again.`);
  }
  return n;
}
const j = (t, e) => ({
  codedata: { node: t },
  properties: Object.fromEntries(Object.entries(e).map(([n, r]) => [n, { value: r }]))
}), I = (t) => {
  var e;
  return ((e = t.reasons) != null && e.length ? t.reasons.join("; ") : `verdict ${t.verdict}`) || "refused";
}, ne = (t) => (t ?? "").split(`
`).filter((e) => e.startsWith("+") && !e.startsWith("+++")).map((e) => e.slice(1).trim()).filter(Boolean).join(" ");
async function R(t) {
  var h, g;
  const e = Date.now(), n = t.onEvent ?? (() => {
  }), r = G(t.engine, t.ctx), a = new Q(t.engine, r), i = [...r.variables], o = [
    { role: "system", content: re(D(t.prompt, t.skills ?? P)) },
    { role: "user", content: `${ie(r, i)}
Request: ${t.prompt}` }
  ], s = { edits: [], text: t.ctx.text, rounds: 0, outcomes: [], answers: [], badAnswers: 0, promptTokens: 0, completionTokens: 0, ms: 0 };
  let l = "";
  for (let m = 0; m < (t.maxRounds ?? 3); m++) {
    (h = t.signal) == null || h.throwIfAborted(), n({ kind: "status", text: m === 0 ? "Thinking…" : "Fixing…" });
    const p = await t.model.complete(o, { schema: V, maxTokens: 600, signal: t.signal });
    s.rounds++, s.answers.push(p.text), s.promptTokens += p.promptTokens ?? 0, s.completionTokens += p.completionTokens ?? 0, o.push({ role: "assistant", content: p.text });
    let c;
    try {
      const f = F(p.text);
      if (!Array.isArray(f.actions)) throw new Error('the answer has no "actions" list');
      c = f.actions;
    } catch (f) {
      s.badAnswers++, o.push({ role: "user", content: `That was not an answer I can use (${f.message}). Answer with JSON: {"thought": "...", "actions": [...]}.` });
      continue;
    }
    if (c.length === 0) break;
    const w = [], u = [];
    let d = !1;
    const y = c[0] ? JSON.stringify(c[0]) : "";
    if (l && y === l) break;
    for (const f of c) {
      (g = t.signal) == null || g.throwIfAborted(), n({ kind: "tool", name: f.tool, args: f });
      const v = a.run(f);
      if (s.outcomes.push(v), w.push(`${w.length + 1}. ${f.tool}: ${v.ok ? `ok, wrote ${v.note}` : `refused: ${v.note}`}`), !v.ok) {
        l = JSON.stringify(f), n({ kind: "diagnostics", messages: [v.note] }), d = !0;
        break;
      }
      u.push(v.note), f.tool === "add_variable" && !f.in && i.push({ name: f.name, type: f.type });
    }
    if (!d) break;
    o.push({
      role: "user",
      content: `Results:
${w.join(`
`)}
` + (u.length ? `Already written, do not repeat: ${u.join(" ")}
` : "") + `The refused action was not written, and the ones after it did not run. Answer with only the actions still needed, with the refused one fixed. Variables that exist now: ${B(i)}`
    });
  }
  return s.text = t.engine.files()[t.ctx.file] ?? t.ctx.text, s.edits = K(t.ctx.file, t.ctx.text, s.text), s.ms = Date.now() - e, s;
}
function re(t) {
  return `You add code to a Ballerina program by choosing actions; the editor writes the Ballerina from them.
Answer only with JSON: {"thought": "<one short sentence>", "actions": [<action>, ...]}.

Actions:
${Y}

${t.map((e) => e.text).join(`

`)}

Rules:
- Do exactly what the request asks, nothing more: no extra variables, functions or prints it does not ask for.
- Use the variables that already exist; never add one with the same name. Call the functions listed with name(args).
- Expressions are Ballerina: string literals in double quotes, numbers as they are.
- If the request cannot be done with these actions, answer with no actions.`;
}
function ie(t, e) {
  const n = t.function ? `In function ${N(t.function)}` : "At module level (outside any function)", r = t.anchor ? t.inside ? `, inside the block of: ${t.anchor}` : `, after: ${t.anchor}` : "", a = t.functions.filter((i) => {
    var o;
    return i.name !== "main" && i.name !== ((o = t.function) == null ? void 0 : o.name);
  });
  return `${n}${r}
Variables that already exist (use them; never add them again): ${B(e)}
Functions you can call: ${a.length ? a.map(N).join("; ") : "none"}`;
}
const B = (t) => t.length ? t.map((e) => `${e.type} ${e.name}`).join(", ") : "none";
class M extends Error {
  constructor(e, n, r) {
    super(n), this.code = e, this.data = r;
  }
}
function oe(t, e) {
  const n = JSON.parse(t.open("demo/agent", JSON.stringify(e)));
  if (n.error) throw new M(n.error.code, n.error.message);
  return {
    handle(r, a) {
      const i = JSON.parse(t.handle(r, JSON.stringify(a ?? null)));
      if (i.error) throw new M(i.error.code, i.error.message, i.error.data);
      return i.result;
    },
    files: () => JSON.parse(t.files())
  };
}
const S = "main.bal";
async function ae(t) {
  var n, r;
  const e = [];
  for (const a of t.tasks) {
    (n = t.signal) == null || n.throwIfAborted();
    const i = await se(t.model, a, t.engine, t.signal);
    e.push(i), (r = t.onResult) == null || r.call(t, i, e.length);
  }
  return ce(t.model.id, e);
}
async function se(t, e, n, r) {
  const a = { id: e.id, group: e.group }, i = n({ [S]: e.source });
  let o;
  try {
    o = le(i, e);
  } catch (u) {
    return { ...a, pass: !1, failure: `bad task: ${u.message}`, added: "" };
  }
  let s;
  try {
    s = await R({ model: t, engine: i, prompt: e.prompt, ctx: o, signal: r });
  } catch (u) {
    if (r != null && r.aborted) throw u;
    return { ...a, pass: !1, failure: `agent error: ${u.message}`, added: "" };
  }
  const { edits: l, text: h, ...g } = s, m = l.flatMap((u) => u.op === "edit" ? u.edits : []), p = m.map((u) => u.newText).join("").split(`
`).map((u) => u.trim().replace(/\s+/g, " ")).filter(Boolean), c = (u) => ({ ...a, pass: !u, failure: u, added: p.join(`
`), report: g });
  if (m.length === 0) return c("added nothing");
  if (m.some((u) => u.range.start.line !== u.range.end.line || u.range.start.column !== u.range.end.column))
    return c("changed existing code");
  const w = n({ [S]: h }).handle("module.diagnostics", {}).filter((u) => u.severity === "error" && !/^unused variable/.test(u.message));
  if (w.length) return c(`does not compile: ${w[0].message}`);
  for (const u of e.expect) {
    const d = new RegExp(u, "m");
    if (!p.some((y) => d.test(y))) return c(`missing /${u}/`);
  }
  for (const u of e.reject ?? [])
    if (p.some((d) => new RegExp(u).test(d))) return c(`has /${u}/`);
  return c();
}
function le(t, e) {
  const n = W(t.handle("module.outline", { statements: !0 }), e.at);
  if (!n) throw new Error(`no statement with "${e.at}"`);
  const r = e.where ?? "after", a = r === "inside" ? n.span.start.line : n.span.end.line, o = e.source.split(`
`)[n.span.start.line].match(/^\s*/)[0] + (r === "inside" ? "    " : "");
  return { file: S, text: e.source, mode: "insert", where: r, statement: n.span, line: a, indent: o };
}
function W(t, e) {
  for (const n of t) {
    if (n.kind === "statement" && (n.source ?? "").split(`
`)[0].includes(e)) return n;
    const r = W(n.children ?? [], e);
    if (r) return r;
  }
}
function ce(t, e) {
  var i;
  const n = {};
  for (const o of e) {
    const s = n[i = o.group] ?? (n[i] = { passed: 0, total: 0 });
    s.total++, o.pass && s.passed++;
  }
  const r = e.filter((o) => o.report), a = (o) => r.length ? r.reduce((s, l) => s + o(l), 0) / r.length : 0;
  return {
    model: t,
    passed: e.filter((o) => o.pass).length,
    total: e.length,
    byGroup: n,
    avgMs: Math.round(a((o) => o.report.ms)),
    avgRounds: +a((o) => o.report.rounds).toFixed(2),
    avgCompletionTokens: Math.round(a((o) => o.report.completionTokens)),
    badAnswers: r.reduce((o, s) => o + s.report.badAnswers, 0),
    results: e
  };
}
const b = `import ballerina/io;

public function main() {
    int x = 5;
    string name = "bob";
    io:println(x, name);
}
`, _ = `import ballerina/io;

public function main() {
    int quantity = 3;
    decimal price = 4.50d;
    string customer = "ann";
    boolean member = true;
    int[] scores = [70, 45, 90];
    io:println(quantity, price, customer, member, scores);
}
`, ue = `function isAdult(int age) returns boolean {
    boolean adult = age >= 18;
    return adult;
}

public function main() {
}
`, H = `import ballerina/io;

public function main() {
    int total = 120;
    if total > 100 {
        io:println("big");
    }
}
`, L = `function add(int a, int b) returns int {
    return a + b;
}

public function main() {
    int x = 4;
    int y = add(x, 2);
    _ = y;
}
`, J = [
  // Variables
  { id: "var-age", group: "variable", prompt: "a variable for the user's age, 18", source: b, at: "int x = 5;", expect: ["int \\w+ = 18;"] },
  { id: "var-greeting", group: "variable", prompt: 'store the greeting "Hello"', source: b, at: "int x = 5;", expect: ['string \\w+ = "Hello";'] },
  { id: "var-flag", group: "variable", prompt: "a flag saying the order is paid, true", source: b, at: "string name", expect: ["boolean \\w+ = true;"] },
  { id: "var-double", group: "variable", prompt: "a variable that is twice x", source: b, at: "string name", expect: ["int \\w+ = (x \\* 2|2 \\* x|x \\+ x);"] },
  { id: "var-total", group: "variable", prompt: "the total cost: quantity times price", source: _, at: "int[] scores", expect: ["decimal \\w+ = (quantity \\* price|price \\* quantity|<decimal>quantity \\* price|price \\* <decimal>quantity);"] },
  { id: "var-count", group: "variable", prompt: "how many scores there are", source: _, at: "int[] scores", expect: ["int \\w+ = scores\\.length\\(\\);"] },
  { id: "var-list", group: "variable", prompt: "a list of three city names: Colombo, Kandy, Galle", source: b, at: "int x = 5;", expect: ['string\\[\\] \\w+ = \\["Colombo", "Kandy", "Galle"\\];'] },
  { id: "var-greet-name", group: "variable", prompt: "a message saying hello to name", source: b, at: "string name", expect: ['string \\w+ = "[Hh]ello,? ?" \\+ name;'] },
  { id: "var-counter", group: "variable", prompt: "a counter starting at zero", source: b, at: "int x = 5;", expect: ["int \\w+ = 0;"] },
  { id: "var-assign", group: "variable", prompt: "set x to 10", source: b, at: "string name", expect: ["^x = 10;"], reject: ["int x"] },
  // Ifs
  { id: "if-greater", group: "if", prompt: 'if x is greater than 3, print "big"', source: b, at: "string name", expect: ["if x > 3 \\{", 'io:println\\("big"\\);'] },
  { id: "if-equal-string", group: "if", prompt: "if name is admin, print welcome", source: b, at: "string name", expect: ['if name == "admin" \\{', 'io:println\\("[Ww]elcome!?"\\);'] },
  { id: "if-else", group: "if", prompt: "if x is even print even, otherwise print odd", source: b, at: "string name", expect: ["if x % 2 == 0 \\{", 'io:println\\("even"\\);', "\\} else \\{", 'io:println\\("odd"\\);'] },
  { id: "if-member", group: "if", prompt: 'when the customer is a member, print "discount"', source: _, at: "int[] scores", expect: ["if member( == true)? \\{", 'io:println\\("discount"\\);'] },
  { id: "if-empty-list", group: "if", prompt: 'if there are no scores, print "none"', source: _, at: "int[] scores", expect: ["if scores\\.length\\(\\) == 0 \\{", 'io:println\\("none"\\);'] },
  { id: "if-range", group: "if", prompt: 'if quantity is from 1 to 10 (both included), print "ok"', source: _, at: "int[] scores", expect: ["if quantity >= 1 && quantity <= 10 \\{|if quantity > 0 && quantity < 11 \\{|if quantity >= 1 && quantity < 11 \\{|if quantity > 0 && quantity <= 10 \\{", 'io:println\\("ok"\\);'] },
  { id: "if-return", group: "if", prompt: "if age is negative, return false", source: ue, at: "boolean adult", where: "after", expect: ["if age < 0 \\{", "return false;"] },
  { id: "if-inside", group: "if", prompt: "print the total", source: H, at: "if total > 100", where: "inside", expect: ["io:println\\(total\\);"] },
  { id: "if-nested", group: "if", prompt: 'if total is above 1000, print "huge"', source: H, at: "if total > 100", where: "inside", expect: ["if total > 1000 \\{", 'io:println\\("huge"\\);'] },
  { id: "if-not", group: "if", prompt: 'if the customer is not a member, print "join us"', source: _, at: "int[] scores", expect: ["if !member|if member == false|if member != true", 'io:println\\("join us"\\);'] },
  // Functions
  { id: "fn-add", group: "function", prompt: "a function that multiplies two integers", source: b, at: "int x = 5;", expect: ["function \\w+\\(int \\w+, int \\w+\\) returns int \\{", "return \\w+ \\* \\w+;"] },
  { id: "fn-even", group: "function", prompt: "a function isEven that takes an int and returns a boolean", source: b, at: "int x = 5;", expect: ["function isEven\\(int \\w+\\) returns boolean \\{", "return \\w+ % 2 == 0;"] },
  { id: "fn-greet", group: "function", prompt: 'a function greet that takes a name and returns "Hello, " plus the name', source: b, at: "int x = 5;", expect: ["function greet\\(string \\w+\\) returns string \\{", 'return "Hello, " \\+ \\w+;'] },
  { id: "fn-area", group: "function", prompt: "a function for the area of a rectangle from its width and height, as floats", source: b, at: "int x = 5;", expect: ["function \\w+\\(float \\w+, float \\w+\\) returns float \\{", "return \\w+ \\* \\w+;"] },
  { id: "fn-hello", group: "function", prompt: "a function sayHello that prints hello", source: b, at: "int x = 5;", expect: ["function sayHello\\(\\) \\{", 'io:println\\("[Hh]ello!?"\\);'] },
  { id: "fn-max", group: "function", prompt: "a function max that returns the larger of two ints", source: b, at: "int x = 5;", expect: ["function max\\(int \\w+, int \\w+\\) returns int \\{", "return"] },
  // Several steps
  { id: "combo-var-if", group: "combo", prompt: 'a counter set to 0, and if it is 0 print "empty"', source: b, at: "string name", expect: ["int \\w+ = 0;", "if \\w+ == 0 \\{", 'io:println\\("empty"\\);'] },
  { id: "combo-if-var", group: "combo", prompt: "if x is more than 2, keep x minus 2 in a variable and print it", source: b, at: "string name", expect: ["if x > 2 \\{", "int \\w+ = x - 2;", "io:println\\(\\w+\\);"] },
  { id: "combo-call", group: "combo", prompt: "a variable holding add of y and 10", source: L, at: "int y = add", expect: ["int \\w+ = add\\(y, 10\\);"] },
  { id: "combo-fn-use", group: "combo", prompt: "a function square of an int, and a variable with the square of x", source: L, at: "int y = add", expect: ["function square\\(int \\w+\\) returns int \\{", "return \\w+ \\* \\w+;", "int \\w+ = square\\(x\\);"] }
], de = "Qwen3.5-2B-q4f16_1-MLC";
async function pe(t, e) {
  if (!("gpu" in navigator)) throw new Error("Generate with AI needs WebGPU: a recent Chrome or Edge, or Safari 26.");
  const { CreateMLCEngine: n } = await import("./nbalc-index-D4WopWI9.js");
  let r;
  try {
    r = await n(t, { initProgressCallback: e });
  } catch (a) {
    const i = a instanceof Error ? a.message : String(a);
    throw new Error(/Cache|quota|network/i.test(i) ? `The model could not be downloaded and kept (it needs about 1.5 GB of free disk space for the browser): ${i}` : `The model could not be loaded: ${i}`);
  }
  return {
    id: `${t} (WebLLM)`,
    async complete(a, i = {}) {
      var s, l, h, g, m;
      const o = () => r.interruptGenerate();
      (s = i.signal) == null || s.addEventListener("abort", o, { once: !0 });
      try {
        const p = await r.chat.completions.create({
          messages: a,
          temperature: 0,
          max_tokens: i.maxTokens ?? 512,
          response_format: i.schema ? { type: "json_object", schema: JSON.stringify(i.schema) } : void 0,
          extra_body: { enable_thinking: !1 }
        });
        return (l = i.signal) == null || l.throwIfAborted(), { text: p.choices[0].message.content ?? "", promptTokens: (h = p.usage) == null ? void 0 : h.prompt_tokens, completionTokens: (g = p.usage) == null ? void 0 : g.completion_tokens };
      } finally {
        (m = i.signal) == null || m.removeEventListener("abort", o);
      }
    }
  };
}
const U = self, T = (t) => U.postMessage(t);
let $, me, A;
const O = /* @__PURE__ */ new Map();
function fe() {
  return me ?? (me = (async () => {
    const t = $.engineBase.endsWith("/") ? $.engineBase : $.engineBase + "/", e = await import(
      /* @vite-ignore */
      t + "nb_engine_wasm.js"
    );
    return await e.default(t + "nb_engine_wasm_bg.wasm"), e;
  })());
}
function he(t) {
  const e = $.model;
  return A ?? (A = "baseUrl" in e ? Promise.resolve(z(e)) : pe(e.webllm ?? de, (n) => t({ kind: "status", text: `Loading the model… ${Math.round(n.progress * 100)}%` }))), A.catch(() => A = void 0), A;
}
U.onmessage = async (t) => {
  var i;
  const e = t.data;
  if (e.type === "init") {
    $ = e;
    return;
  }
  if (e.type === "cancel") {
    (i = O.get(e.id)) == null || i.abort();
    return;
  }
  const n = e.id, r = new AbortController();
  O.set(n, r);
  const a = (o) => T({ type: "event", id: n, event: o });
  try {
    if (!$) throw new Error("the agent worker has no configuration");
    const [o, s] = await Promise.all([fe(), he(a)]), l = (h) => oe(new o.WasmEngine(), h);
    if (e.type === "run") {
      const h = await R({ model: s, engine: l({ [e.ctx.file]: e.ctx.text }), prompt: e.prompt, ctx: e.ctx, onEvent: a, signal: r.signal });
      T({ type: "done", id: n, edits: h.edits });
    } else if (e.type === "eval") {
      const h = e.only, g = h ? J.filter((p) => h.some((c) => p.id.startsWith(c))) : J, m = await ae({
        model: s,
        tasks: g,
        engine: l,
        signal: r.signal,
        onResult: (p, c) => T({ type: "evalResult", id: n, result: p, done: c, total: g.length })
      });
      T({ type: "done", id: n, summary: m });
    }
  } catch (o) {
    T({ type: "error", id: n, message: r.signal.aborted ? "cancelled" : o instanceof Error ? o.message : String(o) });
  } finally {
    O.delete(n);
  }
};
