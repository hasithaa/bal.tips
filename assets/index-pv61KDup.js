(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function n(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(i){if(i.ep)return;i.ep=!0;const o=n(i);fetch(i.href,o)}})();const Ne=`[package]
org = "baltips"
name = "functions"
version = "0.1.0"
distribution = "nbalc-preview-02602ae"
`,Pe='# Functions\n\nName a piece of work, give it inputs and get a result back.\n\nA function lists its parameters with their types, and `returns` gives the type of its result. `return` ends the function with that value. A function with no `returns` gives back nothing.\n\nA parameter can have a default value, as `greeting` has: a call can leave it out, or name it, as in `greet("Ballerina", greeting = "Welcome")`.\n\nA rest parameter (`int... numbers`) takes any number of values, which the function sees as a list (`int[]`).\n\n`main` is where the program starts: **Run** calls it.\n\n## Try it in the editor\n\nOpen **About this project**: it lists the functions this file declares, with their parameters and return types. Then press **+** after the last statement in `main` and type `add`: the palette offers the function with its parameters, and writes `int addResult = add(0, 0);`, its result kept in a variable of its return type. Change the arguments, and use `addResult` (for example `io:println(addResult);`): a variable never used is an error.\n\n## Output\n\n```\n5\nHello, Ballerina!\nWelcome, Ballerina!\nagain\nagain\n10\n```\n',Te=`import ballerina/io;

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
`,We=`[package]
org = "baltips"
name = "hello_world"
version = "0.1.0"
distribution = "nbalc-preview-02602ae"
`,He=`# Hello World

A program that prints a line.

A Ballerina program starts at \`main\`, a public function of the module. \`io:println\` from the \`ballerina/io\` module prints its arguments and a new line.

Press **Run** to run it here, in your browser. Change it as you like: your copy is kept in this browser, and **Reset** brings back the example.

## Try it in the editor

On the \`io:println\` line, press **+** after the statement to add another one, and move through the list to see each one shadowed in the code before it is written.

## Output

\`\`\`
Hello, World!
\`\`\`
`,Fe=`import ballerina/io;

public function main() {
    io:println("Hello, World!");
}
`,Ie=`[package]
org = "baltips"
name = "if_else"
version = "0.1.0"
distribution = "nbalc-preview-02602ae"
`,qe="# If / else\n\nRun a block only when a condition holds.\n\n`if` takes a `boolean` condition and runs its block when the condition is `true`. There are no parentheses around the condition, and the braces are always needed.\n\n`else` gives the block to run when the condition is `false`, and `else if` checks the next condition. Only the first block whose condition holds runs.\n\n## Try it in the editor\n\nPress **+** after `int temperature = 28;` and choose **if**. It writes `if true {` with `true` selected and the helper open for a `boolean`: type a condition such as `temperature > 25` and it replaces `true`.\n\n## Output\n\n```\nIt is warm.\nNo coat needed.\nPleasant\n```\n",ze=`import ballerina/io;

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
`,Je=`[package]
org = "baltips"
name = "loops"
version = "0.1.0"
distribution = "nbalc-preview-02602ae"
`,Ke="# Loops\n\nRepeat a block with `foreach` and `while`.\n\n`foreach` runs its block once for each member of a list, a map's values, a string's characters or a range. The loop variable has a type, here `string` and `int`.\n\n`a ..< b` is the range from `a` up to but not including `b`; `a ... b` includes `b`.\n\n`while` checks its `boolean` condition before each round and stops when it is `false`.\n\n`continue` skips the rest of the block and starts the next round; `break` leaves the loop.\n\n## Try it in the editor\n\nPress **+** and choose **foreach**. It writes `foreach int item in [1, 2, 3] {` with the list selected and the helper open for an `int[]`: type `0 ..< 5` or the name of a list to loop over it instead. Until the block uses `item`, Ballerina reports it as an unused variable.\n\n## Output\n\n```\napple\nbanana\ncherry\nsum: 6\nn: 81\nodd: 1\nodd: 3\nodd: 5\nodd: 7\n```\n",Ue=`import ballerina/io;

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
distribution = "nbalc-preview-02602ae"
`,Ve="# Variables and types\n\nName a value and say what type it is.\n\nA variable is declared with its type, its name and a starting value: `int count = 3;`. The type says which values it can hold: `int`, `float` and `decimal` for numbers, `string` for text, `boolean` for `true` or `false`.\n\nA variable can be assigned a new value of the same type. Declared `final`, it keeps its first value. A list's type names its members' type (`int[]`), and so does a map's (`map<string>`).\n\n## Try it in the editor\n\nPress **+** after a statement and choose **variable**. Pick a type with ↑↓ and type a name: the shadow shows the declaration, and Enter writes it with its starting value selected, ready to replace. Ballerina reports a variable that is never used as an error, so use it in the next line.\n\n## Output\n\n```\nBallerina has 3 items at 19.99 each.\nratio: 0.75, done: false\ncount: 4, done: true\nHello, Ballerina\n3 scores; the first is 90\nTokyo\n```\n",Xe=`import ballerina/io;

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
`,Ge=[{category:"Basics",examples:["hello-world","variables","if-else","loops","functions"]}],$e=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function ne(e){return $e(e).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(t,n,s)=>/^(https?:|#|\.)/.test(s)?`<a href="${s}" target="_blank" rel="noopener">${n}</a>`:n)}function Qe(e){const t=[],n=e.replace(/\r\n/g,`
`).split(`
`);let s=[],i=[];const o=()=>{s.length&&t.push(`<p>${ne(s.join(" "))}</p>`),i.length&&t.push(`<ul>${i.map(l=>`<li>${ne(l)}</li>`).join("")}</ul>`),s=[],i=[]};for(let l=0;l<n.length;l++){const h=n[l];if(h.startsWith("```")){o();const v=[];for(l++;l<n.length&&!n[l].startsWith("```");l++)v.push(n[l]);t.push(`<pre><code>${$e(v.join(`
`))}</code></pre>`)}else if(/^#{1,4}\s/.test(h)){o();const v=h.indexOf(" ");t.push(`<h${v}>${ne(h.slice(v+1))}</h${v}>`)}else/^\s*[-*]\s/.test(h)?(s.length&&o(),i.push(h.replace(/^\s*[-*]\s/,""))):h.trim()?i.length&&/^\s/.test(h)?i[i.length-1]+=" "+h.trim():(i.length&&o(),s.push(h.trim())):o()}return o(),t.join(`
`)}const _e=e=>{var t;return(t=/^#\s+(.+)$/m.exec(e))==null?void 0:t[1].trim()};function Ze(e){const t=e.split(/\n\s*\n/).map(n=>n.trim()).find(n=>n&&!n.startsWith("#")&&!n.startsWith("```"));return t==null?void 0:t.replace(/`|\*\*/g,"")}function le(e){const t=/^##\s+Output\s*\n+```[^\n]*\n([\s\S]*?)\n```/m.exec(e);return t==null?void 0:t[1]}const et=Object.assign({"../examples/functions/Ballerina.toml":Ne,"../examples/functions/README.md":Pe,"../examples/functions/main.bal":Te,"../examples/hello-world/Ballerina.toml":We,"../examples/hello-world/README.md":He,"../examples/hello-world/main.bal":Fe,"../examples/if-else/Ballerina.toml":Ie,"../examples/if-else/README.md":qe,"../examples/if-else/main.bal":ze,"../examples/loops/Ballerina.toml":Je,"../examples/loops/README.md":Ke,"../examples/loops/main.bal":Ue,"../examples/variables/Ballerina.toml":Ye,"../examples/variables/README.md":Ve,"../examples/variables/main.bal":Xe}),tt=e=>e.split("/").at(-2)??"";function J(e,t){const n=s=>{const i=["README.md","Ballerina.toml","main.bal","service.bal"].indexOf(s);return i<0?9:i};return n(e.path)-n(t.path)||e.path.localeCompare(t.path)}const X=Ge.flatMap(({category:e,examples:t})=>t.map(n=>{var o;const s=Object.entries(et).filter(([l])=>tt(l)===n).map(([l,h])=>({path:l.split("/").at(-1)??"",content:h})).sort(J),i=((o=s.find(l=>l.path==="README.md"))==null?void 0:o.content)??"";return{id:n,category:e,title:_e(i)??n,summary:Ze(i)??"",output:le(i),files:s}}));function nt(){return[...new Set(X.map(e=>e.category))]}const it=e=>X.find(t=>t.id===e),at=e=>e.replace(/\/\/.*$/gm,"").replace(/"(?:[^"\\]|\\.)*"/g,'""');function ie(e,t){let n=0,s=!1;const i=[];for(let o=t;o<e.length;o++){const l=at(e[o]);i.push(l);for(const h of l)h==="{"?(n++,s=!0):h==="}"&&n--;if(s&&n<=0)return{text:i.join(`
`),end:o}}return{text:i.join(`
`),end:e.length-1}}function st(e){var j;const t=[],n=[],s=[],i=[],o=new Map;for(const p of e.filter(d=>d.path.endsWith(".bal"))){const d=p.content.split(`
`);for(let r=0;r<d.length;r++){const b=d[r].trim();if(/^\s/.test(d[r])&&!b.startsWith("}"))continue;let u;if(u=/^import\s+([\w.]+)\/([\w.]+)(?:\s+as\s+(\w+))?/.exec(b))o.set(u[3]??u[2].split(".").pop(),`${u[1]}/${u[2]}`);else if(u=/^(?:public\s+)?(?:isolated\s+)?function\s+(\w+)\s*(\([^)]*\))\s*(returns\s+[^{]+)?/.exec(b)){const _=ie(d,r),k={id:`fn:${u[1]}`,kind:u[1]==="main"?"main":"function",name:u[1],detail:`${u[2]}${u[3]?" "+u[3].trim():""}`,file:p.path,line:r+1};(u[1]==="main"?t:[]).push(k),u[1]==="main"?s.push({node:k,text:_.text}):n.push({node:k,text:_.text}),r=_.end}else if(u=/^(?:isolated\s+)?service\s+(?:[\w:]+\s+)?([^\s{]*)\s*on\s+([^{]+)/.exec(b)){const _=ie(d,r),k={id:`svc:${r}:${p.path}`,kind:"service",name:u[1]||"/",detail:`on ${u[2].trim()}`,file:p.path,line:r+1,parts:[]},T=d.slice(r,_.end+1);for(let $=1;$<T.length;$++){const O=/^\s*(?:isolated\s+)?(resource|remote)\s+function\s+([\w.]+)\s*(.*?)\s*\(/.exec(T[$]);if(!O)continue;const be=ie(T,$),we={id:`${k.id}:${$}`,kind:"resource",name:O[1]==="resource"?`${O[2]} ${k.name==="/"?"":k.name}/${O[3]==="."?"":O[3]}`.replace(/\/+/g,"/"):O[2],detail:O[1],file:p.path,line:r+$+1};k.parts.push(we),s.push({node:we,text:be.text}),$=be.end}t.push(k),r=_.end}else(u=/^(?:public\s+)?listener\s+([\w:]+)\s+(\w+)/.exec(b))?t.push({id:`lsn:${u[2]}`,kind:"listener",name:u[2],detail:u[1],file:p.path,line:r+1}):(u=/^(?:public\s+)?(?:final\s+)?(?:isolated\s+)?([\w]+:\w*Client|client\s+object\s*\{[^}]*\})\s+(\w+)\s*=/.exec(b))&&i.push({id:`cl:${u[2]}`,kind:"client",name:u[2],detail:u[1],file:p.path,line:r+1})}}const l=new Map(n.map(p=>[p.node.name,p])),h=[],v=new Map,N=p=>{const d=new Set;for(const r of p.text.matchAll(new RegExp("(?<![\\w.:>])(\\w+)\\s*\\(","g")))l.has(r[1])&&r[1]!==p.node.name&&d.add(`fn:${r[1]}`);for(const r of p.text.matchAll(/(?:self\.)?(\w+)\s*->/g))i.some(b=>b.name===r[1])&&d.add(`cl:${r[1]}`);for(const r of p.text.matchAll(new RegExp("(?<![\\w.])(\\w+):\\w+\\s*\\(","g"))){const b=o.get(r[1]);b&&(v.has(r[1])||v.set(r[1],{id:`mod:${r[1]}`,kind:"module",name:b,detail:`${r[1]}:`,file:p.node.file,line:1}),d.add(`mod:${r[1]}`))}return d};for(const p of[...s,...n])for(const d of N(p))h.push([p.node.id,d]);const E=new Map,c=(p,d,r)=>{if(!(r.has(p)||(E.get(p)??-1)>=d)){E.set(p,d),r.add(p);for(const[b,u]of h)b===p&&u.startsWith("fn:")&&c(u,d+1,r);r.delete(p)}};for(const p of s)for(const[d,r]of h)d===p.node.id&&r.startsWith("fn:")&&c(r,0,new Set([d]));const g=[];for(const p of n){const d=E.get(p.node.id)??-1;(g[j=d<0?999:d]??(g[j]=[])).push(p.node)}return{entries:t,layers:g.filter(Boolean),uses:[...i,...v.values()],edges:h}}function ot(e){const t={};let n=!1;for(const s of e.split(`
`)){const i=s.trim();if(i.startsWith("["))n=i==="[package]";else if(n){const o=/^([\w-]+)\s*=\s*"([^"]*)"/.exec(i);o&&(t[o[1]]=o[2])}}return t}const rt=[["function",/^(?:public\s+)?(?:isolated\s+)?function\s+(\w+)\s*(\([^)]*\))\s*(returns\s+[^{]+)?/,e=>[e[1],`${e[2]}${e[3]?" "+e[3].trim():""}`]],["service",/^(?:isolated\s+)?service\s+(?:([\w:]+)\s+)?([^\s{]*)\s*on\s+([^{]+)/,e=>[e[2]||"/",`on ${e[3].trim()}${e[1]?` (${e[1]})`:""}`]],["type",/^(?:public\s+)?type\s+(\w+)\s+([^;{]+)/,e=>[e[1],e[2].trim().split(/\s+/)[0]]],["listener",/^(?:public\s+)?listener\s+([\w:]+)\s+(\w+)/,e=>[e[2],e[1]]],["configurable",/^configurable\s+([\w:\[\]<>|?]+)\s+(\w+)/,e=>[e[2],e[1]]],["constant",/^(?:public\s+)?const\s+(?:([\w:]+)\s+)?(\w+)\s*=/,e=>[e[2],e[1]??""]],["variable",/^(?:public\s+)?(?:final\s+)?(?:isolated\s+)?([\w:\[\]<>|?]+)\s+(\w+)\s*=/,e=>[e[2],e[1]]]];function lt(e){var i;const t=((i=e.find(o=>o.path==="Ballerina.toml"))==null?void 0:i.content)??"",n=new Set,s=[];for(const o of e.filter(l=>l.path.endsWith(".bal"))){let l=0;o.content.split(`
`).forEach((h,v)=>{var g,j;const N=l===0;if(l+=(((g=h.match(/{/g))==null?void 0:g.length)??0)-(((j=h.match(/}/g))==null?void 0:j.length)??0),!N)return;const E=h.trim(),c=/^import\s+([\w./]+)/.exec(E);if(c){n.add(c[1]);return}for(const[p,d,r]of rt){const b=d.exec(E);if(!b)continue;const[u,_]=r(b);s.push({kind:p,name:u,detail:_,file:o.path,line:v+1});break}})}return{package:ot(t),imports:[...n],declarations:s,files:e.map(o=>({path:o.path,lines:o.content.split(`
`).length}))}}const Ee="baltips.projects.v1";function F(){try{const e=JSON.parse(localStorage.getItem(Ee)??"");return Array.isArray(e.projects)?e:{projects:[]}}catch{return{projects:[]}}}function je(e){try{localStorage.setItem(Ee,JSON.stringify(e))}catch{}}function ct(){return F().projects.sort((e,t)=>t.updated-e.updated)}const pt=e=>F().projects.find(t=>t.id===e),I=e=>F().projects.find(t=>t.example===e);function K(e){const t=F();e.updated=Date.now(),t.projects=[...t.projects.filter(n=>n.id!==e.id),e],je(t)}function Ae(e){const t=F();t.projects=t.projects.filter(n=>n.id!==e),je(t)}function Ce(e,t,n){const s=Date.now(),i={id:`p${s.toString(36)}${Math.random().toString(36).slice(2,6)}`,name:e,example:n,files:t,created:s,updated:s};return K(i),i}let ae="";function dt(e){const t=e.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")||"project";return[{path:"Ballerina.toml",content:`[package]
org = "me"
name = "${/^[a-z]/.test(t)?t:"p_"+t}"
version = "0.1.0"
distribution = "nbalc-preview${ae?"-"+ae:""}"
`},{path:"main.bal",content:`import ballerina/io;

public function main() {
    io:println("Hello from my project");
}
`}]}const a=(e,t={},...n)=>{const s=document.createElement(e);for(const[i,o]of Object.entries(t))s.setAttribute(i,o);return s.append(...n),s},A=(e,t="btn",n="")=>a("button",{class:t,type:"button",...n?{title:n}:{}},e),D=e=>e.endsWith(".bal"),ut=(e,t)=>e.length===t.length&&e.every((n,s)=>n.path===t[s].path&&n.content===t[s].content),ce=a("span",{class:"project-title"}),Be=a("span",{class:"state","aria-live":"polite"}),pe=A("Project map","btn","The project at a glance: its entry points, functions and what they use; each goes to its code"),de=A("Examples","btn","Load an example"),Me=A("+ New project"),U=A("▶ Run","btn primary","Run main (Ctrl/Cmd+Enter)"),Oe=a("nav",{class:"files","aria-label":"Files"}),Re=A("+ File","btn small"),ue=A("Reset to example","btn small"),me=A("Rename","btn small"),fe=A("Delete","btn small danger"),se=a("nav",{class:"list","aria-label":"My projects"}),z=a("div",{class:"pane-head"}),C=a("div",{class:"pane-body"}),mt=a("section",{class:"side-pane"},z,C),Se=a("div",{class:"pane-head"}),oe=a("div",{class:"editor"}),ft=a("section",{class:"code-pane"},Se,oe),Le=a("div",{class:"split"},ft,mt),Y=a("div",{class:"pane-head"}),S=a("pre",{class:"out","aria-live":"polite"}),G=a("input",{type:"search",placeholder:"Search examples","aria-label":"Search examples"}),R=a("nav",{class:"list","aria-label":"Examples"}),H=a("aside",{class:"drawer",hidden:""},a("div",{class:"pane-head"},a("span",{},"Examples"),a("span",{class:"grow"}),W(()=>te(!1),"Close the examples")),a("div",{class:"drawer-body"},G,R));function W(e,t){const n=a("button",{class:"x",type:"button","aria-label":t,title:t},"×");return n.onclick=e,n}document.getElementById("app").append(a("header",{class:"top"},a("a",{class:"brand",href:"#/",title:"bal.tips: Ballerina by example"},"bal",a("span",{},".tips")),ce,Be,a("div",{class:"grow"}),pe,de,Me,U),a("div",{class:"work"},a("aside",{class:"explorer"},a("div",{class:"section-head"},a("h2",{},"Project"),a("span",{class:"grow"}),Re),Oe,a("div",{class:"actions"},ue,me,fe),a("div",{class:"section-head"},a("h2",{},"My projects")),se),a("main",{class:"center"},Le,a("section",{class:"output"},Y,S)),H));let m=null,y=[],x="",f=null,w=null;function ht(){const[,e,t]=location.hash.split("/");if(e==="project"){const n=pt(t??"");if(n)return{kind:"project",project:n}}return{kind:"example",example:it(t??"")??X[0]}}function gt(e){var n;if(e.kind==="project")return[...e.project.files].sort(J);const t=(n=I(e.example.id))==null?void 0:n.files;return t?[...t,...e.example.files.filter(s=>!t.some(i=>i.path===s.path))].sort(J):e.example.files.map(s=>({...s}))}const B=()=>y.filter(e=>D(e.path)),P=()=>y.find(e=>e.path==="README.md");function Q(e){if(e=[...e].sort(J),!(!m||ut(e,y))){if(y=e,m.kind==="project")m.project.files=e,K(m.project);else{const t=I(m.example.id);t?(t.files=e,K(t)):Ce(m.example.title,e,m.example.id)}Z(),M(),he()}}function bt(e){Q([...y.filter(t=>!D(t.path)),...e])}function wt(e,t){Q(y.map(n=>n.path===e?{...n,content:t}:n))}function Z(){if(!m)return;const e=m,t=e.kind==="example"?I(e.example.id):null,n=e.kind==="example"?e.example.title:e.project.name;ce.textContent=n,Be.textContent=e.kind==="project"?"Saved in this browser":t?"Example · your copy, saved in this browser":"Example · a change makes your own copy",document.title=`${n} · bal.tips`,ue.hidden=!(e.kind==="example"&&t),me.hidden=fe.hidden=e.kind!=="project",pe.classList.toggle("on",(f==null?void 0:f.kind)==="overview")}function M(){Oe.replaceChildren(...y.map(n=>{const s=D(n.path)?n.path===x:n.path==="README.md"&&(f==null?void 0:f.kind)==="readme"||(f==null?void 0:f.kind)==="file"&&f.path===n.path,i=a("button",{type:"button",class:`file ${n.path.split(".").pop()}`,"data-path":n.path,...s?{"aria-current":"true"}:{}},a("span",{class:"icon"}),a("span",{class:"name"},n.path));if(i.onclick=()=>V(n.path),n.path!=="Ballerina.toml"&&!(D(n.path)&&B().length===1)){const o=W(()=>xe(n.path),`Delete ${n.path}`);o.onclick=l=>{l.stopPropagation(),xe(n.path)},i.append(o)}return i}));const e=(m==null?void 0:m.kind)==="project"?m.project.id:null,t=ct().filter(n=>!n.example);se.replaceChildren(...t.map(n=>{const s=a("a",{href:`#/project/${n.id}`},n.name);return n.id===e&&s.setAttribute("aria-current","page"),s})),t.length||se.append(a("p",{class:"empty"},"New project starts one. Examples you change are kept too (marked • under Examples)."))}function q(){Se.replaceChildren(a("span",{class:"file-name"},x))}function ee(){var e;if(Le.classList.toggle("single",!f),!!f)if(C.className="pane-body",f.kind==="readme"){const t=P(),n=f,s=A(n.editing?"Preview":"Edit","btn small");s.onclick=()=>{f={kind:"readme",editing:!n.editing},ee()},z.replaceChildren(a("span",{class:"file-name"},"README.md"),a("span",{class:"grow"}),s,W(()=>L(null),"Close")),n.editing?C.replaceChildren(ve("README.md",(t==null?void 0:t.content)??"")):(C.classList.add("doc"),C.innerHTML=Qe((t==null?void 0:t.content)??""))}else if(f.kind==="overview")z.replaceChildren(a("span",{class:"file-name"},"Project map"),a("span",{class:"grow"}),W(()=>L(null),"Close")),C.classList.add("doc"),C.replaceChildren(...kt());else{const t=f.path;z.replaceChildren(a("span",{class:"file-name"},t),a("span",{class:"grow"}),W(()=>L(null),"Close")),C.replaceChildren(ve(t,((e=y.find(n=>n.path===t))==null?void 0:e.content)??""))}}function ve(e,t){const n=a("textarea",{class:"text",spellcheck:e.endsWith(".md")?"true":"false","aria-label":e});return n.value=t,n.oninput=()=>wt(e,n.value),n}function ke(e){var s;const t=a("button",{type:"button",class:`map-box ${e.kind}`,"data-node":e.id,title:`${e.file}:${e.line}`},a("span",{class:"map-icon"},vt[e.kind]),a("span",{class:"map-text"},a("span",{class:"map-name"},e.name),e.detail?a("span",{class:"map-detail"},e.detail):""));if(t.onclick=()=>ye(e.file,e.line),!((s=e.parts)!=null&&s.length))return t;const n=e.parts.map(i=>{const o=a("button",{type:"button",class:"map-part","data-node":i.id,title:`${i.file}:${i.line}`},a("span",{class:"map-method"},i.detail==="remote"?"remote":i.name.split(" ")[0]),a("span",{},i.detail==="remote"?i.name:i.name.split(" ").slice(1).join(" ")));return o.onclick=()=>ye(i.file,i.line),o});return a("div",{class:"map-service","data-node":e.id},t,a("div",{class:"map-parts"},...n))}const vt={service:"⇄",resource:"·",main:"▶",listener:"◎",function:"ƒ",client:"⇢",module:"▣"};function ye(e,t){if(!D(e))return V(e);e!==x&&(x=e,q(),M()),w==null||w.goTo(e,t)}function kt(){const e=st(y),t=lt(y),n=[],s=P();if(s){const c=a("a",{href:"#"},"README.md");c.onclick=g=>{g.preventDefault(),L({kind:"readme",editing:!1})},n.push(a("p",{class:"muted"},_e(s.content)??""," · ",c))}const i=a("div",{class:"map"}),o=(c,g)=>g.length?i.append(a("div",{class:"map-row"},a("div",{class:"map-row-title"},c),a("div",{class:"map-boxes"},...g.map(ke)))):void 0;o("Entry points",e.entries),e.layers.forEach((c,g)=>o(g===0?"Functions":"",c)),o("Uses",e.uses),i.childElementCount||i.append(a("p",{class:"muted"},"Nothing here yet: add a main function or a service.")),n.push(i);const l=document.createElementNS("http://www.w3.org/2000/svg","svg");l.classList.add("map-edges"),i.prepend(l);const h=()=>{if(!i.isConnected)return v.disconnect();const c=i.getBoundingClientRect();l.setAttribute("width",String(i.scrollWidth)),l.setAttribute("height",String(i.scrollHeight));const g=j=>{var p;return(p=i.querySelector(`[data-node="${CSS.escape(j)}"]:not(.map-service)`))==null?void 0:p.getBoundingClientRect()};l.innerHTML='<defs><marker id="map-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#94a3b8"/></marker></defs>';for(const[j,p]of e.edges){const d=g(j),r=g(p);if(!d||!r)continue;const b=d.left+d.width/2-c.left,u=d.bottom-c.top,_=r.left+r.width/2-c.left,k=r.top-c.top,T=k>u?`M${b} ${u}C${b} ${(u+k)/2} ${_} ${(u+k)/2} ${_} ${k-2}`:`M${d.right-c.left} ${d.top+d.height/2-c.top}C${d.right-c.left+40} ${d.top-c.top} ${r.right-c.left+40} ${r.bottom-c.top} ${r.right-c.left} ${r.top+r.height/2-c.top}`,$=document.createElementNS("http://www.w3.org/2000/svg","path");$.setAttribute("d",T),$.setAttribute("class",p.startsWith("mod:")?"map-edge module":"map-edge"),$.setAttribute("marker-end","url(#map-arrow)"),l.appendChild($)}},v=new ResizeObserver(()=>requestAnimationFrame(h));requestAnimationFrame(()=>{v.observe(i),h()});const N=Object.entries(t.package);n.push(a("h3",{},"Package")),n.push(N.length?a("dl",{},...N.flatMap(([c,g])=>[a("dt",{},c),a("dd",{},c==="distribution"&&g.startsWith("nbalc-preview")?`${g} (the native Ballerina compiler, preview)`:g)])):a("p",{class:"muted"},"No Ballerina.toml."));const E=t.declarations.filter(c=>c.kind==="type"||c.kind==="configurable"||c.kind==="constant");return E.length&&n.push(a("h3",{},"Types and values"),a("div",{class:"map-boxes"},...E.map(c=>ke({id:`t:${c.name}`,kind:"module",name:c.name,detail:`${c.kind} ${c.detail}`.trim(),file:c.file,line:c.line})))),n}function he(){const e=G.value.trim().toLowerCase(),t=(m==null?void 0:m.kind)==="example"?m.example.id:null;R.replaceChildren();for(const n of nt()){const s=X.filter(i=>i.category===n&&(!e||`${i.title} ${i.summary}`.toLowerCase().includes(e)));if(s.length){R.append(a("h2",{},n));for(const i of s){const o=a("a",{href:`#/example/${i.id}`},a("span",{class:"title"},i.title),a("span",{class:"summary"},i.summary));i.id===t&&o.setAttribute("aria-current","page"),I(i.id)&&o.append(a("span",{class:"dot",title:"You changed it"})),R.append(o)}}}R.childElementCount||R.append(a("p",{class:"empty"},"No example matches."))}function yt(){var t;const e=le(((t=P())==null?void 0:t.content)??"");Y.replaceChildren(a("span",{},e?"Expected output":"Output")),S.className="out",S.textContent=e??"Press Run to run main."}function L(e){f=e,ee(),M(),Z()}function V(e){D(e)?(e!==x&&(x=e,w==null||w.setFiles(B(),e),q()),M()):L(e==="README.md"?{kind:"readme",editing:!1}:{kind:"file",path:e})}function xe(e){var t;confirm(`Delete ${e}?`)&&(Q(y.filter(n=>n.path!==e)),e===x&&(x=((t=B()[0])==null?void 0:t.path)??"",w==null||w.setFiles(B(),x),q()),((f==null?void 0:f.kind)==="readme"&&e==="README.md"||(f==null?void 0:f.kind)==="file"&&f.path===e)&&(f=P()?{kind:"readme",editing:!1}:{kind:"overview"}),ee(),M())}function ge(){var t;m=ht(),y=gt(m);const e=B();x=((t=e.find(n=>n.path==="main.bal")??e.find(n=>n.path==="service.bal")??e[0])==null?void 0:t.path)??"",f=P()?{kind:"readme",editing:!1}:{kind:"overview"},w==null||w.setFiles(e,x),localStorage.setItem("baltips.last",location.hash),Z(),M(),q(),ee(),he(),yt()}function te(e=H.hidden){H.hidden=!e,de.classList.toggle("on",e),e&&G.focus()}async function De(){var s;if(!w)return;U.disabled=!0,Y.replaceChildren(a("span",{},"Output")),S.className="out running",S.textContent="Compiling and running…";const e=await w.run(),t=e.loadError??(e.error?`${e.output}${e.output?`
`:""}error: ${e.error}`:e.output||"(no output)");S.className=e.error||e.loadError?"out failed":"out",S.textContent=t;const n=le(((s=P())==null?void 0:s.content)??"");n!==void 0&&!e.error&&!e.loadError&&Y.append(a("span",{class:n.trim()===e.output.trim()?"match":"differs"},n.trim()===e.output.trim()?"as expected":"differs from the README")),U.disabled=!1}U.onclick=()=>void De();document.addEventListener("keydown",e=>{e.key==="Enter"&&(e.metaKey||e.ctrlKey)?(e.preventDefault(),De()):e.key==="Escape"&&!H.hidden&&H.contains(document.activeElement)&&te(!1)});pe.onclick=()=>L((f==null?void 0:f.kind)==="overview"?null:{kind:"overview"});de.onclick=()=>te();R.onclick=e=>{e.target.closest("a")&&matchMedia("(max-width: 1100px)").matches&&te(!1)};ue.onclick=()=>{if((m==null?void 0:m.kind)!=="example")return;const e=I(m.example.id);e&&confirm(`Put back the example ${m.example.title}? Your changes to it are lost.`)&&(Ae(e.id),ge())};Me.onclick=()=>{var n;const e=(n=prompt("Name of the new project","My project"))==null?void 0:n.trim();if(!e)return;const t=Ce(e,dt(e));location.hash=`#/project/${t.id}`};me.onclick=()=>{var t;if((m==null?void 0:m.kind)!=="project")return;const e=(t=prompt("New name",m.project.name))==null?void 0:t.trim();e&&(m.project.name=e,K(m.project),Z(),M())};fe.onclick=()=>{(m==null?void 0:m.kind)!=="project"||!confirm(`Delete ${m.project.name}? It cannot be brought back.`)||(Ae(m.project.id),location.hash="#/")};Re.onclick=()=>{var n;const e=(n=prompt("File name (a .bal file, README.md, …)",B().length?"utils.bal":"main.bal"))==null?void 0:n.trim();if(!e)return;if(!/^[\w.-]+$/.test(e))return alert("A file name has letters, digits, _, - and dots.");if(y.some(s=>s.path===e))return V(e);const t=e==="README.md"?`# ${ce.textContent}

`:"";Q([...y,{path:e,content:t}]),D(e)?(x=e,w==null||w.setFiles(B(),e),q(),M()):V(e)};G.oninput=he;window.addEventListener("hashchange",ge);if(!location.hash){const e=localStorage.getItem("baltips.last");e&&history.replaceState(null,"",e)}ge();const re=new URL("./nbalc/",document.baseURI).href;fetch(re+"VERSION").then(e=>e.ok?e.text():"").then(e=>ae=e.trim().replace(/-dirty$/,""),()=>{});import(re+"nbalc-editor.js").then(e=>{w=e.mountEditor(oe,{files:B(),active:x,engineBase:re+"nb-engine/",onChange:bt})},()=>{oe.append(a("p",{class:"empty"},"The editor did not load (run `npm run sync` to copy it from nbalc)."))});
