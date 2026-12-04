import { t as ne, s as ie } from "./nbalc-textDiff-BLTp0eTv.js";
function re(t) {
  const e = t.constrained ?? !0;
  return {
    id: `${t.model ?? "server"}@${t.baseUrl}${e ? "" : " (unconstrained)"}`,
    async complete(n, r = {}) {
      var l, c;
      const o = {
        model: t.model,
        messages: n,
        temperature: 0,
        max_tokens: r.maxTokens ?? 512,
        // Qwen3/3.5: answer directly; the answer's `thought` field is the reasoning.
        chat_template_kwargs: { enable_thinking: !1 }
      };
      e && r.schema && (o.response_format = { type: "json_schema", json_schema: { name: "answer", schema: r.schema } });
      const s = await fetch(`${t.baseUrl.replace(/\/$/, "")}/v1/chat/completions`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...t.apiKey ? { Authorization: `Bearer ${t.apiKey}` } : {} },
        body: JSON.stringify(o),
        signal: r.signal
      });
      if (!s.ok) throw new Error(`model server: ${s.status} ${await s.text()}`);
      const i = await s.json();
      return { text: i.choices[0].message.content ?? "", promptTokens: (l = i.usage) == null ? void 0 : l.prompt_tokens, completionTokens: (c = i.usage) == null ? void 0 : c.completion_tokens };
    }
  };
}
function oe(t) {
  const e = t.indexOf("{");
  if (e < 0) throw new Error("no JSON object in the answer");
  let n = 0, r = !1;
  for (let o = e; o < t.length; o++) {
    const s = t[o];
    if (r)
      s === "\\" ? o++ : s === '"' && (r = !1);
    else if (s === '"') r = !0;
    else if (s === "{") n++;
    else if (s === "}" && --n === 0) return JSON.parse(t.slice(e, o + 1));
  }
  throw new Error("the answer's JSON is cut off");
}
const J = (t) => `${t.name}(${t.params.map((e) => `${e.type} ${e.name}`).join(", ")})${t.returns ? ` returns ${t.returns}` : ""}`;
function se(t, e) {
  var v, _;
  const n = t.handle("module.outline", { statements: !0 }), r = (t.handle("module.functions", {}).functions ?? []).filter((h) => h.file === e.file && h.kind === "function").map((h) => ({ name: h.name, params: h.params.map((m) => ({ name: m.name, type: m.type })), returns: h.returnType ?? void 0 })), [o, s] = [e.statement.start.line, e.statement.end.line];
  let i;
  const l = (h, m) => {
    for (const u of h) {
      if (i) return;
      const p = [...m, u];
      u.span.start.line === o && u.span.end.line === s && (u.kind === "statement" || u.kind === "function") ? i = p : u.span.start.line <= o && u.span.end.line >= s && l(u.children ?? [], p);
    }
  };
  l(n, []);
  const c = { index: 0, variables: [], functions: r, inside: !1 };
  if (!i) return c;
  const a = i[i.length - 1], b = i.find((h) => h.kind === "function"), f = (h) => h.slice(h.indexOf("::") + 2);
  b && (c.function = r.find((h) => h.name === f(b.nodeId)) ?? { name: f(b.nodeId), params: [] });
  const d = (h) => (h.children ?? []).filter((m) => m.kind === "statement");
  if (a.kind === "function" || e.where === "inside")
    c.parent = f(a.nodeId), c.index = d(a).filter((h) => h.span.end.line <= e.line).length, c.anchor = a.kind === "function" ? void 0 : P(a.source), c.inside = a.kind !== "function";
  else {
    const h = i[i.length - 2];
    c.parent = f(h.nodeId), c.index = d(h).filter((m) => m.span.start.line <= e.line).length, c.anchor = P(a.source);
  }
  const x = e.text.split(`
`)[e.line] ?? "";
  try {
    const h = t.handle("node.variables", { file: e.file, at: { line: e.line, column: x.length, offset: 0 } });
    for (const m of h.categories ?? [])
      for (const u of m.types ?? []) c.variables.push({ name: u.name, type: ((v = u.type) == null ? void 0 : v.name) ?? ((_ = u.type) == null ? void 0 : _.kind) ?? "?" });
  } catch {
  }
  return c;
}
const P = (t) => t == null ? void 0 : t.split(`
`)[0].trim(), Y = [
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
function ae(t, e = Y) {
  const n = new Set(t.toLowerCase().match(/[a-z]+/g) ?? []), r = e.filter((o) => o.keywords.some((s) => n.has(s)));
  return r.length ? r : e;
}
const y = { type: "string" }, S = { type: "string", description: 'Optional: the id of an if (its then block), "<id>.else" (its else block), or a function added before; default: where the user is.' }, E = (t, e, n) => ({
  type: "object",
  properties: { tool: { const: t }, ...e },
  required: ["tool", ...n],
  additionalProperties: !1
}), le = {
  type: "object",
  properties: {
    thought: { type: "string", description: "One short sentence: what to add." },
    actions: {
      type: "array",
      items: {
        anyOf: [
          E("add_variable", { type: y, name: y, value: y, in: S }, ["type", "name", "value"]),
          E("set_variable", { name: y, value: y, in: S }, ["name", "value"]),
          E("add_if", { id: y, condition: y, else: { type: "boolean" }, in: S }, ["id", "condition"]),
          E("add_print", { value: y, in: S }, ["value"]),
          E("add_return", { value: y, in: S }, []),
          E("add_function", {
            name: y,
            params: { type: "array", items: { type: "object", properties: { name: y, type: y }, required: ["name", "type"], additionalProperties: !1 } },
            returns: y,
            return_value: y
          }, ["name", "params"]),
          E("ask", { question: y, options: { type: "array", items: y, maxItems: 3 } }, ["question", "options"]),
          E("say", { text: y }, ["text"])
        ]
      }
    }
  },
  required: ["thought", "actions"],
  additionalProperties: !1
}, ue = `- add_variable {type, name, value}: a new variable, e.g. {"tool":"add_variable","type":"int","name":"count","value":"0"}
- set_variable {name, value}: give an existing variable a new value
- add_if {id, condition, else?}: an if; id is your name for it ("if1"), so later actions can go "in" it; else: true adds an else block ("if1.else")
- add_print {value}: print a value, e.g. {"tool":"add_print","value":"\\"Hello\\""}
- add_return {value?}: return from the function
- add_function {name, params, returns?, return_value?}: a new function after the others; return_value is the expression it returns
Every statement action takes an optional "in" (see add_if); without it, it goes where the user is, after the previous action.
- ask {question, options}: ask the user before writing anything, e.g. {"tool":"ask","question":"What is a?","options":["a new int variable a","the variable x"]}; up to 3 short options (the user can also write their own answer); it must be the only action
- say {text}: answer in words, when the user asks a question rather than for code, e.g. "which variables can I use?" →
  {"tool":"say","text":"You can use x (int) and name (string)."}`;
class ce {
  constructor(e, n) {
    this.engine = e, this.refs = /* @__PURE__ */ new Map(), this.renames = /* @__PURE__ */ new Map(), this.cursor = { parent: n.parent, index: n.index };
  }
  /** From now on, `name` in the model's expressions means `as`. */
  rename(e, n) {
    this.renames.set(e, n);
  }
  run(e) {
    e = this.renamed(me(e));
    try {
      return { action: e, ok: !0, note: this.apply(e) };
    } catch (n) {
      const r = n instanceof Error ? n.message : String(n);
      return { action: e, ok: !1, note: [r, ...fe(e, r)].join(" ") };
    }
  }
  apply(e) {
    var s, i;
    if (e.tool === "ask" || e.tool === "say") throw new Error(`${e.tool} must be the only action`);
    if (e.tool === "add_function") {
      const l = (s = e.return_value) != null && s.trim() ? [`return ${e.return_value.trim()};`] : e.returns ? void 0 : [], c = this.op("function.add", { name: e.name, params: e.params, returns: e.returns || void 0, body: l });
      return this.refs.set(e.name, e.name), c;
    }
    const n = this.target(e.in), r = { parent: n.parent, index: n.index };
    switch (e.tool) {
      case "add_variable":
        r.node = H("VARIABLE", { type: e.type, variable: e.name, expression: e.value }), this.check([
          { op: "stmt.add", params: r },
          { op: "node.insert", params: { parent: n.parent, index: n.index === void 0 ? void 0 : n.index + 1, source: `_ = ${e.name};` } }
        ]);
        break;
      case "set_variable":
        r.node = H("ASSIGN", { variable: e.name, expression: e.value });
        break;
      case "add_if": {
        const l = [{ label: "Then", properties: { condition: { value: e.condition } }, children: [] }];
        e.else && l.push({ label: "Else", properties: {}, children: [] }), r.node = { codedata: { node: "IF" }, branches: l };
        break;
      }
      case "add_print":
        Object.assign(r, { function: "io:println", args: [e.value], import: "ballerina/io" });
        break;
      case "add_return":
        r.node = H("RETURN", (i = e.value) != null && i.trim() ? { expression: e.value } : {});
        break;
    }
    const o = this.op("stmt.add", r, (l) => {
      if (e.tool === "add_if" && (this.refs.set(e.id, l), e.else)) {
        const c = this.elseOf(l);
        c && this.refs.set(`${e.id}.else`, c);
      }
    });
    return n.atCursor && this.cursor.index++, o;
  }
  renamed(e) {
    if (!this.renames.size) return e;
    const n = (o) => {
      let s = o;
      for (const [i, l] of this.renames) s = s.replace(new RegExp(`(?<!["\\w.])${i}(?![\\w"])`, "g"), l);
      return s;
    }, r = ["value", "condition", "return_value"];
    return Object.fromEntries(Object.entries(e).map(([o, s]) => [o, r.includes(o) && typeof s == "string" ? n(s) : s]));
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
    if (n.verdict !== "ok") throw new Error(D(n));
  }
  /** Applies one operation strictly; returns the lines it wrote. */
  op(e, n, r) {
    var l;
    const o = this.engine.handle("op.preview", { op: e, params: n, strict: !0 });
    if (o.verdict !== "ok") throw new Error(D(o));
    const i = (l = this.engine.handle("op.apply", { op: e, params: n, strict: !0 }).nodes) == null ? void 0 : l.focus;
    return i && r && r(i.slice(i.indexOf("::") + 2)), he(o.diff);
  }
  elseOf(e) {
    const n = (r) => {
      for (const o of r) {
        if (o.nodeId.endsWith(`::${e}`)) {
          const i = (o.children ?? []).find((l) => l.kind !== "statement" && (l.source ?? "").startsWith("else"));
          return i == null ? void 0 : i.nodeId.slice(i.nodeId.indexOf("::") + 2);
        }
        const s = n(o.children ?? []);
        if (s) return s;
      }
    };
    return n(this.engine.handle("module.outline", { statements: !0 }));
  }
}
const de = { bool: "boolean", str: "string", integer: "int", double: "float", number: "int" }, W = (t) => de[t.trim()] ?? t.trim(), pe = /* @__PURE__ */ new Set(["", "void", "()", "nil", "none", "null"]);
function me(t) {
  switch (t.tool) {
    case "add_variable":
      return { ...t, type: W(t.type) };
    case "add_function": {
      const e = t.returns && !pe.has(t.returns.trim()) ? W(t.returns) : void 0;
      return { ...t, params: t.params.map((n) => ({ ...n, type: W(n.type) })), returns: e, return_value: e ? t.return_value : void 0 };
    }
    default:
      return t;
  }
}
function fe(t, e) {
  const n = [], r = Object.entries(t).filter(([s, i]) => ["value", "condition", "return_value"].includes(s) && typeof i == "string");
  for (const [s, i] of r)
    (i.match(/"/g) ?? []).length % 2 === 1 ? n.push(`Hint: ${s} ${JSON.stringify(i)} has an odd number of double quotes; each text literal needs one quote before and one after.`) : /^".*"$/.test(i.trim()) && /[+*\/<>=(]|\b[a-z]\w*\b.*\b[a-z]\w*\b/.test(i.slice(1, -1)) && /incompatible type/.test(e) && n.push(`Hint: ${s} ${i} is in quotes, so it is text; write the expression without the outer quotes: ${i.slice(1, -1)}`);
  const o = e.match(/Unknown symbol: (\w+)/);
  if (o && n.push(`Hint: ${o[1]} does not exist. Ask the user what ${o[1]} is (an ask action with likely options), or use a variable that exists.`), /already (defined|exists)/i.test(e)) {
    const s = "name" in t ? t.name : "";
    n.push(`Hint: ${s || "it"} already exists: use it; do not add it again.`);
  }
  return n;
}
const H = (t, e) => ({
  codedata: { node: t },
  properties: Object.fromEntries(Object.entries(e).map(([n, r]) => [n, { value: r }]))
}), D = (t) => {
  var e;
  return ((e = t.reasons) != null && e.length ? t.reasons.join("; ") : `verdict ${t.verdict}`) || "refused";
}, he = (t) => (t ?? "").split(`
`).filter((e) => e.startsWith("+") && !e.startsWith("+++")).map((e) => e.slice(1).trim()).filter(Boolean).join(" ");
async function Q(t) {
  var v, _, h;
  const e = Date.now(), n = t.onEvent ?? (() => {
  }), { ctx: r } = t.thread, o = se(t.engine, r), s = new ce(t.engine, o), i = [...o.variables], l = t.thread.entries.filter((m) => m.role === "user").map((m) => m.text).join(" "), c = [
    { role: "system", content: Ee(ae(l, t.skills ?? Y)) },
    ...qe(t.thread, Te(o, i))
  ], a = { turn: { kind: "edits", summary: "", edits: [] }, text: r.text, rounds: 0, outcomes: [], answers: [], badAnswers: 0, promptTokens: 0, completionTokens: 0, ms: 0 };
  for (const m of ge(t.thread))
    if (m.kind === "use") s.rename(m.name, m.as);
    else if (!i.some((u) => u.name === m.name)) {
      const u = s.run({ tool: "add_variable", type: m.type, name: m.name, value: m.value });
      a.outcomes.push(u), u.ok && i.push({ name: m.name, type: m.type });
    }
  let b = "", f = "", d = "";
  e: for (let m = 0; m < (t.maxRounds ?? 3); m++) {
    (v = t.signal) == null || v.throwIfAborted(), n({ kind: "status", text: m === 0 ? "Thinking…" : "Fixing…" });
    const u = await t.model.complete(c, { schema: le, maxTokens: 600, signal: t.signal });
    a.rounds++, a.answers.push(u.text), a.promptTokens += u.promptTokens ?? 0, a.completionTokens += u.completionTokens ?? 0, c.push({ role: "assistant", content: u.text });
    let p;
    try {
      if (p = oe(u.text), !Array.isArray(p.actions)) throw new Error('the answer has no "actions" list');
    } catch (g) {
      a.badAnswers++, c.push({ role: "user", content: `That was not an answer I can use (${g.message}). Answer with JSON: {"thought": "...", "actions": [...]}.` });
      continue;
    }
    const k = p.actions.find((g) => g.tool === "ask"), j = k && we(t.thread, k.question);
    if (j) {
      c.push({ role: "user", content: `You asked that already, and the answer was: ${j}. Do not ask again: write the code.` });
      continue;
    }
    if (k && a.outcomes.every((g) => !g.ok))
      return a.turn = { kind: "question", question: k.question, options: (k.options ?? []).filter((g) => g.trim()).slice(0, 3) }, a.ms = Date.now() - e, a;
    const T = p.actions.filter((g) => g.tool !== "ask" && g.tool !== "say");
    if (f = p.actions.filter((g) => g.tool === "say").map((g) => g.text).join(`
`) || f, T.length === 0) break;
    const B = T.map((g) => xe(g, t.thread, i)).find(Boolean);
    if (B)
      return a.turn = B, a.ms = Date.now() - e, a;
    const L = [], M = [];
    if (d && JSON.stringify(T[0]) === d) break;
    p.thought && (b = p.thought);
    for (const g of T) {
      (_ = t.signal) == null || _.throwIfAborted(), n({ kind: "tool", name: g.tool, args: g });
      const q = s.run(g);
      if (a.outcomes.push(q), L.push(`${L.length + 1}. ${g.tool}: ${q.ok ? `ok, wrote ${q.note}` : `refused: ${q.note}`}`), !q.ok) {
        const O = (h = q.note.match(/Unknown symbol: (\w+)/)) == null ? void 0 : h[1];
        if (O && !Z(t.thread, O) && !i.some((R) => R.name === O) && !o.functions.some((R) => R.name === O))
          return a.turn = ve(O, g, i), a.ms = Date.now() - e, a;
        d = JSON.stringify(g), n({ kind: "diagnostics", messages: [q.note] }), c.push({
          role: "user",
          content: `Results:
${L.join(`
`)}
` + (M.length ? `Already written, do not repeat: ${M.join(" ")}
` : "") + `The refused action was not written, and the ones after it did not run. Answer with only the actions still needed, with the refused one fixed, or ask the user. Variables that exist now: ${X(i)}`
        });
        continue e;
      }
      M.push(q.note), g.tool === "add_variable" && !g.in && i.push({ name: g.name, type: g.type });
    }
    break;
  }
  a.text = t.engine.files()[r.file] ?? r.text;
  const x = ne(r.file, r.text, a.text);
  return a.turn = x.length ? { kind: "edits", summary: f || b || "Added the code.", edits: x } : { kind: "reply", text: f || (a.outcomes.length ? `I could not write it: ${a.outcomes[a.outcomes.length - 1].note}` : "I have nothing to add for that.") }, a.ms = Date.now() - e, a;
}
function ge(t) {
  const e = [], n = t.entries;
  for (let r = 0; r < n.length - 1; r++) {
    const o = n[r], s = n[r + 1];
    if (o.role !== "agent" || o.kind !== "question" || s.role !== "user" || !o.bindings) continue;
    const i = o.bindings[o.options.findIndex((l) => l.trim().toLowerCase() === s.text.trim().toLowerCase())];
    i && e.push(i);
  }
  return e;
}
function we(t, e) {
  var o;
  const n = (o = e.match(/^What is (\w+)\?/)) == null ? void 0 : o[1], r = t.entries;
  for (let s = 0; s < r.length - 1; s++) {
    const i = r[s], l = r[s + 1];
    if (i.role === "agent" && i.kind === "question" && l.role === "user" && (i.question === e || n && i.question.startsWith(`What is ${n}?`))) return l.text;
  }
}
const Z = (t, e) => t.entries.some((n) => n.role === "agent" && n.kind === "question" && n.question.startsWith(`What is ${e}?`)), be = { zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9", ten: "10", hundred: "100" }, ye = /* @__PURE__ */ new Set(["a", "an", "new", "in", "into", "as", "called", "named", "variable"]);
function xe(t, e, n) {
  if (t.tool !== "add_variable" || n.some((d) => d.name === t.name)) return;
  const r = e.entries.filter((d) => d.role === "user").map((d) => d.text.toLowerCase()).join(" ");
  if (Z(e, t.name)) return;
  const o = r.match(/[a-z_][a-z0-9_]*|"[^"]*"|\d+(\.\d+)?/g) ?? [], s = o.indexOf(t.name.toLowerCase());
  if (s < 0 || ye.has(o[s - 1] ?? "")) return;
  const i = t.value.match(/"[^"]*"|-?\d+(\.\d+)?|\btrue\b|\bfalse\b/g) ?? [], l = new Set(o.map((d) => be[d] ?? d)), c = i.length > 0 && i.every((d) => l.has(d.toLowerCase())), a = (t.value.replace(/"[^"]*"/g, "").match(/\b[A-Za-z_]\w*\b/g) ?? []).filter((d) => d !== "true" && d !== "false"), b = i.length === 0 && a.length > 0 && a.every((d) => n.some((x) => x.name === d));
  if (c || b) return;
  const f = n.filter((d) => d.type === t.type).slice(0, 2);
  return {
    kind: "question",
    question: `What is ${t.name}? There is no variable called ${t.name} here.`,
    options: [`a new ${t.type} variable ${t.name} = ${t.value}`, ...f.map((d) => `the variable ${d.name}`)],
    bindings: [{ kind: "new", type: t.type, name: t.name, value: t.value }, ...f.map((d) => ({ kind: "use", name: t.name, as: d.name }))]
  };
}
function ve(t, e, n) {
  const r = Object.values(e).filter((a) => typeof a == "string").join(" ");
  if (new RegExp(`\\b${t}\\s*\\(`).test(r))
    return { kind: "question", question: `What is ${t}? There is no function called ${t}.`, options: [`a new function ${t}`, "an expression instead of a call"] };
  const o = $e(t, r, n), s = (o ? [o] : ["int", "string"]).map((a) => ({ kind: "new", type: a, name: t, value: ke[a] ?? "()" })), i = n.filter((a) => !o || a.type === o).slice(0, 2).map((a) => ({ kind: "use", name: t, as: a.name })), l = [...s, ...i].slice(0, 3), c = (a) => a.kind === "new" ? `a new ${a.type} variable ${a.name} = ${a.value}` : `the variable ${a.as}`;
  return { kind: "question", question: `What is ${t}? There is no variable called ${t} here.`, options: l.map(c), bindings: l };
}
const ke = { int: "0", float: "0.0", decimal: "0d", string: '""', boolean: "false" };
function $e(t, e, n) {
  var i;
  const r = "(==|!=|>=|<=|>|<|\\+|-|\\*|/|%)", o = e.match(new RegExp(`\\b${t}\\s*${r}\\s*("[^"]*"|[\\w.]+)`)) ?? e.match(new RegExp(`("[^"]*"|[\\w.]+)\\s*${r}\\s*${t}\\b`));
  if (!o) return;
  const s = o[3] ?? o[1];
  return /^"/.test(s) ? "string" : /^-?\d+$/.test(s) ? "int" : /^-?\d+\.\d+d$/.test(s) ? "decimal" : /^-?\d+\.\d+$/.test(s) ? "float" : s === "true" || s === "false" ? "boolean" : (i = n.find((l) => l.name === s)) == null ? void 0 : i.type;
}
function _e(t, e) {
  const n = Date.now();
  return { id: "single", title: t, created: n, updated: n, ctx: e, entries: [{ role: "user", text: t, at: n }] };
}
function qe(t, e) {
  var i;
  const n = [];
  let r, o = "";
  for (const l of t.entries) {
    if (l.role === "user") {
      const c = n[n.length - 1];
      if (r && (c == null ? void 0 : c.role) === "user") {
        const a = (i = r.bindings) == null ? void 0 : i[r.options.findIndex((f) => f.trim().toLowerCase() === l.text.trim().toLowerCase())], b = (a == null ? void 0 : a.kind) === "new" ? ` (already written: ${a.type} ${a.name} = ${a.value};)` : (a == null ? void 0 : a.kind) === "use" ? ` (so write ${a.as} where the request says ${a.name})` : "";
        c.content += `
Clarified: ${r.question} → ${l.text}${b}`;
      } else
        n.push({ role: "user", content: `${o}Request: ${l.text}` }), o = "";
      r = void 0;
      continue;
    }
    if (r = l.kind === "question" ? l : void 0, l.kind === "reply" && n.push({ role: "assistant", content: JSON.stringify({ thought: "An answer in words.", actions: [{ tool: "say", text: l.text }] }) }), l.kind === "edits") {
      const c = l.edits.flatMap((a) => a.op === "edit" ? a.edits.map((b) => b.newText.trim()) : []).join(`
`);
      o += l.outcome === "discarded" ? `Earlier in this thread you wrote this, and the user discarded it:
${c}
` : `Earlier in this thread you added this, and it is in the file now:
${c}
`;
    }
  }
  const s = [...n].reverse().find((l) => l.role === "user");
  return s && (s.content = `${e}
${s.content}`), n;
}
function Ee(t) {
  return `You add code to a Ballerina program by choosing actions; the editor writes the Ballerina from them.
Answer only with JSON: {"thought": "<one short sentence>", "actions": [<action>, ...]}.

Actions:
${ue}

${t.map((e) => e.text).join(`

`)}

Rules:
- Do exactly what the request asks, nothing more: no extra variables, functions or prints it does not ask for.
- Use the variables that already exist; never add one with the same name. Call the functions listed with name(args).
- If the request names a variable or function that is not listed, write the code with that name anyway: the editor asks the
  user what it is. Use ask only when the request can mean two different things; never ask about something the code shows
  (types, values, which variables exist) or that the request says.
- When the user asks a question about the code instead of asking for code, answer with one say action.
- After the user answers, do what the request asked, using the answer.
- Expressions are Ballerina: string literals in double quotes, numbers as they are.
- If the request cannot be done with these actions, answer with a say action explaining why.`;
}
function Te(t, e) {
  const n = t.function ? `In function ${J(t.function)}` : "At module level (outside any function)", r = t.anchor ? t.inside ? `, inside the block of: ${t.anchor}` : `, after: ${t.anchor}` : "", o = t.functions.filter((s) => {
    var i;
    return s.name !== "main" && s.name !== ((i = t.function) == null ? void 0 : i.name);
  });
  return `${n}${r}
Variables that already exist (use them; never add them again): ${X(e)}
Functions you can call: ${o.length ? o.map(J).join("; ") : "none"}`;
}
const X = (t) => t.length ? t.map((e) => `${e.type} ${e.name}`).join(", ") : "none";
class z extends Error {
  constructor(e, n, r) {
    super(n), this.code = e, this.data = r;
  }
}
function Ae(t, e) {
  const n = JSON.parse(t.open("demo/agent", JSON.stringify(e)));
  if (n.error) throw new z(n.error.code, n.error.message);
  return {
    handle(r, o) {
      const s = JSON.parse(t.handle(r, JSON.stringify(o ?? null)));
      if (s.error) throw new z(s.error.code, s.error.message, s.error.data);
      return s.result;
    },
    files: () => JSON.parse(t.files())
  };
}
const N = "main.bal", je = 6;
async function Oe(t) {
  var n, r;
  const e = [];
  for (const o of t.tasks) {
    (n = t.signal) == null || n.throwIfAborted();
    const s = await Se(t.model, o, t.engine, t.signal);
    e.push(s), (r = t.onResult) == null || r.call(t, s, e.length);
  }
  return Ie(t.model.id, e);
}
async function Se(t, e, n, r) {
  var h, m;
  const o = { id: e.id, group: e.group, asked: [] };
  let s;
  try {
    s = Ce(n({ [N]: e.source }), e);
  } catch (u) {
    return { ...o, pass: !1, failure: `bad task: ${u.message}`, added: "" };
  }
  const i = _e(e.prompt, s), l = { rounds: 0, outcomes: [], answers: [], badAnswers: 0, promptTokens: 0, completionTokens: 0, ms: 0 };
  let c;
  const a = [];
  let b = 0;
  try {
    for (let u = 0; u < je; u++) {
      const p = await Q({ model: t, engine: n({ [N]: i.ctx.text }), thread: i, signal: r });
      if (l.rounds += p.rounds, l.outcomes.push(...p.outcomes), l.answers.push(...p.answers), l.badAnswers += p.badAnswers, l.promptTokens += p.promptTokens, l.completionTokens += p.completionTokens, l.ms += p.ms, c = p, p.turn.kind === "edits" && b < (((h = e.followUps) == null ? void 0 : h.length) ?? 0)) {
        a.push(...G(p.turn.edits));
        const T = Date.now();
        i.entries.push({ role: "agent", kind: "edits", summary: p.turn.summary, edits: p.turn.edits, outcome: "added", at: T }, { role: "user", text: e.followUps[b++], at: T }), i.ctx = { ...ie(i.ctx, p.turn.edits), text: p.text };
        continue;
      }
      if (p.turn.kind !== "question") break;
      o.asked.push(`${p.turn.question} [${p.turn.options.join(" | ")}]`);
      const k = (m = e.answers) == null ? void 0 : m[o.asked.length - 1];
      if (!k) break;
      const j = Date.now();
      i.entries.push({ role: "agent", kind: "question", question: p.turn.question, options: p.turn.options, bindings: p.turn.bindings, at: j }, { role: "user", text: k, at: j });
    }
  } catch (u) {
    if (r != null && r.aborted) throw u;
    return { ...o, pass: !1, failure: `agent error: ${u.message}`, added: "", report: l };
  }
  const f = c.turn;
  if (f.kind === "question") return { ...o, pass: !1, failure: `asked: ${o.asked[o.asked.length - 1]}`, added: "", report: l };
  if (e.asks && o.asked.length === 0)
    return { ...o, pass: !1, failure: "did not ask", added: f.kind === "reply" ? f.text : "", report: l };
  if (e.reply) {
    if (f.kind !== "reply") return { ...o, pass: !1, failure: "wrote code instead of answering", added: "", report: l };
    const u = e.reply.find((p) => !new RegExp(p, "i").test(f.text));
    return { ...o, pass: !u, failure: u && `reply missing /${u}/`, added: f.text, report: l };
  }
  if (f.kind === "reply") return { ...o, pass: !1, failure: `added nothing${a.length ? " after a follow-up" : ""}: ${f.text.slice(0, 120)}`, added: a.join(`
`), report: l };
  const d = f.edits.flatMap((u) => u.op === "edit" ? u.edits : []), x = [...a, ...G(f.edits)], v = (u) => ({ ...o, pass: !u, failure: u, added: x.join(`
`), report: l });
  if (d.some((u) => u.range.start.line !== u.range.end.line || u.range.start.column !== u.range.end.column))
    return v("changed existing code");
  const _ = n({ [N]: c.text }).handle("module.diagnostics", {}).filter((u) => u.severity === "error" && !/^unused variable/.test(u.message));
  if (_.length) return v(`does not compile: ${_[0].message}`);
  for (const u of e.expect ?? []) {
    const p = new RegExp(u, "m");
    if (!x.some((k) => p.test(k))) return v(`missing /${u}/`);
  }
  for (const u of e.reject ?? [])
    if (x.some((p) => new RegExp(u).test(p))) return v(`has /${u}/`);
  return v();
}
function G(t) {
  return t.flatMap((e) => e.op === "edit" ? e.edits : []).map((e) => e.newText).join("").split(`
`).map((e) => e.trim().replace(/\s+/g, " ")).filter(Boolean);
}
function Ce(t, e) {
  const n = ee(t.handle("module.outline", { statements: !0 }), e.at);
  if (!n) throw new Error(`no statement with "${e.at}"`);
  const r = e.where ?? "after", o = r === "inside" ? n.span.start.line : n.span.end.line, i = e.source.split(`
`)[n.span.start.line].match(/^\s*/)[0] + (r === "inside" ? "    " : "");
  return { file: N, text: e.source, mode: "insert", where: r, statement: n.span, line: o, indent: i };
}
function ee(t, e) {
  for (const n of t) {
    if (n.kind === "statement" && (n.source ?? "").split(`
`)[0].includes(e)) return n;
    const r = ee(n.children ?? [], e);
    if (r) return r;
  }
}
function Ie(t, e) {
  var s;
  const n = {};
  for (const i of e) {
    const l = n[s = i.group] ?? (n[s] = { passed: 0, total: 0 });
    l.total++, i.pass && l.passed++;
  }
  const r = e.filter((i) => i.report), o = (i) => r.length ? r.reduce((l, c) => l + i(c), 0) / r.length : 0;
  return {
    model: t,
    passed: e.filter((i) => i.pass).length,
    total: e.length,
    byGroup: n,
    avgMs: Math.round(o((i) => i.report.ms)),
    avgRounds: +o((i) => i.report.rounds).toFixed(2),
    avgCompletionTokens: Math.round(o((i) => i.report.completionTokens)),
    badAnswers: r.reduce((i, l) => i + l.report.badAnswers, 0),
    results: e
  };
}
const w = `import ballerina/io;

public function main() {
    int x = 5;
    string name = "bob";
    io:println(x, name);
}
`, $ = `import ballerina/io;

public function main() {
    int quantity = 3;
    decimal price = 4.50d;
    string customer = "ann";
    boolean member = true;
    int[] scores = [70, 45, 90];
    io:println(quantity, price, customer, member, scores);
}
`, Ne = `function isAdult(int age) returns boolean {
    boolean adult = age >= 18;
    return adult;
}

public function main() {
}
`, F = `import ballerina/io;

public function main() {
    int total = 120;
    if total > 100 {
        io:println("big");
    }
}
`, K = `function add(int a, int b) returns int {
    return a + b;
}

public function main() {
    int x = 4;
    int y = add(x, 2);
    _ = y;
}
`, V = [
  // Variables
  { id: "var-age", group: "variable", prompt: "a variable for the user's age, 18", source: w, at: "int x = 5;", expect: ["int \\w+ = 18;"] },
  { id: "var-greeting", group: "variable", prompt: 'store the greeting "Hello"', source: w, at: "int x = 5;", expect: ['string \\w+ = "Hello";'] },
  { id: "var-flag", group: "variable", prompt: "a flag saying the order is paid, true", source: w, at: "string name", expect: ["boolean \\w+ = true;"] },
  { id: "var-double", group: "variable", prompt: "a variable that is twice x", source: w, at: "string name", expect: ["int \\w+ = (x \\* 2|2 \\* x|x \\+ x);"] },
  { id: "var-total", group: "variable", prompt: "the total cost: quantity times price", source: $, at: "int[] scores", expect: ["decimal \\w+ = (quantity \\* price|price \\* quantity|<decimal>quantity \\* price|price \\* <decimal>quantity);"] },
  { id: "var-count", group: "variable", prompt: "how many scores there are", source: $, at: "int[] scores", expect: ["int \\w+ = scores\\.length\\(\\);"] },
  { id: "var-list", group: "variable", prompt: "a list of three city names: Colombo, Kandy, Galle", source: w, at: "int x = 5;", expect: ['string\\[\\] \\w+ = \\["Colombo", "Kandy", "Galle"\\];'] },
  { id: "var-greet-name", group: "variable", prompt: "a message saying hello to name", source: w, at: "string name", expect: ['string \\w+ = "[Hh]ello,? ?" \\+ name;'] },
  { id: "var-counter", group: "variable", prompt: "a counter starting at zero", source: w, at: "int x = 5;", expect: ["int \\w+ = 0;"] },
  { id: "var-assign", group: "variable", prompt: "set x to 10", source: w, at: "string name", expect: ["^x = 10;"], reject: ["int x"] },
  // Ifs
  { id: "if-greater", group: "if", prompt: 'if x is greater than 3, print "big"', source: w, at: "string name", expect: ["if x > 3 \\{", 'io:println\\("big"\\);'] },
  { id: "if-equal-string", group: "if", prompt: "if name is admin, print welcome", source: w, at: "string name", expect: ['if name == "admin" \\{', 'io:println\\("[Ww]elcome!?"\\);'] },
  { id: "if-else", group: "if", prompt: "if x is even print even, otherwise print odd", source: w, at: "string name", expect: ["if x % 2 == 0 \\{", 'io:println\\("even"\\);', "\\} else \\{", 'io:println\\("odd"\\);'] },
  { id: "if-member", group: "if", prompt: 'when the customer is a member, print "discount"', source: $, at: "int[] scores", expect: ["if member( == true)? \\{", 'io:println\\("discount"\\);'] },
  { id: "if-empty-list", group: "if", prompt: 'if there are no scores, print "none"', source: $, at: "int[] scores", expect: ["if scores\\.length\\(\\) == 0 \\{", 'io:println\\("none"\\);'] },
  { id: "if-range", group: "if", prompt: 'if quantity is from 1 to 10 (both included), print "ok"', source: $, at: "int[] scores", expect: ["if quantity >= 1 && quantity <= 10 \\{|if quantity > 0 && quantity < 11 \\{|if quantity >= 1 && quantity < 11 \\{|if quantity > 0 && quantity <= 10 \\{", 'io:println\\("ok"\\);'] },
  { id: "if-return", group: "if", prompt: "if age is negative, return false", source: Ne, at: "boolean adult", where: "after", expect: ["if age < 0 \\{", "return false;"] },
  { id: "if-inside", group: "if", prompt: "print the total", source: F, at: "if total > 100", where: "inside", expect: ["io:println\\(total\\);"] },
  { id: "if-nested", group: "if", prompt: 'if total is above 1000, print "huge"', source: F, at: "if total > 100", where: "inside", expect: ["if total > 1000 \\{", 'io:println\\("huge"\\);'] },
  { id: "if-not", group: "if", prompt: 'if the customer is not a member, print "join us"', source: $, at: "int[] scores", expect: ["if !member|if member == false|if member != true", 'io:println\\("join us"\\);'] },
  // Functions
  { id: "fn-add", group: "function", prompt: "a function that multiplies two integers", source: w, at: "int x = 5;", expect: ["function \\w+\\(int \\w+, int \\w+\\) returns int \\{", "return \\w+ \\* \\w+;"] },
  { id: "fn-even", group: "function", prompt: "a function isEven that takes an int and returns a boolean", source: w, at: "int x = 5;", expect: ["function isEven\\(int \\w+\\) returns boolean \\{", "return \\w+ % 2 == 0;"] },
  { id: "fn-greet", group: "function", prompt: 'a function greet that takes a name and returns "Hello, " plus the name', source: w, at: "int x = 5;", expect: ["function greet\\(string \\w+\\) returns string \\{", 'return "Hello, " \\+ \\w+;'] },
  { id: "fn-area", group: "function", prompt: "a function for the area of a rectangle from its width and height, as floats", source: w, at: "int x = 5;", expect: ["function \\w+\\(float \\w+, float \\w+\\) returns float \\{", "return \\w+ \\* \\w+;"] },
  { id: "fn-hello", group: "function", prompt: "a function sayHello that prints hello", source: w, at: "int x = 5;", expect: ["function sayHello\\(\\) \\{", 'io:println\\("[Hh]ello!?"\\);'] },
  { id: "fn-max", group: "function", prompt: "a function max that returns the larger of two ints", source: w, at: "int x = 5;", expect: ["function max\\(int \\w+, int \\w+\\) returns int \\{", "return"] },
  // Several steps
  { id: "combo-var-if", group: "combo", prompt: 'a counter set to 0, and if it is 0 print "empty"', source: w, at: "string name", expect: ["int \\w+ = 0;", "if \\w+ == 0 \\{", 'io:println\\("empty"\\);'] },
  { id: "combo-if-var", group: "combo", prompt: "if x is more than 2, keep x minus 2 in a variable and print it", source: w, at: "string name", expect: ["if x > 2 \\{", "int \\w+ = x - 2;", "io:println\\(\\w+\\);"] },
  { id: "combo-call", group: "combo", prompt: "a variable holding add of y and 10", source: K, at: "int y = add", expect: ["int \\w+ = add\\(y, 10\\);"] },
  // Asking first: the request names something that does not exist, or is vague
  { id: "ask-unknown-var", group: "ask", prompt: 'if a is greater than 10, print "big"', source: w, at: "string name", asks: !0, answers: ["a new int variable a = 0"], expect: ["int a = 0;", "if a > 10 \\{", 'io:println\\("big"\\);'] },
  { id: "ask-unknown-operand", group: "ask", prompt: "add b to x and keep it in total", source: w, at: "string name", asks: !0, answers: ["b is a new int variable, 5"], expect: ["int b = 5;", "int total = (x \\+ b|b \\+ x);"] },
  { id: "ask-unknown-fn", group: "ask", prompt: "keep the tax of the price in a variable", source: $, at: "int[] scores", asks: !0, answers: ["the tax is 10% of the price: price * 0.1d"], expect: ["decimal \\w+ = price \\* 0\\.1d;"] },
  { id: "ask-pick-existing", group: "ask", prompt: 'if the counter is above 5, print "many"', source: w, at: "string name", asks: !0, answers: ["the variable x"], expect: ["if x > 5 \\{", 'io:println\\("many"\\);'] },
  { id: "ask-vague", group: "ask", prompt: 'if the discount applies, print "yes"', source: $, at: "int[] scores", asks: !0, answers: ["when the customer is a member"], expect: ["if member( == true)? \\{", 'io:println\\("yes"\\);'] },
  // Questions about the code: an answer in words
  { id: "chat-scores", group: "chat", prompt: "what does the variable scores hold?", source: $, at: "int[] scores", reply: ["70|45|90|list|array|int\\[\\]"] },
  { id: "chat-scope", group: "chat", prompt: "which variables can I use here?", source: w, at: "string name", reply: ["\\bx\\b", "\\bname\\b"] },
  // Follow-ups in the same thread, after the first code is added
  { id: "thread-print", group: "thread", prompt: "a variable total, the sum of x and 10", source: w, at: "string name", followUps: ["now print total"], expect: ["int total = (x \\+ 10|10 \\+ x);", "io:println\\(total\\);"] },
  { id: "thread-if", group: "thread", prompt: "a counter set to 0", source: w, at: "string name", followUps: ['if the counter is 0, print "empty"'], expect: ["int counter = 0;", "if counter == 0 \\{", 'io:println\\("empty"\\);'] },
  { id: "combo-fn-use", group: "combo", prompt: "a function square of an int, and a variable with the square of x", source: K, at: "int y = add", expect: ["function square\\(int \\w+\\) returns int \\{", "return \\w+ \\* \\w+;", "int \\w+ = square\\(x\\);"] }
], Le = "Qwen3.5-2B-q4f16_1-MLC";
async function Me(t, e) {
  if (!("gpu" in navigator)) throw new Error("Generate with AI needs WebGPU: a recent Chrome or Edge, or Safari 26.");
  const { CreateMLCEngine: n } = await import("./nbalc-index-D4WopWI9.js");
  let r;
  try {
    r = await n(t, { initProgressCallback: e });
  } catch (o) {
    const s = o instanceof Error ? o.message : String(o);
    throw new Error(/Cache|quota|network/i.test(s) ? `The model could not be downloaded and kept (it needs about 1.5 GB of free disk space for the browser): ${s}` : `The model could not be loaded: ${s}`);
  }
  return {
    id: `${t} (WebLLM)`,
    async complete(o, s = {}) {
      var l, c, a, b, f;
      const i = () => r.interruptGenerate();
      (l = s.signal) == null || l.addEventListener("abort", i, { once: !0 });
      try {
        const d = await r.chat.completions.create({
          messages: o,
          temperature: 0,
          max_tokens: s.maxTokens ?? 512,
          response_format: s.schema ? { type: "json_object", schema: JSON.stringify(s.schema) } : void 0,
          extra_body: { enable_thinking: !1 }
        });
        return (c = s.signal) == null || c.throwIfAborted(), { text: d.choices[0].message.content ?? "", promptTokens: (a = d.usage) == null ? void 0 : a.prompt_tokens, completionTokens: (b = d.usage) == null ? void 0 : b.completion_tokens };
      } finally {
        (f = s.signal) == null || f.removeEventListener("abort", i);
      }
    }
  };
}
const te = self, C = (t) => te.postMessage(t);
let A, Re, I;
const U = /* @__PURE__ */ new Map();
function We() {
  return Re ?? (Re = (async () => {
    const t = A.engineBase.endsWith("/") ? A.engineBase : A.engineBase + "/", e = await import(
      /* @vite-ignore */
      t + "nb_engine_wasm.js"
    );
    return await e.default(t + "nb_engine_wasm_bg.wasm"), e;
  })());
}
function He(t) {
  const e = A.model;
  return I ?? (I = "baseUrl" in e ? Promise.resolve(re(e)) : Me(e.webllm ?? Le, (n) => t({ kind: "status", text: `Loading the model… ${Math.round(n.progress * 100)}%` }))), I.catch(() => I = void 0), I;
}
te.onmessage = async (t) => {
  var s;
  const e = t.data;
  if (e.type === "init") {
    A = e;
    return;
  }
  if (e.type === "cancel") {
    (s = U.get(e.id)) == null || s.abort();
    return;
  }
  const n = e.id, r = new AbortController();
  U.set(n, r);
  const o = (i) => C({ type: "event", id: n, event: i });
  try {
    if (!A) throw new Error("the agent worker has no configuration");
    const [i, l] = await Promise.all([We(), He(o)]), c = (a) => Ae(new i.WasmEngine(), a);
    if (e.type === "turn") {
      const { ctx: a } = e.thread, b = await Q({ model: l, engine: c({ [a.file]: a.text }), thread: e.thread, onEvent: o, signal: r.signal });
      C({ type: "done", id: n, turn: b.turn });
    } else if (e.type === "eval") {
      const a = e.only, b = a ? V.filter((d) => a.some((x) => d.id.startsWith(x))) : V, f = await Oe({
        model: l,
        tasks: b,
        engine: c,
        signal: r.signal,
        onResult: (d, x) => C({ type: "evalResult", id: n, result: d, done: x, total: b.length })
      });
      C({ type: "done", id: n, summary: f });
    }
  } catch (i) {
    C({ type: "error", id: n, message: r.signal.aborted ? "cancelled" : i instanceof Error ? i.message : String(i) });
  } finally {
    U.delete(n);
  }
};
