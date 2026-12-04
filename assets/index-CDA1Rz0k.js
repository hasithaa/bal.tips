(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const c of r.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const it=`[package]
org = "baltips"
name = "functions"
version = "0.1.0"
distribution = "nbalc-preview-19586d0"
`,ot='# Functions\n\nName a piece of work, give it inputs and get a result back.\n\nA function lists its parameters with their types, and `returns` gives the type of its result. `return` ends the function with that value. A function with no `returns` gives back nothing.\n\nA parameter can have a default value, as `greeting` has: a call can leave it out, or name it, as in `greet("Ballerina", greeting = "Welcome")`.\n\nA rest parameter (`int... numbers`) takes any number of values, which the function sees as a list (`int[]`).\n\n`main` is where the program starts: **Run** calls it.\n\n## Try it in the editor\n\nOpen **About this project**: it lists the functions this file declares, with their parameters and return types. Then press **+** after the last statement in `main` and type `add`: the palette offers the function with its parameters, and writes `int addResult = add(0, 0);`, its result kept in a variable of its return type. Change the arguments, and use `addResult` (for example `io:println(addResult);`): a variable never used is an error.\n\n## Output\n\n```\n5\nHello, Ballerina!\nWelcome, Ballerina!\nagain\nagain\n10\n```\n',rt=`import ballerina/io;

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
`,lt=`[package]
org = "baltips"
name = "hello_world"
version = "0.1.0"
distribution = "nbalc-preview-19586d0"
`,ct=`# Hello World

A program that prints a line.

A Ballerina program starts at \`main\`, a public function of the module. \`io:println\` from the \`ballerina/io\` module prints its arguments and a new line.

Press **Run** to run it here, in your browser. Change it as you like: your copy is kept in this browser, and **Reset** brings back the example.

## Try it in the editor

On the \`io:println\` line, press **+** after the statement to add another one, and move through the list to see each one shadowed in the code before it is written.

## Output

\`\`\`
Hello, World!
\`\`\`
`,pt=`import ballerina/io;

public function main() {
    io:println("Hello, World!");
}
`,dt=`[package]
org = "baltips"
name = "if_else"
version = "0.1.0"
distribution = "nbalc-preview-19586d0"
`,ut="# If / else\n\nRun a block only when a condition holds.\n\n`if` takes a `boolean` condition and runs its block when the condition is `true`. There are no parentheses around the condition, and the braces are always needed.\n\n`else` gives the block to run when the condition is `false`, and `else if` checks the next condition. Only the first block whose condition holds runs.\n\n## Try it in the editor\n\nPress **+** after `int temperature = 28;` and choose **if**. It writes `if true {` with `true` selected and the helper open for a `boolean`: type a condition such as `temperature > 25` and it replaces `true`.\n\n## Output\n\n```\nIt is warm.\nNo coat needed.\nPleasant\n```\n",mt=`import ballerina/io;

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
`,ft=`[package]
org = "baltips"
name = "loops"
version = "0.1.0"
distribution = "nbalc-preview-19586d0"
`,ht="# Loops\n\nRepeat a block with `foreach` and `while`.\n\n`foreach` runs its block once for each member of a list, a map's values, a string's characters or a range. The loop variable has a type, here `string` and `int`.\n\n`a ..< b` is the range from `a` up to but not including `b`; `a ... b` includes `b`.\n\n`while` checks its `boolean` condition before each round and stops when it is `false`.\n\n`continue` skips the rest of the block and starts the next round; `break` leaves the loop.\n\n## Try it in the editor\n\nPress **+** and choose **foreach**. It writes `foreach int item in [1, 2, 3] {` with the list selected and the helper open for an `int[]`: type `0 ..< 5` or the name of a list to loop over it instead. Until the block uses `item`, Ballerina reports it as an unused variable.\n\n## Output\n\n```\napple\nbanana\ncherry\nsum: 6\nn: 81\nodd: 1\nodd: 3\nodd: 5\nodd: 7\n```\n",gt=`import ballerina/io;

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
`,bt=`[package]
org = "baltips"
name = "variables"
version = "0.1.0"
distribution = "nbalc-preview-19586d0"
`,vt="# Variables and types\n\nName a value and say what type it is.\n\nA variable is declared with its type, its name and a starting value: `int count = 3;`. The type says which values it can hold: `int`, `float` and `decimal` for numbers, `string` for text, `boolean` for `true` or `false`.\n\nA variable can be assigned a new value of the same type. Declared `final`, it keeps its first value. A list's type names its members' type (`int[]`), and so does a map's (`map<string>`).\n\n## Try it in the editor\n\nPress **+** after a statement and choose **variable**. Pick a type with ↑↓ and type a name: the shadow shows the declaration, and Enter writes it with its starting value selected, ready to replace. Ballerina reports a variable that is never used as an error, so use it in the next line.\n\n## Output\n\n```\nBallerina has 3 items at 19.99 each.\nratio: 0.75, done: false\ncount: 4, done: true\nHello, Ballerina\n3 scores; the first is 90\nTokyo\n```\n",wt=`import ballerina/io;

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
`,yt=[{category:"Basics",examples:["hello-world","variables","if-else","loops","functions"]}],Te=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function ve(e){return Te(e).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(n,t,a)=>/^(https?:|#|\.)/.test(a)?`<a href="${a}" target="_blank" rel="noopener">${t}</a>`:t)}function kt(e){const n=[],t=e.replace(/\r\n/g,`
`).split(`
`);let a=[],i=[];const r=()=>{a.length&&n.push(`<p>${ve(a.join(" "))}</p>`),i.length&&n.push(`<ul>${i.map(c=>`<li>${ve(c)}</li>`).join("")}</ul>`),a=[],i=[]};for(let c=0;c<t.length;c++){const p=t[c];if(p.startsWith("```")){r();const C=[];for(c++;c<t.length&&!t[c].startsWith("```");c++)C.push(t[c]);n.push(`<pre><code>${Te(C.join(`
`))}</code></pre>`)}else if(/^#{1,4}\s/.test(p)){r();const C=p.indexOf(" ");n.push(`<h${C}>${ve(p.slice(C+1))}</h${C}>`)}else/^\s*[-*]\s/.test(p)?(a.length&&r(),i.push(p.replace(/^\s*[-*]\s/,""))):p.trim()?i.length&&/^\s/.test(p)?i[i.length-1]+=" "+p.trim():(i.length&&r(),a.push(p.trim())):r()}return r(),n.join(`
`)}const Ne=e=>{var n;return(n=/^#\s+(.+)$/m.exec(e))==null?void 0:n[1].trim()};function xt(e){const n=e.split(/\n\s*\n/).map(t=>t.trim()).find(t=>t&&!t.startsWith("#")&&!t.startsWith("```"));return n==null?void 0:n.replace(/`|\*\*/g,"")}function $e(e){const n=/^##\s+Output\s*\n+```[^\n]*\n([\s\S]*?)\n```/m.exec(e);return n==null?void 0:n[1]}const $t=Object.assign({"../examples/functions/Ballerina.toml":it,"../examples/functions/README.md":ot,"../examples/functions/main.bal":rt,"../examples/hello-world/Ballerina.toml":lt,"../examples/hello-world/README.md":ct,"../examples/hello-world/main.bal":pt,"../examples/if-else/Ballerina.toml":dt,"../examples/if-else/README.md":ut,"../examples/if-else/main.bal":mt,"../examples/loops/Ballerina.toml":ft,"../examples/loops/README.md":ht,"../examples/loops/main.bal":gt,"../examples/variables/Ballerina.toml":bt,"../examples/variables/README.md":vt,"../examples/variables/main.bal":wt}),_t=e=>e.split("/").at(-2)??"";function _e(e,n){const t=a=>{const i=["README.md","Ballerina.toml","main.bal","service.bal"].indexOf(a);return i<0?9:i};return t(e.path)-t(n.path)||e.path.localeCompare(n.path)}const le=yt.flatMap(({category:e,examples:n})=>n.map(t=>{var r;const a=Object.entries($t).filter(([c])=>_t(c)===t).map(([c,p])=>({path:c.split("/").at(-1)??"",content:p})).sort(_e),i=((r=a.find(c=>c.path==="README.md"))==null?void 0:r.content)??"";return{id:t,category:e,title:Ne(i)??t,summary:xt(i)??"",output:$e(i),files:a}}));function Et(){return[...new Set(le.map(e=>e.category))]}const We=e=>le.find(n=>n.id===e),At=e=>e.replace(/\/\/.*$/gm,"").replace(/"(?:[^"\\]|\\.)*"/g,n=>n.length>40?'""':n);function we(e,n){let t=0,a=!1;const i=[];for(let r=n;r<e.length;r++){const c=e[r].replace(/\/\/.*$/,"").replace(/"(?:[^"\\]|\\.)*"/g,'""');i.push(At(e[r]));for(const p of c)p==="{"?(t++,a=!0):p==="}"&&t--;if(a&&t<=0)return{text:i.join(`
`),end:r}}return{text:i.join(`
`),end:e.length-1}}function Se(e,n){var i;const t={},a=[];for(let r=n-1;r>=0;r--){const c=e[r].trim(),p=/^@display\s*\{([^}]*)\}/.exec(c);if(p)t.label=(i=/label\s*:\s*"([^"]*)"/.exec(p[1]))==null?void 0:i[1];else if(c.startsWith("#"))a.unshift(c.replace(/^#\s?/,""));else if(!c.startsWith("@"))break}return a.length&&(t.description=a.filter(r=>!r.startsWith("+")).join(" ").trim()),t}function Ct(e){return/(^|\/)(ai|openai|anthropic|azure\.openai|mistral|ollama)(\.|$)/.test(e)||/ballerinax\/ai\./.test(e)?"agent":/(^|\/)(email|slack|twilio|googleapis\.gmail|microsoft\.teams|discord)(\.|$)/.test(e)?"human":"system"}const jt={http:"HTTP",graphql:"GraphQL",grpc:"gRPC",websocket:"WebSocket",kafka:"Kafka",rabbitmq:"RabbitMQ",tcp:"TCP",udp:"UDP",task:"Schedule",ftp:"FTP",mqtt:"MQTT"};function Bt(e){for(const n of e.split(",")){const t=n.replace(/@\w+(:\w+)?(\s*\{[^}]*\})?/g,"").trim().split(/\s+/)[0];if(t&&!/^(http:Caller|http:Request|http:Headers|map<string>)$/.test(t))return t}}function Mt(e){var U,N,q,H;const n=[],t=[],a=[],i=[],r=[],c=new Map,p=new Map,C=(f,b,g)=>{const j=`in:${f}`;n.some(l=>l.id===j)||n.push({id:j,kind:"callers",side:"in",label:"Callers",detail:f}),r.push({from:j,to:b,message:!0,label:g})};for(const f of e.filter(b=>b.path.endsWith(".bal"))){const b=f.content.split(`
`);for(let g=0;g<b.length;g++){const j=b[g].trim();if(/^\s/.test(b[g])&&!j.startsWith("}"))continue;let l;if(l=/^import\s+([\w.]+)\/([\w.]+)(?:\s+as\s+(\w+))?/.exec(j))c.set(l[3]??l[2].split(".").pop(),`${l[1]}/${l[2]}`);else if(l=/^(?:public\s+)?(?:isolated\s+)?function\s+(\w+)\s*(\([^)]*\))\s*(returns\s+[^{]+)?/.exec(j)){const s=we(b,g),d={id:`fn:${l[1]}`,kind:l[1]==="main"?"main":"function",name:l[1],detail:`${l[2]}${l[3]?" "+l[3].trim():""}`,file:f.path,line:g+1};l[1]==="main"?(t.push(d),i.push({node:d,text:s.text}),C("Command line",d.id,"run")):a.push({node:d,text:s.text}),g=s.end}else if(l=/^(?:isolated\s+)?service\s+(?:[\w:]+\s+)?([^\s{]*)\s*on\s+([^{]+)/.exec(j)){const s=we(b,g),d=l[2].trim(),x=jt[((U=/(\w+):\w*Listener/.exec(d))==null?void 0:U[1])??""]??((N=/(\w+):/.exec(d))==null?void 0:N[1])??d,M={id:`svc:${g}:${f.path}`,kind:"service",name:Se(b,g).label??(l[1]||"/"),detail:`on ${d}`,file:f.path,line:g+1,parts:[]},k=b.slice(g,s.end+1);for(let S=1;S<k.length;S++){const m=/^\s*(?:isolated\s+)?(resource|remote)\s+function\s+([\w.]+)\s*(.*?)\s*\(([^)]*)\)/.exec(k[S]);if(!m)continue;const u=we(k,S),v=`${l[1]==="/"||!l[1]?"":l[1]}/${m[3]==="."?"":m[3]}`.replace(/\/+/g,"/"),h={id:`${M.id}:${S}`,kind:"resource",name:m[1]==="resource"?`${m[2]} ${v}`:m[2],detail:m[1],file:f.path,line:g+S+1};M.parts.push(h),i.push({node:h,text:u.text}),C(x,h.id,Bt(m[4])),S=u.end}M.parts.length||C(x,M.id),t.push(M),g=s.end}else if(l=/^(?:public\s+)?listener\s+([\w:]+)\s+(\w+)/.exec(j))t.push({id:`lsn:${l[2]}`,kind:"listener",name:l[2],detail:l[1],file:f.path,line:g+1});else if(l=/^(?:public\s+)?(?:final\s+)?(?:isolated\s+)?((\w+):\w*(?:Client|Agent|Provider))\s+(\w+)\s*=/.exec(j)){const s=c.get(l[2])??l[2],d=Se(b,g),x={id:`cl:${l[3]}`,kind:Ct(s),side:"out",label:d.label??l[3],detail:l[1],description:d.description,file:f.path,line:g+1};p.set(l[3],x),n.push(x)}}}const G=new Set(a.map(f=>f.node.name)),D={id:"out:console",kind:"system",side:"out",label:"Console",detail:"ballerina/io"};for(const f of[...i,...a]){const b=new Set;for(const l of f.text.matchAll(new RegExp("(?<![\\w.:>])(\\w+)\\s*\\(","g")))G.has(l[1])&&l[1]!==f.node.name&&b.add(`fn:${l[1]}`);for(const l of b)r.push({from:f.node.id,to:l,message:!1});const g=new Map;for(const l of f.text.matchAll(/(?:self\.)?(\w+)\s*->\s*(?:([\w/.\[\]]+?)\.(\w+)\s*\(|(\w+)\s*\(\s*(?:"([^"]*)")?)/g)){if(!p.has(l[1]))continue;const s=l[3]?`${l[3]} ${l[2].startsWith("/")?l[2]:"/"+l[2]}`:`${l[4]}${l[5]?" "+l[5]:""}`;(g.get(l[1])??g.set(l[1],new Set).get(l[1])).add(s)}for(const l of f.text.matchAll(new RegExp("(?<![\\w.])(\\w+)\\.(\\w+)\\s*\\(","g")))((q=p.get(l[1]))==null?void 0:q.kind)==="agent"&&(g.get(l[1])??g.set(l[1],new Set).get(l[1])).add(l[2]);for(const[l,s]of g)r.push({from:f.node.id,to:`cl:${l}`,message:!0,label:[...s].join(", ")});[...f.text.matchAll(new RegExp("(?<![\\w.])(\\w+):(print|println|fprint|fprintln)\\s*\\(","g"))].filter(l=>c.get(l[1])==="ballerina/io").length&&(n.includes(D)||n.push(D),r.push({from:f.node.id,to:D.id,message:!0,label:"text"}))}const L=new Map,P=(f,b,g)=>{if(!(g.has(f)||(L.get(f)??-1)>=b)){L.set(f,b),g.add(f);for(const j of r)j.from===f&&j.to.startsWith("fn:")&&P(j.to,b+1,g);g.delete(f)}};for(const f of i)for(const b of r)b.from===f.node.id&&b.to.startsWith("fn:")&&P(b.to,0,new Set([b.from]));const T=[];for(const f of a){const b=L.get(f.node.id)??-1;(T[H=b<0?999:b]??(T[H]=[])).push(f.node)}return{participants:n,entries:t,layers:T.filter(Boolean),flows:r}}const y=(e,n={},...t)=>{const a=document.createElement(e);for(const[i,r]of Object.entries(n))a.setAttribute(i,r);return a.append(...t),a},St={service:"⇄",resource:"·",main:"▶",listener:"◎",function:"ƒ"},ne={callers:{icon:"→",name:"callers"},human:{icon:"☺",name:"people"},agent:{icon:"✦",name:"AI agent"},system:{icon:"▣",name:"system"}};function Ot(e,n){var j,l;const t=Mt(e),a=y("div",{class:"mv"}),i=y("div",{class:"mv-canvas"});a.append(i);const r=document.createElementNS("http://www.w3.org/2000/svg","svg");r.classList.add("mv-edges"),i.append(r);const c=(s,d,x,M,k)=>y("section",{class:`mv-lane ${s}`},y("header",{class:"mv-lane-head"},y("span",{class:"mv-lane-title"},k?y("span",{class:"mv-kind"},k):"",d),y("span",{class:"mv-lane-sub"},x)),M),p=s=>{var M;const d=y("button",{type:"button",class:`mv-node ${s.kind}`,"data-id":s.id,title:`${s.file}:${s.line}`},y("span",{class:"mv-icon"},St[s.kind]),y("span",{class:"mv-text"},y("span",{class:"mv-name"},s.name),s.detail&&s.kind!=="service"?y("span",{class:"mv-detail"},s.detail):""));if(d.onclick=()=>n(s.file,s.line),!((M=s.parts)!=null&&M.length))return d;const x=s.parts.map(k=>{const[S,...m]=k.name.split(" "),u=y("button",{type:"button",class:"mv-part","data-id":k.id,title:`${k.file}:${k.line}`},y("span",{class:"mv-method"},k.detail==="remote"?"remote":S),y("span",{},k.detail==="remote"?k.name:m.join(" ")||"/"));return u.onclick=()=>n(k.file,k.line),u});return y("div",{class:"mv-service","data-group":s.id},d,y("span",{class:"mv-detail mv-on"},s.detail),...x)},C=s=>{const d=s.kind==="callers"?s.detail==="Command line"?"nb run":`${s.detail} request`:s.id.startsWith("cl:")?s.id.slice(3):s.label,x=s.kind==="callers"?"":s.detail,M=y("button",{type:"button",class:`mv-party ${s.kind}`,"data-id":s.id,title:s.description??(s.file?`${s.file}:${s.line}`:s.detail)},y("span",{class:"mv-icon"},ne[s.kind].icon),y("span",{class:"mv-text"},y("span",{class:"mv-name"},d),x?y("span",{class:"mv-detail"},x):""));return s.file&&(M.onclick=()=>n(s.file,s.line)),M},G=t.participants.filter(s=>s.side==="in"),D=t.participants.filter(s=>s.side==="out"),L=[];for(const s of G){const d=y("div",{class:"mv-lane-body mv-free"}),x=C(s);d.append(x),L.push([x,s.id]),i.append(c("in",s.label,s.detail,d))}const P=y("div",{class:"mv-lane-body mv-cols"}),T=(s,d)=>P.append(y("div",{class:"mv-col"},y("div",{class:"mv-col-title"},s),...d.map(p)));t.entries.length&&T("Entry points",t.entries),t.layers.forEach((s,d)=>T(d===0?"Functions":"",s)),P.childElementCount||P.append(y("p",{class:"muted"},"Nothing here yet: add a main function or a service."));const U=((l=/name\s*=\s*"([^"]*)"/.exec(((j=e.find(s=>s.path==="Ballerina.toml"))==null?void 0:j.content)??""))==null?void 0:l[1])??"This project";i.append(c("pool",U,"this project",P));for(const s of D){const d=y("div",{class:"mv-lane-body mv-free"}),x=C(s);d.append(x),L.push([x,s.id]),i.append(c(`out ${s.kind}`,s.label,s.description?`${ne[s.kind].name} · ${s.description}`:ne[s.kind].name,d,ne[s.kind].icon))}!t.participants.length&&!t.entries.length&&a.classList.add("empty");const N=s=>i.querySelector(`[data-id="${CSS.escape(s)}"]`),q="http://www.w3.org/2000/svg",H=6,f=s=>{let d=`M${s[0][0]} ${s[0][1]}`;for(let k=1;k<s.length-1;k++){const[S,m]=s[k-1],[u,v]=s[k],[h,w]=s[k+1],_=Math.min(H,Math.hypot(u-S,v-m)/2),A=Math.min(H,Math.hypot(h-u,w-v)/2),he=u-Math.sign(u-S)*_,ge=v-Math.sign(v-m)*_,be=u+Math.sign(h-u)*A,at=v+Math.sign(w-v)*A;d+=`L${he} ${ge}Q${u} ${v} ${be} ${at}`}const[x,M]=s[s.length-1];return d+`L${x} ${M}`},b=()=>{if(!i.isConnected)return g.disconnect();const s=i.getBoundingClientRect(),d=m=>{const u=m.getBoundingClientRect();return{l:u.left-s.left,r:u.right-s.left,t:u.top-s.top,b:u.bottom-s.top,cx:u.left+u.width/2-s.left,cy:u.top+u.height/2-s.top}},x=new Map,M=(m,u)=>{const v=m.closest(".mv-col")??m,h=v.querySelector(".mv-col-title")??v,w=x.get(h)??0;x.set(h,w+1);const _=d(v);return u==="r"?_.r+14+w*9:_.l-14-w*9},k=t.flows.filter(m=>m.message).map(m=>{const u=m.from.startsWith("in:"),v=N(u?m.to:m.from);return{f:m,inward:u,node:v,x:v?M(v,u?"l":"r"):0}});for(const[m,u]of L){const v=k.find(w=>(w.inward?w.f.from:w.f.to)===u&&w.node),h=d(m.parentElement);m.style.left=`${Math.max(0,(v?v.x-(v.inward?m.offsetWidth/2:16):0)-h.l)}px`}r.setAttribute("width",String(i.scrollWidth)),r.setAttribute("height",String(i.scrollHeight)),r.innerHTML='<defs><marker id="mv-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#64748b"/></marker></defs>';const S=(m,u,v,h=0,w=0)=>{const _=document.createElementNS(q,"path");if(_.setAttribute("d",m),_.setAttribute("class",u),_.setAttribute("marker-end","url(#mv-arrow)"),r.appendChild(_),!v)return;const A=document.createElementNS(q,"text");A.setAttribute("x",String(h)),A.setAttribute("y",String(w)),A.setAttribute("class","mv-label"),A.textContent=v.length>34?v.slice(0,33)+"…":v,r.appendChild(A)};for(const{f:m,inward:u,node:v,x:h}of k){const w=N(u?m.from:m.to);if(!v||!w)continue;const _=d(v),A=d(w);if(u)S(f([[h,A.b],[h,_.cy],[_.l-2,_.cy]]),"mv-edge message",m.label,h+5,A.b+14);else{const he=w.closest(".mv-lane"),ge=d(he).t,be=h>=A.l+4&&h<=A.r-4?[[_.r,_.cy],[h,_.cy],[h,A.t-2]]:[[_.r,_.cy],[h,_.cy],[h,A.cy],[h<A.l?A.l-2:A.r+2,A.cy]];S(f(be),"mv-edge message",m.label,h+5,ge+14)}}for(const m of t.flows.filter(u=>!u.message)){const u=N(m.from),v=N(m.to);if(!u||!v)continue;const h=d(u),w=d(v),_=w.l>h.r?`M${h.r} ${h.cy}C${(h.r+w.l)/2} ${h.cy} ${(h.r+w.l)/2} ${w.cy} ${w.l-2} ${w.cy}`:`M${h.r} ${h.cy}C${h.r+40} ${h.cy} ${w.r+40} ${w.cy} ${w.r+2} ${w.cy}`;S(_,"mv-edge")}},g=new ResizeObserver(()=>requestAnimationFrame(b));return requestAnimationFrame(()=>{g.observe(i),b()}),a}function Rt(e){const n={};let t=!1;for(const a of e.split(`
`)){const i=a.trim();if(i.startsWith("["))t=i==="[package]";else if(t){const r=/^([\w-]+)\s*=\s*"([^"]*)"/.exec(i);r&&(n[r[1]]=r[2])}}return n}const Lt=[["function",/^(?:public\s+)?(?:isolated\s+)?function\s+(\w+)\s*(\([^)]*\))\s*(returns\s+[^{]+)?/,e=>[e[1],`${e[2]}${e[3]?" "+e[3].trim():""}`]],["service",/^(?:isolated\s+)?service\s+(?:([\w:]+)\s+)?([^\s{]*)\s*on\s+([^{]+)/,e=>[e[2]||"/",`on ${e[3].trim()}${e[1]?` (${e[1]})`:""}`]],["type",/^(?:public\s+)?type\s+(\w+)\s+([^;{]+)/,e=>[e[1],e[2].trim().split(/\s+/)[0]]],["listener",/^(?:public\s+)?listener\s+([\w:]+)\s+(\w+)/,e=>[e[2],e[1]]],["configurable",/^configurable\s+([\w:\[\]<>|?]+)\s+(\w+)/,e=>[e[2],e[1]]],["constant",/^(?:public\s+)?const\s+(?:([\w:]+)\s+)?(\w+)\s*=/,e=>[e[2],e[1]??""]],["variable",/^(?:public\s+)?(?:final\s+)?(?:isolated\s+)?([\w:\[\]<>|?]+)\s+(\w+)\s*=/,e=>[e[2],e[1]]]];function Pt(e){var i;const n=((i=e.find(r=>r.path==="Ballerina.toml"))==null?void 0:i.content)??"",t=new Set,a=[];for(const r of e.filter(c=>c.path.endsWith(".bal"))){let c=0;r.content.split(`
`).forEach((p,C)=>{var P,T;const G=c===0;if(c+=(((P=p.match(/{/g))==null?void 0:P.length)??0)-(((T=p.match(/}/g))==null?void 0:T.length)??0),!G)return;const D=p.trim(),L=/^import\s+([\w./]+)/.exec(D);if(L){t.add(L[1]);return}for(const[U,N,q]of Lt){const H=N.exec(D);if(!H)continue;const[f,b]=q(H);a.push({kind:U,name:f,detail:b,file:r.path,line:C+1});break}})}return{package:Rt(n),imports:[...t],declarations:a,files:e.map(r=>({path:r.path,lines:r.content.split(`
`).length}))}}const De="baltips.projects.v1";function ce(){try{const e=JSON.parse(localStorage.getItem(De)??"");return Array.isArray(e.projects)?e:{projects:[]}}catch{return{projects:[]}}}function He(e){try{localStorage.setItem(De,JSON.stringify(e))}catch{}}function Ee(){return ce().projects.sort((e,n)=>n.updated-e.updated)}const Tt=e=>ce().projects.find(n=>n.id===e);function Ae(e){const n=ce();e.updated=Date.now(),n.projects=[...n.projects.filter(t=>t.id!==e.id),e],He(n)}function Nt(e){const n=ce();n.projects=n.projects.filter(t=>t.id!==e),He(n)}function Ie(e,n,t){const a=Date.now(),i={id:`p${a.toString(36)}${Math.random().toString(36).slice(2,6)}`,name:e,example:t,files:n,created:a,updated:a};return Ae(i),i}let ye="";function Wt(e){const n=e.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")||"project";return[{path:"Ballerina.toml",content:`[package]
org = "me"
name = "${/^[a-z]/.test(n)?n:"p_"+n}"
version = "0.1.0"
distribution = "nbalc-preview${ye?"-"+ye:""}"
`},{path:"main.bal",content:`import ballerina/io;

public function main() {
    io:println("Hello from my project");
}
`}]}const o=(e,n={},...t)=>{const a=document.createElement(e);for(const[i,r]of Object.entries(n))a.setAttribute(i,r);return a.append(...t),a},W=(e,n="btn",t="")=>o("button",{class:n,type:"button",...t?{title:t}:{}},e),Q=e=>e.endsWith(".bal"),Dt=(e,n)=>e.length===n.length&&e.every((t,a)=>t.path===n[a].path&&t.content===n[a].content),Ce=o("span",{class:"project-title"}),Fe=o("span",{class:"state","aria-live":"polite"}),je=W("Project map","btn","The project at a glance: who calls it, its entry points and functions, and whom it calls; each goes to its code"),Be=W("Examples","btn","Load an example"),qe=W("+ New project"),ae=W("▶ Run","btn primary","Run main (Ctrl/Cmd+Enter)"),Ke=o("nav",{class:"files","aria-label":"Files"}),ze=W("+ File","btn small"),Qe=W("Rename","btn small"),Je=W("Delete","btn small danger"),Ue=o("nav",{class:"list","aria-label":"My projects"}),ke=o("div",{class:"pane-head"}),V=o("div",{class:"pane-body"}),Ht=o("section",{class:"side-pane"},ke,V),Ve=o("div",{class:"pane-head"}),xe=o("div",{class:"editor"}),It=o("section",{class:"code-pane"},Ve,xe),Me=o("div",{class:"split"},It,Ht),ie=o("div",{class:"pane-head"}),z=o("pre",{class:"out","aria-live":"polite"}),Ye=o("section",{class:"output"},ie,z),Ge=o("div",{class:"pane-head"}),Xe=o("div",{class:"pane-body"}),Ze=o("section",{class:"map-pane",hidden:""},Ge,Xe),pe=o("input",{type:"search",placeholder:"Search examples","aria-label":"Search examples"}),K=o("nav",{class:"list","aria-label":"Examples"}),X=o("aside",{class:"drawer",hidden:""},o("div",{class:"pane-head"},o("span",{},"Examples"),o("span",{class:"grow"}),oe(()=>fe(!1),"Close the examples")),o("div",{class:"drawer-body"},o("p",{class:"empty"},"Opening an example starts a new project from it."),pe,K));function oe(e,n){const t=o("button",{class:"x",type:"button","aria-label":n,title:n},"×");return t.onclick=e,t}document.getElementById("app").append(o("header",{class:"top"},o("a",{class:"brand",href:"#/",title:"bal.tips: Ballerina by example"},"bal",o("span",{},".tips")),Ce,Fe,o("div",{class:"grow"}),je,Be,qe,ae),o("div",{class:"work"},o("aside",{class:"explorer"},o("div",{class:"section-head"},o("h2",{},"Project"),o("span",{class:"grow"}),ze),Ke,o("div",{class:"actions"},Qe,Je),o("div",{class:"section-head"},o("h2",{},"My projects")),Ue),o("main",{class:"center"},Me,Ze,Ye),X));let E=null,O=[],R="",$=null,ee=!1,B=null;function et(e){const n=new Set(Ee().map(a=>a.name));let t=e;for(let a=2;n.has(t);a++)t=`${e} (${a})`;return t}function Oe(e){return Ie(et(e.title),e.files.map(n=>({...n})),e.id)}function Ft(){const[,e,n]=location.hash.split("/");let t=e==="project"?Tt(n??""):void 0;if(!t&&e==="example"){const i=We(n??"");i&&(t=Oe(i))}t??(t=Ee()[0]??Oe(le[0]));const a=`#/project/${t.id}`;return location.hash!==a&&history.replaceState(null,"",a),t}const I=()=>O.filter(e=>Q(e.path)),J=()=>O.find(e=>e.path==="README.md");function de(e){e=[...e].sort(_e),!(!E||Dt(e,O))&&(O=e,E.files=e,Ae(E),F())}function qt(e){de([...O.filter(n=>!Q(n.path)),...e])}function Kt(e,n){de(O.map(t=>t.path===e?{...t,content:n}:t))}function ue(){if(!E)return;const e=E.example?We(E.example):void 0;Ce.textContent=E.name,Fe.textContent=e?`Saved in this browser · from the example ${e.title}`:"Saved in this browser",document.title=`${E.name} · bal.tips`,je.classList.toggle("on",ee)}function F(){Ke.replaceChildren(...O.map(t=>{const a=Q(t.path)?t.path===R:t.path==="README.md"&&($==null?void 0:$.kind)==="readme"||($==null?void 0:$.kind)==="file"&&$.path===t.path,i=o("button",{type:"button",class:`file ${t.path.split(".").pop()}`,"data-path":t.path,...a?{"aria-current":"true"}:{}},o("span",{class:"icon"}),o("span",{class:"name"},t.path));if(i.onclick=()=>re(t.path),t.path!=="Ballerina.toml"&&!(Q(t.path)&&I().length===1)){const r=oe(()=>Pe(t.path),`Delete ${t.path}`);r.onclick=c=>{c.stopPropagation(),Pe(t.path)},i.append(r)}return i}));const e=(E==null?void 0:E.id)??null,n=Ee();Ue.replaceChildren(...n.map(t=>{const a=o("a",{href:`#/project/${t.id}`},t.name);return t.id===e&&a.setAttribute("aria-current","page"),a}))}function te(){Ve.replaceChildren(o("span",{class:"file-name"},R))}function me(){var e;if(Me.classList.toggle("single",!$),!!$)if(V.className="pane-body",$.kind==="readme"){const n=J(),t=$,a=W(t.editing?"Preview":"Edit","btn small");a.onclick=()=>{$={kind:"readme",editing:!t.editing},me()},ke.replaceChildren(o("span",{class:"file-name"},"README.md"),o("span",{class:"grow"}),a,oe(()=>Z(null),"Close")),t.editing?V.replaceChildren(Re("README.md",(n==null?void 0:n.content)??"")):(V.classList.add("doc"),V.innerHTML=kt((n==null?void 0:n.content)??""))}else{const n=$.path;ke.replaceChildren(o("span",{class:"file-name"},n),o("span",{class:"grow"}),oe(()=>Z(null),"Close")),V.replaceChildren(Re(n,((e=O.find(t=>t.path===n))==null?void 0:e.content)??""))}}function Re(e,n){const t=o("textarea",{class:"text",spellcheck:e.endsWith(".md")?"true":"false","aria-label":e});return t.value=n,t.oninput=()=>Kt(e,t.value),t}function Le(e,n){if(ee&&Y(!1),!Q(e))return re(e);e!==R&&(R=e,te(),F()),B==null||B.goTo(e,n)}function zt(){const e=W("Back to the code","btn small");e.onclick=()=>Y(!1),Ge.replaceChildren(o("span",{class:"file-name"},"Project map"),o("span",{class:"muted"},"who calls it, what runs, whom it calls"),o("span",{class:"grow"}),e);const n=Pt(O),t=o("div",{class:"doc mv-info"}),a=Object.entries(n.package);t.append(o("h3",{},"Package")),t.append(a.length?o("dl",{},...a.flatMap(([c,p])=>[o("dt",{},c),o("dd",{},c==="distribution"&&p.startsWith("nbalc-preview")?`${p} (the native Ballerina compiler, preview)`:p)])):o("p",{class:"muted"},"No Ballerina.toml."));const i=n.declarations.filter(c=>c.kind==="type"||c.kind==="configurable"||c.kind==="constant");if(i.length){t.append(o("h3",{},"Types and values"));const c=o("div",{class:"mv-types"});for(const p of i){const C=o("button",{type:"button",class:"mv-type",title:`${p.file}:${p.line}`},o("span",{class:"mv-name"},p.name),o("span",{class:"mv-detail"},`${p.kind} ${p.detail}`.trim()));C.onclick=()=>Le(p.file,p.line),c.append(C)}t.append(c)}const r=J();if(r){const c=o("a",{href:"#"},"README.md");c.onclick=p=>{p.preventDefault(),Y(!1),Z({kind:"readme",editing:!1})},t.prepend(o("p",{class:"muted"},Ne(r.content)??""," · ",c))}Xe.replaceChildren(Ot(O,Le),t)}function Y(e){ee=e,Ze.hidden=!e,Me.hidden=Ye.hidden=e,e&&zt(),ue()}function tt(){const e=pe.value.trim().toLowerCase();K.replaceChildren();for(const n of Et()){const t=le.filter(a=>a.category===n&&(!e||`${a.title} ${a.summary}`.toLowerCase().includes(e)));if(t.length){K.append(o("h2",{},n));for(const a of t){const i=o("a",{href:`#/example/${a.id}`},o("span",{class:"title"},a.title),o("span",{class:"summary"},a.summary));K.append(i)}}}K.childElementCount||K.append(o("p",{class:"empty"},"No example matches."))}function Qt(){var n;const e=$e(((n=J())==null?void 0:n.content)??"");ie.replaceChildren(o("span",{},e?"Expected output":"Output")),z.className="out",z.textContent=e??"Press Run to run main."}function Z(e){$=e,me(),F(),ue()}function re(e){ee&&Y(!1),Q(e)?(e!==R&&(R=e,B==null||B.setFiles(I(),e),te()),F()):Z(e==="README.md"?{kind:"readme",editing:!1}:{kind:"file",path:e})}function Pe(e){var n;confirm(`Delete ${e}?`)&&(de(O.filter(t=>t.path!==e)),e===R&&(R=((n=I()[0])==null?void 0:n.path)??"",B==null||B.setFiles(I(),R),te()),(($==null?void 0:$.kind)==="readme"&&e==="README.md"||($==null?void 0:$.kind)==="file"&&$.path===e)&&($=J()?{kind:"readme",editing:!1}:null),me(),F())}function nt(){var n;E=Ft(),O=[...E.files].sort(_e);const e=I();R=((n=e.find(t=>t.path==="main.bal")??e.find(t=>t.path==="service.bal")??e[0])==null?void 0:n.path)??"",$=J()?{kind:"readme",editing:!1}:null,B==null||B.setFiles(e,R),localStorage.setItem("baltips.last",location.hash),ue(),F(),te(),me(),tt(),Qt(),Y(!J())}function fe(e=X.hidden){X.hidden=!e,Be.classList.toggle("on",e),e&&pe.focus()}async function st(){var a;if(!B)return;ae.disabled=!0,ie.replaceChildren(o("span",{},"Output")),z.className="out running",z.textContent="Compiling and running…";const e=await B.run(),n=e.loadError??(e.error?`${e.output}${e.output?`
`:""}error: ${e.error}`:e.output||"(no output)");z.className=e.error||e.loadError?"out failed":"out",z.textContent=n;const t=$e(((a=J())==null?void 0:a.content)??"");t!==void 0&&!e.error&&!e.loadError&&ie.append(o("span",{class:t.trim()===e.output.trim()?"match":"differs"},t.trim()===e.output.trim()?"as expected":"differs from the README")),ae.disabled=!1}ae.onclick=()=>void st();document.addEventListener("keydown",e=>{e.key==="Enter"&&(e.metaKey||e.ctrlKey)?(e.preventDefault(),st()):e.key==="Escape"&&!X.hidden&&X.contains(document.activeElement)&&fe(!1)});je.onclick=()=>Y(!ee);Be.onclick=()=>fe();K.onclick=e=>{e.target.closest("a")&&matchMedia("(max-width: 1100px)").matches&&fe(!1)};qe.onclick=()=>{var t;const e=(t=prompt("Name of the new project","My project"))==null?void 0:t.trim();if(!e)return;const n=Ie(et(e),Wt(e));location.hash=`#/project/${n.id}`};Qe.onclick=()=>{var n;if(!E)return;const e=(n=prompt("New name",E.name))==null?void 0:n.trim();e&&(E.name=e,Ae(E),ue(),F())};Je.onclick=()=>{!E||!confirm(`Delete ${E.name}? It cannot be brought back.`)||(Nt(E.id),location.hash="#/")};ze.onclick=()=>{var t;const e=(t=prompt("File name (a .bal file, README.md, …)",I().length?"utils.bal":"main.bal"))==null?void 0:t.trim();if(!e)return;if(!/^[\w.-]+$/.test(e))return alert("A file name has letters, digits, _, - and dots.");if(O.some(a=>a.path===e))return re(e);const n=e==="README.md"?`# ${Ce.textContent}

`:"";de([...O,{path:e,content:n}]),Q(e)?(R=e,B==null||B.setFiles(I(),e),te(),F()):re(e)};pe.oninput=tt;window.addEventListener("hashchange",nt);if(!location.hash||location.hash==="#/"){const e=localStorage.getItem("baltips.last");e!=null&&e.startsWith("#/project/")&&history.replaceState(null,"",e)}nt();const se=new URL("./nbalc/",document.baseURI).href;fetch(se+"VERSION").then(e=>e.ok?e.text():"").then(e=>ye=e.trim().replace(/-dirty$/,""),()=>{});import(se+"nbalc-editor.js").then(e=>{var a;const n=se+"nb-engine/",t=(a=e.createWorkerAgentHost)==null?void 0:a.call(e,{worker:se+"nbalc-agent-worker.js",engineBase:n,model:{webllm:"Qwen3.5-2B-q4f16_1-MLC"}});B=e.mountEditor(xe,{files:I(),active:R,engineBase:n,onChange:qt,agent:t})},()=>{xe.append(o("p",{class:"empty"},"The editor did not load (run `npm run sync` to copy it from nbalc)."))});
