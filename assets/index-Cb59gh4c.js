(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const v of s.addedNodes)v.tagName==="LINK"&&v.rel==="modulepreload"&&r(v)}).observe(document,{childList:!0,subtree:!0});function i(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(n){if(n.ep)return;n.ep=!0;const s=i(n);fetch(n.href,s)}})();const F="Hello World",J="Basics",U=1,W="A program that prints a line.",q=["A Ballerina program starts at `main`, a public function of the module. `io:println` from the `ballerina/io` module prints its arguments and a new line.","Press **Run** to run it here, in your browser. Change it as you like: your copy is kept in this browser, and **Reset** brings back the example.","Try the editor: on the `io:println` line, press **+** after the statement to add another one, and move through the list to see each one shadowed in the code before it is written."],V="Hello, World!",z={title:F,category:J,order:U,summary:W,notes:q,output:V},G="If / else",Q="Basics",X=3,Z="Run a block only when a condition holds.",ee=["`if` takes a `boolean` condition and runs its block when the condition is `true`. There are no parentheses around the condition, and the braces are always needed.","`else` gives the block to run when the condition is `false`, and `else if` checks the next condition. Only the first block whose condition holds runs.","Try the editor: press **+** after `int temperature = 28;` and choose **if**. It writes `if true {` with `true` selected and the helper open for a `boolean`: type a condition such as `temperature > 25` and it replaces `true`."],te=`It is warm.
No coat needed.
Pleasant`,ne={title:G,category:Q,order:X,summary:Z,notes:ee,output:te},oe="Loops",ae="Basics",ie=4,re="Repeat a block with foreach and while.",se=["`foreach` runs its block once for each member of a list, a map's values, a string's characters or a range. The loop variable has a type, here `string` and `int`.","`a ..< b` is the range from `a` up to but not including `b`; `a ... b` includes `b`.","`while` checks its `boolean` condition before each round and stops when it is `false`.","`continue` skips the rest of the block and starts the next round; `break` leaves the loop.","Try the editor: press **+** and choose **foreach**. It writes `foreach int item in [1, 2, 3] {` with the list selected and the helper open for an `int[]`: type `0 ..< 5` or the name of a list to loop over it instead. Until the block uses `item`, Ballerina reports it as an unused variable."],le=`apple
banana
cherry
sum: 6
n: 81
odd: 1
odd: 3
odd: 5
odd: 7`,ce={title:oe,category:ae,order:ie,summary:re,notes:se,output:le},pe="Variables and types",de="Basics",ue=2,me="Name a value and say what type it is.",he=["A variable is declared with its type, its name and a starting value: `int count = 3;`. The type says which values it can hold: `int`, `float` and `decimal` for numbers, `string` for text, `boolean` for `true` or `false`.","A variable can be assigned a new value of the same type. Declared `final`, it keeps its first value. A list's type names its members' type (`int[]`), and so does a map's (`map<string>`).","Try the editor: press **+** after a statement and choose **variable**. Pick a type with ↑↓ and type a name: the shadow shows the declaration, and Enter writes it with its starting value selected, ready to replace. Ballerina reports a variable that is never used as an error, so use it in the next line."],fe=`Ballerina has 3 items at 19.99 each.
ratio: 0.75, done: false
count: 4, done: true
Hello, Ballerina
3 scores; the first is 90
Tokyo`,be={title:pe,category:de,order:ue,summary:me,notes:he,output:fe},ye=`import ballerina/io;

public function main() {
    io:println("Hello, World!");
}
`,ge=`import ballerina/io;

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
`,ve=`import ballerina/io;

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
`,xe=`import ballerina/io;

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
`,we=Object.assign({"../examples/hello-world/example.json":z,"../examples/if-else/example.json":ne,"../examples/loops/example.json":ce,"../examples/variables/example.json":be}),ke=Object.assign({"../examples/hello-world/main.bal":ye,"../examples/if-else/main.bal":ge,"../examples/loops/main.bal":ve,"../examples/variables/main.bal":xe}),O=e=>e.split("/").at(-2)??"",y=Object.entries(we).map(([e,t])=>{const i=O(e),r=Object.entries(ke).filter(([n])=>O(n)===i).map(([n,s])=>({path:n.split("/").at(-1)??"main.bal",content:s})).sort((n,s)=>n.path==="main.bal"?-1:s.path==="main.bal"?1:n.path.localeCompare(s.path));return{...t,id:i,files:r}}).sort((e,t)=>e.order-t.order||e.title.localeCompare(t.title));function je(){return[...new Set(y.map(e=>e.category))]}const A=e=>y.find(t=>t.id===e),E="baltips.projects.v1";function u(){try{const e=JSON.parse(localStorage.getItem(E)??"");return Array.isArray(e.projects)?e:{projects:[]}}catch{return{projects:[]}}}function L(e){try{localStorage.setItem(E,JSON.stringify(e))}catch{}}function _e(){return u().projects.sort((e,t)=>t.updated-e.updated)}const $e=e=>u().projects.find(t=>t.id===e),m=e=>u().projects.find(t=>t.example===e);function h(e){const t=u();e.updated=Date.now(),t.projects=[...t.projects.filter(i=>i.id!==e.id),e],L(t)}function I(e){const t=u();t.projects=t.projects.filter(i=>i.id!==e),L(t)}function T(e,t,i){const r=Date.now(),n={id:`p${r.toString(36)}${Math.random().toString(36).slice(2,6)}`,name:e,example:i,files:t,created:r,updated:r};return h(n),n}const Ce=[{path:"main.bal",content:`import ballerina/io;

public function main() {
    io:println("Hello from my project");
}
`}],o=(e,t={},...i)=>{const r=document.createElement(e);for(const[n,s]of Object.entries(t))r.setAttribute(n,s);return r.append(...i),r};function Be(e){const t=document.createDocumentFragment(),i=/`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;let r=0;for(const n of e.matchAll(i))t.append(e.slice(r,n.index)),n[1]?t.append(o("code",{},n[1])):n[2]?t.append(o("strong",{},n[2])):t.append(o("a",{href:n[4],target:"_blank",rel:"noopener"},n[3])),r=(n.index??0)+n[0].length;return t.append(e.slice(r)),t}const Oe=(e,t)=>e.length===t.length&&e.every((i,r)=>i.path===t[r].path&&i.content===t[r].content),j=o("input",{type:"search",placeholder:"Search examples","aria-label":"Search examples"}),c=o("nav",{class:"list","aria-label":"Examples"}),x=o("nav",{class:"list","aria-label":"My projects"}),P=o("div",{class:"crumb"}),w=o("h1"),R=o("p",{class:"summary"}),S=o("div",{class:"notes"}),H=o("span",{class:"state","aria-live":"polite"}),f=o("button",{class:"btn primary",type:"button",title:"Run main (Ctrl/Cmd+Enter)"},"▶ Run"),_=o("button",{class:"btn",type:"button"},"Reset to example"),$=o("button",{class:"btn",type:"button"},"Rename"),C=o("button",{class:"btn danger",type:"button"},"Delete"),k=o("div",{class:"editor"}),b=o("div",{class:"out-head"},"Output"),l=o("pre",{class:"out","aria-live":"polite"}),D=o("button",{class:"btn",type:"button"},"+ New project");document.getElementById("app").append(o("header",{class:"top"},o("a",{class:"brand",href:"#/"},"bal",o("span",{},".tips")),o("span",{class:"tag"},"Ballerina by example, in a live editor"),o("div",{class:"grow"}),D),o("div",{class:"layout"},o("aside",{class:"side"},j,c,o("h2",{},"My projects"),x),o("main",{class:"main"},o("section",{class:"intro"},P,w,R,S),o("div",{class:"bar"},H,o("div",{class:"grow"}),_,$,C,f),k,o("section",{class:"output"},b,l))));let a=null,d=[],p=null;function Ne(){const[,e,t]=location.hash.split("/");if(e==="project"){const i=$e(t??"");if(i)return{kind:"project",project:i}}return{kind:"example",example:A(t??"")??y[0]}}function Ae(e){var t;return e.kind==="project"?e.project.files:((t=m(e.example.id))==null?void 0:t.files)??e.example.files}function Ee(e){if(!(!a||Oe(e,d))){if(d=e,a.kind==="project")a.project.files=e,h(a.project);else{const t=m(a.example.id);t?(t.files=e,h(t)):T(a.example.title,e,a.example.id)}M(),B(),K()}}function M(){if(!a)return;const e=a,t=e.kind==="example"?m(e.example.id):null;H.textContent=e.kind==="project"?"Your project · saved in this browser":t?"Your copy · saved in this browser":"The example · edits make your own copy",_.hidden=!(e.kind==="example"&&t),$.hidden=C.hidden=e.kind!=="project"}function Le(e){b.textContent="Output",l.className="out",l.textContent=e!=null&&e.output?e.output:"Press Run to run main.",e!=null&&e.output&&(b.textContent="Expected output")}function g(){a=Ne();const e=a,t=e.kind==="example"?e.example:e.project.example?A(e.project.example):void 0;P.textContent=e.kind==="example"?e.example.category:"My project",w.textContent=e.kind==="example"?e.example.title:e.project.name,R.textContent=e.kind==="example"?e.example.summary:t?`From the example ${t.title}.`:"",S.replaceChildren(...e.kind==="example"?e.example.notes.map(i=>o("p",{},Be(i))):[]),document.title=`${w.textContent} · bal.tips`,d=Ae(e),p==null||p.setFiles(d),Le(e.kind==="example"?e.example:void 0),M(),B(),K()}function B(){const e=j.value.trim().toLowerCase(),t=(a==null?void 0:a.kind)==="example"?a.example.id:null;c.replaceChildren();for(const i of je()){const r=y.filter(n=>n.category===i&&(!e||`${n.title} ${n.summary}`.toLowerCase().includes(e)));if(r.length){c.append(o("h2",{},i));for(const n of r){const s=o("a",{href:`#/example/${n.id}`,title:n.summary},n.title);n.id===t&&s.setAttribute("aria-current","page"),m(n.id)&&s.append(o("span",{class:"dot",title:"You changed it"})),c.append(s)}}}c.childElementCount||c.append(o("p",{class:"empty"},"No example matches."))}function K(){const e=(a==null?void 0:a.kind)==="project"?a.project.id:null,t=_e().filter(i=>!i.example);x.replaceChildren(...t.map(i=>{const r=o("a",{href:`#/project/${i.id}`},i.name);return i.id===e&&r.setAttribute("aria-current","page"),r})),t.length||x.append(o("p",{class:"empty"},"New project starts one; changed examples are marked •."))}async function Y(){if(!p)return;f.disabled=!0,b.textContent="Output",l.className="out running",l.textContent="Compiling and running…";const e=await p.run();l.className=e.error||e.loadError?"out failed":"out",l.textContent=e.loadError??(e.error?`${e.output}${e.output?`
`:""}error: ${e.error}`:e.output||"(no output)"),f.disabled=!1}f.onclick=()=>void Y();document.addEventListener("keydown",e=>{e.key==="Enter"&&(e.metaKey||e.ctrlKey)&&(e.preventDefault(),Y())});_.onclick=()=>{if((a==null?void 0:a.kind)!=="example")return;const e=m(a.example.id);e&&confirm(`Put back the example ${a.example.title}? Your changes to it are lost.`)&&(I(e.id),g())};D.onclick=()=>{var i;const e=(i=prompt("Name of the new project","My project"))==null?void 0:i.trim();if(!e)return;const t=T(e,structuredClone(Ce));location.hash=`#/project/${t.id}`};$.onclick=()=>{var t;if((a==null?void 0:a.kind)!=="project")return;const e=(t=prompt("New name",a.project.name))==null?void 0:t.trim();e&&(a.project.name=e,h(a.project),g())};C.onclick=()=>{(a==null?void 0:a.kind)!=="project"||!confirm(`Delete ${a.project.name}? It cannot be brought back.`)||(I(a.project.id),location.hash="#/")};j.oninput=B;window.addEventListener("hashchange",g);g();const N=new URL("./nbalc/",document.baseURI).href;import(N+"nbalc-editor.js").then(e=>{p=e.mountEditor(k,{files:d,engineBase:N+"nb-engine/",onChange:Ee})},()=>{k.append(o("p",{class:"empty"},"The editor did not load (run `npm run sync` to copy it from nbalc)."))});
