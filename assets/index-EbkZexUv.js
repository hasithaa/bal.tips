(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const x of s.addedNodes)x.tagName==="LINK"&&x.rel==="modulepreload"&&i(x)}).observe(document,{childList:!0,subtree:!0});function r(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=r(n);fetch(n.href,s)}})();const F="Hello World",J="Basics",W=1,q="A program that prints a line.",U=["A Ballerina program starts at `main`, a public function of the module. `io:println` from the `ballerina/io` module prints its arguments and a new line.","Press **Run** to run it here, in your browser. Change it as you like: your copy is kept in this browser, and **Reset** brings back the example.","Try the editor: on the `io:println` line, press **+** after the statement to add another one, and move through the list to see each one shadowed in the code before it is written."],V="Hello, World!",z={title:F,category:J,order:W,summary:q,notes:U,output:V},G="If / else",Q="Basics",X=3,Z="Run a block only when a condition holds.",ee=["`if` takes a `boolean` condition and runs its block when the condition is `true`. There are no parentheses around the condition, and the braces are always needed.","`else` gives the block to run when the condition is `false`, and `else if` checks the next condition. Only the first block whose condition holds runs.","Try the editor: press **+** after `int temperature = 28;` and choose **if**. It writes `if true {` with `true` selected and the helper open for a `boolean`: type a condition such as `temperature > 25` and it replaces `true`."],te=`It is warm.
No coat needed.
Pleasant`,ne={title:G,category:Q,order:X,summary:Z,notes:ee,output:te},oe="Variables and types",ae="Basics",re=2,ie="Name a value and say what type it is.",se=["A variable is declared with its type, its name and a starting value: `int count = 3;`. The type says which values it can hold: `int`, `float` and `decimal` for numbers, `string` for text, `boolean` for `true` or `false`.","A variable can be assigned a new value of the same type. Declared `final`, it keeps its first value. A list's type names its members' type (`int[]`), and so does a map's (`map<string>`).","Try the editor: press **+** after a statement and choose **variable**. Pick a type with ↑↓ and type a name: the shadow shows the declaration, and Enter writes it with its starting value selected, ready to replace. Ballerina reports a variable that is never used as an error, so use it in the next line."],le=`Ballerina has 3 items at 19.99 each.
ratio: 0.75, done: false
count: 4, done: true
Hello, Ballerina
3 scores; the first is 90
Tokyo`,ce={title:oe,category:ae,order:re,summary:ie,notes:se,output:le},pe=`import ballerina/io;

public function main() {
    io:println("Hello, World!");
}
`,de=`import ballerina/io;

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
`,ue=`import ballerina/io;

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
`,me=Object.assign({"../examples/hello-world/example.json":z,"../examples/if-else/example.json":ne,"../examples/variables/example.json":ce}),fe=Object.assign({"../examples/hello-world/main.bal":pe,"../examples/if-else/main.bal":de,"../examples/variables/main.bal":ue}),O=e=>e.split("/").at(-2)??"",y=Object.entries(me).map(([e,t])=>{const r=O(e),i=Object.entries(fe).filter(([n])=>O(n)===r).map(([n,s])=>({path:n.split("/").at(-1)??"main.bal",content:s})).sort((n,s)=>n.path==="main.bal"?-1:s.path==="main.bal"?1:n.path.localeCompare(s.path));return{...t,id:r,files:i}}).sort((e,t)=>e.order-t.order||e.title.localeCompare(t.title));function he(){return[...new Set(y.map(e=>e.category))]}const A=e=>y.find(t=>t.id===e),E="baltips.projects.v1";function u(){try{const e=JSON.parse(localStorage.getItem(E)??"");return Array.isArray(e.projects)?e:{projects:[]}}catch{return{projects:[]}}}function L(e){try{localStorage.setItem(E,JSON.stringify(e))}catch{}}function be(){return u().projects.sort((e,t)=>t.updated-e.updated)}const ye=e=>u().projects.find(t=>t.id===e),m=e=>u().projects.find(t=>t.example===e);function f(e){const t=u();e.updated=Date.now(),t.projects=[...t.projects.filter(r=>r.id!==e.id),e],L(t)}function I(e){const t=u();t.projects=t.projects.filter(r=>r.id!==e),L(t)}function P(e,t,r){const i=Date.now(),n={id:`p${i.toString(36)}${Math.random().toString(36).slice(2,6)}`,name:e,example:r,files:t,created:i,updated:i};return f(n),n}const ge=[{path:"main.bal",content:`import ballerina/io;

public function main() {
    io:println("Hello from my project");
}
`}],o=(e,t={},...r)=>{const i=document.createElement(e);for(const[n,s]of Object.entries(t))i.setAttribute(n,s);return i.append(...r),i};function xe(e){const t=document.createDocumentFragment(),r=/`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;let i=0;for(const n of e.matchAll(r))t.append(e.slice(i,n.index)),n[1]?t.append(o("code",{},n[1])):n[2]?t.append(o("strong",{},n[2])):t.append(o("a",{href:n[4],target:"_blank",rel:"noopener"},n[3])),i=(n.index??0)+n[0].length;return t.append(e.slice(i)),t}const ve=(e,t)=>e.length===t.length&&e.every((r,i)=>r.path===t[i].path&&r.content===t[i].content),k=o("input",{type:"search",placeholder:"Search examples","aria-label":"Search examples"}),c=o("nav",{class:"list","aria-label":"Examples"}),v=o("nav",{class:"list","aria-label":"My projects"}),S=o("div",{class:"crumb"}),j=o("h1"),T=o("p",{class:"summary"}),R=o("div",{class:"notes"}),H=o("span",{class:"state","aria-live":"polite"}),h=o("button",{class:"btn primary",type:"button",title:"Run main (Ctrl/Cmd+Enter)"},"▶ Run"),_=o("button",{class:"btn",type:"button"},"Reset to example"),$=o("button",{class:"btn",type:"button"},"Rename"),C=o("button",{class:"btn danger",type:"button"},"Delete"),w=o("div",{class:"editor"}),b=o("div",{class:"out-head"},"Output"),l=o("pre",{class:"out","aria-live":"polite"}),D=o("button",{class:"btn",type:"button"},"+ New project");document.getElementById("app").append(o("header",{class:"top"},o("a",{class:"brand",href:"#/"},"bal",o("span",{},".tips")),o("span",{class:"tag"},"Ballerina by example, in a live editor"),o("div",{class:"grow"}),D),o("div",{class:"layout"},o("aside",{class:"side"},k,c,o("h2",{},"My projects"),v),o("main",{class:"main"},o("section",{class:"intro"},S,j,T,R),o("div",{class:"bar"},H,o("div",{class:"grow"}),_,$,C,h),w,o("section",{class:"output"},b,l))));let a=null,d=[],p=null;function je(){const[,e,t]=location.hash.split("/");if(e==="project"){const r=ye(t??"");if(r)return{kind:"project",project:r}}return{kind:"example",example:A(t??"")??y[0]}}function we(e){var t;return e.kind==="project"?e.project.files:((t=m(e.example.id))==null?void 0:t.files)??e.example.files}function ke(e){if(!(!a||ve(e,d))){if(d=e,a.kind==="project")a.project.files=e,f(a.project);else{const t=m(a.example.id);t?(t.files=e,f(t)):P(a.example.title,e,a.example.id)}M(),B(),K()}}function M(){if(!a)return;const e=a,t=e.kind==="example"?m(e.example.id):null;H.textContent=e.kind==="project"?"Your project · saved in this browser":t?"Your copy · saved in this browser":"The example · edits make your own copy",_.hidden=!(e.kind==="example"&&t),$.hidden=C.hidden=e.kind!=="project"}function _e(e){b.textContent="Output",l.className="out",l.textContent=e!=null&&e.output?e.output:"Press Run to run main.",e!=null&&e.output&&(b.textContent="Expected output")}function g(){a=je();const e=a,t=e.kind==="example"?e.example:e.project.example?A(e.project.example):void 0;S.textContent=e.kind==="example"?e.example.category:"My project",j.textContent=e.kind==="example"?e.example.title:e.project.name,T.textContent=e.kind==="example"?e.example.summary:t?`From the example ${t.title}.`:"",R.replaceChildren(...e.kind==="example"?e.example.notes.map(r=>o("p",{},xe(r))):[]),document.title=`${j.textContent} · bal.tips`,d=we(e),p==null||p.setFiles(d),_e(e.kind==="example"?e.example:void 0),M(),B(),K()}function B(){const e=k.value.trim().toLowerCase(),t=(a==null?void 0:a.kind)==="example"?a.example.id:null;c.replaceChildren();for(const r of he()){const i=y.filter(n=>n.category===r&&(!e||`${n.title} ${n.summary}`.toLowerCase().includes(e)));if(i.length){c.append(o("h2",{},r));for(const n of i){const s=o("a",{href:`#/example/${n.id}`,title:n.summary},n.title);n.id===t&&s.setAttribute("aria-current","page"),m(n.id)&&s.append(o("span",{class:"dot",title:"You changed it"})),c.append(s)}}}c.childElementCount||c.append(o("p",{class:"empty"},"No example matches."))}function K(){const e=(a==null?void 0:a.kind)==="project"?a.project.id:null,t=be().filter(r=>!r.example);v.replaceChildren(...t.map(r=>{const i=o("a",{href:`#/project/${r.id}`},r.name);return r.id===e&&i.setAttribute("aria-current","page"),i})),t.length||v.append(o("p",{class:"empty"},"New project starts one; changed examples are marked •."))}async function Y(){if(!p)return;h.disabled=!0,b.textContent="Output",l.className="out running",l.textContent="Compiling and running…";const e=await p.run();l.className=e.error||e.loadError?"out failed":"out",l.textContent=e.loadError??(e.error?`${e.output}${e.output?`
`:""}error: ${e.error}`:e.output||"(no output)"),h.disabled=!1}h.onclick=()=>void Y();document.addEventListener("keydown",e=>{e.key==="Enter"&&(e.metaKey||e.ctrlKey)&&(e.preventDefault(),Y())});_.onclick=()=>{if((a==null?void 0:a.kind)!=="example")return;const e=m(a.example.id);e&&confirm(`Put back the example ${a.example.title}? Your changes to it are lost.`)&&(I(e.id),g())};D.onclick=()=>{var r;const e=(r=prompt("Name of the new project","My project"))==null?void 0:r.trim();if(!e)return;const t=P(e,structuredClone(ge));location.hash=`#/project/${t.id}`};$.onclick=()=>{var t;if((a==null?void 0:a.kind)!=="project")return;const e=(t=prompt("New name",a.project.name))==null?void 0:t.trim();e&&(a.project.name=e,f(a.project),g())};C.onclick=()=>{(a==null?void 0:a.kind)!=="project"||!confirm(`Delete ${a.project.name}? It cannot be brought back.`)||(I(a.project.id),location.hash="#/")};k.oninput=B;window.addEventListener("hashchange",g);g();const N=new URL("./nbalc/",document.baseURI).href;import(N+"nbalc-editor.js").then(e=>{p=e.mountEditor(w,{files:d,engineBase:N+"nb-engine/",onChange:ke})},()=>{w.append(o("p",{class:"empty"},"The editor did not load (run `npm run sync` to copy it from nbalc)."))});
