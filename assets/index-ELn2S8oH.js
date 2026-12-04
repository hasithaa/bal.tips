(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function n(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=n(s);fetch(s.href,o)}})();const Te=`[package]
org = "baltips"
name = "functions"
version = "0.1.0"
distribution = "nbalc-preview-19586d0"
`,Pe='# Functions\n\nName a piece of work, give it inputs and get a result back.\n\nA function lists its parameters with their types, and `returns` gives the type of its result. `return` ends the function with that value. A function with no `returns` gives back nothing.\n\nA parameter can have a default value, as `greeting` has: a call can leave it out, or name it, as in `greet("Ballerina", greeting = "Welcome")`.\n\nA rest parameter (`int... numbers`) takes any number of values, which the function sees as a list (`int[]`).\n\n`main` is where the program starts: **Run** calls it.\n\n## Try it in the editor\n\nOpen **About this project**: it lists the functions this file declares, with their parameters and return types. Then press **+** after the last statement in `main` and type `add`: the palette offers the function with its parameters, and writes `int addResult = add(0, 0);`, its result kept in a variable of its return type. Change the arguments, and use `addResult` (for example `io:println(addResult);`): a variable never used is an error.\n\n## Output\n\n```\n5\nHello, Ballerina!\nWelcome, Ballerina!\nagain\nagain\n10\n```\n',We=`import ballerina/io;

// A function takes typed parameters and says what it returns.
function add(int a, int b) returns int {
    return a + b;
}

// A parameter can have a default value.
function greet(string name, string greeting = "Hello") returns string {
    return greeting + ", " + name + "!";
}

// A function that returns nothing leaves out \`returns\`.
function printTwice(string text) {
    io:println(text);
    io:println(text);
}

// A rest parameter takes any number of values, as a list.
function total(int... numbers) returns int {
    int sum = 0;
    foreach int n in numbers {
        sum += n;
    }
    return sum;
}

public function main() {
    io:println(add(2, 3));
    io:println(greet("Ballerina"));
    io:println(greet("Ballerina", greeting = "Welcome"));
    printTwice("again");
    io:println(total(1, 2, 3, 4));
}
`,He=`[package]
org = "baltips"
name = "hello_world"
version = "0.1.0"
distribution = "nbalc-preview-19586d0"
`,Fe=`# Hello World

A program that prints a line.

A Ballerina program starts at \`main\`, a public function of the module. \`io:println\` from the \`ballerina/io\` module prints its arguments and a new line.

Press **Run** to run it here, in your browser. Change it as you like: your copy is kept in this browser, and **Reset** brings back the example.

## Try it in the editor

On the \`io:println\` line, press **+** after the statement to add another one, and move through the list to see each one shadowed in the code before it is written.

## Output

\`\`\`
Hello, World!
\`\`\`
`,Ie=`import ballerina/io;

public function main() {
    io:println("Hello, World!");
}
`,qe=`[package]
org = "baltips"
name = "if_else"
version = "0.1.0"
distribution = "nbalc-preview-19586d0"
`,ze="# If / else\n\nRun a block only when a condition holds.\n\n`if` takes a `boolean` condition and runs its block when the condition is `true`. There are no parentheses around the condition, and the braces are always needed.\n\n`else` gives the block to run when the condition is `false`, and `else if` checks the next condition. Only the first block whose condition holds runs.\n\n## Try it in the editor\n\nPress **+** after `int temperature = 28;` and choose **if**. It writes `if true {` with `true` selected and the helper open for a `boolean`: type a condition such as `temperature > 25` and it replaces `true`.\n\n## Output\n\n```\nIt is warm.\nNo coat needed.\nPleasant\n```\n",Je=`import ballerina/io;

public function main() {
    int temperature = 28;

    // The block runs only when the condition is true.
    if temperature > 25 {
        io:println("It is warm.");
    }

    // \`else\` runs when the condition is false.
    if temperature < 10 {
        io:println("Take a coat.");
    } else {
        io:println("No coat needed.");
    }

    // \`else if\` tries one condition after another; the first true one runs.
    if temperature >= 30 {
        io:println("Hot");
    } else if temperature >= 20 {
        io:println("Pleasant");
    } else {
        io:println("Cool");
    }
}
`,Ke=`[package]
org = "baltips"
name = "loops"
version = "0.1.0"
distribution = "nbalc-preview-19586d0"
`,Ue="# Loops\n\nRepeat a block with `foreach` and `while`.\n\n`foreach` runs its block once for each member of a list, a map's values, a string's characters or a range. The loop variable has a type, here `string` and `int`.\n\n`a ..< b` is the range from `a` up to but not including `b`; `a ... b` includes `b`.\n\n`while` checks its `boolean` condition before each round and stops when it is `false`.\n\n`continue` skips the rest of the block and starts the next round; `break` leaves the loop.\n\n## Try it in the editor\n\nPress **+** and choose **foreach**. It writes `foreach int item in [1, 2, 3] {` with the list selected and the helper open for an `int[]`: type `0 ..< 5` or the name of a list to loop over it instead. Until the block uses `item`, Ballerina reports it as an unused variable.\n\n## Output\n\n```\napple\nbanana\ncherry\nsum: 6\nn: 81\nodd: 1\nodd: 3\nodd: 5\nodd: 7\n```\n",Ve=`import ballerina/io;

public function main() {
    // \`foreach\` runs its block once for each member of a list.
    string[] fruits = ["apple", "banana", "cherry"];
    foreach string fruit in fruits {
        io:println(fruit);
    }

    // \`0 ..< 4\` is the range 0, 1, 2, 3.
    int sum = 0;
    foreach int i in 0 ..< 4 {
        sum += i;
    }
    io:println("sum: ", sum);

    // \`while\` repeats while its condition is true.
    int n = 1;
    while n < 50 {
        n *= 3;
    }
    io:println("n: ", n);

    // \`continue\` skips to the next round; \`break\` leaves the loop.
    foreach int k in 1 ... 10 {
        if k % 2 == 0 {
            continue;
        }
        if k > 7 {
            break;
        }
        io:println("odd: ", k);
    }
}
`,Ye=`[package]
org = "baltips"
name = "variables"
version = "0.1.0"
distribution = "nbalc-preview-19586d0"
`,Qe="# Variables and types\n\nName a value and say what type it is.\n\nA variable is declared with its type, its name and a starting value: `int count = 3;`. The type says which values it can hold: `int`, `float` and `decimal` for numbers, `string` for text, `boolean` for `true` or `false`.\n\nA variable can be assigned a new value of the same type. Declared `final`, it keeps its first value. A list's type names its members' type (`int[]`), and so does a map's (`map<string>`).\n\n## Try it in the editor\n\nPress **+** after a statement and choose **variable**. Pick a type with ↑↓ and type a name: the shadow shows the declaration, and Enter writes it with its starting value selected, ready to replace. Ballerina reports a variable that is never used as an error, so use it in the next line.\n\n## Output\n\n```\nBallerina has 3 items at 19.99 each.\nratio: 0.75, done: false\ncount: 4, done: true\nHello, Ballerina\n3 scores; the first is 90\nTokyo\n```\n",Xe=`import ballerina/io;

public function main() {
    // A variable has a type, a name and a value.
    int count = 3;
    float ratio = 0.75;
    decimal price = 19.99;
    string name = "Ballerina";
    boolean done = false;

    io:println(name, " has ", count, " items at ", price, " each.");
    io:println("ratio: ", ratio, ", done: ", done);

    // A variable can be given a new value of its type.
    count = count + 1;
    done = true;
    io:println("count: ", count, ", done: ", done);

    // \`final\` makes a variable that cannot be assigned again.
    final string greeting = "Hello, " + name;
    io:println(greeting);

    // Lists and maps: the member type is part of the type.
    int[] scores = [90, 75, 82];
    map<string> capitals = {"Sri Lanka": "Colombo", "Japan": "Tokyo"};
    io:println(scores.length(), " scores; the first is ", scores[0]);
    io:println(capitals["Japan"]);
}
`,Ge=[{category:"Basics",examples:["hello-world","variables","if-else","loops","functions"]}],we=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function Z(e){return we(e).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(t,n,i)=>/^(https?:|#|\.)/.test(i)?`<a href="${i}" target="_blank" rel="noopener">${n}</a>`:n)}function Ze(e){const t=[],n=e.replace(/\r\n/g,`
`).split(`
`);let i=[],s=[];const o=()=>{i.length&&t.push(`<p>${Z(i.join(" "))}</p>`),s.length&&t.push(`<ul>${s.map(l=>`<li>${Z(l)}</li>`).join("")}</ul>`),i=[],s=[]};for(let l=0;l<n.length;l++){const f=n[l];if(f.startsWith("```")){o();const v=[];for(l++;l<n.length&&!n[l].startsWith("```");l++)v.push(n[l]);t.push(`<pre><code>${we(v.join(`
`))}</code></pre>`)}else if(/^#{1,4}\s/.test(f)){o();const v=f.indexOf(" ");t.push(`<h${v}>${Z(f.slice(v+1))}</h${v}>`)}else/^\s*[-*]\s/.test(f)?(i.length&&o(),s.push(f.replace(/^\s*[-*]\s/,""))):f.trim()?s.length&&/^\s/.test(f)?s[s.length-1]+=" "+f.trim():(s.length&&o(),i.push(f.trim())):o()}return o(),t.join(`
`)}const ve=e=>{var t;return(t=/^#\s+(.+)$/m.exec(e))==null?void 0:t[1].trim()};function et(e){const t=e.split(/\n\s*\n/).map(n=>n.trim()).find(n=>n&&!n.startsWith("#")&&!n.startsWith("```"));return t==null?void 0:t.replace(/`|\*\*/g,"")}function se(e){const t=/^##\s+Output\s*\n+```[^\n]*\n([\s\S]*?)\n```/m.exec(e);return t==null?void 0:t[1]}const tt=Object.assign({"../examples/functions/Ballerina.toml":Te,"../examples/functions/README.md":Pe,"../examples/functions/main.bal":We,"../examples/hello-world/Ballerina.toml":He,"../examples/hello-world/README.md":Fe,"../examples/hello-world/main.bal":Ie,"../examples/if-else/Ballerina.toml":qe,"../examples/if-else/README.md":ze,"../examples/if-else/main.bal":Je,"../examples/loops/Ballerina.toml":Ke,"../examples/loops/README.md":Ue,"../examples/loops/main.bal":Ve,"../examples/variables/Ballerina.toml":Ye,"../examples/variables/README.md":Qe,"../examples/variables/main.bal":Xe}),nt=e=>e.split("/").at(-2)??"";function ae(e,t){const n=i=>{const s=["README.md","Ballerina.toml","main.bal","service.bal"].indexOf(i);return s<0?9:s};return n(e.path)-n(t.path)||e.path.localeCompare(t.path)}const U=Ge.flatMap(({category:e,examples:t})=>t.map(n=>{var o;const i=Object.entries(tt).filter(([l])=>nt(l)===n).map(([l,f])=>({path:l.split("/").at(-1)??"",content:f})).sort(ae),s=((o=i.find(l=>l.path==="README.md"))==null?void 0:o.content)??"";return{id:n,category:e,title:ve(s)??n,summary:et(s)??"",output:se(s),files:i}}));function st(){return[...new Set(U.map(e=>e.category))]}const ke=e=>U.find(t=>t.id===e),at=e=>e.replace(/\/\/.*$/gm,"").replace(/"(?:[^"\\]|\\.)*"/g,'""');function ee(e,t){let n=0,i=!1;const s=[];for(let o=t;o<e.length;o++){const l=at(e[o]);s.push(l);for(const f of l)f==="{"?(n++,i=!0):f==="}"&&n--;if(i&&n<=0)return{text:s.join(`
`),end:o}}return{text:s.join(`
`),end:e.length-1}}function it(e){var A;const t=[],n=[],i=[],s=[],o=new Map;for(const p of e.filter(d=>d.path.endsWith(".bal"))){const d=p.content.split(`
`);for(let r=0;r<d.length;r++){const b=d[r].trim();if(/^\s/.test(d[r])&&!b.startsWith("}"))continue;let u;if(u=/^import\s+([\w.]+)\/([\w.]+)(?:\s+as\s+(\w+))?/.exec(b))o.set(u[3]??u[2].split(".").pop(),`${u[1]}/${u[2]}`);else if(u=/^(?:public\s+)?(?:isolated\s+)?function\s+(\w+)\s*(\([^)]*\))\s*(returns\s+[^{]+)?/.exec(b)){const _=ee(d,r),k={id:`fn:${u[1]}`,kind:u[1]==="main"?"main":"function",name:u[1],detail:`${u[2]}${u[3]?" "+u[3].trim():""}`,file:p.path,line:r+1};(u[1]==="main"?t:[]).push(k),u[1]==="main"?i.push({node:k,text:_.text}):n.push({node:k,text:_.text}),r=_.end}else if(u=/^(?:isolated\s+)?service\s+(?:[\w:]+\s+)?([^\s{]*)\s*on\s+([^{]+)/.exec(b)){const _=ee(d,r),k={id:`svc:${r}:${p.path}`,kind:"service",name:u[1]||"/",detail:`on ${u[2].trim()}`,file:p.path,line:r+1,parts:[]},P=d.slice(r,_.end+1);for(let $=1;$<P.length;$++){const O=/^\s*(?:isolated\s+)?(resource|remote)\s+function\s+([\w.]+)\s*(.*?)\s*\(/.exec(P[$]);if(!O)continue;const de=ee(P,$),ue={id:`${k.id}:${$}`,kind:"resource",name:O[1]==="resource"?`${O[2]} ${k.name==="/"?"":k.name}/${O[3]==="."?"":O[3]}`.replace(/\/+/g,"/"):O[2],detail:O[1],file:p.path,line:r+$+1};k.parts.push(ue),i.push({node:ue,text:de.text}),$=de.end}t.push(k),r=_.end}else(u=/^(?:public\s+)?listener\s+([\w:]+)\s+(\w+)/.exec(b))?t.push({id:`lsn:${u[2]}`,kind:"listener",name:u[2],detail:u[1],file:p.path,line:r+1}):(u=/^(?:public\s+)?(?:final\s+)?(?:isolated\s+)?([\w]+:\w*Client|client\s+object\s*\{[^}]*\})\s+(\w+)\s*=/.exec(b))&&s.push({id:`cl:${u[2]}`,kind:"client",name:u[2],detail:u[1],file:p.path,line:r+1})}}const l=new Map(n.map(p=>[p.node.name,p])),f=[],v=new Map,N=p=>{const d=new Set;for(const r of p.text.matchAll(new RegExp("(?<![\\w.:>])(\\w+)\\s*\\(","g")))l.has(r[1])&&r[1]!==p.node.name&&d.add(`fn:${r[1]}`);for(const r of p.text.matchAll(/(?:self\.)?(\w+)\s*->/g))s.some(b=>b.name===r[1])&&d.add(`cl:${r[1]}`);for(const r of p.text.matchAll(new RegExp("(?<![\\w.])(\\w+):\\w+\\s*\\(","g"))){const b=o.get(r[1]);b&&(v.has(r[1])||v.set(r[1],{id:`mod:${r[1]}`,kind:"module",name:b,detail:`${r[1]}:`,file:p.node.file,line:1}),d.add(`mod:${r[1]}`))}return d};for(const p of[...i,...n])for(const d of N(p))f.push([p.node.id,d]);const E=new Map,c=(p,d,r)=>{if(!(r.has(p)||(E.get(p)??-1)>=d)){E.set(p,d),r.add(p);for(const[b,u]of f)b===p&&u.startsWith("fn:")&&c(u,d+1,r);r.delete(p)}};for(const p of i)for(const[d,r]of f)d===p.node.id&&r.startsWith("fn:")&&c(r,0,new Set([d]));const h=[];for(const p of n){const d=E.get(p.node.id)??-1;(h[A=d<0?999:d]??(h[A]=[])).push(p.node)}return{entries:t,layers:h.filter(Boolean),uses:[...s,...v.values()],edges:f}}function ot(e){const t={};let n=!1;for(const i of e.split(`
`)){const s=i.trim();if(s.startsWith("["))n=s==="[package]";else if(n){const o=/^([\w-]+)\s*=\s*"([^"]*)"/.exec(s);o&&(t[o[1]]=o[2])}}return t}const rt=[["function",/^(?:public\s+)?(?:isolated\s+)?function\s+(\w+)\s*(\([^)]*\))\s*(returns\s+[^{]+)?/,e=>[e[1],`${e[2]}${e[3]?" "+e[3].trim():""}`]],["service",/^(?:isolated\s+)?service\s+(?:([\w:]+)\s+)?([^\s{]*)\s*on\s+([^{]+)/,e=>[e[2]||"/",`on ${e[3].trim()}${e[1]?` (${e[1]})`:""}`]],["type",/^(?:public\s+)?type\s+(\w+)\s+([^;{]+)/,e=>[e[1],e[2].trim().split(/\s+/)[0]]],["listener",/^(?:public\s+)?listener\s+([\w:]+)\s+(\w+)/,e=>[e[2],e[1]]],["configurable",/^configurable\s+([\w:\[\]<>|?]+)\s+(\w+)/,e=>[e[2],e[1]]],["constant",/^(?:public\s+)?const\s+(?:([\w:]+)\s+)?(\w+)\s*=/,e=>[e[2],e[1]??""]],["variable",/^(?:public\s+)?(?:final\s+)?(?:isolated\s+)?([\w:\[\]<>|?]+)\s+(\w+)\s*=/,e=>[e[2],e[1]]]];function lt(e){var s;const t=((s=e.find(o=>o.path==="Ballerina.toml"))==null?void 0:s.content)??"",n=new Set,i=[];for(const o of e.filter(l=>l.path.endsWith(".bal"))){let l=0;o.content.split(`
`).forEach((f,v)=>{var h,A;const N=l===0;if(l+=(((h=f.match(/{/g))==null?void 0:h.length)??0)-(((A=f.match(/}/g))==null?void 0:A.length)??0),!N)return;const E=f.trim(),c=/^import\s+([\w./]+)/.exec(E);if(c){n.add(c[1]);return}for(const[p,d,r]of rt){const b=d.exec(E);if(!b)continue;const[u,_]=r(b);i.push({kind:p,name:u,detail:_,file:o.path,line:v+1});break}})}return{package:ot(t),imports:[...n],declarations:i,files:e.map(o=>({path:o.path,lines:o.content.split(`
`).length}))}}const ye="baltips.projects.v1";function V(){try{const e=JSON.parse(localStorage.getItem(ye)??"");return Array.isArray(e.projects)?e:{projects:[]}}catch{return{projects:[]}}}function xe(e){try{localStorage.setItem(ye,JSON.stringify(e))}catch{}}function ie(){return V().projects.sort((e,t)=>t.updated-e.updated)}const ct=e=>V().projects.find(t=>t.id===e);function oe(e){const t=V();e.updated=Date.now(),t.projects=[...t.projects.filter(n=>n.id!==e.id),e],xe(t)}function pt(e){const t=V();t.projects=t.projects.filter(n=>n.id!==e),xe(t)}function $e(e,t,n){const i=Date.now(),s={id:`p${i.toString(36)}${Math.random().toString(36).slice(2,6)}`,name:e,example:n,files:t,created:i,updated:i};return oe(s),s}let te="";function dt(e){const t=e.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")||"project";return[{path:"Ballerina.toml",content:`[package]
org = "me"
name = "${/^[a-z]/.test(t)?t:"p_"+t}"
version = "0.1.0"
distribution = "nbalc-preview${te?"-"+te:""}"
`},{path:"main.bal",content:`import ballerina/io;

public function main() {
    io:println("Hello from my project");
}
`}]}const a=(e,t={},...n)=>{const i=document.createElement(e);for(const[s,o]of Object.entries(t))i.setAttribute(s,o);return i.append(...n),i},B=(e,t="btn",n="")=>a("button",{class:t,type:"button",...n?{title:n}:{}},e),D=e=>e.endsWith(".bal"),ut=(e,t)=>e.length===t.length&&e.every((n,i)=>n.path===t[i].path&&n.content===t[i].content),re=a("span",{class:"project-title"}),_e=a("span",{class:"state","aria-live":"polite"}),le=B("Project map","btn","The project at a glance: its entry points, functions and what they use; each goes to its code"),ce=B("Examples","btn","Load an example"),Ee=B("+ New project"),z=B("▶ Run","btn primary","Run main (Ctrl/Cmd+Enter)"),Ae=a("nav",{class:"files","aria-label":"Files"}),je=B("+ File","btn small"),Ce=B("Rename","btn small"),Be=B("Delete","btn small danger"),Me=a("nav",{class:"list","aria-label":"My projects"}),I=a("div",{class:"pane-head"}),j=a("div",{class:"pane-body"}),mt=a("section",{class:"side-pane"},I,j),Oe=a("div",{class:"pane-head"}),ne=a("div",{class:"editor"}),ft=a("section",{class:"code-pane"},Oe,ne),Re=a("div",{class:"split"},ft,mt),J=a("div",{class:"pane-head"}),S=a("pre",{class:"out","aria-live":"polite"}),Y=a("input",{type:"search",placeholder:"Search examples","aria-label":"Search examples"}),R=a("nav",{class:"list","aria-label":"Examples"}),H=a("aside",{class:"drawer",hidden:""},a("div",{class:"pane-head"},a("span",{},"Examples"),a("span",{class:"grow"}),W(()=>G(!1),"Close the examples")),a("div",{class:"drawer-body"},a("p",{class:"empty"},"Opening an example starts a new project from it."),Y,R));function W(e,t){const n=a("button",{class:"x",type:"button","aria-label":t,title:t},"×");return n.onclick=e,n}document.getElementById("app").append(a("header",{class:"top"},a("a",{class:"brand",href:"#/",title:"bal.tips: Ballerina by example"},"bal",a("span",{},".tips")),re,_e,a("div",{class:"grow"}),le,ce,Ee,z),a("div",{class:"work"},a("aside",{class:"explorer"},a("div",{class:"section-head"},a("h2",{},"Project"),a("span",{class:"grow"}),je),Ae,a("div",{class:"actions"},Ce,Be),a("div",{class:"section-head"},a("h2",{},"My projects")),Me),a("main",{class:"center"},Re,a("section",{class:"output"},J,S)),H));let g=null,y=[],x="",m=null,w=null;function Se(e){const t=new Set(ie().map(i=>i.name));let n=e;for(let i=2;t.has(n);i++)n=`${e} (${i})`;return n}function me(e){return $e(Se(e.title),e.files.map(t=>({...t})),e.id)}function ht(){const[,e,t]=location.hash.split("/");let n=e==="project"?ct(t??""):void 0;if(!n&&e==="example"){const s=ke(t??"");s&&(n=me(s))}n??(n=ie()[0]??me(U[0]));const i=`#/project/${n.id}`;return location.hash!==i&&history.replaceState(null,"",i),n}const C=()=>y.filter(e=>D(e.path)),T=()=>y.find(e=>e.path==="README.md");function Q(e){e=[...e].sort(ae),!(!g||ut(e,y))&&(y=e,g.files=e,oe(g),M())}function gt(e){Q([...y.filter(t=>!D(t.path)),...e])}function bt(e,t){Q(y.map(n=>n.path===e?{...n,content:t}:n))}function pe(){if(!g)return;const e=g.example?ke(g.example):void 0;re.textContent=g.name,_e.textContent=e?`Saved in this browser · from the example ${e.title}`:"Saved in this browser",document.title=`${g.name} · bal.tips`,le.classList.toggle("on",(m==null?void 0:m.kind)==="overview")}function M(){Ae.replaceChildren(...y.map(n=>{const i=D(n.path)?n.path===x:n.path==="README.md"&&(m==null?void 0:m.kind)==="readme"||(m==null?void 0:m.kind)==="file"&&m.path===n.path,s=a("button",{type:"button",class:`file ${n.path.split(".").pop()}`,"data-path":n.path,...i?{"aria-current":"true"}:{}},a("span",{class:"icon"}),a("span",{class:"name"},n.path));if(s.onclick=()=>K(n.path),n.path!=="Ballerina.toml"&&!(D(n.path)&&C().length===1)){const o=W(()=>be(n.path),`Delete ${n.path}`);o.onclick=l=>{l.stopPropagation(),be(n.path)},s.append(o)}return s}));const e=(g==null?void 0:g.id)??null,t=ie();Me.replaceChildren(...t.map(n=>{const i=a("a",{href:`#/project/${n.id}`},n.name);return n.id===e&&i.setAttribute("aria-current","page"),i}))}function F(){Oe.replaceChildren(a("span",{class:"file-name"},x))}function X(){var e;if(Re.classList.toggle("single",!m),!!m)if(j.className="pane-body",m.kind==="readme"){const t=T(),n=m,i=B(n.editing?"Preview":"Edit","btn small");i.onclick=()=>{m={kind:"readme",editing:!n.editing},X()},I.replaceChildren(a("span",{class:"file-name"},"README.md"),a("span",{class:"grow"}),i,W(()=>L(null),"Close")),n.editing?j.replaceChildren(fe("README.md",(t==null?void 0:t.content)??"")):(j.classList.add("doc"),j.innerHTML=Ze((t==null?void 0:t.content)??""))}else if(m.kind==="overview")I.replaceChildren(a("span",{class:"file-name"},"Project map"),a("span",{class:"grow"}),W(()=>L(null),"Close")),j.classList.add("doc"),j.replaceChildren(...vt());else{const t=m.path;I.replaceChildren(a("span",{class:"file-name"},t),a("span",{class:"grow"}),W(()=>L(null),"Close")),j.replaceChildren(fe(t,((e=y.find(n=>n.path===t))==null?void 0:e.content)??""))}}function fe(e,t){const n=a("textarea",{class:"text",spellcheck:e.endsWith(".md")?"true":"false","aria-label":e});return n.value=t,n.oninput=()=>bt(e,n.value),n}function he(e){var i;const t=a("button",{type:"button",class:`map-box ${e.kind}`,"data-node":e.id,title:`${e.file}:${e.line}`},a("span",{class:"map-icon"},wt[e.kind]),a("span",{class:"map-text"},a("span",{class:"map-name"},e.name),e.detail?a("span",{class:"map-detail"},e.detail):""));if(t.onclick=()=>ge(e.file,e.line),!((i=e.parts)!=null&&i.length))return t;const n=e.parts.map(s=>{const o=a("button",{type:"button",class:"map-part","data-node":s.id,title:`${s.file}:${s.line}`},a("span",{class:"map-method"},s.detail==="remote"?"remote":s.name.split(" ")[0]),a("span",{},s.detail==="remote"?s.name:s.name.split(" ").slice(1).join(" ")));return o.onclick=()=>ge(s.file,s.line),o});return a("div",{class:"map-service","data-node":e.id},t,a("div",{class:"map-parts"},...n))}const wt={service:"⇄",resource:"·",main:"▶",listener:"◎",function:"ƒ",client:"⇢",module:"▣"};function ge(e,t){if(!D(e))return K(e);e!==x&&(x=e,F(),M()),w==null||w.goTo(e,t)}function vt(){const e=it(y),t=lt(y),n=[],i=T();if(i){const c=a("a",{href:"#"},"README.md");c.onclick=h=>{h.preventDefault(),L({kind:"readme",editing:!1})},n.push(a("p",{class:"muted"},ve(i.content)??""," · ",c))}const s=a("div",{class:"map"}),o=(c,h)=>h.length?s.append(a("div",{class:"map-row"},a("div",{class:"map-row-title"},c),a("div",{class:"map-boxes"},...h.map(he)))):void 0;o("Entry points",e.entries),e.layers.forEach((c,h)=>o(h===0?"Functions":"",c)),o("Uses",e.uses),s.childElementCount||s.append(a("p",{class:"muted"},"Nothing here yet: add a main function or a service.")),n.push(s);const l=document.createElementNS("http://www.w3.org/2000/svg","svg");l.classList.add("map-edges"),s.prepend(l);const f=()=>{if(!s.isConnected)return v.disconnect();const c=s.getBoundingClientRect();l.setAttribute("width",String(s.scrollWidth)),l.setAttribute("height",String(s.scrollHeight));const h=A=>{var p;return(p=s.querySelector(`[data-node="${CSS.escape(A)}"]:not(.map-service)`))==null?void 0:p.getBoundingClientRect()};l.innerHTML='<defs><marker id="map-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#94a3b8"/></marker></defs>';for(const[A,p]of e.edges){const d=h(A),r=h(p);if(!d||!r)continue;const b=d.left+d.width/2-c.left,u=d.bottom-c.top,_=r.left+r.width/2-c.left,k=r.top-c.top,P=k>u?`M${b} ${u}C${b} ${(u+k)/2} ${_} ${(u+k)/2} ${_} ${k-2}`:`M${d.right-c.left} ${d.top+d.height/2-c.top}C${d.right-c.left+40} ${d.top-c.top} ${r.right-c.left+40} ${r.bottom-c.top} ${r.right-c.left} ${r.top+r.height/2-c.top}`,$=document.createElementNS("http://www.w3.org/2000/svg","path");$.setAttribute("d",P),$.setAttribute("class",p.startsWith("mod:")?"map-edge module":"map-edge"),$.setAttribute("marker-end","url(#map-arrow)"),l.appendChild($)}},v=new ResizeObserver(()=>requestAnimationFrame(f));requestAnimationFrame(()=>{v.observe(s),f()});const N=Object.entries(t.package);n.push(a("h3",{},"Package")),n.push(N.length?a("dl",{},...N.flatMap(([c,h])=>[a("dt",{},c),a("dd",{},c==="distribution"&&h.startsWith("nbalc-preview")?`${h} (the native Ballerina compiler, preview)`:h)])):a("p",{class:"muted"},"No Ballerina.toml."));const E=t.declarations.filter(c=>c.kind==="type"||c.kind==="configurable"||c.kind==="constant");return E.length&&n.push(a("h3",{},"Types and values"),a("div",{class:"map-boxes"},...E.map(c=>he({id:`t:${c.name}`,kind:"module",name:c.name,detail:`${c.kind} ${c.detail}`.trim(),file:c.file,line:c.line})))),n}function Le(){const e=Y.value.trim().toLowerCase();R.replaceChildren();for(const t of st()){const n=U.filter(i=>i.category===t&&(!e||`${i.title} ${i.summary}`.toLowerCase().includes(e)));if(n.length){R.append(a("h2",{},t));for(const i of n){const s=a("a",{href:`#/example/${i.id}`},a("span",{class:"title"},i.title),a("span",{class:"summary"},i.summary));R.append(s)}}}R.childElementCount||R.append(a("p",{class:"empty"},"No example matches."))}function kt(){var t;const e=se(((t=T())==null?void 0:t.content)??"");J.replaceChildren(a("span",{},e?"Expected output":"Output")),S.className="out",S.textContent=e??"Press Run to run main."}function L(e){m=e,X(),M(),pe()}function K(e){D(e)?(e!==x&&(x=e,w==null||w.setFiles(C(),e),F()),M()):L(e==="README.md"?{kind:"readme",editing:!1}:{kind:"file",path:e})}function be(e){var t;confirm(`Delete ${e}?`)&&(Q(y.filter(n=>n.path!==e)),e===x&&(x=((t=C()[0])==null?void 0:t.path)??"",w==null||w.setFiles(C(),x),F()),((m==null?void 0:m.kind)==="readme"&&e==="README.md"||(m==null?void 0:m.kind)==="file"&&m.path===e)&&(m=T()?{kind:"readme",editing:!1}:{kind:"overview"}),X(),M())}function De(){var t;g=ht(),y=[...g.files].sort(ae);const e=C();x=((t=e.find(n=>n.path==="main.bal")??e.find(n=>n.path==="service.bal")??e[0])==null?void 0:t.path)??"",m=T()?{kind:"readme",editing:!1}:{kind:"overview"},w==null||w.setFiles(e,x),localStorage.setItem("baltips.last",location.hash),pe(),M(),F(),X(),Le(),kt()}function G(e=H.hidden){H.hidden=!e,ce.classList.toggle("on",e),e&&Y.focus()}async function Ne(){var i;if(!w)return;z.disabled=!0,J.replaceChildren(a("span",{},"Output")),S.className="out running",S.textContent="Compiling and running…";const e=await w.run(),t=e.loadError??(e.error?`${e.output}${e.output?`
`:""}error: ${e.error}`:e.output||"(no output)");S.className=e.error||e.loadError?"out failed":"out",S.textContent=t;const n=se(((i=T())==null?void 0:i.content)??"");n!==void 0&&!e.error&&!e.loadError&&J.append(a("span",{class:n.trim()===e.output.trim()?"match":"differs"},n.trim()===e.output.trim()?"as expected":"differs from the README")),z.disabled=!1}z.onclick=()=>void Ne();document.addEventListener("keydown",e=>{e.key==="Enter"&&(e.metaKey||e.ctrlKey)?(e.preventDefault(),Ne()):e.key==="Escape"&&!H.hidden&&H.contains(document.activeElement)&&G(!1)});le.onclick=()=>L((m==null?void 0:m.kind)==="overview"?null:{kind:"overview"});ce.onclick=()=>G();R.onclick=e=>{e.target.closest("a")&&matchMedia("(max-width: 1100px)").matches&&G(!1)};Ee.onclick=()=>{var n;const e=(n=prompt("Name of the new project","My project"))==null?void 0:n.trim();if(!e)return;const t=$e(Se(e),dt(e));location.hash=`#/project/${t.id}`};Ce.onclick=()=>{var t;if(!g)return;const e=(t=prompt("New name",g.name))==null?void 0:t.trim();e&&(g.name=e,oe(g),pe(),M())};Be.onclick=()=>{!g||!confirm(`Delete ${g.name}? It cannot be brought back.`)||(pt(g.id),location.hash="#/")};je.onclick=()=>{var n;const e=(n=prompt("File name (a .bal file, README.md, …)",C().length?"utils.bal":"main.bal"))==null?void 0:n.trim();if(!e)return;if(!/^[\w.-]+$/.test(e))return alert("A file name has letters, digits, _, - and dots.");if(y.some(i=>i.path===e))return K(e);const t=e==="README.md"?`# ${re.textContent}

`:"";Q([...y,{path:e,content:t}]),D(e)?(x=e,w==null||w.setFiles(C(),e),F(),M()):K(e)};Y.oninput=Le;window.addEventListener("hashchange",De);if(!location.hash||location.hash==="#/"){const e=localStorage.getItem("baltips.last");e!=null&&e.startsWith("#/project/")&&history.replaceState(null,"",e)}De();const q=new URL("./nbalc/",document.baseURI).href;fetch(q+"VERSION").then(e=>e.ok?e.text():"").then(e=>te=e.trim().replace(/-dirty$/,""),()=>{});import(q+"nbalc-editor.js").then(e=>{var i;const t=q+"nb-engine/",n=(i=e.createWorkerAgentHost)==null?void 0:i.call(e,{worker:q+"nbalc-agent-worker.js",engineBase:t,model:{webllm:"Qwen3.5-2B-q4f16_1-MLC"}});w=e.mountEditor(ne,{files:C(),active:x,engineBase:t,onChange:gt,agent:n})},()=>{ne.append(a("p",{class:"empty"},"The editor did not load (run `npm run sync` to copy it from nbalc)."))});
