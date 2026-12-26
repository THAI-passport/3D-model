var rt=(i,t=document)=>t.querySelector(i),fn=(i,t=document)=>[...t.querySelectorAll(i)];function y(i,t,...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t||{}))r===!1||r==null||(s==="class"?n.className=r:s.startsWith("on")&&typeof r=="function"?n.addEventListener(s.slice(2),r):s==="style"&&typeof r=="object"?Object.assign(n.style,r):n.setAttribute(s,r===!0?"":r));for(let s of e.flat(1/0))s!=null&&s!==!1&&n.append(s.nodeType?s:document.createTextNode(String(s)));return n}var kt=(i,t=1)=>i==null||Number.isNaN(+i)?"\u2013":Number(i).toFixed(t);function bt(i){let t=ld[i]||ld.dot,e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true"),e.classList.add("ic");for(let n of bg(t))e.append(n);return e}var Mg="http://www.w3.org/2000/svg",Fc=new Map;function bg(i){if(!Fc.has(i)){let t=[];for(let e of i.matchAll(/<(path|circle|rect)\s([^>]*?)\/>/g))t.push([e[1],[...e[2].matchAll(/([a-z-]+)="([^"]*)"/g)].map(n=>[n[1],n[2]])]);Fc.set(i,t)}return Fc.get(i).map(([t,e])=>{let n=document.createElementNS(Mg,t);for(let[s,r]of e)n.setAttribute(s,r);return n})}var Wt=i=>`<path d="${i}"/>`,ld={play:'<path d="M7 5l12 7-12 7z" class="fill"/>',pause:'<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" class="fill"/>',prev:Wt("M18 6l-8 6 8 6M6 6v12"),next:Wt("M6 6l8 6-8 6M18 6v12"),camera:Wt("M4 8h3l2-2h6l2 2h3v11H4z")+'<circle cx="12" cy="13" r="3.5"/>',auto:Wt("M12 3v3M12 18v3M3 12h3M18 12h3")+'<circle cx="12" cy="12" r="5"/>',iso:Wt("M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5"),top:'<rect x="5" y="5" width="14" height="14" rx="2"/>'+Wt("M5 12h14"),front:'<rect x="4" y="7" width="16" height="10" rx="2"/>',side:Wt("M8 4v16M8 4l8 4v8l-8 4"),xray:'<circle cx="12" cy="12" r="8"/>'+Wt("M12 4a8 8 0 0 1 0 16z"),ghost:Wt("M6 20V11a6 6 0 0 1 12 0v9l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5z")+'<circle cx="10" cy="11" r=".8" class="fill"/><circle cx="14" cy="11" r=".8" class="fill"/>',edges:Wt("M4 8l8-4 8 4v8l-8 4-8-4z"),explode:Wt("M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"),section:Wt("M4 20L20 4")+'<rect x="4" y="4" width="16" height="16" rx="2"/>',measure:Wt("M3 16L16 3l5 5L8 21zM7 12l2 2M10 9l3 3M13 6l2 2"),overhang:Wt("M5 4h14v5h-5v11h-4V9H5zM2 20h20M7 12l-3 3M17 12l3 3"),shot:Wt("M4 8h3l2-2h6l2 2h3v11H4z")+'<circle cx="12" cy="13" r="3.5"/>',help:'<circle cx="12" cy="12" r="9"/>'+Wt("M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17h.01"),list:Wt("M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"),info:'<circle cx="12" cy="12" r="9"/>'+Wt("M12 11v6M12 7.5h.01"),drill:Wt("M4 4h9v5H4zM13 6h3l4 1-4 1h-3M8.5 9v4M7 13h3l-1.5 7z"),check:Wt("M5 12.5l4.5 4.5L19 7"),warn:Wt("M12 4l9 16H3zM12 10v4M12 17h.01"),close:Wt("M6 6l12 12M18 6L6 18"),layers:Wt("M12 4l9 5-9 5-9-5zM3 14l9 5 9-5"),box:Wt("M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10"),dot:'<circle cx="12" cy="12" r="3" class="fill"/>',plus:Wt("M12 5v14M5 12h14"),minus:Wt("M5 12h14"),refresh:Wt("M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"),eye:Wt("M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z")+'<circle cx="12" cy="12" r="3"/>',eyefade:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" stroke-dasharray="3 2.5"/><circle cx="12" cy="12" r="3" stroke-dasharray="2 2"/>',eyeoff:Wt("M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z")+Wt("M4 4l16 16"),isolate:'<rect x="3.5" y="3.5" width="17" height="17" stroke-dasharray="3 3"/><rect x="9" y="9" width="6" height="6"/>',focus:Wt("M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5")+'<circle cx="12" cy="12" r="2"/>',undo:Wt("M9 5L4 10l5 5M4 10h9a6 6 0 0 1 0 10h-2"),redo:Wt("M15 5l5 5-5 5M20 10h-9a6 6 0 0 0 0 10h2"),nextstep:'<rect x="4.5" y="4.5" width="15" height="15" stroke-dasharray="3 3"/>'+Wt("M8.5 12h7M12.5 9l3 3-3 3"),link:Wt("M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"),down:Wt("M6 9l6 6 6-6"),labels:Wt("M4 6h4M4 12h4M4 18h4M11 6h9M11 12h9M11 18h9"),more:'<circle cx="5" cy="12" r="1.6" class="fill"/><circle cx="12" cy="12" r="1.6" class="fill"/><circle cx="19" cy="12" r="1.6" class="fill"/>',open:Wt("M3 7h7l2 2h9v10H3zM12 17v-6M9 14l3-3 3 3"),files:Wt("M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"),printer:Wt("M7 9V3h10v6M5 9h14v7H5zM8 14h8v7H8z"),copy:'<rect x="8" y="8" width="12" height="12"/>'+Wt("M4 16V4h12")};var Sg=new TextDecoder;function wg(i,t){let e=new DataView(i.buffer,i.byteOffset,i.byteLength),n=e.getUint32(t,!0),s=t+4,r=e.getUint16(s,!0),o=Sg.decode(i.subarray(s+2,s+2+r));s+=2+r;let a=e.getUint32(s,!0),l=e.getUint32(s+4,!0),c=e.getUint32(s+8,!0),h=e.getUint32(s+12,!0);s+=16;let f=[0,1,2,3,4,5].map(_=>e.getFloat32(s+_*4,!0));s+=24;let d=new Uint16Array(i.slice(s,s+a*6).buffer);s+=a*6;let u=h&1?2:4,p=h&1?Uint16Array:Uint32Array,x=new p(i.slice(s,s+l*3*u).buffer);s+=l*3*u;let m=new p(i.slice(s,s+c*2*u).buffer),g=new Float32Array(a*3);for(let _=0;_<3;_++){let b=f[_],M=(f[_+3]-f[_])/65535;for(let E=_;E<d.length;E+=3)g[E]=b+d[E]*M}return{mesh:{id:o,positions:g,indices:x,edges:m,bbox:f,nv:a,nf:l,ne:c},next:t+4+n}}function Eg(i){let t=String.fromCharCode(i[0],i[1],i[2],i[3]);if(t!=="VPK1")throw new Error("not a VPK1 mesh pack (magic "+JSON.stringify(t)+")")}async function cd(i,t){let e=new Uint8Array(65536),n=0,s=0,r=-1,o=0;for await(let a of i){if(n+a.length>e.length){let l=n-s,c=new Uint8Array(Math.max(e.length*2,l+a.length));c.set(e.subarray(s,n)),e=c,n=l,s=0}for(e.set(a,n),n+=a.length,r<0&&n-s>=8&&(Eg(e.subarray(s)),r=new DataView(e.buffer).getUint32(s+4,!0),s+=8);r>=0&&o<r&&n-s>=4;){let l=new DataView(e.buffer).getUint32(s,!0);if(n-s<4+l)break;let{mesh:c,next:h}=wg(e.subarray(0,n),s);s=h,t(c,o++,r)}}if(r<0||o!==r)throw new Error(`mesh pack ended early (${o} of ${r} records)`);return r}var No=new URLSearchParams(typeof location<"u"?location.search:"");function Tg(i,t=typeof location<"u"?location:null){if(!i||!t)return null;let e;try{e=new URL(i,t.href)}catch{return null}return e.protocol!=="http:"&&e.protocol!=="https:"?null:e.origin===t.origin||["localhost","127.0.0.1","[::1]"].includes(t.hostname)?e.href:null}var Uo=null;function ud(i){Uo=i?"viewer-"+i:null}async function dd(i){if(Uo&&typeof caches<"u")try{let t=await caches.open(Uo),e=await t.match(i);if(e)return e;let n=await fetch(i);return n.ok&&(t.put(i,n.clone()).catch(()=>{}),Ag()),n}catch{}return fetch(i)}var hd=!1;function Ag(){hd||(hd=!0,caches.keys().then(i=>i.filter(t=>t.startsWith("viewer-")&&t!==Uo).forEach(t=>caches.delete(t))).catch(()=>{}))}async function*fd(i){let t=i.getReader(),e=await t.read();if(e.done)return;if(!(e.value[0]===31&&e.value[1]===139))for(yield e.value;;){let{value:o,done:a}=await t.read();if(a)return;yield o}if(typeof DecompressionStream>"u")throw new Error("this browser cannot unpack gzip (needs Chrome 80+, Firefox 113+ or Safari 16.4+)");let r=new ReadableStream({start(o){o.enqueue(e.value)},async pull(o){let{value:a,done:l}=await t.read();l?o.close():o.enqueue(a)}}).pipeThrough(new DecompressionStream("gzip")).getReader();for(;;){let{value:o,done:a}=await r.read();if(a)return;yield o}}async function Cg(i){let t=[],e=0;for await(let r of fd(i))t.push(r),e+=r.length;let n=new Uint8Array(e),s=0;for(let r of t)n.set(r,s),s+=r.length;return n}async function gr(i,{cache:t=!1}={}){for(let e of[i+".gz",i])try{let n=t?await dd(e):await fetch(e,{cache:"no-cache"});if(!n.ok)continue;let s=e.endsWith(".gz")?await Cg(n.body):new Uint8Array(await n.arrayBuffer());return JSON.parse(new TextDecoder().decode(s))}catch{}return null}var xr=new Map,ys=new Map,Ki=new Map;function pd(i){xr.set(i.id,i);for(let t of ys.get(i.id)||[])t(i);ys.delete(i.id)}function md(){xr.clear(),ys.clear(),Ki.clear()}function gd(i,t=null){for(let e of i)pd(e);t&&Ki.set(t,Promise.resolve(i.length))}function Qi(i){return xr.has(i)?Promise.resolve(xr.get(i)):new Promise(t=>{ys.has(i)||ys.set(i,[]),ys.get(i).push(t)})}var xd=i=>xr.has(i);function Fo(i,t){return Ki.has(i)?t&&Ki.get(i).then(e=>t(null,e-1,e)).catch(()=>{}):Ki.set(i,(async()=>{let e=await dd(i);if(!e.ok)throw new Error(`${i.split("/").slice(-2).join("/")}: HTTP ${e.status}`);return cd(fd(e.body),(n,s,r)=>{pd(n),t&&t(n,s,r)})})().catch(e=>{throw Ki.delete(i),e})),Ki.get(i)}async function yd(){let i=[];if(No.get("data")){let t=Tg(No.get("data"));t?i.push(t):console.warn("?data= ignored: only this site's own data can be opened by link")}if(No.get("project")&&i.push(`../../projects/${No.get("project")}/exports/viewer`),!i.length){try{let t=await fetch("./projects.json",{cache:"no-cache"});if(t.ok){let e=await t.json();if(e.bundled&&e.base)i.push(e.base);else return null}}catch{}i.length||i.push("./data")}for(let t of i){let e=t.replace(/\/$/,""),n=await gr(e+"/index.json");if(n)return{base:e,idx:n}}try{let t=await(await fetch("../../projects/")).text();for(let e of t.matchAll(/href="([^"/.][^"/]*)\/?"/g)){let n=`../../projects/${decodeURIComponent(e[1])}/exports/viewer`,s=await gr(n+"/index.json");if(s)return{base:n,idx:s}}}catch{}return null}var Rn=Object.freeze({compressedInput:104857600,entries:500,looseEntries:5e3,entryBytes:52428800,sessionBytes:157286400,expansionRatio:100,expansionFloor:1048576,comment:65536,pathLength:255,nesting:2,jsonBytes:5242880,jsonDepth:64,jsonKeys:25e4,string:2e3,triangles:2e6,vertices:3e6,renderedTriangles:5e6,componentInstances:2e3,componentDepth:16,xmlDepth:64,xmlAttributes:64,xmlText:1048576,xmlComment:65536,coordinate:1e6,workerIdleMs:1e4,workerCeilingMs:45e3,progressEveryMs:100,cadInput:41943040,cadBodies:2e3,longCeilingMs:3e5});function _d(i){let t=i.slice(i.lastIndexOf("/")+1),e=t.lastIndexOf(".");return e>0?t.slice(e+1).toLowerCase():""}function vd(i,t=Rn.string){return typeof i!="string"?"":i.replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,"").slice(0,t)}var Oc=Object.freeze([{kind:"3mf",ext:["3mf"],label:"3MF model"},{kind:"stl",ext:["stl"],label:"STL mesh"},{kind:"step",ext:["step","stp","stpz"],label:"STEP CAD model"},{kind:"iges",ext:["iges","igs"],label:"IGES CAD model"},{kind:"brep",ext:["brep","brp"],label:"BREP CAD model"},{kind:"fcstd",ext:["fcstd"],label:"FreeCAD model"},{kind:"obj",ext:["obj"],label:"OBJ mesh"},{kind:"ply",ext:["ply"],label:"PLY mesh"},{kind:"off",ext:["off"],label:"OFF mesh"},{kind:"amf",ext:["amf"],label:"AMF model"},{kind:"gltf",ext:["glb","gltf"],label:"glTF model"}]),Rg=new Map(Oc.flatMap(i=>i.ext.map(t=>[t,i.kind]))),Md=Object.freeze(["zip",...Oc.flatMap(i=>i.ext)]),bd=i=>Rg.get(_d(i))||null,Sd=i=>Oc.find(t=>t.kind===i)?.label||"Zip with model files",Oo="Export it as STEP from that program, then open the STEP file here.",VS=new Map([...["f3d","f3z"].map(i=>[i,`This is a Fusion file, which only Fusion can read. ${Oo}`]),...["sldprt","sldasm","slddrw"].map(i=>[i,`This is a SolidWorks file, which only SolidWorks can read. ${Oo}`]),...["ipt","iam"].map(i=>[i,`This is an Inventor file, which only Inventor can read. ${Oo}`]),...["catpart","catproduct","prt","asm","par","x_t","x_b","sat","3dm","skp","dwg"].map(i=>[i,`A .${i} file belongs to one CAD program. ${Oo}`]),["scad","This is OpenSCAD source text, not a shape yet. Render it in OpenSCAD and export an STL or 3MF."],["dxf","A DXF is a flat drawing. Open the 3D model it came from instead."],["blend","This is a Blender project. Export an STL, OBJ or GLB from Blender."],...["fbx","dae","3ds","max","usdz","wrl"].map(i=>[i,`A .${i} file cannot be opened here. Export an OBJ, GLB or STL from the program that made it.`]),...["gcode","bgcode","gco"].map(i=>[i,"This file holds printer movements, not a shape. Open the 3MF or STL it was sliced from."])]);var Ig=i=>typeof matchMedia=="function"&&matchMedia(i).matches;var Si=()=>Ig("(pointer: coarse)"),wd=()=>Si()?null:Md.map(i=>"."+i).join()+",application/zip,model/3mf,model/stl,model/step,model/gltf-binary,model/obj";var Ui={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},af=0,mh=1,lf=2;var no=1,cf=2,Zs=3,Oi=0,an=1,We=2,as=0,js=1,gh=2,xh=3,yh=4,hf=5;var ls=100,uf=101,df=102,ff=103,pf=104,mf=200,gf=201,xf=202,yf=203,_h=204,vh=205,_f=206,vf=207,Mf=208,bf=209,Sf=210,wf=211,Ef=212,Tf=213,Af=214,fa=0,pa=1,ma=2,Os=3,ga=4,xa=5,ya=6,_a=7,Mh=0,Cf=1,Rf=2,$n=0,bh=1,Sh=2,wh=3,Eh=4,Th=5,Ah=6,Ch=7;var Rh=300,cs=301,Js=302,qa=303,Ya=304,va=1e3,Vn=1001,Ma=1002,Ge=1003,If=1004;var io=1005;var rn=1006,Za=1007;var mi=1008;var hn=1009,Ih=1010,Ph=1011,Ks=1012,ja=1013,Un=1014,Fn=1015,On=1016,Ja=1017,Ka=1018,hs=1020,Lh=35902,Dh=35899,Nh=1021,Uh=1022,kn=1023,ui=1026,gi=1027,Fh=1028,Qa=1029,ki=1030,tl=1031;var el=1033,so=33776,ro=33777,oo=33778,ao=33779,nl=35840,il=35841,sl=35842,rl=35843,ol=36196,al=37492,ll=37496,cl=37488,hl=37489,lo=37490,ul=37491,dl=37808,fl=37809,pl=37810,ml=37811,gl=37812,xl=37813,yl=37814,_l=37815,vl=37816,Ml=37817,bl=37818,Sl=37819,wl=37820,El=37821,Tl=36492,Al=36494,Cl=36495,Rl=36283,Il=36284,co=36285,Pl=36286;var Ir=2300,ba=2301,ua=2302,oh=2303,ah=2400,lh=2401,ch=2402;var Pf=3200;var Ll=0,Lf=1,xi="",nn="srgb",Pr="srgb-linear",Lr="linear",le="srgb";var da=7680;var Df=519,Nf=512,Uf=513,Ff=514,Oh=515,Of=516,kf=517,kh=518,Bh=519,zh=35044;var Hh="300 es",En=2e3,ks=2001;function Pg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bf(){let i=Dr("canvas");return i.style.display="block",i}var Ed={},Bs=null;function Nr(...i){let t="THREE."+i.shift();Bs?Bs("log",t,...i):console.log(t,...i)}function zf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Dt(...i){i=zf(i);let t="THREE."+i.shift();if(Bs)Bs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=zf(i);let t="THREE."+i.shift();if(Bs)Bs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ar(...i){let t=i.join(" ");t in Ed||(Ed[t]=!0,Dt(...i))}function Hf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Vf={[fa]:fa,[ma]:ya,[ga]:ga,[Os]:xa,[pa]:pa,[ya]:ma,[_a]:_a,[xa]:Os},Dn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Td=1234567,Cr=Math.PI/180,zs=180/Math.PI;function Bi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function Vh(i,t){return(i%t+t)%t}function Dg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ng(i,t,e){return i!==t?(e-i)/(t-i):0}function Rr(i,t,e){return(1-e)*i+e*t}function Ug(i,t,e,n){return Rr(i,t,1-Math.exp(-e*n))}function Fg(i,t=1){return t-Math.abs(Vh(i,t*2)-t)}function Og(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function kg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function zg(i,t){return i+Math.random()*(t-i)}function Hg(i){return i*(.5-Math.random())}function Vg(i){i!==void 0&&(Td=i);let t=Td+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gg(i){return i*Cr}function Wg(i){return i*zs}function Xg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function $g(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),u=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*u,a*h,a*c);break;default:Dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wh(i,t){if(t.constructor===Float32Array)return i;let e=Dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Xh(i,t){if(t.constructor===Float32Array)return i;let e=Dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var $h={DEG2RAD:Cr,RAD2DEG:zs,generateUUID:Bi,clamp:Jt,euclideanModulo:Vh,mapLinear:Dg,inverseLerp:Ng,lerp:Rr,damp:Ug,pingpong:Fg,smoothstep:Og,smootherstep:kg,randInt:Bg,randFloat:zg,randFloatSpread:Hg,seededRandom:Vg,degToRad:Gg,radToDeg:Wg,isPowerOfTwo:Xg,ceilPowerOfTwo:$g,floorPowerOfTwo:Gh,setQuaternionFromProperEuler:qg,normalize:Xh,denormalize:Wh},Jh=class Jh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jh.prototype.isVector2=!0;var At=Jh,gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],u=r[o+1],p=r[o+2],x=r[o+3];if(f!==x||l!==d||c!==u||h!==p){let m=l*d+c*u+h*p+f*x;m<0&&(d=-d,u=-u,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),b=Math.sin(_);g=Math.sin(g*_)/b,a=Math.sin(a*_)/b,l=l*g+d*a,c=c*g+u*a,h=h*g+p*a,f=f*g+x*a}else{l=l*g+d*a,c=c*g+u*a,h=h*g+p*a,f=f*g+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-a*u,t[e+2]=c*p+h*u+a*d-l*f,t[e+3]=h*p-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),u=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kh=class Kh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kc.copy(this).projectOnVector(t),this.sub(kc)}reflect(t){return this.sub(kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kh.prototype.isVector3=!0;var F=Kh,kc=new F,Ad=new gn,Qh=class Qh{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],x=s[0],m=s[3],g=s[6],_=s[1],b=s[4],M=s[7],E=s[2],T=s[5],v=s[8];return r[0]=o*x+a*_+l*E,r[3]=o*m+a*b+l*T,r[6]=o*g+a*M+l*v,r[1]=c*x+h*_+f*E,r[4]=c*m+h*b+f*T,r[7]=c*g+h*M+f*v,r[2]=d*x+u*_+p*E,r[5]=d*m+u*b+p*T,r[8]=d*g+u*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,p=e*f+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bc.makeScale(t,e)),this}rotate(t){return Ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bc.makeRotation(-t)),this}translate(t,e){return Ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Qh.prototype.isMatrix3=!0;var Bt=Qh,Bc=new Bt,Cd=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rd=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yg(){let i={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pr]:{primaries:t,whitePoint:n,transfer:Lr,toXYZ:Cd,fromXYZ:Rd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Cd,fromXYZ:Rd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var ee=Yg();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,Sa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_s===void 0&&(_s=Dr("canvas")),_s.width=t.width,_s.height=t.height;let s=_s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zg=0,Hs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zc(s[o].image)):r.push(zc(s[o]))}else r=zc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var jg=0,Hc=new F,on=class i extends Dn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=rn,o=mi,a=kn,l=hn,c=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Bi(),this.name="",this.source=new Hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hc).x}get height(){return this.source.getSize(Hc).y}get depth(){return this.source.getSize(Hc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case va:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case Ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case va:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case Ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Rh;on.DEFAULT_ANISOTROPY=1;var tu=class tu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(u+1)/2,E=(g+1)/2,T=(h+d)/4,v=(f+x)/4,S=(p+m)/4;return b>M&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=v/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=S/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};tu.prototype.isVector4=!0;var Se=tu,wa=class extends Dn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends wa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ur=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ea=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $a=class $a{constructor(t,e,n,s,r,o,a,l,c,h,f,d,u,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,d,u,p,x,m)}set(t,e,n,s,r,o,a,l,c,h,f,d,u,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $a().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),o=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,p=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d+x*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d-x*a,e[4]=-o*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,p=a*h,x=a*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*f,e[8]=p*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*l,u=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jg,t,Kg)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),wi.crossVectors(n,pn),wi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),wi.crossVectors(n,pn)),wi.normalize(),ko.crossVectors(pn,wi),s[0]=wi.x,s[4]=ko.x,s[8]=pn.x,s[1]=wi.y,s[5]=ko.y,s[9]=pn.y,s[2]=wi.z,s[6]=ko.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],b=n[7],M=n[11],E=n[15],T=s[0],v=s[4],S=s[8],P=s[12],R=s[1],D=s[5],O=s[9],V=s[13],L=s[2],B=s[6],X=s[10],z=s[14],et=s[3],$=s[7],Q=s[11],nt=s[15];return r[0]=o*T+a*R+l*L+c*et,r[4]=o*v+a*D+l*B+c*$,r[8]=o*S+a*O+l*X+c*Q,r[12]=o*P+a*V+l*z+c*nt,r[1]=h*T+f*R+d*L+u*et,r[5]=h*v+f*D+d*B+u*$,r[9]=h*S+f*O+d*X+u*Q,r[13]=h*P+f*V+d*z+u*nt,r[2]=p*T+x*R+m*L+g*et,r[6]=p*v+x*D+m*B+g*$,r[10]=p*S+x*O+m*X+g*Q,r[14]=p*P+x*V+m*z+g*nt,r[3]=_*T+b*R+M*L+E*et,r[7]=_*v+b*D+M*B+E*$,r[11]=_*S+b*O+M*X+E*Q,r[15]=_*P+b*V+M*z+E*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=l*u-c*d,b=a*u-c*f,M=a*d-l*f,E=o*u-c*h,T=o*d-l*h,v=o*f-a*h;return e*(x*_-m*b+g*M)-n*(p*_-m*E+g*T)+s*(p*b-x*E+g*v)-r*(p*M-x*T+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*a-n*o,b=e*l-s*o,M=e*c-r*o,E=n*l-s*a,T=n*c-r*a,v=s*c-r*l,S=h*x-f*p,P=h*m-d*p,R=h*g-u*p,D=f*m-d*x,O=f*g-u*x,V=d*g-u*m,L=_*V-b*O+M*D+E*R-T*P+v*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return t[0]=(a*V-l*O+c*D)*B,t[1]=(s*O-n*V-r*D)*B,t[2]=(x*v-m*T+g*E)*B,t[3]=(d*T-f*v-u*E)*B,t[4]=(l*R-o*V-c*P)*B,t[5]=(e*V-s*R+r*P)*B,t[6]=(m*M-p*v-g*b)*B,t[7]=(h*v-d*M+u*b)*B,t[8]=(o*O-a*R+c*S)*B,t[9]=(n*R-e*O-r*S)*B,t[10]=(p*T-x*M+g*_)*B,t[11]=(f*M-h*T-u*_)*B,t[12]=(a*P-o*D-l*S)*B,t[13]=(e*D-n*P+s*S)*B,t[14]=(x*b-p*E-m*_)*B,t[15]=(h*E-f*b+d*_)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,p=r*f,x=o*h,m=o*f,g=a*f,_=l*c,b=l*h,M=l*f,E=n.x,T=n.y,v=n.z;return s[0]=(1-(x+g))*E,s[1]=(u+M)*E,s[2]=(p-b)*E,s[3]=0,s[4]=(u-M)*T,s[5]=(1-(d+g))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(p+b)*v,s[9]=(m-_)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=vs.set(s[0],s[1],s[2]).length(),a=vs.set(s[4],s[5],s[6]).length(),l=vs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),In.copy(this);let c=1/o,h=1/a,f=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=f,In.elements[9]*=f,In.elements[10]*=f,e.setFromRotationMatrix(In),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=En,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===En)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ks)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=En,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===En)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===ks)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};$a.prototype.isMatrix4=!0;var ce=$a,vs=new F,In=new ce,Jg=new F(0,0,0),Kg=new F(1,1,1),wi=new F,ko=new F,pn=new F,Id=new ce,Pd=new gn,di=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Id.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Id,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pd.setFromEuler(this),this.setFromQuaternion(Pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qg=0,Ld=new F,Ms=new gn,si=new ce,Bo=new F,_r=new F,t0=new F,e0=new gn,Dd=new F(1,0,0),Nd=new F(0,1,0),Ud=new F(0,0,1),Fd={type:"added"},n0={type:"removed"},bs={type:"childadded",child:null},Vc={type:"childremoved",child:null},Ue=class i extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new di,n=new gn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Bt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(Dd,t)}rotateY(t){return this.rotateOnAxis(Nd,t)}rotateZ(t){return this.rotateOnAxis(Ud,t)}translateOnAxis(t,e){return Ld.copy(t).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dd,t)}translateY(t){return this.translateOnAxis(Nd,t)}translateZ(t){return this.translateOnAxis(Ud,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bo.copy(t):Bo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(_r,Bo,this.up):si.lookAt(Bo,_r,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(si),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fd),bs.child=t,this.dispatchEvent(bs),bs.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(n0),Vc.child=t,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fd),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,t0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ue.DEFAULT_UP=new F(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ie=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},i0={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},zo={h:0,s:0,l:0};function Gc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Vh(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Gc(o,r,t+1/3),this.g=Gc(o,r,t),this.b=Gc(o,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=Gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return ee.workingToColorSpace(je.copy(this),t),Math.round(Jt(je.r*255,0,255))*65536+Math.round(Jt(je.g*255,0,255))*256+Math.round(Jt(je.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=nn){ee.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(zo);let n=Rr(Ei.h,zo.h,e),s=Rr(Ei.s,zo.s,e),r=Rr(Ei.l,zo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Nt;Nt.NAMES=Gf;var Fr=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pn=new F,ri=new F,Wc=new F,oi=new F,Ss=new F,ws=new F,Od=new F,Xc=new F,$c=new F,qc=new F,Yc=new Se,Zc=new Se,jc=new Se,ci=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pn.subVectors(s,e),ri.subVectors(n,e),Wc.subVectors(t,e);let o=Pn.dot(Pn),a=Pn.dot(ri),l=Pn.dot(Wc),c=ri.dot(ri),h=ri.dot(Wc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Yc.setScalar(0),Zc.setScalar(0),jc.setScalar(0),Yc.fromBufferAttribute(t,e),Zc.fromBufferAttribute(t,n),jc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yc,r.x),o.addScaledVector(Zc,r.y),o.addScaledVector(jc,r.z),o}static isFrontFacing(t,e,n,s){return Pn.subVectors(n,e),ri.subVectors(t,e),Pn.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Pn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ss.subVectors(s,n),ws.subVectors(r,n),Xc.subVectors(t,n);let l=Ss.dot(Xc),c=ws.dot(Xc);if(l<=0&&c<=0)return e.copy(n);$c.subVectors(t,s);let h=Ss.dot($c),f=ws.dot($c);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Ss,o);qc.subVectors(t,r);let u=Ss.dot(qc),p=ws.dot(qc);if(p>=0&&u<=p)return e.copy(r);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ws,a);let m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return Od.subVectors(r,s),a=(f-h)/(f-h+(u-p)),e.copy(s).addScaledVector(Od,a);let g=1/(m+x+d);return o=x*g,a=d*g,e.copy(n).addScaledVector(Ss,o).addScaledVector(ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(t.matrixWorld),this.union(Ho)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vr),Vo.subVectors(this.max,vr),Es.subVectors(t.a,vr),Ts.subVectors(t.b,vr),As.subVectors(t.c,vr),Ti.subVectors(Ts,Es),Ai.subVectors(As,Ts),ts.subVectors(Es,As);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-ts.z,ts.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,ts.z,0,-ts.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-ts.y,ts.x,0];return!Jc(e,Es,Ts,As,Vo)||(e=[1,0,0,0,1,0,0,0,1],!Jc(e,Es,Ts,As,Vo))?!1:(Go.crossVectors(Ti,Ai),e=[Go.x,Go.y,Go.z],Jc(e,Es,Ts,As,Vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ai=[new F,new F,new F,new F,new F,new F,new F,new F],Ln=new F,Ho=new cn,Es=new F,Ts=new F,As=new F,Ti=new F,Ai=new F,ts=new F,vr=new F,Vo=new F,Go=new F,es=new F;function Jc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){es.fromArray(i,r);let a=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),h=n.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Re=new F,Wo=new At,s0=0,Pe=class extends Dn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:s0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zh,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?Dl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wo.fromBufferAttribute(this,e),Wo.applyMatrix3(t),this.setXY(e,Wo.x,Wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xh(t,this.array)}};var Or=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var kr=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},r0=new cn,Mr=new F,Kc=new F,Gn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):r0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mr.subVectors(t,this.center);let e=Mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mr.copy(t.center).add(Kc)),this.expandByPoint(Mr.copy(t.center).sub(Kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},o0=0,wn=new ce,Qc=new Ue,Cs=new F,mn=new cn,br=new cn,Ve=new F,fe=class i extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pg(t)?kr:Or)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return Qc.lookAt(t),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _e(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(mn.min,br.min),mn.expandByPoint(Ve),Ve.addVectors(mn.max,br.max),mn.expandByPoint(Ve)):(mn.expandByPoint(br.min),mn.expandByPoint(br.max))}mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ve.fromBufferAttribute(a,c),l&&(Cs.fromBufferAttribute(t,c),Ve.add(Cs)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new F,l[P]=new F;let h=new F,f=new F,d=new F,u=new At,p=new At,x=new At,m=new F,g=new F;function _(P,R,D){c[P]=c[R]=c[D]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),u.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,D),f.sub(h),d.sub(h),p.sub(u),x.sub(u);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(O),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(O),a[P].add(m),a[R].add(m),a[D].add(m),l[P].add(g),l[R].add(g),l[D].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,R=b.length;P<R;++P){let D=b[P],O=D.start,V=D.count;for(let L=O,B=O+V;L<B;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new F,E=new F,T=new F,v=new F;function S(P){T.fromBufferAttribute(s,P),v.copy(T);let R=a[P];M.copy(R),M.sub(T.multiplyScalar(T.dot(R))).normalize(),E.crossVectors(v,R);let O=E.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,O)}for(let P=0,R=n.count;P<R;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[u++]}return new Pe(d,h,f)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ta=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zh,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=kd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=kd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function kd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Bi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var en=new F,Br=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Dl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Nr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Nr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xh(t,this.data.array)}},th=new F,a0=new F,l0=new Bt,$e=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=th.subVectors(n,e).cross(a0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||l0.getNormalMatrix(t),s=this.coplanarPoint(th).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},c0=0,Nn=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=js,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_h,this.blendDst=vh,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new $e().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ws=class extends Nn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rs,Sr=new F,Is=new F,Ps=new F,Ls=new At,wr=new At,Wf=new ce,Xo=new F,Er=new F,$o=new F,Bd=new At,eh=new At,zd=new At,zr=class extends Ue{constructor(t=new Ws){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ta(e,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new Br(n,3,0,!1)),Rs.setAttribute("uv",new Br(n,2,3,!1))}this.geometry=Rs,this.material=t,this.center=new At(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),Wf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ps.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;qo(Xo.set(-.5,-.5,0),Ps,o,Is,s,r),qo(Er.set(.5,-.5,0),Ps,o,Is,s,r),qo($o.set(.5,.5,0),Ps,o,Is,s,r),Bd.set(0,0),eh.set(1,0),zd.set(1,1);let a=t.ray.intersectTriangle(Xo,Er,$o,!1,Sr);if(a===null&&(qo(Er.set(-.5,.5,0),Ps,o,Is,s,r),eh.set(0,1),a=t.ray.intersectTriangle(Xo,$o,Er,!1,Sr),a===null))return;let l=t.ray.origin.distanceTo(Sr);l<t.near||l>t.far||e.push({distance:l,point:Sr.clone(),uv:ci.getInterpolation(Sr,Xo,Er,$o,Bd,eh,zd,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function qo(i,t,e,n,s,r){Ls.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(wr.x=r*Ls.x-s*Ls.y,wr.y=s*Ls.x+r*Ls.y):wr.copy(Ls),i.copy(t),i.x+=wr.x,i.y+=wr.y,i.applyMatrix4(Wf)}var li=new F,nh=new F,Yo=new F,Zo=new F,fi=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nh.copy(t).add(e).multiplyScalar(.5),Yo.copy(e).sub(t).normalize(),Zo.copy(this.origin).sub(nh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Yo),a=Zo.dot(this.direction),l=-Zo.dot(Yo),c=Zo.lengthSq(),h=Math.abs(1-o*o),f,d,u,p;if(h>0)if(f=o*l-a,d=o*a-l,p=r*h,f>=0)if(d>=-p)if(d<=p){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(nh).addScaledVector(Yo,d),u}intersectSphere(t,e){if(t.radius<0)return null;li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,_=n.y-o.y,b=n.z-o.z,M=Math.abs(l),E=Math.abs(c),T=Math.abs(h),v,S,P,R,D,O,V,L,B,X,z,et;if(M>=E&&M>=T?(P=l,O=f,B=p,et=g,l>=0?(v=c,S=h,R=d,D=u,V=x,L=m,X=_,z=b):(v=h,S=c,R=u,D=d,V=m,L=x,X=b,z=_)):E>=T?(P=c,O=d,B=x,et=_,c>=0?(v=h,S=l,R=u,D=f,V=m,L=p,X=b,z=g):(v=l,S=h,R=f,D=u,V=p,L=m,X=g,z=b)):(P=h,O=u,B=m,et=b,h>=0?(v=l,S=c,R=f,D=d,V=p,L=x,X=g,z=_):(v=c,S=l,R=d,D=f,V=x,L=p,X=_,z=g)),P===0)return null;let $=v/P,Q=S/P,nt=1/P,Mt=R-$*O,Ft=D-Q*O,Z=V-$*B,mt=L-Q*B,vt=X-$*et,Ct=z-Q*et,pt=vt*mt-Ct*Z,Pt=Mt*Ct-Ft*vt,ve=Z*Ft-mt*Mt;if(s){if(pt<0||Pt<0||ve<0)return null}else if((pt<0||Pt<0||ve<0)&&(pt>0||Pt>0||ve>0))return null;let Lt=pt+Pt+ve;if(Lt===0)return null;let ie=nt*(pt*O+Pt*B+ve*et);return(Lt>0?ie<0:ie>0)?null:this.at(ie/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wn=class extends Nn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hd=new ce,ns=new fi,jo=new Gn,Vd=new F,Jo=new F,Ko=new F,Qo=new F,ih=new F,ta=new F,Gd=new F,ea=new F,me=class extends Ue{constructor(t=new fe,e=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(ih.fromBufferAttribute(f,t),o?ta.addScaledVector(ih,h):ta.addScaledVector(ih.sub(e),h))}e.add(ta)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(jo.containsPoint(ns.origin)===!1&&(ns.intersectSphere(jo,Vd)===null||ns.origin.distanceToSquared(Vd)>(t.far-t.near)**2))&&(Hd.copy(r).invert(),ns.copy(t.ray).applyMatrix4(Hd),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],_=Math.max(m.start,u.start),b=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let M=_,E=b;M<E;M+=3){let T=a.getX(M),v=a.getX(M+1),S=a.getX(M+2);s=na(this,g,t,n,c,h,f,T,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let _=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);s=na(this,o,t,n,c,h,f,_,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],_=Math.max(m.start,u.start),b=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=_,E=b;M<E;M+=3){let T=M,v=M+1,S=M+2;s=na(this,g,t,n,c,h,f,T,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let _=m,b=m+1,M=m+2;s=na(this,o,t,n,c,h,f,_,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function h0(i,t,e,n,s,r,o,a){let l;if(t.side===an?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Oi,a),l===null)return null;ea.copy(a),ea.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ea);return c<e.near||c>e.far?null:{distance:c,point:ea.clone(),object:i}}function na(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Jo),i.getVertexPosition(l,Ko),i.getVertexPosition(c,Qo);let h=h0(i,t,e,n,Jo,Ko,Qo,Gd);if(h){let f=new F;ci.getBarycoord(Gd,Jo,Ko,Qo,f),s&&(h.uv=ci.getInterpolatedAttribute(s,a,l,c,f,new At)),r&&(h.uv1=ci.getInterpolatedAttribute(r,a,l,c,f,new At)),o&&(h.normal=ci.getInterpolatedAttribute(o,a,l,c,f,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};ci.getNormal(Jo,Ko,Qo,d.normal),h.face=d,h.barycoord=f}return h}var Aa=class extends on{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ge,h=Ge,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var is=new Gn,u0=new At(.5,.5),ia=new F,Ri=class{constructor(t=new $e,e=new $e,n=new $e,s=new $e,r=new $e,o=new $e){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],b=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-o,u-h,g-p,E-_).normalize(),s[1].setComponents(c+o,u+h,g+p,E+_).normalize(),s[2].setComponents(c+a,u+f,g+x,E+b).normalize(),s[3].setComponents(c-a,u-f,g-x,E-b).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,u-d,g-m,E-M).normalize();else if(s[4].setComponents(c-l,u-d,g-m,E-M).normalize(),e===En)s[5].setComponents(c+l,u+d,g+m,E+M).normalize();else if(e===ks)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=u0.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ia.x=s.normal.x>0?t.max.x:t.min.x,ia.y=s.normal.y>0?t.max.y:t.min.y,ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wd=new ce,Ca=class i{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ri),n[s].setFromProjectionMatrix(Wd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ri),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Le=class extends Nn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ra=new F,Ia=new F,Xd=new ce,Tr=new fi,sa=new Gn,sh=new F,$d=new F,Ii=class extends Ue{constructor(t=new fe,e=new Le){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ra.fromBufferAttribute(e,s-1),Ia.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ra.distanceTo(Ia);t.setAttribute("lineDistance",new _e(n,1))}else Dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,t.ray.intersectsSphere(sa)===!1)return;Xd.copy(s).invert(),Tr.copy(t.ray).applyMatrix4(Xd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=u,m=p-1;x<m;x+=c){let g=h.getX(x),_=h.getX(x+1),b=ra(this,t,Tr,l,g,_,x);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(u),g=ra(this,t,Tr,l,x,m,p-1);g&&e.push(g)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=u,m=p-1;x<m;x+=c){let g=ra(this,t,Tr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=ra(this,t,Tr,l,p-1,u,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ra(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ra.fromBufferAttribute(a,s),Ia.fromBufferAttribute(a,r),e.distanceSqToSegment(Ra,Ia,sh,$d)>n)return;sh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(sh);if(!(c<t.near||c>t.far))return{distance:c,point:$d.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var qd=new F,Yd=new F,Je=class extends Ii{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)qd.fromBufferAttribute(e,s),Yd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qd.distanceTo(Yd);t.setAttribute("lineDistance",new _e(n,1))}else Dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Hr=class extends Ii{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Xs=class extends Nn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zd=new ce,hh=new fi,oa=new Gn,aa=new F,Vr=class extends Ue{constructor(t=new fe,e=new Xs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(s),oa.radius+=r,t.ray.intersectsSphere(oa)===!1)return;Zd.copy(s).invert(),hh.copy(t.ray).applyMatrix4(Zd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let p=d,x=u;p<x;p++){let m=c.getX(p);aa.fromBufferAttribute(f,m),jd(aa,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let p=d,x=u;p<x;p++)aa.fromBufferAttribute(f,p),jd(aa,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jd(i,t,e,n,s,r,o){let a=hh.distanceSqToPoint(i);if(a<e){let l=new F;hh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Gr=class extends on{constructor(t=[],e=cs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wr=class extends on{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends on{constructor(t,e,n=Un,s,r,o,a=Ge,l=Ge,c,h=ui,f=1){if(h!==ui&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xr=class extends pi{constructor(t,e=Un,n=cs,s,r,o=Ge,a=Ge,l,c=ui){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$r=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$s=class i extends fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(f,2));function p(x,m,g,_,b,M,E,T,v,S,P){let R=M/v,D=E/S,O=M/2,V=E/2,L=T/2,B=v+1,X=S+1,z=0,et=0,$=new F;for(let Q=0;Q<X;Q++){let nt=Q*D-V;for(let Mt=0;Mt<B;Mt++){let Ft=Mt*R-O;$[x]=Ft*_,$[m]=nt*b,$[g]=L,c.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[g]=T>0?1:-1,h.push($.x,$.y,$.z),f.push(Mt/v),f.push(1-Q/S),z+=1}}for(let Q=0;Q<S;Q++)for(let nt=0;nt<v;nt++){let Mt=d+nt+B*Q,Ft=d+nt+B*(Q+1),Z=d+(nt+1)+B*(Q+1),mt=d+(nt+1)+B*Q;l.push(Mt,Ft,mt),l.push(Ft,Z,mt),et+=6}a.addGroup(u,et,P),u+=et,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qr=class i extends fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,h=new At;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(a,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pi=class i extends fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],p=0,x=[],m=n/2,g=0;_(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new _e(f,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(u,2));function _(){let M=new F,E=new F,T=0,v=(e-t)/n;for(let S=0;S<=r;S++){let P=[],R=S/r,D=R*(e-t)+t;for(let O=0;O<=s;O++){let V=O/s,L=V*l+a,B=Math.sin(L),X=Math.cos(L);E.x=D*B,E.y=-R*n+m,E.z=D*X,f.push(E.x,E.y,E.z),M.set(B,v,X).normalize(),d.push(M.x,M.y,M.z),u.push(V,1-R),P.push(p++)}x.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let R=x[P][S],D=x[P+1][S],O=x[P+1][S+1],V=x[P][S+1];(t>0||P!==0)&&(h.push(R,D,V),T+=3),(e>0||P!==r-1)&&(h.push(D,O,V),T+=3)}c.addGroup(g,T,0),g+=T}function b(M){let E=p,T=new At,v=new F,S=0,P=M===!0?t:e,R=M===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*R,0),d.push(0,R,0),u.push(.5,.5),p++;let D=p;for(let O=0;O<=s;O++){let L=O/s*l+a,B=Math.cos(L),X=Math.sin(L);v.x=P*X,v.y=m*R,v.z=P*B,f.push(v.x,v.y,v.z),d.push(0,R,0),T.x=B*.5+.5,T.y=X*.5*R+.5,u.push(T.x,T.y),p++}for(let O=0;O<s;O++){let V=E+O,L=D+O;M===!0?h.push(L,L+1,V):h.push(L+1,L,V),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yr=class i extends Pi{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ss=class i extends fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,u=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*d-o;for(let b=0;b<c;b++){let M=b*f-r;p.push(M,-_,0),x.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let b=_+c*g,M=_+c*(g+1),E=_+1+c*(g+1),T=_+1+c*g;u.push(b,M,T),u.push(M,E,T)}this.setIndex(u),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(x,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function us(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Jd(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Jd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=us(i[e]);for(let s in n)t[s]=n[s]}return t}function Jd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function d0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Xf={clone:us,merge:Ke},f0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends Nn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f0,this.fragmentShader=p0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=d0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new At().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Pa=class extends Xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yn=class extends Nn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var La=class extends Nn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Da=class extends Nn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ds(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function la(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Li=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends Li{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ah,endingEnd:ah}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lh:r=t,a=2*e-n;break;case ch:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lh:o=t,l=2*n-e;break;case ch:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-u)*m+(1.5+u)*x+.5*p,M=u*m-u*x;for(let E=0;E!==a;++E)r[E]=g*o[h+E]+_*o[c+E]+b*o[l+E]+M*o[f+E];return r}},Ua=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},Fa=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Oa=class extends Li{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,u=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=u*d+p*2,_=f[g],b=f[g+1],M=t*d+p*2,E=h[M],T=h[M+1],v=g0(n,e,_,E,s);r[p]=$f(v,x,b,T,m)}return r}};function $f(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function m0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function g0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=$f(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=m0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var _n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ds(e,this.TimeBufferType),this.values=Ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ds(t.times,Array),values:Ds(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),la(t.settings)&&(n.settings={inTangents:Ds(t.settings.inTangents,Array),outTangents:Ds(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ir:e=this.InterpolantFactoryMethodDiscrete;break;case ba:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break;case oh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return ua;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;la(this.settings)&&(Kd(this.settings.inTangents,t),Kd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;la(this.settings)&&(Qd(this.settings.inTangents,t),Qd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ot("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Lg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ua,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,la(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Qd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=ba;var Di=class extends _n{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Ir;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};ka.prototype.ValueTypeName="color";var Ba=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Ba.prototype.ValueTypeName="number";var za=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Zr=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends _n{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Ir;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Ha.prototype.ValueTypeName="vector";var Va=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qf=new Va,Ga=class{constructor(t){this.manager=t!==void 0?t:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr=class extends Ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Jr=class extends jr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},rh=new ce,tf=new F,ef=new F,Wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;tf.setFromMatrixPosition(t.matrixWorld),e.position.copy(tf),ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ef),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){rh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(rh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ks||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(rh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ca=new F,ha=new gn,Hn=new F,Kr=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ca,ha,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ca,ha,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,Hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ci=new F,nf=new At,sf=new At,sn=class extends Kr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,nf,sf),e.subVectors(sf,nf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qr=class extends Kr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uh=class extends Wa{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new uh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ns=-90,Us=1,qs=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Ns,Us,t,e);s.layers=this.layers,this.add(s);let r=new sn(Ns,Us,t,e);r.layers=this.layers,this.add(r);let o=new sn(Ns,Us,t,e);o.layers=this.layers,this.add(o);let a=new sn(Ns,Us,t,e);a.layers=this.layers,this.add(a);let l=new sn(Ns,Us,t,e);l.layers=this.layers,this.add(l);let c=new sn(Ns,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Xa=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yh="\\[\\]\\.:\\/",x0=new RegExp("["+Yh+"]","g"),Zh="[^"+Yh+"]",y0="[^"+Yh.replace("\\.","")+"]",_0=/((?:WC+[\/:])*)/.source.replace("WC",Zh),v0=/(WCOD+)?/.source.replace("WCOD",y0),M0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),b0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),S0=new RegExp("^"+_0+v0+M0+b0+"$"),w0=["material","materials","bones","map"],dh=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(x0,"")}static parseTrackName(t){let e=S0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);w0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=dh;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $S=new Float32Array(1);var rf=new ce,to=class{constructor(t,e,n=0,s=1/0){this.ray=new fi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ot("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rf),this}intersectObject(t,e=!0,n=[]){return fh(t,this,n,e),n.sort(of),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)fh(t[s],this,n,e);return n.sort(of),n}};function of(i,t){return i.distance-t.distance}function fh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)fh(r[o],t,e,!0)}}var Ys=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var eu=class eu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};eu.prototype.isMatrix2=!0;var ph=eu;var os=class extends Je{constructor(t=10,e=10,n=4473924,s=8947848){n=new Nt(n),s=new Nt(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let d=0,u=0,p=-a;d<=e;d++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let x=d===r?n:s;x.toArray(c,u),u+=3,x.toArray(c,u),u+=3,x.toArray(c,u),u+=3,x.toArray(c,u),u+=3}let h=new fe;h.setAttribute("position",new _e(l,3)),h.setAttribute("color",new _e(c,3));let f=new Le({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var eo=class extends Dn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function jh(i,t,e,n){let s=E0(n);switch(e){case Nh:return i*t;case Fh:return i*t/s.components*s.byteLength;case Qa:return i*t/s.components*s.byteLength;case ki:return i*t*2/s.components*s.byteLength;case tl:return i*t*2/s.components*s.byteLength;case Uh:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case el:return i*t*4/s.components*s.byteLength;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oo:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:case rl:return Math.max(i,16)*Math.max(t,8)/4;case nl:case sl:return Math.max(i,8)*Math.max(t,8)/2;case ol:case al:case cl:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ll:case lo:case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tl:case Al:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*8;case co:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function E0(i){switch(i){case hn:case Ih:return{byteLength:1,components:1};case Ks:case Ph:case On:return{byteLength:2,components:1};case Ja:case Ka:return{byteLength:2,components:4};case Un:case ja:case Fn:return{byteLength:4,components:1};case Lh:case Dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function mp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function A0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],x=f[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let x=f[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var C0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,I0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,U0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,O0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,H0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,V0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,J0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,K0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,hx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,px=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,mx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,_x=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ex=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ox=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$x=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ty=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ny=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ry=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ly=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,hy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,dy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,fy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,py=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,my=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_y=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,My=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,by=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ty=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ly=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ny=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Uy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Fy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ky=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,By=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Vy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,$y=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Yy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ky=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,t_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,n_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,r_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,o_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qt={alphahash_fragment:C0,alphahash_pars_fragment:R0,alphamap_fragment:I0,alphamap_pars_fragment:P0,alphatest_fragment:L0,alphatest_pars_fragment:D0,aomap_fragment:N0,aomap_pars_fragment:U0,batching_pars_vertex:F0,batching_vertex:O0,begin_vertex:k0,beginnormal_vertex:B0,bsdfs:z0,iridescence_fragment:H0,bumpmap_pars_fragment:V0,clipping_planes_fragment:G0,clipping_planes_pars_fragment:W0,clipping_planes_pars_vertex:X0,clipping_planes_vertex:$0,color_fragment:q0,color_pars_fragment:Y0,color_pars_vertex:Z0,color_vertex:j0,common:J0,defaultnormal_vertex:K0,displacementmap_pars_vertex:Q0,displacementmap_vertex:tx,emissivemap_fragment:ex,emissivemap_pars_fragment:nx,colorspace_fragment:ix,colorspace_pars_fragment:sx,envmap_fragment:rx,envmap_common_pars_fragment:ox,envmap_pars_fragment:ax,envmap_pars_vertex:lx,envmap_physical_pars_fragment:_x,envmap_vertex:cx,fog_vertex:hx,fog_pars_vertex:ux,fog_fragment:dx,fog_pars_fragment:fx,gradientmap_pars_fragment:px,lightmap_pars_fragment:mx,lights_lambert_fragment:gx,lights_lambert_pars_fragment:xx,lights_pars_begin:yx,lights_toon_fragment:vx,lights_toon_pars_fragment:Mx,lights_phong_fragment:bx,lights_phong_pars_fragment:Sx,lights_physical_fragment:wx,lights_physical_pars_fragment:Ex,lights_fragment_begin:Tx,lights_fragment_maps:Ax,lights_fragment_end:Cx,lightprobes_pars_fragment:Rx,logdepthbuf_fragment:Ix,logdepthbuf_pars_fragment:Px,logdepthbuf_pars_vertex:Lx,logdepthbuf_vertex:Dx,map_fragment:Nx,map_pars_fragment:Ux,map_particle_fragment:Fx,map_particle_pars_fragment:Ox,metalnessmap_fragment:kx,metalnessmap_pars_fragment:Bx,morphinstance_vertex:zx,morphcolor_vertex:Hx,morphnormal_vertex:Vx,morphtarget_pars_vertex:Gx,morphtarget_vertex:Wx,normal_fragment_begin:Xx,normal_fragment_maps:$x,normal_pars_fragment:qx,normal_pars_vertex:Yx,normal_vertex:Zx,normalmap_pars_fragment:jx,clearcoat_normal_fragment_begin:Jx,clearcoat_normal_fragment_maps:Kx,clearcoat_pars_fragment:Qx,iridescence_pars_fragment:ty,opaque_fragment:ey,packing:ny,premultiplied_alpha_fragment:iy,project_vertex:sy,dithering_fragment:ry,dithering_pars_fragment:oy,roughnessmap_fragment:ay,roughnessmap_pars_fragment:ly,shadowmap_pars_fragment:cy,shadowmap_pars_vertex:hy,shadowmap_vertex:uy,shadowmask_pars_fragment:dy,skinbase_vertex:fy,skinning_pars_vertex:py,skinning_vertex:my,skinnormal_vertex:gy,specularmap_fragment:xy,specularmap_pars_fragment:yy,tonemapping_fragment:_y,tonemapping_pars_fragment:vy,transmission_fragment:My,transmission_pars_fragment:by,uv_pars_fragment:Sy,uv_pars_vertex:wy,uv_vertex:Ey,worldpos_vertex:Ty,background_vert:Ay,background_frag:Cy,backgroundCube_vert:Ry,backgroundCube_frag:Iy,cube_vert:Py,cube_frag:Ly,depth_vert:Dy,depth_frag:Ny,distance_vert:Uy,distance_frag:Fy,equirect_vert:Oy,equirect_frag:ky,linedashed_vert:By,linedashed_frag:zy,meshbasic_vert:Hy,meshbasic_frag:Vy,meshlambert_vert:Gy,meshlambert_frag:Wy,meshmatcap_vert:Xy,meshmatcap_frag:$y,meshnormal_vert:qy,meshnormal_frag:Yy,meshphong_vert:Zy,meshphong_frag:jy,meshphysical_vert:Jy,meshphysical_frag:Ky,meshtoon_vert:Qy,meshtoon_frag:t_,points_vert:e_,points_frag:n_,shadow_vert:i_,shadow_frag:s_,sprite_vert:r_,sprite_frag:o_},yt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Yn={basic:{uniforms:Ke([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ke([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ke([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ke([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ke([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ke([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ke([yt.points,yt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ke([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ke([yt.common,yt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ke([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ke([yt.sprite,yt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:Ke([yt.common,yt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:Ke([yt.lights,yt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Yn.physical={uniforms:Ke([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Nl={r:0,b:0,g:0},a_=new ce,gp=new Bt;gp.set(-1,0,0,0,1,0,0,0,1);function l_(i,t,e,n,s,r){let o=new Nt(0),a=s===!0?0:1,l,c,h=null,f=0,d=null;function u(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let M=_.backgroundBlurriness>0;b=t.get(b,M)}return b}function p(_){let b=!1,M=u(_);M===null?m(o,a):M&&M.isColor&&(m(M,1),b=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,b){let M=u(b);M&&M.isCubeTexture?(c===void 0&&(c=new me(new $s(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:us(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(a_.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gp),c.material.toneMapped=ee.getTransfer(M.colorSpace)!==le,(h!==M||f!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new me(new ss(2,2),new Xn({name:"BackgroundMaterial",uniforms:us(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ee.getTransfer(M.colorSpace)!==le,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,b){_.getRGB(Nl,qh(i)),e.buffers.color.setClear(Nl.r,Nl.g,Nl.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:x,dispose:g}}function c_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(D,O,V,L,B){let X=!1,z=f(D,L,V,O);r!==z&&(r=z,c(r.object)),X=u(D,L,V,B),X&&p(D,L,V,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(D,O,V,L),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,O,V,L){let B=L.wireframe===!0,X=n[O.id];X===void 0&&(X={},n[O.id]=X);let z=D.isInstancedMesh===!0?D.id:0,et=X[z];et===void 0&&(et={},X[z]=et);let $=et[V.id];$===void 0&&($={},et[V.id]=$);let Q=$[B];return Q===void 0&&(Q=d(l()),$[B]=Q),Q}function d(D){let O=[],V=[],L=[];for(let B=0;B<e;B++)O[B]=0,V[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:L,object:D,attributes:{},index:null}}function u(D,O,V,L){let B=r.attributes,X=O.attributes,z=0,et=V.getAttributes();for(let $ in et)if(et[$].location>=0){let nt=B[$],Mt=X[$];if(Mt===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(Mt=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(Mt=D.instanceColor)),nt===void 0||nt.attribute!==Mt||Mt&&nt.data!==Mt.data)return!0;z++}return r.attributesNum!==z||r.index!==L}function p(D,O,V,L){let B={},X=O.attributes,z=0,et=V.getAttributes();for(let $ in et)if(et[$].location>=0){let nt=X[$];nt===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor));let Mt={};Mt.attribute=nt,nt&&nt.data&&(Mt.data=nt.data),B[$]=Mt,z++}r.attributes=B,r.attributesNum=z,r.index=L}function x(){let D=r.newAttributes;for(let O=0,V=D.length;O<V;O++)D[O]=0}function m(D){g(D,0)}function g(D,O){let V=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;V[D]=1,L[D]===0&&(i.enableVertexAttribArray(D),L[D]=1),B[D]!==O&&(i.vertexAttribDivisor(D,O),B[D]=O)}function _(){let D=r.newAttributes,O=r.enabledAttributes;for(let V=0,L=O.length;V<L;V++)O[V]!==D[V]&&(i.disableVertexAttribArray(V),O[V]=0)}function b(D,O,V,L,B,X,z){z===!0?i.vertexAttribIPointer(D,O,V,B,X):i.vertexAttribPointer(D,O,V,L,B,X)}function M(D,O,V,L){x();let B=L.attributes,X=V.getAttributes(),z=O.defaultAttributeValues;for(let et in X){let $=X[et];if($.location>=0){let Q=B[et];if(Q===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){let nt=Q.normalized,Mt=Q.itemSize,Ft=t.get(Q);if(Ft===void 0)continue;let Z=Ft.buffer,mt=Ft.type,vt=Ft.bytesPerElement,Ct=mt===i.INT||mt===i.UNSIGNED_INT||Q.gpuType===ja;if(Q.isInterleavedBufferAttribute){let pt=Q.data,Pt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ve=Q.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Lt=0;Lt<$.locationSize;Lt++)g($.location+Lt,pt.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Lt=0;Lt<$.locationSize;Lt++)m($.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Lt=0;Lt<$.locationSize;Lt++)b($.location+Lt,Mt/$.locationSize,mt,nt,Pt*vt,(ve+Mt/$.locationSize*Lt)*vt,Ct)}else{if(Q.isInstancedBufferAttribute){for(let pt=0;pt<$.locationSize;pt++)g($.location+pt,Q.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pt=0;pt<$.locationSize;pt++)m($.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let pt=0;pt<$.locationSize;pt++)b($.location+pt,Mt/$.locationSize,mt,nt,Mt*vt,Mt/$.locationSize*pt*vt,Ct)}}else if(z!==void 0){let nt=z[et];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv($.location,nt);break;case 3:i.vertexAttrib3fv($.location,nt);break;case 4:i.vertexAttrib4fv($.location,nt);break;default:i.vertexAttrib1fv($.location,nt)}}}}_()}function E(){P();for(let D in n){let O=n[D];for(let V in O){let L=O[V];for(let B in L){let X=L[B];for(let z in X)h(X[z].object),delete X[z];delete L[B]}}delete n[D]}}function T(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let V in O){let L=O[V];for(let B in L){let X=L[B];for(let z in X)h(X[z].object),delete X[z];delete L[B]}}delete n[D.id]}function v(D){for(let O in n){let V=n[O];for(let L in V){let B=V[L];if(B[D.id]===void 0)continue;let X=B[D.id];for(let z in X)h(X[z].object),delete X[z];delete B[D.id]}}}function S(D){for(let O in n){let V=n[O],L=D.isInstancedMesh===!0?D.id:0,B=V[L];if(B!==void 0){for(let X in B){let z=B[X];for(let et in z)h(z[et].object),delete z[et];delete B[X]}delete V[L],Object.keys(V).length===0&&delete n[O]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function h_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function u_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==kn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==hn&&v!==Fn&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:M,maxSamples:E,samples:T}}function d_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new $e,a=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,b=_*4,M=g.clippingState||null;l.value=M,M=h(p,d,b,u);for(let E=0;E!==b;++E)M[E]=e[E];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=u+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=u;b!==x;++b,M+=4)o.copy(f[b]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var fo=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Gr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new $s(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:as});r.uniforms.tEquirect.value=e;let o=new me(s,r),a=e.minFilter;return e.minFilter===mi&&(e.minFilter=rn),new qs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Yf=256,f_=3,p_=20,xp=256,yp=16,m_=3,g_=new F,x_=new Nt,Fl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qs(1,10,null),this._boxMesh=new me(new $s(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=g_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(x_));let m=new qs(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yf,Gh(t))}_fromTexture(t,e){t.mapping===cs||t.mapping===Js?this._setSize(t.image.length===0?Yf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Zf(t,!1,!1),n=Math.log2(t)-f_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===cs||t.mapping===Js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=y_(),this._integrationMaterial=__());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/yp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-m_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(xp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=v_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Zf(i,t,e){return new fo(i,{minFilter:mi,generateMipmaps:t,type:On,colorSpace:Pr,depthBuffer:e})}function po(i,t,e){return new Xn({name:i,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:an,blending:as,depthTest:!1,depthWrite:!1})}function y_(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function __(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function v_(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${p_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function jf(){return po("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Jf(){return po("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function M_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===qa||u===Ya)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new fo(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===qa||u===Ya,x=u===cs||u===Js;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Fl(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Fl(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,u){return u===qa?d.mapping=cs:u===Ya&&(d.mapping=Js),d}function l(d){let u=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function b_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ar("WebGLRenderer: "+n+" extension not supported."),s}}}function S_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,b=m.count>=65535?kr:Or,M=new b(Math.ceil(_/3)*6,1),E=M.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,P=0;S<_;S+=3){let R=v[S+0],D=v[S+1],O=v[S+2];E[P++]=R,E[P++]=D,E[P++]=D,E[P++]=O,E[P++]=O,E[P++]=R}}else{g=m.version;for(let v=0,S=0;v<_;v+=3){let P=v+0,R=v+1,D=v+2;E[S++]=P,E[S++]=R,E[S++]=R,E[S++]=D,E[S++]=D,E[S++]=P}}M.version=g;let T=r.get(p);T&&t.remove(T),r.set(p,M)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function u(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function w_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*o,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let x=0;for(let m=0;m<u;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function E_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ot("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function T_(i,t,e){let n=new WeakMap,s=new Se;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let P=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;u===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let M=a.attributes.position.count*b,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*E*4*f),v=new Ur(T,M,E,f);v.type=Fn,v.needsUpdate=!0;let S=b*4;for(let R=0;R<f;R++){let D=m[R],O=g[R],V=_[R],L=M*E*4*R;for(let B=0;B<D.count;B++){let X=B*S;u===!0&&(s.fromBufferAttribute(D,B),T[L+X+0]=s.x,T[L+X+1]=s.y,T[L+X+2]=s.z,T[L+X+3]=0),p===!0&&(s.fromBufferAttribute(O,B),T[L+X+4]=s.x,T[L+X+5]=s.y,T[L+X+6]=s.z,T[L+X+7]=0),x===!0&&(s.fromBufferAttribute(V,B),T[L+X+8]=s.x,T[L+X+9]=s.y,T[L+X+10]=s.z,T[L+X+11]=V.itemSize===4?s.w:1)}}d={count:f,texture:v,size:new At(M,E)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function A_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var C_={[bh]:"LINEAR_TONE_MAPPING",[Sh]:"REINHARD_TONE_MAPPING",[wh]:"CINEON_TONE_MAPPING",[Eh]:"ACES_FILMIC_TONE_MAPPING",[Ah]:"AGX_TONE_MAPPING",[Ch]:"NEUTRAL_TONE_MAPPING",[Th]:"CUSTOM_TONE_MAPPING"};function R_(i,t,e,n,s,r){let o=new xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new fe;h.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _e([0,2,0,0,2,0],2));let f=new Pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new me(h,f),u=new Qr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,b=[],M=!1;this.setSize=function(E,T){o.setSize(E,T),a!==null&&a.setSize(E,T),l!==null&&l.setSize(E,T);for(let v=0;v<b.length;v++){let S=b[v];S.setSize&&S.setSize(E,T)}},this.setEffects=function(E){b=E,M=b.length>0&&b[0].isRenderPass===!0;let T=o.width,v=o.height;b.length>0&&a===null&&(a=new xn(T,v,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new xn(T,v,{type:On,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&b.some(P=>P.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new pi(T,v),r===!0&&(c.format=gi,c.type=hs)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let P=0;P<b.length;P++){let R=b[P];R.setSize&&R.setSize(T,v),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,T){if(m||E.toneMapping===$n&&b.length===0)return!1;if(_=T,T!==null){let v=T.width,S=T.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return M===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=$n,!0},this.hasRenderPass=function(){return M},this.end=function(E,T){E.toneMapping=g,m=!0;let v=o,S=a;for(let P=0;P<b.length;P++){let R=b[P];R.enabled!==!1&&(R.render(E,S,v,T),R.needsSwap!==!1&&(v=S,S=S===a?l:a))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,f.defines={},ee.getTransfer(p)===le&&(f.defines.SRGB_TRANSFER="");let P=C_[x];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(_),E.render(d,u),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var _p=new on,vp=new pi(1,1),Mp=new Xr(1),bp=new Ur,Sp=new Ea,wp=new Gr,Kf=[],Qf=[],tp=new Float32Array(16),ep=new Float32Array(9),np=new Float32Array(4);function tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Kf[s];if(r===void 0&&(r=new Float32Array(s),Kf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function kl(i,t){let e=Qf[t];e===void 0&&(e=new Int32Array(t),Qf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function I_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function N_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;np.set(n),i.uniformMatrix2fv(this.addr,!1,np),Oe(e,n)}}function U_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;ep.set(n),i.uniformMatrix3fv(this.addr,!1,ep),Oe(e,n)}}function F_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;tp.set(n),i.uniformMatrix4fv(this.addr,!1,tp),Oe(e,n)}}function O_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function H_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function Bl(i){return i.version===0&&(i.compareFunction=Bh,i.needsUpdate=!0),i}function X_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bl(vp):r=_p,e.setTexture2D(t||r,s)}function $_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Sp,s)}function q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bl(Mp):r=wp,e.setTextureCube(t||r,s)}function Y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bp,s)}function Z_(i){switch(i){case 5126:return I_;case 35664:return P_;case 35665:return L_;case 35666:return D_;case 35674:return N_;case 35675:return U_;case 35676:return F_;case 5124:case 35670:return O_;case 35667:case 35671:return k_;case 35668:case 35672:return B_;case 35669:case 35673:return z_;case 5125:return H_;case 36294:return V_;case 36295:return G_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return Y_}}function j_(i,t){i.uniform1fv(this.addr,t)}function J_(i,t){let e=tr(t,this.size,2);i.uniform2fv(this.addr,e)}function K_(i,t){let e=tr(t,this.size,3);i.uniform3fv(this.addr,e)}function Q_(i,t){let e=tr(t,this.size,4);i.uniform4fv(this.addr,e)}function tv(i,t){let e=tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ev(i,t){let e=tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function nv(i,t){let e=tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function iv(i,t){i.uniform1iv(this.addr,t)}function sv(i,t){i.uniform2iv(this.addr,t)}function rv(i,t){i.uniform3iv(this.addr,t)}function ov(i,t){i.uniform4iv(this.addr,t)}function av(i,t){i.uniform1uiv(this.addr,t)}function lv(i,t){i.uniform2uiv(this.addr,t)}function cv(i,t){i.uniform3uiv(this.addr,t)}function hv(i,t){i.uniform4uiv(this.addr,t)}function uv(i,t,e){let n=this.cache,s=t.length,r=kl(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Bl(vp):o=_p;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function dv(i,t,e){let n=this.cache,s=t.length,r=kl(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Sp,r[o])}function fv(i,t,e){let n=this.cache,s=t.length,r=kl(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Bl(Mp):o=wp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function pv(i,t,e){let n=this.cache,s=t.length,r=kl(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bp,r[o])}function mv(i){switch(i){case 5126:return j_;case 35664:return J_;case 35665:return K_;case 35666:return Q_;case 35674:return tv;case 35675:return ev;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return rv;case 35669:case 35673:return ov;case 5125:return av;case 36294:return lv;case 36295:return cv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return pv}}var su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Z_(e.type)}},ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mv(e.type)}},ou=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},nu=/(\w+)(\])?(\[|\.)?/g;function ip(i,t){i.seq.push(t),i.map[t.id]=t}function gv(i,t,e){let n=i.name,s=n.length;for(nu.lastIndex=0;;){let r=nu.exec(n),o=nu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ip(e,c===void 0?new su(a,i,t):new ru(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new ou(a),ip(e,f)),e=f}}}var Qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);gv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function sp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var xv=37297,yv=0;function _v(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var rp=new Bt;function vv(i){ee._getMatrix(rp,ee.workingColorSpace,i);let t=`mat3( ${rp.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Lr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function op(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+_v(i.getShaderSource(t),a)}else return r}function Mv(i,t){let e=vv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bv={[bh]:"Linear",[Sh]:"Reinhard",[wh]:"Cineon",[Eh]:"ACESFilmic",[Ah]:"AgX",[Ch]:"Neutral",[Th]:"Custom"};function Sv(i,t){let e=bv[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ul=new F;function wv(){ee.getLuminanceCoefficients(Ul);let i=Ul.x.toFixed(4),t=Ul.y.toFixed(4),e=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ev(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function Tv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Av(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function uo(i){return i!==""}function ap(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function lp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function au(i){return i.replace(Cv,Rv)}function Rv(i,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return au(e)}var Iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cp(i){return i.replace(Iv,Pv)}function Pv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Lv={[no]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function Dv(i){return Lv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Nv={[Js]:"ENVMAP_MODE_REFRACTION"};function Uv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Nv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fv={[Mh]:"ENVMAP_BLENDING_MULTIPLY",[Cf]:"ENVMAP_BLENDING_MIX",[Rf]:"ENVMAP_BLENDING_ADD"};function Ov(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Fv[i.combine]||"ENVMAP_BLENDING_NONE"}function kv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Dv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Uv(e),f=Ov(e),d=Ev(e),u=Tv(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(uo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(uo).join(`
`),m.length>0&&(m+=`
`)):(x=[hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),m=[hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?qt.tonemapping_pars_fragment:"",e.toneMapping!==$n?Sv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Mv("linearToOutputTexel",e.outputColorSpace),wv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uo).join(`
`)),o=au(o),o=ap(o,e),o=lp(o,e),a=au(a),a=ap(a,e),a=lp(a,e),o=cp(o),a=cp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+o,b=g+m+a,M=sp(s,s.VERTEX_SHADER,_),E=sp(s,s.FRAGMENT_SHADER,b);s.attachShader(p,M),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(M)||"",V=s.getShaderInfoLog(E)||"",L=D.trim(),B=O.trim(),X=V.trim(),z=!0,et=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,E);else{let $=op(s,M,"vertex"),Q=op(s,E,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+$+`
`+Q)}else L!==""?Dt("WebGLProgram: Program Info Log:",L):(B===""||X==="")&&(et=!1);et&&(R.diagnostics={runnable:z,programLog:L,vertexShader:{log:B,prefix:x},fragmentShader:{log:X,prefix:m}})}s.deleteShader(M),s.deleteShader(E),v=new Qs(s,p),S=Av(s,p)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,xv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var Bv=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cu(t),e.set(t,n)),n}},cu=class{constructor(t){this.id=Bv++,this.code=t,this.usedTimes=0}};function zv(i){return i===ki||i===lo||i===co}function Hv(i,t,e,n,s,r){let o=new Vs,a=new lu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,P,R,D,O){let V=R.fog,L=D.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=t.get(v.envMap||B,X),et=d[v.type],$=n.precision;v.precision!==null&&($=n.getMaxPrecision(v.precision),$!==v.precision&&Dt("WebGLProgram.getParameters:",v.precision,"not supported, using",$,"instead."));let Q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,nt=Q!==void 0?Q.length:0,Mt=0;L.morphAttributes.position!==void 0&&(Mt=1),L.morphAttributes.normal!==void 0&&(Mt=2),L.morphAttributes.color!==void 0&&(Mt=3);let Ft,Z,mt,vt;if(et){let xt=Yn[et];Ft=xt.vertexShader,Z=xt.fragmentShader}else{Ft=v.vertexShader,Z=v.fragmentShader;let xt=a.getVertexShaderStage(v),ue=a.getFragmentShaderStage(v);a.update(v,xt,ue),mt=xt.id,vt=ue.id}let Ct=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Pt=D.isInstancedMesh===!0,ve=D.isBatchedMesh===!0,Lt=!!v.map,ie=!!v.matcap,ae=!!z,jt=ae&&z.isPMREMTexture===!0,Te=!!v.aoMap,De=!!v.lightMap,ln=!!v.bumpMap&&v.wireframe===!1,we=!!v.normalMap,zn=!!v.displacementMap,Be=!!v.emissiveMap,vn=!!v.metalnessMap,Mn=!!v.roughnessMap,bn=v.anisotropy>0,k=v.clearcoat>0,Sn=v.diffuseRoughness>0,Me=v.dispersion>0,be=v.retroreflectivity>0,gt=v.iridescence>0,Ne=v.sheen>0,Ut=v.transmission>0,zt=bn&&!!v.anisotropyMap,I=k&&!!v.clearcoatMap,w=k&&!!v.clearcoatNormalMap,G=k&&!!v.clearcoatRoughnessMap,it=Sn&&!!v.diffuseRoughnessMap,tt=gt&&!!v.iridescenceMap,at=gt&&!!v.iridescenceThicknessMap,dt=Ne&&!!v.sheenColorMap,j=Ne&&!!v.sheenRoughnessMap,J=!!v.specularMap,ct=!!v.specularColorMap,N=!!v.specularIntensityMap,K=Ut&&!!v.transmissionMap,Y=Ut&&!!v.thicknessMap,ht=!!v.gradientMap,ot=!!v.alphaMap,lt=v.alphaTest>0,Rt=!!v.alphaHash,$t=!!v.extensions,st=$n;v.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(st=i.toneMapping);let It=jt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Gt={shaderID:et,shaderType:v.type,shaderName:v.name,vertexShader:Ft,fragmentShader:Z,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:vt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:$,batching:ve,batchingColor:ve&&D._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&D.instanceColor!==null,instancingMorph:Pt&&D.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Lt,matcap:ie,envMap:ae,envMapMode:ae&&z.mapping,envMapPMREM:jt,envMapMaxLod:jt?It.length-1:null,envMapSize:jt?It[0].width:null,aoMap:Te,lightMap:De,bumpMap:ln,normalMap:we,displacementMap:zn,emissiveMap:Be,normalMapObjectSpace:we&&v.normalMapType===Lf,normalMapTangentSpace:we&&v.normalMapType===Ll,packedNormalMap:we&&v.normalMapType===Ll&&zv(v.normalMap.format),metalnessMap:vn,roughnessMap:Mn,anisotropy:bn,anisotropyMap:zt,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:Sn,diffuseRoughnessMap:it,dispersion:Me,retroreflection:be,iridescence:gt,iridescenceMap:tt,iridescenceThicknessMap:at,sheen:Ne,sheenColorMap:dt,sheenRoughnessMap:j,specularMap:J,specularColorMap:ct,specularIntensityMap:N,transmission:Ut,transmissionMap:K,thicknessMap:Y,gradientMap:ht,opaque:v.transparent===!1&&v.blending===js&&v.alphaToCoverage===!1,alphaMap:ot,alphaTest:lt,alphaHash:Rt,combine:v.combine,mapUv:Lt&&u(v.map.channel),aoMapUv:Te&&u(v.aoMap.channel),lightMapUv:De&&u(v.lightMap.channel),bumpMapUv:ln&&u(v.bumpMap.channel),normalMapUv:we&&u(v.normalMap.channel),displacementMapUv:zn&&u(v.displacementMap.channel),emissiveMapUv:Be&&u(v.emissiveMap.channel),metalnessMapUv:vn&&u(v.metalnessMap.channel),roughnessMapUv:Mn&&u(v.roughnessMap.channel),anisotropyMapUv:zt&&u(v.anisotropyMap.channel),clearcoatMapUv:I&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:at&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&u(v.sheenRoughnessMap.channel),specularMapUv:J&&u(v.specularMap.channel),specularColorMapUv:ct&&u(v.specularColorMap.channel),specularIntensityMapUv:N&&u(v.specularIntensityMap.channel),transmissionMapUv:K&&u(v.transmissionMap.channel),thicknessMapUv:Y&&u(v.thicknessMap.channel),alphaMapUv:ot&&u(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(we||bn),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Lt||ot),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&we===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:Mt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Lt&&v.map.isVideoTexture===!0&&ee.getTransfer(v.map.colorSpace)===le,decodeVideoTextureEmissive:Be&&v.emissiveMap.isVideoTexture===!0&&ee.getTransfer(v.emissiveMap.colorSpace)===le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===We,flipSided:v.side===an,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$t&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&v.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)S.push(P),S.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let S=d[v.type],P;if(S){let R=Yn[S];P=Xf.clone(R.uniforms)}else P=v.uniforms;return P}function b(v,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new kv(i,S,v,s),c.push(P),h.set(S,P)),P}function M(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:T}}function Vv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Gv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function up(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,p,x,m,g){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:u,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[t]=_):(_.id=d.id,_.object=d,_.geometry=u,_.material=p,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,u,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let b=a(d,u,p,x,m,g);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(d,u,p,x,m,g){let _=a(d,u,p,x,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,u){e.length>1&&e.sort(d||Gv),n.length>1&&n.sort(u||up),s.length>1&&s.sort(u||up)}function f(){for(let d=t,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Wv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new dp,i.set(n,[o])):s>=r.length?(o=new dp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Nt};break;case"SpotLight":e={position:new F,direction:new F,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function $v(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var qv=0;function Yv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Zv(i){let t=new Xv,e=$v(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new ce,o=new ce;function a(c){let h=0,f=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let u=0,p=0,x=0,m=0,g=0,_=0,b=0,M=0,E=0,T=0,v=0,S=0,P=0,R=0;c.sort(Yv);for(let O=0,V=c.length;O<V;O++){let L=c[O],B=L.color,X=L.intensity,z=L.distance,et=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ki?et=L.shadow.map.texture:et=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*X,f+=B.g*X,d+=B.b*X;else if(L.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(L.sh.coefficients[$],X);R++}else if(L.isSunLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,nt=e.get(L);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[p]=nt,n.sunShadowMap[p]=et;let Mt=Q.getViewportCount();for(let Ft=0;Ft<Mt;Ft++)n.sunShadowMatrix[x+Ft]=Q.getMatrix(Ft),n.sunShadowCascade[x+Ft]=Q._cascadeData[Ft];x+=Mt,p++}n.sun[u]=$,u++}else if(L.isDirectionalLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,nt=e.get(L);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize=Q.mapSize,n.directionalShadow[m]=nt,n.directionalShadowMap[m]=et,n.directionalShadowMatrix[m]=L.shadow.matrix,E++}n.directional[m]=$,m++}else if(L.isSpotLight){let $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(B).multiplyScalar(X),$.distance=z,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[_]=$;let Q=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,Q.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[_]=Q.matrix,L.castShadow){let nt=e.get(L);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize=Q.mapSize,n.spotShadow[_]=nt,n.spotShadowMap[_]=et,v++}_++}else if(L.isRectAreaLight){let $=t.get(L);$.color.copy(B).multiplyScalar(X),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=$,b++}else if(L.isPointLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let Q=L.shadow,nt=e.get(L);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize=Q.mapSize,nt.shadowCameraNear=Q.camera.near,nt.shadowCameraFar=Q.camera.far,n.pointShadow[g]=nt,n.pointShadowMap[g]=et,n.pointShadowMatrix[g]=L.shadow.matrix,T++}n.point[g]=$,g++}else if(L.isHemisphereLight){let $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(X),$.groundColor.copy(L.groundColor).multiplyScalar(X),n.hemi[M]=$,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let D=n.hash;(D.sunLength!==u||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==b||D.hemiLength!==M||D.numSunShadows!==p||D.numDirectionalShadows!==E||D.numPointShadows!==T||D.numSpotShadows!==v||D.numSpotMaps!==S||D.numLightProbes!==R)&&(n.sun.length=u,n.directional.length=m,n.spot.length=_,n.rectArea.length=b,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,D.sunLength=u,D.directionalLength=m,D.pointLength=g,D.spotLength=_,D.rectAreaLength=b,D.hemiLength=M,D.numSunShadows=p,D.numDirectionalShadows=E,D.numPointShadows=T,D.numSpotShadows=v,D.numSpotMaps=S,D.numLightProbes=R,n.version=qv++)}function l(c,h){let f=0,d=0,u=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let M=c[_];if(M.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(M.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function fp(i){let t=new Zv(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function jv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new fp(i),t.set(s,[a])):r>=o.length?(a=new fp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Qv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],tM=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],pp=new ce,ho=new F,iu=new F;function eM(i,t,e){let n=new Ri,s=new At,r=new At,o=new Se,a=new La,l=new Da,c={},h=e.maxTextureSize,f={[Oi]:an,[an]:Oi,[We]:We},d=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Jv,fragmentShader:Kv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new fe;p.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=no;let g=this.type;this.render=function(T,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===cf&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=no);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(as),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=g!==this.type;V&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=T.length;L<B;L++){let X=T[L],z=X.shadow;if(z===void 0){Dt("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let et=z.getFrameExtents();s.multiply(et),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,z.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=$,z.map===null||V===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Zs){if(X.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new xn(s.x,s.y,{format:ki,type:On,minFilter:rn,magFilter:rn,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new pi(s.x,s.y,Fn),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=ui,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ge,z.map.depthTexture.magFilter=Ge}else X.isPointLight?(z.map=new fo(s.x),z.map.depthTexture=new Xr(s.x,Un)):(z.map=new xn(s.x,s.y),z.map.depthTexture=new pi(s.x,s.y,Un)),z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=ui,this.type===no?(z.map.depthTexture.compareFunction=$?kh:Oh,z.map.depthTexture.minFilter=rn,z.map.depthTexture.magFilter=rn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ge,z.map.depthTexture.magFilter=Ge);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();X.isPointLight!==!0&&z.updateMatrices(X,S);let nt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let Mt=0;Mt<Q;Mt++){let Ft=z.getCamera(Mt);if(X.isPointLight){let Z=z.camera,mt=z.matrix,vt=X.distance||Z.far;vt!==Z.far&&(Z.far=vt,Z.updateProjectionMatrix()),ho.setFromMatrixPosition(X.matrixWorld),Z.position.copy(ho),iu.copy(Z.position),iu.add(Qv[Mt]),Z.up.copy(tM[Mt]),Z.lookAt(iu),Z.updateMatrixWorld(),mt.makeTranslation(-ho.x,-ho.y,-ho.z),pp.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(pp,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(z.map),i.clear());let Z=z.getViewport(Mt);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(o)}n=z.getFrustum(Mt),M(v,S,Ft,X,nt,this.type)}z.isPointLightShadow!==!0&&this.type===Zs&&_(z,S),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,R,D)};function _(T,v){let S=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new xn(s.x,s.y,{format:ki,type:On}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(v,null,S,d,x,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(v,null,S,u,x,null)}function b(T,v,S,P){let R=null,D=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)R=D;else if(R=S.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=R.uuid,V=v.uuid,L=c[O];L===void 0&&(L={},c[O]=L);let B=L[V];B===void 0&&(B=R.clone(),L[V]=B,v.addEventListener("dispose",E)),R=B}if(R.visible=v.visible,R.wireframe=v.wireframe,P===Zs?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:f[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=S}return R}function M(T,v,S,P,R,D){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===Zs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let L=t.update(T),B=T.material;if(Array.isArray(B)){let X=L.groups;for(let z=0,et=X.length;z<et;z++){let $=X[z],Q=B[$.materialIndex];if(Q&&Q.visible){let nt=b(T,Q,P,D);T.onBeforeShadow(i,T,v,S,L,nt,$),i.renderBufferDirect(S,null,L,nt,T,$),T.onAfterShadow(i,T,v,S,L,nt,$)}}}else if(B.visible){let X=b(T,B,P,D);T.onBeforeShadow(i,T,v,S,L,X,null),i.renderBufferDirect(S,null,L,X,T,null),T.onAfterShadow(i,T,v,S,L,X,null)}}let V=T.children;for(let L=0,B=V.length;L<B;L++)M(V[L],v,S,P,R,D)}function E(T){T.target.removeEventListener("dispose",E);for(let S in c){let P=c[S],R=T.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function nM(i,t){function e(){let N=!1,K=new Se,Y=null,ht=new Se(0,0,0,0);return{setMask:function(ot){Y!==ot&&!N&&(i.colorMask(ot,ot,ot,ot),Y=ot)},setLocked:function(ot){N=ot},setClear:function(ot,lt,Rt,$t,st){st===!0&&(ot*=$t,lt*=$t,Rt*=$t),K.set(ot,lt,Rt,$t),ht.equals(K)===!1&&(i.clearColor(ot,lt,Rt,$t),ht.copy(K))},reset:function(){N=!1,Y=null,ht.set(-1,0,0,0)}}}function n(){let N=!1,K=!1,Y=null,ht=null,ot=null;return{setReversed:function(lt){if(K!==lt){let Rt=t.get("EXT_clip_control");lt?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),K=lt;let $t=ot;ot=null,this.setClear($t)}},getReversed:function(){return K},setTest:function(lt){lt?pt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(lt){Y!==lt&&!N&&(i.depthMask(lt),Y=lt)},setFunc:function(lt){if(K&&(lt=Vf[lt]),ht!==lt){switch(lt){case fa:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case _a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=lt}},setLocked:function(lt){N=lt},setClear:function(lt){ot!==lt&&(ot=lt,K&&(lt=1-lt),i.clearDepth(lt))},reset:function(){N=!1,Y=null,ht=null,ot=null,K=!1}}}function s(){let N=!1,K=null,Y=null,ht=null,ot=null,lt=null,Rt=null,$t=null,st=null;return{setTest:function(It){N||(It?pt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(It){K!==It&&!N&&(i.stencilMask(It),K=It)},setFunc:function(It,Gt,xt){(Y!==It||ht!==Gt||ot!==xt)&&(i.stencilFunc(It,Gt,xt),Y=It,ht=Gt,ot=xt)},setOp:function(It,Gt,xt){(lt!==It||Rt!==Gt||$t!==xt)&&(i.stencilOp(It,Gt,xt),lt=It,Rt=Gt,$t=xt)},setLocked:function(It){N=It},setClear:function(It){st!==It&&(i.clearStencil(It),st=It)},reset:function(){N=!1,K=null,Y=null,ht=null,ot=null,lt=null,Rt=null,$t=null,st=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,p=[],x=null,m=!1,g=null,_=null,b=null,M=null,E=null,T=null,v=null,S=new Nt(0,0,0),P=0,R=!1,D=null,O=null,V=null,L=null,B=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,et=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec($)[1]),z=et>=1):$.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),z=et>=2);let Q=null,nt={},Mt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),Z=new Se().fromArray(Mt),mt=new Se().fromArray(Ft);function vt(N,K,Y,ht){let ot=new Uint8Array(4),lt=i.createTexture();i.bindTexture(N,lt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<Y;Rt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(K+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return lt}let Ct={};Ct[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(Os),ln(!1),we(mh),pt(i.CULL_FACE),Te(as);function pt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Pt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ve(N,K){return d[N]!==K?(i.bindFramebuffer(N,K),d[N]=K,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=K),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Lt(N,K){let Y=p,ht=!1;if(N){Y=u.get(K),Y===void 0&&(Y=[],u.set(K,Y));let ot=N.textures;if(Y.length!==ot.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Rt=ot.length;lt<Rt;lt++)Y[lt]=i.COLOR_ATTACHMENT0+lt;Y.length=ot.length,ht=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ht=!0);ht&&i.drawBuffers(Y)}function ie(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let ae={[ls]:i.FUNC_ADD,[uf]:i.FUNC_SUBTRACT,[df]:i.FUNC_REVERSE_SUBTRACT};ae[ff]=i.MIN,ae[pf]=i.MAX;let jt={[mf]:i.ZERO,[gf]:i.ONE,[xf]:i.SRC_COLOR,[_h]:i.SRC_ALPHA,[Sf]:i.SRC_ALPHA_SATURATE,[Mf]:i.DST_COLOR,[_f]:i.DST_ALPHA,[yf]:i.ONE_MINUS_SRC_COLOR,[vh]:i.ONE_MINUS_SRC_ALPHA,[bf]:i.ONE_MINUS_DST_COLOR,[vf]:i.ONE_MINUS_DST_ALPHA,[wf]:i.CONSTANT_COLOR,[Ef]:i.ONE_MINUS_CONSTANT_COLOR,[Tf]:i.CONSTANT_ALPHA,[Af]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(N,K,Y,ht,ot,lt,Rt,$t,st,It){if(N===as){m===!0&&(Pt(i.BLEND),m=!1);return}if(m===!1&&(pt(i.BLEND),m=!0),N!==hf){if(N!==g||It!==R){if((_!==ls||E!==ls)&&(i.blendEquation(i.FUNC_ADD),_=ls,E=ls),It)switch(N){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gh:i.blendFunc(i.ONE,i.ONE);break;case xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",N);break}else switch(N){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xh:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",N);break}b=null,M=null,T=null,v=null,S.set(0,0,0),P=0,g=N,R=It}return}ot=ot||K,lt=lt||Y,Rt=Rt||ht,(K!==_||ot!==E)&&(i.blendEquationSeparate(ae[K],ae[ot]),_=K,E=ot),(Y!==b||ht!==M||lt!==T||Rt!==v)&&(i.blendFuncSeparate(jt[Y],jt[ht],jt[lt],jt[Rt]),b=Y,M=ht,T=lt,v=Rt),($t.equals(S)===!1||st!==P)&&(i.blendColor($t.r,$t.g,$t.b,st),S.copy($t),P=st),g=N,R=!1}function De(N,K){N.side===We?Pt(i.CULL_FACE):pt(i.CULL_FACE);let Y=N.side===an;K&&(Y=!Y),ln(Y),N.blending===js&&N.transparent===!1?Te(as):Te(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ht=N.stencilWrite;a.setTest(ht),ht&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Be(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ln(N){D!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),D=N)}function we(N){N!==af?(pt(i.CULL_FACE),N!==O&&(N===mh?i.cullFace(i.BACK):N===lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),O=N}function zn(N){N!==V&&(z&&i.lineWidth(N),V=N)}function Be(N,K,Y){N?(pt(i.POLYGON_OFFSET_FILL),(L!==K||B!==Y)&&(L=K,B=Y,o.getReversed()&&(K=-K,Y=-Y),i.polygonOffset(K,Y))):Pt(i.POLYGON_OFFSET_FILL)}function vn(N){N?pt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function Mn(N){N===void 0&&(N=i.TEXTURE0+X-1),Q!==N&&(i.activeTexture(N),Q=N)}function bn(N,K,Y){Y===void 0&&(Q===null?Y=i.TEXTURE0+X-1:Y=Q);let ht=nt[Y];ht===void 0&&(ht={type:void 0,texture:void 0},nt[Y]=ht),(ht.type!==N||ht.texture!==K)&&(Q!==Y&&(i.activeTexture(Y),Q=Y),i.bindTexture(N,K||Ct[N]),ht.type=N,ht.texture=K)}function k(){let N=nt[Q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Sn(){try{i.compressedTexImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function be(){try{i.texSubImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function gt(){try{i.texSubImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function Ne(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function zt(){try{i.texStorage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function I(){try{i.texStorage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function w(){try{i.texImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function G(){try{i.texImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function it(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function tt(N,K){f[N]!==K&&(i.pixelStorei(N,K),f[N]=K)}function at(N){Z.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Z.copy(N))}function dt(N){mt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),mt.copy(N))}function j(N,K){let Y=c.get(K);Y===void 0&&(Y=new WeakMap,c.set(K,Y));let ht=Y.get(N);ht===void 0&&(ht=i.getUniformBlockIndex(K,N.name),i.uniformBlockBinding(K,ht,ht),Y.set(N,ht))}function J(N,K,Y){let ot=c.get(K).get(N);l[ot]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,ot,Y),l[ot]=Y)}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,nt={},d={},l={},u=new WeakMap,p=[],x=null,m=!1,g=null,_=null,b=null,M=null,E=null,T=null,v=null,S=new Nt(0,0,0),P=0,R=!1,D=null,O=null,V=null,L=null,B=null,Z.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Pt,bindFramebuffer:ve,drawBuffers:Lt,useProgram:ie,setBlending:Te,setMaterial:De,setFlipSided:ln,setCullFace:we,setLineWidth:zn,setPolygonOffset:Be,setScissorTest:vn,activeTexture:Mn,bindTexture:bn,unbindTexture:k,compressedTexImage2D:Sn,compressedTexImage3D:Me,texImage2D:w,texImage3D:G,pixelStorei:tt,getParameter:it,updateUBOMapping:j,uniformBlockBinding:J,texStorage2D:zt,texStorage3D:I,texSubImage2D:be,texSubImage3D:gt,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Ut,scissor:at,viewport:dt,reset:ct}}function iM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,f=new Set,d,u=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return m?new OffscreenCanvas(I,w):Dr("canvas")}function _(I,w,G){let it=1,tt=zt(I);if((tt.width>G||tt.height>G)&&(it=G/Math.max(tt.width,tt.height)),it<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let at=Math.floor(it*tt.width),dt=Math.floor(it*tt.height);d===void 0&&(d=g(at,dt));let j=w?g(at,dt):d;return j.width=at,j.height=dt,j.getContext("2d").drawImage(I,0,0,at,dt),Dt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+at+"x"+dt+")."),j}else return"data"in I&&Dt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function b(I){return I.generateMipmaps}function M(I){i.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(I,w,G,it,tt,at=!1){if(I!==null){if(i[I]!==void 0)return i[I];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let dt;it&&(dt=t.get("EXT_texture_norm16"),dt||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8),G===i.UNSIGNED_SHORT&&dt&&(j=dt.R16_EXT),G===i.SHORT&&dt&&(j=dt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),w===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8),G===i.UNSIGNED_SHORT&&dt&&(j=dt.RG16_EXT),G===i.SHORT&&dt&&(j=dt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&dt&&(j=dt.RGB16_EXT),G===i.SHORT&&dt&&(j=dt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),w===i.RGBA){let J=at?Lr:ee.getTransfer(tt);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=J===le?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&dt&&(j=dt.RGBA16_EXT),G===i.SHORT&&dt&&(j=dt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(I,w){let G;return I?w===null||w===Un||w===hs?G=i.DEPTH24_STENCIL8:w===Fn?G=i.DEPTH32F_STENCIL8:w===Ks&&(G=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Un||w===hs?G=i.DEPTH_COMPONENT24:w===Fn?G=i.DEPTH_COMPONENT32F:w===Ks&&(G=i.DEPTH_COMPONENT16),G}function S(I,w){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ge&&I.minFilter!==rn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function P(I){let w=new WeakRef(I);n.get(I).__ref=w,p.add(w),x.register(I,w,w)}function R(I){let w=n.get(I).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function D(I){V(I.target)}function O(I){L(I.target)}function V(I){I.removeEventListener("dispose",D),R(I),X(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function L(I){I.removeEventListener("dispose",O),R(I),et(I)}function B(){for(let I of p){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):V(w))}p.clear(),f.clear()}function X(I){let w=n.get(I);if(w.__webglInit===void 0)return;let G=I.source,it=u.get(G);if(it){let tt=it[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&z(I),Object.keys(it).length===0&&u.delete(G)}n.remove(I)}function z(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let G=I.source,it=u.get(G);delete it[w.__cacheKey],o.memory.textures--}function et(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&V(G),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(w.__webglFramebuffer[tt]))for(let at=0;at<w.__webglFramebuffer[tt].length;at++)i.deleteFramebuffer(w.__webglFramebuffer[tt][at]);else i.deleteFramebuffer(w.__webglFramebuffer[tt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[tt])}else{if(Array.isArray(w.__webglFramebuffer))for(let tt=0;tt<w.__webglFramebuffer.length;tt++)i.deleteFramebuffer(w.__webglFramebuffer[tt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let tt=0;tt<w.__webglColorRenderbuffer.length;tt++)w.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[tt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let it=I.textures;for(let tt=0,at=it.length;tt<at;tt++){let dt=n.get(it[tt]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(it[tt])}n.remove(I)}let $=0;function Q(){$=0}function nt(){return $}function Mt(I){$=I}function Ft(){let I=$;return I>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,I}function Z(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function mt(I,w){let G=n.get(I);if(I.isVideoTexture&&Ne(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let it=I.image;if(it===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{De(G,I,w);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function vt(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){De(G,I,w);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function Ct(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){De(G,I,w);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function pt(I,w){let G=n.get(I);if(I.version>0&&G.__version!==I.version){ln(G,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let Pt={[va]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},ve={[Ge]:i.NEAREST,[If]:i.NEAREST_MIPMAP_NEAREST,[io]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[Za]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},Lt={[Nf]:i.NEVER,[Bh]:i.ALWAYS,[Uf]:i.LESS,[Oh]:i.LEQUAL,[Ff]:i.EQUAL,[kh]:i.GEQUAL,[Of]:i.GREATER,[kf]:i.NOTEQUAL};function ie(I,w){if(w.type===Fn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===rn||w.magFilter===Za||w.magFilter===io||w.magFilter===mi||w.minFilter===rn||w.minFilter===Za||w.minFilter===io||w.minFilter===mi)&&Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Pt[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Pt[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Pt[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ve[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ve[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Lt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ge||w.minFilter!==io&&w.minFilter!==mi||w.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ae(I,w){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",D),P(w));let it=w.source,tt=u.get(it);tt===void 0&&(tt={},u.set(it,tt));let at=Z(w);if(at!==I.__cacheKey){tt[at]===void 0&&(tt[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[at].usedTimes++;let dt=tt[I.__cacheKey];dt!==void 0&&(tt[I.__cacheKey].usedTimes--,dt.usedTimes===0&&z(w)),I.__cacheKey=at,I.__webglTexture=tt[at].texture}return G}function jt(I,w,G){return Math.floor(Math.floor(I/G)/w)}function Te(I,w,G,it){let at=I.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,it,w.data);else{at.sort((N,K)=>N.start-K.start);let dt=0;for(let N=1;N<at.length;N++){let K=at[dt],Y=at[N],ht=K.start+K.count,ot=jt(Y.start,w.width,4),lt=jt(K.start,w.width,4);Y.start<=ht+1&&ot===lt&&jt(Y.start+Y.count-1,w.width,4)===ot?K.count=Math.max(K.count,Y.start+Y.count-K.start):(++dt,at[dt]=Y)}at.length=dt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let N=0,K=at.length;N<K;N++){let Y=at[N],ht=Math.floor(Y.start/4),ot=Math.ceil(Y.count/4),lt=ht%w.width,Rt=Math.floor(ht/w.width),$t=ot,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(i.TEXTURE_2D,0,lt,Rt,$t,st,G,it,w.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function De(I,w,G){let it=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(it=i.TEXTURE_3D);let tt=ae(I,w),at=w.source;e.bindTexture(it,I.__webglTexture,i.TEXTURE0+G);let dt=n.get(at);if(at.version!==dt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let st=ee.getPrimaries(ee.workingColorSpace),It=w.colorSpace===xi?null:ee.getPrimaries(w.colorSpace),Gt=w.colorSpace===xi||st===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let J=_(w.image,!1,s.maxTextureSize);J=Ut(w,J);let ct=r.convert(w.format,w.colorSpace),N=r.convert(w.type),K=T(w.internalFormat,ct,N,w.normalized,w.colorSpace,w.isVideoTexture);ie(it,w);let Y,ht=w.mipmaps,ot=w.isVideoTexture!==!0,lt=dt.__version===void 0||tt===!0,Rt=at.dataReady,$t=S(w,J);if(w.isDepthTexture)K=v(w.format===gi,w.type),lt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,K,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,K,J.width,J.height,0,ct,N,null));else if(w.isDataTexture)if(ht.length>0){ot&&lt&&e.texStorage2D(i.TEXTURE_2D,$t,K,ht[0].width,ht[0].height);for(let st=0,It=ht.length;st<It;st++)Y=ht[st],ot?Rt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ct,N,Y.data):e.texImage2D(i.TEXTURE_2D,st,K,Y.width,Y.height,0,ct,N,Y.data);w.generateMipmaps=!1}else ot?(lt&&e.texStorage2D(i.TEXTURE_2D,$t,K,J.width,J.height),Rt&&Te(w,J,ct,N)):e.texImage2D(i.TEXTURE_2D,0,K,J.width,J.height,0,ct,N,J.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ot&&lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,K,ht[0].width,ht[0].height,J.depth);for(let st=0,It=ht.length;st<It;st++)if(Y=ht[st],w.format!==kn)if(ct!==null)if(ot){if(Rt)if(w.layerUpdates.size>0){let Gt=jh(Y.width,Y.height,w.format,w.type);for(let xt of w.layerUpdates){let ue=Y.data.subarray(xt*Gt/Y.data.BYTES_PER_ELEMENT,(xt+1)*Gt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,xt,Y.width,Y.height,1,ct,ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,J.depth,ct,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,K,Y.width,Y.height,J.depth,0,Y.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,J.depth,ct,N,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,K,Y.width,Y.height,J.depth,0,ct,N,Y.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ot&&lt&&e.texStorage2D(i.TEXTURE_2D,$t,K,ht[0].width,ht[0].height);for(let st=0,It=ht.length;st<It;st++)Y=ht[st],w.format!==kn?ct!==null?ot?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ct,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,st,K,Y.width,Y.height,0,Y.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Rt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ct,N,Y.data):e.texImage2D(i.TEXTURE_2D,st,K,Y.width,Y.height,0,ct,N,Y.data)}else if(w.isDataArrayTexture)if(ot){if(lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,K,J.width,J.height,J.depth),Rt)if(w.layerUpdates.size>0){let st=jh(J.width,J.height,w.format,w.type);for(let It of w.layerUpdates){let Gt=J.data.subarray(It*st/J.data.BYTES_PER_ELEMENT,(It+1)*st/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,It,J.width,J.height,1,ct,N,Gt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ct,N,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,K,J.width,J.height,J.depth,0,ct,N,J.data);else if(w.isData3DTexture)ot?(lt&&e.texStorage3D(i.TEXTURE_3D,$t,K,J.width,J.height,J.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ct,N,J.data)):e.texImage3D(i.TEXTURE_3D,0,K,J.width,J.height,J.depth,0,ct,N,J.data);else if(w.isFramebufferTexture){if(lt)if(ot)e.texStorage2D(i.TEXTURE_2D,$t,K,J.width,J.height);else{let st=J.width,It=J.height;for(let Gt=0;Gt<$t;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,K,st,It,0,ct,N,null),st>>=1,It>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let st=i.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),J.parentNode!==st){st.appendChild(J),f.add(w),st.onpaint=It=>{let Gt=It.changedElements;for(let xt of f)Gt.includes(xt.image)&&(xt.needsUpdate=!0)},st.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let Gt=i.RGBA,xt=i.RGBA,ue=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Gt,xt,ue,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(ot&&lt){let st=zt(ht[0]);e.texStorage2D(i.TEXTURE_2D,$t,K,st.width,st.height)}for(let st=0,It=ht.length;st<It;st++)Y=ht[st],ot?Rt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ct,N,Y):e.texImage2D(i.TEXTURE_2D,st,K,ct,N,Y);w.generateMipmaps=!1}else if(ot){if(lt){let st=zt(J);e.texStorage2D(i.TEXTURE_2D,$t,K,st.width,st.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,N,J)}else e.texImage2D(i.TEXTURE_2D,0,K,ct,N,J);b(w)&&w.mipmapsAutoUpdate===!0&&M(it),dt.__version=at.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ln(I,w,G){if(w.image.length!==6)return;let it=ae(I,w),tt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let at=n.get(tt);if(tt.version!==at.__version||it===!0){e.activeTexture(i.TEXTURE0+G);let dt=ee.getPrimaries(ee.workingColorSpace),j=w.colorSpace===xi?null:ee.getPrimaries(w.colorSpace),J=w.colorSpace===xi||dt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ct=w.isCompressedTexture||w.image[0].isCompressedTexture,N=w.image[0]&&w.image[0].isDataTexture,K=[];for(let xt=0;xt<6;xt++)!ct&&!N?K[xt]=_(w.image[xt],!0,s.maxCubemapSize):K[xt]=N?w.image[xt].image:w.image[xt],K[xt]=Ut(w,K[xt]);let Y=K[0],ht=r.convert(w.format,w.colorSpace),ot=r.convert(w.type),lt=T(w.internalFormat,ht,ot,w.normalized,w.colorSpace),Rt=w.isVideoTexture!==!0,$t=at.__version===void 0||it===!0,st=tt.dataReady,It=S(w,Y);ie(i.TEXTURE_CUBE_MAP,w);let Gt;if(w.isDepthTexture){if(lt=v(w.format===gi,w.type),$t)if(Rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,lt,Y.width,Y.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,lt,Y.width,Y.height,0,ht,ot,null)}else if(ct){Rt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,lt,Y.width,Y.height);for(let xt=0;xt<6;xt++){Gt=K[xt].mipmaps;for(let ue=0;ue<Gt.length;ue++){let ze=Gt[ue];w.format!==kn?ht!==null?Rt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue,0,0,ze.width,ze.height,ht,ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue,lt,ze.width,ze.height,0,ze.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue,0,0,ze.width,ze.height,ht,ot,ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue,lt,ze.width,ze.height,0,ht,ot,ze.data)}}}else{if(Gt=w.mipmaps,Rt&&$t){Gt.length>0&&It++;let xt=zt(K[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,lt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(N){Rt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,K[xt].width,K[xt].height,ht,ot,K[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,lt,K[xt].width,K[xt].height,0,ht,ot,K[xt].data);for(let ue=0;ue<Gt.length;ue++){let Mi=Gt[ue].image[xt].image;Rt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue+1,0,0,Mi.width,Mi.height,ht,ot,Mi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue+1,lt,Mi.width,Mi.height,0,ht,ot,Mi.data)}}else{Rt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ht,ot,K[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,lt,ht,ot,K[xt]);for(let ue=0;ue<Gt.length;ue++){let ze=Gt[ue];Rt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue+1,0,0,ht,ot,ze.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue+1,lt,ht,ot,ze.image[xt])}}}b(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),at.__version=tt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function we(I,w,G,it,tt,at){let dt=r.convert(G.format,G.colorSpace),j=r.convert(G.type),J=T(G.internalFormat,dt,j,G.normalized,G.colorSpace),ct=n.get(w),N=n.get(G);if(N.__renderTarget=w,!ct.__hasExternalTextures){let K=Math.max(1,w.width>>at),Y=Math.max(1,w.height>>at);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,at,J,K,Y,w.depth,0,dt,j,null):e.texImage2D(tt,at,J,K,Y,0,dt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),gt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,tt,N.__webglTexture,0,be(w)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,tt,N.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function zn(I,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let it=w.depthTexture,tt=it&&it.isDepthTexture?it.type:null,at=v(w.stencilBuffer,tt),dt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(w),at,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(w),at,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,at,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,I)}else{let it=w.textures;for(let tt=0;tt<it.length;tt++){let at=it[tt],dt=r.convert(at.format,at.colorSpace),j=r.convert(at.type),J=T(at.internalFormat,dt,j,at.normalized,at.colorSpace);gt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(w),J,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(w),J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(I,w,G){let it=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(w.depthTexture);tt.__renderTarget=w;let at=it?w.depthTexture.image[0]:w.depthTexture.image;(!tt.__webglTexture||at.width!==w.width||at.height!==w.height)&&(at.width=w.width,at.height=w.height,w.depthTexture.needsUpdate=!0),it?pt(w.depthTexture,0):mt(w.depthTexture,0);let dt=tt.__webglTexture,j=be(w),J=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ct=w.depthTexture.format===gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ui)gt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,dt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,dt,0);else if(w.depthTexture.format===gi)gt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,dt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vn(I){let w=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let it=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),it){let tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,it.removeEventListener("dispose",tt)};it.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=it}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let it=0;it<6;it++)Be(w.__webglFramebuffer[it],I,it);else I.texture.mipmaps.length>0?Be(w.__webglFramebuffer[0],I,0):Be(w.__webglFramebuffer,I,0);else if(G){w.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[it]),w.__webglDepthbuffer[it]===void 0)w.__webglDepthbuffer[it]=i.createRenderbuffer(),zn(w.__webglDepthbuffer[it],I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=w.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,at)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),zn(w.__webglDepthbuffer,I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mn(I,w,G){let it=n.get(I);w!==void 0&&we(it.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&vn(I)}function bn(I){let w=I.texture,G=n.get(I),it=n.get(w);I.addEventListener("dispose",O),P(I);let tt=I.textures,at=I.isWebGLCubeRenderTarget===!0,dt=tt.length>1;if(dt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=w.version,o.memory.textures++),at){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let J=0;J<w.mipmaps.length;J++)G.__webglFramebuffer[j][J]=i.createFramebuffer()}else G.__webglFramebuffer[j]=i.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)G.__webglFramebuffer[j]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(dt)for(let j=0,J=tt.length;j<J;j++){let ct=n.get(tt[j]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&gt(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let J=tt[j];G.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let ct=r.convert(J.format,J.colorSpace),N=r.convert(J.type),K=T(J.internalFormat,ct,N,J.normalized,J.colorSpace,I.isXRRenderTarget===!0),Y=be(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,K,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,G.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),zn(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),ie(i.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)we(G.__webglFramebuffer[j][J],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,J);else we(G.__webglFramebuffer[j],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let j=0,J=tt.length;j<J;j++){let ct=tt[j],N=n.get(ct),K=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,N.__webglTexture),ie(K,ct),we(G.__webglFramebuffer,I,ct,i.COLOR_ATTACHMENT0+j,K,0),b(ct)&&M(K)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,it.__webglTexture),ie(j,w),w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)we(G.__webglFramebuffer[J],I,w,i.COLOR_ATTACHMENT0,j,J);else we(G.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,j,0);b(w)?M(j):w.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&vn(I)}function k(I){let w=I.textures;for(let G=0,it=w.length;G<it;G++){let tt=w[G];if(b(tt)&&tt.mipmapsAutoUpdate===!0){let at=E(I),dt=n.get(tt).__webglTexture;e.bindTexture(at,dt),M(at),e.unbindTexture()}}}let Sn=[];function Me(I){if(I.samples>0){if(gt(I)===!1){let w=I.textures,G=I.width,it=I.height,tt=i.COLOR_BUFFER_BIT,at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(I),j=w.length>1;if(j)for(let ct=0;ct<w.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ct=0;ct<w.length;ct++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let N=n.get(w[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,G,it,0,0,G,it,tt,i.NEAREST),l===!0&&(Sn.length=0,Sn.push(i.COLOR_ATTACHMENT0+ct),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Sn.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Sn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ct=0;ct<w.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let N=n.get(w[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function be(I){return Math.min(s.maxSamples,I.samples)}function gt(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ne(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Ut(I,w){let G=I.colorSpace,it=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Pr&&G!==xi&&(ee.getTransfer(G)===le?(it!==kn||tt!==hn)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",G)),w}function zt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=Q,this.getTextureUnits=nt,this.setTextureUnits=Mt,this.setTexture2D=mt,this.setTexture2DArray=vt,this.setTexture3D=Ct,this.setTextureCube=pt,this.rebindTextures=Mn,this.setupRenderTarget=bn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=vn,this.setupFrameBufferTexture=we,this.useMultisampledRTT=gt,this.dispose=B}function sM(i,t){function e(n,s=xi){let r,o=ee.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ih)return i.BYTE;if(n===Ph)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===Nh)return i.ALPHA;if(n===Uh)return i.RGB;if(n===kn)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===Fh)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===so||n===ro||n===oo||n===ao)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nl||n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ol||n===al||n===ll||n===cl||n===hl||n===lo||n===ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ol||n===al)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ll)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cl)return r.COMPRESSED_R11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===lo)return r.COMPRESSED_RG11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===yl||n===_l||n===vl||n===Ml||n===bl||n===Sl||n===wl||n===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===Al||n===Cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tl)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===Il||n===co||n===Pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var rM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $r(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xn({vertexShader:rM,fragmentShader:oM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uu=class extends Dn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,x=typeof XRWebGLBinding<"u",m=new hu,g={},_=e.getContextAttributes(),b=null,M=null,E=[],T=[],v=new At,S=null,P=null,R=new sn;R.viewport=new Se;let D=new sn;D.viewport=new Se;let O=[R,D],V=new Xa,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let mt=E[Z];return mt===void 0&&(mt=new Gs,E[Z]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(Z){let mt=E[Z];return mt===void 0&&(mt=new Gs,E[Z]=mt),mt.getGripSpace()},this.getHand=function(Z){let mt=E[Z];return mt===void 0&&(mt=new Gs,E[Z]=mt),mt.getHandSpace()};function X(Z){let mt=T.indexOf(Z.inputSource);if(mt===-1)return;let vt=E[mt];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,c||o),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",et);for(let Z=0;Z<E.length;Z++){let mt=T[Z];mt!==null&&(T[Z]=null,E[Z].disconnect(mt))}L=null,B=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(b),u=null,d=null,f=null,s=null,M=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",z),s.addEventListener("inputsourceschange",et),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Ct=null,pt=null;_.depth&&(pt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=_.stencil?gi:ui,Ct=_.stencil?hs:Un);let Pt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new xn(d.textureWidth,d.textureHeight,{format:kn,type:hn,depthTexture:new pi(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new xn(u.framebufferWidth,u.framebufferHeight,{format:kn,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(Z){for(let mt=0;mt<Z.removed.length;mt++){let vt=Z.removed[mt],Ct=T.indexOf(vt);Ct>=0&&(T[Ct]=null,E[Ct].disconnect(vt))}for(let mt=0;mt<Z.added.length;mt++){let vt=Z.added[mt],Ct=T.indexOf(vt);if(Ct===-1){for(let Pt=0;Pt<E.length;Pt++)if(Pt>=T.length){T.push(vt),Ct=Pt;break}else if(T[Pt]===null){T[Pt]=vt,Ct=Pt;break}if(Ct===-1)break}let pt=E[Ct];pt&&pt.connect(vt)}}function $(Z,mt){mt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(mt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let mt=Z.near,vt=Z.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),V.near=D.near=R.near=mt,V.far=D.far=R.far=vt,(L!==V.near||B!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),L=V.near,B=V.far),V.layers.mask=Z.layers.mask|6,R.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;let Ct=Z.parent,pt=V.cameras;$(V,Ct);for(let Pt=0;Pt<pt.length;Pt++)$(pt[Pt],Ct);V.projectionMatrix.copy(R.projectionMatrix),V.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,V,Ct)};function Q(Z,mt,vt){vt===null?Z.matrix.copy(mt.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(mt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(mt.projectionMatrix),Z.projectionMatrixInverse.copy(mt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=zs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(Z){return g[Z]};let nt=null;function Mt(Z,mt){if(h=mt.getViewerPose(c||o),p=mt,h!==null){let vt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let Ct=!1;vt.length!==V.cameras.length&&(V.cameras.length=0,Ct=!0);for(let Lt=0;Lt<vt.length;Lt++){let ie=vt[Lt],ae=null;if(u!==null)ae=u.getViewport(ie);else{let Te=f.getViewSubImage(d,ie);ae=Te.viewport,Lt===0&&(t.setRenderTargetTextures(M,Te.colorTexture,Te.depthStencilTexture),t.setRenderTarget(M))}let jt=O[Lt];jt===void 0&&(jt=new sn,jt.layers.enable(Lt),jt.viewport=new Se,O[Lt]=jt),jt.matrix.fromArray(ie.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(ie.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(ae.x,ae.y,ae.width,ae.height),Lt===0&&(V.matrix.copy(jt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ct===!0&&V.cameras.push(jt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Lt=f.getDepthInformation(vt[0]);Lt&&Lt.isValid&&Lt.texture&&m.init(Lt,s.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Lt=0;Lt<vt.length;Lt++){let ie=vt[Lt].camera;if(ie){let ae=g[ie];ae||(ae=new $r,g[ie]=ae);let jt=f.getCameraImage(ie);ae.sourceTexture=jt}}}}for(let vt=0;vt<E.length;vt++){let Ct=T[vt],pt=E[vt];Ct!==null&&pt!==void 0&&pt.update(Ct,mt,c||o)}nt&&nt(Z,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),p=null}let Ft=new mp;Ft.setAnimationLoop(Mt),this.setAnimationLoop=function(Z){nt=Z},this.dispose=function(){}}},aM=new ce,Ep=new Bt;Ep.set(-1,0,0,0,1,0,0,0,1);function lM(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,qh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&u(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===an&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===an&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),b=_.envMap,M=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(aM.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ep),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===an&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cM(i,t,e,n){let s={},r={};function o(_,b){let M=b.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,b){let M=s[_.id];M===void 0&&(p(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(_,E);let T=t.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){let b=i.createBuffer(),M=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],M=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,v=M.length;T<v;T++){let S=M[T];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)h(S[P],T,P,E);else h(S,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,b,M,E){if(d(_,b,M,E)===!0){let T=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let P=0;P<v.length;P++){let R=v[P],D=x(R,!0);f(R,_.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function f(_,b,M){typeof _=="number"||typeof _=="boolean"?b[M]=_:_.isMatrix3?(b[M]=_.elements[0],b[M+1]=_.elements[1],b[M+2]=_.elements[2],b[M+3]=0,b[M+4]=_.elements[3],b[M+5]=_.elements[4],b[M+6]=_.elements[5],b[M+7]=0,b[M+8]=_.elements[6],b[M+9]=_.elements[7],b[M+10]=_.elements[8],b[M+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-M),M):_.toArray(b,M)}function d(_,b,M,E){let T=_.value,v=b+"_"+M;if(Array.isArray(T)){E[v]===void 0&&(E[v]=[]);let S=E[v],P=!1;for(let R=0;R<T.length;R++)u(T[R],S,R)===!0&&(P=!0);return P}return u(T,E,v)}function u(_,b,M){if(b[M]===void 0)return typeof _=="number"||typeof _=="boolean"?b[M]=_:ArrayBuffer.isView(_)?b[M]=_.slice():b[M]=_.clone(),!0;{let E=b[M];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return b[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){let b=_.uniforms,M=0,E=16;for(let v=0,S=b.length;v<S;v++){let P=Array.isArray(b[v])?b[v]:[b[v]];for(let R=0,D=P.length;R<D;R++){let O=P[R],V=Array.isArray(O.value)?O.value:[O.value],L=Array.isArray(b[v])||Array.isArray(O.value),B=M;for(let z=0,et=V.length;z<et;z++){let $=V[z],Q=x($,L),nt=M%E,Mt=nt%Q.boundary,Ft=nt+Mt;M+=Mt,Ft!==0&&E-Ft<Q.storage&&(M+=E-Ft),z===0&&(B=M),M+=Q.storage}let X=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new X((M-B)/Float32Array.BYTES_PER_ELEMENT),O.__offset=B}}let T=M%E;return T>0&&(M+=E-T),_.__size=M,_.__cache={},this}function x(_,b){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let b=_.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var hM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function uM(){return qn===null&&(qn=new Aa(hM,16,16,ki,On),qn.name="DFG_LUT",qn.minFilter=rn,qn.magFilter=rn,qn.wrapS=Vn,qn.wrapT=Vn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}var Ol=class{constructor(t={}){let{canvas:e=Bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=hn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=u,m=new Set([el,tl,Qa]),g=new Set([hn,Un,Ks,hs,Ja,Ka]),_=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},E=null,T=null,v=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,V=null,L=null,B=null;this._outputColorSpace=nn;let X=0,z=0,et=null,$=-1,Q=null,nt=new Se,Mt=new Se,Ft=null,Z=new Nt(0),mt=0,vt=e.width,Ct=e.height,pt=1,Pt=null,ve=null,Lt=new Se(0,0,vt,Ct),ie=new Se(0,0,vt,Ct),ae=!1,jt=new Ri,Te=new Ca,De=!1,ln=!1,we=new ce,zn=new F,Be=new Se,vn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mn=!1;function bn(){return et===null?pt:1}let k=n;function Sn(A,U){return e.getContext(A,U)}let Me,be,gt,Ne,Ut,zt,I,w,G,it,tt,at,dt,j,J,ct,N,K,Y,ht,ot,lt,Rt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),k===null){let U="webgl2";if(k=Sn(U,A),k===null)throw Sn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(A){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ot("WebGLRenderer: "+A.message),A}function $t(){Me=new b_(k),Me.init(),ot=new sM(k,Me),be=new u_(k,Me,t,ot),gt=new nM(k,Me),be.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),V=k.createFramebuffer(),L=k.createFramebuffer(),B=k.createFramebuffer(),Ne=new E_(k),Ut=new Vv,zt=new iM(k,Me,gt,Ut,be,ot,Ne),I=new M_(R),w=new A0(k),lt=new c_(k,w),G=new S_(k,w,Ne,lt),it=new A_(k,G,w,lt,Ne),K=new T_(k,be,zt),J=new d_(Ut),tt=new Hv(R,I,Me,be,lt,J),at=new lM(R,Ut),dt=new Wv,j=new jv(Me),N=new l_(R,I,gt,it,p,l),ct=new eM(R,it,be),Rt=new cM(k,Ne,be,gt),Y=new h_(k,Me,Ne),ht=new w_(k,Me,Ne),Ne.programs=tt.programs,R.capabilities=be,R.extensions=Me,R.properties=Ut,R.renderLists=dt,R.shadowMap=ct,R.state=gt,R.info=Ne}x!==hn&&(P=new R_(x,e.width,e.height,a,s,r));let st=new uu(R,k);this.xr=st,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=Me.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Me.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(A){A!==void 0&&(pt=A,this.setSize(vt,Ct,!1))},this.getSize=function(A){return A.set(vt,Ct)},this.setSize=function(A,U,q=!0){if(st.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=A,Ct=U,e.width=Math.floor(A*pt),e.height=Math.floor(U*pt),q===!0&&(e.style.width=A+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(vt*pt,Ct*pt).floor()},this.setDrawingBufferSize=function(A,U,q){vt=A,Ct=U,pt=q,e.width=Math.floor(A*q),e.height=Math.floor(U*q),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(x===hn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(nt)},this.getViewport=function(A){return A.copy(Lt)},this.setViewport=function(A,U,q,H){A.isVector4?Lt.set(A.x,A.y,A.z,A.w):Lt.set(A,U,q,H),gt.viewport(nt.copy(Lt).multiplyScalar(bn()).round())},this.getScissor=function(A){return A.copy(ie)},this.setScissor=function(A,U,q,H){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,U,q,H),gt.scissor(Mt.copy(ie).multiplyScalar(bn()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(A){gt.setScissorTest(ae=A)},this.setOpaqueSort=function(A){Pt=A},this.setTransparentSort=function(A){ve=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,q=!0){let H=0;if(A){let W=!1;if(et!==null){let ft=et.texture.format;W=m.has(ft)}if(W){let ft=et.texture.type,St=g.has(ft),ut=N.getClearColor(),_t=N.getClearAlpha(),Tt=ut.r,Ht=ut.g,Qt=ut.b;St?(_[0]=Tt,_[1]=Ht,_[2]=Qt,_[3]=_t,k.clearBufferuiv(k.COLOR,0,_)):(b[0]=Tt,b[1]=Ht,b[2]=Qt,b[3]=_t,k.clearBufferiv(k.COLOR,0,b))}else H|=k.COLOR_BUFFER_BIT}U&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),N.dispose(),dt.dispose(),j.dispose(),zt.dispose(),Ut.dispose(),I.dispose(),it.dispose(),G.dispose(),lt.dispose(),Rt.dispose(),tt.dispose(),st.dispose(),st.removeEventListener("sessionstart",Ku),st.removeEventListener("sessionend",Qu),Zi.stop()};function It(A){A.preventDefault(),Nr("WebGLRenderer: Context Lost."),D=!0}function Gt(){Nr("WebGLRenderer: Context Restored."),D=!1;let A=Ne.autoReset,U=ct.enabled,q=ct.autoUpdate,H=ct.needsUpdate,W=ct.type;$t(),Ne.autoReset=A,ct.enabled=U,ct.autoUpdate=q,ct.needsUpdate=H,ct.type=W}function xt(A){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ue(A){let U=A.target;U.removeEventListener("dispose",ue),ze(U)}function ze(A){Mi(A),Ut.remove(A)}function Mi(A){let U=Ut.get(A).programs;U!==void 0&&(U.forEach(function(q){tt.releaseProgram(q)}),A.isShaderMaterial&&tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,q,H,W,ft){U===null&&(U=vn);let St=W.isMesh&&W.matrixWorld.determinantAffine()<0,ut=yg(A,U,q,H,W);gt.setMaterial(H,St);let _t=q.index,Tt=1;if(H.wireframe===!0){if(_t=G.getWireframeAttribute(q),_t===void 0)return;Tt=2}let Ht=q.drawRange,Qt=q.attributes.position,wt=Ht.start*Tt,te=(Ht.start+Ht.count)*Tt;ft!==null&&(wt=Math.max(wt,ft.start*Tt),te=Math.min(te,(ft.start+ft.count)*Tt)),_t!==null?(wt=Math.max(wt,0),te=Math.min(te,_t.count)):Qt!=null&&(wt=Math.max(wt,0),te=Math.min(te,Qt.count));let Ce=te-wt;if(Ce<0||Ce===1/0)return;lt.setup(W,H,ut,q,_t);let pe,de=Y;if(_t!==null&&(pe=w.get(_t),de=ht,de.setIndex(pe)),W.isMesh)H.wireframe===!0?(gt.setLineWidth(H.wireframeLinewidth*bn()),de.setMode(k.LINES)):de.setMode(k.TRIANGLES);else if(W.isLine){let qe=H.linewidth;qe===void 0&&(qe=1),gt.setLineWidth(qe*bn()),W.isLineSegments?de.setMode(k.LINES):W.isLineLoop?de.setMode(k.LINE_LOOP):de.setMode(k.LINE_STRIP)}else W.isPoints?de.setMode(k.POINTS):W.isSprite&&de.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))de.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let qe=W._multiDrawStarts,Et=W._multiDrawCounts,tn=W._multiDrawCount,se=_t?w.get(_t).bytesPerElement:1,ji=Ut.get(H).currentProgram.getUniforms();for(let Ye=0;Ye<tn;Ye++)ji.setValue(k,"_gl_DrawID",Ye),de.render(qe[Ye]/se,Et[Ye])}else if(W.isInstancedMesh)de.renderInstances(wt,Ce,W.count);else if(q.isInstancedBufferGeometry){let qe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Et=Math.min(q.instanceCount,qe);de.renderInstances(wt,Ce,Et)}else de.render(wt,Ce)};function Ju(A,U,q,H){O!==null&&A.isNodeMaterial&&O.setObject(H,A),De===!0&&J.setState(A,q,!1),A.transparent===!0&&A.side===We&&A.forceSinglePass===!1?(A.side=an,A.needsUpdate=!0,mr(A,U,H),A.side=Oi,A.needsUpdate=!0,mr(A,U,H),A.side=We):mr(A,U,H)}this.compile=function(A,U,q=null){q===null&&(q=A),O!==null&&O.renderStart(A,U,q),T=j.get(q),T.init(U),S.push(T),q.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),A!==q&&A.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),ln=this.localClippingEnabled,De=J.init(this.clippingPlanes,ln),De===!0&&J.setGlobalState(this.clippingPlanes,U),O!==null&&ct.render(T.state.shadowsArray,q,U);let H=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ft=W.material;if(ft)if(Array.isArray(ft))for(let St=0;St<ft.length;St++){let ut=ft[St];Ju(ut,q,U,W),H.add(ut)}else Ju(ft,q,U,W),H.add(ft)}),T=S.pop(),O!==null&&O.renderEnd(),H},this.compileAsync=function(A,U,q=null){let H=this.compile(A,U,q);return new Promise(W=>{function ft(){if(H.forEach(function(St){let _t=Ut.get(St).currentProgram;(_t===void 0||_t.isReady())&&H.delete(St)}),H.size===0){W(A);return}setTimeout(ft,10)}Me.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Nc=null;function gg(A){Nc&&Nc(A)}function Ku(){Zi.stop()}function Qu(){Zi.start()}let Zi=new mp;Zi.setAnimationLoop(gg),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(A){Nc=A,st.setAnimationLoop(A),A===null?Zi.stop():Zi.start()},st.addEventListener("sessionstart",Ku),st.addEventListener("sessionend",Qu),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(A,U);let q=st.enabled===!0&&st.isPresenting===!0,H=P!==null&&(et===null||q)&&P.begin(R,et);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(U),U=st.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,U,et),T=j.get(A,S.length),T.init(U),T.state.textureUnits=zt.getTextureUnits(),S.push(T),we.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Te.setFromArrayCamera(U):jt.setFromProjectionMatrix(we,En,U.reversedDepth),ln=this.localClippingEnabled,De=J.init(this.clippingPlanes,ln),E=dt.get(A,v.length),E.init(),v.push(E),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let St=R.xr.getDepthSensingMesh();St!==null&&Uc(St,U,-1/0,R.sortObjects)}Uc(A,U,0,R.sortObjects),E.finish(),O!==null&&O.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(Pt,ve),Mn=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Mn&&N.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),De===!0&&J.beginShadows();let W=T.state.shadowsArray;if(ct.render(W,A,U),De===!0&&J.endShadows(),(H&&P.hasRenderPass())===!1){let St=E.opaque,ut=E.transmissive;if(T.setupLights(),U.isArrayCamera){let _t=U.cameras;if(ut.length>0)for(let Tt=0,Ht=_t.length;Tt<Ht;Tt++){let Qt=_t[Tt];ed(St,ut,A,Qt)}Mn&&N.render(A);for(let Tt=0,Ht=_t.length;Tt<Ht;Tt++){let Qt=_t[Tt];td(E,A,Qt,Qt.viewport)}}else ut.length>0&&ed(St,ut,A,U),Mn&&N.render(A),td(E,A,U)}et!==null&&z===0&&(zt.updateMultisampleRenderTarget(et),zt.updateRenderTargetMipmap(et)),H&&P.end(R),A.isScene===!0&&A.onAfterRender(R,A,U),lt.resetDefaultState(),$=-1,Q=null,S.pop(),S.length>0?(T=S[S.length-1],zt.setTextureUnits(T.state.textureUnits),De===!0&&J.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,O!==null&&O.renderEnd()};function Uc(A,U,q,H){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let St=U.isArrayCamera?Te:jt;if(!A.frustumCulled||A.intersectsFrustum(St)){H&&Be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(we);let ut=it.update(A),_t=A.material;_t.visible&&E.push(A,ut,_t,q,Be.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let St=U.isArrayCamera?Te:jt;if(!A.frustumCulled||A.intersectsFrustum(St)){let ut=it.update(A),_t=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Be.copy(A.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Be.copy(ut.boundingSphere.center)),Be.applyMatrix4(A.matrixWorld).applyMatrix4(we)),Array.isArray(_t)){let Tt=ut.groups;for(let Ht=0,Qt=Tt.length;Ht<Qt;Ht++){let wt=Tt[Ht],te=_t[wt.materialIndex];te&&te.visible&&E.push(A,ut,te,q,Be.z,wt,U)}}else _t.visible&&E.push(A,ut,_t,q,Be.z,null,U)}}}let ft=A.children;for(let St=0,ut=ft.length;St<ut;St++)Uc(ft[St],U,q,H)}function td(A,U,q,H){let{opaque:W,transmissive:ft,transparent:St}=A;T.setupLightsView(q),De===!0&&J.setGlobalState(R.clippingPlanes,q),H&&gt.viewport(nt.copy(H)),W.length>0&&Lo(W,U,q),ft.length>0&&Lo(ft,U,q),St.length>0&&Lo(St,U,q),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function ed(A,U,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let wt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new xn(1,1,{generateMipmaps:!0,type:wt?On:hn,minFilter:mi,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let ft=T.state.transmissionRenderTarget[H.id],St=H.viewport||nt;ft.setSize(St.z*R.transmissionResolutionScale,St.w*R.transmissionResolutionScale);let ut=R.getRenderTarget(),_t=R.getActiveCubeFace(),Tt=R.getActiveMipmapLevel();R.setRenderTarget(ft),R.getClearColor(Z),mt=R.getClearAlpha(),mt<1&&R.setClearColor(16777215,.5),R.clear(),Mn&&N.render(q);let Ht=R.toneMapping;R.toneMapping=$n;let Qt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),De===!0&&J.setGlobalState(R.clippingPlanes,H),Lo(A,q,H),zt.updateMultisampleRenderTarget(ft),zt.updateRenderTargetMipmap(ft),Me.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let te=0,Ce=U.length;te<Ce;te++){let pe=U[te],{object:de,geometry:qe,material:Et,group:tn}=pe;if(Et.side===We&&de.layers.test(H.layers)){let se=Et.side;Et.side=an,Et.needsUpdate=!0,nd(de,q,H,qe,Et,tn),Et.side=se,Et.needsUpdate=!0,wt=!0}}wt===!0&&(zt.updateMultisampleRenderTarget(ft),zt.updateRenderTargetMipmap(ft))}R.setRenderTarget(ut,_t,Tt),R.setClearColor(Z,mt),Qt!==void 0&&(H.viewport=Qt),R.toneMapping=Ht}function Lo(A,U,q){let H=U.isScene===!0?U.overrideMaterial:null;for(let W=0,ft=A.length;W<ft;W++){let St=A[W],{object:ut,geometry:_t,group:Tt}=St,Ht=St.material;Ht.allowOverride===!0&&H!==null&&(Ht=H),ut.layers.test(q.layers)&&nd(ut,U,q,_t,Ht,Tt)}}function nd(A,U,q,H,W,ft){O!==null&&W.isNodeMaterial&&O.setObject(A,W),A.onBeforeRender(R,U,q,H,W,ft),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(R,U,q,H,A,ft),W.transparent===!0&&W.side===We&&W.forceSinglePass===!1?(W.side=an,W.needsUpdate=!0,R.renderBufferDirect(q,U,H,W,A,ft),W.side=Oi,W.needsUpdate=!0,R.renderBufferDirect(q,U,H,W,A,ft),W.side=We):R.renderBufferDirect(q,U,H,W,A,ft),A.onAfterRender(R,U,q,H,W,ft)}function id(A){let U=0;for(let q of A)q.texture!==null&&U++;return U}function mr(A,U,q){U.isScene!==!0&&(U=vn);let H=Ut.get(A),W=T.state.lights,ft=T.state.shadowsArray,St=W.state.version,ut=tt.getParameters(A,W.state,ft,U,q,T.state.lightProbeGridArray),_t=tt.getProgramCacheKey(ut),Tt=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let Ht=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=I.get(A.envMap||H.environment,Ht),H.envMapRotation=H.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Tt===void 0&&(A.addEventListener("dispose",ue),Tt=new Map,H.programs=Tt,H.programVariants=new Map);let Qt=Tt.get(_t);if(Qt!==void 0){if(H.currentProgram===Qt&&H.lightsStateVersion===St)return rd(A,ut),Qt}else ut.uniforms=tt.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,q,ut),A.onBeforeCompile(ut,R),Qt=tt.acquireProgram(ut,_t),Tt.set(_t,Qt),H.uniforms=ut.uniforms;let wt=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(wt.clippingPlanes=J.uniform),rd(A,ut),H.needsLights=vg(A),H.lightsStateVersion=St,H.needsLights&&(wt.ambientLightColor.value=W.state.ambient,wt.lightProbe.value=W.state.probe,wt.sunLights.value=W.state.sun,wt.sunLightShadows.value=W.state.sunShadow,wt.directionalLights.value=W.state.directional,wt.directionalLightShadows.value=W.state.directionalShadow,wt.spotLights.value=W.state.spot,wt.spotLightShadows.value=W.state.spotShadow,wt.rectAreaLights.value=W.state.rectArea,wt.ltc_1.value=W.state.rectAreaLTC1,wt.ltc_2.value=W.state.rectAreaLTC2,wt.pointLights.value=W.state.point,wt.pointLightShadows.value=W.state.pointShadow,wt.hemisphereLights.value=W.state.hemi,wt.sunShadowMatrix.value=W.state.sunShadowMatrix,wt.sunShadowCascade.value=W.state.sunShadowCascade,wt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,wt.spotLightMatrix.value=W.state.spotLightMatrix,wt.spotLightMap.value=W.state.spotLightMap,wt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=id(T.state.lightProbeGridArray),H.currentProgram=Qt,H.uniformsList=null,Qt}function xg(A,U,q,H,W){let ft=Ut.get(A),St=ft.currentProgram.id+","+H+","+W,ut=ft.programVariants.get(St);return ut===void 0?(ut=mr(A,U,q),ft.programVariants.set(St,ut)):(ft.currentProgram=ut,ft.uniformsList=null,ft.outputColorSpace=H,ft.toneMapping=W),ut}function sd(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Qs.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function rd(A,U){let q=Ut.get(A);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function yg(A,U,q,H,W){U.isScene!==!0&&(U=vn),zt.resetTextureUnits();let ft=U.fog,St=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,ut=et===null?R.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ee.workingColorSpace,_t=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Tt=I.get(H.envMap||St,_t),Ht=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Qt=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),wt=!!q.morphAttributes.position,te=!!q.morphAttributes.normal,Ce=!!q.morphAttributes.color,pe=$n;H.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(pe=R.toneMapping);let de=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,qe=de!==void 0?de.length:0,Et=Ut.get(H),tn=T.state.lights;if(De===!0&&(ln===!0||A!==Q)){let Ee=A===Q&&H.id===$;J.setState(H,A,Ee)}let se=!1,ji=!1;H.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==tn.state.version||W.isBatchedMesh&&Et.batching===!1||!W.isBatchedMesh&&Et.batching===!0||W.isBatchedMesh&&Et.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Et.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Et.instancing===!1||!W.isInstancedMesh&&Et.instancing===!0||W.isSkinnedMesh&&Et.skinning===!1||!W.isSkinnedMesh&&Et.skinning===!0||W.isInstancedMesh&&Et.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Et.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Et.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Et.instancingMorph===!1&&W.morphTexture!==null||Et.envMap!==Tt||H.fog===!0&&Et.fog!==ft||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==J.numPlanes||Et.numIntersection!==J.numIntersection)||Et.vertexAlphas!==Ht||Et.vertexTangents!==Qt||Et.morphTargets!==wt||Et.morphNormals!==te||Et.morphColors!==Ce||Et.morphTargetsCount!==qe||Et.numLightProbeGrids!==id(T.state.lightProbeGridArray)?se=!0:(Et.outputColorSpace!==ut||Et.toneMapping!==pe)&&(ji=!0):(se=!0,Et.__version=H.version);let Ye=Et.currentProgram;(se===!0||ji===!0)&&(Ye=ji===!0?xg(H,U,W,ut,pe):mr(H,U,W),O&&H.isNodeMaterial&&O.onUpdateProgram(H,Ye,Et));let Do=!1,bi=!1,Ji=!1,ne=Ye.getUniforms(),Xe=Et.uniforms;if(gt.useProgram(Ye.program)&&(Do=!0,bi=!0,Ji=!0),H.id!==$&&($=H.id,bi=!0),Do||Q!==A){gt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ne.setValue(k,"projectionMatrix",A.projectionMatrix),ne.setValue(k,"viewMatrix",A.matrixWorldInverse);let He=ne.map.cameraPosition;He!==void 0&&He.setValue(k,zn.setFromMatrixPosition(A.matrixWorld)),be.logarithmicDepthBuffer&&ne.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ne.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,bi=!0,Ji=!0)}if(Et.needsLights&&(tn.state.sunShadowMap.length>0&&ne.setValue(k,"sunShadowMap",tn.state.sunShadowMap,zt),tn.state.directionalShadowMap.length>0&&ne.setValue(k,"directionalShadowMap",tn.state.directionalShadowMap,zt),tn.state.spotShadowMap.length>0&&ne.setValue(k,"spotShadowMap",tn.state.spotShadowMap,zt),tn.state.pointShadowMap.length>0&&ne.setValue(k,"pointShadowMap",tn.state.pointShadowMap,zt)),W.isSkinnedMesh){ne.setOptional(k,W,"bindMatrix"),ne.setOptional(k,W,"bindMatrixInverse");let Ee=W.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),ne.setValue(k,"boneTexture",Ee.boneTexture,zt))}W.isBatchedMesh&&(ne.setOptional(k,W,"batchingTexture"),ne.setValue(k,"batchingTexture",W._matricesTexture,zt),ne.setOptional(k,W,"batchingIdTexture"),ne.setValue(k,"batchingIdTexture",W._indirectTexture,zt),ne.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&ne.setValue(k,"batchingColorTexture",W._colorsTexture,zt));let Cn=q.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&K.update(W,q,Ye),(bi||Et.receiveShadow!==W.receiveShadow)&&(Et.receiveShadow=W.receiveShadow,ne.setValue(k,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(Xe.envMapIntensity.value=U.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=uM()),bi){if(ne.setValue(k,"toneMappingExposure",R.toneMappingExposure),Et.needsLights&&_g(Xe,Ji),ft&&H.fog===!0&&at.refreshFogUniforms(Xe,ft),at.refreshMaterialUniforms(Xe,H,pt,Ct,T.state.transmissionRenderTarget[A.id]),Et.needsLights&&Et.numLightProbeGrids>0){let Ee=M,He=0;for(let ii of T.state.lightProbeGridArray)ii.texture!==null&&(Ee.textures[He]=ii.texture,Ee.min[He]=ii.boundingBox.min,Ee.max[He]=ii.boundingBox.max,Ee.resolution[He]=ii.resolution,He++);for(let ii in Ee)Ee[ii].length=He;Xe.probesSH.value=Ee.textures,Xe.probesMin.value=Ee.min,Xe.probesMax.value=Ee.max,Xe.probesResolution.value=Ee.resolution}Qs.upload(k,sd(Et),Xe,zt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Qs.upload(k,sd(Et),Xe,zt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ne.setValue(k,"center",W.center),ne.setValue(k,"modelViewMatrix",W.modelViewMatrix),ne.setValue(k,"normalMatrix",W.normalMatrix),ne.setValue(k,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Ee=H.uniformsGroups;for(let He=0,ii=Ee.length;He<ii;He++){let ad=Ee[He];Rt.update(ad,Ye),Rt.bind(ad,Ye)}}return Ye}function _g(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function vg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(A,U,q){let H=Ut.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ut.get(A.texture).__webglTexture=U,Ut.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let q=Ut.get(A);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,q=0){et=A,X=U,z=q;let H=null,W=!1,ft=!1;if(A){let ut=Ut.get(A);if(ut.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(k.FRAMEBUFFER,ut.__webglFramebuffer),nt.copy(A.viewport),Mt.copy(A.scissor),Ft=A.scissorTest,gt.viewport(nt),gt.scissor(Mt),gt.setScissorTest(Ft),$=-1;return}else if(ut.__webglFramebuffer===void 0)zt.setupRenderTarget(A);else if(ut.__hasExternalTextures)zt.rebindTextures(A,Ut.get(A.texture).__webglTexture,Ut.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ht=A.depthTexture;if(ut.__boundDepthTexture!==Ht){if(Ht!==null&&Ut.has(Ht)&&(A.width!==Ht.image.width||A.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(A)}}let _t=A.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ft=!0);let Tt=Ut.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Tt[U])?H=Tt[U][q]:H=Tt[U],W=!0):A.samples>0&&zt.useMultisampledRTT(A)===!1?H=Ut.get(A).__webglMultisampledFramebuffer:Array.isArray(Tt)?H=Tt[q]:H=Tt,nt.copy(A.viewport),Mt.copy(A.scissor),Ft=A.scissorTest}else nt.copy(Lt).multiplyScalar(pt).floor(),Mt.copy(ie).multiplyScalar(pt).floor(),Ft=ae;if(q!==0&&(H=V),gt.bindFramebuffer(k.FRAMEBUFFER,H)&&gt.drawBuffers(A,H),gt.viewport(nt),gt.scissor(Mt),gt.setScissorTest(Ft),W){let ut=Ut.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,ut.__webglTexture,q)}else if(ft){let ut=U;for(let _t=0;_t<A.textures.length;_t++){let Tt=Ut.get(A.textures[_t]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+_t,Tt.__webglTexture,q,ut)}}else if(A!==null&&q!==0){let ut=Ut.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ut.__webglTexture,q)}$=-1};function od(A){let U=Ut.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=be.textureFormatReadable(A.format),U.__typeReadable=be.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,q,H,W,ft,St,ut=0){if(!(A&&A.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ut.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St],Array.isArray(_t)&&(_t=_t[0])),_t){gt.bindFramebuffer(k.FRAMEBUFFER,_t);try{let Tt=A.textures[ut],Ht=Tt.format,Qt=Tt.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ut);let wt=od(Tt);if(wt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-H&&q>=0&&q<=A.height-W&&k.readPixels(U,q,H,W,ot.convert(Ht),ot.convert(Qt),ft)}finally{let Tt=et!==null?Ut.get(et).__webglFramebuffer:null;gt.bindFramebuffer(k.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(A,U,q,H,W,ft,St,ut=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ut.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St],Array.isArray(_t)&&(_t=_t[0])),_t)if(U>=0&&U<=A.width-H&&q>=0&&q<=A.height-W){gt.bindFramebuffer(k.FRAMEBUFFER,_t);let Tt=A.textures[ut],Ht=Tt.format,Qt=Tt.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ut);let wt=od(Tt);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,te),k.bufferData(k.PIXEL_PACK_BUFFER,ft.byteLength,k.STREAM_READ),k.readPixels(U,q,H,W,ot.convert(Ht),ot.convert(Qt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Ce=et!==null?Ut.get(et).__webglFramebuffer:null;gt.bindFramebuffer(k.FRAMEBUFFER,Ce);let pe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Hf(k,pe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,te),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ft),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(te),k.deleteSync(pe),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,q=0){let H=Math.pow(2,-q),W=Math.floor(A.image.width*H),ft=Math.floor(A.image.height*H),St=U!==null?U.x:0,ut=U!==null?U.y:0;zt.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,St,ut,W,ft),gt.unbindTexture()},this.copyTextureToTexture=function(A,U,q=null,H=null,W=0,ft=0){let St,ut,_t,Tt,Ht,Qt,wt,te,Ce,pe=A.isCompressedTexture?A.mipmaps[ft]:A.image;if(q!==null)St=q.max.x-q.min.x,ut=q.max.y-q.min.y,_t=q.isBox3?q.max.z-q.min.z:1,Tt=q.min.x,Ht=q.min.y,Qt=q.isBox3?q.min.z:0;else{let ne=Math.pow(2,-W);St=Math.floor(pe.width*ne),ut=Math.floor(pe.height*ne),A.isDataArrayTexture?_t=pe.depth:A.isData3DTexture?_t=Math.floor(pe.depth*ne):_t=1,Tt=0,Ht=0,Qt=0}H!==null?(wt=H.x,te=H.y,Ce=H.z):(wt=0,te=0,Ce=0);let de=ot.convert(U.format),qe=ot.convert(U.type),Et;U.isData3DTexture?(zt.setTexture3D(U,0),Et=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(zt.setTexture2DArray(U,0),Et=k.TEXTURE_2D_ARRAY):(zt.setTexture2D(U,0),Et=k.TEXTURE_2D),gt.activeTexture(k.TEXTURE0),gt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),gt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),gt.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let tn=gt.getParameter(k.UNPACK_ROW_LENGTH),se=gt.getParameter(k.UNPACK_IMAGE_HEIGHT),ji=gt.getParameter(k.UNPACK_SKIP_PIXELS),Ye=gt.getParameter(k.UNPACK_SKIP_ROWS),Do=gt.getParameter(k.UNPACK_SKIP_IMAGES);gt.pixelStorei(k.UNPACK_ROW_LENGTH,pe.width),gt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pe.height),gt.pixelStorei(k.UNPACK_SKIP_PIXELS,Tt),gt.pixelStorei(k.UNPACK_SKIP_ROWS,Ht),gt.pixelStorei(k.UNPACK_SKIP_IMAGES,Qt);let bi=A.isDataArrayTexture||A.isData3DTexture,Ji=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let ne=Ut.get(A),Xe=Ut.get(U),Cn=Ut.get(ne.__renderTarget),Ee=Ut.get(Xe.__renderTarget);gt.bindFramebuffer(k.READ_FRAMEBUFFER,Cn.__webglFramebuffer),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let He=0;He<_t;He++)bi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ut.get(A).__webglTexture,W,Qt+He),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ut.get(U).__webglTexture,ft,Ce+He)),k.blitFramebuffer(Tt,Ht,Tt+St,Ht+ut,wt,te,wt+St,te+ut,k.DEPTH_BUFFER_BIT,k.NEAREST);gt.bindFramebuffer(k.READ_FRAMEBUFFER,null),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Ut.has(A)){let ne=Ut.get(A),Xe=Ut.get(U);gt.bindFramebuffer(k.READ_FRAMEBUFFER,L),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,B);for(let Cn=0;Cn<_t;Cn++)bi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ne.__webglTexture,W,Qt+Cn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ne.__webglTexture,W),Ji?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Xe.__webglTexture,ft,Ce+Cn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Xe.__webglTexture,ft),W!==0?k.blitFramebuffer(Tt,Ht,Tt+St,Ht+ut,wt,te,wt+St,te+ut,k.COLOR_BUFFER_BIT,k.NEAREST):Ji?k.copyTexSubImage3D(Et,ft,wt,te,Ce+Cn,Tt,Ht,St,ut):k.copyTexSubImage2D(Et,ft,wt,te,Tt,Ht,St,ut);gt.bindFramebuffer(k.READ_FRAMEBUFFER,null),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ji?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Et,ft,wt,te,Ce,St,ut,_t,de,qe,pe.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Et,ft,wt,te,Ce,St,ut,_t,de,pe.data):k.texSubImage3D(Et,ft,wt,te,Ce,St,ut,_t,de,qe,pe):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ft,wt,te,St,ut,de,qe,pe.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ft,wt,te,pe.width,pe.height,de,pe.data):k.texSubImage2D(k.TEXTURE_2D,ft,wt,te,St,ut,de,qe,pe);gt.pixelStorei(k.UNPACK_ROW_LENGTH,tn),gt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,se),gt.pixelStorei(k.UNPACK_SKIP_PIXELS,ji),gt.pixelStorei(k.UNPACK_SKIP_ROWS,Ye),gt.pixelStorei(k.UNPACK_SKIP_IMAGES,Do),ft===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&k.generateMipmap(Et),gt.unbindTexture()},this.initRenderTarget=function(A){Ut.get(A).__webglFramebuffer===void 0&&zt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?zt.setTextureCube(A,0):A.isData3DTexture?zt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?zt.setTexture2DArray(A,0):zt.setTexture2D(A,0),gt.unbindTexture()},this.resetState=function(){X=0,z=0,et=null,gt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Tp={type:"change"},fu={type:"start"},Cp={type:"end"},zl=new fi,Ap=new $e,dM=Math.cos(70*$h.DEG2RAD),ke=new F,un=2*Math.PI,re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},du=1e-6,mo=class extends eo{constructor(t,e=null){super(t,e),this.state=re.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ui.ROTATE,MIDDLE:Ui.DOLLY,RIGHT:Ui.PAN},this.touches={ONE:Fi.ROTATE,TWO:Fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new gn,this._lastTargetPosition=new F,this._quat=new gn().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ys,this._sphericalDelta=new Ys,this._scale=1,this._panOffset=new F,this._rotateStart=new At,this._rotateEnd=new At,this._rotateDelta=new At,this._panStart=new At,this._panEnd=new At,this._panDelta=new At,this._dollyStart=new At,this._dollyEnd=new At,this._dollyDelta=new At,this._dollyDirection=new F,this._mouse=new At,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=pM.bind(this),this._onPointerDown=fM.bind(this),this._onPointerUp=mM.bind(this),this._onContextMenu=bM.bind(this),this._onMouseWheel=yM.bind(this),this._onKeyDown=_M.bind(this),this._onTouchStart=vM.bind(this),this._onTouchMove=MM.bind(this),this._onMouseDown=gM.bind(this),this._onMouseMove=xM.bind(this),this._interceptControlDown=SM.bind(this),this._interceptControlUp=wM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=re.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Tp),this.update(),this.state=re.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ke.copy(e).sub(this.target),ke.applyQuaternion(this._quat),this._spherical.setFromVector3(ke),this.autoRotate&&this.state===re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=un:n>Math.PI&&(n-=un),s<-Math.PI?s+=un:s>Math.PI&&(s-=un),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ke.setFromSpherical(this._spherical),ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(ke),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ke.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(zl.origin.copy(this.object.position),zl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zl.direction))<dM?this.object.lookAt(this.target):(Ap.setFromNormalAndCoplanarPoint(this.object.up,this.target),zl.intersectPlane(Ap,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>du||8*(1-this._lastQuaternion.dot(this.object.quaternion))>du||this._lastTargetPosition.distanceToSquared(this.target)>du?(this.dispatchEvent(Tp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?un/60*this.autoRotateSpeed*t:un/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ke.setFromMatrixColumn(e,0),ke.multiplyScalar(-t),this._panOffset.add(ke)}_panUp(t,e){this.screenSpacePanning===!0?ke.setFromMatrixColumn(e,1):(ke.setFromMatrixColumn(e,0),ke.crossVectors(this.object.up,ke)),ke.multiplyScalar(t),this._panOffset.add(ke)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ke.copy(s).sub(this.target);let r=ke.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(un*this._rotateDelta.x/e.clientHeight),this._rotateUp(un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(un*this._rotateDelta.x/e.clientHeight),this._rotateUp(un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new At,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function fM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function pM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function mM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Cp),this.state=re.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function gM(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ui.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=re.DOLLY;break;case Ui.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=re.ROTATE}break;case Ui.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=re.PAN}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(fu)}function xM(i){switch(this.state){case re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function yM(i){this.enabled===!1||this.enableZoom===!1||this.state!==re.NONE||(i.preventDefault(),this.dispatchEvent(fu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Cp))}function _M(i){this.enabled!==!1&&this._handleKeyDown(i)}function vM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fi.ROTATE:if(this.enableRotate===!1){this.state=re.NONE;break}this._handleTouchStartRotate(i),this.state=re.TOUCH_ROTATE;break;case Fi.PAN:if(this.enablePan===!1){this.state=re.NONE;break}this._handleTouchStartPan(i),this.state=re.TOUCH_PAN;break;default:this.state=re.NONE}break;case 2:switch(this.touches.TWO){case Fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=re.TOUCH_DOLLY_PAN;break;case Fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=re.TOUCH_DOLLY_ROTATE;break;default:this.state=re.NONE}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(fu)}function MM(i){switch(this._trackPointer(i),this.state){case re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=re.NONE}}function bM(i){this.enabled!==!1&&i.preventDefault()}function SM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ds=Math.PI/180,Rp={sin:i=>Math.sin(i*ds),cos:i=>Math.cos(i*ds),tan:i=>Math.tan(i*ds),asin:i=>Math.asin(i)/ds,acos:i=>Math.acos(i)/ds,atan:i=>Math.atan(i)/ds,atan2:(i,t)=>Math.atan2(i,t)/ds,sqrt:Math.sqrt,abs:Math.abs,min:Math.min,max:Math.max,round:Math.round,floor:Math.floor,ceil:Math.ceil},Ip={pi:Math.PI};function EM(i){let t=[],e=/\s*(?:(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)|([A-Za-z_][A-Za-z0-9_]*)|(\S))/y,n;for(e.lastIndex=0;e.lastIndex<i.length&&(n=e.exec(i));)if(n[1]!==void 0)t.push({k:"num",v:parseFloat(n[1])});else if(n[2]!==void 0)t.push({k:"name",v:n[2]});else if(n[3]!==void 0){if(!"+-*/%(),".includes(n[3]))throw new Error(`expression "${i}": unexpected "${n[3]}"`);t.push({k:"op",v:n[3]})}return t}function TM(i){let t=EM(String(i)),e=0,n=new Set,s=()=>t[e],r=()=>t[e++],o=d=>{let u=r();if(!u||u.v!==d)throw new Error(`expression "${i}": expected "${d}"`)};function a(){let d=r();if(!d)throw new Error(`expression "${i}": unexpected end`);if(d.k==="num")return()=>d.v;if(d.k==="op"&&d.v==="("){let u=h();return o(")"),u}if(d.k==="op"&&d.v==="-"){let u=l();return p=>-u(p)}if(d.k==="op"&&d.v==="+")return l();if(d.k==="name"){if(s()&&s().v==="("){let u=Object.hasOwn(Rp,d.v)?Rp[d.v]:null;if(!u)throw new Error(`expression "${i}": unknown function ${d.v}`);r();let p=[];if(s()&&s().v!==")")for(p.push(h());s()&&s().v===",";)r(),p.push(h());return o(")"),x=>u(...p.map(m=>m(x)))}return Object.hasOwn(Ip,d.v)?()=>Ip[d.v]:(n.add(d.v),u=>{let p=Object.hasOwn(u,d.v)?u[d.v]:void 0;if(typeof p!="number"||!Number.isFinite(p))throw new Error(`expression "${i}": unknown name ${d.v}`);return p})}throw new Error(`expression "${i}": unexpected "${d.v}"`)}function l(){return a()}function c(){let d=l();for(;s()&&"*/%".includes(s().v)&&s().k==="op";){let u=r().v,p=l(),x=d;d=u==="*"?m=>x(m)*p(m):u==="/"?m=>x(m)/p(m):m=>x(m)%p(m)}return d}function h(){let d=c();for(;s()&&(s().v==="+"||s().v==="-")&&s().k==="op";){let u=r().v,p=c(),x=d;d=u==="+"?m=>x(m)+p(m):m=>x(m)-p(m)}return d}let f=h();if(e<t.length)throw new Error(`expression "${i}": unexpected "${t[e].v}"`);return{names:n,fn:f}}var Pp=new Map;function Ae(i,t={}){if(typeof i=="number")return i;if(typeof i!="string")throw new Error(`expected a number or an expression, got ${JSON.stringify(i)}`);let e=Pp.get(i);return e||(e=TM(i),Pp.set(i,e)),e.fn(t)}var fs=(i,t)=>i.map(e=>Ae(e,t));function pu(i,t={}){return String(i).replace(/\{([^{}:]+)(?::(\d))?\}/g,(e,n,s)=>{let r=Ae(n.trim(),t),o=s!==void 0?+s:Math.abs(r-Math.round(r))<1e-9?0:1;return r.toFixed(o)})}var Vt={add:(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],sub:(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],scale:(i,t)=>[i[0]*t,i[1]*t,i[2]*t],lerp:(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],len:i=>Math.hypot(i[0],i[1],i[2])},oe={ident:()=>[0,0,0,1],fromAxisAngle(i,t){let e=Math.hypot(i[0],i[1],i[2])||1,n=Math.sin(t/2)/e;return[i[0]*n,i[1]*n,i[2]*n,Math.cos(t/2)]},mul(i,t){return[i[3]*t[0]+i[0]*t[3]+i[1]*t[2]-i[2]*t[1],i[3]*t[1]-i[0]*t[2]+i[1]*t[3]+i[2]*t[0],i[3]*t[2]+i[0]*t[1]-i[1]*t[0]+i[2]*t[3],i[3]*t[3]-i[0]*t[0]-i[1]*t[1]-i[2]*t[2]]},rotate(i,t){let[e,n,s,r]=i,o=2*(n*t[2]-s*t[1]),a=2*(s*t[0]-e*t[2]),l=2*(e*t[1]-n*t[0]);return[t[0]+r*o+(n*l-s*a),t[1]+r*a+(s*o-e*l),t[2]+r*l+(e*a-n*o)]},slerp(i,t,e){let[n,s,r,o]=t,a=i[0]*n+i[1]*s+i[2]*r+i[3]*o;a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l,c;if(a>.9995)l=1-e,c=e;else{let d=Math.acos(a),u=Math.sin(d);l=Math.sin((1-e)*d)/u,c=Math.sin(e*d)/u}let h=[i[0]*l+n*c,i[1]*l+s*c,i[2]*l+r*c,i[3]*l+o*c],f=Math.hypot(...h)||1;return h.map(d=>d/f)}},ps={linear:i=>i,inOut:i=>i*i*(3-2*i),out:i=>1-(1-i)*(1-i)},go=i=>Math.min(1,Math.max(0,i)),nr=i=>i*Math.PI/180,Tn=()=>({p:[0,0,0],q:oe.ident()}),Gl=(i,t)=>Vt.add(oe.rotate(i.q,t),i.p),ir=(i,t)=>({q:oe.mul(i.q,t.q),p:Vt.add(oe.rotate(i.q,t.p),i.p)});function AM(i,t,e){return{p:Vt.lerp(i.p,t.p,e),q:oe.slerp(i.q,t.q,e)}}function Vl(i,t=[0,0,0]){if(!i)return[0,0,0];if(Array.isArray(i))return i.slice(0,3);let e=[0,0,i.dz||0];if(i.outx!==void 0&&(e[0]=(t[0]>=0?1:-1)*i.outx),i.radial!==void 0){let n=Math.hypot(t[0],t[1]),s=n>1e-6?[t[0]/n,t[1]/n]:[1,0];e[0]+=s[0]*i.radial,e[1]+=s[1]*i.radial}return i.dx!==void 0&&(e[0]+=i.dx),i.dy!==void 0&&(e[1]+=i.dy),e}function mu(i,t){let e=i.rot||null,n=i.dp;if(n===void 0&&((i.radial!==void 0||i.outx!==void 0)&&(n={radial:i.radial,outx:i.outx,dz:i.dz}),n))for(let s of Object.keys(n))n[s]===void 0&&delete n[s];return{t:i.t??0,dp:Vl(n,t),deg:e?e.deg:0,axis:e?e.axis:null,pivot:e?e.pivot||[0,0,0]:null}}function Hl(i){if(!i.axis||!i.deg)return{p:i.dp.slice(),q:oe.ident()};let t=oe.fromAxisAngle(i.axis,nr(i.deg)),e=i.pivot||[0,0,0];return{q:t,p:Vt.add(Vt.sub(e,oe.rotate(t,e)),i.dp)}}function CM(i,t,e){return{t:0,dp:Vt.lerp(i.dp,t.dp,e),deg:i.deg+(t.deg-i.deg)*e,axis:i.axis||t.axis,pivot:i.pivot||t.pivot}}function RM(i,t,e=ps.inOut){if(t<=i[0].t)return Hl(i[0]);let n=i[i.length-1];if(t>=n.t)return Hl(n);for(let s=0;s<i.length-1;s++){let r=i[s],o=i[s+1];if(t>=r.t&&t<=o.t){let a=o.t>r.t?(t-r.t)/(o.t-r.t):1;return Hl(CM(r,o,e(a)))}}return Hl(n)}function xo(i,t,e,n,s={}){let r=s[i],o=Tn();if(r?.fixed)o={p:r.fixed.p.slice(),q:r.fixed.q.slice()};else if(r?.samples)o=IM(r.samples,xu(r,t,n)[Object.keys(r.vars)[0]]);else if(r){let l={...n,...xu(r,t,n)};for(let c of r.chain||[]){let h;if(c.t)h={q:oe.ident(),p:fs(c.t,l)};else if(c.rx!==void 0||c.ry!==void 0||c.rz!==void 0){let f=c.rx!==void 0?[1,0,0]:c.ry!==void 0?[0,1,0]:[0,0,1];h={q:oe.fromAxisAngle(f,nr(Ae(c.rx??c.ry??c.rz,l))),p:[0,0,0]}}else if(c.rot){let f=oe.fromAxisAngle(fs(c.rot.axis,l),nr(Ae(c.rot.deg,l))),d=c.rot.pivot?fs(c.rot.pivot,l):[0,0,0];h={q:f,p:Vt.sub(d,oe.rotate(f,d))}}else throw new Error(`pose ${i}: unknown chain entry ${JSON.stringify(c)}`);o=ir(h,o)}}let a=e?Vl(e):[0,0,0];return{q:o.q,p:Vt.add(o.p,a)}}function IM(i,t){if(!(t>i[0][0]))return{p:i[0][1].slice(),q:i[0][2].slice()};let e=i[i.length-1];if(t>=e[0])return{p:e[1].slice(),q:e[2].slice()};let n=0,s=i.length-1;for(;s-n>1;){let o=n+s>>1;i[o][0]<=t?n=o:s=o}let r=(t-i[n][0])/(i[s][0]-i[n][0]);return{p:Vt.lerp(i[n][1],i[s][1],r),q:oe.slerp(i[n][2],i[s][2],r)}}function xu(i,t,e){let n={};for(let[s,r]of Object.entries(i?.vars||{}))n[s]=t&&t[s]!=null?t[s]:Ae(r,e);return n}function gu(i,t,e,n){let s={};for(let r of Object.keys(t?.vars||{})){let o=i.vars?.[r]??i[r];s[r]=n&&n[r]!=null?n[r]:o!=null?Ae(o,e):null}return xu(t,s,e)}function PM(i,t,e,n,s){let r=a=>xo(a.pose,gu(a,n[a.pose],e,s),a.dp,e,n);if(t<=i[0].t)return r(i[0]);let o=i[i.length-1];if(t>=o.t)return r(o);for(let a=0;a<i.length-1;a++){let l=i[a],c=i[a+1];if(t>=l.t&&t<=c.t){let h=ps.inOut(c.t>l.t?(t-l.t)/(c.t-l.t):1);if(l.pose===c.pose){let f=n[l.pose],d=gu(l,f,e,s),u=gu(c,f,e,s),p={};for(let g of Object.keys(d))p[g]=d[g]+(u[g]-d[g])*h;let x=l.dp?Vl(l.dp):[0,0,0],m=c.dp?Vl(c.dp):[0,0,0];return xo(l.pose,p,Vt.lerp(x,m,h),e,n)}return AM(r(l),r(c),h)}}return r(o)}function LM(i,t){let e=i.groups[t]?.pose;return i.poses[e]?xo(e,null,null,i.params,i.poses):Tn()}function DM(i,t){return i.initial?.group[t]||LM(i,t)}function NM(i,t){let e=[];for(let n of i||[]){let s=n.repeat?Object.entries(n.repeat)[0]:null;(s?s[1]:[null]).forEach((o,a)=>{let l=s?{...t,[s[0]]:o}:t,c={type:n.type,group:n.group||null,index:a,label:n.label?pu(n.label,l):""},h=n.t?fs(n.t,l):[0,1];if(c.t=[Math.max(0,Math.min(1,h[0])),Math.max(0,Math.min(1,h[1]))],c.at=fs(n.at||[0,0,0],l),n.type==="drill"){let f=fs(n.axis||[0,0,-1],l),d=Vt.len(f)||1;c.axis=Vt.scale(f,1/d),c.dia=Ae(n.dia??3,l),c.depth=Ae(n.depth??10,l),c.surface=Ae(n.surface??0,l),c.approach=Ae(n.approach??12,l)}else if(n.type==="callout")c.text=pu(n.text||"",l);else throw new Error(`unknown op type ${n.type}`);e.push(c)})}return e}function Lp(i,t){return t<=.15?-i.approach*(1-ps.inOut(t/.15)):t<=.75?i.depth*ps.inOut((t-.15)/.6):i.depth-(i.depth+i.approach)*ps.inOut((t-.75)/.25)}function Dp(i,t){let e=[];for(let n of i.ops){if(t<n.step.t0)break;let s=n.t1-n.t0,r=s>0?go((t-n.t0)/s):1,o=t<n.t0?"pending":t>=n.t1?"done":"active",a={op:n,phase:o,u:r};if(n.type==="drill"){a.tip=o==="active"?Lp(n,r):null;let l=o==="done"?n.depth:o==="active"?Math.max(...[.15,.75].map(c=>Lp(n,Math.min(r,c)))):0;a.hole=Math.max(0,l-n.surface)}e.push(a)}return e}function _u(i,t={}){let e={};for(let n of i.options||[])e[n.id]=typeof t[n.id]=="boolean"?t[n.id]:!!n.default;return e}function UM(i,t){if(!i.option)return!0;let e=i.option.startsWith("!"),n=!!t[e?i.option.slice(1):i.option];return e?!n:n}function yo(i,t={}){let e=t.optional||{},n=_u(i,t.options),s=m=>!(m.optional&&e[m.id]===!1)&&UM(m,n),r=new Map;for(let m of t.steps||i.steps)for(let g of m.moves||[])for(let _ of g.to)!_.startsWith("@")&&!r.has(_)&&r.set(_,m);let o=new Set([...r].filter(([,m])=>!s(m)).map(([m])=>m)),a=t.initial||null,l=new Map(i.instances.map(m=>[m.id,m])),c=[],h=new Map,f=new Map,d=[],u=0;for(let m of t.steps||i.steps){if(!s(m))continue;let g=m.dur??3,_={id:m.id,index:c.length,stage:m.stage,title:m.title,text:m.text||"",dur:g,t0:u,t1:u+g,raw:m,targets:new Set,groupTargets:new Set},b=[];for(let E of m.moves||[]){let T=E.to,v=T.length,[S,P]=E.t||[0,1],R=Math.min(E.stagger||0,v>1?.7/(v-1):0);for(let D=0;D<v;D++){let O=T[D];if(o.has(O)&&!a)continue;let V=S+D*R*(P-S),L=P-(v-1-D)*R*(P-S),B={step:_,t0:u+V*g,t1:u+L*g,hideAfter:!!E.hideAfter};if(O.startsWith("@")){let X=O.slice(1);B.keys=E.keys.map(z=>({...z,pose:z.pose||i.groups?.[X]?.pose})).sort((z,et)=>z.t-et.t),f.has(X)||f.set(X,[]),f.get(X).push(B),b.push(f.get(X)),_.groupTargets.add(X)}else{if(a&&!a.inst[O]?.visible)continue;let X=l.get(O)?.center||[0,0,0],z;E.keys?z=E.keys.map(et=>mu(et,X)):z=[mu({t:0,...E.from},X),mu({t:1},X)],z.sort((et,$)=>et.t-$.t),B.keys=z,h.has(O)||h.set(O,[]),h.get(O).push(B),_.targets.add(O)}}}let M=NM(m.ops,i.params||{});if(!((m.moves||[]).length&&!_.targets.size&&!_.groupTargets.size&&!M.length)){for(let E of M)d.push({...E,step:_,t0:u+E.t[0]*g,t1:u+E.t[1]*g}),_.ops=(_.ops||0)+1;c.push(_),u+=g}}for(let m of h.values())m.sort((g,_)=>g.step.t0-_.step.t0||g.t0-_.t0);for(let m of f.values())m.sort((g,_)=>g.step.t0-_.step.t0||g.t0-_.t0);let p=new Set,x=new Set;for(let m of i.instances)h.has(m.id)||(a&&a.inst[m.id]?.visible?p.add(m.id):x.add(m.id));return d.sort((m,g)=>m.step.t0-g.step.t0||m.t0-g.t0),{steps:c,total:u,tracks:h,groupTracks:f,absent:x,idle:p,initial:a,ops:d,params:i.params||{},poses:i.poses||{},groups:i.groups||{}}}function Np(i,t){let e=zi(i,i.total,{vars:t}),n={};for(let[s,r]of Object.entries(e.inst))n[s]={visible:r.visible,pose:r.pose};return{inst:n,group:e.group}}function ms(i,t){if(!i.steps.length)return-1;for(let e=i.steps.length-1;e>=0;e--)if(t>=i.steps[e].t0)return e;return 0}function zi(i,t,e={}){let n={},s={},r=ms(i,t),o=i.steps[r];for(let[a,l]of i.tracks){let c=i.initial?.inst[a],h=c?c.pose:Tn(),f=!!c,d=!1,u=c?"placed":"future";for(let p of l){if(t<p.step.t0)break;f=!0,u="placed";let x=p.t1-p.t0,m=x>0?go((t-p.t0)/x):t>=p.t1?1:0;h=RM(p.keys,m),t>p.t0&&t<p.t1&&(d=!0),p.hideAfter&&t>=p.t1&&(f=!1,u="gone")}n[a]={visible:f,absent:!1,phase:u,pose:h,active:d}}for(let a of i.absent)n[a]={visible:!1,absent:!0,phase:"absent",pose:Tn(),active:!1};for(let a of i.idle||[])n[a]={visible:!0,absent:!1,phase:"placed",pose:i.initial.inst[a].pose,active:!1};for(let a of Object.keys(i.initial?.group||{}))i.groupTracks.has(a)||(s[a]=i.initial.group[a]);for(let[a,l]of i.groupTracks){let c=DM(i,a);for(let h of l){if(t<h.step.t0)break;let f=h.t1-h.t0,d=f>0?go((t-h.t0)/f):t>=h.t1?1:0;c=PM(h.keys,d,i.params,i.poses,e.vars)}s[a]=c}return{T:t,stepIndex:r,step:o,inst:n,group:s}}var FM=(i,t)=>((t-i)%360+540)%360-180;function vu(i,t,e){return{target:Vt.lerp(i.target,t.target,e),az:i.az+FM(i.az,t.az)*e,el:i.el+(t.el-i.el)*e,dist:i.dist+(t.dist-i.dist)*e}}function OM(i,t,e){if(!t.length)return null;let n=ms(i,e),s=i.steps[n],r=t[n],o=t[Math.max(0,n-1)],a=Math.min(2.4,s.dur*.7),l=a>0?ps.inOut(go((e-s.t0)/a)):1;return vu(o,r,n===0?1:l)}function Up(i){let t=nr(i.az),e=nr(i.el);return[i.target[0]+i.dist*Math.sin(t)*Math.cos(e),i.target[1]-i.dist*Math.cos(t)*Math.cos(e),i.target[2]+i.dist*Math.sin(e)]}function yu(i,t,e,n=null,s=0){let r=[1e9,1e9,1e9],o=[-1e9,-1e9,-1e9],a=0;for(let h of e){let f=t.get(h),d=i.inst[h];if(!f||!d||!d.visible)continue;let u=i.group[f.group]||Tn(),p=s&&n?n.get(h):null,x=p?{p:Vt.add(d.pose.p,Vt.scale(p,s)),q:d.pose.q}:d.pose,m=ir(u,x),g=f.bbox;for(let _=0;_<8;_++){let b=Gl(m,[_&1?g[3]:g[0],_&2?g[4]:g[1],_&4?g[5]:g[2]]);for(let M=0;M<3;M++)r[M]=Math.min(r[M],b[M]),o[M]=Math.max(o[M],b[M])}a++}let l=a?[(r[0]+o[0])/2,(r[1]+o[1])/2,(r[2]+o[2])/2]:[0,0,0],c=a?Vt.len(Vt.sub(o,r))/2:0;return{lo:r,hi:o,n:a,center:l,radius:c}}function Fp(i,t,e,{fov:n=38,aspect:s=1.5,opts:r={},allIds:o=null}={}){let a=t.raw.camera||{},c=[t.t0+1e-6,(t.t0+t.t1)/2,t.t1-1e-6].map(P=>zi(i,P,r)),h=a.focus&&a.focus.length?a.focus:o||[...e.keys()],f=c.map(P=>yu(P,e,h)).filter(P=>P.n);if(!f.length)return{target:[0,0,100],endTarget:[0,0,100],az:a.az??38,el:a.el??35,dist:1200,follow:!1,focus:h,travel:0,rOne:0};let d=[1e9,1e9,1e9],u=[-1e9,-1e9,-1e9];for(let P of f)for(let R=0;R<3;R++)d[R]=Math.min(d[R],P.lo[R]),u[R]=Math.max(u[R],P.hi[R]);let p=[(d[0]+u[0])/2,(d[1]+u[1])/2,(d[2]+u[2])/2],x=Math.tan(nr(n)/2),m=Math.min(x,x*(s||1)),g=2*Math.atan(m),_=P=>Math.max(220,Math.max(60,P)/Math.sin(g/2)*1.05/(a.zoom||1)),b=Vt.len(Vt.sub(u,d))/2,M=Math.max(...f.map(P=>P.radius)),E=0;for(let P=0;P<f.length;P++)for(let R=P+1;R<f.length;R++)E=Math.max(E,Vt.len(Vt.sub(f[P].center,f[R].center)));let T=a.follow!=null?!!a.follow:E>Math.max(120,M*.6),v=yu(c[c.length-1],e,h),S=T&&v.n?v.center:p;return{target:p,endTarget:S,az:a.az??38,el:a.el??35,dist:_(T?M*1.15:b),follow:T,focus:h,travel:E,rOne:M}}function Op(i,t,e,n,{state:s=null,opts:r={},explodeOff:o=null,explode:a=0}={}){let l=OM(i,t,e);if(!l)return null;let c=ms(i,e),h=t[c],f=c>0&&t[c-1].follow;if(h?.follow||f){let d=s||zi(i,e,r),u=h.target;if(h.follow){let _=yu(d,n,h.focus,o,a);_.n&&(u=_.center)}let p=i.steps[c],x=Math.min(2.4,p.dur*.7),m=ps.inOut(x>0?go((e-p.t0)/x):1),g=c===0?u:t[c-1].endTarget||t[c-1].target;l.target=Vt.lerp(g,u,m)}return l}function kp(i,t,e){let n=[],s=[],r=[...t.values()].filter(o=>o.part===e);if(!r.length)return{direct:n,group:s};for(let o=0;o<i.steps.length;o++){let a=i.steps[o];if([...a.targets].some(h=>t.get(h)?.part===e)){n.push(o);continue}if(!a.groupTargets.size)continue;let l=r.filter(h=>h.group&&a.groupTargets.has(h.group));if(!l.length)continue;let c=zi(i,a.t0+1e-6);l.some(h=>c.inst[h.id]?.visible)&&s.push(o)}return{direct:n,group:s}}var Mu=new Map;function Yt(i,t){if(Mu.has(i))return Mu.get(i);let e=t;try{let n=getComputedStyle(document.documentElement).getPropertyValue("--3d-"+i).trim(),s=/^#([0-9a-f]{6})$/i.exec(n);s&&(e=parseInt(s[1],16))}catch{}return Mu.set(i,e),e}var Qe=(i,t)=>"#"+Yt(i,t).toString(16).padStart(6,"0");function Bp(i,t=""){try{return getComputedStyle(document.documentElement).getPropertyValue(i).trim()||t}catch{return t}}var yi=1,Wl=new Map;function sr(i){let t=Wl.get(i.id);if(!t){let e=new fe;e.userData={open:i.open,over:i.over};let n=new Pe(i.positions,3);e.setAttribute("position",n),e.setIndex(new Pe(i.indices,1));let s=new cn(new F(...i.bbox.slice(0,3)),new F(...i.bbox.slice(3)));e.boundingBox=s,e.boundingSphere=s.getBoundingSphere(new Gn);let r=new fe;r.setAttribute("position",n),r.setIndex(new Pe(i.edges,1)),r.boundingSphere=e.boundingSphere,t={geo:e,edges:r,bbox:i.bbox,nf:i.nf},Wl.set(i.id,t)}return t}function $l(i,t,e){let n=i.geometry;return{id:t,plate:e,mesh:i,positions:n.attributes.position.array,index:n.index.array,matrix:i.matrixWorld.elements.slice(),open:n.userData.open,over:n.userData.over,box:n.boundingBox.clone().applyMatrix4(i.matrixWorld)}}function ql(i,t,e,n=me){let s=new fe;s.setAttribute("position",i.geometry.attributes.position),s.setIndex(new Pe(t,1)),s.boundingSphere=i.geometry.boundingSphere;let r=new n(s,e);return r.matrixAutoUpdate=!1,r.matrix.copy(i.matrix),r.matrixWorldNeedsUpdate=!0,e.clippingPlanes=i.material.clippingPlanes,i.parent.add(r),r}function _o(i){i.removeFromParent(),i.geometry.deleteAttribute("position"),i.geometry.dispose(),i.material.dispose()}var Yl=i=>{let t=new Nt(i);return new yn({color:t,emissive:t,emissiveIntensity:.55,roughness:.8,flatShading:!0,side:We})};function zp(){for(let i of Wl.values())i.geo.dispose(),i.edges.dispose();Wl.clear()}var kM=.034,BM=5,Xl=class{constructor(t){this.host=t,this.renderer=new Ol({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.sharp=Math.min(window.devicePixelRatio||1,2),this.renderer.setPixelRatio(this.sharp),this.slow=0,this.heavy=!1,this.draft=!1,this.renderer.localClippingEnabled=!0,this.renderer.outputColorSpace=nn,t.appendChild(this.renderer.domElement),this.scene=new Fr,this.camera=new sn(30,1,5,12e3),this.camera.up.set(0,0,1),this.camera.layers.enable(yi),this.camera.position.set(600,-900,700),this.controls=new mo(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.14,this.controls.maxDistance=6e4,this.controls.zoomToCursor=!0,this.controls.screenSpacePanning=!0,this.scene.add(new Jr(Yt("sky",15265526),Yt("ground",3159356),1.1));let e=new rs(Yt("sun",16777215),1.6);e.position.set(400,-600,900),this.scene.add(e);let n=new rs(Yt("fill",11848684),.6);n.position.set(-700,500,300),this.scene.add(n);let s=new rs(Yt("rim",16769728),.35);s.position.set(0,900,-300),this.scene.add(s),this.onFrame=null,this.onRender=null,this.onUserCamera=null,this.glide=null,this.frames=0,this.raf=0,this.last=0,this.controls.addEventListener("start",()=>{this.glide=null,this.onUserCamera&&this.onUserCamera(),this.request()}),this.controls.addEventListener("change",()=>this.request()),this.renderer.domElement.addEventListener("webglcontextrestored",()=>this.request()),new ResizeObserver(()=>this.resize()).observe(t),this.resize()}showcase(){let t=this.controls,e=()=>{t.autoRotate=!1};t.enableZoom=!1,t.enablePan=!1,!matchMedia("(prefers-reduced-motion: reduce)").matches&&(t.autoRotate=!0,t.autoRotateSpeed=4,t.addEventListener("start",e),setTimeout(e,15e3),this.request())}turn(t,e){this.controls.autoRotate=!1;let n=this.view();this.setView({...n,az:n.az+t,el:Math.max(-85,Math.min(85,n.el+e))})}request(){this.raf||(this.raf=requestAnimationFrame(t=>this.tick(t)))}tick(t){this.raf=0;let e=this.last?Math.min(.25,(t-this.last)/1e3):0;this.last=t;let n=!1;if(this.onFrame&&this.onFrame(e)&&(n=!0),this.glide){let s=this.glide;s.t=Math.min(1,s.t+e/s.dur);let r=s.t*s.t*(3-2*s.t);this.place(vu(s.from,s.to,r)),s.t>=1?this.glide=null:n=!0}this.controls.update()&&(n=!0),e>0&&(this.slow=e>kM?this.slow+1:0,this.slow>=BM&&(this.heavy=!0)),this.draftMode(n&&this.heavy),this.fitDepth(),this.renderer.render(this.scene,this.camera),this.lens&&this.drawLens(),this.frames++,this.onRender&&this.onRender(),n?this.request():this.last=0}draftMode(t){if(clearTimeout(this.settle),t!==this.draft){if(!t){this.settle=setTimeout(()=>{this.applyDraft(!1),this.request()},120);return}this.applyDraft(!0)}}applyDraft(t){this.draft=t,this.renderer.setPixelRatio(t?Math.max(1,this.sharp/2):this.sharp),t?this.camera.layers.disable(yi):this.camera.layers.enable(yi)}resetSpeed(){this.slow=0,this.heavy=!1}fitDepth(){let t=this.camera,e=t.position.distanceTo(this.controls.target),n=Math.min(5,Math.max(.01,e/200)),s=Math.max(12e3,e*6);(Math.abs(n-t.near)>n*.1||s!==t.far)&&(t.near=n,t.far=s,t.updateProjectionMatrix())}resize(){let t=Math.max(1,this.host.clientWidth),e=Math.max(1,this.host.clientHeight);this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.request()}view(){let t=this.camera.position,e=this.controls.target,n=Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z)||1,s=Math.asin((t.z-e.z)/n)*180/Math.PI,r=Math.atan2(t.x-e.x,-(t.y-e.y))*180/Math.PI;return{target:[e.x,e.y,e.z],az:r,el:s,dist:n}}place(t){let e=Up(t);this.camera.position.set(e[0],e[1],e[2]),this.controls.target.set(t.target[0],t.target[1],t.target[2]),this.camera.lookAt(this.controls.target)}setView(t,e=0){e>0&&!matchMedia("(prefers-reduced-motion: reduce)").matches?this.glide={from:this.view(),to:t,t:0,dur:e}:(this.glide=null,this.place(t)),this.request()}lookBeside(t,e,n,s=.45){let r=this.host.clientHeight,o=this.host.clientWidth,a=t.getBoundingClientRect().top-this.host.getBoundingClientRect().top,l=o>700?r:Math.max(120,a),c=Math.tan(this.camera.fov*Math.PI/360),h=n/c*Math.max(r/l,r/o),f=e.az*Math.PI/180,d=e.el*Math.PI/180,u=[-Math.sin(f)*Math.sin(d),Math.cos(f)*Math.sin(d),Math.cos(d)],p=(1-l/r)*h*c;this.setView({az:e.az,el:e.el,dist:h,target:e.target.map((x,m)=>x-u[m]*p)},s)}makeRoom(t,e){let n=this.view(),s=e.getSize(new F).length()/2;this.host.clientWidth>700||n.dist<s/Math.tan(this.camera.fov*Math.PI/360)*.7||this.lookBeside(t,{...n,target:e.getCenter(new F).toArray()},s)}setClip(t){this.renderer.clippingPlanes=t||[],this.request()}hit(t,e){let n=this.rc||(this.rc=new to);return n.setFromCamera(new At(e.x,e.y),this.camera),n.intersectObjects(t,!1).find(s=>[...this.renderer.clippingPlanes,...s.object.material.clippingPlanes||[]].every(r=>r.distanceToPoint(s.point)>=-1e-6))||null}ray(t,e){let n=new F(t/this.host.clientWidth*2-1,1-e/this.host.clientHeight*2,.5).unproject(this.camera),s=this.camera.position;return{origin:s.toArray(),dir:n.sub(s).normalize().toArray()}}drawLens(){let{x:t,y:e,left:n,top:s,size:r,zoom:o}=this.lens,a=this.renderer,l=this.camera,c=this.host.clientWidth,h=this.host.clientHeight,f=r/o;l.setViewOffset(c,h,t-f/2,e-f/2,f,f),a.setViewport(n,h-s-r,r,r),a.setScissor(n,h-s-r,r,r),a.setScissorTest(!0),a.render(this.scene,l),a.setScissorTest(!1),a.setViewport(0,0,c,h),l.clearViewOffset()}project(t){let e=new F(t[0],t[1],t[2]).project(this.camera);return e.z>1?null:[(e.x*.5+.5)*this.host.clientWidth,(-e.y*.5+.5)*this.host.clientHeight]}snapshot(t=null){this.applyDraft(!1),this.renderer.render(this.scene,this.camera);let e=this.renderer.domElement;if(!t)return e.toDataURL("image/png");let n=document.createElement("canvas"),s=n.getContext("2d");return n.width=e.width,n.height=e.height,s.drawImage(e,0,0),t(s,e.width/this.host.clientWidth),n.toDataURL("image/png")}};var zM=["show","fade","hide"];function HM(i,t){let e=i.find(n=>n.id===t);return e?i.filter(n=>n.part===e.part).map(n=>n.id):[]}var Zl=class{constructor(t=50){this.cap=t,this.map=new Map,this.past=[],this.future=[],this.rev=0,this.scopeAll=!1,this.scopePart=null}selectPart(t){let e=t||null;return e!==this.scopePart&&(this.scopePart=e,this.scopeAll=!1),this.scopeAll}setScope(t){return this.scopeAll=!!t,this.scopeAll}targetIds(t,e){if(!e)return[];let n=HM(t,e);return this.scopeAll&&n.length>1?n:[e]}get(t){return this.map.get(t)||"show"}get size(){return this.map.size}counts(){let t=0,e=0;for(let n of this.map.values())n==="hide"?t++:e++;return{hidden:t,faded:e}}get any(){return this.map.size>0}snap(){return[...this.map]}load(t){this.map=new Map(t),this.rev++}set(t,e){if(!zM.includes(e))return!1;let n=new Map(this.map);for(let s of t)e==="show"?n.delete(s):n.set(s,e);return this.commit(n)}isolate(t,e){let n=new Set(e);if(t.every(l=>n.has(l)?this.get(l)==="show":this.get(l)==="hide")&&this.isoBefore){let l=this.isoBefore;return this.isoBefore=null,this.commit(new Map(l))}let r=this.snap(),o=new Map;for(let l of t)n.has(l)||o.set(l,"hide");let a=this.commit(o);return a&&(this.isoBefore=r),a}reset(){return this.commit(new Map)}commit(t){return VM(t,this.map)?!1:(this.past.push(this.snap()),this.past.length>this.cap&&this.past.shift(),this.future=[],this.map=t,this.rev++,this.isoBefore=null,!0)}get canUndo(){return this.past.length>0}get canRedo(){return this.future.length>0}undo(){return this.past.length?(this.future.push(this.snap()),this.load(this.past.pop()),!0):!1}redo(){return this.future.length?(this.past.push(this.snap()),this.load(this.future.pop()),!0):!1}serialize(){let t={hide:[],fade:[]};for(let[n,s]of this.map)t[s].push(n);let e=[];for(let n of["hide","fade"])t[n].length&&e.push(`${n}=${t[n].sort().join(",")}`);return e.join("&")}restore(t,e){let n=typeof t=="string"?new URLSearchParams(t):t,s=e?new Set(e):null,r=new Map;for(let o of["fade","hide"])for(let a of(n.get(o)||"").split(","))a&&/^[\w.-]{1,64}$/.test(a)&&(!s||s.has(a))&&r.set(a,o);this.map=r,this.rev++,this.past=[],this.future=[],this.isoBefore=null}};function VM(i,t){if(i.size!==t.size)return!1;for(let[e,n]of i)if(t.get(e)!==n)return!1;return!0}function Hp({added:i,user:t="show",xray:e=!1,focus:n=!1,partGhost:s=!1,nextPreview:r=!1}){return!i&&!r?{draw:!1,opacity:0,pickable:!1,outline:0,tier:"absent"}:t==="hide"?{draw:!1,opacity:0,pickable:!1,outline:0,tier:"hide"}:t==="fade"?{draw:!0,opacity:.16,pickable:!1,outline:.35,tier:"fade"}:!i&&r?{draw:!0,opacity:.14,pickable:!1,outline:0,tier:"preview"}:e&&!n?{draw:!0,opacity:.18,pickable:!0,outline:.5,tier:"xray"}:s?{draw:!0,opacity:.42,pickable:!0,outline:1,tier:"ghost"}:{draw:!0,opacity:1,pickable:!0,outline:1,tier:"normal"}}function Vp(i,t,e){if(!i)return"show";let n=t.filter(o=>o.group===i).map(o=>o.id);if(!n.length)return"show";let s=n.map(e);if(s.every(o=>o==="hide"))return"hide";let r=s.filter(o=>o!=="hide");return r.length&&r.every(o=>o==="fade")?"fade":"show"}function Gp(i,t){return[...i].filter(e=>t(e)==="hide")}function Wp(i,t){return i==="hide"?`${t} hidden`:i==="fade"?`${t} faded`:`${t} shown`}var GM=new Nt(Yt("highlight",3900150)),WM=new Wn({color:Yt("hole",461068),polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),XM=new yn({color:Yt("steel",12174028),metalness:.85,roughness:.28}),$M=new yn({color:Yt("chuck",2962235),metalness:.5,roughness:.5}),Xp=new F(0,1,0),qM=new Nt(Yt("edge",658446)),YM=new Nt(Yt("edge-faded",6258608)),ZM=.12,jl=class{constructor(t,e,n){this.stage=t,this.m=e,this.base=n,this.root=new Ie,this.root.visible=!1,t.scene.add(this.root),this.seq="assembly",this.opts={xray:!1,ghost:!1,explode:0,edges:!0,section:{on:!1,axis:"x",pos:0,flip:!1},optional:{},options:{},vars:{}},this.objs=new Map,this.groups=new Map,this.T=0,this.autoCam=!0,this.clipPlane=new $e(new F(-1,0,0),0),this.instById=new Map(e.instances.map(s=>[s.id,s])),this.labels=[],this.opObjs=new Map,this.loaded=0,this.vis=new Zl,this.hover=null,this.opState=new Map,this.opRev=-1,this.onVis=null,this.groupInsts=new Map;for(let s of e.instances)this.groupInsts.has(s.group)||this.groupInsts.set(s.group,[]),this.groupInsts.get(s.group).push({id:s.id,group:s.group})}load(t){let e=new os(1600,32,Yt("grid-major",4936541),Yt("grid",3159613));e.rotation.x=Math.PI/2,e.position.set(0,300,-.2),e.material.transparent=!0,e.material.opacity=.5,this.root.add(e);for(let c of Object.keys(this.m.groups)){let h=new Ie;this.groups.set(c,h),this.root.add(h)}for(let c of this.m.instances){let h=this.m.parts[c.part]||{color:Qe("part",13421772),kind:"printed"},f=new yn({color:h.color,roughness:h.kind==="hardware"?.35:.62,metalness:h.kind==="hardware"?.6:.03,flatShading:!0,side:We,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});f.emissive=GM.clone(),f.emissiveIntensity=0;let d=new Le({color:Yt("edge",658446),transparent:!0,opacity:.45}),u=new Ie;u.name=c.id,u.visible=!1,(this.groups.get(c.group)||this.root).add(u),this.objs.set(c.id,{inst:c,holder:u,mesh:null,lines:null,mat:f,lmat:d,part:h})}this.recompile();let n=this.m.instances.length,s=c=>Qi(c.mesh).then(h=>{let f=this.objs.get(c.id),{geo:d,edges:u}=sr(h);if(f.mesh=new me(d,f.mat),f.mesh.userData.instance=c.id,f.lines=new Je(u,f.lmat),f.lines.layers.set(yi),c.m)for(let p of[f.mesh,f.lines]){let x=c.m;p.matrixAutoUpdate=!1,p.matrix.set(x[0],x[3],x[6],x[9],x[1],x[4],x[7],x[10],x[2],x[5],x[8],x[11],0,0,0,1)}f.holder.add(f.mesh,f.lines),this.loaded++,t&&t(this.loaded,n),this.applyObj(c.id),this.stage.request()}),r=Promise.all(this.m.instances.map(s)),o=this.tl.steps[0]?[...this.tl.steps[0].targets]:[],a=Promise.all(o.map(c=>Qi(this.instById.get(c).mesh))),l=this.m.instances.every(c=>xd(c.mesh))?Promise.resolve():Fo(this.base+"/"+(this.m.pack||"assembly.vpk.gz"));return{first:Promise.race([a,l.then(()=>a)]),all:Promise.all([r,l])}}dispose(){for(let t of this.objs.values())t.mat.dispose(),t.lmat.dispose();this.root.children.find(t=>t.type==="GridHelper")?.dispose(),this.clearOps(),this.stage.scene.remove(this.root)}setActive(t){this.root.visible=t,t?(this.applyClip(),this.stage.request()):(this.stage.setClip([]),this.labels=[])}recompile(){let t=this.tl&&this.tl.steps[ms(this.tl,this.T)]?.id,e=yo(this.m,{optional:this.opts.optional,options:this.opts.options});this.asmTl=e,this.explodeOff=new Map;for(let[s,r]of e.tracks){let a=r[0].keys[0].dp.slice();if(Vt.len(a)<1){let l=this.instById.get(s).center,c=Math.hypot(l[0],l[1]);a=c>30?[l[0]/c*60,l[1]/c*60,0]:[0,0,60]}this.explodeOff.set(s,a)}if(this.tl=this.seq==="disassembly"&&this.m.disassembly?yo(this.m,{optional:this.opts.optional,options:this.opts.options,steps:this.m.disassembly.steps,initial:Np(e)}):e,this.tl!==e){let s={t0:-2,t1:-1,id:""},r=e.ops.filter(o=>o.type==="drill").map(o=>({...o,step:s,t0:-2,t1:-1}));this.tl.ops=[...r,...this.tl.ops]}this.cams=this.tl.steps.map(s=>this.stepCamera(s)),this.buildOps();let n=t?this.tl.steps.findIndex(s=>s.id===t):-1;this.T=Math.min(this.T,this.tl.total),n>=0&&(this.T=Math.min(Math.max(this.T,this.tl.steps[n].t0),this.tl.steps[n].t1-1e-6)),this.apply()}setSequence(t){t==="disassembly"&&!this.m.disassembly&&(t="assembly"),!(t===this.seq&&this.tl)&&(this.seq=t,this.tl=null,this.T=0,this.selected=null,this.recompile())}refreshCams(){this.cams=this.tl.steps.map(t=>this.stepCamera(t))}get total(){return this.tl.total}stepCamera(t){let e=this.stage.camera;return Fp(this.tl,t,this.instById,{fov:e.fov,aspect:e.aspect||1,opts:this.opts})}get stepIndex(){return ms(this.tl,this.T)}get step(){return this.tl.steps[this.stepIndex]}setT(t,{camera:e=!0}={}){this.T=Math.min(this.tl.total,Math.max(0,t)),this.apply(),e&&this.autoCam&&this.applyCamera()}applyCamera(t=0){if(this.m.model){this.frame(this.shownIds(),1.18,{az:38,el:34},t);return}let e=Op(this.tl,this.cams,this.T,this.instById,{state:this.state,opts:this.opts,explodeOff:this.explodeOff,explode:this.opts.explode});e&&this.stage.setView(e,t)}seekStep(t,e="start"){let n=this.tl.steps[Math.max(0,Math.min(this.tl.steps.length-1,t))];this.autoCam=!0,this.setT(e==="end"?n.t1-1e-6:n.t0+1e-6,{camera:!1}),this.applyCamera(.45)}setOption(t,e){this.opts[t]=e,t==="optional"||t==="options"?this.recompile():(this.apply(),this.applyClip())}setVar(t,e){this.opts.vars={...this.opts.vars,[t]:e},this.apply()}applyClip(){let t=this.opts.section;if(this.root.visible&&t.on){let e=t.flip?1:-1;this.clipPlane.normal.set(t.axis==="x"?e:0,t.axis==="y"?e:0,t.axis==="z"?e:0),this.clipPlane.constant=-e*t.pos,this.stage.setClip([this.clipPlane])}else this.stage.setClip([])}apply(){this.state=zi(this.tl,this.T,this.opts);let t=this.state;for(let[n,s]of this.groups){let r=t.group[n]||Tn();s.position.set(...r.p),s.quaternion.set(...r.q)}let e=this.tl.steps[t.stepIndex+1];this.nextTargets=e?e.targets:new Set;for(let n of this.objs.keys())this.applyObj(n);this.applyOps(),this.stage.request()}applyObj(t){let e=this.state,n=this.objs.get(t);if(!e||!n)return;let s=e.inst[t],r=e.step,o=!s.visible&&s.phase==="future"&&this.opts.ghost&&!s.absent&&this.nextTargets.has(t),a=this.vis.get(t),l=!!(r&&r.targets.has(t)),c=Hp({added:s.visible,user:a,xray:this.opts.xray,focus:l,partGhost:!!n.part.ghost,nextPreview:o});n.lk=c,n.pickable=c.pickable;let h=c.draw?c.opacity:0;n.opT=h,n.op===void 0||n.user===void 0?(n.op=h,n.ramp=!1):n.user!==a&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(n.ramp=!0),n.user=a,n.ramp||(n.op=h),this.paint(n,t,s,o?Tn():s.pose)}paint(t,e,n,s){let r=t.lk;if(t.holder.visible=!!t.mesh&&(r.draw||t.op>.004),!t.holder.visible)return;if(s){let c=this.opts.explode?this.explodeOff.get(e):null,h=c?Vt.add(s.p,Vt.scale(c,this.opts.explode)):s.p;t.holder.position.set(...h),t.holder.quaternion.set(...s.q)}let o=t.op;t.mat.transparent=o<1,t.mat.opacity=o,t.mat.depthWrite=o>=.5;let a=e===this.selected||e===this.hover;t.mat.emissiveIntensity=r.tier==="preview"?.55:a?.35:r.tier==="fade"?0:this.m.model?.14:this.state.step?.targets.has(e)?.35:0;let l=this.opts.edges&&r.outline>0&&o>.004;t.lines.visible=l,l&&(t.lmat.color.copy(r.tier==="fade"?YM:qM),t.lmat.opacity=r.tier==="fade"?.5*Math.min(1,o/.16):.18+.3*o)}tick(t){let e=!1,n=t/ZM;for(let[s,r]of this.objs){if(!r.ramp)continue;let o=r.opT-r.op;Math.abs(o)<=n?(r.op=r.opT,r.ramp=!1):(r.op+=Math.sign(o)*n,e=!0),this.paint(r,s,null,null)}return e}userState(t){return this.vis.get(t)}setVis(t,e){let n=this.vis.set(t,e);return n&&this.visChanged(),n}isolate(t){let e=Array.isArray(t)?t:[t],n=this.vis.isolate(this.m.instances.map(s=>s.id),e);return n&&this.visChanged(),n}resetVis(){let t=this.vis.reset();return t&&this.visChanged(),t}undoVis(){let t=this.vis.undo();return t&&this.visChanged(),t}redoVis(){let t=this.vis.redo();return t&&this.visChanged(),t}restoreVis(t){this.vis.restore(t,this.m.instances.map(e=>e.id)),this.visChanged()}visChanged(){this.apply(),this.onVis&&this.onVis()}copies(t){let e=this.instById.get(t);return e?this.m.instances.filter(n=>n.part===e.part).map(n=>n.id):[]}setHover(t){if(t===this.hover)return;let e=this.hover;this.hover=t,this.state&&(e&&this.applyObj(e),t&&this.applyObj(t),this.stage.request())}boundsOf(t){let e=[1e9,1e9,1e9],n=[-1e9,-1e9,-1e9];for(let s of t){let r=this.instById.get(s),o=this.state?.inst[s];if(!r||!o)continue;let a=this.state.group[r.group]||Tn(),l=ir(a,o.visible?o.pose:Tn()),c=r.bbox;for(let h=0;h<8;h++){let f=Gl(l,[h&1?c[3]:c[0],h&2?c[4]:c[1],h&4?c[5]:c[2]]);for(let d=0;d<3;d++)e[d]=Math.min(e[d],f[d]),n[d]=Math.max(n[d],f[d])}}return e[0]>n[0]?null:{lo:e,hi:n}}shownIds(){return[...this.objs].filter(([,t])=>t.lk?.draw&&t.pickable).map(([t])=>t)}fit(t={},e=.45){return this.autoCam=!1,this.frame(this.shownIds(),1.18,t,e)}focus(t){return this.autoCam=!1,this.frame([t],1.5)}frame(t,e,n={},s=.45){let r=this.boundsOf(t);if(!r)return!1;let{lo:o,hi:a}=r,l=this.stage.camera,c={...this.stage.view(),...n},h=c.az*Math.PI/180,f=c.el*Math.PI/180,d=Math.tan(l.fov*Math.PI/360),u=d*(l.aspect||1),p=Vt.scale(Vt.sub(a,o),.5),x=[Math.cos(h),Math.sin(h),0],m=[Math.sin(h)*Math.cos(f),-Math.cos(h)*Math.cos(f),Math.sin(f)],g=[-Math.sin(h)*Math.sin(f),Math.cos(h)*Math.sin(f),Math.cos(f)],_=this.m.model?1:60;for(let b=0;b<8;b++){let M=[b&1?p[0]:-p[0],b&2?p[1]:-p[1],b&4?p[2]:-p[2]],E=T=>T[0]*M[0]+T[1]*M[1]+T[2]*M[2];_=Math.max(_,E(m)+e*Math.max(Math.abs(E(x))/u,Math.abs(E(g))/d))}return this.stage.setView({...c,target:[(o[0]+a[0])/2,(o[1]+a[1])/2,(o[2]+a[2])/2],dist:_},s),!0}select(t){this.selected=t,this.apply()}clearOps(){for(let t of this.opObjs.values())t.bit?.removeFromParent(),t.hole?.removeFromParent(),t.hole?.geometry.dispose(),t.bit?.traverse(e=>e.geometry?.dispose()),t.mats?.forEach(e=>e.dispose());this.opObjs.clear()}buildOps(){this.clearOps(),this.tl.ops.forEach((t,e)=>{if(t.type!=="drill")return;let n=t.group&&this.groups.get(t.group)||this.root,s=t.dia/2,r=t.depth+t.approach+25,o=new Ie,a=XM.clone(),l=$M.clone(),c=WM.clone(),h=new me(new Pi(s,s*.92,r,18).translate(0,r/2,0),a),f=new me(new Yr(s,s*1.2,18).rotateX(Math.PI).translate(0,s*.6,0),a);h.position.y=s*1.2;let d=Math.max(7,s*3),u=new me(new Pi(d,d*.8,34,24).translate(0,17+r+s*1.2,0),l);o.add(h,f,u),o.quaternion.setFromUnitVectors(Xp,new F(-t.axis[0],-t.axis[1],-t.axis[2])),o.visible=!1,n.add(o);let p=new me(new Pi(s*1.04,s*1.04,1,20).translate(0,-.5,0),c);p.quaternion.copy(o.quaternion),p.visible=!1,n.add(p),this.opObjs.set(e,{bit:o,hole:p,op:t,mats:[a,l,c]})})}applyOps(){let t=Dp(this.tl,this.T),e=this.state.step,n=[],s=new Map(t.map(r=>[r.op,r]));this.opRev!==this.vis.rev&&(this.opRev=this.vis.rev,this.opState.clear()),this.tl.ops.forEach((r,o)=>{let a=s.get(r),l=this.opObjs.get(o),c=e&&r.step===e,h=this.opState.get(o);if(h===void 0&&(h=Vp(r.group,this.groupInsts.get(r.group)||[],d=>this.vis.get(d)),this.opState.set(o,h)),h==="hide"){l&&(l.bit.visible=!1,l.hole.visible=!1);return}let f=h==="fade";if(l)for(let d of l.mats)d.transparent=f,d.opacity=f?.16:1,d.depthWrite=!f;if(r.type==="drill"&&l){if(l.bit.visible=!!a&&a.phase==="active",l.bit.visible){let u=Vt.add(r.at,Vt.scale(r.axis,a.tip));l.bit.position.set(...u),l.bit.rotateOnAxis(Xp,.9)}let d=a?a.hole:0;if(l.hole.visible=d>.05,l.hole.visible){let u=Vt.add(r.at,Vt.scale(r.axis,r.surface-.3));l.hole.position.set(...u),l.hole.scale.set(1,d+.3,1)}c&&a&&r.label&&(a.phase==="active"||a.phase==="done"&&r.index===0)&&n.push({group:r.group,at:Vt.add(r.at,Vt.scale(r.axis,r.surface)),text:r.label,kind:"drill",active:a.phase==="active",faded:f})}else r.type==="callout"&&c&&a&&a.phase!=="pending"&&n.push({group:r.group,at:r.at,text:r.text,kind:"callout",active:!0,faded:f})}),this.labels=n}screenLabels(){return this.root.visible?this.labels.map(t=>{let e=t.group&&this.state.group[t.group],n=e?Gl(e,t.at):t.at,s=this.stage.project(n);return s?{...t,x:s[0],y:s[1]}:null}).filter(Boolean):[]}pick(t,e){return this.hit(t,e)?.object.userData.instance??null}hit(t,{through:e=!1}={}){let n=[];for(let s of this.objs.values())s.holder.visible&&s.mesh&&(s.pickable||e&&s.lk?.tier==="fade")&&n.push(s.mesh);return this.root.updateMatrixWorld(!0),this.stage.hit(n,t)}pickPoint(t){let e=this.hit(t);return e&&{object:e.object,positions:e.object.geometry.attributes.position.array,index:e.object.geometry.index.array,matrix:e.object.matrixWorld.elements.slice(),triangle:e.faceIndex,point:e.point.toArray(),distance:e.distance}}solids(){return this.root.updateMatrixWorld(!0),this.m.instances.map(t=>[t,this.objs.get(t.id)?.mesh]).filter(([,t])=>t).map(([t,e])=>$l(e,t.id,t.plate||1))}get poseKey(){return`${this.T.toFixed(4)}|${this.opts.explode}|${JSON.stringify(this.opts.vars)}|${this.seq}`}stepOfPart(t){for(let e of this.tl.steps)for(let n of e.targets)if(this.instById.get(n)?.part===t)return e.index;return-1}};var jM=new Nt(Yt("highlight",3900150));function JM(i,t=26){let e=document.createElement("canvas");e.width=256,e.height=64;let n=e.getContext("2d");n.font=`500 ${t*1.6}px ${Bp("--font-outlier","ui-monospace, monospace")}`,n.fillStyle=Qe("label",14410474),n.textAlign="left",n.textBaseline="middle",n.fillText(i,6,32);let s=new Wr(e),r=new zr(new Ws({map:s,transparent:!0,depthTest:!1}));return r.scale.set(70,17.5,1),r.center.set(0,.5),r}var Jl=class{constructor(t,e,n,s){this.stage=t,this.doc=e,this.m=n,this.base=s,this.bed=e.bed,this.root=new Ie,this.root.visible=!1,t.scene.add(this.root),this.items=[],this.clip=new $e(new F(0,0,-1),1e6),this.layerMM=null,this.selected=null,this.hovered=null}setActive(t){this.root.visible=t,t?this.applyClip():this.stage.setClip([]),this.stage.request()}dispose(){this.clear(),this.stage.scene.remove(this.root)}clear(){for(;this.root.children.length;){let t=this.root.children[0];this.root.remove(t),t.traverse(e=>{e.material&&!e.userData.shared&&((e.material.map||null)?.dispose?.(),e.material.dispose?.())})}this.items=[]}loadMeshes(t){return Fo(this.base+"/"+(this.doc.pack||"plates.vpk.gz"),(e,n,s)=>t&&t(n+1,s))}async show(t,e){let n=this.token=(this.token||0)+1,s=this.doc.packages.find(h=>h.id===t);this.pkg=s,this.plateSel=e,this.clear();let[r,o]=this.bed,a=e==="all"?s.plates:[s.plates[e-1]],l=e==="all"?Math.ceil(Math.sqrt(s.plates.length)):1;this.plateOrigins=[],this.maxZ=0;let c=[];a.forEach((h,f)=>{let d=e==="all"?f%l*1.2*r:0,u=e==="all"?-Math.floor(f/l)*1.2*o:0;this.plateOrigins.push([d,u]),r&&this.root.add(this.bedObject(d,u,h,e==="all")),h.items.forEach((p,x)=>{c.push(Qi(p.mesh).then(m=>{if(n!==this.token)return;let{geo:g,edges:_}=sr(m),b=this.m.parts[p.part]||{title:p.part,color:Qe("part",12303291),kind:"printed",role:""},M=new yn({color:b.color,roughness:.6,metalness:.04,flatShading:!0,side:We,clippingPlanes:[this.clip],emissive:jM.clone(),emissiveIntensity:0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),E=new me(g,M),T=p.m;E.matrixAutoUpdate=!1,E.matrix.set(T[0],T[3],T[6],T[9]+p.at[0]+d,T[1],T[4],T[7],T[10]+p.at[1]+u,T[2],T[5],T[8],T[11],0,0,0,1),E.matrixWorldNeedsUpdate=!0;let v=new Je(_,new Le({color:Yt("edge",658446),transparent:!0,opacity:.4,clippingPlanes:[this.clip]}));v.layers.set(yi),v.matrixAutoUpdate=!1,v.matrix.copy(E.matrix),E.userData={plate:h.n,idx:x,item:p,part:p.part},this.root.add(E,v),this.items.push({mesh:E,lines:v,mat:M,it:p,plate:h.n,part:b}),this.maxZ=Math.max(this.maxZ,p.bbox[5]),this.stage.request()}))})});for(let h of a)for(let f of h.items)this.maxZ=Math.max(this.maxZ,f.bbox[5]);return this.ready=Promise.all(c).then(()=>{this.root.updateMatrixWorld(!0),this.stage.request()}),this.root.updateMatrixWorld(!0),this.applyClip(),this.stage.request(),this.view()}bedObject(t,e,n,s){let[r,o]=this.bed,a=new Ie,l=new me(new ss(r,o),new Wn({color:Yt("bed",2369839),transparent:!0,opacity:.95,depthWrite:!1}));l.position.set(t+r/2,e+o/2,-.3),l.userData.shared=!1,a.add(l);let c=[];for(let u=0;u<=r;u+=10)c.push(t+u,e,-.2,t+u,e+o,-.2);for(let u=0;u<=o;u+=10)c.push(t,e+u,-.2,t+r,e+u,-.2);let h=new fe;h.setAttribute("position",new _e(c,3)),a.add(new Je(h,new Le({color:Yt("bed-grid",4015180),transparent:!0,opacity:.5})));let f=n.margin!=null&&n.margin<3,d=new fe;if(d.setAttribute("position",new _e([t,e,0,t+r,e,0,t+r,e+o,0,t,e+o,0],3)),a.add(new Hr(d,new Le({color:f?Yt("tight",15774761):Yt("bed-edge",9279653)}))),s){let u=JM(`Plate ${n.n}${n.hours!=null?"  "+n.hours+" h":""}`);u.position.set(t+2,e+o+12,0),a.add(u)}return a}view(t=90){let[e,n]=this.bed;if(!e){let x=[1/0,1/0,-1/0,-1/0];for(let m of this.pkg.plates)for(let g of m.items)x[0]=Math.min(x[0],g.bbox[0]),x[1]=Math.min(x[1],g.bbox[1]),x[2]=Math.max(x[2],g.bbox[3]),x[3]=Math.max(x[3],g.bbox[4]);return{target:[(x[0]+x[2])/2,(x[1]+x[3])/2,0],az:0,el:t,dist:Math.hypot(x[2]-x[0],x[3]-x[1])/2/Math.sin(this.stage.camera.fov*Math.PI/360)/Math.min(1,this.stage.camera.aspect||1)*1.1+this.maxZ}}let s=this.plateOrigins.map(x=>x[0]),r=this.plateOrigins.map(x=>x[1]),o=Math.min(...s),a=Math.max(...s)+e,l=Math.min(...r),c=Math.max(...r)+n,h=a-o,f=c-l,d=this.stage.camera.aspect||1.5,u=this.stage.camera.fov*Math.PI/180,p=Math.max(f/2/Math.tan(u/2),h/2/Math.tan(u/2)/d)*1.12;return{target:[(o+a)/2,(l+c)/2,0],az:0,el:t,dist:p}}setLayerMM(t){this.layerMM=t,this.applyClip()}applyClip(){this.layerMM==null?this.clip.constant=1e6:this.clip.constant=this.layerMM,this.root.visible&&this.stage.setClip([]),this.stage.request()}pick(t){let e=this.stage.hit(this.items.map(n=>n.mesh),t);return e?this.items.find(n=>n.mesh===e.object):null}pickPoint(t){let e=this.stage.hit(this.items.map(n=>n.mesh),t);return e&&{object:e.object,positions:e.object.geometry.attributes.position.array,index:e.object.geometry.index.array,matrix:e.object.matrixWorld.elements.slice(),triangle:e.faceIndex,point:e.point.toArray(),distance:e.distance,plate:e.object.userData.plate}}get poseKey(){return`${this.pkg?.id}|${this.plateSel}`}solids(){return this.root.updateMatrixWorld(!0),this.items.map(t=>$l(t.mesh,`${t.plate}:${t.mesh.userData.idx}`,t.plate))}highlight(t,e=!1){for(let n of this.items)n.mat.emissiveIntensity=n===this.selected?.5:n===t?.28:0;this.stage.request()}highlightMany(t){let e=new Set(t);for(let n of this.items)n.mat.emissiveIntensity=n===this.selected?.5:e.has(n)?.3:0;this.stage.request()}select(t){this.selected=t,this.highlight(t)}byKey(t,e){return this.items.find(n=>n.plate===t&&n.mesh.userData.idx===e)}};var Ql=9.81,KM=1.2,QM=15e-6,tb=1e9,$p=.005,dn=Math.PI/180,tc=60/(2*Math.PI);function eb(i,t,e=2){let n=Math.abs(i);return n<=1e-9||t<=0||e<=0?0:e*.5*KM*n*n*Math.pow(t,5)*3.87/Math.sqrt(Math.max(n*t*t/QM,1))}function qp(i,t,e,n,s){let r=Math.abs(i);if(r<=0)return 0;let o=Math.max(0,n)*e.mass_kg*Ql*(e.rub_r*.001),a=Math.max(1e-12,t.Ia+e.Ia),l=Math.max(0,r-o/a*Math.max(0,s));return Math.sign(i)*l}function Eu(i,t){let e=i[0]*t[0]+i[1]*t[1]+i[2]*t[2];if(e>.999999)return[0,0,0,1];if(e<-.999999){let l=Math.abs(i[0])<.9?[1,0,0]:[0,1,0],c=i[1]*l[2]-i[2]*l[1],h=i[2]*l[0]-i[0]*l[2],f=i[0]*l[1]-i[1]*l[0],d=Math.hypot(c,h,f)||1;return[c/d,h/d,f/d,0]}let n=i[1]*t[2]-i[2]*t[1],s=i[2]*t[0]-i[0]*t[2],r=i[0]*t[1]-i[1]*t[0],o=[n,s,r,1+e],a=Math.hypot(o[0],o[1],o[2],o[3])||1;return[o[0]/a,o[1]/a,o[2]/a,o[3]/a]}function ec(i){let t=Math.hypot(i[0],i[1],i[2],i[3])||1;return[i[0]/t,i[1]/t,i[2]/t,i[3]/t]}function nb(i,{xMm:t=0,yMm:e=0,w0:n=0,leanDeg:s=5,dirDeg:r=0,mu:o=.3,launchKick:a=0,lossless:l=!1}={}){let c=i.physics,h=c.mass_kg,f=c.Ia,d=c.It,u=c.l_m,p=c.rim_r_m,x=i.tip_r*.001,m=c.limit_deg,g=Math.cos(m*dn),_=Math.max(0,Math.min(85,s))*dn,b=r*dn,M=Math.sin(_)*Math.cos(b),E=Math.sin(_)*Math.sin(b),T=Math.cos(_),v=t*.001,S=e*.001,P=v+u*M,R=S+u*E,D=a*Math.cos(b),O=a*Math.sin(b),V=f*n*M,L=f*n*E,B=f*n*T,X=Math.pow(3*h*Ql*x/(4*tb),1/3),z=Eu([0,0,1],[M,E,T]);return{id:i.id,label:i.label,instances:i.instances,pivotMm:i.pivot.slice(),tipRMm:i.tip_r,rimZMm:c.rim_z_mm,dragFactor:l?0:i.drag_factor??2,mu:l?0:Math.max(0,o),m:h,Ia:f,It:d,l:u,r:p,R:x,limitDeg:m,cap:g,aHertz:X,lossless:l,y:[M,E,T,V,L,B,D,O,P,R],q:z,t:0,spinTime:null,phase:Math.abs(n)>.001&&T>=g?"spinning":"tumbling",leanDeg:_/dn,rpm:Math.abs(n)*tc,hoverMm:0,collisions:0,trail:[[t,e]],trailAcc:0}}function Kl(i,t,e){let[n,s,r,o,a,l,c,h]=t,{m:f,Ia:d,It:u,l:p,r:x,R:m,mu:g,aHertz:_,dragFactor:b,lossless:M}=i,E=o*n+a*s+l*r,T=E*(1/d-1/u),v=o/u+T*n,S=a/u+T*s,P=l/u+T*r,R=-p*n,D=-p*s,O=-p*r-m,V=c+S*O-P*D,L=h+P*R-v*O,B=Math.sqrt(V*V+L*L+$p*$p),X=-g*V/B,z=-g*L/B,et=-(3*Math.PI/16)*g*_*Math.max(-1,Math.min(1,P)),$=D-O*z,Q=O*X-R,nt=R*z-D*X+et,Mt=M?0:Math.sign(E)*eb(E/d,x,b),Ft=S*r-P*s,Z=P*n-v*r,mt=v*s-S*n,vt=($*s-Q*n)/u,Ct=(o*Z-a*Ft)/u,pt=1-f*p*vt,Pt=pt>.05?Math.max(0,f*(Ql+p*Ct)/pt):f*Ql;e[0]=Ft,e[1]=Z,e[2]=mt,e[3]=Pt*$-Mt*n,e[4]=Pt*Q-Mt*s,e[5]=Pt*nt-Mt*r,e[6]=Pt*X/f,e[7]=Pt*z/f,e[8]=c,e[9]=h}var bu=new Float64Array(10),Su=new Float64Array(10),wu=new Float64Array(10),Yp=new Float64Array(10),rr=new Float64Array(10);function ib(i,t){let e=i.y;Kl(i,e,bu);for(let b=0;b<10;b++)rr[b]=e[b]+.5*t*bu[b];Kl(i,rr,Su);for(let b=0;b<10;b++)rr[b]=e[b]+.5*t*Su[b];Kl(i,rr,wu);for(let b=0;b<10;b++)rr[b]=e[b]+t*wu[b];Kl(i,rr,Yp);for(let b=0;b<10;b++)e[b]+=t/6*(bu[b]+2*Su[b]+2*wu[b]+Yp[b]);let n=Math.hypot(e[0],e[1],e[2])||1;e[0]/=n,e[1]/=n,e[2]/=n;let r=(e[3]*e[0]+e[4]*e[1]+e[5]*e[2])*(1/i.Ia-1/i.It),o=e[3]/i.It+r*e[0],a=e[4]/i.It+r*e[1],l=e[5]/i.It+r*e[2],[c,h,f,d]=i.q,u=.5*(o*d+a*f-l*h),p=.5*(-o*f+a*d+l*c),x=.5*(o*h-a*c+l*d),m=.5*(-o*c-a*h-l*f),g=ec([c+t*u,h+t*p,f+t*x,d+t*m]),_=oe.rotate(g,[0,0,1]);g=ec(oe.mul(Eu(_,[e[0],e[1],e[2]]),g)),i.q=g,i.t+=t}function sb(i,t,{arenaRadiusM:e=.18,hMax:n=8e-4}={}){if(i.phase==="stopped"||t<=0)return;if(i.hoverMm>0&&(i.hoverMm=Math.max(0,i.hoverMm-t*140)),i.phase==="spinning"){let l=Math.max(1,Math.ceil(t/n)),c=t/l;for(let h=0;h<l;h++){if(ib(i,c),i.y[2]<i.cap){i.phase="tumbling",i.spinTime=i.t;break}if(e>0){let f=i.y[8]-i.l*i.y[0],d=i.y[9]-i.l*i.y[1],u=Math.hypot(f,d),p=Math.max(.01,e-i.r);if(u>p){let x=f/u,m=d/u,g=u-p;i.y[8]-=x*g,i.y[9]-=m*g;let _=i.y[6]*x+i.y[7]*m;_>0&&(i.y[6]-=1.65*_*x,i.y[7]-=1.65*_*m,i.y[3]+=m*_*i.m*i.l*.35,i.y[4]-=x*_*i.m*i.l*.35)}}}}else if(i.phase==="tumbling"){let l=i.y,c=Math.exp(-3.6*t),h=Math.exp(-4.5*t);if(l[3]*=c,l[4]*=c,l[5]*=c,l[6]*=h,l[7]*=h,l[8]+=l[6]*t,l[9]+=l[7]*t,e>0){let E=l[8]-i.l*l[0],T=l[9]-i.l*l[1],v=Math.hypot(E,T),S=Math.max(.01,e-i.r);if(v>S){let P=S/v;l[8]=E*P+i.l*l[0],l[9]=T*P+i.l*l[1],l[6]*=-.4,l[7]*=-.4}}let f=Math.acos(Math.max(-1,Math.min(1,l[2]))),d=Math.min(Math.PI*.46,(i.limitDeg+1.5)*dn),u=f+(d-f)*Math.min(1,t*8),p=Math.hypot(l[0],l[1]),x=p>1e-6?l[0]/p:1,m=p>1e-6?l[1]/p:0;l[0]=Math.sin(u)*x,l[1]=Math.sin(u)*m,l[2]=Math.cos(u);let _=(l[3]*l[0]+l[4]*l[1]+l[5]*l[2])/i.Ia,b=oe.fromAxisAngle([l[0],l[1],l[2]],_*t),M=ec(oe.mul(b,i.q));M=ec(oe.mul(Eu(oe.rotate(M,[0,0,1]),[l[0],l[1],l[2]]),M)),i.q=M,i.t+=t,Math.abs(_)<1.2&&Math.hypot(l[6],l[7])<.004&&Math.abs(u-d)<.01&&(l[3]=l[4]=l[5]=l[6]=l[7]=0,i.phase="stopped")}let s=i.y[3]*i.y[0]+i.y[4]*i.y[1]+i.y[5]*i.y[2];i.rpm=Math.abs(s/i.Ia)*tc,i.leanDeg=Math.acos(Math.max(-1,Math.min(1,i.y[2])))/dn;let r=(i.y[8]-i.l*i.y[0])*1e3,o=(i.y[9]-i.l*i.y[1])*1e3,a=i.trail[i.trail.length-1];(!a||Math.hypot(r-a[0],o-a[1])>=2)&&(i.trail.push([r,o]),i.trail.length>500&&i.trail.shift())}function rb(i){for(let t=0;t<i.length;t++)for(let e=t+1;e<i.length;e++){let n=i[t],s=i[e];if(n.phase==="stopped"&&s.phase==="stopped")continue;let r=n.y[8]-n.l*n.y[0],o=n.y[9]-n.l*n.y[1],a=s.y[8]-s.l*s.y[0],l=s.y[9]-s.l*s.y[1],c=a-r,h=l-o,f=Math.hypot(c,h),d=n.r+s.r;if(f>=d)continue;let u=f>1e-6?c/f:1,p=f>1e-6?h/f:0,x=1/n.m,m=1/s.m,g=x+m,_=d-f+1e-4;n.y[8]-=u*_*(x/g),n.y[9]-=p*_*(x/g),s.y[8]+=u*_*(m/g),s.y[9]+=p*_*(m/g);let b=s.y[6]-n.y[6],M=s.y[7]-n.y[7],E=b*u+M*p;if(E<0){let T=-1.72*E/g;n.y[6]-=T*x*u,n.y[7]-=T*x*p,s.y[6]+=T*m*u,s.y[7]+=T*m*p;let v=(n.y[3]*n.y[0]+n.y[4]*n.y[1]+n.y[5]*n.y[2])/n.Ia,S=(s.y[3]*s.y[0]+s.y[4]*s.y[1]+s.y[5]*s.y[2])/s.Ia,P=-p,R=u,D=(v*n.r+S*s.r)*.04,O=Math.max(-.015,Math.min(.015,D*(1/g)));n.y[6]+=O*x*P,n.y[7]+=O*x*R,s.y[6]-=O*m*P,s.y[7]-=O*m*R;let V=1-Math.min(.12,.04*(s.Ia/Math.max(1e-9,n.Ia))),L=1-Math.min(.12,.04*(n.Ia/Math.max(1e-9,s.Ia)));for(let B=3;B<6;B++)n.y[B]*=V,s.y[B]*=L;n.y[3]+=p*T*n.l*.5,n.y[4]-=u*T*n.l*.5,s.y[3]-=p*T*s.l*.5,s.y[4]+=u*T*s.l*.5,n.collisions++,s.collisions++}}}function Zp(i,t=0){let e=(i.y[8]-i.l*i.y[0])*1e3,n=(i.y[9]-i.l*i.y[1])*1e3,s=Math.acos(Math.max(-1,Math.min(1,i.y[2]))),r=i.tipRMm+(i.rimZMm-i.tipRMm)*Math.cos(s)-i.r*1e3*Math.sin(s),o=r<0?-r:0,a=t+i.tipRMm+o+i.hoverMm,l=[i.pivotMm[0],i.pivotMm[1],t+i.tipRMm];return{p:Vt.sub([e,n,a],oe.rotate(i.q,l)),q:i.q}}var nc=class{constructor(t){this.demo=t,this.values=Object.fromEntries((t.controls||[]).map(n=>[n.id,n.default]));let e=t.payloads.find(n=>n.default)||t.payloads[0];this.selectedId=e.id,this.phase="ready",this.phaseT=0,this.pullDur=.28,this.liftDur=.35,this.spawnMm=[0,0],this.active=[],this.lastSummary=null,this.pullFrac=0,this.liftFrac=0,this.rackDispMm=0,this.spindleDeg=0,this.poisedSpinDeg=0}payload(t=this.selectedId){return this.demo.payloads.find(e=>e.id===t)||this.demo.payloads[0]}get pullSpeed(){return this.values.pull_speed??1}get launchAngle(){return this.values.launch_angle??5}get launchDir(){return this.values.launch_dir??0}get mu(){return this.values.surface_mu??this.demo.surface.mu??.3}preview(){let t=this.demo.launcher,e=this.payload(),n=this.pullSpeed/(t.rack.pitch_radius*.001),s=qp(n,e.physics,t.spindle,this.mu,t.release_delay);return{rpmRaw:Math.round(n*tc),rpmRelease:Math.round(s*tc),massG:+(e.physics.mass_kg*1e3).toFixed(1),limitDeg:e.physics.limit_deg,willTipFast:this.launchAngle>=e.physics.limit_deg-1}}selectPayload(t){this.demo.payloads.some(e=>e.id===t)&&(this.selectedId=t,this.phase==="free"&&this.prepareAnother())}setValue(t,e){let n=this.demo.controls.find(s=>s.id===t);!n||!Number.isFinite(e)||(this.values[t]=Math.max(n.min,Math.min(n.max,e)))}pickSpawn(){if(!this.active.length)return[0,0];let t=Math.min(75,this.demo.surface.radius*.42),e=[[0,0],[t,0],[-t,0],[0,t],[0,-t],[t*.7,t*.7],[-t*.7,-t*.7]],n=e[0],s=-1;for(let[r,o]of e){let a=1/0;for(let l of this.active){let c=(l.y[8]-l.l*l.y[0])*1e3,h=(l.y[9]-l.l*l.y[1])*1e3;a=Math.min(a,Math.hypot(r-c,o-h))}a>s&&(s=a,n=[r,o])}return n}prepareAnother(){this.active=this.active.filter(t=>t.id!==this.selectedId),this.spawnMm=this.pickSpawn(),this.phase="ready",this.phaseT=0,this.pullFrac=0,this.liftFrac=0,this.rackDispMm=0,this.spindleDeg=0,this.poisedSpinDeg=0}launch(){if(this.phase==="pulling"||this.phase==="lifting")return;this.active=this.active.filter(e=>e.id!==this.selectedId),this.phase==="free"&&(this.spawnMm=this.pickSpawn());let t=this.demo.launcher.rack;this.pullDur=Math.max(.14,Math.min(.65,t.exit*.001/Math.max(.25,this.pullSpeed))),this.liftDur=Math.max(.22,this.demo.launcher.release_delay),this.phase="pulling",this.phaseT=0,this.pullFrac=0,this.liftFrac=0,this.rackDispMm=0,this.spindleDeg=0,this.poisedSpinDeg=0}reset(){this.active=[],this.lastSummary=null,this.spawnMm=[0,0],this.phase="ready",this.phaseT=0,this.pullFrac=0,this.liftFrac=0,this.rackDispMm=0,this.spindleDeg=0,this.poisedSpinDeg=0}get running(){return this.phase==="pulling"||this.phase==="lifting"||this.active.some(t=>t.phase!=="stopped")}step(t){let e=Math.min(.05,Math.max(0,t)),n=this.demo.launcher,s=n.rack,r=n.spindle,o=this.demo.surface.radius*.001;for(let a of this.active)sb(a,e,{arenaRadiusM:o});if(this.active.length>1&&rb(this.active),this.phase==="pulling"){this.phaseT+=e;let a=Math.min(1,this.phaseT/this.pullDur);this.pullFrac=a;let l=Math.pow(a,1.45);this.rackDispMm=s.exit*l;let h=Math.min(this.rackDispMm,s.stroke)/s.pitch_radius;if(this.spindleDeg=r.sign*h/dn,this.poisedSpinDeg=n.spin_sign*h/dn,a>=1){this.phase="lifting",this.phaseT=0;let f=this.payload(),d=n.spin_sign*this.pullSpeed/(s.pitch_radius*.001),u=qp(d,f.physics,r,this.mu,n.release_delay),p=.14*this.pullSpeed*Math.sin(this.launchAngle*dn),x=nb(f,{xMm:this.spawnMm[0],yMm:this.spawnMm[1],w0:u,leanDeg:this.launchAngle,dirDeg:this.launchDir,mu:this.mu,launchKick:p});x.hoverMm=Math.min(14,Math.sin(this.launchAngle*dn)*(n.hover_r*.45)),this.active.push(x)}}else this.phase==="lifting"&&(this.phaseT+=e,this.liftFrac=Math.min(1,this.phaseT/this.liftDur),this.liftFrac>=1&&(this.phase="free",this.phaseT=0));return this.running}poiseTransform(){let t=this.demo.launcher,e=this.launchAngle*dn,n=this.launchDir*dn,s=Math.min(14,Math.sin(e)*(t.hover_r*.45));return{q:oe.mul(oe.fromAxisAngle([0,0,1],n),oe.fromAxisAngle([0,1,0],e)),hover:s,spawnMm:this.spawnMm}}launcherState(t){let e=this.demo.launcher,n=this.demo.surface.z,{q:s,hover:r,spawnMm:o}=this.poiseTransform(),a=this.payload(),l=[o[0],o[1],n+a.tip_r+r],c=[o[0]-e.origin[0],o[1]-e.origin[1],n+r-e.origin[2]],h={p:Vt.add(t.p,c),q:t.q.slice()},f={q:s,p:Vt.sub(l,oe.rotate(s,l))};h=ir(f,h);let d=this.phase==="ready"||this.phase==="pulling"||this.phase==="lifting",u=1;if(this.phase==="lifting"){let E=this.liftFrac*this.liftFrac*(3-2*this.liftFrac);h={p:Vt.add(h.p,[0,-E*40,E*e.lift_z]),q:h.q},u=Math.max(0,1-E*1.15)}let p=e.rack,x=e.spindle,m=Vt.len(p.axis)||1,g={p:Vt.scale(p.axis,this.rackDispMm/m),q:oe.ident()},_=oe.fromAxisAngle(x.axis,this.spindleDeg*dn),b={q:_,p:Vt.sub(x.pivot,oe.rotate(_,x.pivot))},M=null;if(this.phase==="ready"||this.phase==="pulling"){let E=oe.fromAxisAngle([0,0,1],this.poisedSpinDeg*dn),T=oe.mul(s,E),v=[a.pivot[0],a.pivot[1],n+a.tip_r];M={q:T,p:Vt.sub(l,oe.rotate(T,v))}}return{visible:d,opacity:u,groupPose:h,rackPose:g,spindlePose:b,poisedPose:M}}};var ob=new Nt(Yt("edge",658446)),jp=500,Jp=Math.PI/180,ic=class{constructor(t,e){this.stage=t,this.m=e,this.demo=e.demo,this.root=new Ie,this.root.visible=!1,t.scene.add(this.root),this.objs=new Map,this.groups=new Map,this.instById=new Map(e.instances.map(n=>[n.id,n])),this.speed=1,this.ready=!1,this.sim=null,this.trails=new Map,this.guides=null,this.mech=null,this.onTick=null}async ensureBuilt(){if(this.ready)return;this.ready=!0,this.demo.kind==="spin_launcher"?this.buildSpinScene():this.buildMechanismScene();for(let e of Object.keys(this.m.groups)){let n=new Ie;this.groups.set(e,n),this.root.add(n)}for(let e of this.m.instances){let n=this.m.parts[e.part]||{color:Qe("part",13421772),kind:"printed"},s=new yn({color:n.color,roughness:n.kind==="hardware"?.35:.62,metalness:n.kind==="hardware"?.6:.03,flatShading:!0,side:We,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),r=new Le({color:ob,transparent:!0,opacity:.45}),o=new Ie;o.name=e.id,o.visible=!1,(this.groups.get(e.group)||this.root).add(o),this.objs.set(e.id,{inst:e,holder:o,mesh:null,lines:null,mat:s,lmat:r,part:n})}await Promise.all(this.m.instances.map(e=>Qi(e.mesh).then(n=>{let s=this.objs.get(e.id);if(!s)return;let{geo:r,edges:o}=sr(n);if(s.mesh=new me(r,s.mat),s.lines=new Je(o,s.lmat),s.lines.layers.set(yi),e.m)for(let a of[s.mesh,s.lines]){let l=e.m;a.matrixAutoUpdate=!1,a.matrix.set(l[0],l[3],l[6],l[9],l[1],l[4],l[7],l[10],l[2],l[5],l[8],l[11],0,0,0,1)}s.holder.add(s.mesh,s.lines)}))),this.sync()}buildSpinScene(){let t=this.demo,e=t.surface.radius,n=t.surface.z;this.sim=new nc(t);let s=new Wn({color:Yt("bed",405345),transparent:!0,opacity:.35,depthWrite:!1}),r=new me(new qr(e,96),s);r.position.set(0,0,n-.3),this.root.add(r);let o=[];for(let _=0;_<=96;_++){let b=_/96*Math.PI*2;o.push(new F(Math.cos(b)*e,Math.sin(b)*e,n+.1))}let a=new fe().setFromPoints(o),l=new Ii(a,new Le({color:Yt("bed-edge",13689326),transparent:!0,opacity:.85}));this.root.add(l);let c=[];for(let _=0;_<64;_++){let b=_/64*Math.PI*2,M=(_+1)/64*Math.PI*2;c.push(new F(Math.cos(b)*e*.5,Math.sin(b)*e*.5,n+.05),new F(Math.cos(M)*e*.5,Math.sin(M)*e*.5,n+.05))}c.push(new F(-e,0,n+.05),new F(e,0,n+.05),new F(0,-e,n+.05),new F(0,e,n+.05));let h=new fe().setFromPoints(c);this.root.add(new Je(h,new Le({color:Yt("bed-grid",5075878),transparent:!0,opacity:.6})));let f=new Ie,d=new Float32Array(18),u=new fe;u.setAttribute("position",new Pe(d,3));let p=new Je(u,new Le({color:Yt("measured",15777866)})),x=new Float32Array(12),m=new fe;m.setAttribute("position",new Pe(x,3));let g=new Je(m,new Le({color:Yt("highlight",14083839),transparent:!0,opacity:.75}));f.add(p,g),this.root.add(f),this.guides={group:f,aimBuf:d,aimGeo:u,plumbBuf:x,plumbGeo:m};for(let _ of t.payloads){let b=new Float32Array(jp*3),M=new fe;M.setAttribute("position",new Pe(b,3)),M.setDrawRange(0,0);let E=new Ii(M,new Le({color:Yt("measured",15777866),transparent:!0,opacity:.85}));E.frustumCulled=!1,this.root.add(E),this.trails.set(_.id,{buf:b,geo:M,line:E})}this.usePose=xo(t.launcher.pose,null,null,this.m.params||{},this.m.poses||{})}buildMechanismScene(){let t=new os(1600,32,Yt("grid-major",4936541),Yt("grid",3159613));t.rotation.x=Math.PI/2,t.position.set(0,300,-.2),t.material.transparent=!0,t.material.opacity=.45,this.root.add(t);let e=yo(this.m),n=this.demo.step?e.steps.find(o=>o.id===this.demo.step):e.steps[e.steps.length-1],s=n?n.t1-1e-6:e.total,r={};for(let o of this.demo.controls||[]){let a=(this.m.controls||[]).find(l=>l.id===o);a&&(r[a.var]=Ae(a.default??a.min??0,this.m.params||{}))}this.mech={tl:e,T:s,vars:r,sweeping:!1,sweepT:0}}setActive(t){this.root.visible=t,t&&(this.stage.setClip([]),this.sync(),this.stage.request())}setEdges(t){for(let e of this.objs.values())e.lines&&(e.lines.visible=t);this.stage.request()}fit(t=.45){let e=this.demo.camera;if(e){let s=this.stage.camera.aspect||1,r=s<.8?1/Math.max(.5,s):1;this.stage.setView({az:e.az??26,el:e.el??34,dist:(e.dist??280)*r,target:e.target?e.target.slice():[0,0,15]},t);return}let n=this.demo.surface?.radius||180;this.stage.setView({az:26,el:34,dist:n*2.1,target:[0,0,15]},t)}tick(t){if(!this.root.visible||!this.ready)return!1;let e=matchMedia("(prefers-reduced-motion: reduce)").matches;if(this.demo.kind==="spin_launcher")return this.sim.running?(this.sim.step(t*this.speed*(e?.35:1)),this.sync(),this.onTick&&this.onTick(),this.sim.running):!1;if(this.mech?.sweeping&&this.demo.sweep){let n=(this.m.controls||[]).find(a=>a.var===this.demo.sweep.var);if(!n)return this.mech.sweeping=!1,!1;let s=Ae(n.min,this.m.params||{}),r=Ae(n.max,this.m.params||{});this.mech.sweepT+=t*(e?.25:1);let o=.5-.5*Math.cos(this.mech.sweepT/(this.demo.sweep.period||6)*Math.PI*2);return this.mech.vars[n.var]=s+(r-s)*o,this.sync(),this.onTick&&this.onTick(),!0}return!1}sync(){this.ready&&(this.demo.kind==="spin_launcher"?this.syncSpin():this.syncMechanism(),this.stage.request())}syncSpin(){let t=this.sim,e=this.demo,n=e.launcher,s=e.surface.z,r=t.launcherState(this.usePose);for(let l of this.objs.values())l.holder.visible=!1;let o=this.groups.get(n.group);o&&(o.visible=r.visible,o.position.set(...r.groupPose.p),o.quaternion.set(...r.groupPose.q));for(let l of this.objs.values())l.inst.group===n.group&&(l.holder.visible=r.visible&&!!l.mesh,l.mat.transparent=r.opacity<.99,l.mat.opacity=r.opacity,l.mat.depthWrite=r.opacity>=.5,l.inst.id===n.rack.instance?(l.holder.position.set(...r.rackPose.p),l.holder.quaternion.set(...r.rackPose.q)):l.inst.id===n.spindle.instance?(l.holder.position.set(...r.spindlePose.p),l.holder.quaternion.set(...r.spindlePose.q)):(l.holder.position.set(0,0,0),l.holder.quaternion.set(0,0,0,1)));for(let[l,c]of this.groups)l!==n.group&&(c.position.set(0,0,0),c.quaternion.set(0,0,0,1));if(r.poisedPose){let l=t.payload();for(let c of l.instances){let h=this.objs.get(c);!h||!h.mesh||(h.holder.visible=!0,h.mat.transparent=!1,h.mat.opacity=1,h.mat.depthWrite=!0,h.holder.position.set(...r.poisedPose.p),h.holder.quaternion.set(...r.poisedPose.q))}}let a=new Set;for(let l of t.active){a.add(l.id);let c=Zp(l,s);for(let f of l.instances){let d=this.objs.get(f);!d||!d.mesh||(d.holder.visible=!0,d.mat.transparent=!1,d.mat.opacity=1,d.mat.depthWrite=!0,d.holder.position.set(...c.p),d.holder.quaternion.set(...c.q))}let h=this.trails.get(l.id);if(h){let f=Math.min(l.trail.length,jp);for(let d=0;d<f;d++)h.buf[3*d]=l.trail[d][0],h.buf[3*d+1]=l.trail[d][1],h.buf[3*d+2]=s+.35;h.geo.attributes.position.needsUpdate=!0,h.geo.setDrawRange(0,f),h.line.visible=f>1}}for(let[l,c]of this.trails)a.has(l)||(c.geo.setDrawRange(0,0),c.line.visible=!1);if(this.guides){let l=t.phase==="ready";if(this.guides.group.visible=l,l){let[c,h]=t.spawnMm,f=t.launchDir*Jp,d=t.launchAngle*Jp,u=e.controls.find(D=>D.id==="pull_speed"),p=u?(t.pullSpeed-u.min)/Math.max(1e-6,u.max-u.min):.5,x=34+62*Math.max(0,Math.min(1,p)),m=Math.cos(f),g=Math.sin(f),_=c+m*x,b=h+g*x,M=s+.6,E=11,T=-g,v=m,S=this.guides.aimBuf;S[0]=c,S[1]=h,S[2]=M,S[3]=_,S[4]=b,S[5]=M,S[6]=_,S[7]=b,S[8]=M,S[9]=_-m*E+T*E*.55,S[10]=b-g*E+v*E*.55,S[11]=M,S[12]=_,S[13]=b,S[14]=M,S[15]=_-m*E-T*E*.55,S[16]=b-g*E-v*E*.55,S[17]=M,this.guides.aimGeo.attributes.position.needsUpdate=!0;let P=this.guides.plumbBuf,R=44;P[0]=c,P[1]=h,P[2]=s,P[3]=c,P[4]=h,P[5]=s+R,P[6]=c,P[7]=h,P[8]=s,P[9]=c+Math.sin(d)*m*R,P[10]=h+Math.sin(d)*g*R,P[11]=s+Math.cos(d)*R,this.guides.plumbGeo.attributes.position.needsUpdate=!0}}}syncMechanism(){let t=zi(this.mech.tl,this.mech.T,{vars:this.mech.vars});for(let[e,n]of this.groups){let s=t.group[e]||Tn();n.position.set(...s.p),n.quaternion.set(...s.q)}for(let[e,n]of this.objs){let s=t.inst[e];n.holder.visible=!!n.mesh&&!!s?.visible,n.holder.visible&&(n.holder.position.set(...s.pose.p),n.holder.quaternion.set(...s.pose.q))}}dispose(){for(let t of this.objs.values())t.mat.dispose(),t.lmat.dispose();for(let t of this.trails.values())t.geo.dispose(),t.line.material.dispose();this.guides&&(this.guides.aimGeo.dispose(),this.guides.plumbGeo.dispose()),this.stage.scene.remove(this.root)}};var ab=250,lb=400,cb=8,hb=400,ub=1800,ar=null,Zn=null,Tu=0,vo=0,Au=0,_i=null,or=null,Kp=0,Kt=(i,t,e)=>({"aria-label":i,"data-tip":i,"data-key":t||null,"data-what":e||null});function db(){return ar||(ar=y("div",{id:"tt",role:"tooltip",hidden:!0}),document.body.append(ar)),ar}function Mo(){clearTimeout(Tu),clearTimeout(Kp),!(!ar||!Zn)&&(Zn.removeAttribute("aria-describedby"),Zn=null,ar.hidden=!0,Au=performance.now())}function sc(i){if(!i||!i.isConnected)return;let t=db();Zn&&Zn!==i&&Zn.removeAttribute("aria-describedby"),Zn=i,t.replaceChildren(...[y("span",{class:"tt-n"},i.dataset.tip),i.dataset.key?y("kbd",{},i.dataset.key):null,i.dataset.what&&!i.closest(".labelled")?y("span",{class:"tt-w"},i.dataset.what):null].filter(Boolean)),t.hidden=!1,i.setAttribute("aria-describedby","tt");let e=i.getBoundingClientRect(),n=t.getBoundingClientRect(),s=i.closest("#toolbar"),r=!!s&&getComputedStyle(s).flexDirection==="column",o,a;r?(o=e.right+8,a=e.top+(e.height-n.height)/2,o+n.width>innerWidth-8&&(o=e.left-8-n.width)):(o=e.left+(e.width-n.width)/2,a=e.top-n.height-8,a<8&&(a=e.bottom+8)),t.style.left=Math.round(Math.min(Math.max(8,o),innerWidth-n.width-8))+"px",t.style.top=Math.round(Math.min(Math.max(8,a),innerHeight-n.height-8))+"px",Au=performance.now()}function rc(){if(rc.done)return;rc.done=!0;let i=e=>e instanceof Element?e.closest("[data-tip]"):null;document.addEventListener("pointerover",e=>{if(e.pointerType!=="mouse")return;let n=i(e.target);!n||n===Zn||(clearTimeout(Tu),Zn||performance.now()-Au<hb?sc(n):Tu=setTimeout(()=>sc(n),ab))}),document.addEventListener("pointerout",e=>{let n=i(e.target);n&&!n.contains(e.relatedTarget)&&e.pointerType==="mouse"&&Mo()}),document.addEventListener("focusin",e=>{let n=i(e.target);n&&n.matches(":focus-visible")&&sc(n)}),document.addEventListener("focusout",()=>Mo()),document.addEventListener("keydown",e=>{e.key==="Escape"&&Zn&&Mo()},!0),document.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"){Mo();return}let n=i(e.target);clearTimeout(vo),_i=n?{b:n,x:e.clientX,y:e.clientY}:null,n&&(vo=setTimeout(()=>{_i&&(sc(n),or=n,Kp=setTimeout(Mo,ub))},lb))}),document.addEventListener("pointermove",e=>{_i&&Math.hypot(e.clientX-_i.x,e.clientY-_i.y)>cb&&(clearTimeout(vo),_i=null)});let t=()=>{clearTimeout(vo),_i=null,setTimeout(()=>{or=null},350)};document.addEventListener("pointerup",t),document.addEventListener("pointercancel",()=>{clearTimeout(vo),_i=null,or=null}),document.addEventListener("click",e=>{or&&or.contains(e.target)&&(e.preventDefault(),e.stopPropagation(),or=null)},!0),document.addEventListener("contextmenu",e=>{_i&&i(e.target)&&e.preventDefault()})}var oc={auto:"Moves the camera to each step for you. Turning the model yourself switches it off.",fit:"Brings the whole model back into view.",views:"Look straight from the front, back, top or a side.",vis:"Hide parts, or make them see-through, to reach what is behind.",xray:"Makes the parts see-through so you can look inside.",ghost:"Shows the parts of the next step as faint shapes.",edges:"Draws a line along the sharp edges.",explode:"Pulls the parts away from each other.",section:"Cuts the model open. Move the cut, type its place, or keep the other half.",measure:"Distances, the size across any shape, and areas.",check:"Marks steep overhangs, thin walls and gaps before you print.",shot:"Saves what you see now as an image.",link:"Copies a link to this view. A file of your own is not in it, only on this device.",printer:"Pick your printer to see whether the model fits it.",about:"What was read from the file, and any warnings.",files:"Files you opened before, kept in this browser.",help:"Gestures and shortcuts for the viewer.",top:"Look straight down on the print plate.",iso:"Look at the print plate from a corner."};function Hi(i,{error:t=!1,retry:e=null}={}){let n=rt("#loading");if(i==null){n.hidden=!0;return}n.hidden=!1,n.classList.toggle("error",t),n.replaceChildren(t?bt("warn"):y("div",{class:"spin"}),y("div",{class:"msg"},i),e?y("button",{class:"btn primary",onclick:e},bt("refresh"),"Try again"):null)}function So(i,t=""){let e=rt("#loadbar");if(i==null||i>=1){e.classList.remove("on"),e.title="";return}e.classList.add("on"),e.firstElementChild.style.width=Math.max(3,i*100).toFixed(1)+"%",e.title=t}function ge(i,{kind:t="info",action:e=null,ms:n=4500}={}){let s=y("div",{class:"toast "+t,role:t==="error"?"alert":"status"},bt(t==="error"?"warn":"info"),y("span",{},i),e?y("button",{class:"btn small",onclick:()=>{s.remove(),e.run()}},e.label):null,y("button",{class:"x","aria-label":"Dismiss",onclick:()=>s.remove()},bt("close")));rt("#toasts").append(s);let r=e?t==="error"?0:Math.max(n,6e3):n;return r&&setTimeout(()=>s.remove(),r),s}var ac={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,t){try{localStorage.setItem(i,t)}catch{}}};function Vi(i){let t=rt("#toolbar");t.replaceChildren(),t.classList.toggle("labelled",ac.get("viewer.railLabels")==="1");let e=[],n=[],s=t;for(let a of i){if(a==="sep"){t.append(y("span",{class:"sep",role:"separator"})),s=t;continue}if(a.group){s=y("div",{class:"tgroup",role:"group","aria-label":a.group},y("span",{class:"gn","aria-hidden":"true"},a.group)),t.append(s);continue}if(a.more){n.push([null,a]);continue}let l=y("button",{class:"tool"+(a.phone?" ph":""),"data-tool":a.id,...Kt(a.label,a.key,oc[a.id])},bt(a.icon),y("span",{class:"tl","aria-hidden":"true"},a.label,y("small",{class:"tw"},oc[a.id])));a.pressed&&l.setAttribute("aria-pressed",String(a.pressed())),l.addEventListener("click",c=>{if(a.popover){bo(l,a.popover);return}a.onClick(c),o()}),s.append(l),e.push([l,a])}let r=[...e.filter(([,a])=>!a.phone),...n];if(r.length){let a=y("button",{class:"tool ph tmore","data-tool":"more",...Kt("Tools")},bt("more"),y("span",{class:"tl","aria-hidden":"true"},"Tools")),l=()=>{let c=y("div",{class:"tools"+(ac.get("viewer.toolHelp")==="1"?" explained":"")}),h=y("button",{type:"button",class:"task","aria-expanded":String(c.classList.contains("explained")),onclick:()=>{let f=c.classList.toggle("explained");h.setAttribute("aria-expanded",String(f)),ac.set("viewer.toolHelp",f?"1":"0")}},y("span",{},"What do these do?"),bt("down"));return c.append(h,y("div",{class:"tgrid tiles"},r.map(([,f])=>{let d=y("button",{type:"button",class:"btn","aria-pressed":f.pressed?String(f.pressed()):null,onclick:u=>{if(f.popover){Jn(),bo(a,f.popover);return}f.onClick(u),o(),f.pressed&&!f.closes?d.setAttribute("aria-pressed",String(f.pressed())):Jn()}},bt(f.icon),y("span",{class:"tn"},f.label),y("small",{class:"tw"},oc[f.id]));return d}))),c};a.addEventListener("click",()=>bo(a,l)),t.append(a)}if(i.length){let a=y("button",{class:"tool","data-tool":"labels",...Kt("Explain the tools",null,"Shows the name of every tool and what it does."),"aria-pressed":String(t.classList.contains("labelled"))},bt("labels"),y("span",{class:"tl","aria-hidden":"true"},"Explain the tools"));a.addEventListener("click",()=>{let l=t.classList.toggle("labelled");a.setAttribute("aria-pressed",String(l)),ac.set("viewer.railLabels",l?"1":"0")}),t.append(y("div",{class:"tgroup",role:"group","aria-label":"Rail"},a))}function o(){for(let[a,l]of e)l.pressed&&a.setAttribute("aria-pressed",String(l.pressed()))}return{sync:o}}var jn=null;function Jn(){jn&&(jn.el.remove(),jn.btn.setAttribute("aria-expanded","false"),jn=null)}function bo(i,t){let e=jn&&jn.btn===i;if(Jn(),e)return;let n=y("div",{class:"popover",role:"dialog"},t());rt("#stageWrap").append(n);let s=i.getBoundingClientRect(),r=rt("#stageWrap").getBoundingClientRect();n.style.left=s.right-r.left+8+"px",n.style.top=Math.max(8,s.top-r.top-4)+"px",i.setAttribute("aria-expanded","true"),jn={el:n,btn:i}}document.addEventListener("pointerdown",i=>{jn&&!jn.el.contains(i.target)&&!jn.btn.contains(i.target)&&Jn()});function Kn({label:i,min:t,max:e,step:n=1,value:s,unit:r="",digits:o=0,oninput:a,id:l,exact:c=!1}){if(c){let d=M=>Math.max(t,Math.min(e,M)),u=M=>{m.value=Number(M).toFixed(o),g.value=M},p=M=>{if(!Number.isFinite(M)){u(x);return}x=d(M),u(x),a(x)},x=s,m=y("input",{type:"number",inputmode:"decimal",min:t,max:e,step:"any","aria-label":`${i}, ${r}`,onchange:()=>p(parseFloat(m.value))}),g=y("input",{type:"range",min:t,max:e,step:"any","aria-label":i,oninput:()=>{x=d(Math.round(+g.value/n)*n),m.value=x.toFixed(o),a(x)}}),_=(M,E,T)=>y("button",{class:"icon-b",type:"button",...Kt(E),onclick:()=>p(Math.round((x+M*n)/n)*n)},bt(T));u(s);let b=y("div",{class:"xslider"},y("span",{class:"lbl"},i),y("div",{class:"xnum"},_(-1,"Less","minus"),m,y("span",{class:"muted"},r),_(1,"More","plus")),g);return b.set=p,b}let h=y("output",{class:"val"},Number(s).toFixed(o)+r),f=y("input",{type:"range",min:t,max:e,step:n,value:s,id:l,"aria-label":i,oninput:d=>{h.textContent=Number(d.target.value).toFixed(o)+r,a(+d.target.value)}});return y("label",{class:"slider"},y("span",{class:"lbl"},i),f,h)}function Qn(i){document.body.classList.toggle("drawer-open",i),rt("#btnSteps")?.setAttribute("aria-expanded",String(i))}function lr(i){document.body.classList.toggle("sheet-open",i),rt("#sheetBtn")?.setAttribute("aria-expanded",String(i))}function Gi(i,t=""){rt("#sheetBtn .sm").textContent=i,rt("#sheetBtn .ss").textContent=t}function Qp(){let i=rt("#sheetBtn"),t=null,e=!1;i.addEventListener("pointerdown",n=>{t=n.clientY,e=!1,i.setPointerCapture(n.pointerId)}),i.addEventListener("pointermove",n=>{t!=null&&Math.abs(n.clientY-t)>24&&(e=!0,lr(n.clientY<t),t=n.clientY)});for(let n of["pointerup","pointercancel"])i.addEventListener(n,()=>{t=null});i.addEventListener("click",()=>{e||lr(!document.body.classList.contains("sheet-open")),e=!1})}var cr=i=>[{id:"about",icon:"info",label:"About this file",more:!0,onClick:()=>i("checks")},{id:"files",icon:"files",label:"My files",more:!0,onClick:()=>rt("#btnFiles").click()},{id:"help",icon:"help",label:"Help",more:!0,onClick:()=>rt("#btnHelp").click()}];function Bn(...i){rt("#dock").replaceChildren(...i),rt("#dock").hidden=!i.length}function lc(i,t){return y("button",{class:"tbtn play",id:i,...Kt("Play","Space"),onclick:t},bt("play"))}function ti(i,t){let e=document.getElementById(i);e&&(e.replaceChildren(bt(t?"pause":"play")),e.setAttribute("aria-label",t?"Pause":"Play"),e.dataset.tip=t?"Pause":"Play")}function cc(i,t){return y("select",{class:"speed",...Kt("Playback speed"),onchange:e=>t(parseFloat(e.target.value))},...[.5,1,2,4].map(e=>y("option",{value:e,selected:e===i},e+"\xD7")))}var em=[["iso","Angled","iso",38,34],["front","Front","front",0,0],["back","Back","front",180,0],["left","Left","side",-90,0],["right","Right","side",90,0],["top","Top","top",0,89.9],["bottom","Bottom","top",0,-89.9]],fb=(i,t)=>`rotateX(${(-t).toFixed(1)}deg) rotateY(${(-i).toFixed(1)}deg)`,wo=null,tm="";function nm(i){wo||(wo=y("div",{class:"cube-in"},em.slice(1).map(([t,e,,n,s])=>y("button",{type:"button",tabindex:"-1",class:"cf cf-"+t,onclick:()=>i(n,s)},e))),rt("#stageWrap").append(y("div",{id:"cube","aria-hidden":"true"},wo)))}function im(i){let t=fb(i.az,i.el);wo&&t!==tm&&(wo.style.transform=t,tm=t)}function hc(i){return y("div",{},y("h3",{},"Look from"),y("div",{class:"tgrid"},em.map(([,t,,e,n])=>y("button",{type:"button",class:"btn",onclick:()=>i(e,n)},t))))}var sm={show:"eye",fade:"eyefade",hide:"eyeoff"},pb={show:"Shown",fade:"Faded",hide:"Hidden"},mb={show:"fade",fade:"hide",hide:"show"},uc=class{constructor(t,e,n){this.ctx=t,this.a=e,this.ui=n,this.menu=null}get S(){return this.ctx.S}get man(){return this.ui.man}get all(){return this.a.vis.scopeAll}name(t){let e=this.a.instById.get(t),n=this.man.parts[e?.part];return e?.label||n?.title||e?.part||t}partName(t){return this.man.parts[t]?.title||t}sel(){return this.S.selInst&&this.a.instById.has(this.S.selInst)?this.S.selInst:null}copies(t){return this.a.copies(t)}scope(t){return this.a.vis.targetIds(this.a.m.instances,t)}setSel(t){let e=this.sel();if(!e)return;let n=this.scope(e),s=n.every(r=>this.a.userState(r)===t)?"show":t;this.run(n,s)}run(t,e){if(!this.a.setVis(t,e))return;let n=t.length,s=n>1?`${n} copies of ${this.partName(this.a.instById.get(t[0]).part)}`:this.name(t[0]);this.say(Wp(e,s))}toggleKey(t){this.setSel(t)}isolate(){let t=this.sel();if(!t)return;let e=this.scope(t);if(!this.a.isolate(e))return;let n=this.a.vis.counts(),s=e.length>1?`all ${e.length} copies of ${this.partName(this.a.instById.get(t).part)}`:this.name(t);this.say(n.hidden||n.faded?`Showing only ${s}`:"All parts shown again")}focus(){let t=this.sel();t&&this.a.focus(t),this.sync()}showAll(){this.a.resetVis()&&this.say("All parts shown")}undo(){this.a.undoVis()&&this.say("Undone")}redo(){this.a.redoVis()&&this.say("Redone")}setScope(t){this.a.vis.setScope(t),this.sync(),this.refreshMenu();let e=this.sel(),n=e?this.copies(e).length:0;this.live&&(this.live.textContent=t&&n>1?`Scope changed: fade and hide now apply to all ${n} copies.`:"Scope changed: fade and hide now apply to this piece only.")}say(t){let e=rt("#tip");e&&(e.hidden=!0),this.toastEl?.remove(),this.toastEl=ge(t,{action:{label:"Undo",run:()=>{this.a.undoVis()}},ms:6e3})}mount(){let t=rt("#vishud");t||(t=y("div",{id:"vishud"}),rt("#stageWrap").append(t)),this.hud=t,this.chip=y("div",{class:"vchip",role:"group","aria-label":"Hidden parts",hidden:!0}),this.bar=y("div",{id:"selbar",role:"toolbar","aria-label":"Selected part",hidden:!0}),this.live=y("div",{class:"sr-only",role:"status","aria-live":"polite"}),t.replaceChildren(this.chip,this.bar,this.live),this.sync()}unmount(){this.hud?.replaceChildren(),this.menu?.remove()}btn(t,e,n,s={}){return y("button",{class:"vb"+(s.icon?" ionly":""),type:"button",...Kt(t,s.key),"aria-pressed":s.pressed==null?null:String(s.pressed),disabled:s.disabled||null,onclick:n},e?bt(e):null,y("span",{class:"vt"},s.text||t))}seg(t){let e=this.a.userState(t),n=this.scope(t),r=n.length>1?`all ${n.length} copies`:"this piece";return y("div",{class:"vseg",role:"group","aria-label":"On screen"},...["show","fade","hide"].map(o=>y("button",{type:"button","aria-pressed":String(e===o),class:"vsb","data-vs":o,...o==="show"?Kt(`Show ${r}`):Kt(o==="fade"?`Fade ${r}`:`Hide ${r}`,o==="fade"?"T":"H"),onclick:()=>o==="show"?this.run(this.scope(t),"show"):this.setSel(o)},bt(sm[o]),y("span",{},o==="show"?"Show":o==="fade"?"Fade":"Hide"))))}scopeSeg(t){return y("div",{class:"vseg vscope",role:"group","aria-label":"Fade or hide applies to"},y("button",{type:"button",class:"vsb","aria-pressed":String(!this.all),...Kt("Fade or hide only the selected piece"),onclick:()=>this.setScope(!1)},y("span",{},"This piece")),y("button",{type:"button",class:"vsb","aria-pressed":String(this.all),...Kt(`Fade or hide all ${t} copies of this part together`),onclick:()=>this.setScope(!0)},y("span",{},`All ${t}`)))}extras(t){let e=this.a,n=this.copies(t).length;return[n>1?this.scopeSeg(n):null,this.btn("Show only this part","isolate",()=>this.isolate(),{key:"I",text:"Isolate",icon:!0}),this.btn("Focus on this part","focus",()=>this.focus(),{key:"Z",text:"Focus",icon:!0}),this.btn("Undo","undo",()=>this.undo(),{key:"Ctrl Z",disabled:!e.vis.canUndo,text:"Undo",icon:!0}),this.btn("Redo","redo",()=>this.redo(),{key:"Ctrl Shift Z",disabled:!e.vis.canRedo,text:"Redo",icon:!0})]}sync(){if(!this.bar)return;let t=this.a,e=this.sel(),n=t.vis.counts(),s=e?t.instById.get(e)?.part:null;t.vis.selectPart(s);let r=[n.hidden?`${n.hidden} hidden`:null,n.faded?`${n.faded} faded`:null].filter(Boolean);if(this.chip.hidden=!r.length,this.chip.replaceChildren(y("span",{class:"vc",role:"status","aria-label":r.join(", ")},bt("eyeoff"),y("span",{class:"vn"},r.join(", ")),y("span",{class:"vtotal","aria-hidden":"true"},String(n.hidden+n.faded))),this.btn("Show all parts","eye",()=>this.showAll(),{key:"Shift H",text:"Show all"}),this.btn("Undo","undo",()=>this.undo(),{key:"Ctrl Z",disabled:!t.vis.canUndo,text:"Undo"}),this.btn("Redo","redo",()=>this.redo(),{key:"Ctrl Shift Z",disabled:!t.vis.canRedo,text:"Redo"})),this.bar.hidden=!e,e){let o=this.btn("More actions",null,a=>bo(a.currentTarget,()=>this.moreSheet()),{text:"More"});o.classList.add("vmore"),o.setAttribute("aria-haspopup","dialog"),this.bar.replaceChildren(y("span",{class:"vname",title:this.name(e)},this.name(e)),this.seg(e),y("span",{class:"vx"},...this.extras(e)),o,this.btn("Clear selection","close",()=>this.deselect(),{key:"Esc",text:"Clear selection",icon:!0})),this.bar.lastChild.classList.add("vclear")}this.railSync?.()}moreSheet(){let t=this.sel();return t?y("div",{class:"vsheet"},y("h3",{},this.name(t)),this.seg(t),y("div",{class:"vlist-b"},...this.extras(t)),this.chipSummary()):y("div",{},y("p",{class:"muted small"},"Select a part first."))}chipSummary(){let t=this.a.vis.counts();return y("p",{class:"muted small"},t.hidden||t.faded?[t.hidden?`${t.hidden} hidden`:null,t.faded?`${t.faded} faded`:null].filter(Boolean).join(", "):"Nothing is hidden or faded.")}refreshMenu(){}deselect(){this.S.selInst=null,this.a.select(null),this.ui.update(!0)}railPanel(){let t=this.sel(),e=this.a.vis.counts();return y("div",{class:"vsheet"},y("h3",{},"Hide and fade"),t?[y("p",{class:"small"},this.name(t)),this.seg(t),y("div",{class:"vlist-b"},...this.extras(t))]:y("p",{class:"muted small"},"Click a part in the 3D view, or use the list of parts in the details panel."),y("div",{class:"vlist-b"},this.btn("Show all parts","eye",()=>this.showAll(),{key:"Shift H",text:"Show all",disabled:!(e.hidden||e.faded)}),...t?[]:[this.btn("Undo","undo",()=>this.undo(),{key:"Ctrl Z",disabled:!this.a.vis.canUndo,text:"Undo"}),this.btn("Redo","redo",()=>this.redo(),{key:"Ctrl Shift Z",disabled:!this.a.vis.canRedo,text:"Redo"})]))}partsCard(){let t=this.a,e=t.state;if(!e)return null;let n=new Map;for(let r of t.m.instances){let o=e.inst[r.id],a=t.userState(r.id);if(!o?.visible&&a==="show")continue;let l=n.get(r.part)||{ids:[],states:new Set};l.ids.push(r.id),l.states.add(a),n.set(r.part,l)}if(!n.size)return null;let s=y("ul",{class:"vlist","aria-label":"Parts on screen"});for(let[r,o]of n){let a=this.man.parts[r]||{title:r,color:"var(--color-muted)"},l=o.states.size>1,c=l?"mixed":[...o.states][0],h=l?"Mixed":pb[c],f=l?"show":mb[c],d=y("li",{class:"vrow"+(c==="show"?"":" changed")},y("span",{class:"sw"+(a.kind==="hardware"?" hw":""),style:{background:a.color}}),y("span",{class:"pn"},(o.ids.length>1?o.ids.length+" \xD7 ":"")+a.title),c!=="show"?y("span",{class:"chip"},h):null,y("button",{type:"button",class:"eye","data-state":c,"aria-pressed":String(c!=="show"),"aria-label":`${a.title}: ${h.toLowerCase()}. ${f==="show"?"Show":f==="fade"?"Fade":"Hide"} it`,onclick:()=>{this.run(o.ids,f)}},bt(l?"eyefade":sm[c])));d.addEventListener("pointerenter",()=>{this.a.setHover(o.ids[0])}),d.addEventListener("pointerleave",()=>{this.a.setHover(null)}),d.querySelector(".eye").addEventListener("focus",()=>this.a.setHover(o.ids[0])),d.querySelector(".eye").addEventListener("blur",()=>this.a.setHover(null)),s.append(d)}return y("section",{class:"card vparts"},y("h3",{},"On screen"),s,y("p",{class:"muted small"},"The eye goes from shown to faded to hidden."+(this.man.model?"":" It changes only what you see: the steps, the timeline and the camera stay as they are.")))}notice(){let t=this.a,e=t.step;if(!e)return null;let n=Gp(e.targets,r=>t.userState(r));if(!n.length)return null;let s=n.every(r=>t.userState(r)==="fade")?"faded":"hidden";return y("section",{class:"card note vnote",role:"status"},y("h3",{},bt("eyeoff"),"Hidden in this step"),y("p",{},`${n.length} part${n.length>1?"s":""} this step is about ${n.length>1?"are":"is"} ${s}.`),y("button",{class:"btn small",onclick:()=>this.run(n,"show")},n.length>1?"Show them":"Show it"))}openMenu(t,e,n){if(this.closeMenu(),!t)return;this.S.selInst=t,this.a.select(t),this.ui.update(!0);let s=this.a.userState(t),r=rt("#stageWrap").getBoundingClientRect(),o=this.copies(t).length,a=this.all&&o>1,l=a?` (all ${o})`:"",c=(f,d,u)=>y("button",{role:"menuitem",type:"button",class:"mi",onclick:()=>{this.closeMenu(),d()}},y("span",{},f),u?y("kbd",{},u):null),h=y("div",{class:"popover ctxmenu",role:"menu","aria-label":this.name(t)},y("div",{class:"mh"},this.name(t)),c((s==="hide"?"Show":"Hide")+l,()=>this.setSel("hide"),"H"),c((s==="fade"?"Show":"Fade")+l,()=>this.setSel("fade"),"T"),c(a?`Show only all ${o} copies`:"Show only this part",()=>this.isolate(),"I"),c("Focus on this part",()=>this.focus(),"Z"),o>1?c(this.all?"Scope: switch to this piece only":`Scope: switch to all ${o} copies`,()=>this.setScope(!this.all)):null,c("Show all parts",()=>this.showAll(),"Shift H"));h.style.left=Math.min(e-r.left,r.width-230)+"px",h.style.top=Math.min(n-r.top,r.height-240)+"px",rt("#stageWrap").append(h),this.menu=h,this.menuFrom=document.activeElement,h.querySelector("button")?.focus(),h.addEventListener("keydown",f=>{let d=fn("[role=menuitem]",h),u=d.indexOf(document.activeElement);f.key==="ArrowDown"?(d[(u+1)%d.length].focus(),f.preventDefault()):f.key==="ArrowUp"?(d[(u-1+d.length)%d.length].focus(),f.preventDefault()):f.key==="Escape"&&(this.closeMenu(!0),f.stopPropagation())}),this.outside=f=>{h.contains(f.target)||this.closeMenu()},setTimeout(()=>document.addEventListener("pointerdown",this.outside),0)}closeMenu(t){this.menu&&(this.menu.remove(),this.menu=null,document.removeEventListener("pointerdown",this.outside),t&&this.menuFrom?.focus?.())}};var rm=(i,t)=>{let e=i[t];return e==null?t:typeof e=="string"?e:e.title||t},Cu=(i,t)=>{let e=i[t];return e&&typeof e=="object"&&e.kind||null},dc=class{constructor(t,e,n){this.ctx=t,this.a=e,this.man=n,this.dis=e.seq==="disassembly"&&!!n.disassembly,this.steps=this.dis?n.disassembly.steps:n.steps,this.stages=this.dis?n.disassembly.stages:n.stages,this.single=!!n.model&&this.steps.length<2,this.key="",this.vis=new uc(t,e,this)}mount(){document.body.classList.toggle("single",this.single),this.buildLeft(),this.buildDock(),this.vis.mount(),this.buildToolbar(),this.update(!0)}visChanged(){this.vis.sync(),this.syncTools(),this.update(!0)}buildLeft(){let t=this.a,e=this.man,n=rt("#left"),s=new Map(t.tl.steps.map(h=>[h.id,h.index])),r=y("div",{class:"panel-head"},y("div",{class:"row"},y("h2",{},this.dis?e.disassembly.title||"Disassembly":e.model?"Model":"Assembly"),y("span",{class:"muted",id:"stepCount"},"")),y("div",{class:"prog"},y("i",{id:"stepProg"})),this.optionsBlock()),o=y("ol",{class:"steps","aria-label":(this.dis?"Disassembly":e.model?"Model":"Assembly")+" steps"}),a=null,l=null,c=0;for(let h of this.steps){if(h.stage!==a){a=h.stage;let m=Cu(this.stages,h.stage),g=this.steps.filter(_=>_.stage===h.stage).length;l=y("ol",{class:"stage-steps"}),o.append(y("li",{class:"stage"+(m?" k-"+m:"")},y("div",{class:"stage-h"},m==="post_print"?bt("drill"):null,y("span",{},rm(this.stages,h.stage)),m==="post_print"?y("span",{class:"chip post"},"after printing"):null,y("span",{class:"cnt"},g)),l))}let f=s.has(h.id);f&&c++;let d=[];h.optional&&d.push(y("span",{class:"chip opt"},"optional"));let u=this.optionLabel(h);u&&d.push(y("span",{class:"chip opt"},u)),h.warn&&d.push(y("span",{class:"chip warn"},"design finding")),(h.ops||[]).some(m=>m.type==="drill")&&d.push(y("span",{class:"chip post"},"drill")),!f&&this.dis&&h.undo&&!h.optional&&d.push(y("span",{class:"chip"},"not needed"));let p=!f&&h.option?`Turn ${h.option.startsWith("!")?"off":"on"} "${this.optionLabel(h,!0)}" above to include this step`:!f&&this.dis?"Skipped: nothing to take out here with the options you chose":"",x=y("li",{class:"step"+(f?"":" off"),"data-step":h.id,title:p},y("button",{class:"step-b",disabled:!f,onclick:()=>this.go(s.get(h.id))},y("span",{class:"n"},f?c:"\u2013"),y("span",{class:"t"},y("span",{class:"tt"},h.title),d.length?y("span",{class:"tags"},d):null)));if(h.optional){let m=y("input",{type:"checkbox",class:"switch",title:f?"Skip this optional step":"Include this optional step","aria-label":"Include "+h.title,onchange:g=>{t.setOption("optional",{...t.opts.optional,[h.id]:g.target.checked}),this.buildLeft(),this.buildDock(),this.update(!0)}});m.checked=f,x.append(m)}l.append(x)}n.replaceChildren(r,o)}optionsBlock(){let t=this.man.options||[];if(!t.length)return null;let e=_u(this.man,this.ctx.S.options),n=t.map(r=>`${r.label} ${e[r.id]?"on":"off"}`).join(", ");return y("details",{class:"opts",open:this.optsOpen||null,ontoggle:r=>{this.optsOpen=r.target.open}},y("summary",{},y("span",{class:"opts-h"},"Build options"),y("span",{class:"os"},n)),...t.map(r=>{let o=y("input",{type:"checkbox",class:"switch",id:"opt-"+r.id,"aria-describedby":r.help?"opth-"+r.id:null,onchange:a=>this.setBuildOption(r.id,a.target.checked)});return o.checked=e[r.id],y("label",{class:"opt",for:"opt-"+r.id,title:r.help||""},o,y("span",{class:"ol"},r.label),y("span",{class:"onoff"+(e[r.id]?" on":"")},e[r.id]?"On":"Off"),r.hardware?y("span",{class:"oh",id:"opth-"+r.id},r.hardware):null)}))}optionLabel(t,e=!1){if(!t.option)return null;let n=t.option.replace(/^!/,""),s=(this.man.options||[]).find(r=>r.id===n)?.label||n;return e||!t.option.startsWith("!")?s:"without "+s.toLowerCase()}setBuildOption(t,e){let n=this.ctx.S;n.options={...n.options,[t]:e},n.playing=!1,this.a.setOption("options",n.options),this.buildLeft(),this.buildDock(),this.update(!0),rt("#opt-"+t)?.focus()}usedIn(t){return kp(this.a.tl,this.a.instById,t)}stepButtons(t,e=-1){let n=this.a,s=this.dis?"disassembly step":"step";return t.filter(r=>r!==e).map(r=>y("button",{type:"button",class:"chip link",...Kt(`Go to ${s} ${r+1}: ${n.tl.steps[r].title}`),onclick:()=>this.go(r)},String(r+1)))}stepJumps(t,e=-1){return this.stepButtons(this.usedIn(t).direct,e)}go(t,e){let n=this.ctx.S;n.playing=!1,this.a.seekStep(t,e),Qn(!1),this.syncTools(),this.update(!0)}buildDock(){if(this.single){Bn();return}let t=this.a,e=this.ctx.S,n=y("div",{class:"track",role:"slider",tabindex:0,"aria-label":"Timeline","aria-valuemin":0,"aria-valuemax":Math.round(t.total)});for(let o of t.tl.steps){let a=Cu(this.stages,o.stage);n.append(y("button",{class:"seg"+(o.raw.optional?" opt":"")+(a?" k-"+a:""),tabindex:-1,"data-i":o.index,...Kt(`${o.index+1}. ${o.title}`),style:{flexGrow:o.dur}},y("i")))}let s=!1,r=o=>{let a=n.getBoundingClientRect();return Math.min(1,Math.max(0,(o.clientX-a.left)/a.width))*t.total};n.addEventListener("pointerdown",o=>{s=!0,n.setPointerCapture(o.pointerId),e.playing=!1,t.autoCam=!0,t.setT(r(o)),this.update(!1)}),n.addEventListener("pointermove",o=>{s&&(t.setT(r(o)),this.update(!1))}),n.addEventListener("pointerup",()=>{s=!1,this.update(!0)}),n.addEventListener("keydown",o=>{o.key==="Home"?this.go(0):o.key==="End"&&this.go(t.tl.steps.length-1,"end")}),Bn(y("button",{class:"tbtn",...Kt("Previous step","\u2190"),onclick:()=>this.stepBy(-1)},bt("prev")),lc("play",()=>this.ctx.togglePlay()),y("button",{class:"tbtn",...Kt("Next step","\u2192"),onclick:()=>this.stepBy(1)},bt("next")),n,y("span",{class:"time",id:"time"}),cc(e.speed,o=>{e.speed=o})),ti("play",e.playing)}stepBy(t){let e=this.a,n=e.stepIndex,s=t<0&&e.T-e.step.t0>.3?n:n+t;this.go(Math.max(0,Math.min(e.tl.steps.length-1,s)))}buildToolbar(){let t=this.a,e=this.single&&this.man.instances.length<2;this.tools=Vi([{group:"View"},...this.single?[]:[{id:"auto",icon:"auto",label:"Auto camera",pressed:()=>t.autoCam,onClick:()=>{t.autoCam=!t.autoCam,t.autoCam&&t.applyCamera(.5)}}],{id:"fit",icon:"focus",label:"Fit",key:"F",phone:!0,onClick:()=>t.fit()},{id:"views",icon:"iso",label:"Views",popover:()=>hc(this.ctx.lookFrom)},{group:"Show"},...e?[]:[{id:"vis",icon:"eye",label:"Hide and fade",key:"H",pressed:()=>t.vis.any,popover:()=>this.vis.railPanel()},{id:"xray",icon:"xray",label:"X-ray",key:"X",pressed:()=>t.opts.xray,onClick:()=>t.setOption("xray",!t.opts.xray)}],...this.single?[]:[{id:"ghost",icon:"nextstep",label:"Next step",key:"G",pressed:()=>t.opts.ghost,onClick:()=>t.setOption("ghost",!t.opts.ghost)}],{id:"edges",icon:"edges",label:"Outlines",pressed:()=>t.opts.edges,onClick:()=>t.setOption("edges",!t.opts.edges)},{group:"Section"},{id:"measure",icon:"measure",label:"Measure",key:"M",closes:!0,pressed:()=>this.ctx.measure.on,onClick:()=>this.ctx.measure.toggle()},...this.man.model||this.ctx.hasPlates()?[{id:"check",icon:"overhang",label:"Print check",key:"P",closes:!0,pressed:()=>this.ctx.check.on,onClick:()=>this.ctx.startCheck()}]:[],...e?[]:[{id:"explode",icon:"explode",label:"Explode",key:"E",pressed:()=>t.opts.explode>0,popover:()=>{let n=Kn({label:"Spread",min:0,max:150,step:5,value:t.opts.explode*100,unit:"%",exact:!0,oninput:s=>{t.setOption("explode",s/100),this.syncTools()}});return y("div",{},y("h3",{},"Explode"),n,y("div",{class:"mbtns"},y("button",{class:"btn small",type:"button",onclick:()=>n.set(0)},"Put back together"),y("button",{class:"btn small",type:"button",onclick:()=>n.set(100)},"Full")))}}],{id:"section",icon:"section",label:"Section",pressed:()=>t.opts.section.on,popover:()=>this.sectionPop()},{group:"Capture"},{id:"shot",icon:"shot",label:"Picture",key:"S",onClick:()=>this.ctx.screenshot()},{id:"link",icon:"link",label:"Copy link",onClick:()=>this.ctx.copyLink()},...this.man.model?[{id:"printer",icon:"printer",label:"Printer",more:!0,onClick:()=>this.ctx.pickPrinter()}]:[],...cr(this.ctx.setView)])}sectionPop(){let t=this.a,e=t.opts.section,n=f=>{let d=t.boundsOf(t.m.instances.map(p=>p.id)),u="xyz".indexOf(f);return d?[d.lo[u],d.hi[u]]:[-400,700]},[s,r]=n(e.axis),o=e.on&&e.pos>=s&&e.pos<=r?e.pos:(s+r)/2,a=f=>{t.setOption("section",{...t.opts.section,...f}),l.checked=t.opts.section.on,this.syncTools()},l=y("input",{type:"checkbox",checked:e.on,onchange:f=>a({on:f.target.checked,pos:o})}),c=Kn({label:{x:"From the left",y:"From the front",z:"From the bottom"}[e.axis],min:0,max:r-s,step:.5,digits:2,value:o-s,unit:"mm",exact:!0,oninput:f=>a({pos:s+f,on:!0})}),h=t.boundsOf(t.m.instances.map(f=>f.id));return h&&requestAnimationFrame(()=>{let f=c.closest(".popover");f&&this.ctx.stage.makeRoom(f,new cn(new F(...h.lo),new F(...h.hi)))}),y("div",{},y("h3",{},"Section"),y("label",{class:"row-l"},l,"Cut the model"),y("div",{class:"seg-ctl"},...[["x","across the width"],["y","across the depth"],["z","level"]].map(([f,d])=>y("button",{type:"button",...Kt(`Cut ${d}`),"aria-pressed":String(e.axis===f),onclick:u=>{let[p,x]=n(f);a({axis:f,on:!0,pos:(p+x)/2}),u.target.closest(".popover").replaceChildren(this.sectionPop())}},f.toUpperCase()))),c,y("div",{class:"mbtns"},y("button",{class:"btn small",type:"button",onclick:()=>c.set((r-s)/2)},"Middle"),y("button",{class:"btn small",type:"button",onclick:()=>a({flip:!t.opts.section.flip,on:!0,pos:t.opts.section.on?t.opts.section.pos:o})},"Other half")))}syncTools(){this.tools?.sync()}update(t){let e=this.a,n=this.ctx.S,s=e.step;if(!s)return;let r=e.tl.steps.length,o=rt("#time");o&&(o.textContent=`${s.index+1} / ${r}`);let a=rt("#dock .track");if(a){a.setAttribute("aria-valuenow",Math.round(e.T)),a.setAttribute("aria-valuetext",`Step ${s.index+1} of ${r}: ${s.title}`);for(let c of a.children){let h=+c.dataset.i,f=e.tl.steps[h];c.classList.toggle("past",h<s.index),c.classList.toggle("cur",h===s.index),c.firstChild.style.width=h<s.index?"100%":h>s.index?"0%":(Math.min(1,(e.T-f.t0)/f.dur)*100).toFixed(1)+"%"}}let l=s.id+"|"+(n.selInst||"")+"|"+e.vis.rev;if(!(!t&&l===this.key)){this.key=l,rt("#stepCount").textContent=`step ${s.index+1} of ${r}`,rt("#stepProg").style.width=((s.index+1)/r*100).toFixed(1)+"%";for(let c of fn("#left .step")){let h=e.tl.steps.findIndex(u=>u.id===c.dataset.step),f=h===s.index;c.classList.toggle("cur",f),c.classList.toggle("past",h>=0&&h<s.index);let d=c.firstChild;f?(d.setAttribute("aria-current","step"),c.scrollIntoView({block:"nearest"})):d.removeAttribute("aria-current")}this.vis.sync(),this.buildCard(),this.ctx.writeHash()}}buildCard(){let t=this.a,e=this.man,n=t.step,s=n.raw,r=this.ctx.S,o=Cu(this.stages,n.stage),a=[...n.targets].map(g=>t.instById.get(g)),l=new Map;for(let g of a)l.set(g.part,(l.get(g.part)||0)+1);let h=[this.vis.notice(),y("div",{class:"card-top"},y("span",{class:"pill"+(o?" k-"+o:"")},o==="post_print"?bt("drill"):null,rm(this.stages,n.stage)),y("span",{class:"muted"},`Step ${n.index+1} of ${t.tl.steps.length}`),s.optional?y("span",{class:"chip opt"},"optional"):null,this.optionLabel(s)?y("span",{class:"chip opt"},this.optionLabel(s)):null),y("h1",{class:"step-title"},n.title),y("p",{class:"step-text"},n.text)],f=[n.title,`step ${n.index+1} of ${t.tl.steps.length}`];if(e.model){let g=t.boundsOf(n.targets),_=g?g.hi.map((M,E)=>kt(M-g.lo[E])).join(" \xD7 ")+" mm":"";f=[g?g.hi.map((M,E)=>{let T=M-g.lo[E];return kt(T,T<10?1:0)}).join(" \xD7 ")+" mm":"",a.length>1?`${a.length} objects`:""],this.single&&h.splice(1,1),h.push(y("dl",{class:"kv"},y("dt",{},"Size"),y("dd",{},_),y("dt",{},"Volume"),y("dd",{},kt(a.reduce((M,E)=>M+E.vol,0)/1e3)+" cm\xB3"),y("dt",{},"Triangles"),y("dd",{},a.reduce((M,E)=>M+E.tris,0).toLocaleString("en"))))}let d=r.mem?.card.fit;e.model&&(d&&!d.easy&&(f[1]=d.ok?"Check fit":"Does not fit"),h.push(y("div",{class:"card fit"},y("h3",{},d?"Printer":"Does it fit your printer?"),d?y("p",{class:d.easy?"okc":"warnc"},bt(d.easy?"check":"warn"),y("span",{},d.text)):null,d?.lines.length?y("ul",{class:"small"},d.lines.map(g=>y("li",{},g))):null,y("button",{class:"btn",type:"button",onclick:()=>this.ctx.pickPrinter()},d?"Change printer":"Pick a printer"))));let u=r.selInst&&t.instById.get(r.selInst);u&&(f=[u.label||e.parts[u.part]?.title||u.part,u.bbox.slice(3).map((g,_)=>kt(g-u.bbox[_])).join(" \xD7 ")+" mm"]),Gi(...f);for(let g of e.controls||[]){if(g.show_in&&!g.show_in.includes(n.id))continue;let _=(M,E)=>M==null?E:Ae(M,e.params),b=t.opts.vars[g.var]??_(g.default,0);h.push(y("section",{class:"card ctl"},y("h3",{},g.label),Kn({label:g.short||g.label,min:_(g.min,0),max:_(g.max,100),step:g.step||1,value:b,unit:g.unit||"",digits:g.digits||0,id:"ctl-"+g.id,oninput:M=>this.setControl(g,M)}),g.help?y("p",{class:"muted small"},g.help):null))}let p=t.tl.ops.filter(g=>g.step===n),x=p.filter(g=>g.type==="drill");if(x.length){let g=new Map;for(let _ of x){let b=`${kt(_.dia,1)}|${kt(_.depth-_.surface,1)}|${_.label}`;g.set(b,[...g.get(b)||[],_])}h.push(y("section",{class:"card op"},y("h3",{},bt("drill"),"Drilling"),...[...g.values()].map(_=>y("div",{class:"op-row"},y("span",{class:"big"},_.length+" \xD7"),y("div",{},y("div",{},_[0].label||`\xD8${kt(_[0].dia)} mm`),y("div",{class:"muted small"},`\xD8${kt(_[0].dia)} mm bit, ${kt(_[0].depth-_[0].surface)} mm into the part`)))),y("p",{class:"muted small"},"Drill straight, with the part supported underneath. Clear the chips between holes.")))}for(let g of p.filter(_=>_.type==="callout"))h.push(y("section",{class:"card op"},y("h3",{},bt("info"),"Note"),g.text));if(!e.model&&(l.size||n.groupTargets.size)){let g=y("ul",{class:"parts"});for(let[_,b]of l){let M=e.parts[_]||{title:_,color:"var(--color-muted)",kind:"printed"};g.append(y("li",{},y("span",{class:"sw"+(M.kind==="hardware"?" hw":""),style:{background:M.color}}),y("span",{class:"pn"},(b>1?b+" \xD7 ":"")+M.title),M.kind==="hardware"?y("span",{class:"chip"},"buy"):null,...(()=>{let E=this.stepJumps(_,n.index);return E.length?[y("span",{class:"also-wrap"},y("span",{class:"also muted small"},this.dis?"also in disassembly step":"also in step"),...E)]:[]})()))}n.groupTargets.size&&g.append(y("li",{class:"muted"},"The assembled "+[...n.groupTargets].map(_=>e.groups[_]?.title||_).join(", ")+" moves as one piece")),h.push(y("section",{class:"card"},y("h3",{},o==="post_print"?"Parts and tools":"Parts in this step"),g))}if(t.opts.ghost&&t.nextTargets?.size){let g=[...new Set([...t.nextTargets].map(_=>e.parts[t.instById.get(_)?.part]?.title).filter(Boolean))];g.length&&h.push(y("p",{class:"muted small vpreview"},`Faint in the 3D view: what the next step adds (${g.join(", ")}). It is not placed yet. Turn it off with the Next step tool (G).`))}a.some(g=>g.pose==="DERIVED")&&h.push(y("section",{class:"card note dv"},y("h3",{},"Illustrative position"),"The CAD does not place this part itself: its position is worked out from the pocket it goes into and checked on the Checks page.")),s.verified&&h.push(y("section",{class:"card note ok"},y("h3",{},bt("check"),"Verified in CAD"),s.verified)),s.warn&&h.push(y("section",{class:"card note warn"},y("h3",{},bt("warn"),"Design finding"),s.warn)),s.notVerified&&h.push(y("section",{class:"card note warn"},y("h3",{},"Not verified"),s.notVerified));let m=this.vis.partsCard();if(m&&h.push(m),r.selInst&&t.instById.has(r.selInst)){let g=t.instById.get(r.selInst),_=e.parts[g.part]||{},b=t.copies(g.id).length,M=t.tl.steps.findIndex(E=>E.targets.has(g.id))+1;h.push(y("section",{class:"card sel","aria-label":"Selected part"},y("h3",{},g.label||_.title||g.part),_.role?y("p",{},_.role):null,y("dl",{class:"kv"},y("dt",{},"Kind"),y("dd",{},_.kind==="hardware"?"bought hardware":"printed part"),y("dt",{},"Volume"),y("dd",{},kt(g.vol/1e3)+" cm\xB3"),y("dt",{},this.dis?"Taken out in":"Placed in"),y("dd",{},M?`step ${M}`:"not in this sequence"),...(()=>{let{direct:E,group:T}=this.usedIn(g.part),v=this.stepButtons(E),S=this.stepButtons(T),P=[];return v.length&&P.push(y("dt",{},this.dis?"In disassembly step":"Used in step"),y("dd",{class:"jumps"},...v)),S.length&&P.push(y("dt",{},this.dis?"Moves with group (dis.)":"Moves with group"),y("dd",{class:"jumps"},...S)),P})(),y("dt",{},"Copies"),y("dd",{},String(b)),y("dt",{},"On screen"),y("dd",{},{show:"Shown",fade:"Faded",hide:"Hidden"}[t.userState(g.id)]))))}e.model||h.push(y("p",{class:"foot muted small"},s.src?["From ",y("code",{},s.src),". "]:null,"CAD only: nothing here has been printed or fit-tested.")),rt("#right").replaceChildren(...h.filter(Boolean))}setControl(t,e){let n=this.a,s=this.ctx.S;s.playing=!1,ti("play",!1);let r=t.live_in||[];if(r.length&&!r.includes(n.step.id)&&t.seek){let o=n.tl.steps.find(a=>a.id===t.seek);o&&n.setT(o.t1-1e-6,{camera:!1})}n.setVar(t.var,e),n.autoCam&&n.applyCamera(.3),this.update(!1)}};var fc=class{constructor(t,e,n,s){this.ctx=t,this.p=e,this.doc=n,this.man=s}parts(){return this.man?.parts||{}}mount(){this.buildLeft(),this.buildDock();let t=this.ctx.stage;this.tools=Vi([{id:"top",icon:"top",label:"Top",onClick:()=>t.setView({...this.p.view(90),az:0},.5)},{id:"iso",icon:"iso",label:"Angled",phone:!0,onClick:()=>t.setView({...this.p.view(45),az:20},.5)},{id:"measure",icon:"measure",label:"Measure",key:"M",closes:!0,pressed:()=>this.ctx.measure.on,onClick:()=>this.ctx.measure.toggle()},{id:"check",icon:"overhang",label:"Print check",key:"P",closes:!0,pressed:()=>this.ctx.check.on,onClick:()=>this.ctx.startCheck()},"sep",{id:"shot",icon:"shot",label:"Save a picture",key:"S",onClick:()=>this.ctx.screenshot()},...cr(this.ctx.setView)])}buildLeft(){let t=this.ctx.S,e=this.doc,n=y("ul",{class:"pkgs"});for(let s of e.packages){let r=s.id===t.pkg,o=s.plates.reduce((l,c)=>l+c.items.length,0),a=y("li",{class:"pkg"+(r?" cur":"")},y("button",{class:"pkg-b","aria-current":r?"true":null,onclick:()=>{r||(t.pkg=s.id,t.plate="all",this.ctx.showPlates(),Qn(!1))}},y("span",{class:"pt"},s.title),s.hours!=null?y("span",{class:"ph"},kt(s.hours)+" h"):null,y("span",{class:"muted small"},`${s.plates.length} plate${s.plates.length>1?"s":""}, ${o} objects`)));if(r){let l=y("div",{class:"plate-chips",role:"group","aria-label":"Plates"});s.plates.length>1&&l.append(y("button",{"aria-pressed":String(t.plate==="all"),onclick:()=>{t.plate="all",this.ctx.showPlates()}},"All"));for(let c of s.plates){let h=c.margin!=null&&c.margin<(this.ctx.index.min_margin||0);l.append(y("button",{"aria-pressed":String(t.plate===c.n),title:c.name,class:h?"tight":"",onclick:()=>{t.plate=c.n,this.ctx.showPlates(),Qn(!1)}},y("b",{},c.n),c.hours!=null?y("span",{},c.hours+" h"):null))}a.append(l)}n.append(a)}rt("#left").replaceChildren(y("div",{class:"panel-head"},y("div",{class:"row"},y("h2",{},"Print plates"),y("span",{class:"muted"},e.bed[0]?"bed "+e.bed.join(" \xD7 ")+" mm":"bed not known"))),n)}buildDock(){let t=this.ctx.S,e=y("input",{type:"range",class:"layer",id:"layer",min:0,max:100,step:.2,value:100,"aria-label":"Print height",oninput:n=>{t.printing=!1,this.p.setLayerMM(+n.target.value>=this.p.maxZ?null:+n.target.value),this.sync()}});Bn(lc("play",()=>this.ctx.togglePlay()),y("span",{class:"dock-l"},bt("layers"),"Print"),e,y("span",{class:"time",id:"time"}),y("button",{class:"btn small",onclick:()=>{t.printing=!1,this.p.setLayerMM(null),this.sync()}},"Finished"),cc(t.speed,n=>{t.speed=n})),this.sync()}sync(){let t=this.p,e=this.ctx.S,n=rt("#layer"),s=rt("#time");n&&(n.max=Math.ceil(t.maxZ||1),document.activeElement!==n&&(n.value=t.layerMM??t.maxZ)),s&&(s.textContent=t.layerMM==null?`${kt(t.maxZ)} mm tall`:`layer ${Math.round(t.layerMM/.2)} at ${kt(t.layerMM)} mm`),ti("play",e.printing)}buildRight(t){let e=this.p,n=this.ctx.S,s=this.doc,r=this.parts(),o=s.packages.find(_=>_.id===n.pkg),a=n.plate==="all"?o.plates:[o.plates[n.plate-1]],l=a.flatMap(_=>_.items.map((b,M)=>({pl:_,it:b,idx:M}))),c=a.reduce((_,b)=>_+(b.hours||0),0),h=a.some(_=>_.hours!=null),f=a.map(_=>_.margin).filter(_=>_!=null),d=f.length?Math.min(...f):null,u=Math.max(...l.map(_=>_.it.bbox[5])),p=this.ctx.index.min_margin||0,x=[y("div",{class:"card-top"},y("span",{class:"pill"},bt("layers"),o.title),n.plate!=="all"?y("span",{class:"muted"},`plate ${n.plate} of ${o.plates.length}`):null),y("h1",{class:"step-title"},n.plate==="all"?`${o.plates.length} plate${o.plates.length>1?"s":""}`:a[0].name||`Plate ${n.plate}`),y("div",{class:"stats"},h?y("div",{},y("b",{},kt(c)+" h"),y("span",{},"print time")):null,y("div",{},y("b",{},l.length),y("span",{},"objects")),d!=null?y("div",{class:d<p?"bad":""},y("b",{},kt(d)+" mm"),y("span",{},"edge margin")):null,y("div",{},y("b",{},kt(u)+" mm"),y("span",{},"tallest"))),y("p",{class:"muted small"},(h?"Times are the slicer-model estimate (\xB110 %). ":"")+"Layouts are read from the 3MF files, so this is exactly what the printer gets.")];Gi(t?t.it.name:n.plate==="all"&&a.length>1?`${a.length} plates`:a[0].name||`Plate ${a[0].n}`,`${l.length} object${l.length>1?"s":""}`);let m=new Map;for(let _ of l)m.set(_.it.part,[...m.get(_.it.part)||[],_]);let g=y("ul",{class:"legend"});for(let[_,b]of m){let M=r[_]||{title:_,color:"var(--color-muted)"};g.append(y("li",{tabindex:0,onpointerenter:()=>e.highlightMany(b.map(E=>e.byKey(E.pl.n,E.idx))),onpointerleave:()=>e.highlight(null),onclick:()=>this.select(e.byKey(b[0].pl.n,b[0].idx)),onkeydown:E=>{E.key==="Enter"&&E.currentTarget.click()}},y("span",{class:"sw",style:{background:M.color}}),y("span",{class:"pn"},M.title),y("span",{class:"cnt"},"\xD7 "+b.length)))}if(x.push(y("section",{class:"card"},y("h3",{},"On this plate"),g)),t){let _=t.it,b=r[_.part]||{title:_.part,role:""},M=[_.bbox[3]-_.bbox[0],_.bbox[4]-_.bbox[1],_.bbox[5]-_.bbox[2]],E=this.ctx.stepOfPart(_.part);x.push(y("section",{class:"card sel"},y("h3",{},b.title),b.role?y("p",{},b.role):null,y("dl",{class:"kv"},y("dt",{},"Object"),y("dd",{},_.name),y("dt",{},"Size"),y("dd",{},M.map(T=>kt(T)).join(" \xD7 ")+" mm"),y("dt",{},"Volume"),y("dd",{},kt(_.vol/1e3)+" cm\xB3"),y("dt",{},"Walls / top"),y("dd",{},`${_.walls??"\u2013"} / ${_.top??"\u2013"} layers`),y("dt",{},"Infill"),y("dd",{},_.infill??"\u2013")),E>=0?y("button",{class:"btn primary",onclick:()=>this.ctx.gotoAssemblyPart(_.part,E)},"Show where it goes",bt("next")):y("p",{class:"muted small"},"Not used in the assembly steps (fit kit or spare).")))}rt("#right").replaceChildren(...x)}select(t){this.p.select(t),this.buildRight(t)}};var pc=class{constructor(t,e,n){this.ctx=t,this.v=e,this.man=n,this.demo=n.demo,this.edges=!0,this.sliders=new Map,this.hud=null}mount(){rt("#left").replaceChildren(),this.buildToolbar(),this.buildDock(),this.buildRight(),this.v.onTick=()=>this.syncLive(),this.syncLive()}buildToolbar(){this.tools=Vi([{group:"View"},{id:"fit",icon:"focus",label:"Fit",key:"F",phone:!0,onClick:()=>this.v.fit()},{id:"views",icon:"iso",label:"Views",popover:()=>hc(this.ctx.lookFrom)},{group:"Show"},{id:"edges",icon:"edges",label:"Outlines",pressed:()=>this.edges,onClick:()=>{this.edges=!this.edges,this.v.setEdges(this.edges)}},{group:"Capture"},{id:"shot",icon:"shot",label:"Picture",key:"S",onClick:()=>this.ctx.screenshot()},{id:"link",icon:"link",label:"Copy link",onClick:()=>this.ctx.copyLink()},...cr(this.ctx.setView)])}buildDock(){if(this.demo.kind==="spin_launcher"){let t=this.v.sim,e=y("button",{class:"btn primary small",id:"btnDemoLaunch",type:"button",...Kt("Launch with the current strength and angle","Space"),onclick:()=>this.launch()},bt("play"),y("span",{},"Launch")),n=y("button",{class:"btn small",id:"btnDemoAnother",type:"button",hidden:!0,...Kt("Load another top into the same arena"),onclick:()=>this.another()},y("span",{class:"dl-wide"},"Launch another"),y("span",{class:"dl-thin"},"+ Top")),s=y("button",{class:"btn small",id:"btnDemoReset",type:"button",...Kt("Clear the arena and reset","R"),onclick:()=>this.reset()},bt("refresh"),y("span",{class:"dl-wide"},"Reset")),r=y("select",{class:"speed",...Kt("Simulation speed"),onchange:o=>{this.v.speed=parseFloat(o.target.value)}},...[.25,.5,1,2].map(o=>y("option",{value:o,selected:o===this.v.speed},o+"\xD7")));Bn(e,n,s,r);return}if(this.demo.sweep){let t=y("button",{class:"btn primary small",id:"btnDemoSweep",type:"button",...Kt("Sweep smoothly across the range","Space"),onclick:()=>this.toggleSweep()},bt("play"),y("span",{},"Sweep")),e=y("button",{class:"btn small",type:"button",...Kt("Reset to defaults","R"),onclick:()=>this.resetMechanism()},bt("refresh"),y("span",{},"Reset"));Bn(t,e)}else Bn()}buildRight(){let t=this.demo,e=[y("div",{class:"card-top"},y("span",{class:"pill"},t.tab_label||"Demo"),y("span",{class:"chip warn"},"CAD simulation")),y("h1",{class:"step-title"},t.title),t.text?y("p",{class:"step-text"},t.text):null];if(t.kind==="spin_launcher"){let n=this.v.sim,s=y("b",{id:"demoRpm"},"\u2013"),r=y("b",{id:"demoTime"},"0.0 s"),o=y("b",{id:"demoTilt"},"\u2013"),a=y("b",{id:"demoState"},"Ready");if(this.hud={speedVal:s,timeVal:r,tiltVal:o,stateVal:a},e.push(y("div",{class:"stats demo-stats","aria-live":"polite"},y("div",{},s,y("span",{},"spin speed")),y("div",{},r,y("span",{},"spin time")),y("div",{},o,y("span",{},"tilt angle")),y("div",{},a,y("span",{},"status")))),t.payloads.length>1){let h=y("div",{class:"demo-picks",role:"radiogroup","aria-label":"Choose item to launch"},t.payloads.map(f=>{let d=f.id===n.selectedId;return y("button",{type:"button",class:"demo-pick",role:"radio","aria-checked":String(d),"data-payload":f.id,onclick:()=>{n.selectPayload(f.id),this.v.sync(),this.syncPicks(),this.syncLive()}},y("span",{class:"dp-t"},f.label),y("span",{class:"dp-m mono"},`${kt(f.physics.mass_kg*1e3,1)} g`),f.note?y("span",{class:"dp-n muted small"},f.note):null)}));e.push(y("section",{class:"card"},y("h3",{},"Choose top"),h))}this.sliders.clear();let l=y("section",{class:"card demo-ctls"},y("h3",{},"Launch settings"));for(let h of t.controls){let f=Kn({label:h.label,min:h.min,max:h.max,step:h.step||1,digits:h.digits||0,value:n.values[h.id],unit:h.unit||"",exact:!0,oninput:d=>{n.setValue(h.id,d),this.v.sync(),this.syncLive()}});this.sliders.set(h.id,f),l.append(f,h.help?y("p",{class:"muted small demo-help"},h.help):null)}e.push(l);let c=y("section",{class:"card",id:"demoArenaCard",hidden:!0},y("h3",{},"In the arena"),y("ul",{class:"demo-arena",id:"demoArenaList"}));e.push(c),e.push(y("div",{class:"demo-actions"},y("button",{class:"btn primary",type:"button",onclick:()=>this.launch()},bt("play"),"Launch"),y("button",{class:"btn",type:"button",onclick:()=>this.reset()},bt("refresh"),"Reset")))}else{this.sliders.clear();let n=y("section",{class:"card demo-ctls"},y("h3",{},"Controls"));for(let s of t.controls){let r=(this.man.controls||[]).find(c=>c.id===s);if(!r)continue;let o=Ae(r.min,this.man.params||{}),a=Ae(r.max,this.man.params||{}),l=Kn({label:r.label,min:o,max:a,step:r.step||1,digits:r.digits||0,value:this.v.mech.vars[r.var],unit:r.unit||"",exact:!0,oninput:c=>{this.v.mech.sweeping=!1,this.v.mech.vars[r.var]=c,this.v.sync(),this.syncLive()}});this.sliders.set(r.var,l),n.append(l,r.help?y("p",{class:"muted small demo-help"},r.help):null)}e.push(n),t.presets?.length&&e.push(y("section",{class:"card"},y("h3",{},"Presets"),y("div",{class:"demo-presets"},t.presets.map(s=>y("button",{class:"btn small",type:"button",onclick:()=>{this.v.mech.sweeping=!1,Object.assign(this.v.mech.vars,s.vars);for(let[r,o]of Object.entries(s.vars))this.sliders.get(r)?.set(o);this.v.sync(),this.syncLive()}},s.label)))))}e.push(y("section",{class:"card note warn"},y("h3",{},bt("warn"),"Simulated in CAD"),t.caveat)),t.surface?.label&&e.push(y("p",{class:"foot muted small"},`${t.surface.label}. CAD only: not physically tested.`)),rt("#right").replaceChildren(...e.filter(Boolean))}syncPicks(){let t=this.v.sim.selectedId;for(let e of document.querySelectorAll(".demo-pick"))e.setAttribute("aria-checked",String(e.dataset.payload===t))}launch(){this.demo.kind==="spin_launcher"&&(this.v.sim.launch(),this.v.sync(),this.syncLive(),this.ctx.stage.request())}another(){if(this.demo.kind!=="spin_launcher")return;let t=this.v.sim,e=new Set(t.active.filter(s=>s.phase!=="stopped").map(s=>s.id)),n=this.demo.payloads.find(s=>!e.has(s.id))||this.demo.payloads[0];t.selectedId=n.id,t.prepareAnother(),this.syncPicks(),this.v.sync(),this.syncLive()}reset(){this.demo.kind==="spin_launcher"&&(this.v.sim.reset(),this.v.sync(),this.syncLive())}toggleSweep(){this.v.mech&&(this.v.mech.sweeping=!this.v.mech.sweeping,this.syncLive(),this.ctx.stage.request())}resetMechanism(){if(this.v.mech){this.v.mech.sweeping=!1;for(let t of this.demo.controls||[]){let e=(this.man.controls||[]).find(s=>s.id===t);if(!e)continue;let n=Ae(e.default??e.min??0,this.man.params||{});this.v.mech.vars[e.var]=n,this.sliders.get(e.var)?.set(n)}this.v.sync(),this.syncLive()}}syncLive(){if(this.demo.kind==="spin_launcher"){let e=this.v.sim,n=this.hud,s=e.active[e.active.length-1]||null,r=e.preview();n&&(e.phase==="ready"?(n.speedVal.textContent=`~${r.rpmRelease.toLocaleString("en")} rpm`,n.timeVal.textContent="0.0 s",n.tiltVal.textContent=`${kt(e.launchAngle,0)}\xB0`,n.stateVal.textContent=r.willTipFast?"Steep tilt":"Ready"):e.phase==="pulling"?(n.speedVal.textContent=`${Math.round(r.rpmRaw*e.pullFrac).toLocaleString("en")} rpm`,n.timeVal.textContent="0.0 s",n.tiltVal.textContent=`${kt(e.launchAngle,0)}\xB0`,n.stateVal.textContent="Pulling"):s&&(n.speedVal.textContent=`${Math.round(s.rpm).toLocaleString("en")} rpm`,n.timeVal.textContent=`${kt(s.spinTime??s.t,1)} s`,n.tiltVal.textContent=`${kt(s.leanDeg,1)}\xB0`,n.stateVal.textContent=s.phase==="spinning"?s.leanDeg>s.limitDeg*.65?"Wobbling":"Spinning":s.phase==="tumbling"?"Rim down":"Stopped")),e.phase==="ready"?Gi(`${e.payload().label}, ~${r.rpmRelease.toLocaleString("en")} rpm`,`${kt(e.launchAngle,0)}\xB0 tilt`):s&&Gi(`${s.label}, ${Math.round(s.rpm).toLocaleString("en")} rpm`,`${kt(s.spinTime??s.t,1)} s`);let o=rt("#btnDemoAnother");if(o){let h=this.demo.payloads.length>1&&e.phase==="free"&&e.active.some(f=>f.phase==="spinning")&&e.active.length<this.demo.payloads.length;o.hidden=!h}let a=rt("#btnDemoLaunch");if(a){let h=e.phase==="pulling"||e.phase==="lifting";a.disabled=h,a.lastChild.textContent=e.phase==="free"?"Launch again":"Launch"}let l=rt("#demoArenaCard"),c=rt("#demoArenaList");l&&c&&(l.hidden=e.active.length<2,l.hidden||c.replaceChildren(...e.active.map(h=>y("li",{},y("span",{class:"da-n"},h.label),y("span",{class:"mono"},`${Math.round(h.rpm)} rpm, ${kt(h.spinTime??h.t,1)} s`),y("span",{class:"chip"+(h.phase==="spinning"?"":" opt")},h.phase==="spinning"?"up":"down")))));return}let t=rt("#btnDemoSweep");if(t&&t.replaceChildren(bt(this.v.mech.sweeping?"pause":"play"),y("span",{},this.v.mech.sweeping?"Pause":"Sweep")),this.v.mech.sweeping&&this.demo.sweep){let e=this.sliders.get(this.demo.sweep.var);e&&e.set(this.v.mech.vars[this.demo.sweep.var])}Gi(this.demo.title,this.v.mech.sweeping?"Sweeping":"Interactive")}};function am(i,t,e){let n=rt("#checksView");if(!i){n.replaceChildren(y("div",{class:"wrap"},y("h1",{},"Checks"),y("p",{class:"muted"},"This project has no assembly spec yet, so only the plate checks below exist."),om(t,e)));return}let s=i.checks.filter(h=>h.pass&&!h.known).length,r=i.checks.filter(h=>h.known).length,o=i.checks.filter(h=>!h.pass).length,a=i.steps.filter(h=>h.warn||h.notVerified),l=i.instances.reduce((h,f)=>h+f.tris,0),c=h=>{let f=h.known&&h.pass;return y("tr",{},y("td",{},y("span",{class:"badge "+(h.pass?f?"known":"pass":"fail")},f?"Known":h.pass?"Pass":"Fail")),y("td",{},h.text,f?y("div",{class:"muted small"},h.known):null),y("td",{class:"muted small mono"},h.detail))};n.replaceChildren(y("div",{class:"wrap"},y("h1",{},"What was checked"),y("p",{class:"lead"},`${i.label}. Every check is a number computed on the CAD geometry (OpenSCAD boolean volumes). Nothing has been printed, test-fitted or load-tested.`),y("div",{class:"sum"},y("div",{class:"ok"},bt("check"),y("b",{},s),y("span",{},"checks pass")),y("div",{class:r?"kn":""},bt("warn"),y("b",{},r),y("span",{},"known, accepted")),y("div",{class:o?"bad":""},bt("close"),y("b",{},o),y("span",{},"fail")),y("div",{},bt("box"),y("b",{},i.instances.length),y("span",{},`parts, ${(l/1e3).toFixed(0)}k triangles`))),y("h2",{},"Build gates"),y("div",{class:"tablewrap"},y("table",{},y("thead",{},y("tr",{},y("th",{},"Result"),y("th",{},"Check"),y("th",{},"Numbers"))),y("tbody",{},i.checks.map(c)))),y("p",{class:"muted small"},"CAD poses are proved to sit inside the design\u2019s own assembly module. Derived poses (parts the design never places, such as wedges, pins and keys) are checked against the pockets they go into, each with a positive control: the part nudged 2\u20133 mm must then collide, or the check proves nothing."),om(t,e),a.length?[y("h2",{},"Findings and open points"),y("ul",{class:"findings"},a.map(h=>y("li",{},y("b",{},h.title),h.warn?y("div",{class:"warnc"},h.warn):null,h.notVerified?y("div",{class:"muted"},"Not verified: "+h.notVerified):null)))]:null,y("h2",{},"Notes"),y("ul",{},(i.notes||[]).map(h=>y("li",{},h))),y("p",{class:"muted small"},`Mode ${i.fastener_mode}, design file ${i.sources?.scad_sha1||"unknown"}, data build ${e.build||"unknown"}`)))}function om(i,t){if(!i)return null;let e=t.min_margin||0,n=i.packages.flatMap(r=>r.plates.map(o=>({pk:r,pl:o}))),s=n.filter(r=>r.pl.margin!=null&&r.pl.margin<e);return[y("h2",{},"Plates"),y("p",{},`${n.length} plates in ${i.packages.length} print packages fit the ${i.bed.join(" \xD7 ")} mm bed`+(s.length?`; ${s.length} have less than the ${kt(e)} mm edge margin: ${s.map(r=>`${r.pk.title} ${r.pl.n} (${kt(r.pl.margin)} mm)`).join(", ")}.`:`, each with at least ${kt(e)} mm to the edge.`))]}var Eo=class extends Error{constructor(t,e){super(e),this.code=t}};function gb(i,t){let e=new URL(i).searchParams.get("v");return new URL("dist/import.worker.js"+(e?`?v=${encodeURIComponent(e)}`:""),t).href}function lm(i={}){let t=i.workerUrl||gb(import.meta.url,document.baseURI),e=i.idleMs??Rn.workerIdleMs,n=i.ceilingMs??Rn.workerCeilingMs,s=null,r=null,o=0,a=()=>{s&&(s.terminate(),s=null)},l=(u,p)=>{if(!r)return;clearTimeout(r.idle),clearTimeout(r.ceiling);let x=r;r=null,u==="ok"?x.resolve(p):x.reject(p)},c=(u,p)=>{a(),l("err",new Eo(u,p))},h=()=>c("TIMEOUT",r?.long?"This CAD file took too long and was stopped. Try it on a computer, or export an STL or 3MF from your CAD program.":"This file took too long and was stopped. Try a smaller file, or split it."),f=(u=1)=>{clearTimeout(r.idle),r.idle=setTimeout(h,e*u)},d=()=>{s=new Worker(t,{type:"module",name:"import"}),s.onmessage=u=>{let p=u.data;!r||!p||p.id!==r.id||(p.type==="progress"?((p.stage==="engine"||p.stage==="cad")&&!r.long&&(r.long=!0,clearTimeout(r.ceiling),r.ceiling=setTimeout(h,i.longCeilingMs??Rn.longCeilingMs)),p.stage==="cad"?clearTimeout(r.idle):f(r.long?3:1),r.onProgress?.(p)):p.type==="result"?(a(),l("ok",p.result)):p.type==="failed"&&c("READ",`The file could not be read (${p.message}). Pick it again, or save it on this device first.`))},s.onerror=u=>{u.preventDefault?.(),c("WORKER","The reader stopped unexpectedly. Nothing was opened.")},s.onmessageerror=()=>c("WORKER","The reader sent something unreadable. Nothing was opened.")};return{async open(u,p){if(r)throw new Eo("BUSY","Another file is still opening.");if((u.size??u.bytes?.byteLength??u.bytes?.size??0)>Rn.compressedInput)throw new Eo("ZIP_TOO_BIG",`The file is over ${Rn.compressedInput/1048576} MB.`);let x=u instanceof Blob?u:u.bytes,m=x instanceof ArrayBuffer||x instanceof Blob?x:x.buffer.slice(x.byteOffset,x.byteOffset+x.byteLength);return s||d(),new Promise((g,_)=>{r={id:++o,resolve:g,reject:_,onProgress:p},f(),r.ceiling=setTimeout(h,n),s.postMessage({type:"open",id:r.id,name:String(u.name||""),bytes:m},m instanceof ArrayBuffer?[m]:[])})},cancel(){r&&c("CANCELLED","Stopped. Nothing was opened.")},get busy(){return!!r},dispose(){this.cancel(),a()}}}function cm(i,t,e){let n=i.length/3,s=new Float64Array(n),r=new Float64Array(n),o=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],a=o.map(()=>-1/0),l=o.map(()=>0);for(let u=0;u<n;u++){let p=i[3*u],x=i[3*u+1],m=i[3*u+2],g=s[u]=t[0]*p+t[1]*x+t[2]*m,_=r[u]=e[0]*p+e[1]*x+e[2]*m;for(let b=0;b<8;b++){let M=o[b][0]*g+o[b][1]*_;M>a[b]&&(a[b]=M,l[b]=u)}}let c=l.map(u=>[s[u],r[u]]),h=[];for(let u=0;u<n;u++){let p=!0;for(let x=0;x<8&&p;x++){let m=c[x],g=c[(x+1)%8];(m[0]!==g[0]||m[1]!==g[1])&&(g[0]-m[0])*(r[u]-m[1])-(g[1]-m[1])*(s[u]-m[0])<=1e-9&&(p=!1)}p||h.push([s[u],r[u]])}h.sort((u,p)=>u[0]-p[0]||u[1]-p[1]);let f=u=>{let p=[];for(let x of u){for(;p.length>1&&(p.at(-1)[0]-p.at(-2)[0])*(x[1]-p.at(-2)[1])-(p.at(-1)[1]-p.at(-2)[1])*(x[0]-p.at(-2)[0])<=0;)p.pop();p.push(x)}return p.pop(),p},d=[...f(h),...f(h.reverse())];return d.length?d:[[s[0]||0,r[0]||0]]}var xb=(i,t)=>{let e=Math.cos(t*Math.PI/180),n=Math.sin(t*Math.PI/180),s=1/0,r=-1/0,o=1/0,a=-1/0;for(let[l,c]of i){let h=e*l-n*c,f=n*l+e*c;h<s&&(s=h),h>r&&(r=h),f<o&&(o=f),f>a&&(a=f)}return[r-s,a-o]};function hm(i){let t=(r,o)=>[(r[0]+o[0])/2,(r[1]+o[1])/2,Math.hypot(r[0]-o[0],r[1]-o[1])/2],e=(r,o,a)=>{let l=2*(r[0]*(o[1]-a[1])+o[0]*(a[1]-r[1])+a[0]*(r[1]-o[1]));if(Math.abs(l)<1e-12)return[t(r,o),t(o,a),t(r,a)].sort((p,x)=>x[2]-p[2])[0];let c=r[0]**2+r[1]**2,h=o[0]**2+o[1]**2,f=a[0]**2+a[1]**2,d=(c*(o[1]-a[1])+h*(a[1]-r[1])+f*(r[1]-o[1]))/l,u=(c*(a[0]-o[0])+h*(r[0]-a[0])+f*(o[0]-r[0]))/l;return[d,u,Math.hypot(r[0]-d,r[1]-u)]},n=(r,o)=>Math.hypot(o[0]-r[0],o[1]-r[1])>r[2]+1e-9,s=[i[0][0],i[0][1],0];for(let r=1;r<i.length;r++)if(n(s,i[r])){s=[i[r][0],i[r][1],0];for(let o=0;o<r;o++)if(n(s,i[o])){s=t(i[r],i[o]);for(let a=0;a<o;a++)n(s,i[a])&&(s=e(i[r],i[o],i[a]))}}return s[2]}var hr=1e-4,mc=i=>(Math.round(i*10)/10).toFixed(1);function yb(i,t,e,n=!1){let s=t||[1,0,0,0,1,0,0,0,1,0,0,0],r=x=>[s[x],s[3+x],s[6+x]],o=[r(0),r(1),r(2)],[a,l]=e,c=e[2]||1/0,h=x=>{let m=1/0,g=-1/0;for(let _=0;_<i.length;_+=3){let b=x[0]*i[_]+x[1]*i[_+1]+x[2]*i[_+2];b<m&&(m=b),b>g&&(g=b)}return g-m},f=o.map(h),d=[],u=null;if(n){u=cm(i,o[0],o[1]);let x=hm(u);if(2*x>a+hr&&d.push(`${mc(2*x-a)} mm too wide for the round bed`),f[2]>c+hr&&d.push(`${mc(f[2]-c)} mm too tall`),!d.length)return{how:"placed",angle:0,over:d,scale:1,spare:Math.min(a/2-x,c-f[2])}}else if([[a,"wide"],[l,"deep"],[c,"tall"]].forEach(([x,m],g)=>{f[g]>x+hr&&d.push(`${mc(f[g]-x)} mm too ${m}`)}),!d.length)return{how:"placed",angle:0,over:d,scale:1,spare:Math.min((a-f[0])/2,(l-f[1])/2,c-f[2])};let p={scale:0};for(let[x,m,g]of[[0,1,2],[0,2,1],[1,2,0]]){let _=g===2&&u?u:cm(i,o[x],o[m]),b=c/f[g],M={s:0,angle:0};if(n)M.s=a/(2*hm(_));else{let T=S=>{let[P,R]=xb(_,S),D=Math.min(a/P,l/R);D>M.s+1e-9&&(M={s:D,angle:S})};for(let S=0;S<180;S++)T(S);let v=M.angle;for(let S=-9;S<10;S++)T(v+S/10)}let E=Math.min(M.s,b);if(E>=1-1e-6)return{how:g===2?"turned":"side",angle:(M.angle%180+180)%180,over:d,scale:1,spare:0};E>p.scale&&(p={scale:E})}return{how:"no",angle:0,over:d,scale:p.scale}}var gc=i=>i.length>1?i.slice(0,-1).join(", ")+" and "+i.at(-1):i[0],_b=i=>{let t=Math.round(i>90?180-i:i);return t<1?"a little":`about ${t}\xB0`};function um(i,t){return i.how==="placed"?`Fits the ${t}${Number.isFinite(i.spare)?`, with ${mc(i.spare)} mm to spare on the tightest side`:""}.`:i.how==="turned"?`Fits the ${t} if you turn it ${_b(i.angle)} on the bed. As placed it is ${gc(i.over)}.`:i.how==="side"?`Fits the ${t} only lying on another side, which may need supports. As placed it is ${gc(i.over)}.`:`Does not fit the ${t}: ${gc(i.over)}. Turning it does not help. It would fit at ${Math.floor(i.scale*100)}% of its size, or cut into parts.`}function dm(i,t,e){let n=new Map,s=[],r=[],o=e.bed_shape==="round",a=e.name;for(let u of i){let p=u.mesh+"|"+u.matrix.slice(0,9).map(x=>x.toFixed(5)).join();n.has(p)||n.set(p,{f:yb(t.get(u.mesh).positions,u.matrix,e.bed,o),name:u.name})}let l=[...n.values()];if(l.length===1){let{f:u}=l[0];if(i.length===1)return{ok:u.how!=="no",easy:u.how==="placed",printer:a,text:um(u,a),lines:[]}}for(let u of l)(u.f.how==="no"?s:u.f.how==="placed"?[]:r).push(u);let c=[...s,...r].slice(0,6).map(u=>`${u.name}: ${um(u.f,a)}`),h=u=>u===1?"One part does":`${u} parts do`;if(s.length)return{ok:!1,easy:!1,printer:a,text:`${h(s.length)} not fit the ${a}.`,lines:c};if(r.length)return{ok:!0,easy:!1,printer:a,text:`Every part fits the ${a}, but ${r.length===1?"one has":`${r.length} have`} to be turned.`,lines:c};let f=new Map;for(let u of i){let p=f.get(u.plate)||[1/0,1/0,-1/0,-1/0];f.set(u.plate,[Math.min(p[0],u.bbox[0]),Math.min(p[1],u.bbox[1]),Math.max(p[2],u.bbox[3]),Math.max(p[3],u.bbox[4])])}let d=[...f].filter(([,u])=>o?Math.hypot(u[2]-u[0],u[3]-u[1])>e.bed[0]+hr:u[2]-u[0]>e.bed[0]+hr||u[3]-u[1]>e.bed[1]+hr);return d.length?{ok:!0,easy:!1,printer:a,text:`Every part fits the ${a}, but not in this arrangement: ${f.size>1?`plate ${gc(d.map(([u])=>String(u)))} is`:"together they are"} larger than the bed.`,lines:["Arrange the parts again in your slicer, over more plates if needed."]}:{ok:!0,easy:!0,printer:a,text:`Every part fits the ${a}.`,lines:[]}}var RA=Math.cos(30*Math.PI/180);function fm(i,t){let e=0;for(let n=0;n<t.length;n+=3){let s=t[n]*3,r=t[n+1]*3,o=t[n+2]*3;e+=i[s]*(i[r+1]*i[o+2]-i[r+2]*i[o+1])-i[s+1]*(i[r]*i[o+2]-i[r+2]*i[o])+i[s+2]*(i[r]*i[o+1]-i[r+1]*i[o])}return Math.abs(e/6)}function Ru(i,t=null){let e=1/0,n=1/0,s=1/0,r=-1/0,o=-1/0,a=-1/0;for(let l=0;l<i.length;l+=3){let c=i[l],h=i[l+1],f=i[l+2];if(t){let d=c*t[0]+h*t[3]+f*t[6]+t[9],u=c*t[1]+h*t[4]+f*t[7]+t[10];f=c*t[2]+h*t[5]+f*t[8]+t[11],c=d,h=u}c<e&&(e=c),c>r&&(r=c),h<n&&(n=h),h>o&&(o=h),f<s&&(s=f),f>a&&(a=f)}return[e,n,s,r,o,a]}var PA=Array.from({length:23},(i,t)=>10**t);var kA=new TextDecoder("utf-8",{fatal:!0});var vb=new Uint32Array(256);for(let i=0;i<256;i++){let t=i;for(let e=0;e<8;e++)t=t&1?3988292384^t>>>1:t>>>1;vb[i]=t>>>0}var qA=new TextDecoder("utf-8",{fatal:!0});var iC=new TextDecoder("utf-8",{fatal:!0});var sC=Array.from({length:23},(i,t)=>10**t);var mC=Object.freeze([1,0,0,0,1,0,0,0,1,0,0,0]),xc=Object.freeze({mm:1,cm:10,in:25.4,ft:304.8,m:1e3,um:.001});function Pu(i,t=""){if(typeof i=="string")return t==="full"?i:vd(i,4e3);if(Array.isArray(i))return i.map(e=>Pu(e));if(i&&typeof i=="object"){let e={};for(let n of Object.keys(i))e[n]=Pu(i[n],n);return e}return i}var pm=[()=>Qe("pal-1",14210248),()=>Qe("pal-2",9417942),()=>Qe("pal-3",14729280),()=>Qe("pal-4",13214330),()=>Qe("pal-5",10473648),()=>Qe("pal-6",14065588),()=>Qe("pal-7",11839456),()=>Qe("pal-8",15116651)],mm=i=>pm[i%pm.length](),gm=i=>typeof i=="string"&&/^#[0-9a-fA-F]{6}$/.test(i)?i:null,wb={designed:"CAD",measured:"CAD",derived:"DERIVED",illustrative:"DERIVED",hardware:"HARDWARE"},xm=/^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$/;function Eb(i){let t=i.edges||new Uint32Array(0);return{id:i.id,positions:i.positions,indices:i.index,edges:t,bbox:i.bbox,volume:i.volume??fm(i.positions,i.index),nv:i.positions.length/3,nf:i.index.length/3,ne:t.length/2,open:i.open,over:i.over}}var ym=i=>Math.abs(i[0]*(i[4]*i[8]-i[5]*i[7])-i[1]*(i[3]*i[8]-i[5]*i[6])+i[2]*(i[3]*i[7]-i[4]*i[6])),_m=i=>[(i[0]+i[3])/2,(i[1]+i[4])/2,(i[2]+i[5])/2],vm=(i,t)=>{let e=String(i||"").replace(/\s+\d+$/,"").toLowerCase().replace(/[^a-z0-9_.-]+/g,"_").replace(/^[^a-z0-9]+/,"").slice(0,60);return xm.test(e)?e:`part_${t}`},Iu=(i,t)=>{let[e,n,s,r]=i,o=2*(n*t[2]-s*t[1]),a=2*(s*t[0]-e*t[2]),l=2*(e*t[1]-n*t[0]);return[t[0]+r*o+(n*l-s*a),t[1]+r*a+(s*o-e*l),t[2]+r*l+(e*a-n*o)]};function Tb(i){let t=Iu(i.quaternion,[1,0,0]),e=Iu(i.quaternion,[0,1,0]),n=Iu(i.quaternion,[0,0,1]);return[...t,...e,...n,...i.position]}var Mm=i=>!["3mf","package","zip"].includes(i.kind),_c=i=>Mm(i)||i.kind==="3mf"&&!i.printer&&i.plates.length===1,yc=i=>i.reduce((t,e)=>[Math.min(t[0],e.bbox[0]),Math.min(t[1],e.bbox[1]),Math.min(t[2],e.bbox[2]),Math.max(t[3],e.bbox[3]),Math.max(t[4],e.bbox[4]),Math.max(t[5],e.bbox[5])],[1/0,1/0,1/0,-1/0,-1/0,-1/0]);function Ab(i,t){return xc[t]?{...i,items:i.items.map(e=>{if(!e.unit||e.unit===t)return e;let n=xc[t]/xc[e.unit];return{...e,unit:t,matrix:e.matrix.map(s=>s*n),bbox:e.bbox.map(s=>s*n)}})}:i}function Cb(i,t){if(!t||!_c(i)||!i.items.length)return i;let e=new Map(i.meshes.map(l=>[l.id,l.positions])),n=yc(i.items),s=(l,c)=>[0,1,2].map(h=>l[c]*t[h]+l[c+1]*t[3+h]+l[c+2]*t[6+h]),r=i.items.map(l=>{let c=[0,3,6,9].flatMap(h=>s(l.matrix,h));return{...l,matrix:c,bbox:Ru(e.get(l.mesh),c)}}),o=yc(r),a=[(n[0]+n[3]-o[0]-o[3])/2,(n[1]+n[4]-o[1]-o[4])/2,-o[2]];for(let l of r)for(let c=0;c<3;c++)l.matrix[9+c]+=a[c],l.bbox[c]+=a[c],l.bbox[3+c]+=a[c];return{...i,items:r}}function Rb(i,t,e,n,s){let r=i.plates.map(o=>{let a=i.items.filter(p=>p.plate===o.index),l=0,c=0,h=0;if(e&&!i.printer&&Mm(i)){let p=yc(a);l=(e[0]-p[0]-p[3])/2,c=(e[1]-p[1]-p[4])/2,h=-p[2]}else e&&!i.printer&&s.origin==="centre"&&(l=e[0]/2,c=e[1]/2);let f=a.map(p=>{let x={...p,matrix:p.matrix.slice(),bbox:[p.bbox[0]+l,p.bbox[1]+c,p.bbox[2]+h,p.bbox[3]+l,p.bbox[4]+c,p.bbox[5]+h]};x.matrix[9]+=l,x.matrix[10]+=c,x.matrix[11]+=h;let m=n.get(x.mesh);return{part:x.part||vm(x.name,0),name:x.name,mesh:x.mesh,m:x.matrix,at:[0,0],bbox:x.bbox.map(g=>Math.round(g*100)/100),vol:Math.round(m.volume*ym(x.matrix)*10)/10}}),d=null,u=0;for(let p of f){if(e){let x=Math.min(p.bbox[0],p.bbox[1],e[0]-p.bbox[3],e[1]-p.bbox[4]);d=d==null?x:Math.min(d,x)}u=Math.max(u,p.bbox[5])}return{n:o.index,name:o.title,hours:o.hours??null,margin:d==null?null:Math.round(d*10)/10,height:Math.round(u*10)/10,items:f}});return{bed:e||[0,0],packages:[{id:"file",title:t,file:t,plates:r,hours:null}],default:"file"}}function Ib(i,t){let e=[];if(t)for(let n of i.items){let s=n.bbox;(s[0]<-.01||s[1]<-.01||s[3]>t[0]+.01||s[4]>t[1]+.01)&&e.push(`${n.name} (plate ${n.plate}) is outside the ${t[0]} x ${t[1]} mm bed.`),s[2]<-.01&&e.push(`${n.name} (plate ${n.plate}) goes below the bed.`)}for(let n of i.meshes)n.open&&e.push(`${n.name||n.id}: ${n.open} open edge${n.open>1?"s":""}: the mesh is not closed (may slice badly).`);for(let n of i.meshes)n.over&&e.push(`${n.name||n.id}: ${n.over} edge${n.over>1?"s":""} shared by more than two faces: shapes touch or overlap there (a slicer may call it non-manifold).`);return e}function Pb(i,t,e,n,s){let r=[],o=[],a=e?e[0]*1.15:0,l=new Map;i.items.forEach((c,h)=>{let f=c.part&&xm.test(c.part)?c.part:vm(c.name,l.size);s[f]||(s[f]={title:c.part?c.part.replace(/_/g," "):String(c.name).replace(/\s+\d+$/,""),kind:"printed",color:gm(c.color)||mm(Object.keys(s).length)}),l.set(c.name,f);let d=(c.plate-1)*a,u=c.matrix.slice(),p=n.get(c.mesh);u[9]+=d;let x=[c.bbox[0]+d,c.bbox[1],c.bbox[2],c.bbox[3]+d,c.bbox[4],c.bbox[5]];r.push({id:`i${h}`,part:f,label:c.name,group:null,pose:"CAD",mesh:p.id,m:u,vol:p.volume*ym(u),bbox:x,center:_m(x),tris:p.nf,plate:c.plate})});for(let c of i.plates){let h=r.filter(f=>f.plate===c.index).map(f=>f.id);h.length&&o.push({id:`plate${c.index}`,stage:"model",title:i.plates.length>1?`Plate ${c.index}: ${String(c.title).replace(new RegExp(`^${c.index}\\s+`),"")}`:t,dur:2,text:h.length>1?`${h.length} objects, placed as in the file.`:"One object, placed as in the file.",moves:[{to:h,from:{dp:[0,0,0]},t:[0,1]}]})}return{schema:2,model:!0,project:"imported",mode:"A",label:t,short:t,params:{},parts:s,stages:{model:"Model"},groups:{},poses:{},controls:[],options:[],cameras:{iso:{az:38,el:34}},instances:r,steps:o,checks:[],notes:[],bed:e||null}}function Lb(i,t,e,n){let s=i.assembly,r=(s.controls||[]).map(u=>({id:u.id,label:u.label,short:u["x-short"]||void 0,var:u.id,unit:u.unit||"",min:u.min,max:u.max,default:u.default,step:u.step||1,digits:u["x-digits"]||0,show_in:u.steps,live_in:u["x-live_in"]||void 0,seek:u["x-seek"]||void 0,hint:u.help})),o={};for(let u of s.poses||[])if(u.control){let p=r.find(x=>x.id===u.control);o[u.id]={title:u.title||u.id,vars:{[u.control]:p?p.default:u.samples[0][0]},samples:u.samples}}else o[u.id]={title:u.title||u.id,fixed:{p:u.position,q:u.quaternion}};let a={};for(let u of s.groups||[])a[u.id]={title:u.title,pose:u.rest||"world"};let l=s.instances.map(u=>{let p=u.mesh&&e.get("parts:"+u.mesh)||null,x=p&&u.rest?Tb(u.rest):null,m=u.bbox||(p?x?Ru(p.positions,x):p.bbox:[0,0,0,0,0,0]);return{id:u.id,part:u.part,label:u.label||null,group:u.group||null,pose:wb[u.provenance]||"CAD",mesh:p?p.id:null,m:x,vol:u.volume??(p?p.volume:0),bbox:m,center:_m(m),tris:p?p.nf:0}}).filter(u=>u.mesh),c=new Set(l.map(u=>u.id)),h=u=>{let p=(u.motions||[]).filter(g=>g.target.startsWith("@")||c.has(g.target)).map(g=>{let _={to:[g.target],t:g.window,hideAfter:!!g.hide_after};return g.target.startsWith("@")?_.keys=g.keys.map(b=>({t:b.u,pose:b.pose,...b.value!=null?{vars:{[((s.poses||[]).find(M=>M.id===b.pose)||{}).control]:b.value}}:{},...b.offset?{dp:b.offset}:{}})):_.keys=g.keys.map(b=>({t:b.u,dp:b.offset,...g.axis&&b.degrees?{rot:{axis:g.axis,deg:b.degrees,pivot:g.pivot||[0,0,0]}}:{}})),_}),x=u.evidence||{},m=u.camera?{focus:u.camera.focus,az:u.camera.az,el:u.camera.el,zoom:u.camera.zoom,...u.camera["x-follow"]!=null?{follow:!!u.camera["x-follow"]}:{},...u.camera["x-atEnd"]?{atEnd:!0}:{}}:void 0;return{id:u.id,stage:u.stage,title:u.title,text:u.text||"",dur:u.duration,optional:!!u.optional,option:u.when?(u.when.is?"":"!")+u.when.option:void 0,camera:m,warn:u.warning,verified:x.verified,notVerified:x.not_verified,derived:x.derived,src:u.source,moves:p,ops:(u.operations||[]).filter(g=>g.type==="drill"||g.type==="callout").map(g=>({type:g.type,t:g.window||[0,1],group:g.group,label:g.label,at:g.at,axis:g.axis,dia:g.diameter,depth:g.depth,surface:g.surface,approach:g.approach,text:g.type==="callout"?g.text||g.label||"":void 0})),unknownOps:(u.operations||[]).filter(g=>g.type!=="drill"&&g.type!=="callout").map(g=>`${g.type}: ${g.label||g.text||""}`),undo:u.undo}},f=u=>Object.fromEntries((u||[]).map(p=>[p.id,p.phase==="post_print"?{title:p.title,kind:"post_print"}:p.title])),d={schema:2,project:"imported",mode:"A",label:i.manifest.title,short:i.manifest.title,params:{},parts:n,stages:f(s.stages),groups:a,poses:o,controls:r,options:(s.options||[]).map(u=>({id:u.id,label:u.label,default:u.default,help:u.help,hardware:u.hardware})),cameras:s.cameras||{iso:{az:38,el:34}},instances:l,steps:s.steps.map(h),checks:[],notes:i.manifest.notes||[],bed:i.manifest.printer?.bed||null};return s.disassembly&&(d.disassembly={title:s.disassembly.title||"Taking it apart",stages:f(s.disassembly.stages),steps:s.disassembly.steps.map(h)}),s["x-demo"]&&typeof s["x-demo"]=="object"&&["spin_launcher","mechanism"].includes(s["x-demo"].kind)&&(d.demo=Db(s["x-demo"],c,a,o,r)),d}function Db(i,t,e,n,s){let r=(p,x,m=-1e6,g=1e6)=>typeof p=="number"&&Number.isFinite(p)?Math.min(g,Math.max(m,p)):x,o=(p,x)=>Array.isArray(p)&&p.length===3?p.map((m,g)=>r(m,x[g])):x,a={kind:i.kind,title:String(i.title||"Interactive demo").slice(0,120),tab_label:String(i.tab_label||"Demo").slice(0,24),text:String(i.text||"").slice(0,600),caveat:String(i.caveat||"Simulated in CAD: not physically tested.").slice(0,600)};if(i.camera&&typeof i.camera=="object"&&(a.camera={az:r(i.camera.az,28,-360,360),el:r(i.camera.el,34,-85,85),dist:r(i.camera.dist,280,10,5e4),...i.camera.target?{target:o(i.camera.target,[0,0,0])}:{}}),i.kind==="mechanism"){let p=new Set(s.map(m=>m.id)),x=(Array.isArray(i.controls)?i.controls:[]).filter(m=>p.has(m));return x.length?(a.controls=x,typeof i.step=="string"&&(a.step=i.step),Array.isArray(i.presets)&&(a.presets=i.presets.slice(0,12).filter(m=>m&&typeof m.label=="string"&&m.vars&&typeof m.vars=="object").map(m=>({label:m.label.slice(0,60),vars:Object.fromEntries(Object.entries(m.vars).filter(([,g])=>typeof g=="number"&&Number.isFinite(g)))}))),i.sweep&&typeof i.sweep.var=="string"&&(a.sweep={var:i.sweep.var,period:r(i.sweep.period,6,1,60)}),a):null}let l=i.launcher,c=l?.rack,h=l?.spindle,f=i.surface;if(!l||!c||!h||!f||!e[l.group]||!n[l.pose]||!t.has(c.instance)||!t.has(h.instance))return null;let d=(Array.isArray(i.payloads)?i.payloads:[]).slice(0,16).filter(p=>p&&Array.isArray(p.instances)&&p.instances.length&&p.instances.every(x=>t.has(x))&&p.physics).map(p=>({id:String(p.id||"p").slice(0,40),label:String(p.label||p.id||"Item").slice(0,60),note:String(p.note||"").slice(0,200),default:!!p.default,instances:p.instances.slice(),pivot:o(p.pivot,[0,0,0]),tip_r:r(p.tip_r,1.2,.1,50),drag_factor:r(p.drag_factor,2,0,20),physics:{mass_kg:r(p.physics.mass_kg,.005,1e-5,50),Ia:r(p.physics.Ia,1e-6,1e-10,10),It:r(p.physics.It,1e-6,1e-10,10),l_m:r(p.physics.l_m,.005,1e-4,1),rim_r_m:r(p.physics.rim_r_m,.02,.001,1),rim_z_mm:r(p.physics.rim_z_mm,5,.1,500),limit_deg:r(p.physics.limit_deg,15,2,85),com_mm:o(p.physics.com_mm,[0,0,5])}}));if(!d.length)return null;let u=(Array.isArray(i.controls)?i.controls:[]).slice(0,12).filter(p=>p&&typeof p.id=="string"&&typeof p.min=="number"&&typeof p.max=="number"&&p.max>p.min).map(p=>({id:p.id.slice(0,40),label:String(p.label||p.id).slice(0,60),unit:String(p.unit||"").slice(0,16),min:r(p.min,0),max:r(p.max,1),default:r(p.default,p.min,p.min,p.max),step:r(p.step,1,1e-4,1e4),digits:Math.round(r(p.digits,0,0,4)),help:String(p.help||"").slice(0,240)}));return u.length?{...a,rho:r(i.rho,1270,100,25e3),surface:{z:r(f.z,0),radius:r(f.radius,180,20,5e3),mu:r(f.mu,.3,.02,1.5),label:String(f.label||"").slice(0,120)},launcher:{group:l.group,pose:l.pose,standby_pose:n[l.standby_pose]?l.standby_pose:l.pose,origin:o(l.origin,[0,0,0]),lift_z:r(l.lift_z,70,5,500),hover_r:r(l.hover_r,28,0,200),release_delay:r(l.release_delay,.35,0,5),spin_sign:l.spin_sign===-1?-1:1,rack:{instance:c.instance,axis:o(c.axis,[1,0,0]),stroke:r(c.stroke,150,1,2e3),exit:r(c.exit,200,1,3e3),pitch_radius:r(c.pitch_radius,7.5,.5,500)},spindle:{instance:h.instance,axis:o(h.axis,[0,0,1]),pivot:o(h.pivot,[0,0,0]),sign:h.sign===1?1:-1,fill:r(h.fill,1,.05,1),rub_r:r(h.rub_r,7.3,.1,200),mass_kg:r(h.mass_kg,.002,1e-5,10),Ia:r(h.Ia,1e-7,1e-11,1)}},payloads:d,controls:u}:null}function bm(i,t={}){i=Cb(Ab(i,t.unit),t.turn);let e=i.package?Pu(i.package):null,n=i.printer||t.printer||null,s=n?.bed?n.bed.slice(0,2):null,r=e?e.manifest.title:i.name,o=new Map(i.meshes.map(m=>[m.id,Eb(m)])),a={};(e?.model?.parts||[]).forEach((m,g)=>{a[m.id]={title:m.title,kind:m.kind,color:gm(m.color)||mm(g),role:m.description||(m.hardware?m.hardware.spec:void 0)}});let l=i.items.length||!e?i:{...i,plates:[{index:1,title:r}],items:i.meshes.filter(m=>m.id.startsWith("parts:")).map((m,g)=>({mesh:m.id,name:m.name,part:(e.model?.meshes.objects.find(_=>"parts:"+_.object===m.id)||{}).part||null,object:String(g),plate:1,matrix:[1,0,0,0,1,0,0,0,1,0,0,0],bbox:m.bbox}))},c=e?.assembly?Lb(e,i,o,a):l.items.length?Pb(l,r,null,o,a):null,h=i.items.length?Rb(i,r,s,o,n):{bed:s||[0,0],packages:[],default:null},f={format:2,project:"imported",title:r,imported:!0,modes:{A:{label:r,short:r,dir:"mem",manifest:c?"manifest":null,plates:"plates"}},bed:s||[0,0],min_margin:n?.margin_mm??0,printer:n?.name||null,notes:e?.manifest.notes||[],build:null},d={kind:i.kind,name:i.name,size:i.size,title:r,read:[i.kind==="package"?`Build package, format ${e.manifest.version}: ${e.manifest.capabilities.join(", ")}`:Sd(i.kind),`${i.meshes.length} mesh${i.meshes.length===1?"":"es"}, ${i.items.length} placed object${i.items.length===1?"":"s"} on ${i.plates.length} plate${i.plates.length===1?"":"s"}`],assumed:[],ignored:i.ignored||[],warnings:[...(i.warnings||[]).map(m=>m.message),...Ib(i,i.printer?s:null)],notes:i.notes||[],printer:n,package:e?{title:e.manifest.title,version:e.manifest.version,generator:e.manifest.generator,created:e.manifest.created,licence:e.manifest.licence,capabilities:e.manifest.capabilities,claims:e.manifest.claims,fingerprint:e.fingerprint,notes:e.manifest.notes||[]}:null},u=i.items.find(m=>m.unit),p=u?yc(i.items):null;d.unit=u?{now:u.unit,size:[p[3]-p[0],p[4]-p[1],p[5]-p[2]]}:null;let x=t.printer||i.printer;if(d.fit=x?.bed&&i.items.length?dm(i.items,o,x):null,n?n.source==="chosen"&&!i.printer&&d.assumed.push(`Printer chosen by you: ${n.name}.`):d.assumed.push("No printer named in the file: pick one to check the bed fit."),t.turn&&_c(i)&&d.assumed.push("Turned by you, not as in the file."),e?.assembly||d.assumed.push(c?"No assembly steps in this file: the Model view shows each plate as it is laid out.":"Nothing to place."),e)for(let m of[...e.assembly?.steps||[],...e.assembly?.disassembly?.steps||[]])for(let g of m.operations||[])g.type!=="drill"&&g.type!=="callout"&&d.warnings.push(`Step "${m.title}": unknown operation "${g.type}" is shown as text only.`);return{index:f,man:c,plates:h,meshes:[...o.values()],card:d}}var Nb=i=>i>=1048576?(i/1048576).toFixed(1)+" MB":Math.max(1,Math.round(i/1024))+" KB",Sm=i=>i>=1e3?(i/1e3).toFixed(1)+" s":Math.round(i)+" ms";function wm(i,t){let e=i.res?.kind||bd(i.name||"")||"unknown",n=i.res?.ok?i.res.meshes.reduce((s,r)=>s+r.triangles,0):0;return[`vywr ${t.build||"development"}`,`File: ${e}, ${Nb(i.size||0)}`,i.res?.ok?`Inside: ${n.toLocaleString("en")} triangles, ${i.res.meshes.length} meshes, ${i.res.items.length} objects`:null,i.readMs!=null?`Reading: ${Sm(i.readMs)}`:null,i.showMs!=null?`First picture: ${Sm(i.showMs)} after that`:null,i.res?.ok?`Turning: ${t.slow?"slow, drawn simpler while it moves":"smooth so far"}`:null,i.errors?.length?`Problem: ${[...new Set(i.errors.map(s=>s.code))].slice(0,6).join(", ")}`:null,`Screen: ${t.screen}`,`Device: ${[t.cores&&`${t.cores} cores`,t.memory&&`${t.memory} GB memory or more`,t.gpu].filter(Boolean).join(", ")||"not known"}`,`Browser: ${t.agent}`].filter(Boolean).join(`
`)}var Ub="viewer-files";var Lu=null;function Fb(){return Lu||(Lu=new Promise((i,t)=>{if(typeof indexedDB>"u"){t(new Error("This browser keeps no files for this page (private mode or storage turned off)."));return}let e=indexedDB.open(Ub,1);e.onupgradeneeded=()=>{let n=e.result;n.createObjectStore("meta",{keyPath:"id"}),n.createObjectStore("bytes")},e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error||new Error("The file store could not be opened."))})),Lu}var ei=async(i,t,e)=>{let n=await Fb();return new Promise((s,r)=>{let o=n.transaction(i,t),a;Promise.resolve(e(o)).then(l=>{a=l}),o.oncomplete=()=>s(a),o.onabort=o.onerror=()=>{let l=o.error;r(l&&l.name==="QuotaExceededError"?new Error("This browser has no room left for this site. Remove a file in My files, then try again."):l||new Error("The file store failed."))}})},Wi=i=>new Promise((t,e)=>{i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)});async function Em(i,t){let e=globalThis.crypto?.randomUUID?.()||String(Date.now())+Math.random().toString(16).slice(2);return await ei(["meta","bytes"],"readwrite",n=>{n.objectStore("meta").put({id:e,name:String(i.name||"file").slice(0,200),size:i.size|0,kind:i.kind||"",title:String(i.title||"").slice(0,200),capabilities:(i.capabilities||[]).slice(0,8),added:Date.now()}),n.objectStore("bytes").put(t instanceof Blob?t:new Blob([t]),e)}),e}async function vc(){return(await ei(["meta"],"readonly",t=>Wi(t.objectStore("meta").getAll()))||[]).sort((t,e)=>e.added-t.added)}async function Mc(i){let t=await ei(["bytes"],"readonly",e=>Wi(e.objectStore("bytes").get(i)));if(!t)throw new Error("That file is no longer stored in this browser.");return t}async function Tm(i,{kind:t,title:e,capabilities:n}){await ei(["meta"],"readwrite",async s=>{let r=s.objectStore("meta"),o=await Wi(r.get(i));o&&r.put({...o,kind:t,title:String(e||"").slice(0,200),capabilities:(n||[]).slice(0,8)})})}async function Am(i,t){await ei(["meta"],"readwrite",async e=>{let n=e.objectStore("meta"),s=await Wi(n.get(i));s&&n.put({...s,unit:t})})}async function Cm(i,t){await ei(["meta"],"readwrite",async e=>{let n=e.objectStore("meta"),s=await Wi(n.get(i));s&&n.put({...s,turn:t})})}async function Rm(i){let t=(await ei(["meta"],"readonly",e=>Wi(e.objectStore("meta").get(i))))?.turn;return Array.isArray(t)&&t.length===9&&t.every(Number.isFinite)?t:null}async function Im(i){return(await ei(["meta"],"readonly",t=>Wi(t.objectStore("meta").get(i))))?.unit||null}async function Pm(i,t){await ei(["meta"],"readwrite",async e=>{let n=e.objectStore("meta"),s=await Wi(n.get(i));s&&(s.name=String(t).slice(0,200),n.put(s))})}async function Du(i){await ei(["meta","bytes"],"readwrite",t=>{t.objectStore("meta").delete(i),t.objectStore("bytes").delete(i)})}async function Lm(){try{let i=await navigator.storage.estimate();return{used:i.usage||0,quota:i.quota||0}}catch{return null}}async function Dm(){try{return await navigator.storage.persisted()||await navigator.storage.persist()}catch{return!1}}var bc="Files you open stay on this device: nothing is uploaded, and this page sends them nowhere.",Sc=i=>i>=1048576?kt(i/1048576,1)+" MB":kt(i/1024,0)+" KB",Nu={get(i){try{return JSON.parse(localStorage.getItem(i))}catch{return null}},set(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}},wc=class{constructor(t){this.ctx=t,this.importer=lm(),this.current=null,this.printers=null}mount(){this.input=y("input",{type:"file",accept:wd(),hidden:!0,"aria-hidden":"true",tabindex:"-1",onchange:()=>{let n=this.input.files[0];this.input.value="",n&&this.open(n)}}),document.body.append(this.input),rt("#btnOpen")?.addEventListener("click",()=>this.input.click()),rt("#btnFiles")?.addEventListener("click",()=>this.showFiles()),this.drop=y("div",{id:"drop",hidden:!0,"aria-hidden":"true"},y("div",{class:"dropin"},bt("open"),y("b",{},"Drop the file to open it"),y("span",{},"3MF, STL, STEP, OBJ, GLB and more, or a zip"),y("span",{class:"muted small"},bc))),document.body.append(this.drop);let t=0,e=n=>[...n.dataTransfer?.types||[]].includes("Files");window.addEventListener("dragenter",n=>{e(n)&&(t++,this.drop.hidden=!1,n.preventDefault())}),window.addEventListener("dragover",n=>{e(n)&&n.preventDefault()}),window.addEventListener("dragleave",()=>{t=Math.max(0,t-1),t||(this.drop.hidden=!0)}),window.addEventListener("drop",n=>{if(!e(n))return;n.preventDefault(),t=0,this.drop.hidden=!0;let s=n.dataTransfer.files[0];n.dataTransfer.files.length>1&&ge("One file at a time: the first one is opened."),s&&this.open(s)})}async open(t,{fileId:e=null,keep:n=!0,link:s="",fresh:r=!1}={}){if(this.importer.busy){ge("Another file is still opening.");return}let o=String(t.name||"file"),a={start:"Starting",reading:"Reading",meshes:"Building meshes",cad:"Turning curves into a shape for"},l=f=>{let d=rt("#loading");d.hidden=!1,d.classList.remove("error"),d.replaceChildren(y("div",{class:"spin"}),y("div",{class:"msg"},f),y("p",{class:"muted small"},bc),y("button",{class:"btn",type:"button",onclick:()=>this.importer.cancel()},bt("close"),"Cancel"))};l(`Opening ${o}\u2026`);let c=this.run={name:o,size:t.size??t.bytes?.size??t.bytes?.byteLength??0},h=performance.now();try{let f=await this.importer.open(t,u=>l(u.stage==="engine"?`Getting the CAD reader, once: ${u.done}%`:u.stage==="cad"?`${a.cad} ${o}. A large one can take a minute or more.`:`${a[u.stage]||"Reading"} ${o}${u.total>1?`: ${Math.round(100*u.done/u.total)}%`:"\u2026"}`));if(c.res=f,c.readMs=performance.now()-h,!f.ok){r&&await Du(e).catch(()=>{}),this.failed(o,f.errors);return}r&&Tm(e,{kind:f.kind,title:f.package?.manifest.title,capabilities:f.package?.manifest.capabilities}).catch(()=>{});let d=this.current={res:f,fileId:e,name:o,unit:e?await Im(e).catch(()=>null):null,turn:e?await Rm(e).catch(()=>null):null};if(await this.show(),requestAnimationFrame(()=>requestAnimationFrame(()=>{c.showMs=performance.now()-h-c.readMs})),this.sayFit(),this.sayUnit(),this.ctx.opened(e?"file="+encodeURIComponent(e):s),!e&&n)try{d.fileId=await Em({name:o,size:f.size,kind:f.kind,title:f.package?.manifest.title||"",capabilities:f.package?.manifest.capabilities||[]},t instanceof Blob?t:t.bytes),this.current===d&&this.ctx.opened("file="+encodeURIComponent(d.fileId))}catch(u){ge(`Opened, but not kept in My files: ${u.message}`,{kind:"error"})}}catch(f){f.code==="CANCELLED"||f.code==="TIMEOUT"||f.code==="WORKER"||f.code==="ZIP_TOO_BIG"||f.code==="BUSY"||f.code==="READ"?this.failed(o,[{code:f.code,message:f.message}]):(console.error(f),this.failed(o,[{code:"READ",message:`The file could not be read (${String(f.message||f).slice(0,120)}).`}]))}}failed(t,e){let n=rt("#loading");n.hidden=!1,n.classList.add("error");let s=e[0]?.code==="CANCELLED";this.run&&(this.run.errors=e),n.replaceChildren(bt(s?"info":"warn"),y("div",{class:"msg"},s?"Stopped. Nothing was opened.":`${t} was not opened`),s?null:y("ul",{class:"errs"},e.slice(0,6).map(r=>y("li",{},/^FORMAT_/.test(r.code)?null:y("code",{},r.code)," ",r.message,r.where?y("span",{class:"muted small"},` (${r.where})`):null))),s?null:y("p",{class:"muted small"},e.length>6?`and ${e.length-6} more. `:"",/^(FORMAT|CAD)_/.test(e[0]?.code)?"Nothing from the file was shown or kept.":"Nothing from the file was shown or kept. If it is a build package, run its author's validator; a slicer file may open after you save it again from the slicer."),y("button",{class:"btn primary",type:"button",onclick:()=>{n.hidden=!0,n.classList.remove("error"),this.ctx.hasView()||this.ctx.showEmpty()}},"Close"),s||/^FORMAT_/.test(e[0]?.code)?null:this.reportButton())}reportButton(){return y("button",{class:"btn small",type:"button",onclick:()=>this.showReport()},bt("copy"),"Copy details")}showReport(){let t=this.ctx.stage()?.renderer.getContext(),e=t?.getExtension("WEBGL_debug_renderer_info"),n=wm(this.run||{},{build:new URL(import.meta.url).searchParams.get("v"),agent:navigator.userAgent,screen:`${innerWidth} \xD7 ${innerHeight}, density ${+devicePixelRatio.toFixed(2)}`,memory:navigator.deviceMemory,cores:navigator.hardwareConcurrency,gpu:e?String(t.getParameter(e.UNMASKED_RENDERER_WEBGL)).slice(0,120):"",slow:this.ctx.stage()?.heavy}),s=this.dialog("reportDlg","Details to copy");s.append(y("div",{class:"dbody"},y("p",{},"Send this when a file is slow or does not open. The name of the file and what is in it are left out. Nothing is sent from here: you paste it yourself."),y("pre",{class:"report",tabindex:"0"},n),y("div",{class:"dfoot"},y("button",{class:"btn primary",type:"button",onclick:async()=>{try{await navigator.clipboard.writeText(n),s.close(),ge("Details copied.")}catch{let r=document.createRange();r.selectNodeContents(s.querySelector(".report")),getSelection().removeAllRanges(),getSelection().addRange(r),ge("Copying was not allowed: the text is selected, copy it from there.")}}},bt("copy"),"Copy")))),s.open||s.showModal()}printer(){let t=Nu.get("viewer.printer");return t&&t.bed?{...t,source:"chosen"}:null}sayFit(t=!1){let e=this.card?.fit;e&&(t||!e.easy)&&ge(e.text,{ms:e.easy?4500:9e3})}sayUnit(){let t=this.card?.unit,e=t&&Math.max(...t.size);!t||this.current.unit||e>=3&&e<=3e3||ge(`This model is ${e<3?"only ":""}${kt(e,e<3?2:0)} mm across. If that looks wrong, change its unit.`,{ms:9e3,action:{label:"Change",run:()=>this.ctx.about()}})}async useUnit(t){this.current.unit=t,this.current.fileId&&Am(this.current.fileId,t).catch(()=>{}),await this.show(),this.ctx.about(),this.sayFit()}canTurn(){return!!this.current&&_c(this.current.res)}async turn(t){var s;let e=this.current.turn,n=(s=this.current).turns||(s.turns=[]);t!=="back"&&n.push(e),this.current.turn=t==="back"?n.pop():t&&(e?[0,3,6].flatMap(r=>[0,1,2].map(o=>e[r]*t[o]+e[r+1]*t[3+o]+e[r+2]*t[6+o])):t),this.current.fileId&&Cm(this.current.fileId,this.current.turn).catch(()=>{}),await this.show(),this.sayFit()}async show(){let t=bm(this.current.res,{printer:this.printer(),unit:this.current.unit,turn:this.current.turn});this.card=t.card,await this.ctx.install(t,this.current)}dialog(t,e){let n=document.getElementById(t);return n||(n=y("dialog",{id:t,class:"panel","aria-labelledby":t+"T"}),document.body.append(n)),n.replaceChildren(y("div",{class:"dhead"},y("h2",{id:t+"T"},e),y("button",{class:"icon-b",type:"button",...Kt("Close"),onclick:()=>n.close()},bt("close")))),n}async showFiles(){let t=this.dialog("filesDlg","My files");t.open||t.showModal();let e=y("div",{class:"dbody"},y("p",{class:"muted"},"Loading\u2026"));t.append(e);let n=[];try{n=await vc()}catch(o){e.replaceChildren(y("p",{class:"warnc"},o.message));return}let s=await Lm(),r=n.map(o=>{let a=y("li",{class:"frow"}),l=()=>a.replaceChildren(y("div",{class:"fmeta"},y("b",{},o.name),y("span",{class:"muted small"},`${Sc(o.size)} \xB7 ${new Date(o.added).toLocaleString()} \xB7 ${o.kind==="package"?"build package":o.kind}${o.capabilities.length?" ("+o.capabilities.join(", ")+")":""}`)),y("div",{class:"facts"},y("button",{class:"btn small primary",type:"button",onclick:async()=>{t.close();try{await this.open({name:o.name,bytes:await Mc(o.id)},{fileId:o.id})}catch(f){ge(f.message,{kind:"error"})}}},"Open"),y("button",{class:"btn small",type:"button",onclick:()=>c()},"Rename"),y("button",{class:"btn small",type:"button",onclick:()=>h()},"Remove"))),c=()=>{let f=y("input",{type:"text",value:o.name,maxlength:"200","aria-label":"New name"});a.replaceChildren(y("form",{class:"frename",onsubmit:async d=>{d.preventDefault();let u=f.value.trim();u&&(await Pm(o.id,u),o.name=u),l()}},f,y("button",{class:"btn small primary",type:"submit"},"Save"),y("button",{class:"btn small",type:"button",onclick:l},"Keep the name"))),f.focus(),f.select()},h=()=>a.replaceChildren(y("span",{},`Remove ${o.name} from this browser?`),y("div",{class:"facts"},y("button",{class:"btn small primary",type:"button",onclick:async()=>{await Du(o.id),this.showFiles()}},"Remove"),y("button",{class:"btn small",type:"button",onclick:l},"Keep it")));return l(),a});e.replaceChildren(n.length?y("ul",{class:"flist"},r):y("div",{class:"empty"},y("p",{},"No files yet."),y("p",{class:"muted"},"Open a 3D file and it is kept here for next time.")),y("div",{class:"dfoot"},y("button",{class:"btn primary",type:"button",onclick:()=>{t.close(),this.input.click()}},bt("open"),"Open a file"),this.ctx.builtIn?y("button",{class:"btn",type:"button",onclick:()=>location.reload()},`Back to ${this.ctx.builtIn.title}`):null,y("button",{class:"btn",type:"button",onclick:async()=>ge(await Dm()?"The browser will try to keep these files when space runs low.":"The browser did not promise to keep them: it may clear stored files when space runs low.")},"Keep files when space is low")),y("p",{class:"muted small"},bc,s?` This site uses ${Sc(s.used)} of the ${Sc(s.quota)} the browser allows it.`:""," The browser may still clear stored files, so keep your originals."))}async pickPrinter(){if(!this.printers)try{this.printers=(await(await fetch("printers.json",{cache:"no-cache"})).json()).printers||[]}catch{this.printers=[]}let t=this.dialog("printerDlg","Which printer?"),e=this.printer(),n=this.current?.res,s=async d=>{Nu.set("viewer.printer",d),t.close(),await this.show(),this.sayFit(!0)},r=y("input",{type:"number",min:"10",max:"2000",step:"1",value:e?.bed?.[0]||"","aria-label":"Bed width in mm"}),o=y("input",{type:"number",min:"10",max:"2000",step:"1",value:e?.bed?.[1]||"","aria-label":"Bed depth in mm"}),a=y("input",{type:"number",min:"10",max:"2000",step:"1",value:e?.bed?.[2]||"","aria-label":"Build height in mm"}),l=y("select",{"aria-label":"Where 0, 0 is"},y("option",{value:"corner"},"Front-left corner"),y("option",{value:"centre"},"Centre of the bed")),c=y("div",{class:"pgroups"}),h=(d,u)=>y("ul",{class:"plist"},d.map(p=>y("li",{},y("button",{class:"btn"+(e?.name===p.name?" primary":""),type:"button",onclick:()=>s(p)},y("span",{},u&&p.name.startsWith(u+" ")?p.name.slice(u.length+1):p.name),y("span",{class:"muted small"},(p.bed_shape==="round"?`${kt(p.bed[0],0)} round \xD7 ${kt(p.bed[2],0)}`:p.bed.map(x=>kt(x,0)).join(" \xD7 "))+" mm"))))),f=d=>{let u=d.toLowerCase().split(/\s+/).filter(Boolean);if(u.length){let x=this.printers.filter(m=>u.every(g=>m.name.toLowerCase().includes(g)));c.replaceChildren(x.length?h(x.slice(0,40)):y("p",{class:"muted"},"Not in the list. Give its size under Another size."));return}let p=new Map;for(let x of this.printers)p.set(x.brand,[...p.get(x.brand)||[],x]);c.replaceChildren(...[...p].map(([x,m])=>y("details",{open:e&&m.some(g=>g.name===e.name)?"":null},y("summary",{},y("span",{},x),y("span",{class:"muted small"},String(m.length))),h(m,x))))};f(""),t.append(y("div",{class:"dbody"},n?.printer?y("p",{class:"note"},`The file names its printer: ${n.printer.name}. The plates stay laid out for it; the size check uses the printer you pick.`):null,y("input",{type:"search",class:"pfind",placeholder:"Search printers","aria-label":"Search printers",autocomplete:"off",oninput:d=>f(d.target.value)}),y("form",{class:"pcustom",onsubmit:d=>{d.preventDefault();let u=[+r.value,+o.value].concat(a.value?[+a.value]:[]);if(!(u[0]>=10&&u[1]>=10)){ge("Give the bed width and depth in millimetres.",{kind:"error"});return}s({name:`Custom ${u.map(p=>kt(p,0)).join(" \xD7 ")} mm`,bed:u,bed_shape:"rectangular",origin:l.value})}},y("details",{},y("summary",{},"Another size"),y("div",{class:"prow"},y("label",{},"Width",r),y("label",{},"Depth",o),y("label",{},"Height",a),y("label",{},"Origin",l)),y("button",{class:"btn",type:"submit"},"Use this size"))),y("div",{class:"dfoot"},y("button",{class:"btn",type:"button",onclick:()=>{Nu.set("viewer.printer",null),t.close(),this.show()}},"No printer")),c)),t.open||t.showModal()}renderCard(){let t=this.card,e=rt("#checksView");if(!t)return;let n=(o,a,l="")=>a&&a.length?[y("h2",{},o),y("ul",{class:l},a.map(c=>y("li",{},c)))]:null,s=t.package,r=s?.claims.records.some(o=>o.method==="physical_print_test"&&o.status==="pass");e.replaceChildren(y("div",{class:"wrap"},y("h1",{},"Imported file"),y("p",{class:"lead"},`${t.name}, ${Sc(t.size)}. ${bc}`),y("div",{class:"card ctl"},y("h3",{},"Printer"),y("p",{},t.printer?`${t.printer.name}: ${t.printer.bed.map(o=>kt(o,0)).join(" \xD7 ")} mm (${t.printer.source==="slicer-file"?"named in the file":t.printer.source==="chosen"?"chosen":"from the package"})`:"Not known: pick one to see whether the model fits."),t.fit?y("p",{class:t.fit.easy?"okc":"warnc"},t.fit.text):null,t.fit?.lines.length?y("ul",{},t.fit.lines.map(o=>y("li",{},o))):null,y("button",{class:"btn small",type:"button",onclick:()=>this.pickPrinter()},bt("printer"),t.printer?"Change printer":"Pick a printer")),t.unit?y("div",{class:"card ctl",id:"unitCard"},y("h3",{},"Unit"),y("p",{},`Now ${t.unit.size.map(o=>kt(o,o<10?2:1)).join(" \xD7 ")} mm. This kind of file does not reliably say its unit, so pick another if the size is wrong.`),y("select",{"aria-label":"Unit of the file",onchange:o=>this.useUnit(o.target.value)},[["mm","Millimetres"],["cm","Centimetres"],["in","Inches"],["m","Metres"]].map(([o,a])=>y("option",{value:o,selected:o===t.unit.now?"":null},a)))):null,n("What was read",t.read),n("What was assumed",t.assumed),n("Warnings",t.warnings,"warnl"),n("Notes",t.notes),t.ignored.length?[y("h2",{},"Ignored (never opened)"),y("p",{class:"muted small"},t.ignored.slice(0,40).join(", ")+(t.ignored.length>40?` and ${t.ignored.length-40} more`:""))]:null,s?[y("h2",{},"Package"),y("dl",{class:"kv"},y("dt",{},"Title"),y("dd",{},s.title),y("dt",{},"Format"),y("dd",{},s.version),y("dt",{},"Made by"),y("dd",{},[s.generator.name,s.generator.version].filter(Boolean).join(" ")),y("dt",{},"Created"),y("dd",{},s.created),y("dt",{},"Licence"),y("dd",{},s.licence||"not stated"),y("dt",{},"Contains"),y("dd",{},s.capabilities.join(", "))),y("div",{class:"card"},y("h3",{},"Integrity fingerprint (not a signature)"),y("p",{class:"mono big"},s.fingerprint.short),y("p",{class:"muted small"},"Compare it with the one the author published beside the download. It shows the file was not damaged; it does not prove who made it."),y("button",{class:"btn small",type:"button",onclick:()=>navigator.clipboard?.writeText(s.fingerprint.full).then(()=>ge("Full SHA-256 copied."),()=>ge("Copying was not allowed by the browser.",{kind:"error"}))},bt("copy"),"Copy full SHA-256")),y("h2",{},"What the author says was checked"),y("p",{class:"muted small"},"Self-reported by the package author. Not checked by this viewer."),s.claims.records.length?y("div",{class:"tablewrap"},y("table",{},y("thead",{},y("tr",{},y("th",{},"Status"),y("th",{},"Check"),y("th",{},"Summary"))),y("tbody",{},s.claims.records.slice(0,200).map(o=>y("tr",{},y("td",{},y("span",{class:"badge "+(o.status==="pass"?"pass":o.status==="fail"?"fail":"known")},o.status==="not_run"?"not run":o.status)),y("td",{},o.scope,y("div",{class:"muted small"},o.method.replace(/_/g," "))),y("td",{class:"muted small"},o.summary)))))):y("p",{},"No checks recorded."),n("Not verified (says the author)",s.claims.not_verified),r?null:y("p",{class:"note"},"CAD only: no physical print test recorded.")]:null,y("h2",{},"Not checked by this viewer"),y("p",{},"Fit, strength, and whether parts overlap. Print check, under Tools, looks for steep overhangs, thin walls and gaps in the surface. CAD only: nothing here was printed."),y("h2",{},"Slow, or something wrong?"),y("p",{},this.reportButton())))}};var he=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],gs=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],xe=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],ni=i=>Math.hypot(i[0],i[1],i[2]),ur=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],An=i=>{let t=ni(i)||1;return[i[0]/t,i[1]/t,i[2]/t]},Tc=i=>Math.cos(i*Math.PI/180),Nm=i=>Math.acos(Math.max(-1,Math.min(1,i)))*180/Math.PI,Ob=Tc(30),To=Tc(.5),kb=Tc(1),Bb=Tc(30),zb=24,Hb=12,Vb=4e3,Fm=2e5,Om=4e3,Uu=.01,Gb=8,Um=new WeakMap;function Ao(i,t){let e=Um.get(t);if(e)return e;let n=i.length/3,s=new Uint32Array(n+1),r=new Uint32Array(t.length);for(let a=0;a<t.length;a++)s[t[a]+1]++;for(let a=0;a<n;a++)s[a+1]+=s[a];let o=s.slice(0,n);for(let a=0;a<t.length;a++)r[o[t[a]]++]=a/3|0;return e={start:s,list:r},Um.set(t,e),e}var Ec=class{constructor(t,e,n){this.pos=t,this.idx=e,this.m=n,this.t=Ao(t,e),this.pts=new Map,this.nrm=new Map}point(t){let e=this.pts.get(t);if(!e){let n=this.pos[t*3],s=this.pos[t*3+1],r=this.pos[t*3+2],o=this.m;e=[o[0]*n+o[4]*s+o[8]*r+o[12],o[1]*n+o[5]*s+o[9]*r+o[13],o[2]*n+o[6]*s+o[10]*r+o[14]],this.pts.set(t,e)}return e}tri(t){return[this.idx[t*3],this.idx[t*3+1],this.idx[t*3+2]]}normal(t){let e=this.nrm.get(t);if(!e){let[n,s,r]=this.tri(t).map(o=>this.point(o));e=An(ur(he(s,n),he(r,n))),this.nrm.set(t,e)}return e}has(t,e){let n=t*3;return this.idx[n]===e||this.idx[n+1]===e||this.idx[n+2]===e}across(t,e,n){let{start:s,list:r}=this.t;for(let o=s[e];o<s[e+1];o++)if(r[o]!==t&&this.has(r[o],n))return r[o];return-1}sharp(t,e){return e<0||xe(this.normal(t),this.normal(e))<Ob}sharpFrom(t){let{start:e,list:n}=this.t,s=new Set;for(let r=e[t];r<e[t+1];r++)for(let o of this.tri(n[r]))o!==t&&!s.has(o)&&this.sharp(n[r],this.across(n[r],t,o))&&s.add(o);return[...s]}},Wb=(i,t,e)=>{let n=e[0]-t[0],s=e[1]-t[1],r=n*n+s*s,o=r?Math.max(0,Math.min(1,((i[0]-t[0])*n+(i[1]-t[1])*s)/r)):0;return Math.hypot(i[0]-t[0]-o*n,i[1]-t[1]-o*s)},Xb=(i,t,e)=>(t[0]-i[0])*(e[1]-i[1])-(t[1]-i[1])*(e[0]-i[0]);function km(i,t,e){let n=[t,e],s=new Set(n);for(let r=t,o=e;n.length<Om;){let a=An(he(i.point(o),i.point(r))),l=-1,c=-.5;for(let h of i.sharpFrom(o))if(h!==r){let f=xe(a,An(he(i.point(h),i.point(o))));f>c&&(c=f,l=h)}if(l<0)return null;if(l===t)return n;if(s.has(l))return null;n.push(l),s.add(l),r=o,o=l}return null}function Ac(i){if(i.length<Gb)return null;let t=[0,0,0],e=[0,0,0];for(let P of i)for(let R=0;R<3;R++)t[R]+=P[R]/i.length;for(let P=0;P<i.length;P++){let R=ur(he(i[P],t),he(i[(P+1)%i.length],t));for(let D=0;D<3;D++)e[D]+=R[D]}let n=An(e),s=An(ur(Math.abs(n[0])<.9?[1,0,0]:[0,1,0],n)),r=ur(n,s),o=0,a=0,l=0,c=0,h=0,f=0,d=0,u=0,p=i.map(P=>{let R=he(P,t);return[xe(R,s),xe(R,r),xe(R,n)]}),x=p.length;for(let[P,R]of p){let D=P*P+R*R;o+=P*P,a+=P*R,l+=R*R,c+=P,h+=R,f+=D,d+=P*D,u+=R*D}let m=o-c*c/x,g=a-c*h/x,_=l-h*h/x,b=(d-c*f/x)/2,M=(u-h*f/x)/2,E=m*_-g*g;if(!(Math.abs(E)>1e-12*(m+_)**2))return null;let T=(b*_-M*g)/E,v=(m*M-g*b)/E,S=Math.sqrt(Math.max(0,(f-2*T*c-2*v*h)/x+T*T+v*v));return!(S>0)||p.some(([P,R,D])=>Math.abs(Math.hypot(P-T,R-v)-S)>Uu*S||Math.abs(D)>Uu*S)?null:{center:gs(gs(t,s,T),r,v),normal:n,r:S}}function $b(i,t,e,n){let s=[],r=new Set,o=new Set(t),a=new Set,{start:l,list:c}=i.t;for(let d=0;d<t.length;d++)for(let u=l[t[d]];u<l[t[d]+1];u++){let p=c[u];i.has(p,t[(d+1)%t.length])&&Math.abs(xe(i.normal(p),e.normal))<.7&&!r.has(p)&&(r.add(p),s.push(p))}let h=null,f=ni(he(e.center,n))-.005;for(let d=0;d<s.length&&d<Fm/10;d++){let u=i.tri(s[d]);for(let p=0;p<3;p++){let x=u[p],m=u[(p+1)%3],g=i.across(s[d],x,m);if(!i.sharp(s[d],g)){r.has(g)||(r.add(g),s.push(g));continue}if(o.has(x)&&o.has(m)||a.has(x))continue;let _=km(i,x,m),b=_&&Ac(_.map(M=>i.point(M)));for(let M of _||[x])a.add(M);b&&Math.abs(xe(b.normal,e.normal))>To&&Math.abs(b.r-e.r)<Uu*e.r&&ni(he(b.center,n))<f&&(f=ni(he(b.center,n)),h={ring:_,circle:b})}}return h}function Bm(i){return!!zm(new Ec(i.positions,i.index,i.matrix),i.triangle)}function zm(i,t){let e=i.normal(t),n=new Set([t]),s=[t],r=[];for(let c=0;c<s.length;c++){let h=s[c],f=i.tri(h);for(let d=0;d<3;d++){let u=f[d],p=f[(d+1)%3],x=i.across(h,u,p);if(!(x>=0&&n.has(x)))if(x>=0&&xe(e,i.normal(x))>=To){if(n.size>=Fm)return null;n.add(x),s.push(x)}else r.push([u,p,h,x])}}let o=0,a=0,l=r.map(([c])=>i.point(c));for(let[c,h,f,d]of r){let u=i.point(c),p=he(i.point(h),u),x=ni(p);if(o+=x,i.sharp(f,d)){a+=x;continue}let m=An(ur(e,p)),g=i.tri(d).find(M=>M!==c&&M!==h),_=1/0,b=-1/0;for(let M of l){let E=xe(he(M,u),m);E<_&&(_=E),E>b&&(b=E)}ni(ur(p,he(i.point(g),u)))/(x||1)<.5*(b-_)&&(a+=x)}return a>=.8*o?{normal:e}:null}function qb(i,t,e){let n=(s,r)=>{let o=An(he(i.point(r),i.point(s)));for(let a=0,l=s;a<Om;a++){let c=i.sharpFrom(r).find(h=>h!==l&&xe(o,An(he(i.point(h),i.point(r))))>kb);if(c===void 0)break;l=r,r=c}return r};return[i.point(n(e,t)),i.point(n(t,e))]}function Yb(i,t,e){let n=he(t,i),s=he(i,e.origin),r=xe(n,n),o=xe(n,e.dir),a=r-o*o,l=a>1e-12*r?(o*xe(s,e.dir)-xe(s,n))/a:0;return gs(i,n,Math.max(0,Math.min(1,l)))}function Hm(i,t){let e=new Ec(i.positions,i.index,i.matrix),n=t.reach??zb,s=t.tap,r=new Map,o=x=>{let m=r.get(x);return m===void 0&&(m=t.project(e.point(x)),r.set(x,m)),m},a=x=>{let[m,g,_]=e.tri(x).map(o);return m&&g&&_?Math.sign(Xb(m,g,_)):0},l=a(i.triangle),c=new Set([i.triangle]),h=[i.triangle],f=null,d=1/0,u=new Map;for(let x=0;x<h.length&&x<Vb;x++){let m=h[x],g=e.tri(m);for(let _=0;_<3;_++){let b=g[_],M=g[(_+1)%3],E=o(b),T=o(M);if(!E||!T)continue;let v=Wb(s,E,T);if(v>n)continue;let S=e.across(m,b,M);if(e.sharp(m,S)){v<d&&(d=v,f=[b,M]);for(let[P,R]of[[b,E],[M,T]]){let D=Math.hypot(s[0]-R[0],s[1]-R[1]);D<=n&&u.set(P,D)}}S>=0&&!c.has(S)&&a(S)===l&&(c.add(S),h.push(S))}}if(f){let x=km(e,f[0],f[1]),m=x&&Ac(x.map(E=>e.point(E)));if(m){let E=0;for(let S=0;S<x.length;S++){let P=x[S],R=x[(S+1)%x.length],{start:D,list:O}=e.t,V=An(he(e.point(P),m.center));for(let L=D[P];L<D[P+1];L++)if(e.has(O[L],R)){let B=e.normal(O[L]);Math.abs(xe(B,m.normal))<.7&&(E+=xe(B,V))}}let T=Math.abs(E)<x.length*.2?"circle":E<0?"hole":"round",v=T==="hole"&&$b(e,x,m,t.ray.origin);return v&&(x=v.ring,m=v.circle),{kind:"circle",form:T,point:m.center,normal:m.normal,r:m.r,sides:x.length,ring:x.map(S=>e.point(S))}}let g=null,_=1/0;for(let[E,T]of u)if(T<_){let v=e.sharpFrom(E);(v.length!==2||xe(An(he(e.point(E),e.point(v[0]))),An(he(e.point(v[1]),e.point(E))))<Bb)&&(_=T,g=E)}if(g!=null)return{kind:"corner",point:e.point(g)};let[b,M]=d<=Math.min(n,Hb)?qb(e,f[0],f[1]):[];if(b)return{kind:"edge",point:Yb(e.point(f[0]),e.point(f[1]),t.ray),a:b,b:M,dir:An(he(M,b)),length:ni(he(M,b))}}let p=zm(e,i.triangle);return p?{kind:"face",point:i.point,normal:p.normal}:{kind:"point",point:i.point}}var $i=i=>`${Math.abs(i)<.005?"0.00":i.toFixed(2)}\xA0mm`,Zb={hole:"Hole",round:"Round edge",circle:"Circle"},jb={corner:"corner",edge:"edge",face:"face",point:"point"},Xi=i=>i.name||(i.kind==="circle"?i.form==="hole"?"hole centre":"centre of the circle":jb[i.kind]);function Fu(i){if(i.name)return{text:i.name[0].toUpperCase()+i.name.slice(1),note:i.plane?"A flat plane through the centre.":""};if(i.kind==="circle"){let t=2*i.r*Math.cos(Math.PI/i.sides);return{text:`${Zb[i.form]}, ${$i(2*i.r)} across`,note:i.sides<24&&i.sides%2===0?`Drawn with ${i.sides} straight sides: ${$i(t)} between flats.`:""}}return i.kind==="edge"?{text:`Edge, ${$i(i.length)} long`,note:""}:{text:{corner:"Corner",face:"Flat face"}[i.kind]||"Point",note:""}}function Ou(i,t){let e=r=>({value:ni(he(t.point,i.point)),from:i.point,to:t.point,what:r}),n=null;if(i.side&&t.side&&i.axis===t.axis&&i.side!==t.side){let r=i.point.slice();r[i.axis]=t.point[i.axis],n={value:Math.abs(t.point[i.axis]-i.point[i.axis]),from:i.point,to:r,what:`Full ${["width","depth","height"][i.axis]}, ${i.side} to ${t.side}.`}}else if(i.kind==="face"&&t.kind==="face"){if(Math.abs(xe(i.normal,t.normal))<To)return{angle:Nm(xe(i.normal,t.normal)),text:`${(180-Nm(xe(i.normal,t.normal))).toFixed(1)}\xB0`,note:"Angle between the two faces.",from:i.point,to:t.point};let o=xe(he(t.point,i.point),i.normal);Math.abs(o)>.005&&(n={value:Math.abs(o),from:i.point,to:gs(i.point,i.normal,o),what:i.name||t.name?`From the ${Xi(i)} straight to the ${Xi(t)}.`:"Between the two faces, straight across."})}else if(i.kind==="face"||t.kind==="face"){let[r,o]=i.kind==="face"?[i,t]:[t,i],a=xe(he(o.point,r.point),r.normal);Math.abs(a)>.005&&(n={value:Math.abs(a),from:o.point,to:gs(o.point,r.normal,-a),what:`From the ${Xi(o)} straight to the ${Xi(r)}.`})}else if(i.kind==="edge"||t.kind==="edge"){let[r,o]=i.kind==="edge"?[i,t]:[t,i];if(o.kind!=="edge"||Math.abs(xe(r.dir,o.dir))>=To){let a=xe(he(o.point,r.a),r.dir),l=gs(r.a,r.dir,a),c=ni(he(o.point,l));c>.005&&a>=-1e-6&&a<=r.length+1e-6&&(n={value:c,from:o.point,to:l,what:o.kind==="edge"?"Between the two edges, straight across.":`From the ${Xi(o)} straight to the edge.`})}}if(!n&&i.kind==="circle"&&t.kind==="circle"&&Math.abs(xe(i.normal,t.normal))>To){let r=xe(he(t.point,i.point),i.normal),o=gs(t.point,i.normal,-r),a=ni(he(o,i.point));Math.abs(r)>.005&&a>.005&&(n={value:a,from:i.point,to:o,what:`Between the two centres, seen along the holes. They end ${$i(Math.abs(r))} apart in depth.`})}n||(n=e(i.kind==="circle"&&t.kind==="circle"?"Between the two centres.":i.kind===t.kind&&!i.name&&!t.name?`Between the two ${Xi(i)}s.`:`From the ${Xi(i)} to the ${Xi(t)}.`));let s=he(n.to,n.from).map(r=>Math.abs(r));return{...n,text:$i(n.value),note:n.what,axes:["X","Y","Z"].map((r,o)=>`${r} ${s[o].toFixed(2)}`)}}var Cc=["x","y","z"],Jb=Math.cos(Math.PI/6),Kb=Math.cos(.5*Math.PI/180),Qb=.02,dr=(i,t,e,n)=>{let s=i[e*3],r=i[e*3+1],o=i[e*3+2];for(let a=0;a<3;a++)n[a]=t[a]*s+t[4+a]*r+t[8+a]*o+t[12+a];return n},Rc={left:[0,0,"Left"],right:[0,1,"Right"],front:[1,0,"Front"],back:[1,1,"Back"],bottom:[2,0,"Bottom"],top:[2,1,"Top"]},tS=["middle, left to right","middle, front to back","middle of the height"];function Vm(i,t){let e=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0],s=[0,0,0],r=x=>{for(let m of i){let g=new Uint8Array(m.positions.length/3);for(let _ of m.index)g[_]||(g[_]=1,x(dr(m.positions,m.matrix,_,s)))}};if(r(x=>{for(let m=0;m<3;m++)x[m]<e[m]&&(e[m]=x[m]),x[m]>n[m]&&(n[m]=x[m])}),!(n[0]>=e[0]))return null;let o=e.map((x,m)=>(x+n[m])/2);if(t==="centre")return{kind:"exact",point:o,name:"centre"};if(t.startsWith("mid-")){let x=Cc.indexOf(t[4]);return{kind:"face",plane:!0,point:o,normal:Cc.map((m,g)=>+(g===x)),name:tS[x]}}let[a,l,c]=Rc[t],h=(l?n:e)[a],f=Math.max(.005,(n[a]-e[a])*1e-5),d=[1/0,1/0,1/0],u=[-1/0,-1/0,-1/0];r(x=>{if(Math.abs(x[a]-h)<=f)for(let m=0;m<3;m++)x[m]<d[m]&&(d[m]=x[m]),x[m]>u[m]&&(u[m]=x[m])});let p=d.map((x,m)=>(x+u[m])/2);return p[a]=h,{kind:"exact",side:t,axis:a,point:p,name:`${c.toLowerCase()}most point`.replace("frontmost","front").replace("backmost","back").replace("topmost","highest").replace("bottommost","lowest")}}var Gm=(i,t,e)=>(t[0]-i[0])*(e[1]-i[1])-(t[1]-i[1])*(e[0]-i[0]),fr=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]);function eS(i){let t=[...i].sort((n,s)=>n[0]-s[0]||n[1]-s[1]),e=n=>{let s=[];for(let r of n){for(;s.length>1&&Gm(s[s.length-2],s[s.length-1],r)<=0;)s.pop();s.push(r)}return s.pop(),s};return[...e(t),...e(t.reverse())]}function nS(i){let t=(o,a)=>({c:[(o[0]+a[0])/2,(o[1]+a[1])/2],r:fr(o,a)/2}),e=(o,a)=>fr(o.c,a)<=o.r*1.000000001+1e-9,n=(o,a,l)=>{let c=a[0]-o[0],h=a[1]-o[1],f=l[0]-o[0],d=l[1]-o[1],u=2*(c*d-h*f);if(Math.abs(u)<1e-12)return[t(o,a),t(o,l),t(a,l)].sort((m,g)=>g.r-m.r)[0];let p=(d*(c*c+h*h)-h*(f*f+d*d))/u,x=(c*(f*f+d*d)-f*(c*c+h*h))/u;return{c:[o[0]+p,o[1]+x],r:Math.hypot(p,x)}},s=i.map((o,a)=>[a*7919%1009,o]).sort((o,a)=>o[0]-a[0]).map(o=>o[1]),r={c:s[0],r:0};for(let o=1;o<s.length;o++)if(!e(r,s[o])){r={c:s[o],r:0};for(let a=0;a<o;a++)if(!e(r,s[a])){r=t(s[o],s[a]);for(let l=0;l<a;l++)e(r,s[l])||(r=n(s[o],s[a],s[l]))}}return r}var iS=(i,t,e)=>{let n=e[0]-t[0],s=e[1]-t[1],r=n*n+s*s,o=r?Math.max(0,Math.min(1,((i[0]-t[0])*n+(i[1]-t[1])*s)/r)):0;return Math.hypot(i[0]-t[0]-o*n,i[1]-t[1]-o*s)};function ku(i,t){let e=1/0,n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let o=t[s],a=t[r];e=Math.min(e,iS(i,o,a)),o[1]>i[1]!=a[1]>i[1]&&i[0]<(a[0]-o[0])*(i[1]-o[1])/(a[1]-o[1])+o[0]&&(n=!n)}return n?e:-e}function sS(i,t,e){let n=e[0]-t[0],s=e[1]-t[1],r=Math.min(n,s),o=Math.max(.002,Math.max(n,s)/2e4);if(!(r>0))return{c:t,r:0};let a=(f,d,u)=>{let p=ku([f,d],i);return{c:[f,d],s:u,d:p,most:p+u*Math.SQRT2}},l=a((t[0]+e[0])/2,(t[1]+e[1])/2,0),c=[],h=r/2;for(let f=t[0]+h;f<e[0]+h;f+=r)for(let d=t[1]+h;d<e[1]+h;d+=r)c.push(a(f,d,h));for(let f=0;c.length&&f<1500;f++){let d=0;for(let x=1;x<c.length;x++)c[x].most>c[d].most&&(d=x);let u=c[d];if(c[d]=c[c.length-1],c.pop(),u.d>l.d&&(l=u),u.most-l.d<=o)break;let p=u.s/2;for(let[x,m]of[[-p,-p],[p,-p],[-p,p],[p,p]]){let g=a(u.c[0]+x,u.c[1]+m,p);g.d>l.d&&(l=g),g.most-l.d>o&&c.push(g)}}return{c:l.c,r:Math.max(0,l.d)}}function rS(i){let t=[1/0,1/0],e=[-1/0,-1/0],n=0,s=0;i.forEach((h,f)=>{let d=i[(f+1)%i.length];n+=fr(h,d),s+=(h[0]*d[1]-d[0]*h[1])/2;for(let u=0;u<2;u++)t[u]=Math.min(t[u],h[u]),e[u]=Math.max(e[u],h[u])});let r=eS(i),o=0,a=1/0;for(let h=0;h<r.length;h++){let f=r[h],d=r[(h+1)%r.length],u=fr(f,d)||1,p=0;for(let x of r){let m=fr(f,x);m>o&&(o=m);let g=Math.abs(Gm(f,d,x))/u;g>p&&(p=g)}p<a&&(a=p)}let l=nS(r),c=sS(i,t,e);return{widest:o,narrowest:a,out:l,in:c,length:n,area:Math.abs(s),round:i.length>=8&&l.r-c.r<Qb*l.r}}function oS(i,t,e){let{positions:n,index:s,matrix:r}=i,o=Cc.indexOf(t),[a,l]=[0,1,2].filter(T=>T!==o),c=n.length/3,h=new Float64Array(c),f=1/0,d=-1/0;for(let T=0;T<c;T++){let v=r[o]*n[T*3]+r[4+o]*n[T*3+1]+r[8+o]*n[T*3+2]+r[12+o];h[T]=v,v<f&&(f=v),v>d&&(d=v)}let u=Math.min(.01,(d-f)/1e3);e=Math.max(f+u,Math.min(d-u,e));let p=new Map,x=new Map,m=[0,0,0],g=[0,0,0],_=(T,v)=>{T>v&&([T,v]=[v,T]);let S=T*c+v;if(!x.has(S)){dr(n,r,T,m),dr(n,r,v,g);let P=(e-h[T])/(h[v]-h[T]);x.set(S,[m[a]+P*(g[a]-m[a]),m[l]+P*(g[l]-m[l])])}return S};for(let T=0;T<s.length;T+=3){let v=s[T],S=s[T+1],P=s[T+2],R=h[v]>=e,D=h[S]>=e,O=h[P]>=e;if(R===D&&D===O)continue;let V=[];R!==D&&V.push(_(v,S)),D!==O&&V.push(_(S,P)),O!==R&&V.push(_(P,v));for(let[L,B]of[V,[V[1],V[0]]]){let X=p.get(L);X?X.push(B):p.set(L,[B])}}let b=[],M=new Set,E=0;for(let T of p.keys()){if(M.has(T))continue;let v=[T];M.add(T);for(let P=T;;){let R=p.get(P).find(D=>!M.has(D));if(R===void 0)break;M.add(R),v.push(R),P=R}if(v.length<3||!p.get(v[v.length-1]).includes(T)){E++;continue}let S=v.map(P=>x.get(P)).filter((P,R,D)=>fr(P,D[(R+1)%D.length])>1e-6);S.length>2&&b.push(S)}return{at:e,lo:f,hi:d,loops:b,broken:E}}function Wm(i,t){let e=Cc.indexOf(t),n=[0,1,2].filter(p=>p!==e),s=oS(i,t,i.point[e]),r=n.map(p=>i.point[p]),o=null,a=1/0;for(let p of s.loops){let x=Math.abs(ku(r,p));x<a&&(a=x,o=p)}if(!o)return null;let l=s.loops.filter(p=>p!==o&&ku(o[0],p)>0).length%2===1,c=rS(o),h=([p,x])=>{let m=[0,0,0];return m[e]=s.at,m[n[0]]=p,m[n[1]]=x,m},f=l?c.in:c.out,d=c.round?Ac(o.map(h))?.r??f.r:f.r,u=Array.from({length:72},(p,x)=>h([f.c[0]+f.r*Math.cos(x*Math.PI/36),f.c[1]+f.r*Math.sin(x*Math.PI/36)]));return{...c,axis:t,hole:l,main:2*d,at:s.at,above:s.at-s.lo,loop:o.map(h),ring:u,centre:h(f.c)}}function Xm(i){let{positions:t,index:e,matrix:n}=i,s=[0,0,0],r=[0,0,0],o=[0,0,0];return(a,l)=>{dr(t,n,e[a*3],s),dr(t,n,e[a*3+1],r),dr(t,n,e[a*3+2],o);let c=r[0]-s[0],h=r[1]-s[1],f=r[2]-s[2],d=o[0]-s[0],u=o[1]-s[1],p=o[2]-s[2];return l[0]=h*p-f*u,l[1]=f*d-c*p,l[2]=c*u-h*d,Math.hypot(l[0],l[1],l[2])}}function $m(i,t=!!i.flat){let e=i.index,{start:n,list:s}=Ao(i.positions,e),r=Xm(i),o=new Uint8Array(e.length/3),a=[i.triangle],l=[0,0,0],c=[0,0,0],h=[0,0,0];o[i.triangle]=1;let f=0,d=r(i.triangle,l)||1;for(let u=0;u<a.length;u++){let p=a[u],x=r(p,c)||1;f+=x/2;for(let m=0;m<3;m++){let g=e[p*3+m],_=e[p*3+(m+1)%3];for(let b=n[g];b<n[g+1];b++){let M=s[b];if(o[M]||M===p||e[M*3]!==_&&e[M*3+1]!==_&&e[M*3+2]!==_)continue;let E=r(M,h),T=t?(h[0]*l[0]+h[1]*l[1]+h[2]*l[2])/(E*d):(h[0]*c[0]+h[1]*c[1]+h[2]*c[2])/(E*x);(E<1e-9||T>=(t?Kb:Jb))&&(o[M]=1,a.push(M))}}}return{area:f,flat:t,tris:Uint32Array.from(a)}}function qm(i){let t=Xm(i),e=[0,0,0],n=0;for(let s=0;s<i.index.length/3;s++)n+=t(s,e);return n/2}var Co=i=>`${i<100?i.toFixed(2):Math.round(i).toLocaleString("en")}\xA0mm\xB2`,Ym=20,Zm=112,aS="http://www.w3.org/2000/svg",xs=(i,t)=>{let e=document.createElementNS(aS,i);for(let[n,s]of Object.entries(t))e.setAttribute(n,s);return e},qi=Si()?"Tap":"Click",Ic=class{constructor(t){this.ctx=t,this.on=!1,this.mode="distance",this.axis="z",this.list=[],this.past=[],this.sel=this.target=null,this.picking=!1,this.first=null,this.layer=y("div",{id:"measure",hidden:!0}),this.lines=xs("svg",{"aria-hidden":"true"}),this.layer.append(this.lines),this.panel=y("div",{id:"mpanel",role:"region","aria-label":"Measure",hidden:!0}),rt("#stageWrap").append(this.layer,this.panel)}toggle(t=!this.on){if(t!==this.on){if(this.on=t,t?this.ctx.before():this.reset(),document.body.classList.toggle("measuring",t),this.layer.hidden=this.panel.hidden=!t,this.show(),t){let e=this.ctx.view(),n=e.solids();n.length&&("autoCam"in e&&(e.autoCam=!1),this.ctx.stage.makeRoom(this.panel,n.reduce((s,r)=>s.union(r.box),n[0].box.clone())))}this.ctx.changed()}}reset(){this.list=[],this.past=[],this.first=this.sel=this.target=null,this.picking=!1,this.ctx.stage.lens=null,this.lensEl?.remove(),this.lensEl=null,this.rebuild()}clear(){this.reset(),this.show()}back(){this.picking?(this.picking=!1,this.show()):this.first?this.undo():this.list.length?this.wipe():this.toggle(!1)}at(t,e,n=!0){let s=this.ctx.stage,r=s.host.getBoundingClientRect(),o=this.ctx.view(),a=(f,d)=>{let u=o?.pickPoint({x:f/r.width*2-1,y:1-d/r.height*2});return u&&{hit:u,s:Hm(u,{project:p=>s.project(p),tap:[t-r.left,e-r.top],ray:s.ray(t-r.left,e-r.top)})}},l=performance.now(),c=a(t-r.left,e-r.top),h=Math.min(8,Math.floor(150/(performance.now()-l+.1)));if(n&&(!c||c.s.kind==="point"||c.s.kind==="face"))for(let f=0;f<h;f++){let d=[0,4,2,6,1,5,3,7][f]*Math.PI/4,u=a(t-r.left+16*Math.cos(d),e-r.top+16*Math.sin(d));if(u&&(!c||u.hit.distance<c.hit.distance-.5)&&u.s.kind==="circle"){c=u;break}}return c&&{...c.s,plate:c.hit.plate}}raw(t,e){let n=this.ctx.stage,s=n.host.getBoundingClientRect();return this.ctx.view()?.pickPoint({x:(t-s.left)/s.width*2-1,y:1-(e-s.top)/s.height*2})}tap(t,e){this.tapped=performance.now();let n=this.raw(t,e),s=this.mode==="distance"?this.at(t,e):n;if(!s){this.show(`Nothing there: ${qi.toLowerCase()} on the model.`);return}if(n&&(this.target=n.object),this.mode==="distance"){this.add(s);return}let r=this.mode==="across"?this.cut(n):this.area(n);if(!r){this.show("The surface is not closed there, so there is no outline to size.");return}let o=this.mode==="area"&&this.list.find(a=>a.type==="area"&&a.hit.object===n.object&&a.tris.includes(n.triangle));this.save(),this.list=o?this.list.filter(a=>a!==o):[...this.list,r].slice(-Ym),this.sel=null,this.rebuild(),this.show()}add(t){if(this.first&&Math.hypot(...t.point.map((e,n)=>e-this.first.point[n]))<1e-6){this.show("That is the same place: pick another one.");return}if(this.save(),this.sel=null,!this.first)this.first=t;else if(t.plate!==this.first.plate){this.first=t,this.rebuild(),this.show("Those are on two plates: measure on one plate.");return}else this.list=[...this.list,{type:"distance",a:this.first,b:t,res:Ou(this.first,t)}].slice(-Ym),this.first=null,this.picking=!1;this.rebuild(),this.show()}cut(t,e=this.axis){let n=Wm(t,e);if(!n)return null;let s={x:"from the left",y:"from the front",z:"up"}[e],r=$i(n.main);return{type:"across",axis:e,hit:t,a:{kind:"point",point:t.point,plate:t.plate},cut:n,res:{text:n.round?`${n.hole?"Round opening":"Circle"}, ${r} across`:`${r} ${n.hole?"opening":"across"}`,short:r,note:`${n.round?"Cut":n.hole?"The largest circle that fits inside, cut":"The smallest circle around it, cut"} ${$i(n.above)} ${s}.`,axes:[...n.round?[]:[n.hole?`Circle around ${(2*n.out.r).toFixed(2)}`:`Circle inside ${(2*n.in.r).toFixed(2)}`,`Widest ${n.widest.toFixed(2)}`,`Narrowest ${n.narrowest.toFixed(2)}`],`All round ${n.length.toFixed(1)}`,`Area ${Co(n.area)}`]}}}area(t){let e=$m(t,Bm(t));return{type:"area",hit:t,a:{kind:"point",point:t.point,plate:t.plate},tris:e.tris,value:e.area,res:{text:`${e.flat?"Flat face":"Curved surface"}, ${Co(e.area)}`,short:Co(e.area),note:`Whole surface of this object: ${Co(qm(t))}.`}}}hover(t,e){let n=this.mode==="distance"&&this.at(t,e,!1);return n&&n.kind!=="point"?Fu(n).text:null}save(){this.key=this.ctx.view().poseKey,this.past.push({first:this.first,list:this.list.map(({type:t,a:e,b:n,res:s,axis:r,hit:o,cut:a,tris:l,value:c})=>({type:t,a:e,b:n,res:s,axis:r,hit:o,cut:a,tris:l,value:c}))}),this.past=this.past.slice(-50)}undo(){let t=this.past.pop();t&&(this.first=t.first,this.list=t.list,this.sel=null,this.first&&this.mode!=="distance"&&(this.mode="distance"),this.rebuild(),this.show())}remove(t){this.save(),this.list=this.list.filter(e=>e!==t),this.sel=null,this.rebuild(),this.show()}wipe(){this.save(),this.list=[],this.first=this.sel=null,this.rebuild(),this.show()}setMode(t){this.mode=t,this.first=this.sel=null,this.picking=!1,this.rebuild(),this.show()}setAxis(t){this.axis=t;let e=this.shown();if(e){let n=this.cut(e.hit,t);if(!n){this.show("No closed outline that way.");return}this.save(),this.list=this.list.map(s=>s===e?n:s),this.sel=null,this.rebuild()}this.show()}scope(){let t=this.ctx.view().solids(),e=t.filter(n=>n.mesh===this.target);return e.length?e:new Set(t.map(n=>n.plate)).size===1?t:null}exact(t){let e=this.scope();if(!e){this.show(`${qi} the object first: there are several plates.`);return}let n=Vm(e,t);n&&this.add({...n,plate:this.target?e[0].mesh.userData.plate:this.first?.plate??e[0].mesh.userData.plate})}shown(){let t=this.list.filter(e=>e.type===this.mode);return this.sel&&this.list.includes(this.sel)?this.sel:t[t.length-1]}show(t=""){if(!this.on){this.panel.replaceChildren();return}let e=this.shown(),n=this.first&&Fu(this.first),s=this.mode==="area"&&!this.sel?this.list.filter(u=>u.type==="area"):[],r={distance:[`${qi} two points`,"Corners, edges and round holes are found for you."],across:[`${qi} where to measure across`,"Cuts the model there and sizes its outline, round or not."],area:[`${qi} a face`,`${qi} more faces to add them up.`]}[this.mode],o=n?n.text:s.length>1?`${s.length} faces, ${Co(s.reduce((u,p)=>u+p.value,0))} together`:e?e.res.text:r[0],a=t||(n?[n.note,`${qi} a second point.`].filter(Boolean).join(" "):s.length>1?`Last one: ${e.res.short}. ${qi} a face again to leave it out.`:e?e.res.note:r[1]),l=y("div",{class:"msay",role:"status"},y("b",{},o),y("span",{class:t?"warnc":"muted"},a)),c=!n&&!t&&s.length<2&&e?.res.axes?y("div",{class:"maxes"},e.res.axes.map(u=>y("span",{},u))):null,h=(u,p,x={})=>y("button",{class:"btn small",type:"button",onclick:p,...x},u),f=(u,p,x,m)=>y("div",{class:"seg",role:"group","aria-label":u},p.map(([g,_,b])=>y("button",{type:"button","aria-pressed":String(x===g),"data-m":g,...b?Kt(b):{},onclick:()=>m(g)},_))),d=h("Undo",()=>this.undo(),{disabled:!this.past.length,"data-m":"undo"});this.panel.replaceChildren(y("div",{class:"mtop"},l,y("button",{class:"icon-b",type:"button",...Kt("Stop measuring","Esc"),onclick:()=>this.toggle(!1)},bt("close"))),...c?[c]:[],...this.picking?[this.picker(h,d)]:[f("What to measure",[["distance","Distance"],["across","Across"],["area","Area"]],this.mode,u=>this.setMode(u)),y("div",{class:"mbtns"},this.mode==="distance"?h("Exact point",()=>{this.picking=!0,this.show()},{"data-m":"exact"}):null,this.mode==="across"?f("Cut across",[["x","X","Cut across the width"],["y","Y","Cut across the depth"],["z","Z","Cut level, as printed"]],e?.axis||this.axis,u=>this.setAxis(u)):null,d,this.sel?h("Remove",()=>this.remove(this.sel)):this.first||this.list.length?h("Clear",()=>this.wipe()):null)])}picker(t,e){let n=(s,r,o,a)=>[y("span",{class:"muted"},s),...[[o,Rc[o][2]],[`mid-${s.toLowerCase()}`,"Middle",r],[a,Rc[a][2]]].map(([l,c,h])=>t(c,()=>this.exact(l),{"data-m":l,...h?Kt(h):{}}))];return y("div",{class:"mpick"},...n("X","Middle, left to right","left","right"),...n("Y","Middle, front to back","front","back"),...n("Z","Middle of the height","bottom","top"),y("div",{class:"mbtns"},t("Centre",()=>this.exact("centre"),{"data-m":"centre"}),e,t("Done",()=>{this.picking=!1,this.show()})))}rebuild(){for(let e of[...this.layer.children])e!==this.lines&&e!==this.lensEl&&e.remove();this.lines.replaceChildren(),this.marks=[];for(let e of this.fills||[])_o(e);this.fills=this.list.filter(e=>e.type==="area").map(e=>this.fill(e));let t=[...this.list.flatMap(e=>e.b?[[e,"a"],[e,"b"]]:[[e,"a"]]),...this.first?[[this,"first"]]:[]];for(let[e,n]of t){let s=y("div",{class:"mpoint","data-kind":e[n].kind});this.layer.append(s),this.bindDrag(s,e,n);let r=e[n].ring?xs("path",{class:"mring"}):e[n].kind==="edge"?xs("path",{class:"mring"}):null;r&&this.lines.append(r),this.marks.push({e:s,m:e,k:n,ring:r})}for(let e of this.list)e.line=xs("path",{class:"mline"}),this.lines.append(e.line),e.cut&&(e.loop=xs("path",{class:"mring"}),this.lines.append(e.loop),e.line.setAttribute("class","mtail")),e.label=y("button",{class:"mlabel",type:"button","aria-pressed":String(e===this.sel),onclick:()=>{performance.now()-(this.tapped||0)<400||(this.sel=this.sel===e?null:e,this.sel&&(this.mode=e.type),this.first=null,this.picking=!1,this.rebuild(),this.show())}},e.res.short||e.res.text),this.layer.append(e.label);this.ctx.stage.request()}fill(t){let e=t.hit.index,n=new Uint32Array(t.tris.length*3);return t.tris.forEach((s,r)=>{for(let o=0;o<3;o++)n[r*3+o]=e[s*3+o]}),ql(t.hit.object,n,Yl(Yt("measured",15777866)))}draw(){if(!this.on)return;if((this.first||this.list.length||this.past.length)&&this.key!==this.ctx.view()?.poseKey){this.clear();return}let t=this.ctx.stage,e=a=>t.project(a),n=(a,l)=>{a.style.visibility=l?"":"hidden",l&&(a.style.transform=`translate(${l[0].toFixed(1)}px, ${l[1].toFixed(1)}px)`)},s=(a,l)=>{let c=a.map(e);return c.every(Boolean)?"M"+c.map(h=>`${h[0].toFixed(1)} ${h[1].toFixed(1)}`).join("L")+(l?"Z":""):""};for(let{e:a,m:l,k:c,ring:h}of this.marks||[])n(a,e(l[c].point)),h&&h.setAttribute("d",l[c].ring?s(l[c].ring,!0):s([l[c].a,l[c].b]));let r=t.host.clientWidth,o=t.host.clientHeight;for(let a of this.list){if(a.type!=="distance"){a.cut&&(a.loop.setAttribute("d",s(a.cut.loop,!0)),a.line.setAttribute("d",a.cut.round?"":s(a.cut.ring,!0)));let x=e(a.cut?a.cut.centre:a.a.point);n(a.label,x&&[Math.max(48,Math.min(r-48,x[0])),Math.max(16,Math.min(o-16,x[1]-(a.cut?0:42)))]);continue}let l=e(a.res.from),c=e(a.res.to),h=e(a.a.point),f=e(a.b.point),d=(x,m)=>x&&m&&Math.hypot(x[0]-m[0],x[1]-m[1])>2?`M${x[0].toFixed(1)} ${x[1].toFixed(1)}L${m[0].toFixed(1)} ${m[1].toFixed(1)}`:"";a.line.setAttribute("d",l&&c?`M${l[0].toFixed(1)} ${l[1].toFixed(1)}L${c[0].toFixed(1)} ${c[1].toFixed(1)}`:""),a.tail||(a.tail=xs("path",{class:"mtail"})),a.tail.isConnected||this.lines.append(a.tail);let u=[h,f].filter(Boolean),p=u.filter(x=>l&&c&&Math.min(Math.hypot(x[0]-l[0],x[1]-l[1]),Math.hypot(x[0]-c[0],x[1]-c[1]))>2);a.tail.setAttribute("d",p.map(x=>d(x,c)).join("")),n(a.label,l&&c?[Math.max(40,Math.min(r-40,(l[0]+c[0])/2)),Math.max(16,Math.min(o-16,(l[1]+c[1])/2))]:null)}}bindDrag(t,e,n){let s=null,r=null,o=0,a=!1,l=0,c=0,h=()=>{if(o=0,!r)return;let d=e.type&&e.type!=="distance"&&this.raw(...r);if(d&&d.plate===e.a.plate){let p=e.type==="across"?this.cut(d,e.axis):this.area(d);if(p){if(Object.assign(e,p),e.label.textContent=e.res.short,e.type==="area"){let x=this.list.filter(m=>m.type==="area").indexOf(e);_o(this.fills[x]),this.fills[x]=this.fill(e)}this.show()}}let u=!e.type||e.type==="distance"?this.at(...r):null;if(u&&u.plate===e[n].plate){e[n]=u,e!==this&&(e.res=Ou(e.a,e.b),e.label.textContent=e.res.text);let p=this.marks.find(m=>m.e===t),x=u.ring||u.kind==="edge";x&&!p.ring?(p.ring=xs("path",{class:"mring"}),this.lines.append(p.ring)):!x&&p.ring&&(p.ring.remove(),p.ring=null),this.show()}this.ctx.stage.request()};t.addEventListener("pointerdown",d=>{d.preventDefault(),d.stopPropagation(),s=d.pointerId,t.setPointerCapture(s),a=!1,l=d.clientX,c=d.clientY}),t.addEventListener("pointermove",d=>{d.pointerId!==s||!a&&Math.hypot(d.clientX-l,d.clientY-c)<5||(a||this.save(),a=!0,r=[d.clientX,d.clientY],d.pointerType!=="mouse"&&this.lens(d.clientX,d.clientY),o||(o=requestAnimationFrame(h)))});let f=d=>{d.pointerId===s&&(s=null,this.lens(null),!a&&d.type==="pointerup"&&this.tap(d.clientX,d.clientY))};t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f)}lens(t,e){let n=this.ctx.stage;if(t==null){n.lens=null,this.lensEl?.remove(),this.lensEl=null,n.request();return}let s=n.host.getBoundingClientRect(),r=t-s.left>s.width/2?8:s.width-Zm-8;this.lensEl||(this.lensEl=y("div",{class:"mlens","aria-hidden":"true"}),this.layer.append(this.lensEl)),this.lensEl.style.transform=`translate(${r}px, 8px)`,n.lens={x:t-s.left,y:e-s.top,left:r,top:8,size:Zm,zoom:3}}paint(t,e){if(!this.on)return;let n=getComputedStyle(this.panel),s=n.color,r=n.backgroundColor,o=a=>this.ctx.stage.project(a)?.map(l=>l*e);t.strokeStyle=s,t.lineWidth=2*e,t.font=`500 ${13*e}px ${n.fontFamily}`,t.textAlign="center",t.textBaseline="middle";for(let a of this.list){let l=a.type==="distance",c=(l?[a.res.from,a.res.to]:a.cut?a.cut.loop:[a.a.point]).map(o);if(!c.every(Boolean))continue;t.beginPath(),c.forEach((x,m)=>m?t.lineTo(...x):t.moveTo(...x)),a.cut&&t.closePath(),t.stroke();let h=l?c[0].map((x,m)=>(x+c[1][m])/2):o(a.cut?a.cut.centre:a.a.point),f=a.res.short||a.res.text;if(!h)continue;let[d,u]=h,p=t.measureText(f).width+12*e;t.fillStyle=r,t.fillRect(d-p/2,u-11*e,p,22*e),t.fillStyle=s,t.fillText(f,d,u)}}};var Ro=45,Io=.8,Jm=4,lS=.5,cS=10,hS=1e6,Gu=.3,uS=.05,dS=.5,Km=2e4,fS=i=>i*Math.PI/180,zu=class{constructor(t,e){let n=e.length/3,s=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let u=0;u<t.length;u++){let p=u%3;t[u]<s[p]&&(s[p]=t[u]),t[u]>r[p]&&(r[p]=t[u])}let o=s.map((u,p)=>1023/(3*(r[p]-u)||1)),a=u=>(u=(u|u<<16)&50331903,u=(u|u<<8)&50393103,u=(u|u<<4)&51130563,(u|u<<2)&153391689),l=new Uint32Array(n);for(let u=0;u<n;u++){let p=0;for(let x=0;x<3;x++)p|=a(Math.min(1023,Math.max(0,(t[e[u*3]*3+x]+t[e[u*3+1]*3+x]+t[e[u*3+2]*3+x]-3*s[x])*o[x]))|0)<<x;l[u]=p}let c=new Uint32Array(n),h=new Uint32Array(n);for(let u=0;u<n;u++)c[u]=u;for(let u=0;u<30;u+=10){let p=new Uint32Array(1025);for(let x=0;x<n;x++)p[(l[x]>>>u&1023)+1]++;for(let x=0;x<1024;x++)p[x+1]+=p[x];for(let x=0;x<n;x++)h[p[l[c[x]]>>>u&1023]++]=c[x];[c,h]=[h,c]}let f=1;for(;f*4<n;)f*=2;let d=new Float32Array(f*12);for(let u=f*2-1;u>0;u--){let p=u*6;for(let x=0;x<3;x++)d[p+x]=1/0,d[p+3+x]=-1/0;if(u>=f)for(let x=(u-f)*4,m=Math.min(n,x+4);x<m;x++)for(let g=0;g<3;g++)for(let _=0;_<3;_++){let b=t[e[c[x]*3+g]*3+_];b<d[p+_]&&(d[p+_]=b),b>d[p+3+_]&&(d[p+3+_]=b)}else for(let x=0;x<3;x++)d[p+x]=Math.min(d[2*p+x],d[2*p+6+x]),d[p+3+x]=Math.max(d[2*p+3+x],d[2*p+9+x])}Object.assign(this,{P:t,idx:e,n,order:c,leaves:f,box:d,stack:new Int32Array(64),t:0})}cast(t,e,n,s,r,o,a,l=-1){let{P:c,idx:h,n:f,order:d,leaves:u,box:p,stack:x}=this,m=1e-4,g=Math.min(t,t+s*a)-m,_=Math.max(t,t+s*a)+m,b=Math.min(e,e+r*a)-m,M=Math.max(e,e+r*a)+m,E=Math.min(n,n+o*a)-m,T=Math.max(n,n+o*a)+m,v=0,S=-1;for(x[v++]=1,this.t=a;v;){let P=x[--v],R=P*6;if(!(p[R]>_||p[R+3]<g||p[R+1]>M||p[R+4]<b||p[R+2]>T||p[R+5]<E)){if(P<u){x[v++]=2*P,x[v++]=2*P+1;continue}for(let D=(P-u)*4,O=Math.min(f,D+4);D<O;D++){let V=d[D];if(V===l)continue;let L=h[V*3]*3,B=h[V*3+1]*3,X=h[V*3+2]*3,z=c[B]-c[L],et=c[B+1]-c[L+1],$=c[B+2]-c[L+2],Q=c[X]-c[L],nt=c[X+1]-c[L+1],Mt=c[X+2]-c[L+2],Ft=r*Mt-o*nt,Z=o*Q-s*Mt,mt=s*nt-r*Q,vt=z*Ft+et*Z+$*mt;if(Math.abs(vt)<1e-14)continue;let Ct=t-c[L],pt=e-c[L+1],Pt=n-c[L+2],ve=(Ct*Ft+pt*Z+Pt*mt)/vt;if(ve<-1e-6||ve>1+1e-6)continue;let Lt=pt*$-Pt*et,ie=Pt*z-Ct*$,ae=Ct*et-pt*z,jt=(s*Lt+r*ie+o*ae)/vt;if(jt<-1e-6||ve+jt>1+1e-6)continue;let Te=(Q*Lt+nt*ie+Mt*ae)/vt;Te>.001&&Te<this.t&&(this.t=Te,S=V)}}}return S}},Hu=class{constructor(t){let e=t.positions,n=t.matrix,s=this.P=new Float32Array(e.length),r=this.idx=t.index;for(let a=0;a<e.length;a+=3)for(let l=0;l<3;l++)s[a+l]=n[l]*e[a]+n[4+l]*e[a+1]+n[8+l]*e[a+2];this.n=r.length/3,this.top=Ao(e,r),this.results=new Map,this.nrm=[0,0,0];let o=0;for(let a=0;a<r.length;a+=3){let l=r[a]*3,c=r[a+1]*3,h=r[a+2]*3;o+=s[l]*(s[c+1]*s[h+2]-s[c+2]*s[h+1])-s[l+1]*(s[c]*s[h+2]-s[c+2]*s[h])+s[l+2]*(s[c]*s[h+1]-s[c+1]*s[h])}this.out=o<0?-1:1,this.lo=[1/0,1/0,1/0],this.hi=[-1/0,-1/0,-1/0];for(let a=0;a<s.length;a++){let l=a%3;s[a]<this.lo[l]&&(this.lo[l]=s[a]),s[a]>this.hi[l]&&(this.hi[l]=s[a])}}get tree(){return this.tree_||(this.tree_=new zu(this.P,this.idx))}face(t){let{P:e,idx:n,nrm:s}=this,r=n[t*3]*3,o=n[t*3+1]*3,a=n[t*3+2]*3,l=e[o]-e[r],c=e[o+1]-e[r+1],h=e[o+2]-e[r+2],f=e[a]-e[r],d=e[a+1]-e[r+1],u=e[a+2]-e[r+2],p=c*u-h*d,x=h*f-l*u,m=l*d-c*f,g=Math.sqrt(p*p+x*x+m*m),_=this.out/(g||1);return s[0]=p*_,s[1]=x*_,s[2]=m*_,g/2}zOf(t,e){return this.P[this.idx[t*3+e]*3+2]}high(t){return Math.max(this.zOf(t,0),this.zOf(t,1),this.zOf(t,2))}across(t,e,n){let{start:s,list:r}=this.top,o=this.idx;for(let a=s[e];a<s[e+1];a++){let l=r[a]*3;if(r[a]!==t&&(o[l]===n||o[l+1]===n||o[l+2]===n))return r[a]}return-1}*spots(t,e){let{P:n,idx:s}=this,r=s[t*3]*3,o=s[t*3+1]*3,a=s[t*3+2]*3;for(let l=0;l<e;l++)for(let c=0;c<e-l;c++)for(let h=0;h<(c<e-l-1?2:1);h++){let f=(l+(h?2:1)/3)/e,d=(c+(h?2:1)/3)/e,u=1-f-d;yield[n[r]*u+n[o]*f+n[a]*d,n[r+1]*u+n[o+1]*f+n[a+1]*d,n[r+2]*u+n[o+2]*f+n[a+2]*d]}}groups(t,e=null){let n=new Int32Array(this.n),s=Int32Array.from(t,(c,h)=>h),r=this.idx,o=[];t.forEach((c,h)=>{n[c]=h+1});let a=c=>{for(;s[c]!==c;)s[c]=s[s[c]],c=s[c];return c};t.forEach((c,h)=>{for(let f=0;f<3;f++){let d=r[c*3+f],u=r[c*3+(f+1)%3],p=this.across(c,d,u);p>=0&&n[p]?s[a(h)]=a(n[p]-1):o.push([h,d,u,p])}e&&n[e[h]]&&(s[a(h)]=a(n[e[h]]-1))});let l=new Map;t.forEach((c,h)=>{let f=a(h);l.has(f)||l.set(f,{tris:[],rim:[]}),l.get(f).tris.push(c)});for(let[c,h,f,d]of o)l.get(a(c)).rim.push([h,f,d]);return[...l.values()]}describe(t){let e=0,n=[0,0,0],s=[0,0,0],{P:r,idx:o}=this,a=(d,u)=>(r[o[d*3]*3+u]+r[o[d*3+1]*3+u]+r[o[d*3+2]*3+u])/3;for(let d of t.tris){let u=this.face(d);e+=u;for(let p=0;p<3;p++)n[p]+=a(d,p)*u,s[p]+=this.nrm[p]*u}for(let d=0;d<3;d++)n[d]/=e||1,s[d]/=e||1;let l=1/0,c=n,h=0,f=t.tris[0];for(let d of t.tris){let u=[a(d,0),a(d,1),a(d,2)],p=Math.hypot(u[0]-n[0],u[1]-n[1],u[2]-n[2]);p<l&&(l=p,c=u,f=d);for(let x=0;x<3;x++){let m=o[d*3+x]*3;h=Math.max(h,Math.hypot(r[m]-n[0],r[m+1]-n[1],r[m+2]-n[2]))}}if(Math.hypot(...s)<.3){this.face(f);for(let d=0;d<3;d++)s[d]=this.nrm[d]}return{tris:Uint32Array.from(t.tris),area:e,at:c,normal:s,r:h}}width(t,e){let n=0;for(let[s,r]of t.rim)n+=Math.hypot(this.P[s*3]-this.P[r*3],this.P[s*3+1]-this.P[r*3+1],this.P[s*3+2]-this.P[r*3+2]);return n?2*e/n:1/0}bridged(t,e){let{P:n,idx:s}=this,r=[];if(t.rim.length>2e4)return!1;for(let[f,d,u]of t.rim){let p=!1;if(u>=0){let x=[0,1,2].map(T=>s[u*3+T]).find(T=>T!==f&&T!==d),m=f*3,g=d*3,_=x*3,b=[n[g]-n[m],n[g+1]-n[m+1],n[g+2]-n[m+2]],M=[n[_]-n[m],n[_+1]-n[m+1],n[_+2]-n[m+2]],E=b[0]**2+b[1]**2+b[2]**2||1;p=M[2]-b[2]*(b[0]*M[0]+b[1]*M[1]+b[2]*M[2])/E<-.001||this.high(u)<=e+Gu}r.push([n[f*3],n[f*3+1],n[d*3],n[d*3+1],p])}if(r.filter(f=>f[4]).length<2)return!1;let o=0,a=t.tris.map(f=>o+=this.face(f)),l=120,c=0,h=0;for(let f=0;f<l;f++){for(;h<a.length-1&&a[h]<(f+.5)/l*o;)h++;let d=(f+1)*.7548777%1,u=(f+1)*.5698403%1;d+u>1&&(d=1-d,u=1-u);let p=s[t.tris[h]*3]*3,x=s[t.tris[h]*3+1]*3,m=s[t.tris[h]*3+2]*3,g=n[p]+d*(n[x]-n[p])+u*(n[m]-n[p]),_=n[p+1]+d*(n[x+1]-n[p+1])+u*(n[m+1]-n[p+1]);for(let b=0;b<8;b++){let M=Math.cos(b*Math.PI/8+.001),E=Math.sin(b*Math.PI/8+.001),T=1/0,v=1/0,S=!1,P=!1;for(let[R,D,O,V,L]of r){let B=O-R,X=V-D,z=B*E-X*M;if(Math.abs(z)<1e-12)continue;let et=((g-R)*E-(_-D)*M)/z;if(et<0||et>1)continue;let $=((g-R)*X-(_-D)*B)/z;$>=0?$<T&&(T=$,S=L):-$<v&&(v=-$,P=L)}if(S&&P&&T+v<=cS){c++;break}}}return c>=.9*l}};function*jm(i,t,e,n){let s=-Math.sin(fS(Math.min(89,t+dS))),r=[],o=new Map,a=0;for(let h=0;h<i.n;h++){h%Km===0&&(yield);let f=i.face(h),d=i.nrm[2];if(d>=s||!f)continue;let u=i.high(h);if(d<-.99&&u<e+uS&&(a+=f),!(u<=e+Gu)){{let p=0,x=0;for(let m of i.spots(h,f>100?8:f>4?3:1))x++,n(m,h)&&p++;if(p>=.95*x)continue;p&&o.set(h,1-p/x)}r.push(h)}}yield;let l=[],c=0;for(let h of i.groups(r)){let f=i.describe(h);for(let d of h.tris)o.has(d)&&(f.area-=i.face(d)*(1-o.get(d)));f.area<Jm||i.width(h,f.area)<lS||(yield,i.bridged(h,e)?c++:l.push(f))}return{areas:l,bridges:c,contact:a}}function*pS(i,t){let e=[],n=[],s=i.tree;yield;for(let r=0;r<i.n;r++){r%2e3===0&&(yield);let o=i.face(r),[a,l,c]=i.nrm;if(!o||Math.abs(c)>.7)continue;let h=0,f=0,d=-1;for(let u of i.spots(r,o<1?1:o<16?2:4)){f++;let p=s.cast(u[0],u[1],u[2],-a,-l,-c,t-.02,r);p<0||(i.face(p),i.nrm[0]*a+i.nrm[1]*l+i.nrm[2]*c<-.9&&(h++,d=p))}h>=.5*f&&(e.push(r),n.push(d))}return yield,i.groups(e,n).map(r=>i.describe(r)).filter(r=>r.area>=Jm)}function*mS(i){let t=[];for(let e=0;e<i.n;e++){e%Km===0&&(yield);for(let n=0;n<3;n++){let s=i.idx[e*3+n],r=i.idx[e*3+(n+1)%3];s!==r&&i.across(e,s,r)<0&&t.push(s,r)}}return Uint32Array.from(t)}var Vu=new WeakMap;function Qm(){Vu=new WeakMap}function gS(i){let t=Vu.get(i.index);t||Vu.set(i.index,t=new Map);let e=[0,1,2,4,5,6,8,9,10].map(n=>i.matrix[n].toFixed(6)).join();return t.has(e)||t.set(e,new Hu(i)),t.get(e)}function*Bu(i,t,e){return i.results.has(t)||i.results.set(t,yield*e()),i.results.get(t)}function*tg(i,{angle:t=Ro,thin:e=Io}={}){let n={overhangs:[],thin:[],bridges:0,open:[],openCount:0,shared:0,contact:0,low:[],unchecked:0},s=[],r=new Map;for(let a of i){if(a.index.length/3>hS){n.unchecked++;continue}let l=gS(a),c=[a.matrix[12],a.matrix[13],a.matrix[14]];s.push({e:a,s:l,at:c,lo:l.lo.map((h,f)=>h+c[f]),hi:l.hi.map((h,f)=>h+c[f])}),r.set(a.plate,Math.min(r.get(a.plate)??1/0,l.lo[2]+c[2])),yield}let o=(a,l)=>l.map(c=>({...c,item:a.e.id,at:c.at.map((h,f)=>h+a.at[f])}));for(let a of s){let{s:l,at:c,e:h}=a,f=r.get(h.plate)-c[2],d=s.filter(g=>g!==a&&g.e.plate===h.plate&&g.lo[2]<a.hi[2]&&g.lo[0]<a.hi[0]&&g.hi[0]>a.lo[0]&&g.lo[1]<a.hi[1]&&g.hi[1]>a.lo[1]),u=(g,_,b,M)=>{let E=g.tree.cast(b[0]+_[0],b[1]+_[1],b[2]+_[2]+.05,0,0,-1,.35,M);return E>=0&&(g.face(E),g.nrm[2]>.1)},p=(g,_)=>u(l,[0,0,0],g,_),x=(g,_)=>p(g,_)||d.some(b=>u(b.s,c.map((M,E)=>M-b.at[E]),g,-1)),m=d.length?yield*jm(l,t,f,x):yield*Bu(l,`u${t}|${f.toFixed(3)}`,()=>jm(l,t,f,p));if(n.overhangs.push(...o(a,m.areas)),n.bridges+=m.bridges,n.contact+=m.contact,m.contact<Math.min(20,.02*(a.hi[0]-a.lo[0])*(a.hi[1]-a.lo[1]))&&a.lo[2]<r.get(h.plate)+Gu&&n.low.push(h.id),n.thin.push(...o(a,yield*Bu(l,`thin${e}`,()=>pS(l,e)))),h.open!==0){let g=yield*Bu(l,"open",()=>mS(l));g.length&&(n.open.push({item:h.id,edges:g,at:[...l.P.subarray(g[0]*3,g[0]*3+3)].map((_,b)=>_+c[b])}),n.openCount+=g.length/2)}n.shared+=h.over||0}for(let a of["overhangs","thin"])n[a].sort((l,c)=>c.area-l.area);return n}function eg(i){let t=Math.hypot(...i),[e,n,s]=i.map(c=>c/t),r=-s;if(r>1-1e-12)return[1,0,0,0,1,0,0,0,1];if(r<-1+1e-12)return[1,0,0,0,-1,0,0,0,-1];let o=-n,a=e,l=1/(1+r);return[r+o*o*l,o*a*l,-a,o*a*l,r+a*a*l,o,a,-o,r]}var xS=12,yS=Si()?"Tap":"Click",Yi=(i,t,e=t+"s")=>`${i.toLocaleString("en")} ${i===1?t:e}`,Wu=i=>`${Math.round(i).toLocaleString("en")}\xA0mm\xB2`,Pc=class{constructor(t){this.ctx=t,this.on=this.turning=!1,this.angle=Ro,this.wall=Io,this.marks=[],this.run=0,this.at={},this.label=y("div",{class:"mlabel",id:"clabel",hidden:!0}),this.rows=y("div",{class:"crows"}),this.panel=y("div",{id:"cpanel",role:"region","aria-label":"Print check",hidden:!0}),rt("#stageWrap").append(this.label,this.panel)}toggle(t=!this.on){t!==this.on&&(this.on=t,this.turning=!1,document.body.classList.toggle("checking",t),this.panel.hidden=!t,t?(this.ctx.before(),this.build(),this.start(!0)):(this.run++,this.res=null,this.clear(),Qm(),this.panel.replaceChildren()),this.ctx.changed())}back(){this.turning?this.setTurning(!1):this.toggle(!1)}build(){let t=0,e=()=>{clearTimeout(t),t=setTimeout(()=>this.on&&this.start(),150)};this.panel.replaceChildren(y("div",{class:"chead"},y("b",{},"Print check"),y("button",{class:"icon-b",type:"button",...Kt("Close Print check","Esc"),onclick:()=>this.toggle(!1)},bt("close"))),this.rows,this.foot=y("div",{class:"cfoot"}),y("details",{},y("summary",{},"Limits, and what is not checked"),Kn({label:"Mark undersides leaning over",min:20,max:85,step:1,value:this.angle,unit:"\xB0",exact:!0,oninput:n=>{this.angle=n,e()}}),Kn({label:"Mark walls thinner than",min:.2,max:5,step:.1,digits:1,value:this.wall,unit:"mm",exact:!0,oninput:n=>{this.wall=n,e()}}),y("p",{class:"muted small"},"0\xB0 is upright, 90\xB0 is a flat ceiling. Most printers manage 45\xB0. A wall needs about two lines: 0.8 mm for a 0.4 mm nozzle. Bridges up to 10 mm held on both sides, and tops of small holes, are not marked. Not checked: strength, warping, supports already in the file, very small details. Your slicer has the last word."))),this.setTurning(!1)}async start(t=!1){let e=++this.run,n=this.ctx.view();if(this.key=n.poseKey,this.at={},this.label.hidden=!0,this.area=null,(t||!this.res)&&this.rows.replaceChildren(y("p",{role:"status"},"Looking at the model\u2026")),await n.ready,e!==this.run)return;let s=n.solids(),r=tg(s,{angle:this.angle,thin:this.wall});for(;;){let o=performance.now(),a;do a=r.next();while(!a.done&&performance.now()-o<xS);if(a.done){this.res=a.value;break}if(await new Promise(l=>setTimeout(l)),e!==this.run)return}this.items=new Map(s.map(o=>[o.id,o])),this.box=s.reduce((o,a)=>o.union(a.box),new cn),this.paint(),this.show(),t&&this.makeRoom()}clear(){for(let t of this.marks)_o(t);this.marks=[],this.label.hidden=!0,this.area=null,this.ctx.stage.request()}paint(){this.clear();let t=(e,n,s,r)=>this.marks.push(ql(e.mesh,s,r,n));for(let[e,n]of[[this.res.overhangs,Yt("overhang",16747039)],[this.res.thin,Yt("thin",14243801)]]){let s=new Map;for(let r of e)s.set(r.item,[...s.get(r.item)||[],r.tris]);for(let[r,o]of s){let a=this.items.get(r),l=a.index,c=new Uint32Array(o.reduce((f,d)=>f+d.length,0)*3),h=0;for(let f of o)for(let d of f)c[h++]=l[d*3],c[h++]=l[d*3+1],c[h++]=l[d*3+2];t(a,me,c,Yl(n))}}for(let e of this.res.open){let n=this.items.get(e.item),s=Yt("open",16731469);t(n,Je,e.edges,new Le({color:s,depthTest:!1,transparent:!0})),t(n,Vr,e.edges,new Xs({color:s,size:6,sizeAttenuation:!1,depthTest:!1,transparent:!0}))}this.ctx.stage.request()}show(){let t=this.res,e=[],n=[],s=(l,c,h,f)=>e.push(y("button",{class:"crow",type:"button","data-kind":l,onclick:()=>this.next(l,f)},y("span",{class:"sw k-"+l}),y("span",{class:"ct"},y("b",{},c),y("span",{class:"muted small"},h)),y("span",{class:"cn"},f.length>1&&l in this.at?`${this.at[l]+1} / ${f.length}`:""),bt("next"))),r=l=>Wu(l.reduce((c,h)=>c+h.area,0));t.overhangs.length?s("overhang",Yi(t.overhangs.length,"steep overhang"),`May need support: ${r(t.overhangs)}`,t.overhangs):n.push(`no overhangs over ${this.angle}\xB0`),t.thin.length?s("thin",Yi(t.thin.length,"thin wall"),`Under ${kt(this.wall)} mm: may not print`,t.thin):n.push(`no walls under ${kt(this.wall)} mm`),t.openCount?s("open",Yi(t.openCount,"open edge"),"The surface is not closed",t.open):n.push("the surface is closed"),t.shared&&e.push(y("p",{},`${Yi(t.shared,"edge")} shared by more than two faces: shapes touch or overlap there.`)),t.low.length?e.push(y("p",{class:"warnc"},this.items.size>1?`${Yi(t.low.length,"object")} barely touch${t.low.length===1?"es":""} the bed.`:"It barely touches the bed.")):t.contact&&n.push(`${Wu(t.contact)} on the bed`),t.bridges&&n.push(`${Yi(t.bridges,"short bridge")} left unmarked`),t.unchecked&&e.push(y("p",{class:"warnc"},`${this.items.size>1?Yi(t.unchecked,"object")+" with":"This model has"} over 1 million triangles: too large to check here.`));let o=t.unchecked<this.items.size,a=n.join(", ");this.rows.replaceChildren(...e,o?y("p",{class:"cgood",role:"status"},bt("check"),y("span",{},a[0].toUpperCase()+a.slice(1)+".")):y("span"))}setTurning(t){this.turning=t,document.body.classList.toggle("turning",t);let e=this.ctx.turn;this.rows.hidden=t,this.foot.replaceChildren(...t?[y("p",{role:"status"},`${yS} the side that should lie on the bed, or turn it a quarter around an axis.`),y("div",{class:"mbtns"},["X","Y","Z"].map((n,s)=>y("button",{class:"btn small",type:"button",...Kt(`A quarter turn around ${n}`),onclick:()=>e.quarter(s)},`${n} 90\xB0`))),y("div",{class:"mbtns"},y("button",{class:"btn small",type:"button",disabled:!e.canBack(),onclick:()=>e.back()},bt("undo"),"Undo"),y("button",{class:"btn small",type:"button",onclick:()=>this.setTurning(!1)},"Done"))]:e.can()?[y("button",{class:"btn small",type:"button",onclick:()=>this.setTurning(!0)},bt("refresh"),"Turn the model"),e.on()?y("button",{class:"btn small",type:"button",onclick:()=>e.reset()},"As in the file"):null].filter(Boolean):[])}tap(t){let e=this.ctx.view().pickPoint(t);if(e){if(this.turning){let n=e.positions,s=e.matrix,r=[0,1,2].map(a=>{let l=e.index[e.triangle*3+a]*3;return new F(n[l],n[l+1],n[l+2]).applyMatrix4(this.m4||(this.m4=new ce().fromArray(s)))});this.m4=null;let o=r[1].sub(r[0]).cross(r[2].sub(r[0]));if(o.lengthSq()===0)return;o.dot(new F(...this.ctx.stage.ray(...this.px(t)).dir))>0&&o.negate(),this.ctx.turn.by(o.normalize().toArray());return}if(this.res){for(let[n,s]of[["overhang",this.res.overhangs],["thin",this.res.thin]]){let r=s.findIndex(o=>this.items.get(o.item)?.index===e.index&&this.sameSpot(o,e)&&o.tris.includes(e.triangle));if(r>=0){this.at[n]=r,this.name(n,s[r],r,s.length),this.show();return}}this.area=null,this.label.hidden=!0}}}px(t){let e=this.ctx.stage.host;return[(t.x+1)/2*e.clientWidth,(1-t.y)/2*e.clientHeight]}sameSpot(t,e){let n=this.items.get(t.item).matrix;return[12,13,14].every(s=>Math.abs(n[s]-e.matrix[s])<.001)}name(t,e,n,s){this.area=e,this.label.textContent=t==="open"?Yi(e.edges.length/2,"open edge"):`${s>1?`${n+1} of ${s}: `:""}${Wu(e.area)}`,this.label.hidden=!1,this.ctx.stage.request()}next(t,e){let n=this.at[t]=((this.at[t]??-1)+1)%e.length,s=e[n];this.show(),this.name(t,s,n,e.length),this.panel.querySelector(`[data-kind=${t}]`)?.focus({preventScroll:!0});let r=this.ctx.stage,o=r.view(),a=this.box.getCenter(new F),l=this.box.getSize(new F).length(),c=s.normal||[0,0,0],h=this.items.get(s.item).box.getCenter(new F),f=Math.hypot(c[0],c[1])>.3?c:[s.at[0]-h.x,s.at[1]-h.y],d=Math.hypot(f[0],f[1])>.02*l?Math.atan2(f[0],-f[1])*180/Math.PI:o.az,u=t==="overhang"||t==="open"&&s.at[2]<a.z?-28:25;this.lookAt({target:s.at,az:d,el:u},Math.max((s.r||0)*1.4,Math.min(l*.25,this.items.get(s.item).box.getSize(new F).length()*.45)))}lookAt(t,e){let n=this.ctx.view();"autoCam"in n&&(n.autoCam=!1),this.ctx.stage.lookBeside(this.panel,t,e)}makeRoom(){this.ctx.stage.makeRoom(this.panel,this.box)}draw(){if(!this.on)return;if(this.key!==this.ctx.view()?.poseKey){this.res=null,this.clear(),this.start();return}if(!this.area)return;let t=this.ctx.stage.project(this.area.at),e=this.ctx.stage.host;this.label.style.visibility=t?"":"hidden",t&&(this.label.style.transform=`translate(${Math.max(50,Math.min(e.clientWidth-50,t[0])).toFixed(1)}px, ${Math.max(16,t[1]-26).toFixed(1)}px)`)}};var C={stage:null,index:null,base:"",mode:null,view:null,data:{},asmUI:null,plUI:null,demoUI:null,playing:!1,printing:!1,speed:1,selInst:null,pkg:null,plate:"all",options:{},mem:null,builtIn:null,impUI:null,t0:performance.now(),marks:{}},Zt=i=>i==="assembly"||i==="disassembly",Zu=i=>{i in C.marks||(C.marks[i]=Math.round(performance.now()-C.t0))},Po=new URLSearchParams(location.search).has("embed");async function _S(){document.body.classList.toggle("embed",Po);try{C.stage=new Xl(rt("#stage"))}catch(s){if(!/webgl/i.test(s.message))throw s;console.warn(s.message),MS();return}C.impUI=new wc({install:SS,opened:vS,hasView:()=>!!C.view,showEmpty:Xu,about:()=>vi("checks"),stage:()=>C.stage,get builtIn(){return C.builtIn}}),C.impUI.mount(),rc(),Hi("Loading\u2026");let i=new URLSearchParams(location.search),t=i.get("file"),e=i.get("sample");if(e){Lc();let s=(await og()).find(r=>r.id===e);s?await ju(s):Xu(),Po&&C.mem&&(C.stage.showcase(),window.parent!==window&&ng());return}if(t){Lc();try{let r=(await vc()).find(a=>a.id===t);if(!r)throw new Error("Saved file not found in this browser.");let o=await Mc(t);await C.impUI.open({name:r.name,bytes:o},{fileId:t,fresh:i.has("new")});return}catch(s){Hi(`Could not open saved file: ${s.message}`,{error:!0,retry:()=>{location.href=rt("#btnHome").href}});return}}let n=await yd();if(!n){Xu(),Lc();return}C.builtIn={title:n.idx.title},C.base=n.base,C.index=n.idx,ud(n.idx.build),document.title=n.idx.title+": assembly viewer",rt("#title").textContent=n.idx.title,rt("#subtitle").textContent=n.idx.printer?`for ${n.idx.printer.replace(/_/g," ").toUpperCase()}`:"",Zu("index"),cg(n.idx),Lc(),ag(),window.addEventListener("hashchange",()=>{!C.mem&&location.hash.slice(1)!==C.lastHash&&rg()}),await rg(!0),Po&&Xt()?.asm&&(await(Xt().all||Promise.resolve()),Xt().asm.seekStep(Xt().asm.tl.steps.length-1,"end"),Xt().asm.fit({az:32,el:30},0),C.stage.showcase(),window.parent!==window&&ng())}function vS(i){!C.builtIn&&!Po&&history.replaceState(null,"",location.pathname+(i?"?"+i:"")+location.hash)}function ng(){let i=C.stage,t=[...Xt().asm.objs.values()].map(o=>o.mesh),e=t[0].position.clone(),n=Math.max(1,Math.ceil(t.reduce((o,a)=>o+a.geometry.attributes.position.count,0)/3e3)),s=[];i.scene.traverse(o=>{o.type==="GridHelper"&&s.push(o)});let r=o=>{let a=1,l=1,c=0,h=0;i.camera.updateMatrixWorld();for(let f of t){let d=f.geometry.attributes.position;for(let u=0;u<d.count;u+=n){e.fromBufferAttribute(d,u).applyMatrix4(f.matrixWorld).project(i.camera);let p=(e.x+1)/2,x=(1-e.y)/2;a=Math.min(a,p),c=Math.max(c,p),l=Math.min(l,x),h=Math.max(h,x)}}window.parent.postMessage({vywr:o?"ready":"at",at:[a,l,c,h]},location.origin)};window.addEventListener("message",o=>{if(o.source!==window.parent||o.origin!==location.origin||!Array.isArray(o.data?.turn))return;let[a,l]=o.data.turn.map(Number);if(!(!Number.isFinite(a)||!Number.isFinite(l))){i.turn(a,l);for(let c of s)c.visible=i.view().el>0;r()}}),new ResizeObserver(()=>requestAnimationFrame(()=>r())).observe(rt("#stage")),requestAnimationFrame(()=>r(!0))}async function og(){try{let i=await fetch("samples/samples.json",{cache:"no-cache"});return i.ok?(await i.json()).samples:[]}catch{return[]}}async function ju(i){try{let t=await fetch(`samples/${i.id}.3mf`);if(!t.ok)throw new Error(`HTTP ${t.status}`);await C.impUI.open({name:i.title,bytes:await t.blob()},{keep:!1,link:"sample="+i.id})}catch(t){Hi(`${i.title} did not load: ${t.message}`,{error:!0,retry:()=>ju(i)})}}function Xu(){document.body.dataset.view="empty",rt("#title").textContent="Viewer";let i=rt("#loading");i.hidden=!1,i.classList.remove("error");let t=y("div",{class:"tries",hidden:!0},y("p",{class:"muted small"},"No file at hand? Try one of these."));og().then(e=>{e.length&&(t.append(y("div",{class:"shapes"},e.map(n=>y("button",{class:"btn",type:"button",onclick:()=>ju(n)},y("img",{src:`samples/${n.id}.webp`,alt:"",width:"640",height:"480"}),y("span",{},n.title))))),t.hidden=!1)}),i.replaceChildren(y("div",{class:"empty dropzone"},y("h1",{},Si()?"Open a 3D file":"Drop a 3D file here"),y("p",{},"3MF, STL, STEP, IGES, OBJ, PLY, GLB, AMF, FreeCAD and more, or a zip of them"),y("button",{class:"btn primary",type:"button",onclick:()=>rt("#btnOpen").click()},"Choose a file"),y("p",{class:"muted small"},"The file is read on this device. Nothing is uploaded."),t))}function MS(){document.body.dataset.view="empty",rt("#title").textContent="Viewer";let i=rt("#loading");i.hidden=!1,i.replaceChildren(y("div",{class:"empty"},y("h1",{},"Open a 3D file"),y("p",{},"3MF, STL, STEP, IGES, OBJ, PLY, GLB, AMF, FreeCAD and more, read on this device. Nothing is uploaded."),y("p",{},"This browser is not drawing 3D at the moment. Turn on graphics (hardware) acceleration in its settings, or open this page in another browser."),y("button",{class:"btn",type:"button",onclick:()=>location.reload()},"Try again")))}var ig=!1;function ag(){if(ig)return;ig=!0,C.stage.onFrame=AS;let i=()=>Zt(C.view)?Xt()?.asm:C.view==="plates"?Xt()?.plv:null,t=()=>Zt(C.view)?C.asmUI?.syncTools():C.plUI?.tools?.sync();C.measure=new Ic({stage:C.stage,view:i,changed:t,before:()=>{C.check.toggle(!1),C.playing=C.printing=!1,ti("play",!1),Jn(),lr(!1);let r=Xt()?.asm;Zt(C.view)&&r&&(r.select(C.selInst=null),r.opts.explode>0&&(r.setOption("explode",0),ge("Explode is off while you measure.")),C.asmUI.update(!0))}});let e=async(r,o=!1)=>{C.check.toggle(!1),await C.impUI.turn(r),C.check.toggle(!0),o&&C.check.setTurning(!0)},n=[[1,0,0,0,0,1,0,-1,0],[0,0,-1,0,1,0,1,0,0],[0,1,0,-1,0,0,0,0,1]];C.check=new Pc({stage:C.stage,view:i,changed:t,turn:{can:()=>C.impUI.canTurn(),on:()=>!!C.impUI.current?.turn,by:r=>e(eg(r)),quarter:r=>e(n[r],!0),canBack:()=>!!C.impUI.current?.turns?.length,back:()=>e("back",!0),reset:()=>e(null)},before:()=>{C.measure.toggle(!1),C.playing=C.printing=!1,ti("play",!1),Jn(),lr(!1);let r=Xt()?.asm;Zt(C.view)&&r?(r.select(C.selInst=null),r.opts.explode>0&&r.setOption("explode",0),C.asmUI.update(!0)):(Xt().plv.setLayerMM(null),C.plUI.sync())}}),C.stage.onRender=()=>{CS(),C.measure.draw(),C.check.draw(),im(C.stage.view())},nm(lg),Qp(),C.stage.onUserCamera=()=>{let r=Xt()?.asm;r&&r.autoCam&&Zt(C.view)&&(r.autoCam=!1,C.asmUI?.syncTools())},Po||(RS(),Si()&&bS());let s=0;new ResizeObserver(()=>{clearTimeout(s),s=setTimeout(()=>{let r=Xt()?.asm;r?.tl&&(r.refreshCams(),Zt(C.view)&&r.autoCam&&r.applyCamera())},120)}).observe(rt("#stage")),window.addEventListener("keydown",IS)}function lg(i,t){let e=Xt()?.asm;Zt(C.view)&&e&&(e.autoCam=!1,C.asmUI?.syncTools(),C.mem&&e.fit({az:i,el:t}))||C.stage.setView({...C.stage.view(),az:i,el:t},.45)}function bS(){try{if(localStorage.getItem("viewer.hinted"))return;localStorage.setItem("viewer.hinted","1")}catch{return}ge("Drag to turn, pinch to zoom.",{ms:4e3})}function cg(i){let t=Object.keys(i.modes);rt("#modeSeg").replaceChildren(...t.map(n=>y("button",{"data-mode":n,role:"radio","aria-checked":"false",title:i.modes[n].label,onclick:()=>pr(n,C.view)},i.modes[n].short||i.modes[n].label))),rt("#variant").hidden=t.length<2}var sg=!1;function Lc(){if(!sg){sg=!0;for(let i of fn("button[data-view]"))i.addEventListener("click",()=>vi(i.dataset.view));rt("#btnHelp").addEventListener("click",()=>rt("#help").showModal()),rt("#btnSteps").addEventListener("click",()=>Qn(!document.body.classList.contains("drawer-open"))),rt("#scrim").addEventListener("click",()=>Qn(!1))}}async function SS(i,t){C.measure?.toggle(!1),C.check?.toggle(!1),C.check&&C.info!==t&&(C.check.angle=Ro,C.check.wall=Io),C.info=t;for(let s of Object.values(C.data))s.asm?.setActive(!1),s.plv?.setActive(!1),s.dmv?.setActive(!1),s.asm?.dispose(),s.plv?.dispose(),s.dmv?.dispose();md(),zp(),C.stage.resetSpeed(),C.asmUI=null,C.demoUI=null,ag(),C.data={},C.mode=null,C.view=null,C.selInst=null,C.options={},C.pkg=null,C.plate="all",C.mem=i,C.index=i.index,C.base="mem",gd(i.meshes,"mem/mem/plates.vpk.gz"),document.title=`${i.index.title}: opened file`,rt("#title").textContent=i.index.title;let e=C.impUI.printer()||i.card.printer;rt("#subtitle").replaceChildren(y("button",{class:"linkb",type:"button",...Kt(e?"Change the printer":"Pick a printer to check the bed fit"),onclick:()=>C.impUI.pickPrinter()},e?`for ${e.name}`:"printer not known: pick one")),cg(i.index);let n=(s,r)=>fn(`button[data-view=${s}]`).forEach(o=>{let a=o.querySelector("span");(a||o).textContent=r});n("assembly",i.man?.model?"Model":"Assembly"),n("checks","File"),fn("button[data-view=plates]").forEach(s=>{s.hidden=!i.plates.packages.length||!i.plates.bed[0]&&i.plates.packages[0].plates.length<2}),document.body.classList.toggle("model",!!i.man?.model),document.body.classList.toggle("lone",!!i.man?.model&&(i.plates.packages[0]?.plates.length??0)<2&&(!e||e.source==="chosen")),rt("#loading").hidden=!0,await pr("A",i.man?"assembly":"checks",{first:!1}),i.card.warnings.length&&ge(`${i.card.warnings.length} warning${i.card.warnings.length>1?"s":""} about this file: see the File tab.`,{action:{label:"Show",run:()=>vi("checks")}})}var Xt=()=>C.data[C.mode];async function rg(i){let t=new URLSearchParams(location.hash.slice(1)),e=Object.keys(C.index.modes),n=e.includes(t.get("m"))?t.get("m"):C.mode||e[0],s=["assembly","disassembly","demo","plates","checks"].includes(t.get("v"))?t.get("v"):C.view||"assembly";C.pkg=t.get("pk")||C.pkg;let r={};for(let a of(t.get("o")||"").split(",")){let l=/^([a-z][a-z0-9_]*)\.([01])$/.exec(a);l&&(r[l[1]]=l[2]==="1")}let o=JSON.stringify(r)!==JSON.stringify(C.options);C.options=r,o&&Xt()?.asm?.tl&&Xt().asm.setOption("options",C.options),C.plate=t.get("pl")?t.get("pl")==="all"?"all":+t.get("pl")||"all":C.plate,await pr(n,s,{step:t.get("s"),first:i}),wS(t)}function wS(i){let t=Xt()?.asm;if(!t||!Zt(C.view))return;(i.has("hide")||i.has("fade"))&&t.restoreVis(i);for(let[n,s]of[["xr","xray"],["gh","ghost"],["ed","edges"]])i.has(n)&&t.setOption(s,i.get(n)==="1");let e=(i.get("cam")||"").split(",").map(Number);e.length===6&&e.every(Number.isFinite)&&(t.autoCam=!1,C.stage.setView({az:e[0],el:e[1],dist:e[2],target:e.slice(3)},0),C.asmUI?.syncTools())}var Yu=i=>`viewer.vis.${C.index.project}.${i}`;function hg(i,t){try{let e=t.vis.serialize();e?sessionStorage.setItem(Yu(i),e):sessionStorage.removeItem(Yu(i))}catch{}}async function ug(i){if(C.data[i]?.ready)return C.data[i];C.data[i]||(C.data[i]={});let t=C.data[i];t.ready=t.ready||(async()=>{let e=C.base+"/"+C.index.modes[i].dir,n=C.index.modes[i],[s,r]=C.mem?[C.mem.man,C.mem.plates]:await Promise.all([n.manifest?gr(C.base+"/"+n.manifest):null,gr(C.base+"/"+n.plates)]);if(!r||n.manifest&&!s)throw new Error(`the data for ${n.label} is missing (run tools/build_viewer.py)`);if(t.man=s,t.plates=r,t.dir=e,s){t.asm=new jl(C.stage,s,e),t.asm.opts.options=C.options;try{let a=sessionStorage.getItem(Yu(i));a&&t.asm.vis.restore(a,s.instances.map(l=>l.id))}catch{}t.asm.onVis=()=>{hg(i,t.asm),C.mode===i&&Xt()?.asm===t.asm&&Zt(C.view)&&C.asmUI?.visChanged()};let o=t.asm.load((a,l)=>{C.mode===i&&So(a/l,`Loading parts ${a} / ${l}`)});t.first=o.first,t.all=o.all,t.all.then(()=>{C.mode===i&&So(null),Zu("all_"+i)}).catch(a=>ES(a,i))}return t.plv=new Jl(C.stage,r,s,e),s?.demo&&(t.dmv=new ic(C.stage,s)),t})();try{return await t.ready}catch(e){throw delete C.data[i],e}}function ES(i,t){console.error(i),ge(`Some parts did not load: ${i.message}`,{kind:"error",action:{label:"Try again",run:()=>{delete C.data[t],C.mode=null,pr(t,C.view)}}})}async function pr(i,t=C.view||"assembly",{step:e=null,first:n=!1}={}){if(C.mode!==i){C.playing=C.printing=!1,!C.data[i]?.man&&!C.data[i]?.plates&&Hi(`Loading ${C.index.modes[i].label}\u2026`);let r;try{r=await ug(i)}catch(l){Hi(`Could not load ${C.index.modes[i].label}: ${l.message}`,{error:!0,retry:()=>pr(i,t,{step:e})});return}let o=Xt();o?.asm?.vis.any&&(o.asm.vis.reset(),hg(C.mode,o.asm),ge(`Hidden and faded parts were reset for ${C.index.modes[i].label}.`));let a=o?.asm&&Zt(C.view)?o.asm.step?.id:null;o&&(o.asm?.setActive(!1),o.plv?.setActive(!1),o.dmv?.setActive(!1)),C.mode=i,fn("#modeSeg button").forEach(l=>l.setAttribute("aria-checked",String(l.dataset.mode===i))),C.view=null,fn("button[data-view=disassembly]").forEach(l=>{l.hidden=!r.man?.disassembly}),fn("button[data-view=demo]").forEach(l=>{l.hidden=!r.man?.demo;let c=l.querySelector("span");(c||l).textContent=r.man?.demo?.tab_label||"Demo"}),e=e||a,r.asm&&(r.asm.opts={...r.asm.opts,...o?.asm?{xray:o.asm.opts.xray,ghost:o.asm.opts.ghost,edges:o.asm.opts.edges,vars:o.asm.opts.vars}:{}},r.asm.opts.options!==C.options&&r.asm.tl?r.asm.setOption("options",C.options):r.asm.opts.options=C.options,await(r.first||Promise.resolve()),Zu("first_step")),Hi(null),n&&setTimeout(TS,1500)}if(t==="disassembly"&&!Xt().man?.disassembly&&(t="assembly"),t==="demo"&&!Xt().man?.demo&&(t="assembly"),!Xt().man&&t!=="plates"&&t!=="checks"&&(t="plates"),t==="plates"&&!Xt().plates.packages.length&&(t=Xt().man?"assembly":"checks"),await vi(t,!0),e&&Zt(C.view)){let r=Xt().asm,o=r.tl.steps.findIndex(a=>a.id===e);o>=0&&(r.seekStep(o),r.applyCamera(),C.asmUI.update(!0))}}function TS(){for(let i of Object.keys(C.index.modes))i!==C.mode&&ug(i).catch(()=>{})}async function vi(i,t){if(!t&&C.view===i)return;let e=Xt();C.measure?.toggle(!1),C.check?.toggle(!1),C.view=i,C.playing=C.printing=!1,Jn(),Qn(!1),lr(!1),document.body.dataset.view=i,fn("button[data-view]").forEach(n=>n.setAttribute("aria-selected",String(n.dataset.view===i))),Zt(i)&&e.asm&&(e.asm.seq!==i&&(C.selInst=null),e.asm.setSequence(i)),e.asm?.setActive(Zt(i)),e.plv.setActive(i==="plates"),e.dmv?.setActive(i==="demo"),rt("#checksView").hidden=i!=="checks",rt("#labels").replaceChildren(),Zt(i)||rt("#vishud")?.replaceChildren(),Zt(i)?(C.asmUI=new dc($u(),e.asm,e.man),C.asmUI.mount(),e.asm.apply(),e.asm.applyCamera()):i==="demo"&&e.dmv?(C.demoUI=new pc($u(),e.dmv,e.man),await e.dmv.ensureBuilt(),e.dmv.setActive(!0),C.demoUI.mount(),e.dmv.fit(0)):i==="plates"?(C.plUI=new fc($u(),e.plv,e.plates,e.man),e.plates.packages.some(n=>n.id===C.pkg)||(C.pkg=(e.plates.packages.find(n=>n.id===e.plates.default)||e.plates.packages[0]).id),C.plUI.mount(),e.platesLoad=e.platesLoad||e.plv.loadMeshes((n,s)=>{C.view==="plates"&&So(n/s,`Loading plates ${n} / ${s}`)}),e.platesLoad.then(()=>So(null)).catch(n=>ge("Plates did not load: "+n.message,{kind:"error",action:{label:"Try again",run:()=>{e.platesLoad=null,vi("plates",!0)}}})),await dg()):(C.mem?C.impUI.renderCard():am(e.man,e.plates,C.index),rt("#left").replaceChildren(),rt("#right").replaceChildren(),Bn(),Vi([])),Dc()}async function dg(){let i=Xt();C.plate!=="all"&&!i.plates.packages.find(e=>e.id===C.pkg)?.plates[C.plate-1]&&(C.plate="all"),C.plUI.buildLeft(),i.plv.setLayerMM(null);let t=await i.plv.show(C.pkg,C.plate);C.stage.setView(t,C.platesShown?.4:0),C.platesShown=!0,C.plUI.buildRight(),C.plUI.sync(),Dc()}async function fg(){if(Zt(C.view)&&!C.asmUI.single){if(!Xt().plates.packages.length){ge("Print check needs the parts as they are printed, and this file has no plates.");return}await vi("plates")}C.check.toggle()}function $u(){return{S:C,lookFrom:lg,setView:vi,pickPrinter:()=>C.impUI.pickPrinter(),stage:C.stage,index:C.index,writeHash:Dc,togglePlay:pg,screenshot:mg,measure:C.measure,check:C.check,startCheck:fg,hasPlates:()=>!!Xt().plates.packages.length,showPlates:dg,copyLink:PS,stepOfPart:i=>Xt().asm?.stepOfPart(i)??-1,gotoAssemblyPart:async(i,t)=>{await vi("assembly");let e=Xt().asm;e.seekStep(t,"end"),C.selInst=[...e.tl.steps[t].targets].find(n=>e.instById.get(n).part===i)||null,e.select(C.selInst),C.asmUI.update(!0)}}}function Dc(){let i=new URLSearchParams({v:C.view,m:C.mode}),t=Xt()?.asm;Zt(C.view)&&t?.step&&i.set("s",t.step.id),C.view==="plates"&&(i.set("pk",C.pkg),i.set("pl",C.plate));let e=Xt()?.man;if(e?.options?.length){let n=e.options.filter(s=>typeof C.options[s.id]=="boolean"&&C.options[s.id]!==!!s.default);n.length&&i.set("o",n.map(s=>`${s.id}.${C.options[s.id]?1:0}`).join(","))}C.lastHash=i.toString(),location.hash.slice(1)!==C.lastHash&&history.replaceState(null,"","#"+C.lastHash)}function AS(i){let t=Xt();if(!t)return!1;let e=Zt(C.view)&&t.asm?t.asm.tick(i):!1;if(Zt(C.view)&&C.playing&&t.asm){let n=t.asm;return n.setT(n.T+i*C.speed),n.T>=n.total-1e-6&&(C.playing=!1,ti("play",!1)),C.asmUI.update(!1),C.playing||e}if(e)return!0;if(C.view==="demo"&&t.dmv)return t.dmv.tick(i);if(C.view==="plates"&&C.printing){let n=t.plv,s=(n.layerMM??0)+i*Math.max(2,n.maxZ/14)*C.speed;return s>=n.maxZ&&(s=n.maxZ,C.printing=!1),n.setLayerMM(s),C.plUI.sync(),C.printing}return!1}function pg(){let i=Xt();if(C.view==="plates")C.printing=!C.printing,C.printing&&(i.plv.layerMM==null||i.plv.layerMM>=i.plv.maxZ)&&i.plv.setLayerMM(0),C.plUI.sync();else if(Zt(C.view)){let t=i.asm;!C.playing&&t.T>=t.total-.001&&t.seekStep(0),C.playing=!C.playing,C.playing&&(t.autoCam=!0,C.asmUI.syncTools()),ti("play",C.playing)}C.stage.request()}function CS(){let i=rt("#labels"),t=Xt()?.asm,e=Zt(C.view)&&t?t.screenLabels():[];for(;i.children.length>e.length;)i.lastChild.remove();e.forEach((n,s)=>{let r=i.children[s];r||(r=y("div",{class:"callout"},y("span")),i.append(r)),r.className="callout "+n.kind+(n.active?" active":""),r.firstChild.textContent!==n.text&&(r.firstChild.textContent=n.text),r.style.transform=`translate(${n.x.toFixed(1)}px, ${n.y.toFixed(1)}px)`})}function RS(){let i=rt("#stage"),t=null,e=!1,n=null,s=o=>{let a=i.getBoundingClientRect();return{x:(o.clientX-a.left)/a.width*2-1,y:-((o.clientY-a.top)/a.height*2-1)}},r=null;i.addEventListener("pointerdown",o=>{t={x:o.clientX,y:o.clientY,button:o.button},Jn(),C.asmUI?.vis.closeMenu()}),i.addEventListener("pointerup",o=>{if(!t||Math.hypot(o.clientX-t.x,o.clientY-t.y)>5){t=null;return}let a=t.button;t=null;let l=Xt();if(a===2){if(Zt(C.view)&&o.pointerType==="mouse"){let c=l.asm.pick(s(o),{through:!0});c&&C.asmUI.vis.openMenu(c,o.clientX,o.clientY)}return}if(a===0){if(C.measure.on){C.measure.tap(o.clientX,o.clientY);return}if(C.check.on){C.check.tap(s(o));return}if(Zt(C.view)){let c=l.asm.pick(s(o),{through:o.altKey}),h=performance.now();if(c&&r&&r.id===c&&h-r.t<380&&Math.hypot(o.clientX-r.x,o.clientY-r.y)<14){r=null,C.selInst=c,l.asm.select(c),C.asmUI.update(!0),l.asm.focus(c),C.asmUI.syncTools();return}if(!c&&!C.selInst&&r&&!r.id&&h-r.t<380&&Math.hypot(o.clientX-r.x,o.clientY-r.y)<24){r=null,l.asm.fit(),C.asmUI.syncTools();return}r={id:c,t:h,x:o.clientX,y:o.clientY},C.selInst=c,l.asm.select(C.selInst),C.asmUI.update(!0)}else if(C.view==="plates"){let c=l.plv.pick(s(o));c?C.plUI.select(c):(l.plv.select(null),C.plUI.buildRight())}}}),i.addEventListener("contextmenu",o=>o.preventDefault()),i.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(n=o,!(e||t)&&(e=!0,requestAnimationFrame(()=>{e=!1;let a=rt("#tip"),l=Xt(),c=null;if(C.measure.on)c=C.measure.hover(n.clientX,n.clientY);else if(Zt(C.view)&&l?.asm){let h=l.asm.pick(s(n));if(h){let f=l.asm.instById.get(h),d=l.man.parts[f.part],u=f.label||d?.title||f.part;c=u+(d?.kind==="hardware"&&!/\bbought\b/i.test(u)?" (bought part)":"")}}else if(C.view==="plates"&&l?.plv){let h=l.plv.pick(s(n));l.plv.highlight(h),h&&(c=`${h.part.title||h.it.part}, ${h.it.name}`)}if(c){let h=i.getBoundingClientRect();a.hidden=!1,a.textContent=c,a.style.left=Math.min(h.width-240,n.clientX-h.left+14)+"px",a.style.top=n.clientY-h.top+16+"px"}else a.hidden=!0})))}),i.addEventListener("pointerleave",()=>{rt("#tip").hidden=!0})}var qu=i=>i instanceof Element&&i.matches("input[type=text], input[type=search], textarea, [contenteditable=true]");function IS(i){if((i.metaKey||i.ctrlKey)&&!i.altKey&&!i.shiftKey&&i.key.toLowerCase()==="o"){i.preventDefault(),rt("#btnOpen").click();return}if((i.metaKey||i.ctrlKey)&&!i.altKey&&!i.shiftKey&&i.key.toLowerCase()==="z"&&C.measure?.on&&!qu(i.target)){i.preventDefault(),C.measure.undo();return}if((i.metaKey||i.ctrlKey)&&!i.altKey&&!qu(i.target)&&!rt("#help").open&&Zt(C.view)&&C.asmUI){let s=i.key.toLowerCase();if(s==="z"||s==="y"&&i.ctrlKey){i.preventDefault(),s==="y"||i.shiftKey?C.asmUI.vis.redo():C.asmUI.vis.undo();return}}if(qu(i.target)||i.metaKey||i.ctrlKey||i.altKey||rt("#help").open)return;let t=i.key.toLowerCase(),e=Xt();if(!e)return;let n=i.target instanceof Element&&i.target.matches("button, select, input, [role=slider]");if(t===" "&&!n)i.preventDefault(),C.view==="demo"&&C.demoUI?e.man?.demo?.kind==="spin_launcher"?C.demoUI.launch():C.demoUI.toggleSweep():pg();else if(t==="r"&&C.view==="demo"&&C.demoUI)e.man?.demo?.kind==="spin_launcher"?C.demoUI.reset():C.demoUI.resetMechanism();else if(t==="f"&&C.view==="demo"&&e.dmv)e.dmv.fit();else if(t==="arrowright"&&Zt(C.view)&&!i.target.matches("input, select"))C.asmUI.stepBy(1);else if(t==="arrowleft"&&Zt(C.view)&&!i.target.matches("input, select"))C.asmUI.stepBy(-1);else if(/^[1-5]$/.test(t)){let s=fn("nav.tabs [data-view]").filter(r=>!r.hidden)[+t-1];s&&(e.man||s.dataset.view!=="assembly")&&vi(s.dataset.view)}else/^[a-d]$/.test(t)&&C.index.modes[t.toUpperCase()]?pr(t.toUpperCase(),C.view):t==="x"&&Zt(C.view)?(e.asm.setOption("xray",!e.asm.opts.xray),C.asmUI.syncTools()):t==="g"&&Zt(C.view)?(e.asm.setOption("ghost",!e.asm.opts.ghost),C.asmUI.syncTools()):t==="e"&&Zt(C.view)?(e.asm.setOption("explode",e.asm.opts.explode>0?0:1),C.asmUI.syncTools()):t==="h"&&Zt(C.view)?i.shiftKey?C.asmUI.vis.showAll():C.asmUI.vis.toggleKey("hide"):t==="t"&&Zt(C.view)?C.asmUI.vis.toggleKey("fade"):t==="i"&&Zt(C.view)?C.asmUI.vis.isolate():t==="z"&&Zt(C.view)?C.asmUI.vis.focus():t==="f"&&Zt(C.view)?(e.asm.fit(),C.asmUI.syncTools()):t==="s"?mg():t==="m"&&(Zt(C.view)||C.view==="plates")?C.measure.toggle():t==="p"&&(Zt(C.view)||C.view==="plates")?fg():t==="escape"?(rt(".popover")?Jn():C.measure.on?C.measure.back():C.check.on?C.check.back():Zt(C.view)&&C.selInst&&C.asmUI.vis.deselect(),Qn(!1)):i.key==="?"&&rt("#help").showModal()}async function PS(){let i=Xt()?.asm;if(!i||!Zt(C.view))Dc();else{let n=new URLSearchParams(C.lastHash||"");for(let r of["hide","fade"])n.delete(r);for(let[r,o]of new URLSearchParams(i.vis.serialize()))n.set(r,o);n.set("xr",i.opts.xray?"1":"0"),n.set("gh",i.opts.ghost?"1":"0"),n.set("ed",i.opts.edges?"1":"0");let s=C.stage.view();n.set("cam",[s.az,s.el,s.dist,...s.target].map(r=>+r.toFixed(1)).join(",")),C.lastHash=C.lastHash||"",history.replaceState(null,"","#"+n.toString()),C.lastHash=n.toString()}let t=location.href,e=new URLSearchParams(location.search).has("file");try{await navigator.clipboard.writeText(t),ge(e?"Link copied. It opens only in this browser: your file was never uploaded.":"Link copied")}catch{ge("The link is in the address bar: copy it from there.")}}function mg(){let i=C.stage.snapshot(C.measure.on?(n,s)=>C.measure.paint(n,s):null),t=Xt()?.asm,e=y("a",{href:i,download:`${C.index.project}-${C.mode}-${C.view}${Zt(C.view)&&t?.step?"-"+t.step.id:""}.png`});document.body.append(e),e.click(),e.remove(),ge("Picture saved")}window.__viewer=C;_S().catch(i=>{console.error(i),Hi("Something went wrong: "+i.message,{error:!0,retry:()=>location.reload()})});
