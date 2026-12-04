(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const Ae=`[package]
org = "baltips"
name = "functions"
version = "0.1.0"
distribution = "nbalc-preview-a4d1fa7"
`,Be='# Functions\n\nName a piece of work, give it inputs and get a result back.\n\nA function lists its parameters with their types, and `returns` gives the type of its result. `return` ends the function with that value. A function with no `returns` gives back nothing.\n\nA parameter can have a default value, as `greeting` has: a call can leave it out, or name it, as in `greet("Ballerina", greeting = "Welcome")`.\n\nA rest parameter (`int... numbers`) takes any number of values, which the function sees as a list (`int[]`).\n\n`main` is where the program starts: **Run** calls it.\n\n## Try it in the editor\n\nOpen **About this project**: it lists the functions this file declares, with their parameters and return types. Then press **+** after the last statement in `main` and type `add`: the palette offers the function with its parameters, and writes `int addResult = add(0, 0);`, its result kept in a variable of its return type. Change the arguments, and use `addResult` (for example `io:println(addResult);`): a variable never used is an error.\n\n## Output\n\n```\n5\nHello, Ballerina!\nWelcome, Ballerina!\nagain\nagain\n10\n```\n',Ce=`import ballerina/io;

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
`,Oe=`[package]
org = "baltips"
name = "hello_world"
version = "0.1.0"
distribution = "nbalc-preview-a4d1fa7"
`,Re=`# Hello World

A program that prints a line.

A Ballerina program starts at \`main\`, a public function of the module. \`io:println\` from the \`ballerina/io\` module prints its arguments and a new line.

Press **Run** to run it here, in your browser. Change it as you like: your copy is kept in this browser, and **Reset** brings back the example.

## Try it in the editor

On the \`io:println\` line, press **+** after the statement to add another one, and move through the list to see each one shadowed in the code before it is written.

## Output

\`\`\`
Hello, World!
\`\`\`
`,De=`import ballerina/io;

public function main() {
    io:println("Hello, World!");
}
`,Me=`[package]
org = "baltips"
name = "if_else"
version = "0.1.0"
distribution = "nbalc-preview-a4d1fa7"
`,Le="# If / else\n\nRun a block only when a condition holds.\n\n`if` takes a `boolean` condition and runs its block when the condition is `true`. There are no parentheses around the condition, and the braces are always needed.\n\n`else` gives the block to run when the condition is `false`, and `else if` checks the next condition. Only the first block whose condition holds runs.\n\n## Try it in the editor\n\nPress **+** after `int temperature = 28;` and choose **if**. It writes `if true {` with `true` selected and the helper open for a `boolean`: type a condition such as `temperature > 25` and it replaces `true`.\n\n## Output\n\n```\nIt is warm.\nNo coat needed.\nPleasant\n```\n",Ne=`import ballerina/io;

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
`,Pe=`[package]
org = "baltips"
name = "loops"
version = "0.1.0"
distribution = "nbalc-preview-a4d1fa7"
`,Se="# Loops\n\nRepeat a block with `foreach` and `while`.\n\n`foreach` runs its block once for each member of a list, a map's values, a string's characters or a range. The loop variable has a type, here `string` and `int`.\n\n`a ..< b` is the range from `a` up to but not including `b`; `a ... b` includes `b`.\n\n`while` checks its `boolean` condition before each round and stops when it is `false`.\n\n`continue` skips the rest of the block and starts the next round; `break` leaves the loop.\n\n## Try it in the editor\n\nPress **+** and choose **foreach**. It writes `foreach int item in [1, 2, 3] {` with the list selected and the helper open for an `int[]`: type `0 ..< 5` or the name of a list to loop over it instead. Until the block uses `item`, Ballerina reports it as an unused variable.\n\n## Output\n\n```\napple\nbanana\ncherry\nsum: 6\nn: 81\nodd: 1\nodd: 3\nodd: 5\nodd: 7\n```\n",Te=`import ballerina/io;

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
`,Ie=`[package]
org = "baltips"
name = "variables"
version = "0.1.0"
distribution = "nbalc-preview-a4d1fa7"
`,Fe="# Variables and types\n\nName a value and say what type it is.\n\nA variable is declared with its type, its name and a starting value: `int count = 3;`. The type says which values it can hold: `int`, `float` and `decimal` for numbers, `string` for text, `boolean` for `true` or `false`.\n\nA variable can be assigned a new value of the same type. Declared `final`, it keeps its first value. A list's type names its members' type (`int[]`), and so does a map's (`map<string>`).\n\n## Try it in the editor\n\nPress **+** after a statement and choose **variable**. Pick a type with ↑↓ and type a name: the shadow shows the declaration, and Enter writes it with its starting value selected, ready to replace. Ballerina reports a variable that is never used as an error, so use it in the next line.\n\n## Output\n\n```\nBallerina has 3 items at 19.99 each.\nratio: 0.75, done: false\ncount: 4, done: true\nHello, Ballerina\n3 scores; the first is 90\nTokyo\n```\n",We=`import ballerina/io;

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
`,He=[{category:"Basics",examples:["hello-world","variables","if-else","loops","functions"]}],ce=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function K(e){return ce(e).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(n,t,o)=>/^(https?:|#|\.)/.test(o)?`<a href="${o}" target="_blank" rel="noopener">${t}</a>`:t)}function Je(e){const n=[],t=e.replace(/\r\n/g,`
`).split(`
`);let o=[],i=[];const s=()=>{o.length&&n.push(`<p>${K(o.join(" "))}</p>`),i.length&&n.push(`<ul>${i.map(r=>`<li>${K(r)}</li>`).join("")}</ul>`),o=[],i=[]};for(let r=0;r<t.length;r++){const d=t[r];if(d.startsWith("```")){s();const p=[];for(r++;r<t.length&&!t[r].startsWith("```");r++)p.push(t[r]);n.push(`<pre><code>${ce(p.join(`
`))}</code></pre>`)}else if(/^#{1,4}\s/.test(d)){s();const p=d.indexOf(" ");n.push(`<h${p}>${K(d.slice(p+1))}</h${p}>`)}else/^\s*[-*]\s/.test(d)?(o.length&&s(),i.push(d.replace(/^\s*[-*]\s/,""))):d.trim()?i.length&&/^\s/.test(d)?i[i.length-1]+=" "+d.trim():(i.length&&s(),o.push(d.trim())):s()}return s(),n.join(`
`)}const pe=e=>{var n;return(n=/^#\s+(.+)$/m.exec(e))==null?void 0:n[1].trim()};function Ke(e){const n=e.split(/\n\s*\n/).map(t=>t.trim()).find(t=>t&&!t.startsWith("#")&&!t.startsWith("```"));return n==null?void 0:n.replace(/`|\*\*/g,"")}function z(e){const n=/^##\s+Output\s*\n+```[^\n]*\n([\s\S]*?)\n```/m.exec(e);return n==null?void 0:n[1]}const Ue=Object.assign({"../examples/functions/Ballerina.toml":Ae,"../examples/functions/README.md":Be,"../examples/functions/main.bal":Ce,"../examples/hello-world/Ballerina.toml":Oe,"../examples/hello-world/README.md":Re,"../examples/hello-world/main.bal":De,"../examples/if-else/Ballerina.toml":Me,"../examples/if-else/README.md":Le,"../examples/if-else/main.bal":Ne,"../examples/loops/Ballerina.toml":Pe,"../examples/loops/README.md":Se,"../examples/loops/main.bal":Te,"../examples/variables/Ballerina.toml":Ie,"../examples/variables/README.md":Fe,"../examples/variables/main.bal":We}),Ve=e=>e.split("/").at(-2)??"";function D(e,n){const t=o=>{const i=["README.md","Ballerina.toml","main.bal","service.bal"].indexOf(o);return i<0?9:i};return t(e.path)-t(n.path)||e.path.localeCompare(n.path)}const S=He.flatMap(({category:e,examples:n})=>n.map(t=>{var s;const o=Object.entries(Ue).filter(([r])=>Ve(r)===t).map(([r,d])=>({path:r.split("/").at(-1)??"",content:d})).sort(D),i=((s=o.find(r=>r.path==="README.md"))==null?void 0:s.content)??"";return{id:t,category:e,title:pe(i)??t,summary:Ke(i)??"",output:z(i),files:o}}));function Ye(){return[...new Set(S.map(e=>e.category))]}const qe=e=>S.find(n=>n.id===e);function ze(e){const n={};let t=!1;for(const o of e.split(`
`)){const i=o.trim();if(i.startsWith("["))t=i==="[package]";else if(t){const s=/^([\w-]+)\s*=\s*"([^"]*)"/.exec(i);s&&(n[s[1]]=s[2])}}return n}const Ge=[["function",/^(?:public\s+)?(?:isolated\s+)?function\s+(\w+)\s*(\([^)]*\))\s*(returns\s+[^{]+)?/,e=>[e[1],`${e[2]}${e[3]?" "+e[3].trim():""}`]],["service",/^(?:isolated\s+)?service\s+(?:([\w:]+)\s+)?([^\s{]*)\s*on\s+([^{]+)/,e=>[e[2]||"/",`on ${e[3].trim()}${e[1]?` (${e[1]})`:""}`]],["type",/^(?:public\s+)?type\s+(\w+)\s+([^;{]+)/,e=>[e[1],e[2].trim().split(/\s+/)[0]]],["listener",/^(?:public\s+)?listener\s+([\w:]+)\s+(\w+)/,e=>[e[2],e[1]]],["configurable",/^configurable\s+([\w:\[\]<>|?]+)\s+(\w+)/,e=>[e[2],e[1]]],["constant",/^(?:public\s+)?const\s+(?:([\w:]+)\s+)?(\w+)\s*=/,e=>[e[2],e[1]??""]],["variable",/^(?:public\s+)?(?:final\s+)?(?:isolated\s+)?([\w:\[\]<>|?]+)\s+(\w+)\s*=/,e=>[e[2],e[1]]]];function Qe(e){var i;const n=((i=e.find(s=>s.path==="Ballerina.toml"))==null?void 0:i.content)??"",t=new Set,o=[];for(const s of e.filter(r=>r.path.endsWith(".bal"))){let r=0;s.content.split(`
`).forEach((d,p)=>{var ie,se;const C=r===0;if(r+=(((ie=d.match(/{/g))==null?void 0:ie.length)??0)-(((se=d.match(/}/g))==null?void 0:se.length)??0),!C)return;const x=d.trim(),O=/^import\s+([\w./]+)/.exec(x);if(O){t.add(O[1]);return}for(const[xe,_e,Ee]of Ge){const oe=_e.exec(x);if(!oe)continue;const[je,$e]=Ee(oe);o.push({kind:xe,name:je,detail:$e,file:s.path,line:p+1});break}})}return{package:ze(n),imports:[...t],declarations:o,files:e.map(s=>({path:s.path,lines:s.content.split(`
`).length}))}}const de="baltips.projects.v1";function A(){try{const e=JSON.parse(localStorage.getItem(de)??"");return Array.isArray(e.projects)?e:{projects:[]}}catch{return{projects:[]}}}function ue(e){try{localStorage.setItem(de,JSON.stringify(e))}catch{}}function Xe(){return A().projects.sort((e,n)=>n.updated-e.updated)}const Ze=e=>A().projects.find(n=>n.id===e),B=e=>A().projects.find(n=>n.example===e);function M(e){const n=A();e.updated=Date.now(),n.projects=[...n.projects.filter(t=>t.id!==e.id),e],ue(n)}function me(e){const n=A();n.projects=n.projects.filter(t=>t.id!==e),ue(n)}function he(e,n,t){const o=Date.now(),i={id:`p${o.toString(36)}${Math.random().toString(36).slice(2,6)}`,name:e,example:t,files:n,created:o,updated:o};return M(i),i}let U="";function en(e){const n=e.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")||"project";return[{path:"Ballerina.toml",content:`[package]
org = "me"
name = "${/^[a-z]/.test(n)?n:"p_"+n}"
version = "0.1.0"
distribution = "nbalc-preview${U?"-"+U:""}"
`},{path:"main.bal",content:`import ballerina/io;

public function main() {
    io:println("Hello from my project");
}
`}]}const a=(e,n={},...t)=>{const o=document.createElement(e);for(const[i,s]of Object.entries(n))o.setAttribute(i,s);return o.append(...t),o},f=(e,n="btn",t="")=>a("button",{class:n,type:"button",...t?{title:t}:{}},e),_=e=>e.endsWith(".bal"),nn=(e,n)=>e.length===n.length&&e.every((t,o)=>t.path===n[o].path&&t.content===n[o].content),G=a("span",{class:"project-title"}),fe=a("span",{class:"state","aria-live":"polite"}),Q=f("About this project","btn","What the project declares, and its README"),X=f("Examples","btn","Load an example"),ge=f("+ New project"),L=f("▶ Run","btn primary","Run main (Ctrl/Cmd+Enter)"),be=a("nav",{class:"files","aria-label":"Files"}),ve=f("+ File","btn small"),Z=f("Reset to example","btn small"),ee=f("Rename","btn small"),ne=f("Delete","btn small danger"),V=a("nav",{class:"list","aria-label":"My projects"}),R=a("div",{class:"pane-head"}),g=a("div",{class:"pane-body"}),tn=a("section",{class:"side-pane"},R,g),we=a("div",{class:"pane-head"}),Y=a("div",{class:"editor"}),an=a("section",{class:"code-pane"},we,Y),ye=a("div",{class:"split"},an,tn),N=a("div",{class:"pane-head"}),w=a("pre",{class:"out","aria-live":"polite"}),T=a("input",{type:"search",placeholder:"Search examples","aria-label":"Search examples"}),v=a("nav",{class:"list","aria-label":"Examples"}),$=a("aside",{class:"drawer",hidden:""},a("div",{class:"pane-head"},a("span",{},"Examples"),a("span",{class:"grow"}),j(()=>J(!1),"Close the examples")),a("div",{class:"drawer-body"},T,v));function j(e,n){const t=a("button",{class:"x",type:"button","aria-label":n,title:n},"×");return t.onclick=e,t}document.getElementById("app").append(a("header",{class:"top"},a("a",{class:"brand",href:"#/",title:"bal.tips: Ballerina by example"},"bal",a("span",{},".tips")),G,fe,a("div",{class:"grow"}),Q,X,ge,L),a("div",{class:"work"},a("aside",{class:"explorer"},a("div",{class:"section-head"},a("h2",{},"Project"),a("span",{class:"grow"}),ve),be,a("div",{class:"actions"},Z,ee,ne),a("div",{class:"section-head"},a("h2",{},"My projects")),V),a("main",{class:"center"},ye,a("section",{class:"output"},N,w)),$));let l=null,m=[],h="",c=null,u=null;function sn(){const[,e,n]=location.hash.split("/");if(e==="project"){const t=Ze(n??"");if(t)return{kind:"project",project:t}}return{kind:"example",example:qe(n??"")??S[0]}}function on(e){var t;if(e.kind==="project")return[...e.project.files].sort(D);const n=(t=B(e.example.id))==null?void 0:t.files;return n?[...n,...e.example.files.filter(o=>!n.some(i=>i.path===o.path))].sort(D):e.example.files.map(o=>({...o}))}const b=()=>m.filter(e=>_(e.path)),E=()=>m.find(e=>e.path==="README.md");function I(e){if(e=[...e].sort(D),!(!l||nn(e,m))){if(m=e,l.kind==="project")l.project.files=e,M(l.project);else{const n=B(l.example.id);n?(n.files=e,M(n)):he(l.example.title,e,l.example.id)}F(),k(),te()}}function rn(e){I([...m.filter(n=>!_(n.path)),...e])}function ln(e,n){I(m.map(t=>t.path===e?{...t,content:n}:t))}function F(){if(!l)return;const e=l,n=e.kind==="example"?B(e.example.id):null,t=e.kind==="example"?e.example.title:e.project.name;G.textContent=t,fe.textContent=e.kind==="project"?"Saved in this browser":n?"Example · your copy, saved in this browser":"Example · a change makes your own copy",document.title=`${t} · bal.tips`,Z.hidden=!(e.kind==="example"&&n),ee.hidden=ne.hidden=e.kind!=="project",Q.classList.toggle("on",(c==null?void 0:c.kind)==="overview")}function k(){be.replaceChildren(...m.map(t=>{const o=_(t.path)?t.path===h:t.path==="README.md"&&(c==null?void 0:c.kind)==="readme"||(c==null?void 0:c.kind)==="file"&&c.path===t.path,i=a("button",{type:"button",class:`file ${t.path.split(".").pop()}`,"data-path":t.path,...o?{"aria-current":"true"}:{}},a("span",{class:"icon"}),a("span",{class:"name"},t.path));if(i.onclick=()=>P(t.path),t.path!=="Ballerina.toml"&&!(_(t.path)&&b().length===1)){const s=j(()=>le(t.path),`Delete ${t.path}`);s.onclick=r=>{r.stopPropagation(),le(t.path)},i.append(s)}return i}));const e=(l==null?void 0:l.kind)==="project"?l.project.id:null,n=Xe().filter(t=>!t.example);V.replaceChildren(...n.map(t=>{const o=a("a",{href:`#/project/${t.id}`},t.name);return t.id===e&&o.setAttribute("aria-current","page"),o})),n.length||V.append(a("p",{class:"empty"},"New project starts one. Examples you change are kept too (marked • under Examples)."))}function W(){we.replaceChildren(a("span",{class:"file-name"},h))}function H(){var e;if(ye.classList.toggle("single",!c),!!c)if(g.className="pane-body",c.kind==="readme"){const n=E(),t=c,o=f(t.editing?"Preview":"Edit","btn small");o.onclick=()=>{c={kind:"readme",editing:!t.editing},H()},R.replaceChildren(a("span",{class:"file-name"},"README.md"),a("span",{class:"grow"}),o,j(()=>y(null),"Close")),t.editing?g.replaceChildren(re("README.md",(n==null?void 0:n.content)??"")):(g.classList.add("doc"),g.innerHTML=Je((n==null?void 0:n.content)??""))}else if(c.kind==="overview")R.replaceChildren(a("span",{class:"file-name"},"About this project"),a("span",{class:"grow"}),j(()=>y(null),"Close")),g.classList.add("doc"),g.replaceChildren(...cn());else{const n=c.path;R.replaceChildren(a("span",{class:"file-name"},n),a("span",{class:"grow"}),j(()=>y(null),"Close")),g.replaceChildren(re(n,((e=m.find(t=>t.path===n))==null?void 0:e.content)??""))}}function re(e,n){const t=a("textarea",{class:"text",spellcheck:e.endsWith(".md")?"true":"false","aria-label":e});return t.value=n,t.oninput=()=>ln(e,t.value),t}function cn(){const e=Qe(m),n=[],t=E();if(t){const s=a("a",{href:"#"},"README.md");s.onclick=r=>{r.preventDefault(),y({kind:"readme",editing:!1})},n.push(a("p",{class:"muted"},pe(t.content)??""," · ",s))}const o=Object.entries(e.package);n.push(a("h3",{},"Package")),n.push(o.length?a("dl",{},...o.flatMap(([s,r])=>[a("dt",{},s),a("dd",{},s==="distribution"&&r.startsWith("nbalc-preview")?`${r} (the native Ballerina compiler, preview)`:r)])):a("p",{class:"muted"},"No Ballerina.toml.")),e.imports.length&&n.push(a("h3",{},"Imports"),a("ul",{},...e.imports.map(s=>a("li",{},a("code",{},s)))));const i=[["service","Services"],["function","Functions"],["type","Types"],["listener","Listeners"],["configurable","Configurable values"],["constant","Constants"],["variable","Module variables"]];for(const[s,r]of i){const d=e.declarations.filter(p=>p.kind===s);d.length&&n.push(a("h3",{},r),a("ul",{class:"decls"},...d.map(p=>{const C=a("a",{href:"#",title:`Open ${p.file}`},`${p.file}:${p.line}`);C.onclick=O=>{O.preventDefault(),P(p.file)};const x=s==="function";return a("li",{},a("code",{},x?`${p.name}${p.detail}`:p.name),!x&&p.detail?a("span",{class:"muted"},` ${p.detail}`):"",x&&p.name==="main"?a("span",{class:"tag"},"entry point"):""," ",C)})))}return e.declarations.length||n.push(a("p",{class:"muted"},"Nothing declared yet.")),n.push(a("h3",{},"Files"),a("ul",{},...e.files.map(s=>a("li",{},a("code",{},s.path),a("span",{class:"muted"},` ${s.lines} lines`))))),n}function te(){const e=T.value.trim().toLowerCase(),n=(l==null?void 0:l.kind)==="example"?l.example.id:null;v.replaceChildren();for(const t of Ye()){const o=S.filter(i=>i.category===t&&(!e||`${i.title} ${i.summary}`.toLowerCase().includes(e)));if(o.length){v.append(a("h2",{},t));for(const i of o){const s=a("a",{href:`#/example/${i.id}`},a("span",{class:"title"},i.title),a("span",{class:"summary"},i.summary));i.id===n&&s.setAttribute("aria-current","page"),B(i.id)&&s.append(a("span",{class:"dot",title:"You changed it"})),v.append(s)}}}v.childElementCount||v.append(a("p",{class:"empty"},"No example matches."))}function pn(){var n;const e=z(((n=E())==null?void 0:n.content)??"");N.replaceChildren(a("span",{},e?"Expected output":"Output")),w.className="out",w.textContent=e??"Press Run to run main."}function y(e){c=e,H(),k(),F()}function P(e){_(e)?(e!==h&&(h=e,u==null||u.setFiles(b(),e),W()),k()):y(e==="README.md"?{kind:"readme",editing:!1}:{kind:"file",path:e})}function le(e){var n;confirm(`Delete ${e}?`)&&(I(m.filter(t=>t.path!==e)),e===h&&(h=((n=b()[0])==null?void 0:n.path)??"",u==null||u.setFiles(b(),h),W()),((c==null?void 0:c.kind)==="readme"&&e==="README.md"||(c==null?void 0:c.kind)==="file"&&c.path===e)&&(c=E()?{kind:"readme",editing:!1}:{kind:"overview"}),H(),k())}function ae(){var n;l=sn(),m=on(l);const e=b();h=((n=e.find(t=>t.path==="main.bal")??e.find(t=>t.path==="service.bal")??e[0])==null?void 0:n.path)??"",c=E()?{kind:"readme",editing:!1}:{kind:"overview"},u==null||u.setFiles(e,h),localStorage.setItem("baltips.last",location.hash),F(),k(),W(),H(),te(),pn()}function J(e=$.hidden){$.hidden=!e,X.classList.toggle("on",e),e&&T.focus()}async function ke(){var o;if(!u)return;L.disabled=!0,N.replaceChildren(a("span",{},"Output")),w.className="out running",w.textContent="Compiling and running…";const e=await u.run(),n=e.loadError??(e.error?`${e.output}${e.output?`
`:""}error: ${e.error}`:e.output||"(no output)");w.className=e.error||e.loadError?"out failed":"out",w.textContent=n;const t=z(((o=E())==null?void 0:o.content)??"");t!==void 0&&!e.error&&!e.loadError&&N.append(a("span",{class:t.trim()===e.output.trim()?"match":"differs"},t.trim()===e.output.trim()?"as expected":"differs from the README")),L.disabled=!1}L.onclick=()=>void ke();document.addEventListener("keydown",e=>{e.key==="Enter"&&(e.metaKey||e.ctrlKey)?(e.preventDefault(),ke()):e.key==="Escape"&&!$.hidden&&$.contains(document.activeElement)&&J(!1)});Q.onclick=()=>y((c==null?void 0:c.kind)==="overview"?null:{kind:"overview"});X.onclick=()=>J();v.onclick=e=>{e.target.closest("a")&&matchMedia("(max-width: 1100px)").matches&&J(!1)};Z.onclick=()=>{if((l==null?void 0:l.kind)!=="example")return;const e=B(l.example.id);e&&confirm(`Put back the example ${l.example.title}? Your changes to it are lost.`)&&(me(e.id),ae())};ge.onclick=()=>{var t;const e=(t=prompt("Name of the new project","My project"))==null?void 0:t.trim();if(!e)return;const n=he(e,en(e));location.hash=`#/project/${n.id}`};ee.onclick=()=>{var n;if((l==null?void 0:l.kind)!=="project")return;const e=(n=prompt("New name",l.project.name))==null?void 0:n.trim();e&&(l.project.name=e,M(l.project),F(),k())};ne.onclick=()=>{(l==null?void 0:l.kind)!=="project"||!confirm(`Delete ${l.project.name}? It cannot be brought back.`)||(me(l.project.id),location.hash="#/")};ve.onclick=()=>{var t;const e=(t=prompt("File name (a .bal file, README.md, …)",b().length?"utils.bal":"main.bal"))==null?void 0:t.trim();if(!e)return;if(!/^[\w.-]+$/.test(e))return alert("A file name has letters, digits, _, - and dots.");if(m.some(o=>o.path===e))return P(e);const n=e==="README.md"?`# ${G.textContent}

`:"";I([...m,{path:e,content:n}]),_(e)?(h=e,u==null||u.setFiles(b(),e),W(),k()):P(e)};T.oninput=te;window.addEventListener("hashchange",ae);if(!location.hash){const e=localStorage.getItem("baltips.last");e&&history.replaceState(null,"",e)}ae();const q=new URL("./nbalc/",document.baseURI).href;fetch(q+"VERSION").then(e=>e.ok?e.text():"").then(e=>U=e.trim().replace(/-dirty$/,""),()=>{});import(q+"nbalc-editor.js").then(e=>{u=e.mountEditor(Y,{files:b(),active:h,engineBase:q+"nb-engine/",onChange:rn})},()=>{Y.append(a("p",{class:"empty"},"The editor did not load (run `npm run sync` to copy it from nbalc)."))});
