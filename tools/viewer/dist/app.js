var lt=(i,t=document)=>t.querySelector(i),vn=(i,t=document)=>[...t.querySelectorAll(i)];function _(i,t,...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t||{}))r===!1||r==null||(s==="class"?n.className=r:s.startsWith("on")&&typeof r=="function"?n.addEventListener(s.slice(2),r):s==="style"&&typeof r=="object"?Object.assign(n.style,r):n.setAttribute(s,r===!0?"":r));for(let s of e.flat(1/0))s!=null&&s!==!1&&n.append(s.nodeType?s:document.createTextNode(String(s)));return n}var Yt=(i,t=1)=>i==null||Number.isNaN(+i)?"\u2013":Number(i).toFixed(t);function Ct(i){let t=$u[i]||$u.dot,e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true"),e.classList.add("ic");for(let n of eg(t))e.append(n);return e}var tg="http://www.w3.org/2000/svg",Sc=new Map;function eg(i){if(!Sc.has(i)){let t=[];for(let e of i.matchAll(/<(path|circle|rect)\s([^>]*?)\/>/g))t.push([e[1],[...e[2].matchAll(/([a-z-]+)="([^"]*)"/g)].map(n=>[n[1],n[2]])]);Sc.set(i,t)}return Sc.get(i).map(([t,e])=>{let n=document.createElementNS(tg,t);for(let[s,r]of e)n.setAttribute(s,r);return n})}var Vt=i=>`<path d="${i}"/>`,$u={play:'<path d="M7 5l12 7-12 7z" class="fill"/>',pause:'<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" class="fill"/>',prev:Vt("M18 6l-8 6 8 6M6 6v12"),next:Vt("M6 6l8 6-8 6M18 6v12"),camera:Vt("M4 8h3l2-2h6l2 2h3v11H4z")+'<circle cx="12" cy="13" r="3.5"/>',auto:Vt("M12 3v3M12 18v3M3 12h3M18 12h3")+'<circle cx="12" cy="12" r="5"/>',iso:Vt("M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5"),top:'<rect x="5" y="5" width="14" height="14" rx="2"/>'+Vt("M5 12h14"),front:'<rect x="4" y="7" width="16" height="10" rx="2"/>',side:Vt("M8 4v16M8 4l8 4v8l-8 4"),xray:'<circle cx="12" cy="12" r="8"/>'+Vt("M12 4a8 8 0 0 1 0 16z"),ghost:Vt("M6 20V11a6 6 0 0 1 12 0v9l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5z")+'<circle cx="10" cy="11" r=".8" class="fill"/><circle cx="14" cy="11" r=".8" class="fill"/>',edges:Vt("M4 8l8-4 8 4v8l-8 4-8-4z"),explode:Vt("M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"),section:Vt("M4 20L20 4")+'<rect x="4" y="4" width="16" height="16" rx="2"/>',measure:Vt("M3 16L16 3l5 5L8 21zM7 12l2 2M10 9l3 3M13 6l2 2"),overhang:Vt("M5 4h14v5h-5v11h-4V9H5zM2 20h20M7 12l-3 3M17 12l3 3"),shot:Vt("M4 8h3l2-2h6l2 2h3v11H4z")+'<circle cx="12" cy="13" r="3.5"/>',help:'<circle cx="12" cy="12" r="9"/>'+Vt("M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17h.01"),list:Vt("M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"),info:'<circle cx="12" cy="12" r="9"/>'+Vt("M12 11v6M12 7.5h.01"),drill:Vt("M4 4h9v5H4zM13 6h3l4 1-4 1h-3M8.5 9v4M7 13h3l-1.5 7z"),check:Vt("M5 12.5l4.5 4.5L19 7"),warn:Vt("M12 4l9 16H3zM12 10v4M12 17h.01"),close:Vt("M6 6l12 12M18 6L6 18"),layers:Vt("M12 4l9 5-9 5-9-5zM3 14l9 5 9-5"),box:Vt("M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10"),dot:'<circle cx="12" cy="12" r="3" class="fill"/>',plus:Vt("M12 5v14M5 12h14"),minus:Vt("M5 12h14"),refresh:Vt("M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"),eye:Vt("M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z")+'<circle cx="12" cy="12" r="3"/>',eyefade:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" stroke-dasharray="3 2.5"/><circle cx="12" cy="12" r="3" stroke-dasharray="2 2"/>',eyeoff:Vt("M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z")+Vt("M4 4l16 16"),isolate:'<rect x="3.5" y="3.5" width="17" height="17" stroke-dasharray="3 3"/><rect x="9" y="9" width="6" height="6"/>',focus:Vt("M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5")+'<circle cx="12" cy="12" r="2"/>',undo:Vt("M9 5L4 10l5 5M4 10h9a6 6 0 0 1 0 10h-2"),redo:Vt("M15 5l5 5-5 5M20 10h-9a6 6 0 0 0 0 10h2"),nextstep:'<rect x="4.5" y="4.5" width="15" height="15" stroke-dasharray="3 3"/>'+Vt("M8.5 12h7M12.5 9l3 3-3 3"),link:Vt("M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"),down:Vt("M6 9l6 6 6-6"),labels:Vt("M4 6h4M4 12h4M4 18h4M11 6h9M11 12h9M11 18h9"),more:'<circle cx="5" cy="12" r="1.6" class="fill"/><circle cx="12" cy="12" r="1.6" class="fill"/><circle cx="19" cy="12" r="1.6" class="fill"/>',open:Vt("M3 7h7l2 2h9v10H3zM12 17v-6M9 14l3-3 3 3"),files:Vt("M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"),printer:Vt("M7 9V3h10v6M5 9h14v7H5zM8 14h8v7H8z"),copy:'<rect x="8" y="8" width="12" height="12"/>'+Vt("M4 16V4h12")};var ng=new TextDecoder;function ig(i,t){let e=new DataView(i.buffer,i.byteOffset,i.byteLength),n=e.getUint32(t,!0),s=t+4,r=e.getUint16(s,!0),o=ng.decode(i.subarray(s+2,s+2+r));s+=2+r;let a=e.getUint32(s,!0),c=e.getUint32(s+4,!0),l=e.getUint32(s+8,!0),h=e.getUint32(s+12,!0);s+=16;let f=[0,1,2,3,4,5].map(y=>e.getFloat32(s+y*4,!0));s+=24;let d=new Uint16Array(i.slice(s,s+a*6).buffer);s+=a*6;let u=h&1?2:4,p=h&1?Uint16Array:Uint32Array,x=new p(i.slice(s,s+c*3*u).buffer);s+=c*3*u;let m=new p(i.slice(s,s+l*2*u).buffer),g=new Float32Array(a*3);for(let y=0;y<3;y++){let w=f[y],b=(f[y+3]-f[y])/65535;for(let T=y;T<d.length;T+=3)g[T]=w+d[T]*b}return{mesh:{id:o,positions:g,indices:x,edges:m,bbox:f,nv:a,nf:c,ne:l},next:t+4+n}}function sg(i){let t=String.fromCharCode(i[0],i[1],i[2],i[3]);if(t!=="VPK1")throw new Error("not a VPK1 mesh pack (magic "+JSON.stringify(t)+")")}async function qu(i,t){let e=new Uint8Array(65536),n=0,s=0,r=-1,o=0;for await(let a of i){if(n+a.length>e.length){let c=n-s,l=new Uint8Array(Math.max(e.length*2,c+a.length));l.set(e.subarray(s,n)),e=l,n=c,s=0}for(e.set(a,n),n+=a.length,r<0&&n-s>=8&&(sg(e.subarray(s)),r=new DataView(e.buffer).getUint32(s+4,!0),s+=8);r>=0&&o<r&&n-s>=4;){let c=new DataView(e.buffer).getUint32(s,!0);if(n-s<4+c)break;let{mesh:l,next:h}=ig(e.subarray(0,n),s);s=h,t(l,o++,r)}}if(r<0||o!==r)throw new Error(`mesh pack ended early (${o} of ${r} records)`);return r}var wo=new URLSearchParams(typeof location<"u"?location.search:"");function rg(i,t=typeof location<"u"?location:null){if(!i||!t)return null;let e;try{e=new URL(i,t.href)}catch{return null}return e.protocol!=="http:"&&e.protocol!=="https:"?null:e.origin===t.origin||["localhost","127.0.0.1","[::1]"].includes(t.hostname)?e.href:null}var Eo=null;function Zu(i){Eo=i?"viewer-"+i:null}async function ju(i){if(Eo&&typeof caches<"u")try{let t=await caches.open(Eo),e=await t.match(i);if(e)return e;let n=await fetch(i);return n.ok&&(t.put(i,n.clone()).catch(()=>{}),og()),n}catch{}return fetch(i)}var Yu=!1;function og(){Yu||(Yu=!0,caches.keys().then(i=>i.filter(t=>t.startsWith("viewer-")&&t!==Eo).forEach(t=>caches.delete(t))).catch(()=>{}))}async function*Ju(i){let t=i.getReader(),e=await t.read();if(e.done)return;if(!(e.value[0]===31&&e.value[1]===139))for(yield e.value;;){let{value:o,done:a}=await t.read();if(a)return;yield o}if(typeof DecompressionStream>"u")throw new Error("this browser cannot unpack gzip (needs Chrome 80+, Firefox 113+ or Safari 16.4+)");let r=new ReadableStream({start(o){o.enqueue(e.value)},async pull(o){let{value:a,done:c}=await t.read();c?o.close():o.enqueue(a)}}).pipeThrough(new DecompressionStream("gzip")).getReader();for(;;){let{value:o,done:a}=await r.read();if(a)return;yield o}}async function ag(i){let t=[],e=0;for await(let r of Ju(i))t.push(r),e+=r.length;let n=new Uint8Array(e),s=0;for(let r of t)n.set(r,s),s+=r.length;return n}async function or(i,{cache:t=!1}={}){for(let e of[i+".gz",i])try{let n=t?await ju(e):await fetch(e,{cache:"no-cache"});if(!n.ok)continue;let s=e.endsWith(".gz")?await ag(n.body):new Uint8Array(await n.arrayBuffer());return JSON.parse(new TextDecoder().decode(s))}catch{}return null}var ar=new Map,us=new Map,Wi=new Map;function Ku(i){ar.set(i.id,i);for(let t of us.get(i.id)||[])t(i);us.delete(i.id)}function Qu(){ar.clear(),us.clear(),Wi.clear()}function td(i,t=null){for(let e of i)Ku(e);t&&Wi.set(t,Promise.resolve(i.length))}function lr(i){return ar.has(i)?Promise.resolve(ar.get(i)):new Promise(t=>{us.has(i)||us.set(i,[]),us.get(i).push(t)})}var ed=i=>ar.has(i);function To(i,t){return Wi.has(i)?t&&Wi.get(i).then(e=>t(null,e-1,e)).catch(()=>{}):Wi.set(i,(async()=>{let e=await ju(i);if(!e.ok)throw new Error(`${i.split("/").slice(-2).join("/")}: HTTP ${e.status}`);return qu(Ju(e.body),(n,s,r)=>{Ku(n),t&&t(n,s,r)})})().catch(e=>{throw Wi.delete(i),e})),Wi.get(i)}async function nd(){let i=[];if(wo.get("data")){let t=rg(wo.get("data"));t?i.push(t):console.warn("?data= ignored: only this site's own data can be opened by link")}if(wo.get("project")&&i.push(`../../projects/${wo.get("project")}/exports/viewer`),!i.length){try{let t=await fetch("./projects.json",{cache:"no-cache"});if(t.ok){let e=await t.json();if(e.bundled&&e.base)i.push(e.base);else return null}}catch{}i.length||i.push("./data")}for(let t of i){let e=t.replace(/\/$/,""),n=await or(e+"/index.json");if(n)return{base:e,idx:n}}try{let t=await(await fetch("../../projects/")).text();for(let e of t.matchAll(/href="([^"/.][^"/]*)\/?"/g)){let n=`../../projects/${decodeURIComponent(e[1])}/exports/viewer`,s=await or(n+"/index.json");if(s)return{base:n,idx:s}}}catch{}return null}var En=Object.freeze({compressedInput:104857600,entries:500,looseEntries:5e3,entryBytes:52428800,sessionBytes:157286400,expansionRatio:100,expansionFloor:1048576,comment:65536,pathLength:255,nesting:2,jsonBytes:5242880,jsonDepth:64,jsonKeys:25e4,string:2e3,triangles:2e6,vertices:3e6,renderedTriangles:5e6,componentInstances:2e3,componentDepth:16,xmlDepth:64,xmlAttributes:64,xmlText:1048576,xmlComment:65536,coordinate:1e6,workerIdleMs:1e4,workerCeilingMs:45e3,progressEveryMs:100,cadInput:41943040,cadBodies:2e3,longCeilingMs:3e5});function id(i){let t=i.slice(i.lastIndexOf("/")+1),e=t.lastIndexOf(".");return e>0?t.slice(e+1).toLowerCase():""}function sd(i,t=En.string){return typeof i!="string"?"":i.replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,"").slice(0,t)}var wc=Object.freeze([{kind:"3mf",ext:["3mf"],label:"3MF model"},{kind:"stl",ext:["stl"],label:"STL mesh"},{kind:"step",ext:["step","stp","stpz"],label:"STEP CAD model"},{kind:"iges",ext:["iges","igs"],label:"IGES CAD model"},{kind:"brep",ext:["brep","brp"],label:"BREP CAD model"},{kind:"fcstd",ext:["fcstd"],label:"FreeCAD model"},{kind:"obj",ext:["obj"],label:"OBJ mesh"},{kind:"ply",ext:["ply"],label:"PLY mesh"},{kind:"off",ext:["off"],label:"OFF mesh"},{kind:"amf",ext:["amf"],label:"AMF model"},{kind:"gltf",ext:["glb","gltf"],label:"glTF model"}]),lg=new Map(wc.flatMap(i=>i.ext.map(t=>[t,i.kind]))),rd=Object.freeze(["zip",...wc.flatMap(i=>i.ext)]),od=i=>lg.get(id(i))||null,ad=i=>wc.find(t=>t.kind===i)?.label||"Zip with model files",Ao="Export it as STEP from that program, then open the STEP file here.",dS=new Map([...["f3d","f3z"].map(i=>[i,`This is a Fusion file, which only Fusion can read. ${Ao}`]),...["sldprt","sldasm","slddrw"].map(i=>[i,`This is a SolidWorks file, which only SolidWorks can read. ${Ao}`]),...["ipt","iam"].map(i=>[i,`This is an Inventor file, which only Inventor can read. ${Ao}`]),...["catpart","catproduct","prt","asm","par","x_t","x_b","sat","3dm","skp","dwg"].map(i=>[i,`A .${i} file belongs to one CAD program. ${Ao}`]),["scad","This is OpenSCAD source text, not a shape yet. Render it in OpenSCAD and export an STL or 3MF."],["dxf","A DXF is a flat drawing. Open the 3D model it came from instead."],["blend","This is a Blender project. Export an STL, OBJ or GLB from Blender."],...["fbx","dae","3ds","max","usdz","wrl"].map(i=>[i,`A .${i} file cannot be opened here. Export an OBJ, GLB or STL from the program that made it.`]),...["gcode","bgcode","gco"].map(i=>[i,"This file holds printer movements, not a shape. Open the 3MF or STL it was sliced from."])]);var cg=i=>typeof matchMedia=="function"&&matchMedia(i).matches;var _i=()=>cg("(pointer: coarse)"),ld=()=>_i()?null:rd.map(i=>"."+i).join()+",application/zip,model/3mf,model/stl,model/step,model/gltf-binary,model/obj";var Ii={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Pi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wd=0,nh=1,Xd=2;var Yr=1,$d=2,Vs=3,Li=0,en=1,$e=2,Ji=0,Gs=1,ih=2,sh=3,rh=4,qd=5;var Ki=100,Yd=101,Zd=102,jd=103,Jd=104,Kd=200,Qd=201,tf=202,ef=203,oh=204,ah=205,nf=206,sf=207,rf=208,of=209,af=210,lf=211,cf=212,hf=213,uf=214,ia=0,sa=1,ra=2,Is=3,oa=4,aa=5,la=6,ca=7,lh=0,df=1,ff=2,Vn=0,ch=1,hh=2,uh=3,dh=4,fh=5,ph=6,mh=7;var gh=300,Qi=301,Ws=302,Fa=303,ka=304,ha=1e3,Bn=1001,ua=1002,ke=1003,pf=1004;var Zr=1005;var Qe=1006,Ba=1007;var ui=1008;var rn=1009,xh=1010,_h=1011,Xs=1012,za=1013,Dn=1014,Nn=1015,Un=1016,Ha=1017,Va=1018,ts=1020,yh=35902,vh=35899,bh=1021,Mh=1022,On=1023,ai=1026,di=1027,Sh=1028,Ga=1029,Di=1030,Wa=1031;var Xa=1033,jr=33776,Jr=33777,Kr=33778,Qr=33779,$a=35840,qa=35841,Ya=35842,Za=35843,ja=36196,Ja=37492,Ka=37496,Qa=37488,tl=37489,to=37490,el=37491,nl=37808,il=37809,sl=37810,rl=37811,ol=37812,al=37813,ll=37814,cl=37815,hl=37816,ul=37817,dl=37818,fl=37819,pl=37820,ml=37821,gl=36492,xl=36494,_l=36495,yl=36283,vl=36284,eo=36285,bl=36286;var br=2300,da=2301,ea=2302,qc=2303,Yc=2400,Zc=2401,jc=2402;var mf=3200;var Ml=0,gf=1,fi="",je="srgb",Mr="srgb-linear",Sr="linear",re="srgb";var na=7680;var xf=519,_f=512,yf=513,vf=514,wh=515,bf=516,Mf=517,Eh=518,Th=519,Ah=35044;var Ch="300 es",Mn=2e3,Ps=2001;function hg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ug(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){let i=wr("canvas");return i.style.display="block",i}var cd={},Ls=null;function Er(...i){let t="THREE."+i.shift();Ls?Ls("log",t,...i):console.log(t,...i)}function wf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Lt(...i){i=wf(i);let t="THREE."+i.shift();if(Ls)Ls("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ut(...i){i=wf(i);let t="THREE."+i.shift();if(Ls)Ls("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function _r(...i){let t=i.join(" ");t in cd||(cd[t]=!0,Lt(...i))}function Ef(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Tf={[ia]:ia,[ra]:la,[oa]:oa,[Is]:aa,[sa]:sa,[la]:ra,[ca]:ca,[aa]:Is},Rn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hd=1234567,yr=Math.PI/180,Ds=180/Math.PI;function Ni(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function Rh(i,t){return(i%t+t)%t}function dg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function fg(i,t,e){return i!==t?(e-i)/(t-i):0}function vr(i,t,e){return(1-e)*i+e*t}function pg(i,t,e,n){return vr(i,t,1-Math.exp(-e*n))}function mg(i,t=1){return t-Math.abs(Rh(i,t*2)-t)}function gg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function xg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function _g(i,t){return i+Math.floor(Math.random()*(t-i+1))}function yg(i,t){return i+Math.random()*(t-i)}function vg(i){return i*(.5-Math.random())}function bg(i){i!==void 0&&(hd=i);let t=hd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mg(i){return i*yr}function Sg(i){return i*Ds}function wg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Eg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ih(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),u=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*f,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*u,a*l);break;case"YXY":i.set(c*u,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*u,a*h,a*l);break;default:Lt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ph(i,t){if(t.constructor===Float32Array)return i;let e=Sl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Lh(i,t){if(t.constructor===Float32Array)return i;let e=Sl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Dh={DEG2RAD:yr,RAD2DEG:Ds,generateUUID:Ni,clamp:qt,euclideanModulo:Rh,mapLinear:dg,inverseLerp:fg,lerp:vr,damp:pg,pingpong:mg,smoothstep:gg,smootherstep:xg,randInt:_g,randFloat:yg,randFloatSpread:vg,seededRandom:bg,degToRad:Mg,radToDeg:Sg,isPowerOfTwo:wg,ceilPowerOfTwo:Eg,floorPowerOfTwo:Ih,setQuaternionFromProperEuler:Tg,normalize:Lh,denormalize:Ph},kh=class kh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kh.prototype.isVector2=!0;var At=kh,hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],u=r[o+1],p=r[o+2],x=r[o+3];if(f!==x||c!==d||l!==u||h!==p){let m=c*d+l*u+h*p+f*x;m<0&&(d=-d,u=-u,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);g=Math.sin(g*y)/w,a=Math.sin(a*y)/w,c=c*g+d*a,l=l*g+u*a,h=h*g+p*a,f=f*g+x*a}else{c=c*g+d*a,l=l*g+u*a,h=h*g+p*a,f=f*g+x*a;let y=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=y,l*=y,h*=y,f*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],d=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*f+c*u-l*d,t[e+1]=c*p+h*d+l*f-a*u,t[e+2]=l*p+h*u+a*d-c*f,t[e+3]=h*p-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),d=c(n/2),u=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"YZX":this._x=d*h*f+l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f-d*u*p;break;case"XZY":this._x=d*h*f-l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f+d*u*p;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bh=class Bh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ud.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ec.copy(this).projectOnVector(t),this.sub(Ec)}reflect(t){return this.sub(Ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bh.prototype.isVector3=!0;var O=Bh,Ec=new O,ud=new hn,zh=class zh{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],x=s[0],m=s[3],g=s[6],y=s[1],w=s[4],b=s[7],T=s[2],A=s[5],v=s[8];return r[0]=o*x+a*y+c*T,r[3]=o*m+a*w+c*A,r[6]=o*g+a*b+c*v,r[1]=l*x+h*y+f*T,r[4]=l*m+h*w+f*A,r[7]=l*g+h*b+f*v,r[2]=d*x+u*y+p*T,r[5]=d*m+u*w+p*A,r[8]=d*g+u*b+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,p=e*f+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return _r("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tc.makeScale(t,e)),this}rotate(t){return _r("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tc.makeRotation(-t)),this}translate(t,e){return _r("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zh.prototype.isMatrix3=!0;var kt=zh,Tc=new kt,dd=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ag(){let i={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===re&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mr]:{primaries:t,whitePoint:n,transfer:Sr,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:re,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var Jt=Ag();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ds,fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ds===void 0&&(ds=wr("canvas")),ds.width=t.width,ds.height=t.height;let s=ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cg=0,Ns=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ac(s[o].image)):r.push(Ac(s[o]))}else r=Ac(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var Rg=0,Cc=new O,tn=class i extends Rn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=Qe,o=ui,a=On,c=rn,l=i.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Ni(),this.name="",this.source=new Ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ha:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ha:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=gh;tn.DEFAULT_ANISOTROPY=1;var Hh=class Hh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,b=(u+1)/2,T=(g+1)/2,A=(h+d)/4,v=(f+x)/4,E=(p+m)/4;return w>b&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=v/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=A/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hh.prototype.isVector4=!0;var ye=Hh,pa=class extends Rn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ns(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends pa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Tr=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ma=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Oa=class Oa{constructor(t,e,n,s,r,o,a,c,l,h,f,d,u,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,d,u,p,x,m)}set(t,e,n,s,r,o,a,c,l,h,f,d,u,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),o=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,p=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+p*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=p+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,u=c*f,p=l*h,x=l*f;e[0]=d+x*a,e[4]=p*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,u=c*f,p=l*h,x=l*f;e[0]=d-x*a,e[4]=-o*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,u=o*f,p=a*h,x=a*f;e[0]=c*h,e[4]=p*l-u,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=u*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-d*f,e[8]=p*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*c,u=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ig,t,Pg)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),yi.crossVectors(n,ln),yi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),yi.crossVectors(n,ln)),yi.normalize(),Co.crossVectors(ln,yi),s[0]=yi.x,s[4]=Co.x,s[8]=ln.x,s[1]=yi.y,s[5]=Co.y,s[9]=ln.y,s[2]=yi.z,s[6]=Co.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],w=n[7],b=n[11],T=n[15],A=s[0],v=s[4],E=s[8],P=s[12],I=s[1],N=s[5],k=s[9],W=s[13],L=s[2],G=s[6],X=s[10],V=s[14],et=s[3],q=s[7],tt=s[11],nt=s[15];return r[0]=o*A+a*I+c*L+l*et,r[4]=o*v+a*N+c*G+l*q,r[8]=o*E+a*k+c*X+l*tt,r[12]=o*P+a*W+c*V+l*nt,r[1]=h*A+f*I+d*L+u*et,r[5]=h*v+f*N+d*G+u*q,r[9]=h*E+f*k+d*X+u*tt,r[13]=h*P+f*W+d*V+u*nt,r[2]=p*A+x*I+m*L+g*et,r[6]=p*v+x*N+m*G+g*q,r[10]=p*E+x*k+m*X+g*tt,r[14]=p*P+x*W+m*V+g*nt,r[3]=y*A+w*I+b*L+T*et,r[7]=y*v+w*N+b*G+T*q,r[11]=y*E+w*k+b*X+T*tt,r[15]=y*P+w*W+b*V+T*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=c*u-l*d,w=a*u-l*f,b=a*d-c*f,T=o*u-l*h,A=o*d-c*h,v=o*f-a*h;return e*(x*y-m*w+g*b)-n*(p*y-m*T+g*A)+s*(p*w-x*T+g*v)-r*(p*b-x*A+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*a-n*o,w=e*c-s*o,b=e*l-r*o,T=n*c-s*a,A=n*l-r*a,v=s*l-r*c,E=h*x-f*p,P=h*m-d*p,I=h*g-u*p,N=f*m-d*x,k=f*g-u*x,W=d*g-u*m,L=y*W-w*k+b*N+T*I-A*P+v*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/L;return t[0]=(a*W-c*k+l*N)*G,t[1]=(s*k-n*W-r*N)*G,t[2]=(x*v-m*A+g*T)*G,t[3]=(d*A-f*v-u*T)*G,t[4]=(c*I-o*W-l*P)*G,t[5]=(e*W-s*I+r*P)*G,t[6]=(m*b-p*v-g*w)*G,t[7]=(h*v-d*b+u*w)*G,t[8]=(o*k-a*I+l*E)*G,t[9]=(n*I-e*k-r*E)*G,t[10]=(p*A-x*b+g*y)*G,t[11]=(f*b-h*A-u*y)*G,t[12]=(a*P-o*N-c*E)*G,t[13]=(e*N-n*P+s*E)*G,t[14]=(x*w-p*T-m*y)*G,t[15]=(h*T-f*w+d*y)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,p=r*f,x=o*h,m=o*f,g=a*f,y=c*l,w=c*h,b=c*f,T=n.x,A=n.y,v=n.z;return s[0]=(1-(x+g))*T,s[1]=(u+b)*T,s[2]=(p-w)*T,s[3]=0,s[4]=(u-b)*A,s[5]=(1-(d+g))*A,s[6]=(m+y)*A,s[7]=0,s[8]=(p+w)*v,s[9]=(m-y)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=fs.set(s[0],s[1],s[2]).length(),a=fs.set(s[4],s[5],s[6]).length(),c=fs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Tn.copy(this);let l=1/o,h=1/a,f=1/c;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=f,Tn.elements[9]*=f,Tn.elements[10]*=f,e.setFromRotationMatrix(Tn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Mn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===Mn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ps)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mn,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===Mn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ps)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Oa.prototype.isMatrix4=!0;var oe=Oa,fs=new O,Tn=new oe,Ig=new O(0,0,0),Pg=new O(1,1,1),yi=new O,Co=new O,ln=new O,pd=new oe,md=new hn,li=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return md.setFromEuler(this),this.setFromQuaternion(md,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var Us=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lg=0,gd=new O,ps=new hn,ti=new oe,Ro=new O,hr=new O,Dg=new O,Ng=new hn,xd=new O(1,0,0),_d=new O(0,1,0),yd=new O(0,0,1),vd={type:"added"},Ug={type:"removed"},ms={type:"childadded",child:null},Rc={type:"childremoved",child:null},Ie=class i extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new li,n=new hn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new kt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(xd,t)}rotateY(t){return this.rotateOnAxis(_d,t)}rotateZ(t){return this.rotateOnAxis(yd,t)}translateOnAxis(t,e){return gd.copy(t).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xd,t)}translateY(t){return this.translateOnAxis(_d,t)}translateZ(t){return this.translateOnAxis(yd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ro.copy(t):Ro.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(hr,Ro,this.up):ti.lookAt(Ro,hr,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(ti),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vd),ms.child=t,this.dispatchEvent(ms),ms.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ug),Rc.child=t,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vd),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,Dg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,Ng,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ie.DEFAULT_UP=new O(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ke=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},Og={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Og)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Io={h:0,s:0,l:0};function Ic(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=Rh(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ic(o,r,t+1/3),this.g=Ic(o,r,t),this.b=Ic(o,r,t-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=Af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return Jt.workingToColorSpace(We.copy(this),t),Math.round(qt(We.r*255,0,255))*65536+Math.round(qt(We.g*255,0,255))*256+Math.round(qt(We.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(We.copy(this),e);let n=We.r,s=We.g,r=We.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=je){Jt.workingToColorSpace(We.copy(this),t);let e=We.r,n=We.g,s=We.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Io);let n=vr(vi.h,Io.h,e),s=vr(vi.s,Io.s,e),r=vr(vi.l,Io.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new Nt;Nt.NAMES=Af;var Ar=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},An=new O,ei=new O,Pc=new O,ni=new O,gs=new O,xs=new O,bd=new O,Lc=new O,Dc=new O,Nc=new O,Uc=new ye,Oc=new ye,Fc=new ye,ri=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),An.subVectors(t,e),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){An.subVectors(s,e),ei.subVectors(n,e),Pc.subVectors(t,e);let o=An.dot(An),a=An.dot(ei),c=An.dot(Pc),l=ei.dot(ei),h=ei.dot(Pc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ni.x),c.addScaledVector(o,ni.y),c.addScaledVector(a,ni.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Uc.setScalar(0),Oc.setScalar(0),Fc.setScalar(0),Uc.fromBufferAttribute(t,e),Oc.fromBufferAttribute(t,n),Fc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Uc,r.x),o.addScaledVector(Oc,r.y),o.addScaledVector(Fc,r.z),o}static isFrontFacing(t,e,n,s){return An.subVectors(n,e),ei.subVectors(t,e),An.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),An.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;gs.subVectors(s,n),xs.subVectors(r,n),Lc.subVectors(t,n);let c=gs.dot(Lc),l=xs.dot(Lc);if(c<=0&&l<=0)return e.copy(n);Dc.subVectors(t,s);let h=gs.dot(Dc),f=xs.dot(Dc);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(gs,o);Nc.subVectors(t,r);let u=gs.dot(Nc),p=xs.dot(Nc);if(p>=0&&u<=p)return e.copy(r);let x=u*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(xs,a);let m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return bd.subVectors(r,s),a=(f-h)/(f-h+(u-p)),e.copy(s).addScaledVector(bd,a);let g=1/(m+x+d);return o=x*g,a=d*g,e.copy(n).addScaledVector(gs,o).addScaledVector(xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(t.matrixWorld),this.union(Po)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),Lo.subVectors(this.max,ur),_s.subVectors(t.a,ur),ys.subVectors(t.b,ur),vs.subVectors(t.c,ur),bi.subVectors(ys,_s),Mi.subVectors(vs,ys),Xi.subVectors(_s,vs);let e=[0,-bi.z,bi.y,0,-Mi.z,Mi.y,0,-Xi.z,Xi.y,bi.z,0,-bi.x,Mi.z,0,-Mi.x,Xi.z,0,-Xi.x,-bi.y,bi.x,0,-Mi.y,Mi.x,0,-Xi.y,Xi.x,0];return!kc(e,_s,ys,vs,Lo)||(e=[1,0,0,0,1,0,0,0,1],!kc(e,_s,ys,vs,Lo))?!1:(Do.crossVectors(bi,Mi),e=[Do.x,Do.y,Do.z],kc(e,_s,ys,vs,Lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new O,new O,new O,new O,new O,new O,new O,new O],Cn=new O,Po=new sn,_s=new O,ys=new O,vs=new O,bi=new O,Mi=new O,Xi=new O,ur=new O,Lo=new O,Do=new O,$i=new O;function kc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$i.fromArray(i,r);let a=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),c=t.dot($i),l=e.dot($i),h=n.dot($i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Te=new O,No=new At,Fg=0,Xe=class extends Rn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ah,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=t!==void 0?Sl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)No.fromBufferAttribute(this,e),No.applyMatrix3(t),this.setXY(e,No.x,No.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ph(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lh(t,this.array)}};var Cr=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Rr=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Se=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},kg=new sn,dr=new O,Bc=new O,zn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);let e=dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(Bc)),this.expandByPoint(dr.copy(t.center).sub(Bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bg=0,bn=new oe,zc=new Ie,bs=new O,cn=new sn,fr=new sn,Fe=new O,Ae=class i extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hg(t)?Rr:Cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return zc.lookAt(t),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(cn.min,fr.min),cn.expandByPoint(Fe),Fe.addVectors(cn.max,fr.max),cn.expandByPoint(Fe)):(cn.expandByPoint(fr.min),cn.expandByPoint(fr.max))}cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Fe.fromBufferAttribute(a,l),c&&(bs.fromBufferAttribute(t,l),Fe.add(bs)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new O,c[P]=new O;let h=new O,f=new O,d=new O,u=new At,p=new At,x=new At,m=new O,g=new O;function y(P,I,N){l[P]=l[I]=l[N]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,I),d.fromBufferAttribute(n,N),u.fromBufferAttribute(r,P),p.fromBufferAttribute(r,I),x.fromBufferAttribute(r,N),f.sub(h),d.sub(h),p.sub(u),x.sub(u);let k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(k),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(k),a[P].add(m),a[I].add(m),a[N].add(m),c[P].add(g),c[I].add(g),c[N].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,I=w.length;P<I;++P){let N=w[P],k=N.start,W=N.count;for(let L=k,G=k+W;L<G;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new O,T=new O,A=new O,v=new O;function E(P){A.fromBufferAttribute(s,P),v.copy(A);let I=a[P];b.copy(I),b.sub(A.multiplyScalar(A.dot(I))).normalize(),T.crossVectors(v,I);let k=T.dot(c[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,k)}for(let P=0,I=n.count;P<I;++P)l[P]&&E(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,f=new O;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,p=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let g=0;g<h;g++)d[p++]=l[u++]}return new Xe(d,h,f)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=t(d,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ga=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ah,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Md(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Md(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Md(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ze=new O,Ir=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Sl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Er("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Er("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ph(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lh(t,this.data.array)}},Hc=new O,zg=new O,Hg=new kt,ze=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Hc.subVectors(n,e).cross(zg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Hg.getNormalMatrix(t),s=this.coplanarPoint(Hc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vg=0,In=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=Gs,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=ah,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=na,this.stencilZFail=na,this.stencilZPass=na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ze().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Fs=class extends In{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ms,pr=new O,Ss=new O,ws=new O,Es=new At,mr=new At,Cf=new oe,Uo=new O,gr=new O,Oo=new O,Sd=new At,Vc=new At,wd=new At,Pr=class extends Ie{constructor(t=new Fs){if(super(),this.isSprite=!0,this.type="Sprite",Ms===void 0){Ms=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ga(e,5);Ms.setIndex([0,1,2,0,2,3]),Ms.setAttribute("position",new Ir(n,3,0,!1)),Ms.setAttribute("uv",new Ir(n,2,3,!1))}this.geometry=Ms,this.material=t,this.center=new At(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ut('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ss.setFromMatrixScale(this.matrixWorld),Cf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ss.multiplyScalar(-ws.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Fo(Uo.set(-.5,-.5,0),ws,o,Ss,s,r),Fo(gr.set(.5,-.5,0),ws,o,Ss,s,r),Fo(Oo.set(.5,.5,0),ws,o,Ss,s,r),Sd.set(0,0),Vc.set(1,0),wd.set(1,1);let a=t.ray.intersectTriangle(Uo,gr,Oo,!1,pr);if(a===null&&(Fo(gr.set(-.5,.5,0),ws,o,Ss,s,r),Vc.set(0,1),a=t.ray.intersectTriangle(Uo,Oo,gr,!1,pr),a===null))return;let c=t.ray.origin.distanceTo(pr);c<t.near||c>t.far||e.push({distance:c,point:pr.clone(),uv:ri.getInterpolation(pr,Uo,gr,Oo,Sd,Vc,wd,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Fo(i,t,e,n,s,r){Es.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(mr.x=r*Es.x-s*Es.y,mr.y=s*Es.x+r*Es.y):mr.copy(Es),i.copy(t),i.x+=mr.x,i.y+=mr.y,i.applyMatrix4(Cf)}var si=new O,Gc=new O,ko=new O,Bo=new O,ci=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gc.copy(t).add(e).multiplyScalar(.5),ko.copy(e).sub(t).normalize(),Bo.copy(this.origin).sub(Gc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ko),a=Bo.dot(this.direction),c=-Bo.dot(ko),l=Bo.lengthSq(),h=Math.abs(1-o*o),f,d,u,p;if(h>0)if(f=o*c-a,d=o*a-c,p=r*h,f>=0)if(d>=-p)if(d<=p){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Gc).addScaledVector(ko,d),u}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,w=n.z-o.z,b=Math.abs(c),T=Math.abs(l),A=Math.abs(h),v,E,P,I,N,k,W,L,G,X,V,et;if(b>=T&&b>=A?(P=c,k=f,G=p,et=g,c>=0?(v=l,E=h,I=d,N=u,W=x,L=m,X=y,V=w):(v=h,E=l,I=u,N=d,W=m,L=x,X=w,V=y)):T>=A?(P=l,k=d,G=x,et=y,l>=0?(v=h,E=c,I=u,N=f,W=m,L=p,X=w,V=g):(v=c,E=h,I=f,N=u,W=p,L=m,X=g,V=w)):(P=h,k=u,G=m,et=w,h>=0?(v=c,E=l,I=f,N=d,W=p,L=x,X=g,V=y):(v=l,E=c,I=d,N=f,W=x,L=p,X=y,V=g)),P===0)return null;let q=v/P,tt=E/P,nt=1/P,bt=I-q*k,Ot=N-tt*k,j=W-q*G,mt=L-tt*G,vt=X-q*et,Rt=V-tt*et,gt=vt*mt-Rt*j,Ft=bt*Rt-Ot*vt,ge=j*Ot-mt*bt;if(s){if(gt<0||Ft<0||ge<0)return null}else if((gt<0||Ft<0||ge<0)&&(gt>0||Ft>0||ge>0))return null;let Pt=gt+Ft+ge;if(Pt===0)return null;let ee=nt*(gt*k+Ft*G+ge*et);return(Pt>0?ee<0:ee>0)?null:this.at(ee/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wi=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ed=new oe,qi=new ci,zo=new zn,Td=new O,Ho=new O,Vo=new O,Go=new O,Wc=new O,Wo=new O,Ad=new O,Xo=new O,Me=class extends Ie{constructor(t=new Ae,e=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Wo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Wc.fromBufferAttribute(f,t),o?Wo.addScaledVector(Wc,h):Wo.addScaledVector(Wc.sub(e),h))}e.add(Wo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(zo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(zo,Td)===null||qi.origin.distanceToSquared(Td)>(t.far-t.near)**2))&&(Ed.copy(r).invert(),qi.copy(t.ray).applyMatrix4(Ed),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,u.start),w=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let b=y,T=w;b<T;b+=3){let A=a.getX(b),v=a.getX(b+1),E=a.getX(b+2);s=$o(this,g,t,n,l,h,f,A,v,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),w=a.getX(m+1),b=a.getX(m+2);s=$o(this,o,t,n,l,h,f,y,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,u.start),w=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let b=y,T=w;b<T;b+=3){let A=b,v=b+1,E=b+2;s=$o(this,g,t,n,l,h,f,A,v,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let y=m,w=m+1,b=m+2;s=$o(this,o,t,n,l,h,f,y,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Gg(i,t,e,n,s,r,o,a){let c;if(t.side===en?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Li,a),c===null)return null;Xo.copy(a),Xo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Xo);return l<e.near||l>e.far?null:{distance:l,point:Xo.clone(),object:i}}function $o(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ho),i.getVertexPosition(c,Vo),i.getVertexPosition(l,Go);let h=Gg(i,t,e,n,Ho,Vo,Go,Ad);if(h){let f=new O;ri.getBarycoord(Ad,Ho,Vo,Go,f),s&&(h.uv=ri.getInterpolatedAttribute(s,a,c,l,f,new At)),r&&(h.uv1=ri.getInterpolatedAttribute(r,a,c,l,f,new At)),o&&(h.normal=ri.getInterpolatedAttribute(o,a,c,l,f,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};ri.getNormal(Ho,Vo,Go,d.normal),h.face=d,h.barycoord=f}return h}var xa=class extends tn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ke,h=ke,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=new zn,Wg=new At(.5,.5),qo=new O,Ei=class{constructor(t=new ze,e=new ze,n=new ze,s=new ze,r=new ze,o=new ze){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],w=r[13],b=r[14],T=r[15];if(s[0].setComponents(l-o,u-h,g-p,T-y).normalize(),s[1].setComponents(l+o,u+h,g+p,T+y).normalize(),s[2].setComponents(l+a,u+f,g+x,T+w).normalize(),s[3].setComponents(l-a,u-f,g-x,T-w).normalize(),n)s[4].setComponents(c,d,m,b).normalize(),s[5].setComponents(l-c,u-d,g-m,T-b).normalize();else if(s[4].setComponents(l-c,u-d,g-m,T-b).normalize(),e===Mn)s[5].setComponents(l+c,u+d,g+m,T+b).normalize();else if(e===Ps)s[5].setComponents(c,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);let e=Wg.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(qo.x=s.normal.x>0?t.max.x:t.min.x,qo.y=s.normal.y>0?t.max.y:t.min.y,qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cd=new oe,_a=class i{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Cd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(Cd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ei),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var dn=class extends In{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ya=new O,va=new O,Rd=new oe,xr=new ci,Yo=new zn,Xc=new O,Id=new O,Lr=class extends Ie{constructor(t=new Ae,e=new dn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ya.fromBufferAttribute(e,s-1),va.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ya.distanceTo(va);t.setAttribute("lineDistance",new Se(n,1))}else Lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,t.ray.intersectsSphere(Yo)===!1)return;Rd.copy(s).invert(),xr.copy(t.ray).applyMatrix4(Rd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=u,m=p-1;x<m;x+=l){let g=h.getX(x),y=h.getX(x+1),w=Zo(this,t,xr,c,g,y,x);w&&e.push(w)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(u),g=Zo(this,t,xr,c,x,m,p-1);g&&e.push(g)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=u,m=p-1;x<m;x+=l){let g=Zo(this,t,xr,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Zo(this,t,xr,c,p-1,u,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ya.fromBufferAttribute(a,s),va.fromBufferAttribute(a,r),e.distanceSqToSegment(ya,va,Xc,Id)>n)return;Xc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Xc);if(!(l<t.near||l>t.far))return{distance:l,point:Id.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Pd=new O,Ld=new O,Pn=class extends Lr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Pd.fromBufferAttribute(e,s),Ld.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pd.distanceTo(Ld);t.setAttribute("lineDistance",new Se(n,1))}else Lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Dr=class extends Lr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},ks=class extends In{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dd=new oe,Jc=new ci,jo=new zn,Jo=new O,Nr=class extends Ie{constructor(t=new Ae,e=new ks){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,t.ray.intersectsSphere(jo)===!1)return;Dd.copy(s).invert(),Jc.copy(t.ray).applyMatrix4(Dd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let p=d,x=u;p<x;p++){let m=l.getX(p);Jo.fromBufferAttribute(f,m),Nd(Jo,m,c,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let p=d,x=u;p<x;p++)Jo.fromBufferAttribute(f,p),Nd(Jo,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nd(i,t,e,n,s,r,o){let a=Jc.distanceSqToPoint(i);if(a<e){let c=new O;Jc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ur=class extends tn{constructor(t=[],e=Qi,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Or=class extends tn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class extends tn{constructor(t,e,n=Dn,s,r,o,a=ke,c=ke,l,h=ai,f=1){if(h!==ai&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fr=class extends hi{constructor(t,e=Dn,n=Qi,s,r,o=ke,a=ke,c,l=ai){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},kr=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bs=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(f,2));function p(x,m,g,y,w,b,T,A,v,E,P){let I=b/v,N=T/E,k=b/2,W=T/2,L=A/2,G=v+1,X=E+1,V=0,et=0,q=new O;for(let tt=0;tt<X;tt++){let nt=tt*N-W;for(let bt=0;bt<G;bt++){let Ot=bt*I-k;q[x]=Ot*y,q[m]=nt*w,q[g]=L,l.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[g]=A>0?1:-1,h.push(q.x,q.y,q.z),f.push(bt/v),f.push(1-tt/E),V+=1}}for(let tt=0;tt<E;tt++)for(let nt=0;nt<v;nt++){let bt=d+nt+G*tt,Ot=d+nt+G*(tt+1),j=d+(nt+1)+G*(tt+1),mt=d+(nt+1)+G*tt;c.push(bt,Ot,mt),c.push(Ot,j,mt),et+=6}a.addGroup(u,et,P),u+=et,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ti=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],p=0,x=[],m=n/2,g=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Se(f,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(u,2));function y(){let b=new O,T=new O,A=0,v=(e-t)/n;for(let E=0;E<=r;E++){let P=[],I=E/r,N=I*(e-t)+t;for(let k=0;k<=s;k++){let W=k/s,L=W*c+a,G=Math.sin(L),X=Math.cos(L);T.x=N*G,T.y=-I*n+m,T.z=N*X,f.push(T.x,T.y,T.z),b.set(G,v,X).normalize(),d.push(b.x,b.y,b.z),u.push(W,1-I),P.push(p++)}x.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){let I=x[P][E],N=x[P+1][E],k=x[P+1][E+1],W=x[P][E+1];(t>0||P!==0)&&(h.push(I,N,W),A+=3),(e>0||P!==r-1)&&(h.push(N,k,W),A+=3)}l.addGroup(g,A,0),g+=A}function w(b){let T=p,A=new At,v=new O,E=0,P=b===!0?t:e,I=b===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,m*I,0),d.push(0,I,0),u.push(.5,.5),p++;let N=p;for(let k=0;k<=s;k++){let L=k/s*c+a,G=Math.cos(L),X=Math.sin(L);v.x=P*X,v.y=m*I,v.z=P*G,f.push(v.x,v.y,v.z),d.push(0,I,0),A.x=G*.5+.5,A.y=X*.5*I+.5,u.push(A.x,A.y),p++}for(let k=0;k<s;k++){let W=T+k,L=N+k;b===!0?h.push(L,L+1,W):h.push(L+1,L,W),E+=3}l.addGroup(g,E,b===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Br=class i extends Ti{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Zi=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,u=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*d-o;for(let w=0;w<l;w++){let b=w*f-r;p.push(b,-y,0),x.push(0,0,1),m.push(w/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){let w=y+l*g,b=y+l*(g+1),T=y+1+l*(g+1),A=y+1+l*g;u.push(w,b,A),u.push(b,T,A)}this.setIndex(u),this.setAttribute("position",new Se(p,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ud(s))s.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ud(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function qe(i){let t={};for(let e=0;e<i.length;e++){let n=es(i[e]);for(let s in n)t[s]=n[s]}return t}function Ud(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var Rf={clone:es,merge:qe},$g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$g,this.fragmentShader=qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=Xg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new At().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ba=class extends Hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ln=class extends In{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ma=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sa=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ts(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ko(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wa=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zc:r=t,a=2*e-n;break;case jc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zc:o=t,c=2*n-e;break;case jc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,w=(-1-u)*m+(1.5+u)*x+.5*p,b=u*m-u*x;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+y*o[l+T]+w*o[c+T]+b*o[f+T];return r}},Ea=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},Ta=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Aa=class extends Ai{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*x+o[c+m]*p;return r}let d=a*2,u=t-1;for(let p=0;p!==a;++p){let x=o[l+p],m=o[c+p],g=u*d+p*2,y=f[g],w=f[g+1],b=t*d+p*2,T=h[b],A=h[b+1],v=Zg(n,e,y,T,s);r[p]=If(v,x,w,A,m)}return r}};function If(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Yg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Zg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=If(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Yg(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ts(e,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ts(t.times,Array),values:Ts(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ko(t.settings)&&(n.settings={inTangents:Ts(t.settings.inTangents,Array),outTangents:Ts(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Aa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case br:e=this.InterpolantFactoryMethodDiscrete;break;case da:e=this.InterpolantFactoryMethodLinear;break;case ea:e=this.InterpolantFactoryMethodSmooth;break;case qc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Lt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return ea;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ko(this.settings)&&(Od(this.settings.inTangents,t),Od(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ko(this.settings)&&(Fd(this.settings.inTangents,t),Fd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ut("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Ut("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&ug(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ut("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ea,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[u+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Od(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Fd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=da;var Ci=class extends fn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=br;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};Ca.prototype.ValueTypeName="color";var Ra=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};Ra.prototype.ValueTypeName="number";var Ia=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)hn.slerpFlat(r,0,o,l-a,o,l,c);return r}},zr=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends fn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=br;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};Pa.prototype.ValueTypeName="vector";var La=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],p=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pf=new La,Da=class{constructor(t){this.manager=t!==void 0?t:Pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Da.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr=class extends Ie{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vr=class extends Hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},$c=new oe,kd=new O,Bd=new O,Na=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;kd.setFromMatrixPosition(t.matrixWorld),e.position.copy(kd),Bd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){$c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix($c,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ps||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply($c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Qo=new O,ta=new hn,kn=new O,Gr=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Qo,ta,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,ta,kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Qo,ta,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,ta,kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Si=new O,zd=new At,Hd=new At,Je=class extends Gr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ds*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,zd,Hd),e.subVectors(Hd,zd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wr=class extends Gr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Kc=class extends Na{constructor(){super(new Wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ji=class extends Hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new Kc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var As=-90,Cs=1,zs=class extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(As,Cs,t,e);s.layers=this.layers,this.add(s);let r=new Je(As,Cs,t,e);r.layers=this.layers,this.add(r);let o=new Je(As,Cs,t,e);o.layers=this.layers,this.add(o);let a=new Je(As,Cs,t,e);a.layers=this.layers,this.add(a);let c=new Je(As,Cs,t,e);c.layers=this.layers,this.add(c);let l=new Je(As,Cs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ua=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uh="\\[\\]\\.:\\/",jg=new RegExp("["+Uh+"]","g"),Oh="[^"+Uh+"]",Jg="[^"+Uh.replace("\\.","")+"]",Kg=/((?:WC+[\/:])*)/.source.replace("WC",Oh),Qg=/(WCOD+)?/.source.replace("WCOD",Jg),t0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),e0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),n0=new RegExp("^"+Kg+Qg+t0+e0+"$"),i0=["material","materials","bones","map"],Qc=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jg,"")}static parseTrackName(t){let e=n0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);i0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Qc;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gS=new Float32Array(1);var Vd=new oe,Xr=class{constructor(t,e,n=0,s=1/0){this.ray=new ci(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Us,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ut("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vd),this}intersectObject(t,e=!0,n=[]){return th(t,this,n,e),n.sort(Gd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)th(t[s],this,n,e);return n.sort(Gd),n}};function Gd(i,t){return i.distance-t.distance}function th(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)th(r[o],t,e,!0)}}var Hs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vh=class Vh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Vh.prototype.isMatrix2=!0;var eh=Vh;var $r=class extends Pn{constructor(t=10,e=10,n=4473924,s=8947848){n=new Nt(n),s=new Nt(s);let r=e/2,o=t/e,a=t/2,c=[],l=[];for(let d=0,u=0,p=-a;d<=e;d++,p+=o){c.push(-a,0,p,a,0,p),c.push(p,0,-a,p,0,a);let x=d===r?n:s;x.toArray(l,u),u+=3,x.toArray(l,u),u+=3,x.toArray(l,u),u+=3,x.toArray(l,u),u+=3}let h=new Ae;h.setAttribute("position",new Se(c,3)),h.setAttribute("color",new Se(l,3));let f=new dn({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var qr=class extends Rn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Fh(i,t,e,n){let s=s0(n);switch(e){case bh:return i*t;case Sh:return i*t/s.components*s.byteLength;case Ga:return i*t/s.components*s.byteLength;case Di:return i*t*2/s.components*s.byteLength;case Wa:return i*t*2/s.components*s.byteLength;case Mh:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case Xa:return i*t*4/s.components*s.byteLength;case jr:case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:case Za:return Math.max(i,16)*Math.max(t,8)/4;case $a:case Ya:return Math.max(i,8)*Math.max(t,8)/2;case ja:case Ja:case Qa:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:case to:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case gl:case xl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yl:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case eo:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s0(i){switch(i){case rn:case xh:return{byteLength:1,components:1};case Xs:case _h:case Un:return{byteLength:2,components:1};case Ha:case Va:return{byteLength:2,components:4};case Dn:case za:case Nn:return{byteLength:4,components:1};case yh:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Qf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function o0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],x=f[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let x=f[u];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var a0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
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
#endif`,c0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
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
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v0=`#ifdef USE_IRIDESCENCE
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,I0=`#define PI 3.141592653589793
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
} // validated`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,K0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ix=`PhysicalMaterial material;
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
#endif`,sx=`uniform sampler2D dfgLUT;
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
}`,rx=`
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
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
#endif`,ax=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gx=`#if defined( USE_POINTS_UV )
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
#endif`,xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vx=`#if defined( USE_MORPHCOLORS )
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
#endif`,bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`#ifdef USE_MORPHTARGETS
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
#endif`,Sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rx=`#ifdef USE_NORMALMAP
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
#endif`,Ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ox=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xx=`float getShadowMask() {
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
}`,$x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,Yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,jx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a_=`uniform sampler2D t2D;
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform float backgroundBlurriness;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`#include <common>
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
}`,f_=`#if DEPTH_PACKING == 3200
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
}`,p_=`#define DISTANCE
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
}`,m_=`#define DISTANCE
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`uniform float scale;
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
}`,y_=`uniform vec3 diffuse;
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
}`,v_=`#include <common>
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
}`,b_=`uniform vec3 diffuse;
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
}`,M_=`#define LAMBERT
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
}`,S_=`#define LAMBERT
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
}`,w_=`#define MATCAP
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
}`,E_=`#define MATCAP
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
}`,T_=`#define NORMAL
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
}`,A_=`#define NORMAL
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
}`,C_=`#define PHONG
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
}`,R_=`#define PHONG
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
}`,I_=`#define STANDARD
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
}`,P_=`#define STANDARD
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
}`,L_=`#define TOON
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
}`,D_=`#define TOON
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
}`,N_=`uniform float size;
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
}`,U_=`uniform vec3 diffuse;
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
}`,O_=`#include <common>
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
}`,F_=`uniform vec3 color;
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
}`,k_=`uniform float rotation;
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
}`,B_=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:a0,alphahash_pars_fragment:l0,alphamap_fragment:c0,alphamap_pars_fragment:h0,alphatest_fragment:u0,alphatest_pars_fragment:d0,aomap_fragment:f0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:x0,beginnormal_vertex:_0,bsdfs:y0,iridescence_fragment:v0,bumpmap_pars_fragment:b0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:w0,clipping_planes_vertex:E0,color_fragment:T0,color_pars_fragment:A0,color_pars_vertex:C0,color_vertex:R0,common:I0,defaultnormal_vertex:P0,displacementmap_pars_vertex:L0,displacementmap_vertex:D0,emissivemap_fragment:N0,emissivemap_pars_fragment:U0,colorspace_fragment:O0,colorspace_pars_fragment:F0,envmap_fragment:k0,envmap_common_pars_fragment:B0,envmap_pars_fragment:z0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:K0,envmap_vertex:V0,fog_vertex:G0,fog_pars_vertex:W0,fog_fragment:X0,fog_pars_fragment:$0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:j0,lights_pars_begin:J0,lights_toon_fragment:Q0,lights_toon_pars_fragment:tx,lights_phong_fragment:ex,lights_phong_pars_fragment:nx,lights_physical_fragment:ix,lights_physical_pars_fragment:sx,lights_fragment_begin:rx,lights_fragment_maps:ox,lights_fragment_end:ax,lightprobes_pars_fragment:lx,logdepthbuf_fragment:cx,logdepthbuf_pars_fragment:hx,logdepthbuf_pars_vertex:ux,logdepthbuf_vertex:dx,map_fragment:fx,map_pars_fragment:px,map_particle_fragment:mx,map_particle_pars_fragment:gx,metalnessmap_fragment:xx,metalnessmap_pars_fragment:_x,morphinstance_vertex:yx,morphcolor_vertex:vx,morphnormal_vertex:bx,morphtarget_pars_vertex:Mx,morphtarget_vertex:Sx,normal_fragment_begin:wx,normal_fragment_maps:Ex,normal_pars_fragment:Tx,normal_pars_vertex:Ax,normal_vertex:Cx,normalmap_pars_fragment:Rx,clearcoat_normal_fragment_begin:Ix,clearcoat_normal_fragment_maps:Px,clearcoat_pars_fragment:Lx,iridescence_pars_fragment:Dx,opaque_fragment:Nx,packing:Ux,premultiplied_alpha_fragment:Ox,project_vertex:Fx,dithering_fragment:kx,dithering_pars_fragment:Bx,roughnessmap_fragment:zx,roughnessmap_pars_fragment:Hx,shadowmap_pars_fragment:Vx,shadowmap_pars_vertex:Gx,shadowmap_vertex:Wx,shadowmask_pars_fragment:Xx,skinbase_vertex:$x,skinning_pars_vertex:qx,skinning_vertex:Yx,skinnormal_vertex:Zx,specularmap_fragment:jx,specularmap_pars_fragment:Jx,tonemapping_fragment:Kx,tonemapping_pars_fragment:Qx,transmission_fragment:t_,transmission_pars_fragment:e_,uv_pars_fragment:n_,uv_pars_vertex:i_,uv_vertex:s_,worldpos_vertex:r_,background_vert:o_,background_frag:a_,backgroundCube_vert:l_,backgroundCube_frag:c_,cube_vert:h_,cube_frag:u_,depth_vert:d_,depth_frag:f_,distance_vert:p_,distance_frag:m_,equirect_vert:g_,equirect_frag:x_,linedashed_vert:__,linedashed_frag:y_,meshbasic_vert:v_,meshbasic_frag:b_,meshlambert_vert:M_,meshlambert_frag:S_,meshmatcap_vert:w_,meshmatcap_frag:E_,meshnormal_vert:T_,meshnormal_frag:A_,meshphong_vert:C_,meshphong_frag:R_,meshphysical_vert:I_,meshphysical_frag:P_,meshtoon_vert:L_,meshtoon_frag:D_,points_vert:N_,points_frag:U_,shadow_vert:O_,shadow_frag:F_,sprite_vert:k_,sprite_frag:B_},_t={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Wn={basic:{uniforms:qe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:qe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:qe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:qe([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:qe([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:qe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:qe([_t.points,_t.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:qe([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:qe([_t.common,_t.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:qe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:qe([_t.sprite,_t.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:qe([_t.common,_t.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:qe([_t.lights,_t.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Wn.physical={uniforms:qe([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var wl={r:0,b:0,g:0},z_=new oe,tp=new kt;tp.set(-1,0,0,0,1,0,0,0,1);function H_(i,t,e,n,s,r){let o=new Nt(0),a=s===!0?0:1,c,l,h=null,f=0,d=null;function u(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let b=y.backgroundBlurriness>0;w=t.get(w,b)}return w}function p(y){let w=!1,b=u(y);b===null?m(o,a):b&&b.isColor&&(m(b,1),w=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,w){let b=u(w);b&&b.isCubeTexture?(l===void 0&&(l=new Me(new Bs(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:es(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(z_.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(tp),l.material.toneMapped=Jt.getTransfer(b.colorSpace)!==re,(h!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Me(new Zi(2,2),new Hn({name:"BackgroundMaterial",uniforms:es(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(b.colorSpace)!==re,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,w){y.getRGB(wl,Nh(i)),e.buffers.color.setClear(wl.r,wl.g,wl.b,w,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:x,dispose:g}}function V_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(N,k,W,L,G){let X=!1,V=f(N,L,W,k);r!==V&&(r=V,l(r.object)),X=u(N,L,W,G),X&&p(N,L,W,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,b(N,k,W,L),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,k,W,L){let G=L.wireframe===!0,X=n[k.id];X===void 0&&(X={},n[k.id]=X);let V=N.isInstancedMesh===!0?N.id:0,et=X[V];et===void 0&&(et={},X[V]=et);let q=et[W.id];q===void 0&&(q={},et[W.id]=q);let tt=q[G];return tt===void 0&&(tt=d(c()),q[G]=tt),tt}function d(N){let k=[],W=[],L=[];for(let G=0;G<e;G++)k[G]=0,W[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:W,attributeDivisors:L,object:N,attributes:{},index:null}}function u(N,k,W,L){let G=r.attributes,X=k.attributes,V=0,et=W.getAttributes();for(let q in et)if(et[q].location>=0){let nt=G[q],bt=X[q];if(bt===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(bt=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(bt=N.instanceColor)),nt===void 0||nt.attribute!==bt||bt&&nt.data!==bt.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function p(N,k,W,L){let G={},X=k.attributes,V=0,et=W.getAttributes();for(let q in et)if(et[q].location>=0){let nt=X[q];nt===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(nt=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(nt=N.instanceColor));let bt={};bt.attribute=nt,nt&&nt.data&&(bt.data=nt.data),G[q]=bt,V++}r.attributes=G,r.attributesNum=V,r.index=L}function x(){let N=r.newAttributes;for(let k=0,W=N.length;k<W;k++)N[k]=0}function m(N){g(N,0)}function g(N,k){let W=r.newAttributes,L=r.enabledAttributes,G=r.attributeDivisors;W[N]=1,L[N]===0&&(i.enableVertexAttribArray(N),L[N]=1),G[N]!==k&&(i.vertexAttribDivisor(N,k),G[N]=k)}function y(){let N=r.newAttributes,k=r.enabledAttributes;for(let W=0,L=k.length;W<L;W++)k[W]!==N[W]&&(i.disableVertexAttribArray(W),k[W]=0)}function w(N,k,W,L,G,X,V){V===!0?i.vertexAttribIPointer(N,k,W,G,X):i.vertexAttribPointer(N,k,W,L,G,X)}function b(N,k,W,L){x();let G=L.attributes,X=W.getAttributes(),V=k.defaultAttributeValues;for(let et in X){let q=X[et];if(q.location>=0){let tt=G[et];if(tt===void 0&&(et==="instanceMatrix"&&N.instanceMatrix&&(tt=N.instanceMatrix),et==="instanceColor"&&N.instanceColor&&(tt=N.instanceColor)),tt!==void 0){let nt=tt.normalized,bt=tt.itemSize,Ot=t.get(tt);if(Ot===void 0)continue;let j=Ot.buffer,mt=Ot.type,vt=Ot.bytesPerElement,Rt=mt===i.INT||mt===i.UNSIGNED_INT||tt.gpuType===za;if(tt.isInterleavedBufferAttribute){let gt=tt.data,Ft=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,ge=tt.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Pt=0;Pt<q.locationSize;Pt++)g(q.location+Pt,gt.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Pt=0;Pt<q.locationSize;Pt++)m(q.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Pt=0;Pt<q.locationSize;Pt++)w(q.location+Pt,bt/q.locationSize,mt,nt,Ft*vt,(ge+bt/q.locationSize*Pt)*vt,Rt)}else{if(tt.isInstancedBufferAttribute){for(let gt=0;gt<q.locationSize;gt++)g(q.location+gt,tt.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let gt=0;gt<q.locationSize;gt++)m(q.location+gt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let gt=0;gt<q.locationSize;gt++)w(q.location+gt,bt/q.locationSize,mt,nt,bt*vt,bt/q.locationSize*gt*vt,Rt)}}else if(V!==void 0){let nt=V[et];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(q.location,nt);break;case 3:i.vertexAttrib3fv(q.location,nt);break;case 4:i.vertexAttrib4fv(q.location,nt);break;default:i.vertexAttrib1fv(q.location,nt)}}}}y()}function T(){P();for(let N in n){let k=n[N];for(let W in k){let L=k[W];for(let G in L){let X=L[G];for(let V in X)h(X[V].object),delete X[V];delete L[G]}}delete n[N]}}function A(N){if(n[N.id]===void 0)return;let k=n[N.id];for(let W in k){let L=k[W];for(let G in L){let X=L[G];for(let V in X)h(X[V].object),delete X[V];delete L[G]}}delete n[N.id]}function v(N){for(let k in n){let W=n[k];for(let L in W){let G=W[L];if(G[N.id]===void 0)continue;let X=G[N.id];for(let V in X)h(X[V].object),delete X[V];delete G[N.id]}}}function E(N){for(let k in n){let W=n[k],L=N.isInstancedMesh===!0?N.id:0,G=W[L];if(G!==void 0){for(let X in G){let V=G[X];for(let et in V)h(V[et].object),delete V[et];delete G[X]}delete W[L],Object.keys(W).length===0&&delete n[k]}}}function P(){I(),o=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function G_(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let u=0;u<h;u++)d+=l[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function W_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==On&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let E=v===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==rn&&v!==Nn&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Lt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:b,maxSamples:T,samples:A}}function X_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ze,a=new kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,w=y*4,b=g.clippingState||null;c.value=b,b=h(p,d,w,u);for(let T=0;T!==w;++T)b[T]=e[T];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=u+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,b=u;w!==x;++w,b+=4)o.copy(f[w]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var so=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ur(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bs(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Ji});r.uniforms.tEquirect.value=e;let o=new Me(s,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=Qe),new zs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Lf=256,$_=3,q_=20,ep=256,np=16,Y_=3,Z_=new O,j_=new Nt,Tl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zs(1,10,null),this._boxMesh=new Me(new Bs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Z_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,u=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(j_));let m=new zs(n,s,h);return m.position.copy(a),m.update(c,t),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=u,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lf,Ih(t))}_fromTexture(t,e){t.mapping===Qi||t.mapping===Ws?this._setSize(t.image.length===0?Lf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Df(t,!1,!1),n=Math.log2(t)-$_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Df(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Qi||t.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=J_(),this._integrationMaterial=K_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/np);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Y_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(ep*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Q_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Df(i,t,e){return new so(i,{minFilter:ui,generateMipmaps:t,type:Un,colorSpace:Mr,depthBuffer:e})}function ro(i,t,e){return new Hn({name:i,uniforms:t,vertexShader:Wt.cube_vert,fragmentShader:e,side:en,blending:Ji,depthTest:!1,depthWrite:!1})}function J_(){return ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ep}u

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
	`)}function K_(){return ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:np}},`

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
	`)}function Q_(){return ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${q_}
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
	`)}function Nf(){return ro("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uf(){return ro("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ty(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Fa||u===ka)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new so(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",l),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===Fa||u===ka,x=u===Qi||u===Ws;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Tl(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new Tl(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,u){return u===Fa?d.mapping=Qi:u===ka&&(d.mapping=Ws),d}function c(d){let u=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&u++;return u===p}function l(d){let u=d.target;u.removeEventListener("dispose",l);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function ey(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_r("WebGLRenderer: "+n+" extension not supported."),s}}}function ny(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,w=m.count>=65535?Rr:Cr,b=new w(Math.ceil(y/3)*6,1),T=b.array;if(x!==null){let v=x.array;g=x.version;for(let E=0,P=0;E<y;E+=3){let I=v[E+0],N=v[E+1],k=v[E+2];T[P++]=I,T[P++]=N,T[P++]=N,T[P++]=k,T[P++]=k,T[P++]=I}}else{g=m.version;for(let v=0,E=0;v<y;v+=3){let P=v+0,I=v+1,N=v+2;T[E++]=P,T[E++]=I,T[E++]=I,T[E++]=N,T[E++]=N,T[E++]=P}}b.version=g;let A=r.get(p);A&&t.remove(A),r.set(p,b)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function u(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:u}}function iy(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*o,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let x=0;for(let m=0;m<u;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function sy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ut("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ry(i,t,e){let n=new WeakMap,s=new ye;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let P=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;u===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let b=a.attributes.position.count*w,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*T*4*f),v=new Tr(A,b,T,f);v.type=Nn,v.needsUpdate=!0;let E=w*4;for(let I=0;I<f;I++){let N=m[I],k=g[I],W=y[I],L=b*T*4*I;for(let G=0;G<N.count;G++){let X=G*E;u===!0&&(s.fromBufferAttribute(N,G),A[L+X+0]=s.x,A[L+X+1]=s.y,A[L+X+2]=s.z,A[L+X+3]=0),p===!0&&(s.fromBufferAttribute(k,G),A[L+X+4]=s.x,A[L+X+5]=s.y,A[L+X+6]=s.z,A[L+X+7]=0),x===!0&&(s.fromBufferAttribute(W,G),A[L+X+8]=s.x,A[L+X+9]=s.y,A[L+X+10]=s.z,A[L+X+11]=W.itemSize===4?s.w:1)}}d={count:f,texture:v,size:new At(b,T)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let p=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function oy(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,d=t.get(l,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var ay={[ch]:"LINEAR_TONE_MAPPING",[hh]:"REINHARD_TONE_MAPPING",[uh]:"CINEON_TONE_MAPPING",[dh]:"ACES_FILMIC_TONE_MAPPING",[ph]:"AGX_TONE_MAPPING",[mh]:"NEUTRAL_TONE_MAPPING",[fh]:"CUSTOM_TONE_MAPPING"};function ly(i,t,e,n,s,r){let o=new un(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Ae;h.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Se([0,2,0,0,2,0],2));let f=new ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Me(h,f),u=new Wr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,w=[],b=!1;this.setSize=function(T,A){o.setSize(T,A),a!==null&&a.setSize(T,A),c!==null&&c.setSize(T,A);for(let v=0;v<w.length;v++){let E=w[v];E.setSize&&E.setSize(T,A)}},this.setEffects=function(T){w=T,b=w.length>0&&w[0].isRenderPass===!0;let A=o.width,v=o.height;w.length>0&&a===null&&(a=new un(A,v,{type:Un,depthBuffer:!1,stencilBuffer:!1}),c=new un(A,v,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&w.some(P=>P.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&l===null&&(l=new hi(A,v),r===!0&&(l.format=di,l.type=ts)),o.dispose(),o.depthTexture=E?l:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let P=0;P<w.length;P++){let I=w[P];I.setSize&&I.setSize(A,v),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(T,A){if(m||T.toneMapping===Vn&&w.length===0)return!1;if(y=A,A!==null){let v=A.width,E=A.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return b===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Vn,!0},this.hasRenderPass=function(){return b},this.end=function(T,A){T.toneMapping=g,m=!0;let v=o,E=a;for(let P=0;P<w.length;P++){let I=w[P];I.enabled!==!1&&(I.render(T,E,v,A),I.needsSwap!==!1&&(v=E,E=E===a?c:a))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,f.defines={},Jt.getTransfer(p)===re&&(f.defines.SRGB_TRANSFER="");let P=ay[x];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(y),T.render(d,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var ip=new tn,sp=new hi(1,1),rp=new Fr(1),op=new Tr,ap=new ma,lp=new Ur,Of=[],Ff=[],kf=new Float32Array(16),Bf=new Float32Array(9),zf=new Float32Array(4);function qs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Of[s];if(r===void 0&&(r=new Float32Array(s),Of[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Cl(i,t){let e=Ff[t];e===void 0&&(e=new Int32Array(t),Ff[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function cy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function fy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;zf.set(n),i.uniformMatrix2fv(this.addr,!1,zf),Le(e,n)}}function py(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Bf.set(n),i.uniformMatrix3fv(this.addr,!1,Bf),Le(e,n)}}function my(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;kf.set(n),i.uniformMatrix4fv(this.addr,!1,kf),Le(e,n)}}function gy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function vy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function by(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function My(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function Sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function Rl(i){return i.version===0&&(i.compareFunction=Th,i.needsUpdate=!0),i}function wy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rl(sp):r=ip,e.setTexture2D(t||r,s)}function Ey(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ap,s)}function Ty(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rl(rp):r=lp,e.setTextureCube(t||r,s)}function Ay(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||op,s)}function Cy(i){switch(i){case 5126:return cy;case 35664:return hy;case 35665:return uy;case 35666:return dy;case 35674:return fy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return xy;case 35668:case 35672:return _y;case 35669:case 35673:return yy;case 5125:return vy;case 36294:return by;case 36295:return My;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ay}}function Ry(i,t){i.uniform1fv(this.addr,t)}function Iy(i,t){let e=qs(t,this.size,2);i.uniform2fv(this.addr,e)}function Py(i,t){let e=qs(t,this.size,3);i.uniform3fv(this.addr,e)}function Ly(i,t){let e=qs(t,this.size,4);i.uniform4fv(this.addr,e)}function Dy(i,t){let e=qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ny(i,t){let e=qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Uy(i,t){let e=qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Oy(i,t){i.uniform1iv(this.addr,t)}function Fy(i,t){i.uniform2iv(this.addr,t)}function ky(i,t){i.uniform3iv(this.addr,t)}function By(i,t){i.uniform4iv(this.addr,t)}function zy(i,t){i.uniform1uiv(this.addr,t)}function Hy(i,t){i.uniform2uiv(this.addr,t)}function Vy(i,t){i.uniform3uiv(this.addr,t)}function Gy(i,t){i.uniform4uiv(this.addr,t)}function Wy(i,t,e){let n=this.cache,s=t.length,r=Cl(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Rl(sp):o=ip;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Xy(i,t,e){let n=this.cache,s=t.length,r=Cl(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ap,r[o])}function $y(i,t,e){let n=this.cache,s=t.length,r=Cl(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Rl(rp):o=lp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function qy(i,t,e){let n=this.cache,s=t.length,r=Cl(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||op,r[o])}function Yy(i){switch(i){case 5126:return Ry;case 35664:return Iy;case 35665:return Py;case 35666:return Ly;case 35674:return Dy;case 35675:return Ny;case 35676:return Uy;case 5124:case 35670:return Oy;case 35667:case 35671:return Fy;case 35668:case 35672:return ky;case 35669:case 35673:return By;case 5125:return zy;case 36294:return Hy;case 36295:return Vy;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Wy;case 35679:case 36299:case 36307:return Xy;case 35680:case 36300:case 36308:case 36293:return $y;case 36289:case 36303:case 36311:case 36292:return qy}}var Xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cy(e.type)}},$h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yy(e.type)}},qh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Gh=/(\w+)(\])?(\[|\.)?/g;function Hf(i,t){i.seq.push(t),i.map[t.id]=t}function Zy(i,t,e){let n=i.name,s=n.length;for(Gh.lastIndex=0;;){let r=Gh.exec(n),o=Gh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Hf(e,l===void 0?new Xh(a,i,t):new $h(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new qh(a),Hf(e,f)),e=f}}}var $s=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Zy(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Vf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var jy=37297,Jy=0;function Ky(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Gf=new kt;function Qy(i){Jt._getMatrix(Gf,Jt.workingColorSpace,i);let t=`mat3( ${Gf.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case Sr:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ky(i.getShaderSource(t),a)}else return r}function tv(i,t){let e=Qy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ev={[ch]:"Linear",[hh]:"Reinhard",[uh]:"Cineon",[dh]:"ACESFilmic",[ph]:"AgX",[mh]:"Neutral",[fh]:"Custom"};function nv(i,t){let e=ev[t];return e===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var El=new O;function iv(){Jt.getLuminanceCoefficients(El);let i=El.x.toFixed(4),t=El.y.toFixed(4),e=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function rv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ov(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function io(i){return i!==""}function Xf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $f(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var av=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(i){return i.replace(av,lv)}function lv(i,t){let e=Wt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yh(e)}var cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qf(i){return i.replace(cv,hv)}function hv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var uv={[Yr]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function dv(i){return uv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fv={[Ws]:"ENVMAP_MODE_REFRACTION"};function pv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mv={[lh]:"ENVMAP_BLENDING_MULTIPLY",[df]:"ENVMAP_BLENDING_MIX",[ff]:"ENVMAP_BLENDING_ADD"};function gv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":mv[i.combine]||"ENVMAP_BLENDING_NONE"}function xv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=dv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=pv(e),f=gv(e),d=sv(e),u=rv(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(io).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(io).join(`
`),m.length>0&&(m+=`
`)):(x=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),m=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?nv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,tv("linearToOutputTexel",e.outputColorSpace),iv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(io).join(`
`)),o=Yh(o),o=Xf(o,e),o=$f(o,e),a=Yh(a),a=Xf(a,e),a=$f(a,e),o=qf(o),a=qf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,w=g+m+a,b=Vf(s,s.VERTEX_SHADER,y),T=Vf(s,s.FRAGMENT_SHADER,w);s.attachShader(p,b),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(I){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(b)||"",W=s.getShaderInfoLog(T)||"",L=N.trim(),G=k.trim(),X=W.trim(),V=!0,et=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,T);else{let q=Wf(s,b,"vertex"),tt=Wf(s,T,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+q+`
`+tt)}else L!==""?Lt("WebGLProgram: Program Info Log:",L):(G===""||X==="")&&(et=!1);et&&(I.diagnostics={runnable:V,programLog:L,vertexShader:{log:G,prefix:x},fragmentShader:{log:X,prefix:m}})}s.deleteShader(b),s.deleteShader(T),v=new $s(s,p),E=ov(s,p)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,jy)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=T,this}var _v=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jh(t),e.set(t,n)),n}},jh=class{constructor(t){this.id=_v++,this.code=t,this.usedTimes=0}};function yv(i){return i===Di||i===to||i===eo}function vv(i,t,e,n,s,r){let o=new Us,a=new Zh,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,E,P,I,N,k){let W=I.fog,L=N.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=t.get(v.envMap||G,X),et=d[v.type],q=n.precision;v.precision!==null&&(q=n.getMaxPrecision(v.precision),q!==v.precision&&Lt("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let tt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,nt=tt!==void 0?tt.length:0,bt=0;L.morphAttributes.position!==void 0&&(bt=1),L.morphAttributes.normal!==void 0&&(bt=2),L.morphAttributes.color!==void 0&&(bt=3);let Ot,j,mt,vt;if(et){let xt=Wn[et];Ot=xt.vertexShader,j=xt.fragmentShader}else{Ot=v.vertexShader,j=v.fragmentShader;let xt=a.getVertexShaderStage(v),he=a.getFragmentShaderStage(v);a.update(v,xt,he),mt=xt.id,vt=he.id}let Rt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Ft=N.isInstancedMesh===!0,ge=N.isBatchedMesh===!0,Pt=!!v.map,ee=!!v.matcap,se=!!V,$t=se&&V.isPMREMTexture===!0,we=!!v.aoMap,Ce=!!v.lightMap,nn=!!v.bumpMap&&v.wireframe===!1,ve=!!v.normalMap,Fn=!!v.displacementMap,Ne=!!v.emissiveMap,gn=!!v.metalnessMap,xn=!!v.roughnessMap,_n=v.anisotropy>0,F=v.clearcoat>0,yn=v.diffuseRoughness>0,xe=v.dispersion>0,_e=v.retroreflectivity>0,pt=v.iridescence>0,Re=v.sheen>0,Dt=v.transmission>0,Bt=_n&&!!v.anisotropyMap,R=F&&!!v.clearcoatMap,M=F&&!!v.clearcoatNormalMap,z=F&&!!v.clearcoatRoughnessMap,it=yn&&!!v.diffuseRoughnessMap,Q=pt&&!!v.iridescenceMap,ot=pt&&!!v.iridescenceThicknessMap,dt=Re&&!!v.sheenColorMap,Z=Re&&!!v.sheenRoughnessMap,J=!!v.specularMap,ct=!!v.specularColorMap,D=!!v.specularIntensityMap,K=Dt&&!!v.transmissionMap,Y=Dt&&!!v.thicknessMap,ht=!!v.gradientMap,rt=!!v.alphaMap,at=v.alphaTest>0,Tt=!!v.alphaHash,Gt=!!v.extensions,st=Vn;v.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(st=i.toneMapping);let It=$t?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ht={shaderID:et,shaderType:v.type,shaderName:v.name,vertexShader:Ot,fragmentShader:j,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:vt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:ge,batchingColor:ge&&N._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&N.instanceColor!==null,instancingMorph:Ft&&N.morphTexture!==null,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pt,matcap:ee,envMap:se,envMapMode:se&&V.mapping,envMapPMREM:$t,envMapMaxLod:$t?It.length-1:null,envMapSize:$t?It[0].width:null,aoMap:we,lightMap:Ce,bumpMap:nn,normalMap:ve,displacementMap:Fn,emissiveMap:Ne,normalMapObjectSpace:ve&&v.normalMapType===gf,normalMapTangentSpace:ve&&v.normalMapType===Ml,packedNormalMap:ve&&v.normalMapType===Ml&&yv(v.normalMap.format),metalnessMap:gn,roughnessMap:xn,anisotropy:_n,anisotropyMap:Bt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:z,diffuseRoughness:yn,diffuseRoughnessMap:it,dispersion:xe,retroreflection:_e,iridescence:pt,iridescenceMap:Q,iridescenceThicknessMap:ot,sheen:Re,sheenColorMap:dt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ct,specularIntensityMap:D,transmission:Dt,transmissionMap:K,thicknessMap:Y,gradientMap:ht,opaque:v.transparent===!1&&v.blending===Gs&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:at,alphaHash:Tt,combine:v.combine,mapUv:Pt&&u(v.map.channel),aoMapUv:we&&u(v.aoMap.channel),lightMapUv:Ce&&u(v.lightMap.channel),bumpMapUv:nn&&u(v.bumpMap.channel),normalMapUv:ve&&u(v.normalMap.channel),displacementMapUv:Fn&&u(v.displacementMap.channel),emissiveMapUv:Ne&&u(v.emissiveMap.channel),metalnessMapUv:gn&&u(v.metalnessMap.channel),roughnessMapUv:xn&&u(v.roughnessMap.channel),anisotropyMapUv:Bt&&u(v.anisotropyMap.channel),clearcoatMapUv:R&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&u(v.sheenRoughnessMap.channel),specularMapUv:J&&u(v.specularMap.channel),specularColorMapUv:ct&&u(v.specularColorMap.channel),specularIntensityMapUv:D&&u(v.specularIntensityMap.channel),transmissionMapUv:K&&u(v.transmissionMap.channel),thicknessMapUv:Y&&u(v.thicknessMap.channel),alphaMapUv:rt&&u(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ve||_n),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Pt||rt),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&ve===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:bt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:k.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Pt&&v.map.isVideoTexture===!0&&Jt.getTransfer(v.map.colorSpace)===re,decodeVideoTextureEmissive:Ne&&v.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(v.emissiveMap.colorSpace)===re,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===$e,flipSided:v.side===en,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Gt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&v.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function x(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)E.push(P),E.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(E,v),g(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function m(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function g(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let E=d[v.type],P;if(E){let I=Wn[E];P=Rf.clone(I.uniforms)}else P=v.uniforms;return P}function w(v,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new xv(i,E,v,s),l.push(P),h.set(E,P)),P}function b(v){if(--v.usedTimes===0){let E=l.indexOf(v);l[E]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function A(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:l,dispose:A}}function bv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Mv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Zf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,p,x,m,g){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:u,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[t]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=p,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function c(d,u,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let w=a(d,u,p,x,m,g);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function l(d,u,p,x,m,g){let y=a(d,u,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,u){e.length>1&&e.sort(d||Mv),n.length>1&&n.sort(u||Zf),s.length>1&&s.sort(u||Zf)}function f(){for(let d=t,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function Sv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new jf,i.set(n,[o])):s>=r.length?(o=new jf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function wv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Nt};break;case"SpotLight":e={position:new O,direction:new O,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Ev(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Tv=0;function Av(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cv(i){let t=new wv,e=Ev(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new oe,o=new oe;function a(l){let h=0,f=0,d=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let u=0,p=0,x=0,m=0,g=0,y=0,w=0,b=0,T=0,A=0,v=0,E=0,P=0,I=0;l.sort(Av);for(let k=0,W=l.length;k<W;k++){let L=l[k],G=L.color,X=L.intensity,V=L.distance,et=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Di?et=L.shadow.map.texture:et=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=G.r*X,f+=G.g*X,d+=G.b*X;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],X);I++}else if(L.isSunLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let tt=L.shadow,nt=e.get(L);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[p]=nt,n.sunShadowMap[p]=et;let bt=tt.getViewportCount();for(let Ot=0;Ot<bt;Ot++)n.sunShadowMatrix[x+Ot]=tt.getMatrix(Ot),n.sunShadowCascade[x+Ot]=tt._cascadeData[Ot];x+=bt,p++}n.sun[u]=q,u++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let tt=L.shadow,nt=e.get(L);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,n.directionalShadow[m]=nt,n.directionalShadowMap[m]=et,n.directionalShadowMatrix[m]=L.shadow.matrix,T++}n.directional[m]=q,m++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(G).multiplyScalar(X),q.distance=V,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[y]=q;let tt=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,tt.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[y]=tt.matrix,L.castShadow){let nt=e.get(L);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,n.spotShadow[y]=nt,n.spotShadowMap[y]=et,v++}y++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(G).multiplyScalar(X),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=q,w++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let tt=L.shadow,nt=e.get(L);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,nt.shadowCameraNear=tt.camera.near,nt.shadowCameraFar=tt.camera.far,n.pointShadow[g]=nt,n.pointShadowMap[g]=et,n.pointShadowMatrix[g]=L.shadow.matrix,A++}n.point[g]=q,g++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(X),q.groundColor.copy(L.groundColor).multiplyScalar(X),n.hemi[b]=q,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let N=n.hash;(N.sunLength!==u||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==y||N.rectAreaLength!==w||N.hemiLength!==b||N.numSunShadows!==p||N.numDirectionalShadows!==T||N.numPointShadows!==A||N.numSpotShadows!==v||N.numSpotMaps!==E||N.numLightProbes!==I)&&(n.sun.length=u,n.directional.length=m,n.spot.length=y,n.rectArea.length=w,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-P,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=I,N.sunLength=u,N.directionalLength=m,N.pointLength=g,N.spotLength=y,N.rectAreaLength=w,N.hemiLength=b,N.numSunShadows=p,N.numDirectionalShadows=T,N.numPointShadows=A,N.numSpotShadows=v,N.numSpotMaps=E,N.numLightProbes=I,n.version=Tv++)}function c(l,h){let f=0,d=0,u=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,w=l.length;y<w;y++){let b=l[y];if(b.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),f++}else if(b.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(b.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function Jf(i){let t=new Cv(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function c(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Rv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Jf(i),t.set(s,[a])):r>=o.length?(a=new Jf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pv=`uniform sampler2D shadow_pass;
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
}`,Lv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Dv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Kf=new oe,no=new O,Wh=new O;function Nv(i,t,e){let n=new Ei,s=new At,r=new At,o=new ye,a=new Ma,c=new Sa,l={},h=e.maxTextureSize,f={[Li]:en,[en]:Li,[$e]:$e},d=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Iv,fragmentShader:Pv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ae;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Me(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yr;let g=this.type;this.render=function(A,v,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===$d&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yr);let P=i.getRenderTarget(),I=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ji),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let W=g!==this.type;W&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=A.length;L<G;L++){let X=A[L],V=X.shadow;if(V===void 0){Lt("WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let et=V.getFrameExtents();s.multiply(et),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,V.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||W===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Vs){if(X.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new un(s.x,s.y,{format:Di,type:Un,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),V.map.texture.name=X.name+".shadowMap",V.map.depthTexture=new hi(s.x,s.y,Nn),V.map.depthTexture.name=X.name+".shadowMapDepth",V.map.depthTexture.format=ai,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ke,V.map.depthTexture.magFilter=ke}else X.isPointLight?(V.map=new so(s.x),V.map.depthTexture=new Fr(s.x,Dn)):(V.map=new un(s.x,s.y),V.map.depthTexture=new hi(s.x,s.y,Dn)),V.map.depthTexture.name=X.name+".shadowMap",V.map.depthTexture.format=ai,this.type===Yr?(V.map.depthTexture.compareFunction=q?Eh:wh,V.map.depthTexture.minFilter=Qe,V.map.depthTexture.magFilter=Qe):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ke,V.map.depthTexture.magFilter=ke);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let tt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();X.isPointLight!==!0&&V.updateMatrices(X,E);let nt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:E.layers;for(let bt=0;bt<tt;bt++){let Ot=V.getCamera(bt);if(X.isPointLight){let j=V.camera,mt=V.matrix,vt=X.distance||j.far;vt!==j.far&&(j.far=vt,j.updateProjectionMatrix()),no.setFromMatrixPosition(X.matrixWorld),j.position.copy(no),Wh.copy(j.position),Wh.add(Lv[bt]),j.up.copy(Dv[bt]),j.lookAt(Wh),j.updateMatrixWorld(),mt.makeTranslation(-no.x,-no.y,-no.z),Kf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Kf,j.coordinateSystem,j.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(V.map),i.clear());let j=V.getViewport(bt);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),k.viewport(o)}n=V.getFrustum(bt),b(v,E,Ot,X,nt,this.type)}V.isPointLightShadow!==!0&&this.type===Vs&&y(V,E),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,I,N)};function y(A,v){let E=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null?A.mapPass=new un(s.x,s.y,{format:Di,type:Un}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(v,null,E,d,x,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(v,null,E,u,x,null)}function w(A,v,E,P){let I=null,N=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)I=N;else if(I=E.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let k=I.uuid,W=v.uuid,L=l[k];L===void 0&&(L={},l[k]=L);let G=L[W];G===void 0&&(G=I.clone(),L[W]=G,v.addEventListener("dispose",T)),I=G}if(I.visible=v.visible,I.wireframe=v.wireframe,P===Vs?I.side=v.shadowSide!==null?v.shadowSide:v.side:I.side=v.shadowSide!==null?v.shadowSide:f[v.side],I.alphaMap=v.alphaMap,I.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,I.map=v.map,I.clipShadows=v.clipShadows,I.clippingPlanes=v.clippingPlanes,I.clipIntersection=v.clipIntersection,I.displacementMap=v.displacementMap,I.displacementScale=v.displacementScale,I.displacementBias=v.displacementBias,I.wireframeLinewidth=v.wireframeLinewidth,I.linewidth=v.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let k=i.properties.get(I);k.light=E}return I}function b(A,v,E,P,I,N){if(A.visible===!1)return;if(A.layers.test(I)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===Vs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let L=t.update(A),G=A.material;if(Array.isArray(G)){let X=L.groups;for(let V=0,et=X.length;V<et;V++){let q=X[V],tt=G[q.materialIndex];if(tt&&tt.visible){let nt=w(A,tt,P,N);A.onBeforeShadow(i,A,v,E,L,nt,q),i.renderBufferDirect(E,null,L,nt,A,q),A.onAfterShadow(i,A,v,E,L,nt,q)}}}else if(G.visible){let X=w(A,G,P,N);A.onBeforeShadow(i,A,v,E,L,X,null),i.renderBufferDirect(E,null,L,X,A,null),A.onAfterShadow(i,A,v,E,L,X,null)}}let W=A.children;for(let L=0,G=W.length;L<G;L++)b(W[L],v,E,P,I,N)}function T(A){A.target.removeEventListener("dispose",T);for(let E in l){let P=l[E],I=A.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function Uv(i,t){function e(){let D=!1,K=new ye,Y=null,ht=new ye(0,0,0,0);return{setMask:function(rt){Y!==rt&&!D&&(i.colorMask(rt,rt,rt,rt),Y=rt)},setLocked:function(rt){D=rt},setClear:function(rt,at,Tt,Gt,st){st===!0&&(rt*=Gt,at*=Gt,Tt*=Gt),K.set(rt,at,Tt,Gt),ht.equals(K)===!1&&(i.clearColor(rt,at,Tt,Gt),ht.copy(K))},reset:function(){D=!1,Y=null,ht.set(-1,0,0,0)}}}function n(){let D=!1,K=!1,Y=null,ht=null,rt=null;return{setReversed:function(at){if(K!==at){let Tt=t.get("EXT_clip_control");at?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),K=at;let Gt=rt;rt=null,this.setClear(Gt)}},getReversed:function(){return K},setTest:function(at){at?gt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(at){Y!==at&&!D&&(i.depthMask(at),Y=at)},setFunc:function(at){if(K&&(at=Tf[at]),ht!==at){switch(at){case ia:i.depthFunc(i.NEVER);break;case sa:i.depthFunc(i.ALWAYS);break;case ra:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case oa:i.depthFunc(i.EQUAL);break;case aa:i.depthFunc(i.GEQUAL);break;case la:i.depthFunc(i.GREATER);break;case ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=at}},setLocked:function(at){D=at},setClear:function(at){rt!==at&&(rt=at,K&&(at=1-at),i.clearDepth(at))},reset:function(){D=!1,Y=null,ht=null,rt=null,K=!1}}}function s(){let D=!1,K=null,Y=null,ht=null,rt=null,at=null,Tt=null,Gt=null,st=null;return{setTest:function(It){D||(It?gt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(It){K!==It&&!D&&(i.stencilMask(It),K=It)},setFunc:function(It,Ht,xt){(Y!==It||ht!==Ht||rt!==xt)&&(i.stencilFunc(It,Ht,xt),Y=It,ht=Ht,rt=xt)},setOp:function(It,Ht,xt){(at!==It||Tt!==Ht||Gt!==xt)&&(i.stencilOp(It,Ht,xt),at=It,Tt=Ht,Gt=xt)},setLocked:function(It){D=It},setClear:function(It){st!==It&&(i.clearStencil(It),st=It)},reset:function(){D=!1,K=null,Y=null,ht=null,rt=null,at=null,Tt=null,Gt=null,st=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},f={},d={},u=new WeakMap,p=[],x=null,m=!1,g=null,y=null,w=null,b=null,T=null,A=null,v=null,E=new Nt(0,0,0),P=0,I=!1,N=null,k=null,W=null,L=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,et=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=et>=1):q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=et>=2);let tt=null,nt={},bt=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),j=new ye().fromArray(bt),mt=new ye().fromArray(Ot);function vt(D,K,Y,ht){let rt=new Uint8Array(4),at=i.createTexture();i.bindTexture(D,at),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<Y;Tt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(K+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return at}let Rt={};Rt[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),o.setFunc(Is),nn(!1),ve(nh),gt(i.CULL_FACE),we(Ji);function gt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ft(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function ge(D,K){return d[D]!==K?(i.bindFramebuffer(D,K),d[D]=K,D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=K),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Pt(D,K){let Y=p,ht=!1;if(D){Y=u.get(K),Y===void 0&&(Y=[],u.set(K,Y));let rt=D.textures;if(Y.length!==rt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Tt=rt.length;at<Tt;at++)Y[at]=i.COLOR_ATTACHMENT0+at;Y.length=rt.length,ht=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ht=!0);ht&&i.drawBuffers(Y)}function ee(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let se={[Ki]:i.FUNC_ADD,[Yd]:i.FUNC_SUBTRACT,[Zd]:i.FUNC_REVERSE_SUBTRACT};se[jd]=i.MIN,se[Jd]=i.MAX;let $t={[Kd]:i.ZERO,[Qd]:i.ONE,[tf]:i.SRC_COLOR,[oh]:i.SRC_ALPHA,[af]:i.SRC_ALPHA_SATURATE,[rf]:i.DST_COLOR,[nf]:i.DST_ALPHA,[ef]:i.ONE_MINUS_SRC_COLOR,[ah]:i.ONE_MINUS_SRC_ALPHA,[of]:i.ONE_MINUS_DST_COLOR,[sf]:i.ONE_MINUS_DST_ALPHA,[lf]:i.CONSTANT_COLOR,[cf]:i.ONE_MINUS_CONSTANT_COLOR,[hf]:i.CONSTANT_ALPHA,[uf]:i.ONE_MINUS_CONSTANT_ALPHA};function we(D,K,Y,ht,rt,at,Tt,Gt,st,It){if(D===Ji){m===!0&&(Ft(i.BLEND),m=!1);return}if(m===!1&&(gt(i.BLEND),m=!0),D!==qd){if(D!==g||It!==I){if((y!==Ki||T!==Ki)&&(i.blendEquation(i.FUNC_ADD),y=Ki,T=Ki),It)switch(D){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ih:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ut("WebGLState: Invalid blending: ",D);break}else switch(D){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ih:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",D);break}w=null,b=null,A=null,v=null,E.set(0,0,0),P=0,g=D,I=It}return}rt=rt||K,at=at||Y,Tt=Tt||ht,(K!==y||rt!==T)&&(i.blendEquationSeparate(se[K],se[rt]),y=K,T=rt),(Y!==w||ht!==b||at!==A||Tt!==v)&&(i.blendFuncSeparate($t[Y],$t[ht],$t[at],$t[Tt]),w=Y,b=ht,A=at,v=Tt),(Gt.equals(E)===!1||st!==P)&&(i.blendColor(Gt.r,Gt.g,Gt.b,st),E.copy(Gt),P=st),g=D,I=!1}function Ce(D,K){D.side===$e?Ft(i.CULL_FACE):gt(i.CULL_FACE);let Y=D.side===en;K&&(Y=!Y),nn(Y),D.blending===Gs&&D.transparent===!1?we(Ji):we(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let ht=D.stencilWrite;a.setTest(ht),ht&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ne(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function nn(D){N!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),N=D)}function ve(D){D!==Wd?(gt(i.CULL_FACE),D!==k&&(D===nh?i.cullFace(i.BACK):D===Xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),k=D}function Fn(D){D!==W&&(V&&i.lineWidth(D),W=D)}function Ne(D,K,Y){D?(gt(i.POLYGON_OFFSET_FILL),(L!==K||G!==Y)&&(L=K,G=Y,o.getReversed()&&(K=-K,Y=-Y),i.polygonOffset(K,Y))):Ft(i.POLYGON_OFFSET_FILL)}function gn(D){D?gt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function xn(D){D===void 0&&(D=i.TEXTURE0+X-1),tt!==D&&(i.activeTexture(D),tt=D)}function _n(D,K,Y){Y===void 0&&(tt===null?Y=i.TEXTURE0+X-1:Y=tt);let ht=nt[Y];ht===void 0&&(ht={type:void 0,texture:void 0},nt[Y]=ht),(ht.type!==D||ht.texture!==K)&&(tt!==Y&&(i.activeTexture(Y),tt=Y),i.bindTexture(D,K||Rt[D]),ht.type=D,ht.texture=K)}function F(){let D=nt[tt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function yn(){try{i.compressedTexImage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function xe(){try{i.compressedTexImage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function _e(){try{i.texSubImage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function pt(){try{i.texSubImage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function Bt(){try{i.texStorage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function R(){try{i.texStorage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function M(){try{i.texImage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function z(){try{i.texImage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function it(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function Q(D,K){f[D]!==K&&(i.pixelStorei(D,K),f[D]=K)}function ot(D){j.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),j.copy(D))}function dt(D){mt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),mt.copy(D))}function Z(D,K){let Y=l.get(K);Y===void 0&&(Y=new WeakMap,l.set(K,Y));let ht=Y.get(D);ht===void 0&&(ht=i.getUniformBlockIndex(K,D.name),i.uniformBlockBinding(K,ht,ht),Y.set(D,ht))}function J(D,K,Y){let rt=l.get(K).get(D);c[rt]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,rt,Y),c[rt]=Y)}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},tt=null,nt={},d={},c={},u=new WeakMap,p=[],x=null,m=!1,g=null,y=null,w=null,b=null,T=null,A=null,v=null,E=new Nt(0,0,0),P=0,I=!1,N=null,k=null,W=null,L=null,G=null,j.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:Ft,bindFramebuffer:ge,drawBuffers:Pt,useProgram:ee,setBlending:we,setMaterial:Ce,setFlipSided:nn,setCullFace:ve,setLineWidth:Fn,setPolygonOffset:Ne,setScissorTest:gn,activeTexture:xn,bindTexture:_n,unbindTexture:F,compressedTexImage2D:yn,compressedTexImage3D:xe,texImage2D:M,texImage3D:z,pixelStorei:Q,getParameter:it,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Bt,texStorage3D:R,texSubImage2D:_e,texSubImage3D:pt,compressedTexSubImage2D:Re,compressedTexSubImage3D:Dt,scissor:ot,viewport:dt,reset:ct}}function Ov(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,h=new WeakMap,f=new Set,d,u=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return m?new OffscreenCanvas(R,M):wr("canvas")}function y(R,M,z){let it=1,Q=Bt(R);if((Q.width>z||Q.height>z)&&(it=z/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ot=Math.floor(it*Q.width),dt=Math.floor(it*Q.height);d===void 0&&(d=g(ot,dt));let Z=M?g(ot,dt):d;return Z.width=ot,Z.height=dt,Z.getContext("2d").drawImage(R,0,0,ot,dt),Lt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ot+"x"+dt+")."),Z}else return"data"in R&&Lt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function w(R){return R.generateMipmaps}function b(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(R,M,z,it,Q,ot=!1){if(R!==null){if(i[R]!==void 0)return i[R];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let dt;it&&(dt=t.get("EXT_texture_norm16"),dt||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8),z===i.UNSIGNED_SHORT&&dt&&(Z=dt.R16_EXT),z===i.SHORT&&dt&&(Z=dt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),M===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8),z===i.UNSIGNED_SHORT&&dt&&(Z=dt.RG16_EXT),z===i.SHORT&&dt&&(Z=dt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),M===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),M===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),M===i.RGB&&(z===i.UNSIGNED_SHORT&&dt&&(Z=dt.RGB16_EXT),z===i.SHORT&&dt&&(Z=dt.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),M===i.RGBA){let J=ot?Sr:Jt.getTransfer(Q);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=J===re?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&dt&&(Z=dt.RGBA16_EXT),z===i.SHORT&&dt&&(Z=dt.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(R,M){let z;return R?M===null||M===Dn||M===ts?z=i.DEPTH24_STENCIL8:M===Nn?z=i.DEPTH32F_STENCIL8:M===Xs&&(z=i.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Dn||M===ts?z=i.DEPTH_COMPONENT24:M===Nn?z=i.DEPTH_COMPONENT32F:M===Xs&&(z=i.DEPTH_COMPONENT16),z}function E(R,M){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==ke&&R.minFilter!==Qe?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function P(R){let M=new WeakRef(R);n.get(R).__ref=M,p.add(M),x.register(R,M,M)}function I(R){let M=n.get(R).__ref;M!==void 0&&(p.delete(M),x.unregister(M))}function N(R){W(R.target)}function k(R){L(R.target)}function W(R){R.removeEventListener("dispose",N),I(R),X(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function L(R){R.removeEventListener("dispose",k),I(R),et(R)}function G(){for(let R of p){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):W(M))}p.clear(),f.clear()}function X(R){let M=n.get(R);if(M.__webglInit===void 0)return;let z=R.source,it=u.get(z);if(it){let Q=it[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(R),Object.keys(it).length===0&&u.delete(z)}n.remove(R)}function V(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let z=R.source,it=u.get(z);delete it[M.__cacheKey],o.memory.textures--}function et(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&W(z),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let ot=0;ot<M.__webglFramebuffer[Q].length;ot++)i.deleteFramebuffer(M.__webglFramebuffer[Q][ot]);else i.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[Q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let it=R.textures;for(let Q=0,ot=it.length;Q<ot;Q++){let dt=n.get(it[Q]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(it[Q])}n.remove(R)}let q=0;function tt(){q=0}function nt(){return q}function bt(R){q=R}function Ot(){let R=q;return R>=s.maxTextures&&Lt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function j(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function mt(R,M){let z=n.get(R);if(R.isVideoTexture&&Re(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let it=R.image;if(it===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(z,R,M);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+M)}function vt(R,M){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ce(z,R,M);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+M)}function Rt(R,M){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ce(z,R,M);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+M)}function gt(R,M){let z=n.get(R);if(R.version>0&&z.__version!==R.version){nn(z,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+M)}let Ft={[ha]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[ua]:i.MIRRORED_REPEAT},ge={[ke]:i.NEAREST,[pf]:i.NEAREST_MIPMAP_NEAREST,[Zr]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[Ba]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},Pt={[_f]:i.NEVER,[Th]:i.ALWAYS,[yf]:i.LESS,[wh]:i.LEQUAL,[vf]:i.EQUAL,[Eh]:i.GEQUAL,[bf]:i.GREATER,[Mf]:i.NOTEQUAL};function ee(R,M){if(M.type===Nn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Qe||M.magFilter===Ba||M.magFilter===Zr||M.magFilter===ui||M.minFilter===Qe||M.minFilter===Ba||M.minFilter===Zr||M.minFilter===ui)&&Lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ft[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ft[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ft[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ge[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ge[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Pt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ke||M.minFilter!==Zr&&M.minFilter!==ui||M.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function se(R,M){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",N),P(M));let it=M.source,Q=u.get(it);Q===void 0&&(Q={},u.set(it,Q));let ot=j(M);if(ot!==R.__cacheKey){Q[ot]===void 0&&(Q[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Q[ot].usedTimes++;let dt=Q[R.__cacheKey];dt!==void 0&&(Q[R.__cacheKey].usedTimes--,dt.usedTimes===0&&V(M)),R.__cacheKey=ot,R.__webglTexture=Q[ot].texture}return z}function $t(R,M,z){return Math.floor(Math.floor(R/z)/M)}function we(R,M,z,it){let ot=R.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,z,it,M.data);else{ot.sort((D,K)=>D.start-K.start);let dt=0;for(let D=1;D<ot.length;D++){let K=ot[dt],Y=ot[D],ht=K.start+K.count,rt=$t(Y.start,M.width,4),at=$t(K.start,M.width,4);Y.start<=ht+1&&rt===at&&$t(Y.start+Y.count-1,M.width,4)===rt?K.count=Math.max(K.count,Y.start+Y.count-K.start):(++dt,ot[dt]=Y)}ot.length=dt+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let D=0,K=ot.length;D<K;D++){let Y=ot[D],ht=Math.floor(Y.start/4),rt=Math.ceil(Y.count/4),at=ht%M.width,Tt=Math.floor(ht/M.width),Gt=rt,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,at,Tt,Gt,st,z,it,M.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function Ce(R,M,z){let it=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(it=i.TEXTURE_3D);let Q=se(R,M),ot=M.source;e.bindTexture(it,R.__webglTexture,i.TEXTURE0+z);let dt=n.get(ot);if(ot.version!==dt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let st=Jt.getPrimaries(Jt.workingColorSpace),It=M.colorSpace===fi?null:Jt.getPrimaries(M.colorSpace),Ht=M.colorSpace===fi||st===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let J=y(M.image,!1,s.maxTextureSize);J=Dt(M,J);let ct=r.convert(M.format,M.colorSpace),D=r.convert(M.type),K=A(M.internalFormat,ct,D,M.normalized,M.colorSpace,M.isVideoTexture);ee(it,M);let Y,ht=M.mipmaps,rt=M.isVideoTexture!==!0,at=dt.__version===void 0||Q===!0,Tt=ot.dataReady,Gt=E(M,J);if(M.isDepthTexture)K=v(M.format===di,M.type),at&&(rt?e.texStorage2D(i.TEXTURE_2D,1,K,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,K,J.width,J.height,0,ct,D,null));else if(M.isDataTexture)if(ht.length>0){rt&&at&&e.texStorage2D(i.TEXTURE_2D,Gt,K,ht[0].width,ht[0].height);for(let st=0,It=ht.length;st<It;st++)Y=ht[st],rt?Tt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ct,D,Y.data):e.texImage2D(i.TEXTURE_2D,st,K,Y.width,Y.height,0,ct,D,Y.data);M.generateMipmaps=!1}else rt?(at&&e.texStorage2D(i.TEXTURE_2D,Gt,K,J.width,J.height),Tt&&we(M,J,ct,D)):e.texImage2D(i.TEXTURE_2D,0,K,J.width,J.height,0,ct,D,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){rt&&at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,K,ht[0].width,ht[0].height,J.depth);for(let st=0,It=ht.length;st<It;st++)if(Y=ht[st],M.format!==On)if(ct!==null)if(rt){if(Tt)if(M.layerUpdates.size>0){let Ht=Fh(Y.width,Y.height,M.format,M.type);for(let xt of M.layerUpdates){let he=Y.data.subarray(xt*Ht/Y.data.BYTES_PER_ELEMENT,(xt+1)*Ht/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,xt,Y.width,Y.height,1,ct,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,J.depth,ct,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,K,Y.width,Y.height,J.depth,0,Y.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,J.depth,ct,D,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,K,Y.width,Y.height,J.depth,0,ct,D,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{rt&&at&&e.texStorage2D(i.TEXTURE_2D,Gt,K,ht[0].width,ht[0].height);for(let st=0,It=ht.length;st<It;st++)Y=ht[st],M.format!==On?ct!==null?rt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ct,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,st,K,Y.width,Y.height,0,Y.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Tt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ct,D,Y.data):e.texImage2D(i.TEXTURE_2D,st,K,Y.width,Y.height,0,ct,D,Y.data)}else if(M.isDataArrayTexture)if(rt){if(at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,K,J.width,J.height,J.depth),Tt)if(M.layerUpdates.size>0){let st=Fh(J.width,J.height,M.format,M.type);for(let It of M.layerUpdates){let Ht=J.data.subarray(It*st/J.data.BYTES_PER_ELEMENT,(It+1)*st/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,It,J.width,J.height,1,ct,D,Ht)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ct,D,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,K,J.width,J.height,J.depth,0,ct,D,J.data);else if(M.isData3DTexture)rt?(at&&e.texStorage3D(i.TEXTURE_3D,Gt,K,J.width,J.height,J.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ct,D,J.data)):e.texImage3D(i.TEXTURE_3D,0,K,J.width,J.height,J.depth,0,ct,D,J.data);else if(M.isFramebufferTexture){if(at)if(rt)e.texStorage2D(i.TEXTURE_2D,Gt,K,J.width,J.height);else{let st=J.width,It=J.height;for(let Ht=0;Ht<Gt;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,K,st,It,0,ct,D,null),st>>=1,It>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let st=i.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),J.parentNode!==st){st.appendChild(J),f.add(M),st.onpaint=It=>{let Ht=It.changedElements;for(let xt of f)Ht.includes(xt.image)&&(xt.needsUpdate=!0)},st.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let Ht=i.RGBA,xt=i.RGBA,he=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ht,xt,he,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(rt&&at){let st=Bt(ht[0]);e.texStorage2D(i.TEXTURE_2D,Gt,K,st.width,st.height)}for(let st=0,It=ht.length;st<It;st++)Y=ht[st],rt?Tt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ct,D,Y):e.texImage2D(i.TEXTURE_2D,st,K,ct,D,Y);M.generateMipmaps=!1}else if(rt){if(at){let st=Bt(J);e.texStorage2D(i.TEXTURE_2D,Gt,K,st.width,st.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,D,J)}else e.texImage2D(i.TEXTURE_2D,0,K,ct,D,J);w(M)&&M.mipmapsAutoUpdate===!0&&b(it),dt.__version=ot.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function nn(R,M,z){if(M.image.length!==6)return;let it=se(R,M),Q=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let ot=n.get(Q);if(Q.version!==ot.__version||it===!0){e.activeTexture(i.TEXTURE0+z);let dt=Jt.getPrimaries(Jt.workingColorSpace),Z=M.colorSpace===fi?null:Jt.getPrimaries(M.colorSpace),J=M.colorSpace===fi||dt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ct=M.isCompressedTexture||M.image[0].isCompressedTexture,D=M.image[0]&&M.image[0].isDataTexture,K=[];for(let xt=0;xt<6;xt++)!ct&&!D?K[xt]=y(M.image[xt],!0,s.maxCubemapSize):K[xt]=D?M.image[xt].image:M.image[xt],K[xt]=Dt(M,K[xt]);let Y=K[0],ht=r.convert(M.format,M.colorSpace),rt=r.convert(M.type),at=A(M.internalFormat,ht,rt,M.normalized,M.colorSpace),Tt=M.isVideoTexture!==!0,Gt=ot.__version===void 0||it===!0,st=Q.dataReady,It=E(M,Y);ee(i.TEXTURE_CUBE_MAP,M);let Ht;if(M.isDepthTexture){if(at=v(M.format===di,M.type),Gt)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,at,Y.width,Y.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,at,Y.width,Y.height,0,ht,rt,null)}else if(ct){Tt&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,at,Y.width,Y.height);for(let xt=0;xt<6;xt++){Ht=K[xt].mipmaps;for(let he=0;he<Ht.length;he++){let Ue=Ht[he];M.format!==On?ht!==null?Tt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he,0,0,Ue.width,Ue.height,ht,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he,at,Ue.width,Ue.height,0,Ue.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he,0,0,Ue.width,Ue.height,ht,rt,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he,at,Ue.width,Ue.height,0,ht,rt,Ue.data)}}}else{if(Ht=M.mipmaps,Tt&&Gt){Ht.length>0&&It++;let xt=Bt(K[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,at,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(D){Tt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,K[xt].width,K[xt].height,ht,rt,K[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,at,K[xt].width,K[xt].height,0,ht,rt,K[xt].data);for(let he=0;he<Ht.length;he++){let gi=Ht[he].image[xt].image;Tt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he+1,0,0,gi.width,gi.height,ht,rt,gi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he+1,at,gi.width,gi.height,0,ht,rt,gi.data)}}else{Tt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ht,rt,K[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,at,ht,rt,K[xt]);for(let he=0;he<Ht.length;he++){let Ue=Ht[he];Tt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he+1,0,0,ht,rt,Ue.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he+1,at,ht,rt,Ue.image[xt])}}}w(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ot.__version=Q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ve(R,M,z,it,Q,ot){let dt=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),J=A(z.internalFormat,dt,Z,z.normalized,z.colorSpace),ct=n.get(M),D=n.get(z);if(D.__renderTarget=M,!ct.__hasExternalTextures){let K=Math.max(1,M.width>>ot),Y=Math.max(1,M.height>>ot);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ot,J,K,Y,M.depth,0,dt,Z,null):e.texImage2D(Q,ot,J,K,Y,0,dt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),pt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,Q,D.__webglTexture,0,_e(M)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,Q,D.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Fn(R,M,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let it=M.depthTexture,Q=it&&it.isDepthTexture?it.type:null,ot=v(M.stencilBuffer,Q),dt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(M),ot,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(M),ot,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ot,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,R)}else{let it=M.textures;for(let Q=0;Q<it.length;Q++){let ot=it[Q],dt=r.convert(ot.format,ot.colorSpace),Z=r.convert(ot.type),J=A(ot.internalFormat,dt,Z,ot.normalized,ot.colorSpace);pt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(M),J,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(M),J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(R,M,z){let it=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(M.depthTexture);Q.__renderTarget=M;let ot=it?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||ot.width!==M.width||ot.height!==M.height)&&(ot.width=M.width,ot.height=M.height,M.depthTexture.needsUpdate=!0),it?gt(M.depthTexture,0):mt(M.depthTexture,0);let dt=Q.__webglTexture,Z=_e(M),J=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ct=M.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ai)pt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,dt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,dt,0);else if(M.depthTexture.format===di)pt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,dt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gn(R){let M=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let it=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),it){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=it}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let it=0;it<6;it++)Ne(M.__webglFramebuffer[it],R,it);else R.texture.mipmaps.length>0?Ne(M.__webglFramebuffer[0],R,0):Ne(M.__webglFramebuffer,R,0);else if(z){M.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[it]),M.__webglDepthbuffer[it]===void 0)M.__webglDepthbuffer[it]=i.createRenderbuffer(),Fn(M.__webglDepthbuffer[it],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ot)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Fn(M.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xn(R,M,z){let it=n.get(R);M!==void 0&&ve(it.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&gn(R)}function _n(R){let M=R.texture,z=n.get(R),it=n.get(M);R.addEventListener("dispose",k),P(R);let Q=R.textures,ot=R.isWebGLCubeRenderTarget===!0,dt=Q.length>1;if(dt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=M.version,o.memory.textures++),ot){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let J=0;J<M.mipmaps.length;J++)z.__webglFramebuffer[Z][J]=i.createFramebuffer()}else z.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(M.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)z.__webglFramebuffer[Z]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(dt)for(let Z=0,J=Q.length;Z<J;Z++){let ct=n.get(Q[Z]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&pt(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let J=Q[Z];z.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let ct=r.convert(J.format,J.colorSpace),D=r.convert(J.type),K=A(J.internalFormat,ct,D,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),Y=_e(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,K,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Fn(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),ee(i.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ve(z.__webglFramebuffer[Z][J],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else ve(z.__webglFramebuffer[Z],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Z=0,J=Q.length;Z<J;Z++){let ct=Q[Z],D=n.get(ct),K=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,D.__webglTexture),ee(K,ct),ve(z.__webglFramebuffer,R,ct,i.COLOR_ATTACHMENT0+Z,K,0),w(ct)&&b(K)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,it.__webglTexture),ee(Z,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ve(z.__webglFramebuffer[J],R,M,i.COLOR_ATTACHMENT0,Z,J);else ve(z.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,Z,0);w(M)?b(Z):M.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&gn(R)}function F(R){let M=R.textures;for(let z=0,it=M.length;z<it;z++){let Q=M[z];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let ot=T(R),dt=n.get(Q).__webglTexture;e.bindTexture(ot,dt),b(ot),e.unbindTexture()}}}let yn=[];function xe(R){if(R.samples>0){if(pt(R)===!1){let M=R.textures,z=R.width,it=R.height,Q=i.COLOR_BUFFER_BIT,ot=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(R),Z=M.length>1;if(Z)for(let ct=0;ct<M.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ct=0;ct<M.length;ct++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let D=n.get(M[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,z,it,0,0,z,it,Q,i.NEAREST),c===!0&&(yn.length=0,yn.push(i.COLOR_ATTACHMENT0+ct),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&yn.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ct=0;ct<M.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let D=n.get(M[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,D,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function _e(R){return Math.min(s.maxSamples,R.samples)}function pt(R){let M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Re(R){let M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Dt(R,M){let z=R.colorSpace,it=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Mr&&z!==fi&&(Jt.getTransfer(z)===re?(it!==On||Q!==rn)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",z)),M}function Bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Ot,this.resetTextureUnits=tt,this.getTextureUnits=nt,this.setTextureUnits=bt,this.setTexture2D=mt,this.setTexture2DArray=vt,this.setTexture3D=Rt,this.setTextureCube=gt,this.rebindTextures=xn,this.setupRenderTarget=_n,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=gn,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=pt,this.dispose=G}function Fv(i,t){function e(n,s=fi){let r,o=Jt.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===Ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xh)return i.BYTE;if(n===_h)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===za)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===bh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===On)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===Sh)return i.RED;if(n===Ga)return i.RED_INTEGER;if(n===Di)return i.RG;if(n===Wa)return i.RG_INTEGER;if(n===Xa)return i.RGBA_INTEGER;if(n===jr||n===Jr||n===Kr||n===Qr)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===qa||n===Ya||n===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ja||n===Ja||n===Ka||n===Qa||n===tl||n===to||n===el)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ja||n===Ja)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qa)return r.COMPRESSED_R11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===to)return r.COMPRESSED_RG11_EAC;if(n===el)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===il)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ul)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ml)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gl||n===xl||n===_l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===gl)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yl||n===vl||n===eo||n===bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bv=`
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

}`,Jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Hn({vertexShader:kv,fragmentShader:Bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new Zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kh=class extends Rn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,p=null,x=typeof XRWebGLBinding<"u",m=new Jh,g={},y=e.getContextAttributes(),w=null,b=null,T=[],A=[],v=new At,E=null,P=null,I=new Je;I.viewport=new ye;let N=new Je;N.viewport=new ye;let k=[I,N],W=new Ua,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let mt=T[j];return mt===void 0&&(mt=new Os,T[j]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(j){let mt=T[j];return mt===void 0&&(mt=new Os,T[j]=mt),mt.getGripSpace()},this.getHand=function(j){let mt=T[j];return mt===void 0&&(mt=new Os,T[j]=mt),mt.getHandSpace()};function X(j){let mt=A.indexOf(j.inputSource);if(mt===-1)return;let vt=T[mt];vt!==void 0&&(vt.update(j.inputSource,j.frame,l||o),vt.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",et);for(let j=0;j<T.length;j++){let mt=A[j];mt!==null&&(A[j]=null,T[j].disconnect(mt))}L=null,G=null,m.reset();for(let j in g)delete g[j];if(t.setRenderTarget(w),u=null,d=null,f=null,s=null,b=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),P!==null){let j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",V),s.addEventListener("inputsourceschange",et),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Rt=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=y.stencil?di:ai,Rt=y.stencil?ts:Dn);let Ft={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new un(d.textureWidth,d.textureHeight,{format:On,type:rn,depthTexture:new hi(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new un(u.framebufferWidth,u.framebufferHeight,{format:On,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(j){for(let mt=0;mt<j.removed.length;mt++){let vt=j.removed[mt],Rt=A.indexOf(vt);Rt>=0&&(A[Rt]=null,T[Rt].disconnect(vt))}for(let mt=0;mt<j.added.length;mt++){let vt=j.added[mt],Rt=A.indexOf(vt);if(Rt===-1){for(let Ft=0;Ft<T.length;Ft++)if(Ft>=A.length){A.push(vt),Rt=Ft;break}else if(A[Ft]===null){A[Ft]=vt,Rt=Ft;break}if(Rt===-1)break}let gt=T[Rt];gt&&gt.connect(vt)}}function q(j,mt){mt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(mt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let mt=j.near,vt=j.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),W.near=N.near=I.near=mt,W.far=N.far=I.far=vt,(L!==W.near||G!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),L=W.near,G=W.far),W.layers.mask=j.layers.mask|6,I.layers.mask=W.layers.mask&-5,N.layers.mask=W.layers.mask&-3;let Rt=j.parent,gt=W.cameras;q(W,Rt);for(let Ft=0;Ft<gt.length;Ft++)q(gt[Ft],Rt);W.projectionMatrix.copy(I.projectionMatrix),W.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),tt(j,W,Rt)};function tt(j,mt,vt){vt===null?j.matrix.copy(mt.matrixWorld):(j.matrix.copy(vt.matrixWorld),j.matrix.invert(),j.matrix.multiply(mt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(mt.projectionMatrix),j.projectionMatrixInverse.copy(mt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ds*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(j){return g[j]};let nt=null;function bt(j,mt){if(h=mt.getViewerPose(l||o),p=mt,h!==null){let vt=h.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let Rt=!1;vt.length!==W.cameras.length&&(W.cameras.length=0,Rt=!0);for(let Pt=0;Pt<vt.length;Pt++){let ee=vt[Pt],se=null;if(u!==null)se=u.getViewport(ee);else{let we=f.getViewSubImage(d,ee);se=we.viewport,Pt===0&&(t.setRenderTargetTextures(b,we.colorTexture,we.depthStencilTexture),t.setRenderTarget(b))}let $t=k[Pt];$t===void 0&&($t=new Je,$t.layers.enable(Pt),$t.viewport=new ye,k[Pt]=$t),$t.matrix.fromArray(ee.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(ee.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(se.x,se.y,se.width,se.height),Pt===0&&(W.matrix.copy($t.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Rt===!0&&W.cameras.push($t)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Pt=f.getDepthInformation(vt[0]);Pt&&Pt.isValid&&Pt.texture&&m.init(Pt,s.renderState)}if(gt&&gt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Pt=0;Pt<vt.length;Pt++){let ee=vt[Pt].camera;if(ee){let se=g[ee];se||(se=new kr,g[ee]=se);let $t=f.getCameraImage(ee);se.sourceTexture=$t}}}}for(let vt=0;vt<T.length;vt++){let Rt=A[vt],gt=T[vt];Rt!==null&&gt!==void 0&&gt.update(Rt,mt,l||o)}nt&&nt(j,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),p=null}let Ot=new Qf;Ot.setAnimationLoop(bt),this.setAnimationLoop=function(j){nt=j},this.dispose=function(){}}},zv=new oe,cp=new kt;cp.set(-1,0,0,0,1,0,0,0,1);function Hv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Nh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,w,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&u(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,y,w):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===en&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===en&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),w=y.envMap,b=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(zv.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(cp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vv(i,t,e,n){let s={},r={};function o(y,w){let b=w.program;n.uniformBlockBinding(y,b,s[y.id])}function a(y,w){let b=s[y.id];b===void 0&&(p(y),b=c(y),s[y.id]=b,y.addEventListener("dispose",m));let T=w.program;n.updateUBOMapping(y,T);let A=t.render.frame;r[y.id]!==A&&(l(y),r[y.id]=A)}function c(y){let w=i.createBuffer(),b=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(y){let w=s[y.id],b=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,v=b.length;A<v;A++){let E=b[A];if(Array.isArray(E))for(let P=0,I=E.length;P<I;P++)h(E[P],A,P,T);else h(E,A,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,b,T){if(d(y,w,b,T)===!0){let A=y.__offset,v=y.value;if(Array.isArray(v)){let E=0;for(let P=0;P<v.length;P++){let I=v[P],N=x(I,!0);f(I,y.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,y.__data)}}function f(y,w,b){typeof y=="number"||typeof y=="boolean"?w[b]=y:y.isMatrix3?(w[b]=y.elements[0],w[b+1]=y.elements[1],w[b+2]=y.elements[2],w[b+3]=0,w[b+4]=y.elements[3],w[b+5]=y.elements[4],w[b+6]=y.elements[5],w[b+7]=0,w[b+8]=y.elements[6],w[b+9]=y.elements[7],w[b+10]=y.elements[8],w[b+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-b),b):y.toArray(w,b)}function d(y,w,b,T){let A=y.value,v=w+"_"+b;if(Array.isArray(A)){T[v]===void 0&&(T[v]=[]);let E=T[v],P=!1;for(let I=0;I<A.length;I++)u(A[I],E,I)===!0&&(P=!0);return P}return u(A,T,v)}function u(y,w,b){if(w[b]===void 0)return typeof y=="number"||typeof y=="boolean"?w[b]=y:ArrayBuffer.isView(y)?w[b]=y.slice():w[b]=y.clone(),!0;{let T=w[b];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return w[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function p(y){let w=y.uniforms,b=0,T=16;for(let v=0,E=w.length;v<E;v++){let P=Array.isArray(w[v])?w[v]:[w[v]];for(let I=0,N=P.length;I<N;I++){let k=P[I],W=Array.isArray(k.value)?k.value:[k.value],L=Array.isArray(w[v])||Array.isArray(k.value),G=b;for(let V=0,et=W.length;V<et;V++){let q=W[V],tt=x(q,L),nt=b%T,bt=nt%tt.boundary,Ot=nt+bt;b+=bt,Ot!==0&&T-Ot<tt.storage&&(b+=T-Ot),V===0&&(G=b),b+=tt.storage}let X=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new X((b-G)/Float32Array.BYTES_PER_ELEMENT),k.__offset=G}}let A=b%T;return A>0&&(b+=T-A),y.__size=b,y.__cache={},this}function x(y,w){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let w=y.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var Gv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function Wv(){return Gn===null&&(Gn=new xa(Gv,16,16,Di,Un),Gn.name="DFG_LUT",Gn.minFilter=Qe,Gn.magFilter=Qe,Gn.wrapS=Bn,Gn.wrapT=Bn,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var Al=class{constructor(t={}){let{canvas:e=Sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=rn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=u,m=new Set([Xa,Wa,Ga]),g=new Set([rn,Dn,Xs,ts,Ha,Va]),y=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},T=null,A=null,v=[],E=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,N=!1,k=null,W=null,L=null,G=null;this._outputColorSpace=je;let X=0,V=0,et=null,q=-1,tt=null,nt=new ye,bt=new ye,Ot=null,j=new Nt(0),mt=0,vt=e.width,Rt=e.height,gt=1,Ft=null,ge=null,Pt=new ye(0,0,vt,Rt),ee=new ye(0,0,vt,Rt),se=!1,$t=new Ei,we=new _a,Ce=!1,nn=!1,ve=new oe,Fn=new O,Ne=new ye,gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xn=!1;function _n(){return et===null?gt:1}let F=n;function yn(S,U){return e.getContext(S,U)}let xe,_e,pt,Re,Dt,Bt,R,M,z,it,Q,ot,dt,Z,J,ct,D,K,Y,ht,rt,at,Tt;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",xt,!1),F===null){let U="webgl2";if(F=yn(U,S),F===null)throw yn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(S){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ut("WebGLRenderer: "+S.message),S}function Gt(){xe=new ey(F),xe.init(),rt=new Fv(F,xe),_e=new W_(F,xe,t,rt),pt=new Uv(F,xe),_e.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),W=F.createFramebuffer(),L=F.createFramebuffer(),G=F.createFramebuffer(),Re=new sy(F),Dt=new bv,Bt=new Ov(F,xe,pt,Dt,_e,rt,Re),R=new ty(I),M=new o0(F),at=new V_(F,M),z=new ny(F,M,Re,at),it=new oy(F,z,M,at,Re),K=new ry(F,_e,Bt),J=new X_(Dt),Q=new vv(I,R,xe,_e,at,J),ot=new Hv(I,Dt),dt=new Sv,Z=new Rv(xe),D=new H_(I,R,pt,it,p,c),ct=new Nv(I,it,_e),Tt=new Vv(F,Re,_e,pt),Y=new G_(F,xe,Re),ht=new iy(F,xe,Re),Re.programs=Q.programs,I.capabilities=_e,I.extensions=xe,I.properties=Dt,I.renderLists=dt,I.shadowMap=ct,I.state=pt,I.info=Re}x!==rn&&(P=new ly(x,e.width,e.height,a,s,r));let st=new Kh(I,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=xe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=xe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(S){S!==void 0&&(gt=S,this.setSize(vt,Rt,!1))},this.getSize=function(S){return S.set(vt,Rt)},this.setSize=function(S,U,$=!0){if(st.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=S,Rt=U,e.width=Math.floor(S*gt),e.height=Math.floor(U*gt),$===!0&&(e.style.width=S+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(vt*gt,Rt*gt).floor()},this.setDrawingBufferSize=function(S,U,$){vt=S,Rt=U,gt=$,e.width=Math.floor(S*$),e.height=Math.floor(U*$),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(x===rn){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(nt)},this.getViewport=function(S){return S.copy(Pt)},this.setViewport=function(S,U,$,B){S.isVector4?Pt.set(S.x,S.y,S.z,S.w):Pt.set(S,U,$,B),pt.viewport(nt.copy(Pt).multiplyScalar(_n()).round())},this.getScissor=function(S){return S.copy(ee)},this.setScissor=function(S,U,$,B){S.isVector4?ee.set(S.x,S.y,S.z,S.w):ee.set(S,U,$,B),pt.scissor(bt.copy(ee).multiplyScalar(_n()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(S){pt.setScissorTest(se=S)},this.setOpaqueSort=function(S){Ft=S},this.setTransparentSort=function(S){ge=S},this.getClearColor=function(S){return S.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,$=!0){let B=0;if(S){let H=!1;if(et!==null){let ft=et.texture.format;H=m.has(ft)}if(H){let ft=et.texture.type,Mt=g.has(ft),ut=D.getClearColor(),yt=D.getClearAlpha(),Et=ut.r,zt=ut.g,Zt=ut.b;Mt?(y[0]=Et,y[1]=zt,y[2]=Zt,y[3]=yt,F.clearBufferuiv(F.COLOR,0,y)):(w[0]=Et,w[1]=zt,w[2]=Zt,w[3]=yt,F.clearBufferiv(F.COLOR,0,w))}else B|=F.COLOR_BUFFER_BIT}U&&(B|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(B|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&F.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),k=S},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),D.dispose(),dt.dispose(),Z.dispose(),Bt.dispose(),Dt.dispose(),R.dispose(),it.dispose(),z.dispose(),at.dispose(),Tt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",Ou),st.removeEventListener("sessionend",Fu),Hi.stop()};function It(S){S.preventDefault(),Er("WebGLRenderer: Context Lost."),N=!0}function Ht(){Er("WebGLRenderer: Context Restored."),N=!1;let S=Re.autoReset,U=ct.enabled,$=ct.autoUpdate,B=ct.needsUpdate,H=ct.type;Gt(),Re.autoReset=S,ct.enabled=U,ct.autoUpdate=$,ct.needsUpdate=B,ct.type=H}function xt(S){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function he(S){let U=S.target;U.removeEventListener("dispose",he),Ue(U)}function Ue(S){gi(S),Dt.remove(S)}function gi(S){let U=Dt.get(S).programs;U!==void 0&&(U.forEach(function($){Q.releaseProgram($)}),S.isShaderMaterial&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,$,B,H,ft){U===null&&(U=gn);let Mt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ut=Jm(S,U,$,B,H);pt.setMaterial(B,Mt);let yt=$.index,Et=1;if(B.wireframe===!0){if(yt=z.getWireframeAttribute($),yt===void 0)return;Et=2}let zt=$.drawRange,Zt=$.attributes.position,St=zt.start*Et,jt=(zt.start+zt.count)*Et;ft!==null&&(St=Math.max(St,ft.start*Et),jt=Math.min(jt,(ft.start+ft.count)*Et)),yt!==null?(St=Math.max(St,0),jt=Math.min(jt,yt.count)):Zt!=null&&(St=Math.max(St,0),jt=Math.min(jt,Zt.count));let Ee=jt-St;if(Ee<0||Ee===1/0)return;at.setup(H,B,ut,$,yt);let de,ue=Y;if(yt!==null&&(de=M.get(yt),ue=ht,ue.setIndex(de)),H.isMesh)B.wireframe===!0?(pt.setLineWidth(B.wireframeLinewidth*_n()),ue.setMode(F.LINES)):ue.setMode(F.TRIANGLES);else if(H.isLine){let He=B.linewidth;He===void 0&&(He=1),pt.setLineWidth(He*_n()),H.isLineSegments?ue.setMode(F.LINES):H.isLineLoop?ue.setMode(F.LINE_LOOP):ue.setMode(F.LINE_STRIP)}else H.isPoints?ue.setMode(F.POINTS):H.isSprite&&ue.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))ue.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let He=H._multiDrawStarts,wt=H._multiDrawCounts,Ye=H._multiDrawCount,ne=yt?M.get(yt).bytesPerElement:1,Vi=Dt.get(B).currentProgram.getUniforms();for(let Ve=0;Ve<Ye;Ve++)Vi.setValue(F,"_gl_DrawID",Ve),ue.render(He[Ve]/ne,wt[Ve])}else if(H.isInstancedMesh)ue.renderInstances(St,Ee,H.count);else if($.isInstancedBufferGeometry){let He=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,wt=Math.min($.instanceCount,He);ue.renderInstances(St,Ee,wt)}else ue.render(St,Ee)};function Uu(S,U,$,B){k!==null&&S.isNodeMaterial&&k.setObject(B,S),Ce===!0&&J.setState(S,$,!1),S.transparent===!0&&S.side===$e&&S.forceSinglePass===!1?(S.side=en,S.needsUpdate=!0,rr(S,U,B),S.side=Li,S.needsUpdate=!0,rr(S,U,B),S.side=$e):rr(S,U,B)}this.compile=function(S,U,$=null){$===null&&($=S),k!==null&&k.renderStart(S,U,$),A=Z.get($),A.init(U),E.push(A),$.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),S!==$&&S.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),A.setupLights(),k!==null&&k.updateLights(A.state.lightsArray),nn=this.localClippingEnabled,Ce=J.init(this.clippingPlanes,nn),Ce===!0&&J.setGlobalState(this.clippingPlanes,U),k!==null&&ct.render(A.state.shadowsArray,$,U);let B=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ft=H.material;if(ft)if(Array.isArray(ft))for(let Mt=0;Mt<ft.length;Mt++){let ut=ft[Mt];Uu(ut,$,U,H),B.add(ut)}else Uu(ft,$,U,H),B.add(ft)}),A=E.pop(),k!==null&&k.renderEnd(),B},this.compileAsync=function(S,U,$=null){let B=this.compile(S,U,$);return new Promise(H=>{function ft(){if(B.forEach(function(Mt){let yt=Dt.get(Mt).currentProgram;(yt===void 0||yt.isReady())&&B.delete(Mt)}),B.size===0){H(S);return}setTimeout(ft,10)}xe.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let bc=null;function Zm(S){bc&&bc(S)}function Ou(){Hi.stop()}function Fu(){Hi.start()}let Hi=new Qf;Hi.setAnimationLoop(Zm),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(S){bc=S,st.setAnimationLoop(S),S===null?Hi.stop():Hi.start()},st.addEventListener("sessionstart",Ou),st.addEventListener("sessionend",Fu),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(S,U);let $=st.enabled===!0&&st.isPresenting===!0,B=P!==null&&(et===null||$)&&P.begin(I,et);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(U),U=st.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,U,et),A=Z.get(S,E.length),A.init(U),A.state.textureUnits=Bt.getTextureUnits(),E.push(A),ve.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?we.setFromArrayCamera(U):$t.setFromProjectionMatrix(ve,Mn,U.reversedDepth),nn=this.localClippingEnabled,Ce=J.init(this.clippingPlanes,nn),T=dt.get(S,v.length),T.init(),v.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Mt=I.xr.getDepthSensingMesh();Mt!==null&&Mc(Mt,U,-1/0,I.sortObjects)}Mc(S,U,0,I.sortObjects),T.finish(),k!==null&&k.updateLights(A.state.lightsArray),I.sortObjects===!0&&T.sort(Ft,ge),xn=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,xn&&D.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&J.beginShadows();let H=A.state.shadowsArray;if(ct.render(H,S,U),Ce===!0&&J.endShadows(),(B&&P.hasRenderPass())===!1){let Mt=T.opaque,ut=T.transmissive;if(A.setupLights(),U.isArrayCamera){let yt=U.cameras;if(ut.length>0)for(let Et=0,zt=yt.length;Et<zt;Et++){let Zt=yt[Et];Bu(Mt,ut,S,Zt)}xn&&D.render(S);for(let Et=0,zt=yt.length;Et<zt;Et++){let Zt=yt[Et];ku(T,S,Zt,Zt.viewport)}}else ut.length>0&&Bu(Mt,ut,S,U),xn&&D.render(S),ku(T,S,U)}et!==null&&V===0&&(Bt.updateMultisampleRenderTarget(et),Bt.updateRenderTargetMipmap(et)),B&&P.end(I),S.isScene===!0&&S.onAfterRender(I,S,U),at.resetDefaultState(),q=-1,tt=null,E.pop(),E.length>0?(A=E[E.length-1],Bt.setTextureUnits(A.state.textureUnits),Ce===!0&&J.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,k!==null&&k.renderEnd()};function Mc(S,U,$,B){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)$=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){let Mt=U.isArrayCamera?we:$t;if(!S.frustumCulled||S.intersectsFrustum(Mt)){B&&Ne.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ve);let ut=it.update(S),yt=S.material;yt.visible&&T.push(S,ut,yt,$,Ne.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let Mt=U.isArrayCamera?we:$t;if(!S.frustumCulled||S.intersectsFrustum(Mt)){let ut=it.update(S),yt=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ne.copy(S.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ne.copy(ut.boundingSphere.center)),Ne.applyMatrix4(S.matrixWorld).applyMatrix4(ve)),Array.isArray(yt)){let Et=ut.groups;for(let zt=0,Zt=Et.length;zt<Zt;zt++){let St=Et[zt],jt=yt[St.materialIndex];jt&&jt.visible&&T.push(S,ut,jt,$,Ne.z,St,U)}}else yt.visible&&T.push(S,ut,yt,$,Ne.z,null,U)}}}let ft=S.children;for(let Mt=0,ut=ft.length;Mt<ut;Mt++)Mc(ft[Mt],U,$,B)}function ku(S,U,$,B){let{opaque:H,transmissive:ft,transparent:Mt}=S;A.setupLightsView($),Ce===!0&&J.setGlobalState(I.clippingPlanes,$),B&&pt.viewport(nt.copy(B)),H.length>0&&Mo(H,U,$),ft.length>0&&Mo(ft,U,$),Mt.length>0&&Mo(Mt,U,$),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Bu(S,U,$,B){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[B.id]===void 0){let St=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[B.id]=new un(1,1,{generateMipmaps:!0,type:St?Un:rn,minFilter:ui,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let ft=A.state.transmissionRenderTarget[B.id],Mt=B.viewport||nt;ft.setSize(Mt.z*I.transmissionResolutionScale,Mt.w*I.transmissionResolutionScale);let ut=I.getRenderTarget(),yt=I.getActiveCubeFace(),Et=I.getActiveMipmapLevel();I.setRenderTarget(ft),I.getClearColor(j),mt=I.getClearAlpha(),mt<1&&I.setClearColor(16777215,.5),I.clear(),xn&&D.render($);let zt=I.toneMapping;I.toneMapping=Vn;let Zt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),A.setupLightsView(B),Ce===!0&&J.setGlobalState(I.clippingPlanes,B),Mo(S,$,B),Bt.updateMultisampleRenderTarget(ft),Bt.updateRenderTargetMipmap(ft),xe.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let jt=0,Ee=U.length;jt<Ee;jt++){let de=U[jt],{object:ue,geometry:He,material:wt,group:Ye}=de;if(wt.side===$e&&ue.layers.test(B.layers)){let ne=wt.side;wt.side=en,wt.needsUpdate=!0,zu(ue,$,B,He,wt,Ye),wt.side=ne,wt.needsUpdate=!0,St=!0}}St===!0&&(Bt.updateMultisampleRenderTarget(ft),Bt.updateRenderTargetMipmap(ft))}I.setRenderTarget(ut,yt,Et),I.setClearColor(j,mt),Zt!==void 0&&(B.viewport=Zt),I.toneMapping=zt}function Mo(S,U,$){let B=U.isScene===!0?U.overrideMaterial:null;for(let H=0,ft=S.length;H<ft;H++){let Mt=S[H],{object:ut,geometry:yt,group:Et}=Mt,zt=Mt.material;zt.allowOverride===!0&&B!==null&&(zt=B),ut.layers.test($.layers)&&zu(ut,U,$,yt,zt,Et)}}function zu(S,U,$,B,H,ft){k!==null&&H.isNodeMaterial&&k.setObject(S,H),S.onBeforeRender(I,U,$,B,H,ft),S.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(I,U,$,B,S,ft),H.transparent===!0&&H.side===$e&&H.forceSinglePass===!1?(H.side=en,H.needsUpdate=!0,I.renderBufferDirect($,U,B,H,S,ft),H.side=Li,H.needsUpdate=!0,I.renderBufferDirect($,U,B,H,S,ft),H.side=$e):I.renderBufferDirect($,U,B,H,S,ft),S.onAfterRender(I,U,$,B,H,ft)}function Hu(S){let U=0;for(let $ of S)$.texture!==null&&U++;return U}function rr(S,U,$){U.isScene!==!0&&(U=gn);let B=Dt.get(S),H=A.state.lights,ft=A.state.shadowsArray,Mt=H.state.version,ut=Q.getParameters(S,H.state,ft,U,$,A.state.lightProbeGridArray),yt=Q.getProgramCacheKey(ut),Et=B.programs;B.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,B.fog=U.fog;let zt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;B.envMap=R.get(S.envMap||B.environment,zt),B.envMapRotation=B.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Et===void 0&&(S.addEventListener("dispose",he),Et=new Map,B.programs=Et,B.programVariants=new Map);let Zt=Et.get(yt);if(Zt!==void 0){if(B.currentProgram===Zt&&B.lightsStateVersion===Mt)return Gu(S,ut),Zt}else ut.uniforms=Q.getUniforms(S),k!==null&&S.isNodeMaterial&&k.build(S,$,ut),S.onBeforeCompile(ut,I),Zt=Q.acquireProgram(ut,yt),Et.set(yt,Zt),B.uniforms=ut.uniforms;let St=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(St.clippingPlanes=J.uniform),Gu(S,ut),B.needsLights=Qm(S),B.lightsStateVersion=Mt,B.needsLights&&(St.ambientLightColor.value=H.state.ambient,St.lightProbe.value=H.state.probe,St.sunLights.value=H.state.sun,St.sunLightShadows.value=H.state.sunShadow,St.directionalLights.value=H.state.directional,St.directionalLightShadows.value=H.state.directionalShadow,St.spotLights.value=H.state.spot,St.spotLightShadows.value=H.state.spotShadow,St.rectAreaLights.value=H.state.rectArea,St.ltc_1.value=H.state.rectAreaLTC1,St.ltc_2.value=H.state.rectAreaLTC2,St.pointLights.value=H.state.point,St.pointLightShadows.value=H.state.pointShadow,St.hemisphereLights.value=H.state.hemi,St.sunShadowMatrix.value=H.state.sunShadowMatrix,St.sunShadowCascade.value=H.state.sunShadowCascade,St.directionalShadowMatrix.value=H.state.directionalShadowMatrix,St.spotLightMatrix.value=H.state.spotLightMatrix,St.spotLightMap.value=H.state.spotLightMap,St.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=Hu(A.state.lightProbeGridArray),B.currentProgram=Zt,B.uniformsList=null,Zt}function jm(S,U,$,B,H){let ft=Dt.get(S),Mt=ft.currentProgram.id+","+B+","+H,ut=ft.programVariants.get(Mt);return ut===void 0?(ut=rr(S,U,$),ft.programVariants.set(Mt,ut)):(ft.currentProgram=ut,ft.uniformsList=null,ft.outputColorSpace=B,ft.toneMapping=H),ut}function Vu(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=$s.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Gu(S,U){let $=Dt.get(S);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function Jm(S,U,$,B,H){U.isScene!==!0&&(U=gn),Bt.resetTextureUnits();let ft=U.fog,Mt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?U.environment:null,ut=et===null?I.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Jt.workingColorSpace,yt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Et=R.get(B.envMap||Mt,yt),zt=B.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Zt=!!$.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),St=!!$.morphAttributes.position,jt=!!$.morphAttributes.normal,Ee=!!$.morphAttributes.color,de=Vn;B.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(de=I.toneMapping);let ue=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,He=ue!==void 0?ue.length:0,wt=Dt.get(B),Ye=A.state.lights;if(Ce===!0&&(nn===!0||S!==tt)){let be=S===tt&&B.id===q;J.setState(B,S,be)}let ne=!1,Vi=!1;B.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Ye.state.version||H.isBatchedMesh&&wt.batching===!1||!H.isBatchedMesh&&wt.batching===!0||H.isBatchedMesh&&wt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&wt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&wt.instancing===!1||!H.isInstancedMesh&&wt.instancing===!0||H.isSkinnedMesh&&wt.skinning===!1||!H.isSkinnedMesh&&wt.skinning===!0||H.isInstancedMesh&&wt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&wt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&wt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&wt.instancingMorph===!1&&H.morphTexture!==null||wt.envMap!==Et||B.fog===!0&&wt.fog!==ft||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==J.numPlanes||wt.numIntersection!==J.numIntersection)||wt.vertexAlphas!==zt||wt.vertexTangents!==Zt||wt.morphTargets!==St||wt.morphNormals!==jt||wt.morphColors!==Ee||wt.morphTargetsCount!==He||wt.numLightProbeGrids!==Hu(A.state.lightProbeGridArray)?ne=!0:(wt.outputColorSpace!==ut||wt.toneMapping!==de)&&(Vi=!0):(ne=!0,wt.__version=B.version);let Ve=wt.currentProgram;(ne===!0||Vi===!0)&&(Ve=Vi===!0?jm(B,U,H,ut,de):rr(B,U,H),k&&B.isNodeMaterial&&k.onUpdateProgram(B,Ve,wt));let So=!1,xi=!1,Gi=!1,te=Ve.getUniforms(),Be=wt.uniforms;if(pt.useProgram(Ve.program)&&(So=!0,xi=!0,Gi=!0),B.id!==q&&(q=B.id,xi=!0),So||tt!==S){pt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),te.setValue(F,"projectionMatrix",S.projectionMatrix),te.setValue(F,"viewMatrix",S.matrixWorldInverse);let Oe=te.map.cameraPosition;Oe!==void 0&&Oe.setValue(F,Fn.setFromMatrixPosition(S.matrixWorld)),_e.logarithmicDepthBuffer&&te.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&te.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),tt!==S&&(tt=S,xi=!0,Gi=!0)}if(wt.needsLights&&(Ye.state.sunShadowMap.length>0&&te.setValue(F,"sunShadowMap",Ye.state.sunShadowMap,Bt),Ye.state.directionalShadowMap.length>0&&te.setValue(F,"directionalShadowMap",Ye.state.directionalShadowMap,Bt),Ye.state.spotShadowMap.length>0&&te.setValue(F,"spotShadowMap",Ye.state.spotShadowMap,Bt),Ye.state.pointShadowMap.length>0&&te.setValue(F,"pointShadowMap",Ye.state.pointShadowMap,Bt)),H.isSkinnedMesh){te.setOptional(F,H,"bindMatrix"),te.setOptional(F,H,"bindMatrixInverse");let be=H.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),te.setValue(F,"boneTexture",be.boneTexture,Bt))}H.isBatchedMesh&&(te.setOptional(F,H,"batchingTexture"),te.setValue(F,"batchingTexture",H._matricesTexture,Bt),te.setOptional(F,H,"batchingIdTexture"),te.setValue(F,"batchingIdTexture",H._indirectTexture,Bt),te.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&te.setValue(F,"batchingColorTexture",H._colorsTexture,Bt));let wn=$.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&K.update(H,$,Ve),(xi||wt.receiveShadow!==H.receiveShadow)&&(wt.receiveShadow=H.receiveShadow,te.setValue(F,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&U.environment!==null&&(Be.envMapIntensity.value=U.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=Wv()),xi){if(te.setValue(F,"toneMappingExposure",I.toneMappingExposure),wt.needsLights&&Km(Be,Gi),ft&&B.fog===!0&&ot.refreshFogUniforms(Be,ft),ot.refreshMaterialUniforms(Be,B,gt,Rt,A.state.transmissionRenderTarget[S.id]),wt.needsLights&&wt.numLightProbeGrids>0){let be=b,Oe=0;for(let Qn of A.state.lightProbeGridArray)Qn.texture!==null&&(be.textures[Oe]=Qn.texture,be.min[Oe]=Qn.boundingBox.min,be.max[Oe]=Qn.boundingBox.max,be.resolution[Oe]=Qn.resolution,Oe++);for(let Qn in be)be[Qn].length=Oe;Be.probesSH.value=be.textures,Be.probesMin.value=be.min,Be.probesMax.value=be.max,Be.probesResolution.value=be.resolution}$s.upload(F,Vu(wt),Be,Bt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&($s.upload(F,Vu(wt),Be,Bt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&te.setValue(F,"center",H.center),te.setValue(F,"modelViewMatrix",H.modelViewMatrix),te.setValue(F,"normalMatrix",H.normalMatrix),te.setValue(F,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let be=B.uniformsGroups;for(let Oe=0,Qn=be.length;Oe<Qn;Oe++){let Xu=be[Oe];Tt.update(Xu,Ve),Tt.bind(Xu,Ve)}}return Ve}function Km(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Qm(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(S,U,$){let B=Dt.get(S);B.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Dt.get(S.texture).__webglTexture=U,Dt.get(S.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:$,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let $=Dt.get(S);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,$=0){et=S,X=U,V=$;let B=null,H=!1,ft=!1;if(S){let ut=Dt.get(S);if(ut.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(F.FRAMEBUFFER,ut.__webglFramebuffer),nt.copy(S.viewport),bt.copy(S.scissor),Ot=S.scissorTest,pt.viewport(nt),pt.scissor(bt),pt.setScissorTest(Ot),q=-1;return}else if(ut.__webglFramebuffer===void 0)Bt.setupRenderTarget(S);else if(ut.__hasExternalTextures)Bt.rebindTextures(S,Dt.get(S.texture).__webglTexture,Dt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let zt=S.depthTexture;if(ut.__boundDepthTexture!==zt){if(zt!==null&&Dt.has(zt)&&(S.width!==zt.image.width||S.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(S)}}let yt=S.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ft=!0);let Et=Dt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Et[U])?B=Et[U][$]:B=Et[U],H=!0):S.samples>0&&Bt.useMultisampledRTT(S)===!1?B=Dt.get(S).__webglMultisampledFramebuffer:Array.isArray(Et)?B=Et[$]:B=Et,nt.copy(S.viewport),bt.copy(S.scissor),Ot=S.scissorTest}else nt.copy(Pt).multiplyScalar(gt).floor(),bt.copy(ee).multiplyScalar(gt).floor(),Ot=se;if($!==0&&(B=W),pt.bindFramebuffer(F.FRAMEBUFFER,B)&&pt.drawBuffers(S,B),pt.viewport(nt),pt.scissor(bt),pt.setScissorTest(Ot),H){let ut=Dt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,ut.__webglTexture,$)}else if(ft){let ut=U;for(let yt=0;yt<S.textures.length;yt++){let Et=Dt.get(S.textures[yt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+yt,Et.__webglTexture,$,ut)}}else if(S!==null&&$!==0){let ut=Dt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ut.__webglTexture,$)}q=-1};function Wu(S){let U=Dt.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=_e.textureFormatReadable(S.format),U.__typeReadable=_e.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,$,B,H,ft,Mt,ut=0){if(!(S&&S.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Mt!==void 0&&(yt=yt[Mt],Array.isArray(yt)&&(yt=yt[0])),yt){pt.bindFramebuffer(F.FRAMEBUFFER,yt);try{let Et=S.textures[ut],zt=Et.format,Zt=Et.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ut);let St=Wu(Et);if(St.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-B&&$>=0&&$<=S.height-H&&F.readPixels(U,$,B,H,rt.convert(zt),rt.convert(Zt),ft)}finally{let Et=et!==null?Dt.get(et).__webglFramebuffer:null;pt.bindFramebuffer(F.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(S,U,$,B,H,ft,Mt,ut=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Mt!==void 0&&(yt=yt[Mt],Array.isArray(yt)&&(yt=yt[0])),yt)if(U>=0&&U<=S.width-B&&$>=0&&$<=S.height-H){pt.bindFramebuffer(F.FRAMEBUFFER,yt);let Et=S.textures[ut],zt=Et.format,Zt=Et.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ut);let St=Wu(Et);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,jt),F.bufferData(F.PIXEL_PACK_BUFFER,ft.byteLength,F.STREAM_READ),F.readPixels(U,$,B,H,rt.convert(zt),rt.convert(Zt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Ee=et!==null?Dt.get(et).__webglFramebuffer:null;pt.bindFramebuffer(F.FRAMEBUFFER,Ee);let de=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ef(F,de,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,jt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ft),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(jt),F.deleteSync(de),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,$=0){let B=Math.pow(2,-$),H=Math.floor(S.image.width*B),ft=Math.floor(S.image.height*B),Mt=U!==null?U.x:0,ut=U!==null?U.y:0;Bt.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Mt,ut,H,ft),pt.unbindTexture()},this.copyTextureToTexture=function(S,U,$=null,B=null,H=0,ft=0){let Mt,ut,yt,Et,zt,Zt,St,jt,Ee,de=S.isCompressedTexture?S.mipmaps[ft]:S.image;if($!==null)Mt=$.max.x-$.min.x,ut=$.max.y-$.min.y,yt=$.isBox3?$.max.z-$.min.z:1,Et=$.min.x,zt=$.min.y,Zt=$.isBox3?$.min.z:0;else{let te=Math.pow(2,-H);Mt=Math.floor(de.width*te),ut=Math.floor(de.height*te),S.isDataArrayTexture?yt=de.depth:S.isData3DTexture?yt=Math.floor(de.depth*te):yt=1,Et=0,zt=0,Zt=0}B!==null?(St=B.x,jt=B.y,Ee=B.z):(St=0,jt=0,Ee=0);let ue=rt.convert(U.format),He=rt.convert(U.type),wt;U.isData3DTexture?(Bt.setTexture3D(U,0),wt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Bt.setTexture2DArray(U,0),wt=F.TEXTURE_2D_ARRAY):(Bt.setTexture2D(U,0),wt=F.TEXTURE_2D),pt.activeTexture(F.TEXTURE0),pt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),pt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),pt.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Ye=pt.getParameter(F.UNPACK_ROW_LENGTH),ne=pt.getParameter(F.UNPACK_IMAGE_HEIGHT),Vi=pt.getParameter(F.UNPACK_SKIP_PIXELS),Ve=pt.getParameter(F.UNPACK_SKIP_ROWS),So=pt.getParameter(F.UNPACK_SKIP_IMAGES);pt.pixelStorei(F.UNPACK_ROW_LENGTH,de.width),pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,de.height),pt.pixelStorei(F.UNPACK_SKIP_PIXELS,Et),pt.pixelStorei(F.UNPACK_SKIP_ROWS,zt),pt.pixelStorei(F.UNPACK_SKIP_IMAGES,Zt);let xi=S.isDataArrayTexture||S.isData3DTexture,Gi=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let te=Dt.get(S),Be=Dt.get(U),wn=Dt.get(te.__renderTarget),be=Dt.get(Be.__renderTarget);pt.bindFramebuffer(F.READ_FRAMEBUFFER,wn.__webglFramebuffer),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Oe=0;Oe<yt;Oe++)xi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(S).__webglTexture,H,Zt+Oe),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(U).__webglTexture,ft,Ee+Oe)),F.blitFramebuffer(Et,zt,Et+Mt,zt+ut,St,jt,St+Mt,jt+ut,F.DEPTH_BUFFER_BIT,F.NEAREST);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||Dt.has(S)){let te=Dt.get(S),Be=Dt.get(U);pt.bindFramebuffer(F.READ_FRAMEBUFFER,L),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let wn=0;wn<yt;wn++)xi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,te.__webglTexture,H,Zt+wn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,te.__webglTexture,H),Gi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.__webglTexture,ft,Ee+wn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Be.__webglTexture,ft),H!==0?F.blitFramebuffer(Et,zt,Et+Mt,zt+ut,St,jt,St+Mt,jt+ut,F.COLOR_BUFFER_BIT,F.NEAREST):Gi?F.copyTexSubImage3D(wt,ft,St,jt,Ee+wn,Et,zt,Mt,ut):F.copyTexSubImage2D(wt,ft,St,jt,Et,zt,Mt,ut);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Gi?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(wt,ft,St,jt,Ee,Mt,ut,yt,ue,He,de.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(wt,ft,St,jt,Ee,Mt,ut,yt,ue,de.data):F.texSubImage3D(wt,ft,St,jt,Ee,Mt,ut,yt,ue,He,de):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ft,St,jt,Mt,ut,ue,He,de.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ft,St,jt,de.width,de.height,ue,de.data):F.texSubImage2D(F.TEXTURE_2D,ft,St,jt,Mt,ut,ue,He,de);pt.pixelStorei(F.UNPACK_ROW_LENGTH,Ye),pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ne),pt.pixelStorei(F.UNPACK_SKIP_PIXELS,Vi),pt.pixelStorei(F.UNPACK_SKIP_ROWS,Ve),pt.pixelStorei(F.UNPACK_SKIP_IMAGES,So),ft===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(wt),pt.unbindTexture()},this.initRenderTarget=function(S){Dt.get(S).__webglFramebuffer===void 0&&Bt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Bt.setTextureCube(S,0):S.isData3DTexture?Bt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Bt.setTexture2DArray(S,0):Bt.setTexture2D(S,0),pt.unbindTexture()},this.resetState=function(){X=0,V=0,et=null,pt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var hp={type:"change"},tu={type:"start"},dp={type:"end"},Il=new ci,up=new ze,Xv=Math.cos(70*Dh.DEG2RAD),De=new O,on=2*Math.PI,ie={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qh=1e-6,oo=class extends qr{constructor(t,e=null){super(t,e),this.state=ie.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ii.ROTATE,MIDDLE:Ii.DOLLY,RIGHT:Ii.PAN},this.touches={ONE:Pi.ROTATE,TWO:Pi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new hn,this._lastTargetPosition=new O,this._quat=new hn().setFromUnitVectors(t.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hs,this._sphericalDelta=new Hs,this._scale=1,this._panOffset=new O,this._rotateStart=new At,this._rotateEnd=new At,this._rotateDelta=new At,this._panStart=new At,this._panEnd=new At,this._panDelta=new At,this._dollyStart=new At,this._dollyEnd=new At,this._dollyDelta=new At,this._dollyDirection=new O,this._mouse=new At,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qv.bind(this),this._onPointerDown=$v.bind(this),this._onPointerUp=Yv.bind(this),this._onContextMenu=eb.bind(this),this._onMouseWheel=Jv.bind(this),this._onKeyDown=Kv.bind(this),this._onTouchStart=Qv.bind(this),this._onTouchMove=tb.bind(this),this._onMouseDown=Zv.bind(this),this._onMouseMove=jv.bind(this),this._interceptControlDown=nb.bind(this),this._interceptControlUp=ib.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ie.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(hp),this.update(),this.state=ie.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;De.copy(e).sub(this.target),De.applyQuaternion(this._quat),this._spherical.setFromVector3(De),this.autoRotate&&this.state===ie.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=on:n>Math.PI&&(n-=on),s<-Math.PI?s+=on:s>Math.PI&&(s-=on),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(De.setFromSpherical(this._spherical),De.applyQuaternion(this._quatInverse),e.copy(this.target).add(De),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=De.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new O(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new O(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=De.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Il.origin.copy(this.object.position),Il.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Il.direction))<Xv?this.object.lookAt(this.target):(up.setFromNormalAndCoplanarPoint(this.object.up,this.target),Il.intersectPlane(up,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Qh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qh||this._lastTargetPosition.distanceToSquared(this.target)>Qh?(this.dispatchEvent(hp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?on/60*this.autoRotateSpeed*t:on/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){De.setFromMatrixColumn(e,0),De.multiplyScalar(-t),this._panOffset.add(De)}_panUp(t,e){this.screenSpacePanning===!0?De.setFromMatrixColumn(e,1):(De.setFromMatrixColumn(e,0),De.crossVectors(this.object.up,De)),De.multiplyScalar(t),this._panOffset.add(De)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;De.copy(s).sub(this.target);let r=De.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(on*this._rotateDelta.x/e.clientHeight),this._rotateUp(on*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(on*this._rotateDelta.x/e.clientHeight),this._rotateUp(on*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new At,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function $v(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function qv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Yv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(dp),this.state=ie.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Zv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ie.DOLLY;break;case Ii.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ie.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ie.ROTATE}break;case Ii.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ie.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ie.PAN}break;default:this.state=ie.NONE}this.state!==ie.NONE&&this.dispatchEvent(tu)}function jv(i){switch(this.state){case ie.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ie.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Jv(i){this.enabled===!1||this.enableZoom===!1||this.state!==ie.NONE||(i.preventDefault(),this.dispatchEvent(tu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(dp))}function Kv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Qv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Pi.ROTATE:if(this.enableRotate===!1){this.state=ie.NONE;break}this._handleTouchStartRotate(i),this.state=ie.TOUCH_ROTATE;break;case Pi.PAN:if(this.enablePan===!1){this.state=ie.NONE;break}this._handleTouchStartPan(i),this.state=ie.TOUCH_PAN;break;default:this.state=ie.NONE}break;case 2:switch(this.touches.TWO){case Pi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ie.TOUCH_DOLLY_PAN;break;case Pi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ie.TOUCH_DOLLY_ROTATE;break;default:this.state=ie.NONE}break;default:this.state=ie.NONE}this.state!==ie.NONE&&this.dispatchEvent(tu)}function tb(i){switch(this._trackPointer(i),this.state){case ie.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ie.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ie.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ie.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ie.NONE}}function eb(i){this.enabled!==!1&&i.preventDefault()}function nb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ib(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ns=Math.PI/180,fp={sin:i=>Math.sin(i*ns),cos:i=>Math.cos(i*ns),tan:i=>Math.tan(i*ns),asin:i=>Math.asin(i)/ns,acos:i=>Math.acos(i)/ns,atan:i=>Math.atan(i)/ns,atan2:(i,t)=>Math.atan2(i,t)/ns,sqrt:Math.sqrt,abs:Math.abs,min:Math.min,max:Math.max,round:Math.round,floor:Math.floor,ceil:Math.ceil},pp={pi:Math.PI};function sb(i){let t=[],e=/\s*(?:(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)|([A-Za-z_][A-Za-z0-9_]*)|(\S))/y,n;for(e.lastIndex=0;e.lastIndex<i.length&&(n=e.exec(i));)if(n[1]!==void 0)t.push({k:"num",v:parseFloat(n[1])});else if(n[2]!==void 0)t.push({k:"name",v:n[2]});else if(n[3]!==void 0){if(!"+-*/%(),".includes(n[3]))throw new Error(`expression "${i}": unexpected "${n[3]}"`);t.push({k:"op",v:n[3]})}return t}function rb(i){let t=sb(String(i)),e=0,n=new Set,s=()=>t[e],r=()=>t[e++],o=d=>{let u=r();if(!u||u.v!==d)throw new Error(`expression "${i}": expected "${d}"`)};function a(){let d=r();if(!d)throw new Error(`expression "${i}": unexpected end`);if(d.k==="num")return()=>d.v;if(d.k==="op"&&d.v==="("){let u=h();return o(")"),u}if(d.k==="op"&&d.v==="-"){let u=c();return p=>-u(p)}if(d.k==="op"&&d.v==="+")return c();if(d.k==="name"){if(s()&&s().v==="("){let u=Object.hasOwn(fp,d.v)?fp[d.v]:null;if(!u)throw new Error(`expression "${i}": unknown function ${d.v}`);r();let p=[];if(s()&&s().v!==")")for(p.push(h());s()&&s().v===",";)r(),p.push(h());return o(")"),x=>u(...p.map(m=>m(x)))}return Object.hasOwn(pp,d.v)?()=>pp[d.v]:(n.add(d.v),u=>{let p=Object.hasOwn(u,d.v)?u[d.v]:void 0;if(typeof p!="number"||!Number.isFinite(p))throw new Error(`expression "${i}": unknown name ${d.v}`);return p})}throw new Error(`expression "${i}": unexpected "${d.v}"`)}function c(){return a()}function l(){let d=c();for(;s()&&"*/%".includes(s().v)&&s().k==="op";){let u=r().v,p=c(),x=d;d=u==="*"?m=>x(m)*p(m):u==="/"?m=>x(m)/p(m):m=>x(m)%p(m)}return d}function h(){let d=l();for(;s()&&(s().v==="+"||s().v==="-")&&s().k==="op";){let u=r().v,p=l(),x=d;d=u==="+"?m=>x(m)+p(m):m=>x(m)-p(m)}return d}let f=h();if(e<t.length)throw new Error(`expression "${i}": unexpected "${t[e].v}"`);return{names:n,fn:f}}var mp=new Map;function pn(i,t={}){if(typeof i=="number")return i;if(typeof i!="string")throw new Error(`expected a number or an expression, got ${JSON.stringify(i)}`);let e=mp.get(i);return e||(e=rb(i),mp.set(i,e)),e.fn(t)}var is=(i,t)=>i.map(e=>pn(e,t));function eu(i,t={}){return String(i).replace(/\{([^{}:]+)(?::(\d))?\}/g,(e,n,s)=>{let r=pn(n.trim(),t),o=s!==void 0?+s:Math.abs(r-Math.round(r))<1e-9?0:1;return r.toFixed(o)})}var Qt={add:(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],sub:(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],scale:(i,t)=>[i[0]*t,i[1]*t,i[2]*t],lerp:(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],len:i=>Math.hypot(i[0],i[1],i[2])},mn={ident:()=>[0,0,0,1],fromAxisAngle(i,t){let e=Math.hypot(i[0],i[1],i[2])||1,n=Math.sin(t/2)/e;return[i[0]*n,i[1]*n,i[2]*n,Math.cos(t/2)]},mul(i,t){return[i[3]*t[0]+i[0]*t[3]+i[1]*t[2]-i[2]*t[1],i[3]*t[1]-i[0]*t[2]+i[1]*t[3]+i[2]*t[0],i[3]*t[2]+i[0]*t[1]-i[1]*t[0]+i[2]*t[3],i[3]*t[3]-i[0]*t[0]-i[1]*t[1]-i[2]*t[2]]},rotate(i,t){let[e,n,s,r]=i,o=2*(n*t[2]-s*t[1]),a=2*(s*t[0]-e*t[2]),c=2*(e*t[1]-n*t[0]);return[t[0]+r*o+(n*c-s*a),t[1]+r*a+(s*o-e*c),t[2]+r*c+(e*a-n*o)]},slerp(i,t,e){let[n,s,r,o]=t,a=i[0]*n+i[1]*s+i[2]*r+i[3]*o;a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c,l;if(a>.9995)c=1-e,l=e;else{let d=Math.acos(a),u=Math.sin(d);c=Math.sin((1-e)*d)/u,l=Math.sin(e*d)/u}let h=[i[0]*c+n*l,i[1]*c+s*l,i[2]*c+r*l,i[3]*c+o*l],f=Math.hypot(...h)||1;return h.map(d=>d/f)}},ss={linear:i=>i,inOut:i=>i*i*(3-2*i),out:i=>1-(1-i)*(1-i)},lo=i=>Math.min(1,Math.max(0,i)),Ys=i=>i*Math.PI/180,Xn=()=>({p:[0,0,0],q:mn.ident()}),Dl=(i,t)=>Qt.add(mn.rotate(i.q,t),i.p),Nl=(i,t)=>({q:mn.mul(i.q,t.q),p:Qt.add(mn.rotate(i.q,t.p),i.p)});function ob(i,t,e){return{p:Qt.lerp(i.p,t.p,e),q:mn.slerp(i.q,t.q,e)}}function Ll(i,t=[0,0,0]){if(!i)return[0,0,0];if(Array.isArray(i))return i.slice(0,3);let e=[0,0,i.dz||0];if(i.outx!==void 0&&(e[0]=(t[0]>=0?1:-1)*i.outx),i.radial!==void 0){let n=Math.hypot(t[0],t[1]),s=n>1e-6?[t[0]/n,t[1]/n]:[1,0];e[0]+=s[0]*i.radial,e[1]+=s[1]*i.radial}return i.dx!==void 0&&(e[0]+=i.dx),i.dy!==void 0&&(e[1]+=i.dy),e}function nu(i,t){let e=i.rot||null,n=i.dp;if(n===void 0&&((i.radial!==void 0||i.outx!==void 0)&&(n={radial:i.radial,outx:i.outx,dz:i.dz}),n))for(let s of Object.keys(n))n[s]===void 0&&delete n[s];return{t:i.t??0,dp:Ll(n,t),deg:e?e.deg:0,axis:e?e.axis:null,pivot:e?e.pivot||[0,0,0]:null}}function Pl(i){if(!i.axis||!i.deg)return{p:i.dp.slice(),q:mn.ident()};let t=mn.fromAxisAngle(i.axis,Ys(i.deg)),e=i.pivot||[0,0,0];return{q:t,p:Qt.add(Qt.sub(e,mn.rotate(t,e)),i.dp)}}function ab(i,t,e){return{t:0,dp:Qt.lerp(i.dp,t.dp,e),deg:i.deg+(t.deg-i.deg)*e,axis:i.axis||t.axis,pivot:i.pivot||t.pivot}}function lb(i,t,e=ss.inOut){if(t<=i[0].t)return Pl(i[0]);let n=i[i.length-1];if(t>=n.t)return Pl(n);for(let s=0;s<i.length-1;s++){let r=i[s],o=i[s+1];if(t>=r.t&&t<=o.t){let a=o.t>r.t?(t-r.t)/(o.t-r.t):1;return Pl(ab(r,o,e(a)))}}return Pl(n)}function su(i,t,e,n,s={}){let r=s[i],o=Xn();if(r?.fixed)o={p:r.fixed.p.slice(),q:r.fixed.q.slice()};else if(r?.samples)o=cb(r.samples,ru(r,t,n)[Object.keys(r.vars)[0]]);else if(r){let c={...n,...ru(r,t,n)};for(let l of r.chain||[]){let h;if(l.t)h={q:mn.ident(),p:is(l.t,c)};else if(l.rx!==void 0||l.ry!==void 0||l.rz!==void 0){let f=l.rx!==void 0?[1,0,0]:l.ry!==void 0?[0,1,0]:[0,0,1];h={q:mn.fromAxisAngle(f,Ys(pn(l.rx??l.ry??l.rz,c))),p:[0,0,0]}}else if(l.rot){let f=mn.fromAxisAngle(is(l.rot.axis,c),Ys(pn(l.rot.deg,c))),d=l.rot.pivot?is(l.rot.pivot,c):[0,0,0];h={q:f,p:Qt.sub(d,mn.rotate(f,d))}}else throw new Error(`pose ${i}: unknown chain entry ${JSON.stringify(l)}`);o=Nl(h,o)}}let a=e?Ll(e):[0,0,0];return{q:o.q,p:Qt.add(o.p,a)}}function cb(i,t){if(!(t>i[0][0]))return{p:i[0][1].slice(),q:i[0][2].slice()};let e=i[i.length-1];if(t>=e[0])return{p:e[1].slice(),q:e[2].slice()};let n=0,s=i.length-1;for(;s-n>1;){let o=n+s>>1;i[o][0]<=t?n=o:s=o}let r=(t-i[n][0])/(i[s][0]-i[n][0]);return{p:Qt.lerp(i[n][1],i[s][1],r),q:mn.slerp(i[n][2],i[s][2],r)}}function ru(i,t,e){let n={};for(let[s,r]of Object.entries(i?.vars||{}))n[s]=t&&t[s]!=null?t[s]:pn(r,e);return n}function iu(i,t,e,n){let s={};for(let r of Object.keys(t?.vars||{})){let o=i.vars?.[r]??i[r];s[r]=n&&n[r]!=null?n[r]:o!=null?pn(o,e):null}return ru(t,s,e)}function hb(i,t,e,n,s){let r=a=>su(a.pose,iu(a,n[a.pose],e,s),a.dp,e,n);if(t<=i[0].t)return r(i[0]);let o=i[i.length-1];if(t>=o.t)return r(o);for(let a=0;a<i.length-1;a++){let c=i[a],l=i[a+1];if(t>=c.t&&t<=l.t){let h=ss.inOut(l.t>c.t?(t-c.t)/(l.t-c.t):1);if(c.pose===l.pose){let f=n[c.pose],d=iu(c,f,e,s),u=iu(l,f,e,s),p={};for(let g of Object.keys(d))p[g]=d[g]+(u[g]-d[g])*h;let x=c.dp?Ll(c.dp):[0,0,0],m=l.dp?Ll(l.dp):[0,0,0];return su(c.pose,p,Qt.lerp(x,m,h),e,n)}return ob(r(c),r(l),h)}}return r(o)}function ub(i,t){let e=i.groups[t]?.pose;return i.poses[e]?su(e,null,null,i.params,i.poses):Xn()}function db(i,t){return i.initial?.group[t]||ub(i,t)}function fb(i,t){let e=[];for(let n of i||[]){let s=n.repeat?Object.entries(n.repeat)[0]:null;(s?s[1]:[null]).forEach((o,a)=>{let c=s?{...t,[s[0]]:o}:t,l={type:n.type,group:n.group||null,index:a,label:n.label?eu(n.label,c):""},h=n.t?is(n.t,c):[0,1];if(l.t=[Math.max(0,Math.min(1,h[0])),Math.max(0,Math.min(1,h[1]))],l.at=is(n.at||[0,0,0],c),n.type==="drill"){let f=is(n.axis||[0,0,-1],c),d=Qt.len(f)||1;l.axis=Qt.scale(f,1/d),l.dia=pn(n.dia??3,c),l.depth=pn(n.depth??10,c),l.surface=pn(n.surface??0,c),l.approach=pn(n.approach??12,c)}else if(n.type==="callout")l.text=eu(n.text||"",c);else throw new Error(`unknown op type ${n.type}`);e.push(l)})}return e}function gp(i,t){return t<=.15?-i.approach*(1-ss.inOut(t/.15)):t<=.75?i.depth*ss.inOut((t-.15)/.6):i.depth-(i.depth+i.approach)*ss.inOut((t-.75)/.25)}function xp(i,t){let e=[];for(let n of i.ops){if(t<n.step.t0)break;let s=n.t1-n.t0,r=s>0?lo((t-n.t0)/s):1,o=t<n.t0?"pending":t>=n.t1?"done":"active",a={op:n,phase:o,u:r};if(n.type==="drill"){a.tip=o==="active"?gp(n,r):null;let c=o==="done"?n.depth:o==="active"?Math.max(...[.15,.75].map(l=>gp(n,Math.min(r,l)))):0;a.hole=Math.max(0,c-n.surface)}e.push(a)}return e}function au(i,t={}){let e={};for(let n of i.options||[])e[n.id]=typeof t[n.id]=="boolean"?t[n.id]:!!n.default;return e}function pb(i,t){if(!i.option)return!0;let e=i.option.startsWith("!"),n=!!t[e?i.option.slice(1):i.option];return e?!n:n}function lu(i,t={}){let e=t.optional||{},n=au(i,t.options),s=m=>!(m.optional&&e[m.id]===!1)&&pb(m,n),r=new Map;for(let m of t.steps||i.steps)for(let g of m.moves||[])for(let y of g.to)!y.startsWith("@")&&!r.has(y)&&r.set(y,m);let o=new Set([...r].filter(([,m])=>!s(m)).map(([m])=>m)),a=t.initial||null,c=new Map(i.instances.map(m=>[m.id,m])),l=[],h=new Map,f=new Map,d=[],u=0;for(let m of t.steps||i.steps){if(!s(m))continue;let g=m.dur??3,y={id:m.id,index:l.length,stage:m.stage,title:m.title,text:m.text||"",dur:g,t0:u,t1:u+g,raw:m,targets:new Set,groupTargets:new Set},w=[];for(let T of m.moves||[]){let A=T.to,v=A.length,[E,P]=T.t||[0,1],I=Math.min(T.stagger||0,v>1?.7/(v-1):0);for(let N=0;N<v;N++){let k=A[N];if(o.has(k)&&!a)continue;let W=E+N*I*(P-E),L=P-(v-1-N)*I*(P-E),G={step:y,t0:u+W*g,t1:u+L*g,hideAfter:!!T.hideAfter};if(k.startsWith("@")){let X=k.slice(1);G.keys=T.keys.map(V=>({...V,pose:V.pose||i.groups?.[X]?.pose})).sort((V,et)=>V.t-et.t),f.has(X)||f.set(X,[]),f.get(X).push(G),w.push(f.get(X)),y.groupTargets.add(X)}else{if(a&&!a.inst[k]?.visible)continue;let X=c.get(k)?.center||[0,0,0],V;T.keys?V=T.keys.map(et=>nu(et,X)):V=[nu({t:0,...T.from},X),nu({t:1},X)],V.sort((et,q)=>et.t-q.t),G.keys=V,h.has(k)||h.set(k,[]),h.get(k).push(G),y.targets.add(k)}}}let b=fb(m.ops,i.params||{});if(!((m.moves||[]).length&&!y.targets.size&&!y.groupTargets.size&&!b.length)){for(let T of b)d.push({...T,step:y,t0:u+T.t[0]*g,t1:u+T.t[1]*g}),y.ops=(y.ops||0)+1;l.push(y),u+=g}}for(let m of h.values())m.sort((g,y)=>g.step.t0-y.step.t0||g.t0-y.t0);for(let m of f.values())m.sort((g,y)=>g.step.t0-y.step.t0||g.t0-y.t0);let p=new Set,x=new Set;for(let m of i.instances)h.has(m.id)||(a&&a.inst[m.id]?.visible?p.add(m.id):x.add(m.id));return d.sort((m,g)=>m.step.t0-g.step.t0||m.t0-g.t0),{steps:l,total:u,tracks:h,groupTracks:f,absent:x,idle:p,initial:a,ops:d,params:i.params||{},poses:i.poses||{},groups:i.groups||{}}}function _p(i,t){let e=Zs(i,i.total,{vars:t}),n={};for(let[s,r]of Object.entries(e.inst))n[s]={visible:r.visible,pose:r.pose};return{inst:n,group:e.group}}function rs(i,t){if(!i.steps.length)return-1;for(let e=i.steps.length-1;e>=0;e--)if(t>=i.steps[e].t0)return e;return 0}function Zs(i,t,e={}){let n={},s={},r=rs(i,t),o=i.steps[r];for(let[a,c]of i.tracks){let l=i.initial?.inst[a],h=l?l.pose:Xn(),f=!!l,d=!1,u=l?"placed":"future";for(let p of c){if(t<p.step.t0)break;f=!0,u="placed";let x=p.t1-p.t0,m=x>0?lo((t-p.t0)/x):t>=p.t1?1:0;h=lb(p.keys,m),t>p.t0&&t<p.t1&&(d=!0),p.hideAfter&&t>=p.t1&&(f=!1,u="gone")}n[a]={visible:f,absent:!1,phase:u,pose:h,active:d}}for(let a of i.absent)n[a]={visible:!1,absent:!0,phase:"absent",pose:Xn(),active:!1};for(let a of i.idle||[])n[a]={visible:!0,absent:!1,phase:"placed",pose:i.initial.inst[a].pose,active:!1};for(let a of Object.keys(i.initial?.group||{}))i.groupTracks.has(a)||(s[a]=i.initial.group[a]);for(let[a,c]of i.groupTracks){let l=db(i,a);for(let h of c){if(t<h.step.t0)break;let f=h.t1-h.t0,d=f>0?lo((t-h.t0)/f):t>=h.t1?1:0;l=hb(h.keys,d,i.params,i.poses,e.vars)}s[a]=l}return{T:t,stepIndex:r,step:o,inst:n,group:s}}var mb=(i,t)=>((t-i)%360+540)%360-180;function cu(i,t,e){return{target:Qt.lerp(i.target,t.target,e),az:i.az+mb(i.az,t.az)*e,el:i.el+(t.el-i.el)*e,dist:i.dist+(t.dist-i.dist)*e}}function gb(i,t,e){if(!t.length)return null;let n=rs(i,e),s=i.steps[n],r=t[n],o=t[Math.max(0,n-1)],a=Math.min(2.4,s.dur*.7),c=a>0?ss.inOut(lo((e-s.t0)/a)):1;return cu(o,r,n===0?1:c)}function yp(i){let t=Ys(i.az),e=Ys(i.el);return[i.target[0]+i.dist*Math.sin(t)*Math.cos(e),i.target[1]-i.dist*Math.cos(t)*Math.cos(e),i.target[2]+i.dist*Math.sin(e)]}function ou(i,t,e,n=null,s=0){let r=[1e9,1e9,1e9],o=[-1e9,-1e9,-1e9],a=0;for(let h of e){let f=t.get(h),d=i.inst[h];if(!f||!d||!d.visible)continue;let u=i.group[f.group]||Xn(),p=s&&n?n.get(h):null,x=p?{p:Qt.add(d.pose.p,Qt.scale(p,s)),q:d.pose.q}:d.pose,m=Nl(u,x),g=f.bbox;for(let y=0;y<8;y++){let w=Dl(m,[y&1?g[3]:g[0],y&2?g[4]:g[1],y&4?g[5]:g[2]]);for(let b=0;b<3;b++)r[b]=Math.min(r[b],w[b]),o[b]=Math.max(o[b],w[b])}a++}let c=a?[(r[0]+o[0])/2,(r[1]+o[1])/2,(r[2]+o[2])/2]:[0,0,0],l=a?Qt.len(Qt.sub(o,r))/2:0;return{lo:r,hi:o,n:a,center:c,radius:l}}function vp(i,t,e,{fov:n=38,aspect:s=1.5,opts:r={},allIds:o=null}={}){let a=t.raw.camera||{},l=[t.t0+1e-6,(t.t0+t.t1)/2,t.t1-1e-6].map(P=>Zs(i,P,r)),h=a.focus&&a.focus.length?a.focus:o||[...e.keys()],f=l.map(P=>ou(P,e,h)).filter(P=>P.n);if(!f.length)return{target:[0,0,100],endTarget:[0,0,100],az:a.az??38,el:a.el??35,dist:1200,follow:!1,focus:h,travel:0,rOne:0};let d=[1e9,1e9,1e9],u=[-1e9,-1e9,-1e9];for(let P of f)for(let I=0;I<3;I++)d[I]=Math.min(d[I],P.lo[I]),u[I]=Math.max(u[I],P.hi[I]);let p=[(d[0]+u[0])/2,(d[1]+u[1])/2,(d[2]+u[2])/2],x=Math.tan(Ys(n)/2),m=Math.min(x,x*(s||1)),g=2*Math.atan(m),y=P=>Math.max(220,Math.max(60,P)/Math.sin(g/2)*1.05/(a.zoom||1)),w=Qt.len(Qt.sub(u,d))/2,b=Math.max(...f.map(P=>P.radius)),T=0;for(let P=0;P<f.length;P++)for(let I=P+1;I<f.length;I++)T=Math.max(T,Qt.len(Qt.sub(f[P].center,f[I].center)));let A=a.follow!=null?!!a.follow:T>Math.max(120,b*.6),v=ou(l[l.length-1],e,h),E=A&&v.n?v.center:p;return{target:p,endTarget:E,az:a.az??38,el:a.el??35,dist:y(A?b*1.15:w),follow:A,focus:h,travel:T,rOne:b}}function bp(i,t,e,n,{state:s=null,opts:r={},explodeOff:o=null,explode:a=0}={}){let c=gb(i,t,e);if(!c)return null;let l=rs(i,e),h=t[l],f=l>0&&t[l-1].follow;if(h?.follow||f){let d=s||Zs(i,e,r),u=h.target;if(h.follow){let y=ou(d,n,h.focus,o,a);y.n&&(u=y.center)}let p=i.steps[l],x=Math.min(2.4,p.dur*.7),m=ss.inOut(x>0?lo((e-p.t0)/x):1),g=l===0?u:t[l-1].endTarget||t[l-1].target;c.target=Qt.lerp(g,u,m)}return c}function Mp(i,t,e){let n=[],s=[],r=[...t.values()].filter(o=>o.part===e);if(!r.length)return{direct:n,group:s};for(let o=0;o<i.steps.length;o++){let a=i.steps[o];if([...a.targets].some(h=>t.get(h)?.part===e)){n.push(o);continue}if(!a.groupTargets.size)continue;let c=r.filter(h=>h.group&&a.groupTargets.has(h.group));if(!c.length)continue;let l=Zs(i,a.t0+1e-6);c.some(h=>l.inst[h.id]?.visible)&&s.push(o)}return{direct:n,group:s}}var hu=new Map;function ae(i,t){if(hu.has(i))return hu.get(i);let e=t;try{let n=getComputedStyle(document.documentElement).getPropertyValue("--3d-"+i).trim(),s=/^#([0-9a-f]{6})$/i.exec(n);s&&(e=parseInt(s[1],16))}catch{}return hu.set(i,e),e}var an=(i,t)=>"#"+ae(i,t).toString(16).padStart(6,"0");function Sp(i,t=""){try{return getComputedStyle(document.documentElement).getPropertyValue(i).trim()||t}catch{return t}}var os=1,Ul=new Map;function Fl(i){let t=Ul.get(i.id);if(!t){let e=new Ae;e.userData={open:i.open,over:i.over};let n=new Xe(i.positions,3);e.setAttribute("position",n),e.setIndex(new Xe(i.indices,1));let s=new sn(new O(...i.bbox.slice(0,3)),new O(...i.bbox.slice(3)));e.boundingBox=s,e.boundingSphere=s.getBoundingSphere(new zn);let r=new Ae;r.setAttribute("position",n),r.setIndex(new Xe(i.edges,1)),r.boundingSphere=e.boundingSphere,t={geo:e,edges:r,bbox:i.bbox,nf:i.nf},Ul.set(i.id,t)}return t}function kl(i,t,e){let n=i.geometry;return{id:t,plate:e,mesh:i,positions:n.attributes.position.array,index:n.index.array,matrix:i.matrixWorld.elements.slice(),open:n.userData.open,over:n.userData.over,box:n.boundingBox.clone().applyMatrix4(i.matrixWorld)}}function Bl(i,t,e,n=Me){let s=new Ae;s.setAttribute("position",i.geometry.attributes.position),s.setIndex(new Xe(t,1)),s.boundingSphere=i.geometry.boundingSphere;let r=new n(s,e);return r.matrixAutoUpdate=!1,r.matrix.copy(i.matrix),r.matrixWorldNeedsUpdate=!0,e.clippingPlanes=i.material.clippingPlanes,i.parent.add(r),r}function co(i){i.removeFromParent(),i.geometry.deleteAttribute("position"),i.geometry.dispose(),i.material.dispose()}var zl=i=>{let t=new Nt(i);return new Ln({color:t,emissive:t,emissiveIntensity:.55,roughness:.8,flatShading:!0,side:$e})};function wp(){for(let i of Ul.values())i.geo.dispose(),i.edges.dispose();Ul.clear()}var xb=.034,_b=5,Ol=class{constructor(t){this.host=t,this.renderer=new Al({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.sharp=Math.min(window.devicePixelRatio||1,2),this.renderer.setPixelRatio(this.sharp),this.slow=0,this.heavy=!1,this.draft=!1,this.renderer.localClippingEnabled=!0,this.renderer.outputColorSpace=je,t.appendChild(this.renderer.domElement),this.scene=new Ar,this.camera=new Je(30,1,5,12e3),this.camera.up.set(0,0,1),this.camera.layers.enable(os),this.camera.position.set(600,-900,700),this.controls=new oo(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.14,this.controls.maxDistance=6e4,this.controls.zoomToCursor=!0,this.controls.screenSpacePanning=!0,this.scene.add(new Vr(ae("sky",15265526),ae("ground",3159356),1.1));let e=new ji(ae("sun",16777215),1.6);e.position.set(400,-600,900),this.scene.add(e);let n=new ji(ae("fill",11848684),.6);n.position.set(-700,500,300),this.scene.add(n);let s=new ji(ae("rim",16769728),.35);s.position.set(0,900,-300),this.scene.add(s),this.onFrame=null,this.onRender=null,this.onUserCamera=null,this.glide=null,this.frames=0,this.raf=0,this.last=0,this.controls.addEventListener("start",()=>{this.glide=null,this.onUserCamera&&this.onUserCamera(),this.request()}),this.controls.addEventListener("change",()=>this.request()),this.renderer.domElement.addEventListener("webglcontextrestored",()=>this.request()),new ResizeObserver(()=>this.resize()).observe(t),this.resize()}showcase(){let t=this.controls,e=()=>{t.autoRotate=!1};t.enableZoom=!1,t.enablePan=!1,!matchMedia("(prefers-reduced-motion: reduce)").matches&&(t.autoRotate=!0,t.autoRotateSpeed=4,t.addEventListener("start",e),setTimeout(e,15e3),this.request())}turn(t,e){this.controls.autoRotate=!1;let n=this.view();this.setView({...n,az:n.az+t,el:Math.max(-85,Math.min(85,n.el+e))})}request(){this.raf||(this.raf=requestAnimationFrame(t=>this.tick(t)))}tick(t){this.raf=0;let e=this.last?Math.min(.25,(t-this.last)/1e3):0;this.last=t;let n=!1;if(this.onFrame&&this.onFrame(e)&&(n=!0),this.glide){let s=this.glide;s.t=Math.min(1,s.t+e/s.dur);let r=s.t*s.t*(3-2*s.t);this.place(cu(s.from,s.to,r)),s.t>=1?this.glide=null:n=!0}this.controls.update()&&(n=!0),e>0&&(this.slow=e>xb?this.slow+1:0,this.slow>=_b&&(this.heavy=!0)),this.draftMode(n&&this.heavy),this.fitDepth(),this.renderer.render(this.scene,this.camera),this.lens&&this.drawLens(),this.frames++,this.onRender&&this.onRender(),n?this.request():this.last=0}draftMode(t){if(clearTimeout(this.settle),t!==this.draft){if(!t){this.settle=setTimeout(()=>{this.applyDraft(!1),this.request()},120);return}this.applyDraft(!0)}}applyDraft(t){this.draft=t,this.renderer.setPixelRatio(t?Math.max(1,this.sharp/2):this.sharp),t?this.camera.layers.disable(os):this.camera.layers.enable(os)}resetSpeed(){this.slow=0,this.heavy=!1}fitDepth(){let t=this.camera,e=t.position.distanceTo(this.controls.target),n=Math.min(5,Math.max(.01,e/200)),s=Math.max(12e3,e*6);(Math.abs(n-t.near)>n*.1||s!==t.far)&&(t.near=n,t.far=s,t.updateProjectionMatrix())}resize(){let t=Math.max(1,this.host.clientWidth),e=Math.max(1,this.host.clientHeight);this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.request()}view(){let t=this.camera.position,e=this.controls.target,n=Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z)||1,s=Math.asin((t.z-e.z)/n)*180/Math.PI,r=Math.atan2(t.x-e.x,-(t.y-e.y))*180/Math.PI;return{target:[e.x,e.y,e.z],az:r,el:s,dist:n}}place(t){let e=yp(t);this.camera.position.set(e[0],e[1],e[2]),this.controls.target.set(t.target[0],t.target[1],t.target[2]),this.camera.lookAt(this.controls.target)}setView(t,e=0){e>0&&!matchMedia("(prefers-reduced-motion: reduce)").matches?this.glide={from:this.view(),to:t,t:0,dur:e}:(this.glide=null,this.place(t)),this.request()}lookBeside(t,e,n,s=.45){let r=this.host.clientHeight,o=this.host.clientWidth,a=t.getBoundingClientRect().top-this.host.getBoundingClientRect().top,c=o>700?r:Math.max(120,a),l=Math.tan(this.camera.fov*Math.PI/360),h=n/l*Math.max(r/c,r/o),f=e.az*Math.PI/180,d=e.el*Math.PI/180,u=[-Math.sin(f)*Math.sin(d),Math.cos(f)*Math.sin(d),Math.cos(d)],p=(1-c/r)*h*l;this.setView({az:e.az,el:e.el,dist:h,target:e.target.map((x,m)=>x-u[m]*p)},s)}makeRoom(t,e){let n=this.view(),s=e.getSize(new O).length()/2;this.host.clientWidth>700||n.dist<s/Math.tan(this.camera.fov*Math.PI/360)*.7||this.lookBeside(t,{...n,target:e.getCenter(new O).toArray()},s)}setClip(t){this.renderer.clippingPlanes=t||[],this.request()}hit(t,e){let n=this.rc||(this.rc=new Xr);return n.setFromCamera(new At(e.x,e.y),this.camera),n.intersectObjects(t,!1).find(s=>[...this.renderer.clippingPlanes,...s.object.material.clippingPlanes||[]].every(r=>r.distanceToPoint(s.point)>=-1e-6))||null}ray(t,e){let n=new O(t/this.host.clientWidth*2-1,1-e/this.host.clientHeight*2,.5).unproject(this.camera),s=this.camera.position;return{origin:s.toArray(),dir:n.sub(s).normalize().toArray()}}drawLens(){let{x:t,y:e,left:n,top:s,size:r,zoom:o}=this.lens,a=this.renderer,c=this.camera,l=this.host.clientWidth,h=this.host.clientHeight,f=r/o;c.setViewOffset(l,h,t-f/2,e-f/2,f,f),a.setViewport(n,h-s-r,r,r),a.setScissor(n,h-s-r,r,r),a.setScissorTest(!0),a.render(this.scene,c),a.setScissorTest(!1),a.setViewport(0,0,l,h),c.clearViewOffset()}project(t){let e=new O(t[0],t[1],t[2]).project(this.camera);return e.z>1?null:[(e.x*.5+.5)*this.host.clientWidth,(-e.y*.5+.5)*this.host.clientHeight]}snapshot(t=null){this.applyDraft(!1),this.renderer.render(this.scene,this.camera);let e=this.renderer.domElement;if(!t)return e.toDataURL("image/png");let n=document.createElement("canvas"),s=n.getContext("2d");return n.width=e.width,n.height=e.height,s.drawImage(e,0,0),t(s,e.width/this.host.clientWidth),n.toDataURL("image/png")}};var yb=["show","fade","hide"];function vb(i,t){let e=i.find(n=>n.id===t);return e?i.filter(n=>n.part===e.part).map(n=>n.id):[]}var Hl=class{constructor(t=50){this.cap=t,this.map=new Map,this.past=[],this.future=[],this.rev=0,this.scopeAll=!1,this.scopePart=null}selectPart(t){let e=t||null;return e!==this.scopePart&&(this.scopePart=e,this.scopeAll=!1),this.scopeAll}setScope(t){return this.scopeAll=!!t,this.scopeAll}targetIds(t,e){if(!e)return[];let n=vb(t,e);return this.scopeAll&&n.length>1?n:[e]}get(t){return this.map.get(t)||"show"}get size(){return this.map.size}counts(){let t=0,e=0;for(let n of this.map.values())n==="hide"?t++:e++;return{hidden:t,faded:e}}get any(){return this.map.size>0}snap(){return[...this.map]}load(t){this.map=new Map(t),this.rev++}set(t,e){if(!yb.includes(e))return!1;let n=new Map(this.map);for(let s of t)e==="show"?n.delete(s):n.set(s,e);return this.commit(n)}isolate(t,e){let n=new Set(e);if(t.every(c=>n.has(c)?this.get(c)==="show":this.get(c)==="hide")&&this.isoBefore){let c=this.isoBefore;return this.isoBefore=null,this.commit(new Map(c))}let r=this.snap(),o=new Map;for(let c of t)n.has(c)||o.set(c,"hide");let a=this.commit(o);return a&&(this.isoBefore=r),a}reset(){return this.commit(new Map)}commit(t){return bb(t,this.map)?!1:(this.past.push(this.snap()),this.past.length>this.cap&&this.past.shift(),this.future=[],this.map=t,this.rev++,this.isoBefore=null,!0)}get canUndo(){return this.past.length>0}get canRedo(){return this.future.length>0}undo(){return this.past.length?(this.future.push(this.snap()),this.load(this.past.pop()),!0):!1}redo(){return this.future.length?(this.past.push(this.snap()),this.load(this.future.pop()),!0):!1}serialize(){let t={hide:[],fade:[]};for(let[n,s]of this.map)t[s].push(n);let e=[];for(let n of["hide","fade"])t[n].length&&e.push(`${n}=${t[n].sort().join(",")}`);return e.join("&")}restore(t,e){let n=typeof t=="string"?new URLSearchParams(t):t,s=e?new Set(e):null,r=new Map;for(let o of["fade","hide"])for(let a of(n.get(o)||"").split(","))a&&/^[\w.-]{1,64}$/.test(a)&&(!s||s.has(a))&&r.set(a,o);this.map=r,this.rev++,this.past=[],this.future=[],this.isoBefore=null}};function bb(i,t){if(i.size!==t.size)return!1;for(let[e,n]of i)if(t.get(e)!==n)return!1;return!0}function Ep({added:i,user:t="show",xray:e=!1,focus:n=!1,partGhost:s=!1,nextPreview:r=!1}){return!i&&!r?{draw:!1,opacity:0,pickable:!1,outline:0,tier:"absent"}:t==="hide"?{draw:!1,opacity:0,pickable:!1,outline:0,tier:"hide"}:t==="fade"?{draw:!0,opacity:.16,pickable:!1,outline:.35,tier:"fade"}:!i&&r?{draw:!0,opacity:.14,pickable:!1,outline:0,tier:"preview"}:e&&!n?{draw:!0,opacity:.18,pickable:!0,outline:.5,tier:"xray"}:s?{draw:!0,opacity:.42,pickable:!0,outline:1,tier:"ghost"}:{draw:!0,opacity:1,pickable:!0,outline:1,tier:"normal"}}function Tp(i,t,e){if(!i)return"show";let n=t.filter(o=>o.group===i).map(o=>o.id);if(!n.length)return"show";let s=n.map(e);if(s.every(o=>o==="hide"))return"hide";let r=s.filter(o=>o!=="hide");return r.length&&r.every(o=>o==="fade")?"fade":"show"}function Ap(i,t){return[...i].filter(e=>t(e)==="hide")}function Cp(i,t){return i==="hide"?`${t} hidden`:i==="fade"?`${t} faded`:`${t} shown`}var Mb=new Nt(ae("highlight",3900150)),Sb=new wi({color:ae("hole",461068),polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),wb=new Ln({color:ae("steel",12174028),metalness:.85,roughness:.28}),Eb=new Ln({color:ae("chuck",2962235),metalness:.5,roughness:.5}),Rp=new O(0,1,0),Tb=new Nt(ae("edge",658446)),Ab=new Nt(ae("edge-faded",6258608)),Cb=.12,Vl=class{constructor(t,e,n){this.stage=t,this.m=e,this.base=n,this.root=new Ke,this.root.visible=!1,t.scene.add(this.root),this.seq="assembly",this.opts={xray:!1,ghost:!1,explode:0,edges:!0,section:{on:!1,axis:"x",pos:0,flip:!1},optional:{},options:{},vars:{}},this.objs=new Map,this.groups=new Map,this.T=0,this.autoCam=!0,this.clipPlane=new ze(new O(-1,0,0),0),this.instById=new Map(e.instances.map(s=>[s.id,s])),this.labels=[],this.opObjs=new Map,this.loaded=0,this.vis=new Hl,this.hover=null,this.opState=new Map,this.opRev=-1,this.onVis=null,this.groupInsts=new Map;for(let s of e.instances)this.groupInsts.has(s.group)||this.groupInsts.set(s.group,[]),this.groupInsts.get(s.group).push({id:s.id,group:s.group})}load(t){let e=new $r(1600,32,ae("grid-major",4936541),ae("grid",3159613));e.rotation.x=Math.PI/2,e.position.set(0,300,-.2),e.material.transparent=!0,e.material.opacity=.5,this.root.add(e);for(let l of Object.keys(this.m.groups)){let h=new Ke;this.groups.set(l,h),this.root.add(h)}for(let l of this.m.instances){let h=this.m.parts[l.part]||{color:an("part",13421772),kind:"printed"},f=new Ln({color:h.color,roughness:h.kind==="hardware"?.35:.62,metalness:h.kind==="hardware"?.6:.03,flatShading:!0,side:$e,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});f.emissive=Mb.clone(),f.emissiveIntensity=0;let d=new dn({color:ae("edge",658446),transparent:!0,opacity:.45}),u=new Ke;u.name=l.id,u.visible=!1,(this.groups.get(l.group)||this.root).add(u),this.objs.set(l.id,{inst:l,holder:u,mesh:null,lines:null,mat:f,lmat:d,part:h})}this.recompile();let n=this.m.instances.length,s=l=>lr(l.mesh).then(h=>{let f=this.objs.get(l.id),{geo:d,edges:u}=Fl(h);if(f.mesh=new Me(d,f.mat),f.mesh.userData.instance=l.id,f.lines=new Pn(u,f.lmat),f.lines.layers.set(os),l.m)for(let p of[f.mesh,f.lines]){let x=l.m;p.matrixAutoUpdate=!1,p.matrix.set(x[0],x[3],x[6],x[9],x[1],x[4],x[7],x[10],x[2],x[5],x[8],x[11],0,0,0,1)}f.holder.add(f.mesh,f.lines),this.loaded++,t&&t(this.loaded,n),this.applyObj(l.id),this.stage.request()}),r=Promise.all(this.m.instances.map(s)),o=this.tl.steps[0]?[...this.tl.steps[0].targets]:[],a=Promise.all(o.map(l=>lr(this.instById.get(l).mesh))),c=this.m.instances.every(l=>ed(l.mesh))?Promise.resolve():To(this.base+"/"+(this.m.pack||"assembly.vpk.gz"));return{first:Promise.race([a,c.then(()=>a)]),all:Promise.all([r,c])}}dispose(){for(let t of this.objs.values())t.mat.dispose(),t.lmat.dispose();this.root.children.find(t=>t.type==="GridHelper")?.dispose(),this.clearOps(),this.stage.scene.remove(this.root)}setActive(t){this.root.visible=t,t?(this.applyClip(),this.stage.request()):(this.stage.setClip([]),this.labels=[])}recompile(){let t=this.tl&&this.tl.steps[rs(this.tl,this.T)]?.id,e=lu(this.m,{optional:this.opts.optional,options:this.opts.options});this.asmTl=e,this.explodeOff=new Map;for(let[s,r]of e.tracks){let a=r[0].keys[0].dp.slice();if(Qt.len(a)<1){let c=this.instById.get(s).center,l=Math.hypot(c[0],c[1]);a=l>30?[c[0]/l*60,c[1]/l*60,0]:[0,0,60]}this.explodeOff.set(s,a)}if(this.tl=this.seq==="disassembly"&&this.m.disassembly?lu(this.m,{optional:this.opts.optional,options:this.opts.options,steps:this.m.disassembly.steps,initial:_p(e)}):e,this.tl!==e){let s={t0:-2,t1:-1,id:""},r=e.ops.filter(o=>o.type==="drill").map(o=>({...o,step:s,t0:-2,t1:-1}));this.tl.ops=[...r,...this.tl.ops]}this.cams=this.tl.steps.map(s=>this.stepCamera(s)),this.buildOps();let n=t?this.tl.steps.findIndex(s=>s.id===t):-1;this.T=Math.min(this.T,this.tl.total),n>=0&&(this.T=Math.min(Math.max(this.T,this.tl.steps[n].t0),this.tl.steps[n].t1-1e-6)),this.apply()}setSequence(t){t==="disassembly"&&!this.m.disassembly&&(t="assembly"),!(t===this.seq&&this.tl)&&(this.seq=t,this.tl=null,this.T=0,this.selected=null,this.recompile())}refreshCams(){this.cams=this.tl.steps.map(t=>this.stepCamera(t))}get total(){return this.tl.total}stepCamera(t){let e=this.stage.camera;return vp(this.tl,t,this.instById,{fov:e.fov,aspect:e.aspect||1,opts:this.opts})}get stepIndex(){return rs(this.tl,this.T)}get step(){return this.tl.steps[this.stepIndex]}setT(t,{camera:e=!0}={}){this.T=Math.min(this.tl.total,Math.max(0,t)),this.apply(),e&&this.autoCam&&this.applyCamera()}applyCamera(t=0){if(this.m.model){this.frame(this.shownIds(),1.18,{az:38,el:34},t);return}let e=bp(this.tl,this.cams,this.T,this.instById,{state:this.state,opts:this.opts,explodeOff:this.explodeOff,explode:this.opts.explode});e&&this.stage.setView(e,t)}seekStep(t,e="start"){let n=this.tl.steps[Math.max(0,Math.min(this.tl.steps.length-1,t))];this.autoCam=!0,this.setT(e==="end"?n.t1-1e-6:n.t0+1e-6,{camera:!1}),this.applyCamera(.45)}setOption(t,e){this.opts[t]=e,t==="optional"||t==="options"?this.recompile():(this.apply(),this.applyClip())}setVar(t,e){this.opts.vars={...this.opts.vars,[t]:e},this.apply()}applyClip(){let t=this.opts.section;if(this.root.visible&&t.on){let e=t.flip?1:-1;this.clipPlane.normal.set(t.axis==="x"?e:0,t.axis==="y"?e:0,t.axis==="z"?e:0),this.clipPlane.constant=-e*t.pos,this.stage.setClip([this.clipPlane])}else this.stage.setClip([])}apply(){this.state=Zs(this.tl,this.T,this.opts);let t=this.state;for(let[n,s]of this.groups){let r=t.group[n]||Xn();s.position.set(...r.p),s.quaternion.set(...r.q)}let e=this.tl.steps[t.stepIndex+1];this.nextTargets=e?e.targets:new Set;for(let n of this.objs.keys())this.applyObj(n);this.applyOps(),this.stage.request()}applyObj(t){let e=this.state,n=this.objs.get(t);if(!e||!n)return;let s=e.inst[t],r=e.step,o=!s.visible&&s.phase==="future"&&this.opts.ghost&&!s.absent&&this.nextTargets.has(t),a=this.vis.get(t),c=!!(r&&r.targets.has(t)),l=Ep({added:s.visible,user:a,xray:this.opts.xray,focus:c,partGhost:!!n.part.ghost,nextPreview:o});n.lk=l,n.pickable=l.pickable;let h=l.draw?l.opacity:0;n.opT=h,n.op===void 0||n.user===void 0?(n.op=h,n.ramp=!1):n.user!==a&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(n.ramp=!0),n.user=a,n.ramp||(n.op=h),this.paint(n,t,s,o?Xn():s.pose)}paint(t,e,n,s){let r=t.lk;if(t.holder.visible=!!t.mesh&&(r.draw||t.op>.004),!t.holder.visible)return;if(s){let l=this.opts.explode?this.explodeOff.get(e):null,h=l?Qt.add(s.p,Qt.scale(l,this.opts.explode)):s.p;t.holder.position.set(...h),t.holder.quaternion.set(...s.q)}let o=t.op;t.mat.transparent=o<1,t.mat.opacity=o,t.mat.depthWrite=o>=.5;let a=e===this.selected||e===this.hover;t.mat.emissiveIntensity=r.tier==="preview"?.55:a?.35:r.tier==="fade"?0:this.m.model?.14:this.state.step?.targets.has(e)?.35:0;let c=this.opts.edges&&r.outline>0&&o>.004;t.lines.visible=c,c&&(t.lmat.color.copy(r.tier==="fade"?Ab:Tb),t.lmat.opacity=r.tier==="fade"?.5*Math.min(1,o/.16):.18+.3*o)}tick(t){let e=!1,n=t/Cb;for(let[s,r]of this.objs){if(!r.ramp)continue;let o=r.opT-r.op;Math.abs(o)<=n?(r.op=r.opT,r.ramp=!1):(r.op+=Math.sign(o)*n,e=!0),this.paint(r,s,null,null)}return e}userState(t){return this.vis.get(t)}setVis(t,e){let n=this.vis.set(t,e);return n&&this.visChanged(),n}isolate(t){let e=Array.isArray(t)?t:[t],n=this.vis.isolate(this.m.instances.map(s=>s.id),e);return n&&this.visChanged(),n}resetVis(){let t=this.vis.reset();return t&&this.visChanged(),t}undoVis(){let t=this.vis.undo();return t&&this.visChanged(),t}redoVis(){let t=this.vis.redo();return t&&this.visChanged(),t}restoreVis(t){this.vis.restore(t,this.m.instances.map(e=>e.id)),this.visChanged()}visChanged(){this.apply(),this.onVis&&this.onVis()}copies(t){let e=this.instById.get(t);return e?this.m.instances.filter(n=>n.part===e.part).map(n=>n.id):[]}setHover(t){if(t===this.hover)return;let e=this.hover;this.hover=t,this.state&&(e&&this.applyObj(e),t&&this.applyObj(t),this.stage.request())}boundsOf(t){let e=[1e9,1e9,1e9],n=[-1e9,-1e9,-1e9];for(let s of t){let r=this.instById.get(s),o=this.state?.inst[s];if(!r||!o)continue;let a=this.state.group[r.group]||Xn(),c=Nl(a,o.visible?o.pose:Xn()),l=r.bbox;for(let h=0;h<8;h++){let f=Dl(c,[h&1?l[3]:l[0],h&2?l[4]:l[1],h&4?l[5]:l[2]]);for(let d=0;d<3;d++)e[d]=Math.min(e[d],f[d]),n[d]=Math.max(n[d],f[d])}}return e[0]>n[0]?null:{lo:e,hi:n}}shownIds(){return[...this.objs].filter(([,t])=>t.lk?.draw&&t.pickable).map(([t])=>t)}fit(t={},e=.45){return this.autoCam=!1,this.frame(this.shownIds(),1.18,t,e)}focus(t){return this.autoCam=!1,this.frame([t],1.5)}frame(t,e,n={},s=.45){let r=this.boundsOf(t);if(!r)return!1;let{lo:o,hi:a}=r,c=this.stage.camera,l={...this.stage.view(),...n},h=l.az*Math.PI/180,f=l.el*Math.PI/180,d=Math.tan(c.fov*Math.PI/360),u=d*(c.aspect||1),p=Qt.scale(Qt.sub(a,o),.5),x=[Math.cos(h),Math.sin(h),0],m=[Math.sin(h)*Math.cos(f),-Math.cos(h)*Math.cos(f),Math.sin(f)],g=[-Math.sin(h)*Math.sin(f),Math.cos(h)*Math.sin(f),Math.cos(f)],y=this.m.model?1:60;for(let w=0;w<8;w++){let b=[w&1?p[0]:-p[0],w&2?p[1]:-p[1],w&4?p[2]:-p[2]],T=A=>A[0]*b[0]+A[1]*b[1]+A[2]*b[2];y=Math.max(y,T(m)+e*Math.max(Math.abs(T(x))/u,Math.abs(T(g))/d))}return this.stage.setView({...l,target:[(o[0]+a[0])/2,(o[1]+a[1])/2,(o[2]+a[2])/2],dist:y},s),!0}select(t){this.selected=t,this.apply()}clearOps(){for(let t of this.opObjs.values())t.bit?.removeFromParent(),t.hole?.removeFromParent(),t.hole?.geometry.dispose(),t.bit?.traverse(e=>e.geometry?.dispose()),t.mats?.forEach(e=>e.dispose());this.opObjs.clear()}buildOps(){this.clearOps(),this.tl.ops.forEach((t,e)=>{if(t.type!=="drill")return;let n=t.group&&this.groups.get(t.group)||this.root,s=t.dia/2,r=t.depth+t.approach+25,o=new Ke,a=wb.clone(),c=Eb.clone(),l=Sb.clone(),h=new Me(new Ti(s,s*.92,r,18).translate(0,r/2,0),a),f=new Me(new Br(s,s*1.2,18).rotateX(Math.PI).translate(0,s*.6,0),a);h.position.y=s*1.2;let d=Math.max(7,s*3),u=new Me(new Ti(d,d*.8,34,24).translate(0,17+r+s*1.2,0),c);o.add(h,f,u),o.quaternion.setFromUnitVectors(Rp,new O(-t.axis[0],-t.axis[1],-t.axis[2])),o.visible=!1,n.add(o);let p=new Me(new Ti(s*1.04,s*1.04,1,20).translate(0,-.5,0),l);p.quaternion.copy(o.quaternion),p.visible=!1,n.add(p),this.opObjs.set(e,{bit:o,hole:p,op:t,mats:[a,c,l]})})}applyOps(){let t=xp(this.tl,this.T),e=this.state.step,n=[],s=new Map(t.map(r=>[r.op,r]));this.opRev!==this.vis.rev&&(this.opRev=this.vis.rev,this.opState.clear()),this.tl.ops.forEach((r,o)=>{let a=s.get(r),c=this.opObjs.get(o),l=e&&r.step===e,h=this.opState.get(o);if(h===void 0&&(h=Tp(r.group,this.groupInsts.get(r.group)||[],d=>this.vis.get(d)),this.opState.set(o,h)),h==="hide"){c&&(c.bit.visible=!1,c.hole.visible=!1);return}let f=h==="fade";if(c)for(let d of c.mats)d.transparent=f,d.opacity=f?.16:1,d.depthWrite=!f;if(r.type==="drill"&&c){if(c.bit.visible=!!a&&a.phase==="active",c.bit.visible){let u=Qt.add(r.at,Qt.scale(r.axis,a.tip));c.bit.position.set(...u),c.bit.rotateOnAxis(Rp,.9)}let d=a?a.hole:0;if(c.hole.visible=d>.05,c.hole.visible){let u=Qt.add(r.at,Qt.scale(r.axis,r.surface-.3));c.hole.position.set(...u),c.hole.scale.set(1,d+.3,1)}l&&a&&r.label&&(a.phase==="active"||a.phase==="done"&&r.index===0)&&n.push({group:r.group,at:Qt.add(r.at,Qt.scale(r.axis,r.surface)),text:r.label,kind:"drill",active:a.phase==="active",faded:f})}else r.type==="callout"&&l&&a&&a.phase!=="pending"&&n.push({group:r.group,at:r.at,text:r.text,kind:"callout",active:!0,faded:f})}),this.labels=n}screenLabels(){return this.root.visible?this.labels.map(t=>{let e=t.group&&this.state.group[t.group],n=e?Dl(e,t.at):t.at,s=this.stage.project(n);return s?{...t,x:s[0],y:s[1]}:null}).filter(Boolean):[]}pick(t,e){return this.hit(t,e)?.object.userData.instance??null}hit(t,{through:e=!1}={}){let n=[];for(let s of this.objs.values())s.holder.visible&&s.mesh&&(s.pickable||e&&s.lk?.tier==="fade")&&n.push(s.mesh);return this.root.updateMatrixWorld(!0),this.stage.hit(n,t)}pickPoint(t){let e=this.hit(t);return e&&{object:e.object,positions:e.object.geometry.attributes.position.array,index:e.object.geometry.index.array,matrix:e.object.matrixWorld.elements.slice(),triangle:e.faceIndex,point:e.point.toArray(),distance:e.distance}}solids(){return this.root.updateMatrixWorld(!0),this.m.instances.map(t=>[t,this.objs.get(t.id)?.mesh]).filter(([,t])=>t).map(([t,e])=>kl(e,t.id,t.plate||1))}get poseKey(){return`${this.T.toFixed(4)}|${this.opts.explode}|${JSON.stringify(this.opts.vars)}|${this.seq}`}stepOfPart(t){for(let e of this.tl.steps)for(let n of e.targets)if(this.instById.get(n)?.part===t)return e.index;return-1}};var Rb=new Nt(ae("highlight",3900150));function Ib(i,t=26){let e=document.createElement("canvas");e.width=256,e.height=64;let n=e.getContext("2d");n.font=`500 ${t*1.6}px ${Sp("--font-outlier","ui-monospace, monospace")}`,n.fillStyle=an("label",14410474),n.textAlign="left",n.textBaseline="middle",n.fillText(i,6,32);let s=new Or(e),r=new Pr(new Fs({map:s,transparent:!0,depthTest:!1}));return r.scale.set(70,17.5,1),r.center.set(0,.5),r}var Gl=class{constructor(t,e,n,s){this.stage=t,this.doc=e,this.m=n,this.base=s,this.bed=e.bed,this.root=new Ke,this.root.visible=!1,t.scene.add(this.root),this.items=[],this.clip=new ze(new O(0,0,-1),1e6),this.layerMM=null,this.selected=null,this.hovered=null}setActive(t){this.root.visible=t,t?this.applyClip():this.stage.setClip([]),this.stage.request()}dispose(){this.clear(),this.stage.scene.remove(this.root)}clear(){for(;this.root.children.length;){let t=this.root.children[0];this.root.remove(t),t.traverse(e=>{e.material&&!e.userData.shared&&((e.material.map||null)?.dispose?.(),e.material.dispose?.())})}this.items=[]}loadMeshes(t){return To(this.base+"/"+(this.doc.pack||"plates.vpk.gz"),(e,n,s)=>t&&t(n+1,s))}async show(t,e){let n=this.token=(this.token||0)+1,s=this.doc.packages.find(h=>h.id===t);this.pkg=s,this.plateSel=e,this.clear();let[r,o]=this.bed,a=e==="all"?s.plates:[s.plates[e-1]],c=e==="all"?Math.ceil(Math.sqrt(s.plates.length)):1;this.plateOrigins=[],this.maxZ=0;let l=[];a.forEach((h,f)=>{let d=e==="all"?f%c*1.2*r:0,u=e==="all"?-Math.floor(f/c)*1.2*o:0;this.plateOrigins.push([d,u]),r&&this.root.add(this.bedObject(d,u,h,e==="all")),h.items.forEach((p,x)=>{l.push(lr(p.mesh).then(m=>{if(n!==this.token)return;let{geo:g,edges:y}=Fl(m),w=this.m.parts[p.part]||{title:p.part,color:an("part",12303291),kind:"printed",role:""},b=new Ln({color:w.color,roughness:.6,metalness:.04,flatShading:!0,side:$e,clippingPlanes:[this.clip],emissive:Rb.clone(),emissiveIntensity:0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),T=new Me(g,b),A=p.m;T.matrixAutoUpdate=!1,T.matrix.set(A[0],A[3],A[6],A[9]+p.at[0]+d,A[1],A[4],A[7],A[10]+p.at[1]+u,A[2],A[5],A[8],A[11],0,0,0,1),T.matrixWorldNeedsUpdate=!0;let v=new Pn(y,new dn({color:ae("edge",658446),transparent:!0,opacity:.4,clippingPlanes:[this.clip]}));v.layers.set(os),v.matrixAutoUpdate=!1,v.matrix.copy(T.matrix),T.userData={plate:h.n,idx:x,item:p,part:p.part},this.root.add(T,v),this.items.push({mesh:T,lines:v,mat:b,it:p,plate:h.n,part:w}),this.maxZ=Math.max(this.maxZ,p.bbox[5]),this.stage.request()}))})});for(let h of a)for(let f of h.items)this.maxZ=Math.max(this.maxZ,f.bbox[5]);return this.ready=Promise.all(l).then(()=>{this.root.updateMatrixWorld(!0),this.stage.request()}),this.root.updateMatrixWorld(!0),this.applyClip(),this.stage.request(),this.view()}bedObject(t,e,n,s){let[r,o]=this.bed,a=new Ke,c=new Me(new Zi(r,o),new wi({color:ae("bed",2369839),transparent:!0,opacity:.95,depthWrite:!1}));c.position.set(t+r/2,e+o/2,-.3),c.userData.shared=!1,a.add(c);let l=[];for(let u=0;u<=r;u+=10)l.push(t+u,e,-.2,t+u,e+o,-.2);for(let u=0;u<=o;u+=10)l.push(t,e+u,-.2,t+r,e+u,-.2);let h=new Ae;h.setAttribute("position",new Se(l,3)),a.add(new Pn(h,new dn({color:ae("bed-grid",4015180),transparent:!0,opacity:.5})));let f=n.margin!=null&&n.margin<3,d=new Ae;if(d.setAttribute("position",new Se([t,e,0,t+r,e,0,t+r,e+o,0,t,e+o,0],3)),a.add(new Dr(d,new dn({color:f?ae("tight",15774761):ae("bed-edge",9279653)}))),s){let u=Ib(`Plate ${n.n}${n.hours!=null?"  "+n.hours+" h":""}`);u.position.set(t+2,e+o+12,0),a.add(u)}return a}view(t=90){let[e,n]=this.bed;if(!e){let x=[1/0,1/0,-1/0,-1/0];for(let m of this.pkg.plates)for(let g of m.items)x[0]=Math.min(x[0],g.bbox[0]),x[1]=Math.min(x[1],g.bbox[1]),x[2]=Math.max(x[2],g.bbox[3]),x[3]=Math.max(x[3],g.bbox[4]);return{target:[(x[0]+x[2])/2,(x[1]+x[3])/2,0],az:0,el:t,dist:Math.hypot(x[2]-x[0],x[3]-x[1])/2/Math.sin(this.stage.camera.fov*Math.PI/360)/Math.min(1,this.stage.camera.aspect||1)*1.1+this.maxZ}}let s=this.plateOrigins.map(x=>x[0]),r=this.plateOrigins.map(x=>x[1]),o=Math.min(...s),a=Math.max(...s)+e,c=Math.min(...r),l=Math.max(...r)+n,h=a-o,f=l-c,d=this.stage.camera.aspect||1.5,u=this.stage.camera.fov*Math.PI/180,p=Math.max(f/2/Math.tan(u/2),h/2/Math.tan(u/2)/d)*1.12;return{target:[(o+a)/2,(c+l)/2,0],az:0,el:t,dist:p}}setLayerMM(t){this.layerMM=t,this.applyClip()}applyClip(){this.layerMM==null?this.clip.constant=1e6:this.clip.constant=this.layerMM,this.root.visible&&this.stage.setClip([]),this.stage.request()}pick(t){let e=this.stage.hit(this.items.map(n=>n.mesh),t);return e?this.items.find(n=>n.mesh===e.object):null}pickPoint(t){let e=this.stage.hit(this.items.map(n=>n.mesh),t);return e&&{object:e.object,positions:e.object.geometry.attributes.position.array,index:e.object.geometry.index.array,matrix:e.object.matrixWorld.elements.slice(),triangle:e.faceIndex,point:e.point.toArray(),distance:e.distance,plate:e.object.userData.plate}}get poseKey(){return`${this.pkg?.id}|${this.plateSel}`}solids(){return this.root.updateMatrixWorld(!0),this.items.map(t=>kl(t.mesh,`${t.plate}:${t.mesh.userData.idx}`,t.plate))}highlight(t,e=!1){for(let n of this.items)n.mat.emissiveIntensity=n===this.selected?.5:n===t?.28:0;this.stage.request()}highlightMany(t){let e=new Set(t);for(let n of this.items)n.mat.emissiveIntensity=n===this.selected?.5:e.has(n)?.3:0;this.stage.request()}select(t){this.selected=t,this.highlight(t)}byKey(t,e){return this.items.find(n=>n.plate===t&&n.mesh.userData.idx===e)}};var Pb=250,Lb=400,Db=8,Nb=400,Ub=1800,Js=null,$n=null,uu=0,ho=0,du=0,pi=null,js=null,Ip=0,le=(i,t,e)=>({"aria-label":i,"data-tip":i,"data-key":t||null,"data-what":e||null});function Ob(){return Js||(Js=_("div",{id:"tt",role:"tooltip",hidden:!0}),document.body.append(Js)),Js}function uo(){clearTimeout(uu),clearTimeout(Ip),!(!Js||!$n)&&($n.removeAttribute("aria-describedby"),$n=null,Js.hidden=!0,du=performance.now())}function Wl(i){if(!i||!i.isConnected)return;let t=Ob();$n&&$n!==i&&$n.removeAttribute("aria-describedby"),$n=i,t.replaceChildren(...[_("span",{class:"tt-n"},i.dataset.tip),i.dataset.key?_("kbd",{},i.dataset.key):null,i.dataset.what&&!i.closest(".labelled")?_("span",{class:"tt-w"},i.dataset.what):null].filter(Boolean)),t.hidden=!1,i.setAttribute("aria-describedby","tt");let e=i.getBoundingClientRect(),n=t.getBoundingClientRect(),s=i.closest("#toolbar"),r=!!s&&getComputedStyle(s).flexDirection==="column",o,a;r?(o=e.right+8,a=e.top+(e.height-n.height)/2,o+n.width>innerWidth-8&&(o=e.left-8-n.width)):(o=e.left+(e.width-n.width)/2,a=e.top-n.height-8,a<8&&(a=e.bottom+8)),t.style.left=Math.round(Math.min(Math.max(8,o),innerWidth-n.width-8))+"px",t.style.top=Math.round(Math.min(Math.max(8,a),innerHeight-n.height-8))+"px",du=performance.now()}function Xl(){if(Xl.done)return;Xl.done=!0;let i=e=>e instanceof Element?e.closest("[data-tip]"):null;document.addEventListener("pointerover",e=>{if(e.pointerType!=="mouse")return;let n=i(e.target);!n||n===$n||(clearTimeout(uu),$n||performance.now()-du<Nb?Wl(n):uu=setTimeout(()=>Wl(n),Pb))}),document.addEventListener("pointerout",e=>{let n=i(e.target);n&&!n.contains(e.relatedTarget)&&e.pointerType==="mouse"&&uo()}),document.addEventListener("focusin",e=>{let n=i(e.target);n&&n.matches(":focus-visible")&&Wl(n)}),document.addEventListener("focusout",()=>uo()),document.addEventListener("keydown",e=>{e.key==="Escape"&&$n&&uo()},!0),document.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"){uo();return}let n=i(e.target);clearTimeout(ho),pi=n?{b:n,x:e.clientX,y:e.clientY}:null,n&&(ho=setTimeout(()=>{pi&&(Wl(n),js=n,Ip=setTimeout(uo,Ub))},Lb))}),document.addEventListener("pointermove",e=>{pi&&Math.hypot(e.clientX-pi.x,e.clientY-pi.y)>Db&&(clearTimeout(ho),pi=null)});let t=()=>{clearTimeout(ho),pi=null,setTimeout(()=>{js=null},350)};document.addEventListener("pointerup",t),document.addEventListener("pointercancel",()=>{clearTimeout(ho),pi=null,js=null}),document.addEventListener("click",e=>{js&&js.contains(e.target)&&(e.preventDefault(),e.stopPropagation(),js=null)},!0),document.addEventListener("contextmenu",e=>{pi&&i(e.target)&&e.preventDefault()})}var $l={auto:"Moves the camera to each step for you. Turning the model yourself switches it off.",fit:"Brings the whole model back into view.",views:"Look straight from the front, back, top or a side.",vis:"Hide parts, or make them see-through, to reach what is behind.",xray:"Makes the parts see-through so you can look inside.",ghost:"Shows the parts of the next step as faint shapes.",edges:"Draws a line along the sharp edges.",explode:"Pulls the parts away from each other.",section:"Cuts the model open. Move the cut, type its place, or keep the other half.",measure:"Distances, the size across any shape, and areas.",check:"Marks steep overhangs, thin walls and gaps before you print.",shot:"Saves what you see now as an image.",link:"Copies a link to this view. A file of your own is not in it, only on this device.",printer:"Pick your printer to see whether the model fits it.",about:"What was read from the file, and any warnings.",files:"Files you opened before, kept in this browser.",help:"Gestures and shortcuts for the viewer.",top:"Look straight down on the print plate.",iso:"Look at the print plate from a corner."};function Ui(i,{error:t=!1,retry:e=null}={}){let n=lt("#loading");if(i==null){n.hidden=!0;return}n.hidden=!1,n.classList.toggle("error",t),n.replaceChildren(t?Ct("warn"):_("div",{class:"spin"}),_("div",{class:"msg"},i),e?_("button",{class:"btn primary",onclick:e},Ct("refresh"),"Try again"):null)}function po(i,t=""){let e=lt("#loadbar");if(i==null||i>=1){e.classList.remove("on"),e.title="";return}e.classList.add("on"),e.firstElementChild.style.width=Math.max(3,i*100).toFixed(1)+"%",e.title=t}function fe(i,{kind:t="info",action:e=null,ms:n=4500}={}){let s=_("div",{class:"toast "+t,role:t==="error"?"alert":"status"},Ct(t==="error"?"warn":"info"),_("span",{},i),e?_("button",{class:"btn small",onclick:()=>{s.remove(),e.run()}},e.label):null,_("button",{class:"x","aria-label":"Dismiss",onclick:()=>s.remove()},Ct("close")));lt("#toasts").append(s);let r=e?t==="error"?0:Math.max(n,6e3):n;return r&&setTimeout(()=>s.remove(),r),s}var ql={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,t){try{localStorage.setItem(i,t)}catch{}}};function Qs(i){let t=lt("#toolbar");t.replaceChildren(),t.classList.toggle("labelled",ql.get("viewer.railLabels")==="1");let e=[],n=[],s=t;for(let a of i){if(a==="sep"){t.append(_("span",{class:"sep",role:"separator"})),s=t;continue}if(a.group){s=_("div",{class:"tgroup",role:"group","aria-label":a.group},_("span",{class:"gn","aria-hidden":"true"},a.group)),t.append(s);continue}if(a.more){n.push([null,a]);continue}let c=_("button",{class:"tool"+(a.phone?" ph":""),"data-tool":a.id,...le(a.label,a.key,$l[a.id])},Ct(a.icon),_("span",{class:"tl","aria-hidden":"true"},a.label,_("small",{class:"tw"},$l[a.id])));a.pressed&&c.setAttribute("aria-pressed",String(a.pressed())),c.addEventListener("click",l=>{if(a.popover){fo(c,a.popover);return}a.onClick(l),o()}),s.append(c),e.push([c,a])}let r=[...e.filter(([,a])=>!a.phone),...n];if(r.length){let a=_("button",{class:"tool ph tmore","data-tool":"more",...le("Tools")},Ct("more"),_("span",{class:"tl","aria-hidden":"true"},"Tools")),c=()=>{let l=_("div",{class:"tools"+(ql.get("viewer.toolHelp")==="1"?" explained":"")}),h=_("button",{type:"button",class:"task","aria-expanded":String(l.classList.contains("explained")),onclick:()=>{let f=l.classList.toggle("explained");h.setAttribute("aria-expanded",String(f)),ql.set("viewer.toolHelp",f?"1":"0")}},_("span",{},"What do these do?"),Ct("down"));return l.append(h,_("div",{class:"tgrid tiles"},r.map(([,f])=>{let d=_("button",{type:"button",class:"btn","aria-pressed":f.pressed?String(f.pressed()):null,onclick:u=>{if(f.popover){Yn(),fo(a,f.popover);return}f.onClick(u),o(),f.pressed&&!f.closes?d.setAttribute("aria-pressed",String(f.pressed())):Yn()}},Ct(f.icon),_("span",{class:"tn"},f.label),_("small",{class:"tw"},$l[f.id]));return d}))),l};a.addEventListener("click",()=>fo(a,c)),t.append(a)}if(i.length){let a=_("button",{class:"tool","data-tool":"labels",...le("Explain the tools",null,"Shows the name of every tool and what it does."),"aria-pressed":String(t.classList.contains("labelled"))},Ct("labels"),_("span",{class:"tl","aria-hidden":"true"},"Explain the tools"));a.addEventListener("click",()=>{let c=t.classList.toggle("labelled");a.setAttribute("aria-pressed",String(c)),ql.set("viewer.railLabels",c?"1":"0")}),t.append(_("div",{class:"tgroup",role:"group","aria-label":"Rail"},a))}function o(){for(let[a,c]of e)c.pressed&&a.setAttribute("aria-pressed",String(c.pressed()))}return{sync:o}}var qn=null;function Yn(){qn&&(qn.el.remove(),qn.btn.setAttribute("aria-expanded","false"),qn=null)}function fo(i,t){let e=qn&&qn.btn===i;if(Yn(),e)return;let n=_("div",{class:"popover",role:"dialog"},t());lt("#stageWrap").append(n);let s=i.getBoundingClientRect(),r=lt("#stageWrap").getBoundingClientRect();n.style.left=s.right-r.left+8+"px",n.style.top=Math.max(8,s.top-r.top-4)+"px",i.setAttribute("aria-expanded","true"),qn={el:n,btn:i}}document.addEventListener("pointerdown",i=>{qn&&!qn.el.contains(i.target)&&!qn.btn.contains(i.target)&&Yn()});function as({label:i,min:t,max:e,step:n=1,value:s,unit:r="",digits:o=0,oninput:a,id:c,exact:l=!1}){if(l){let d=b=>Math.max(t,Math.min(e,b)),u=b=>{m.value=Number(b).toFixed(o),g.value=b},p=b=>{if(!Number.isFinite(b)){u(x);return}x=d(b),u(x),a(x)},x=s,m=_("input",{type:"number",inputmode:"decimal",min:t,max:e,step:"any","aria-label":`${i}, ${r}`,onchange:()=>p(parseFloat(m.value))}),g=_("input",{type:"range",min:t,max:e,step:"any","aria-label":i,oninput:()=>{x=d(Math.round(+g.value/n)*n),m.value=x.toFixed(o),a(x)}}),y=(b,T,A)=>_("button",{class:"icon-b",type:"button",...le(T),onclick:()=>p(Math.round((x+b*n)/n)*n)},Ct(A));u(s);let w=_("div",{class:"xslider"},_("span",{class:"lbl"},i),_("div",{class:"xnum"},y(-1,"Less","minus"),m,_("span",{class:"muted"},r),y(1,"More","plus")),g);return w.set=p,w}let h=_("output",{class:"val"},Number(s).toFixed(o)+r),f=_("input",{type:"range",min:t,max:e,step:n,value:s,id:c,"aria-label":i,oninput:d=>{h.textContent=Number(d.target.value).toFixed(o)+r,a(+d.target.value)}});return _("label",{class:"slider"},_("span",{class:"lbl"},i),f,h)}function Zn(i){document.body.classList.toggle("drawer-open",i),lt("#btnSteps")?.setAttribute("aria-expanded",String(i))}function Ks(i){document.body.classList.toggle("sheet-open",i),lt("#sheetBtn")?.setAttribute("aria-expanded",String(i))}function Yl(i,t=""){lt("#sheetBtn .sm").textContent=i,lt("#sheetBtn .ss").textContent=t}function Pp(){let i=lt("#sheetBtn"),t=null,e=!1;i.addEventListener("pointerdown",n=>{t=n.clientY,e=!1,i.setPointerCapture(n.pointerId)}),i.addEventListener("pointermove",n=>{t!=null&&Math.abs(n.clientY-t)>24&&(e=!0,Ks(n.clientY<t),t=n.clientY)});for(let n of["pointerup","pointercancel"])i.addEventListener(n,()=>{t=null});i.addEventListener("click",()=>{e||Ks(!document.body.classList.contains("sheet-open")),e=!1})}var Zl=i=>[{id:"about",icon:"info",label:"About this file",more:!0,onClick:()=>i("checks")},{id:"files",icon:"files",label:"My files",more:!0,onClick:()=>lt("#btnFiles").click()},{id:"help",icon:"help",label:"Help",more:!0,onClick:()=>lt("#btnHelp").click()}];function ls(...i){lt("#dock").replaceChildren(...i),lt("#dock").hidden=!i.length}function jl(i,t){return _("button",{class:"tbtn play",id:i,...le("Play","Space"),onclick:t},Ct("play"))}function jn(i,t){let e=document.getElementById(i);e&&(e.replaceChildren(Ct(t?"pause":"play")),e.setAttribute("aria-label",t?"Pause":"Play"),e.dataset.tip=t?"Pause":"Play")}function Jl(i,t){return _("select",{class:"speed",...le("Playback speed"),onchange:e=>t(parseFloat(e.target.value))},...[.5,1,2,4].map(e=>_("option",{value:e,selected:e===i},e+"\xD7")))}var Dp=[["iso","Angled","iso",38,34],["front","Front","front",0,0],["back","Back","front",180,0],["left","Left","side",-90,0],["right","Right","side",90,0],["top","Top","top",0,89.9],["bottom","Bottom","top",0,-89.9]],Fb=(i,t)=>`rotateX(${(-t).toFixed(1)}deg) rotateY(${(-i).toFixed(1)}deg)`,mo=null,Lp="";function Np(i){mo||(mo=_("div",{class:"cube-in"},Dp.slice(1).map(([t,e,,n,s])=>_("button",{type:"button",tabindex:"-1",class:"cf cf-"+t,onclick:()=>i(n,s)},e))),lt("#stageWrap").append(_("div",{id:"cube","aria-hidden":"true"},mo)))}function Up(i){let t=Fb(i.az,i.el);mo&&t!==Lp&&(mo.style.transform=t,Lp=t)}function Op(i){return _("div",{},_("h3",{},"Look from"),_("div",{class:"tgrid"},Dp.map(([,t,,e,n])=>_("button",{type:"button",class:"btn",onclick:()=>i(e,n)},t))))}var Fp={show:"eye",fade:"eyefade",hide:"eyeoff"},kb={show:"Shown",fade:"Faded",hide:"Hidden"},Bb={show:"fade",fade:"hide",hide:"show"},Kl=class{constructor(t,e,n){this.ctx=t,this.a=e,this.ui=n,this.menu=null}get S(){return this.ctx.S}get man(){return this.ui.man}get all(){return this.a.vis.scopeAll}name(t){let e=this.a.instById.get(t),n=this.man.parts[e?.part];return e?.label||n?.title||e?.part||t}partName(t){return this.man.parts[t]?.title||t}sel(){return this.S.selInst&&this.a.instById.has(this.S.selInst)?this.S.selInst:null}copies(t){return this.a.copies(t)}scope(t){return this.a.vis.targetIds(this.a.m.instances,t)}setSel(t){let e=this.sel();if(!e)return;let n=this.scope(e),s=n.every(r=>this.a.userState(r)===t)?"show":t;this.run(n,s)}run(t,e){if(!this.a.setVis(t,e))return;let n=t.length,s=n>1?`${n} copies of ${this.partName(this.a.instById.get(t[0]).part)}`:this.name(t[0]);this.say(Cp(e,s))}toggleKey(t){this.setSel(t)}isolate(){let t=this.sel();if(!t)return;let e=this.scope(t);if(!this.a.isolate(e))return;let n=this.a.vis.counts(),s=e.length>1?`all ${e.length} copies of ${this.partName(this.a.instById.get(t).part)}`:this.name(t);this.say(n.hidden||n.faded?`Showing only ${s}`:"All parts shown again")}focus(){let t=this.sel();t&&this.a.focus(t),this.sync()}showAll(){this.a.resetVis()&&this.say("All parts shown")}undo(){this.a.undoVis()&&this.say("Undone")}redo(){this.a.redoVis()&&this.say("Redone")}setScope(t){this.a.vis.setScope(t),this.sync(),this.refreshMenu();let e=this.sel(),n=e?this.copies(e).length:0;this.live&&(this.live.textContent=t&&n>1?`Scope changed: fade and hide now apply to all ${n} copies.`:"Scope changed: fade and hide now apply to this piece only.")}say(t){let e=lt("#tip");e&&(e.hidden=!0),this.toastEl?.remove(),this.toastEl=fe(t,{action:{label:"Undo",run:()=>{this.a.undoVis()}},ms:6e3})}mount(){let t=lt("#vishud");t||(t=_("div",{id:"vishud"}),lt("#stageWrap").append(t)),this.hud=t,this.chip=_("div",{class:"vchip",role:"group","aria-label":"Hidden parts",hidden:!0}),this.bar=_("div",{id:"selbar",role:"toolbar","aria-label":"Selected part",hidden:!0}),this.live=_("div",{class:"sr-only",role:"status","aria-live":"polite"}),t.replaceChildren(this.chip,this.bar,this.live),this.sync()}unmount(){this.hud?.replaceChildren(),this.menu?.remove()}btn(t,e,n,s={}){return _("button",{class:"vb"+(s.icon?" ionly":""),type:"button",...le(t,s.key),"aria-pressed":s.pressed==null?null:String(s.pressed),disabled:s.disabled||null,onclick:n},e?Ct(e):null,_("span",{class:"vt"},s.text||t))}seg(t){let e=this.a.userState(t),n=this.scope(t),r=n.length>1?`all ${n.length} copies`:"this piece";return _("div",{class:"vseg",role:"group","aria-label":"On screen"},...["show","fade","hide"].map(o=>_("button",{type:"button","aria-pressed":String(e===o),class:"vsb","data-vs":o,...o==="show"?le(`Show ${r}`):le(o==="fade"?`Fade ${r}`:`Hide ${r}`,o==="fade"?"T":"H"),onclick:()=>o==="show"?this.run(this.scope(t),"show"):this.setSel(o)},Ct(Fp[o]),_("span",{},o==="show"?"Show":o==="fade"?"Fade":"Hide"))))}scopeSeg(t){return _("div",{class:"vseg vscope",role:"group","aria-label":"Fade or hide applies to"},_("button",{type:"button",class:"vsb","aria-pressed":String(!this.all),...le("Fade or hide only the selected piece"),onclick:()=>this.setScope(!1)},_("span",{},"This piece")),_("button",{type:"button",class:"vsb","aria-pressed":String(this.all),...le(`Fade or hide all ${t} copies of this part together`),onclick:()=>this.setScope(!0)},_("span",{},`All ${t}`)))}extras(t){let e=this.a,n=this.copies(t).length;return[n>1?this.scopeSeg(n):null,this.btn("Show only this part","isolate",()=>this.isolate(),{key:"I",text:"Isolate",icon:!0}),this.btn("Focus on this part","focus",()=>this.focus(),{key:"Z",text:"Focus",icon:!0}),this.btn("Undo","undo",()=>this.undo(),{key:"Ctrl Z",disabled:!e.vis.canUndo,text:"Undo",icon:!0}),this.btn("Redo","redo",()=>this.redo(),{key:"Ctrl Shift Z",disabled:!e.vis.canRedo,text:"Redo",icon:!0})]}sync(){if(!this.bar)return;let t=this.a,e=this.sel(),n=t.vis.counts(),s=e?t.instById.get(e)?.part:null;t.vis.selectPart(s);let r=[n.hidden?`${n.hidden} hidden`:null,n.faded?`${n.faded} faded`:null].filter(Boolean);if(this.chip.hidden=!r.length,this.chip.replaceChildren(_("span",{class:"vc",role:"status","aria-label":r.join(", ")},Ct("eyeoff"),_("span",{class:"vn"},r.join(", ")),_("span",{class:"vtotal","aria-hidden":"true"},String(n.hidden+n.faded))),this.btn("Show all parts","eye",()=>this.showAll(),{key:"Shift H",text:"Show all"}),this.btn("Undo","undo",()=>this.undo(),{key:"Ctrl Z",disabled:!t.vis.canUndo,text:"Undo"}),this.btn("Redo","redo",()=>this.redo(),{key:"Ctrl Shift Z",disabled:!t.vis.canRedo,text:"Redo"})),this.bar.hidden=!e,e){let o=this.btn("More actions",null,a=>fo(a.currentTarget,()=>this.moreSheet()),{text:"More"});o.classList.add("vmore"),o.setAttribute("aria-haspopup","dialog"),this.bar.replaceChildren(_("span",{class:"vname",title:this.name(e)},this.name(e)),this.seg(e),_("span",{class:"vx"},...this.extras(e)),o,this.btn("Clear selection","close",()=>this.deselect(),{key:"Esc",text:"Clear selection",icon:!0})),this.bar.lastChild.classList.add("vclear")}this.railSync?.()}moreSheet(){let t=this.sel();return t?_("div",{class:"vsheet"},_("h3",{},this.name(t)),this.seg(t),_("div",{class:"vlist-b"},...this.extras(t)),this.chipSummary()):_("div",{},_("p",{class:"muted small"},"Select a part first."))}chipSummary(){let t=this.a.vis.counts();return _("p",{class:"muted small"},t.hidden||t.faded?[t.hidden?`${t.hidden} hidden`:null,t.faded?`${t.faded} faded`:null].filter(Boolean).join(", "):"Nothing is hidden or faded.")}refreshMenu(){}deselect(){this.S.selInst=null,this.a.select(null),this.ui.update(!0)}railPanel(){let t=this.sel(),e=this.a.vis.counts();return _("div",{class:"vsheet"},_("h3",{},"Hide and fade"),t?[_("p",{class:"small"},this.name(t)),this.seg(t),_("div",{class:"vlist-b"},...this.extras(t))]:_("p",{class:"muted small"},"Click a part in the 3D view, or use the list of parts in the details panel."),_("div",{class:"vlist-b"},this.btn("Show all parts","eye",()=>this.showAll(),{key:"Shift H",text:"Show all",disabled:!(e.hidden||e.faded)}),...t?[]:[this.btn("Undo","undo",()=>this.undo(),{key:"Ctrl Z",disabled:!this.a.vis.canUndo,text:"Undo"}),this.btn("Redo","redo",()=>this.redo(),{key:"Ctrl Shift Z",disabled:!this.a.vis.canRedo,text:"Redo"})]))}partsCard(){let t=this.a,e=t.state;if(!e)return null;let n=new Map;for(let r of t.m.instances){let o=e.inst[r.id],a=t.userState(r.id);if(!o?.visible&&a==="show")continue;let c=n.get(r.part)||{ids:[],states:new Set};c.ids.push(r.id),c.states.add(a),n.set(r.part,c)}if(!n.size)return null;let s=_("ul",{class:"vlist","aria-label":"Parts on screen"});for(let[r,o]of n){let a=this.man.parts[r]||{title:r,color:"var(--color-muted)"},c=o.states.size>1,l=c?"mixed":[...o.states][0],h=c?"Mixed":kb[l],f=c?"show":Bb[l],d=_("li",{class:"vrow"+(l==="show"?"":" changed")},_("span",{class:"sw"+(a.kind==="hardware"?" hw":""),style:{background:a.color}}),_("span",{class:"pn"},(o.ids.length>1?o.ids.length+" \xD7 ":"")+a.title),l!=="show"?_("span",{class:"chip"},h):null,_("button",{type:"button",class:"eye","data-state":l,"aria-pressed":String(l!=="show"),"aria-label":`${a.title}: ${h.toLowerCase()}. ${f==="show"?"Show":f==="fade"?"Fade":"Hide"} it`,onclick:()=>{this.run(o.ids,f)}},Ct(c?"eyefade":Fp[l])));d.addEventListener("pointerenter",()=>{this.a.setHover(o.ids[0])}),d.addEventListener("pointerleave",()=>{this.a.setHover(null)}),d.querySelector(".eye").addEventListener("focus",()=>this.a.setHover(o.ids[0])),d.querySelector(".eye").addEventListener("blur",()=>this.a.setHover(null)),s.append(d)}return _("section",{class:"card vparts"},_("h3",{},"On screen"),s,_("p",{class:"muted small"},"The eye goes from shown to faded to hidden."+(this.man.model?"":" It changes only what you see: the steps, the timeline and the camera stay as they are.")))}notice(){let t=this.a,e=t.step;if(!e)return null;let n=Ap(e.targets,r=>t.userState(r));if(!n.length)return null;let s=n.every(r=>t.userState(r)==="fade")?"faded":"hidden";return _("section",{class:"card note vnote",role:"status"},_("h3",{},Ct("eyeoff"),"Hidden in this step"),_("p",{},`${n.length} part${n.length>1?"s":""} this step is about ${n.length>1?"are":"is"} ${s}.`),_("button",{class:"btn small",onclick:()=>this.run(n,"show")},n.length>1?"Show them":"Show it"))}openMenu(t,e,n){if(this.closeMenu(),!t)return;this.S.selInst=t,this.a.select(t),this.ui.update(!0);let s=this.a.userState(t),r=lt("#stageWrap").getBoundingClientRect(),o=this.copies(t).length,a=this.all&&o>1,c=a?` (all ${o})`:"",l=(f,d,u)=>_("button",{role:"menuitem",type:"button",class:"mi",onclick:()=>{this.closeMenu(),d()}},_("span",{},f),u?_("kbd",{},u):null),h=_("div",{class:"popover ctxmenu",role:"menu","aria-label":this.name(t)},_("div",{class:"mh"},this.name(t)),l((s==="hide"?"Show":"Hide")+c,()=>this.setSel("hide"),"H"),l((s==="fade"?"Show":"Fade")+c,()=>this.setSel("fade"),"T"),l(a?`Show only all ${o} copies`:"Show only this part",()=>this.isolate(),"I"),l("Focus on this part",()=>this.focus(),"Z"),o>1?l(this.all?"Scope: switch to this piece only":`Scope: switch to all ${o} copies`,()=>this.setScope(!this.all)):null,l("Show all parts",()=>this.showAll(),"Shift H"));h.style.left=Math.min(e-r.left,r.width-230)+"px",h.style.top=Math.min(n-r.top,r.height-240)+"px",lt("#stageWrap").append(h),this.menu=h,this.menuFrom=document.activeElement,h.querySelector("button")?.focus(),h.addEventListener("keydown",f=>{let d=vn("[role=menuitem]",h),u=d.indexOf(document.activeElement);f.key==="ArrowDown"?(d[(u+1)%d.length].focus(),f.preventDefault()):f.key==="ArrowUp"?(d[(u-1+d.length)%d.length].focus(),f.preventDefault()):f.key==="Escape"&&(this.closeMenu(!0),f.stopPropagation())}),this.outside=f=>{h.contains(f.target)||this.closeMenu()},setTimeout(()=>document.addEventListener("pointerdown",this.outside),0)}closeMenu(t){this.menu&&(this.menu.remove(),this.menu=null,document.removeEventListener("pointerdown",this.outside),t&&this.menuFrom?.focus?.())}};var kp=(i,t)=>{let e=i[t];return e==null?t:typeof e=="string"?e:e.title||t},fu=(i,t)=>{let e=i[t];return e&&typeof e=="object"&&e.kind||null},Ql=class{constructor(t,e,n){this.ctx=t,this.a=e,this.man=n,this.dis=e.seq==="disassembly"&&!!n.disassembly,this.steps=this.dis?n.disassembly.steps:n.steps,this.stages=this.dis?n.disassembly.stages:n.stages,this.single=!!n.model&&this.steps.length<2,this.key="",this.vis=new Kl(t,e,this)}mount(){document.body.classList.toggle("single",this.single),this.buildLeft(),this.buildDock(),this.vis.mount(),this.buildToolbar(),this.update(!0)}visChanged(){this.vis.sync(),this.syncTools(),this.update(!0)}buildLeft(){let t=this.a,e=this.man,n=lt("#left"),s=new Map(t.tl.steps.map(h=>[h.id,h.index])),r=_("div",{class:"panel-head"},_("div",{class:"row"},_("h2",{},this.dis?e.disassembly.title||"Disassembly":e.model?"Model":"Assembly"),_("span",{class:"muted",id:"stepCount"},"")),_("div",{class:"prog"},_("i",{id:"stepProg"})),this.optionsBlock()),o=_("ol",{class:"steps","aria-label":(this.dis?"Disassembly":e.model?"Model":"Assembly")+" steps"}),a=null,c=null,l=0;for(let h of this.steps){if(h.stage!==a){a=h.stage;let m=fu(this.stages,h.stage),g=this.steps.filter(y=>y.stage===h.stage).length;c=_("ol",{class:"stage-steps"}),o.append(_("li",{class:"stage"+(m?" k-"+m:"")},_("div",{class:"stage-h"},m==="post_print"?Ct("drill"):null,_("span",{},kp(this.stages,h.stage)),m==="post_print"?_("span",{class:"chip post"},"after printing"):null,_("span",{class:"cnt"},g)),c))}let f=s.has(h.id);f&&l++;let d=[];h.optional&&d.push(_("span",{class:"chip opt"},"optional"));let u=this.optionLabel(h);u&&d.push(_("span",{class:"chip opt"},u)),h.warn&&d.push(_("span",{class:"chip warn"},"design finding")),(h.ops||[]).some(m=>m.type==="drill")&&d.push(_("span",{class:"chip post"},"drill")),!f&&this.dis&&h.undo&&!h.optional&&d.push(_("span",{class:"chip"},"not needed"));let p=!f&&h.option?`Turn ${h.option.startsWith("!")?"off":"on"} "${this.optionLabel(h,!0)}" above to include this step`:!f&&this.dis?"Skipped: nothing to take out here with the options you chose":"",x=_("li",{class:"step"+(f?"":" off"),"data-step":h.id,title:p},_("button",{class:"step-b",disabled:!f,onclick:()=>this.go(s.get(h.id))},_("span",{class:"n"},f?l:"\u2013"),_("span",{class:"t"},_("span",{class:"tt"},h.title),d.length?_("span",{class:"tags"},d):null)));if(h.optional){let m=_("input",{type:"checkbox",class:"switch",title:f?"Skip this optional step":"Include this optional step","aria-label":"Include "+h.title,onchange:g=>{t.setOption("optional",{...t.opts.optional,[h.id]:g.target.checked}),this.buildLeft(),this.buildDock(),this.update(!0)}});m.checked=f,x.append(m)}c.append(x)}n.replaceChildren(r,o)}optionsBlock(){let t=this.man.options||[];if(!t.length)return null;let e=au(this.man,this.ctx.S.options),n=t.map(r=>`${r.label} ${e[r.id]?"on":"off"}`).join(", ");return _("details",{class:"opts",open:this.optsOpen||null,ontoggle:r=>{this.optsOpen=r.target.open}},_("summary",{},_("span",{class:"opts-h"},"Build options"),_("span",{class:"os"},n)),...t.map(r=>{let o=_("input",{type:"checkbox",class:"switch",id:"opt-"+r.id,"aria-describedby":r.help?"opth-"+r.id:null,onchange:a=>this.setBuildOption(r.id,a.target.checked)});return o.checked=e[r.id],_("label",{class:"opt",for:"opt-"+r.id,title:r.help||""},o,_("span",{class:"ol"},r.label),_("span",{class:"onoff"+(e[r.id]?" on":"")},e[r.id]?"On":"Off"),r.hardware?_("span",{class:"oh",id:"opth-"+r.id},r.hardware):null)}))}optionLabel(t,e=!1){if(!t.option)return null;let n=t.option.replace(/^!/,""),s=(this.man.options||[]).find(r=>r.id===n)?.label||n;return e||!t.option.startsWith("!")?s:"without "+s.toLowerCase()}setBuildOption(t,e){let n=this.ctx.S;n.options={...n.options,[t]:e},n.playing=!1,this.a.setOption("options",n.options),this.buildLeft(),this.buildDock(),this.update(!0),lt("#opt-"+t)?.focus()}usedIn(t){return Mp(this.a.tl,this.a.instById,t)}stepButtons(t,e=-1){let n=this.a,s=this.dis?"disassembly step":"step";return t.filter(r=>r!==e).map(r=>_("button",{type:"button",class:"chip link",...le(`Go to ${s} ${r+1}: ${n.tl.steps[r].title}`),onclick:()=>this.go(r)},String(r+1)))}stepJumps(t,e=-1){return this.stepButtons(this.usedIn(t).direct,e)}go(t,e){let n=this.ctx.S;n.playing=!1,this.a.seekStep(t,e),Zn(!1),this.syncTools(),this.update(!0)}buildDock(){if(this.single){ls();return}let t=this.a,e=this.ctx.S,n=_("div",{class:"track",role:"slider",tabindex:0,"aria-label":"Timeline","aria-valuemin":0,"aria-valuemax":Math.round(t.total)});for(let o of t.tl.steps){let a=fu(this.stages,o.stage);n.append(_("button",{class:"seg"+(o.raw.optional?" opt":"")+(a?" k-"+a:""),tabindex:-1,"data-i":o.index,...le(`${o.index+1}. ${o.title}`),style:{flexGrow:o.dur}},_("i")))}let s=!1,r=o=>{let a=n.getBoundingClientRect();return Math.min(1,Math.max(0,(o.clientX-a.left)/a.width))*t.total};n.addEventListener("pointerdown",o=>{s=!0,n.setPointerCapture(o.pointerId),e.playing=!1,t.autoCam=!0,t.setT(r(o)),this.update(!1)}),n.addEventListener("pointermove",o=>{s&&(t.setT(r(o)),this.update(!1))}),n.addEventListener("pointerup",()=>{s=!1,this.update(!0)}),n.addEventListener("keydown",o=>{o.key==="Home"?this.go(0):o.key==="End"&&this.go(t.tl.steps.length-1,"end")}),ls(_("button",{class:"tbtn",...le("Previous step","\u2190"),onclick:()=>this.stepBy(-1)},Ct("prev")),jl("play",()=>this.ctx.togglePlay()),_("button",{class:"tbtn",...le("Next step","\u2192"),onclick:()=>this.stepBy(1)},Ct("next")),n,_("span",{class:"time",id:"time"}),Jl(e.speed,o=>{e.speed=o})),jn("play",e.playing)}stepBy(t){let e=this.a,n=e.stepIndex,s=t<0&&e.T-e.step.t0>.3?n:n+t;this.go(Math.max(0,Math.min(e.tl.steps.length-1,s)))}buildToolbar(){let t=this.a,e=this.single&&this.man.instances.length<2;this.tools=Qs([{group:"View"},...this.single?[]:[{id:"auto",icon:"auto",label:"Auto camera",pressed:()=>t.autoCam,onClick:()=>{t.autoCam=!t.autoCam,t.autoCam&&t.applyCamera(.5)}}],{id:"fit",icon:"focus",label:"Fit",key:"F",phone:!0,onClick:()=>t.fit()},{id:"views",icon:"iso",label:"Views",popover:()=>Op(this.ctx.lookFrom)},{group:"Show"},...e?[]:[{id:"vis",icon:"eye",label:"Hide and fade",key:"H",pressed:()=>t.vis.any,popover:()=>this.vis.railPanel()},{id:"xray",icon:"xray",label:"X-ray",key:"X",pressed:()=>t.opts.xray,onClick:()=>t.setOption("xray",!t.opts.xray)}],...this.single?[]:[{id:"ghost",icon:"nextstep",label:"Next step",key:"G",pressed:()=>t.opts.ghost,onClick:()=>t.setOption("ghost",!t.opts.ghost)}],{id:"edges",icon:"edges",label:"Outlines",pressed:()=>t.opts.edges,onClick:()=>t.setOption("edges",!t.opts.edges)},{group:"Section"},{id:"measure",icon:"measure",label:"Measure",key:"M",closes:!0,pressed:()=>this.ctx.measure.on,onClick:()=>this.ctx.measure.toggle()},...this.man.model||this.ctx.hasPlates()?[{id:"check",icon:"overhang",label:"Print check",key:"P",closes:!0,pressed:()=>this.ctx.check.on,onClick:()=>this.ctx.startCheck()}]:[],...e?[]:[{id:"explode",icon:"explode",label:"Explode",key:"E",pressed:()=>t.opts.explode>0,popover:()=>{let n=as({label:"Spread",min:0,max:150,step:5,value:t.opts.explode*100,unit:"%",exact:!0,oninput:s=>{t.setOption("explode",s/100),this.syncTools()}});return _("div",{},_("h3",{},"Explode"),n,_("div",{class:"mbtns"},_("button",{class:"btn small",type:"button",onclick:()=>n.set(0)},"Put back together"),_("button",{class:"btn small",type:"button",onclick:()=>n.set(100)},"Full")))}}],{id:"section",icon:"section",label:"Section",pressed:()=>t.opts.section.on,popover:()=>this.sectionPop()},{group:"Capture"},{id:"shot",icon:"shot",label:"Picture",key:"S",onClick:()=>this.ctx.screenshot()},{id:"link",icon:"link",label:"Copy link",onClick:()=>this.ctx.copyLink()},...this.man.model?[{id:"printer",icon:"printer",label:"Printer",more:!0,onClick:()=>this.ctx.pickPrinter()}]:[],...Zl(this.ctx.setView)])}sectionPop(){let t=this.a,e=t.opts.section,n=f=>{let d=t.boundsOf(t.m.instances.map(p=>p.id)),u="xyz".indexOf(f);return d?[d.lo[u],d.hi[u]]:[-400,700]},[s,r]=n(e.axis),o=e.on&&e.pos>=s&&e.pos<=r?e.pos:(s+r)/2,a=f=>{t.setOption("section",{...t.opts.section,...f}),c.checked=t.opts.section.on,this.syncTools()},c=_("input",{type:"checkbox",checked:e.on,onchange:f=>a({on:f.target.checked,pos:o})}),l=as({label:{x:"From the left",y:"From the front",z:"From the bottom"}[e.axis],min:0,max:r-s,step:.5,digits:2,value:o-s,unit:"mm",exact:!0,oninput:f=>a({pos:s+f,on:!0})}),h=t.boundsOf(t.m.instances.map(f=>f.id));return h&&requestAnimationFrame(()=>{let f=l.closest(".popover");f&&this.ctx.stage.makeRoom(f,new sn(new O(...h.lo),new O(...h.hi)))}),_("div",{},_("h3",{},"Section"),_("label",{class:"row-l"},c,"Cut the model"),_("div",{class:"seg-ctl"},...[["x","across the width"],["y","across the depth"],["z","level"]].map(([f,d])=>_("button",{type:"button",...le(`Cut ${d}`),"aria-pressed":String(e.axis===f),onclick:u=>{let[p,x]=n(f);a({axis:f,on:!0,pos:(p+x)/2}),u.target.closest(".popover").replaceChildren(this.sectionPop())}},f.toUpperCase()))),l,_("div",{class:"mbtns"},_("button",{class:"btn small",type:"button",onclick:()=>l.set((r-s)/2)},"Middle"),_("button",{class:"btn small",type:"button",onclick:()=>a({flip:!t.opts.section.flip,on:!0,pos:t.opts.section.on?t.opts.section.pos:o})},"Other half")))}syncTools(){this.tools?.sync()}update(t){let e=this.a,n=this.ctx.S,s=e.step;if(!s)return;let r=e.tl.steps.length,o=lt("#time");o&&(o.textContent=`${s.index+1} / ${r}`);let a=lt("#dock .track");if(a){a.setAttribute("aria-valuenow",Math.round(e.T)),a.setAttribute("aria-valuetext",`Step ${s.index+1} of ${r}: ${s.title}`);for(let l of a.children){let h=+l.dataset.i,f=e.tl.steps[h];l.classList.toggle("past",h<s.index),l.classList.toggle("cur",h===s.index),l.firstChild.style.width=h<s.index?"100%":h>s.index?"0%":(Math.min(1,(e.T-f.t0)/f.dur)*100).toFixed(1)+"%"}}let c=s.id+"|"+(n.selInst||"")+"|"+e.vis.rev;if(!(!t&&c===this.key)){this.key=c,lt("#stepCount").textContent=`step ${s.index+1} of ${r}`,lt("#stepProg").style.width=((s.index+1)/r*100).toFixed(1)+"%";for(let l of vn("#left .step")){let h=e.tl.steps.findIndex(u=>u.id===l.dataset.step),f=h===s.index;l.classList.toggle("cur",f),l.classList.toggle("past",h>=0&&h<s.index);let d=l.firstChild;f?(d.setAttribute("aria-current","step"),l.scrollIntoView({block:"nearest"})):d.removeAttribute("aria-current")}this.vis.sync(),this.buildCard(),this.ctx.writeHash()}}buildCard(){let t=this.a,e=this.man,n=t.step,s=n.raw,r=this.ctx.S,o=fu(this.stages,n.stage),a=[...n.targets].map(g=>t.instById.get(g)),c=new Map;for(let g of a)c.set(g.part,(c.get(g.part)||0)+1);let h=[this.vis.notice(),_("div",{class:"card-top"},_("span",{class:"pill"+(o?" k-"+o:"")},o==="post_print"?Ct("drill"):null,kp(this.stages,n.stage)),_("span",{class:"muted"},`Step ${n.index+1} of ${t.tl.steps.length}`),s.optional?_("span",{class:"chip opt"},"optional"):null,this.optionLabel(s)?_("span",{class:"chip opt"},this.optionLabel(s)):null),_("h1",{class:"step-title"},n.title),_("p",{class:"step-text"},n.text)],f=[n.title,`step ${n.index+1} of ${t.tl.steps.length}`];if(e.model){let g=t.boundsOf(n.targets),y=g?g.hi.map((b,T)=>Yt(b-g.lo[T])).join(" \xD7 ")+" mm":"";f=[g?g.hi.map((b,T)=>{let A=b-g.lo[T];return Yt(A,A<10?1:0)}).join(" \xD7 ")+" mm":"",a.length>1?`${a.length} objects`:""],this.single&&h.splice(1,1),h.push(_("dl",{class:"kv"},_("dt",{},"Size"),_("dd",{},y),_("dt",{},"Volume"),_("dd",{},Yt(a.reduce((b,T)=>b+T.vol,0)/1e3)+" cm\xB3"),_("dt",{},"Triangles"),_("dd",{},a.reduce((b,T)=>b+T.tris,0).toLocaleString("en"))))}let d=r.mem?.card.fit;e.model&&(d&&!d.easy&&(f[1]=d.ok?"Check fit":"Does not fit"),h.push(_("div",{class:"card fit"},_("h3",{},d?"Printer":"Does it fit your printer?"),d?_("p",{class:d.easy?"okc":"warnc"},Ct(d.easy?"check":"warn"),_("span",{},d.text)):null,d?.lines.length?_("ul",{class:"small"},d.lines.map(g=>_("li",{},g))):null,_("button",{class:"btn",type:"button",onclick:()=>this.ctx.pickPrinter()},d?"Change printer":"Pick a printer"))));let u=r.selInst&&t.instById.get(r.selInst);u&&(f=[u.label||e.parts[u.part]?.title||u.part,u.bbox.slice(3).map((g,y)=>Yt(g-u.bbox[y])).join(" \xD7 ")+" mm"]),Yl(...f);for(let g of e.controls||[]){if(g.show_in&&!g.show_in.includes(n.id))continue;let y=(b,T)=>b==null?T:pn(b,e.params),w=t.opts.vars[g.var]??y(g.default,0);h.push(_("section",{class:"card ctl"},_("h3",{},g.label),as({label:g.short||g.label,min:y(g.min,0),max:y(g.max,100),step:g.step||1,value:w,unit:g.unit||"",digits:g.digits||0,id:"ctl-"+g.id,oninput:b=>this.setControl(g,b)}),g.help?_("p",{class:"muted small"},g.help):null))}let p=t.tl.ops.filter(g=>g.step===n),x=p.filter(g=>g.type==="drill");if(x.length){let g=new Map;for(let y of x){let w=`${Yt(y.dia,1)}|${Yt(y.depth-y.surface,1)}|${y.label}`;g.set(w,[...g.get(w)||[],y])}h.push(_("section",{class:"card op"},_("h3",{},Ct("drill"),"Drilling"),...[...g.values()].map(y=>_("div",{class:"op-row"},_("span",{class:"big"},y.length+" \xD7"),_("div",{},_("div",{},y[0].label||`\xD8${Yt(y[0].dia)} mm`),_("div",{class:"muted small"},`\xD8${Yt(y[0].dia)} mm bit, ${Yt(y[0].depth-y[0].surface)} mm into the part`)))),_("p",{class:"muted small"},"Drill straight, with the part supported underneath. Clear the chips between holes.")))}for(let g of p.filter(y=>y.type==="callout"))h.push(_("section",{class:"card op"},_("h3",{},Ct("info"),"Note"),g.text));if(!e.model&&(c.size||n.groupTargets.size)){let g=_("ul",{class:"parts"});for(let[y,w]of c){let b=e.parts[y]||{title:y,color:"var(--color-muted)",kind:"printed"};g.append(_("li",{},_("span",{class:"sw"+(b.kind==="hardware"?" hw":""),style:{background:b.color}}),_("span",{class:"pn"},(w>1?w+" \xD7 ":"")+b.title),b.kind==="hardware"?_("span",{class:"chip"},"buy"):null,...(()=>{let T=this.stepJumps(y,n.index);return T.length?[_("span",{class:"also-wrap"},_("span",{class:"also muted small"},this.dis?"also in disassembly step":"also in step"),...T)]:[]})()))}n.groupTargets.size&&g.append(_("li",{class:"muted"},"The assembled "+[...n.groupTargets].map(y=>e.groups[y]?.title||y).join(", ")+" moves as one piece")),h.push(_("section",{class:"card"},_("h3",{},o==="post_print"?"Parts and tools":"Parts in this step"),g))}if(t.opts.ghost&&t.nextTargets?.size){let g=[...new Set([...t.nextTargets].map(y=>e.parts[t.instById.get(y)?.part]?.title).filter(Boolean))];g.length&&h.push(_("p",{class:"muted small vpreview"},`Faint in the 3D view: what the next step adds (${g.join(", ")}). It is not placed yet. Turn it off with the Next step tool (G).`))}a.some(g=>g.pose==="DERIVED")&&h.push(_("section",{class:"card note dv"},_("h3",{},"Illustrative position"),"The CAD does not place this part itself: its position is worked out from the pocket it goes into and checked on the Checks page.")),s.verified&&h.push(_("section",{class:"card note ok"},_("h3",{},Ct("check"),"Verified in CAD"),s.verified)),s.warn&&h.push(_("section",{class:"card note warn"},_("h3",{},Ct("warn"),"Design finding"),s.warn)),s.notVerified&&h.push(_("section",{class:"card note warn"},_("h3",{},"Not verified"),s.notVerified));let m=this.vis.partsCard();if(m&&h.push(m),r.selInst&&t.instById.has(r.selInst)){let g=t.instById.get(r.selInst),y=e.parts[g.part]||{},w=t.copies(g.id).length,b=t.tl.steps.findIndex(T=>T.targets.has(g.id))+1;h.push(_("section",{class:"card sel","aria-label":"Selected part"},_("h3",{},g.label||y.title||g.part),y.role?_("p",{},y.role):null,_("dl",{class:"kv"},_("dt",{},"Kind"),_("dd",{},y.kind==="hardware"?"bought hardware":"printed part"),_("dt",{},"Volume"),_("dd",{},Yt(g.vol/1e3)+" cm\xB3"),_("dt",{},this.dis?"Taken out in":"Placed in"),_("dd",{},b?`step ${b}`:"not in this sequence"),...(()=>{let{direct:T,group:A}=this.usedIn(g.part),v=this.stepButtons(T),E=this.stepButtons(A),P=[];return v.length&&P.push(_("dt",{},this.dis?"In disassembly step":"Used in step"),_("dd",{class:"jumps"},...v)),E.length&&P.push(_("dt",{},this.dis?"Moves with group (dis.)":"Moves with group"),_("dd",{class:"jumps"},...E)),P})(),_("dt",{},"Copies"),_("dd",{},String(w)),_("dt",{},"On screen"),_("dd",{},{show:"Shown",fade:"Faded",hide:"Hidden"}[t.userState(g.id)]))))}e.model||h.push(_("p",{class:"foot muted small"},s.src?["From ",_("code",{},s.src),". "]:null,"CAD only: nothing here has been printed or fit-tested.")),lt("#right").replaceChildren(...h.filter(Boolean))}setControl(t,e){let n=this.a,s=this.ctx.S;s.playing=!1,jn("play",!1);let r=t.live_in||[];if(r.length&&!r.includes(n.step.id)&&t.seek){let o=n.tl.steps.find(a=>a.id===t.seek);o&&n.setT(o.t1-1e-6,{camera:!1})}n.setVar(t.var,e),n.autoCam&&n.applyCamera(.3),this.update(!1)}};var tc=class{constructor(t,e,n,s){this.ctx=t,this.p=e,this.doc=n,this.man=s}parts(){return this.man?.parts||{}}mount(){this.buildLeft(),this.buildDock();let t=this.ctx.stage;this.tools=Qs([{id:"top",icon:"top",label:"Top",onClick:()=>t.setView({...this.p.view(90),az:0},.5)},{id:"iso",icon:"iso",label:"Angled",phone:!0,onClick:()=>t.setView({...this.p.view(45),az:20},.5)},{id:"measure",icon:"measure",label:"Measure",key:"M",closes:!0,pressed:()=>this.ctx.measure.on,onClick:()=>this.ctx.measure.toggle()},{id:"check",icon:"overhang",label:"Print check",key:"P",closes:!0,pressed:()=>this.ctx.check.on,onClick:()=>this.ctx.startCheck()},"sep",{id:"shot",icon:"shot",label:"Save a picture",key:"S",onClick:()=>this.ctx.screenshot()},...Zl(this.ctx.setView)])}buildLeft(){let t=this.ctx.S,e=this.doc,n=_("ul",{class:"pkgs"});for(let s of e.packages){let r=s.id===t.pkg,o=s.plates.reduce((c,l)=>c+l.items.length,0),a=_("li",{class:"pkg"+(r?" cur":"")},_("button",{class:"pkg-b","aria-current":r?"true":null,onclick:()=>{r||(t.pkg=s.id,t.plate="all",this.ctx.showPlates(),Zn(!1))}},_("span",{class:"pt"},s.title),s.hours!=null?_("span",{class:"ph"},Yt(s.hours)+" h"):null,_("span",{class:"muted small"},`${s.plates.length} plate${s.plates.length>1?"s":""}, ${o} objects`)));if(r){let c=_("div",{class:"plate-chips",role:"group","aria-label":"Plates"});s.plates.length>1&&c.append(_("button",{"aria-pressed":String(t.plate==="all"),onclick:()=>{t.plate="all",this.ctx.showPlates()}},"All"));for(let l of s.plates){let h=l.margin!=null&&l.margin<(this.ctx.index.min_margin||0);c.append(_("button",{"aria-pressed":String(t.plate===l.n),title:l.name,class:h?"tight":"",onclick:()=>{t.plate=l.n,this.ctx.showPlates(),Zn(!1)}},_("b",{},l.n),l.hours!=null?_("span",{},l.hours+" h"):null))}a.append(c)}n.append(a)}lt("#left").replaceChildren(_("div",{class:"panel-head"},_("div",{class:"row"},_("h2",{},"Print plates"),_("span",{class:"muted"},e.bed[0]?"bed "+e.bed.join(" \xD7 ")+" mm":"bed not known"))),n)}buildDock(){let t=this.ctx.S,e=_("input",{type:"range",class:"layer",id:"layer",min:0,max:100,step:.2,value:100,"aria-label":"Print height",oninput:n=>{t.printing=!1,this.p.setLayerMM(+n.target.value>=this.p.maxZ?null:+n.target.value),this.sync()}});ls(jl("play",()=>this.ctx.togglePlay()),_("span",{class:"dock-l"},Ct("layers"),"Print"),e,_("span",{class:"time",id:"time"}),_("button",{class:"btn small",onclick:()=>{t.printing=!1,this.p.setLayerMM(null),this.sync()}},"Finished"),Jl(t.speed,n=>{t.speed=n})),this.sync()}sync(){let t=this.p,e=this.ctx.S,n=lt("#layer"),s=lt("#time");n&&(n.max=Math.ceil(t.maxZ||1),document.activeElement!==n&&(n.value=t.layerMM??t.maxZ)),s&&(s.textContent=t.layerMM==null?`${Yt(t.maxZ)} mm tall`:`layer ${Math.round(t.layerMM/.2)} at ${Yt(t.layerMM)} mm`),jn("play",e.printing)}buildRight(t){let e=this.p,n=this.ctx.S,s=this.doc,r=this.parts(),o=s.packages.find(y=>y.id===n.pkg),a=n.plate==="all"?o.plates:[o.plates[n.plate-1]],c=a.flatMap(y=>y.items.map((w,b)=>({pl:y,it:w,idx:b}))),l=a.reduce((y,w)=>y+(w.hours||0),0),h=a.some(y=>y.hours!=null),f=a.map(y=>y.margin).filter(y=>y!=null),d=f.length?Math.min(...f):null,u=Math.max(...c.map(y=>y.it.bbox[5])),p=this.ctx.index.min_margin||0,x=[_("div",{class:"card-top"},_("span",{class:"pill"},Ct("layers"),o.title),n.plate!=="all"?_("span",{class:"muted"},`plate ${n.plate} of ${o.plates.length}`):null),_("h1",{class:"step-title"},n.plate==="all"?`${o.plates.length} plate${o.plates.length>1?"s":""}`:a[0].name||`Plate ${n.plate}`),_("div",{class:"stats"},h?_("div",{},_("b",{},Yt(l)+" h"),_("span",{},"print time")):null,_("div",{},_("b",{},c.length),_("span",{},"objects")),d!=null?_("div",{class:d<p?"bad":""},_("b",{},Yt(d)+" mm"),_("span",{},"edge margin")):null,_("div",{},_("b",{},Yt(u)+" mm"),_("span",{},"tallest"))),_("p",{class:"muted small"},(h?"Times are the slicer-model estimate (\xB110 %). ":"")+"Layouts are read from the 3MF files, so this is exactly what the printer gets.")];Yl(t?t.it.name:n.plate==="all"&&a.length>1?`${a.length} plates`:a[0].name||`Plate ${a[0].n}`,`${c.length} object${c.length>1?"s":""}`);let m=new Map;for(let y of c)m.set(y.it.part,[...m.get(y.it.part)||[],y]);let g=_("ul",{class:"legend"});for(let[y,w]of m){let b=r[y]||{title:y,color:"var(--color-muted)"};g.append(_("li",{tabindex:0,onpointerenter:()=>e.highlightMany(w.map(T=>e.byKey(T.pl.n,T.idx))),onpointerleave:()=>e.highlight(null),onclick:()=>this.select(e.byKey(w[0].pl.n,w[0].idx)),onkeydown:T=>{T.key==="Enter"&&T.currentTarget.click()}},_("span",{class:"sw",style:{background:b.color}}),_("span",{class:"pn"},b.title),_("span",{class:"cnt"},"\xD7 "+w.length)))}if(x.push(_("section",{class:"card"},_("h3",{},"On this plate"),g)),t){let y=t.it,w=r[y.part]||{title:y.part,role:""},b=[y.bbox[3]-y.bbox[0],y.bbox[4]-y.bbox[1],y.bbox[5]-y.bbox[2]],T=this.ctx.stepOfPart(y.part);x.push(_("section",{class:"card sel"},_("h3",{},w.title),w.role?_("p",{},w.role):null,_("dl",{class:"kv"},_("dt",{},"Object"),_("dd",{},y.name),_("dt",{},"Size"),_("dd",{},b.map(A=>Yt(A)).join(" \xD7 ")+" mm"),_("dt",{},"Volume"),_("dd",{},Yt(y.vol/1e3)+" cm\xB3"),_("dt",{},"Walls / top"),_("dd",{},`${y.walls??"\u2013"} / ${y.top??"\u2013"} layers`),_("dt",{},"Infill"),_("dd",{},y.infill??"\u2013")),T>=0?_("button",{class:"btn primary",onclick:()=>this.ctx.gotoAssemblyPart(y.part,T)},"Show where it goes",Ct("next")):_("p",{class:"muted small"},"Not used in the assembly steps (fit kit or spare).")))}lt("#right").replaceChildren(...x)}select(t){this.p.select(t),this.buildRight(t)}};function zp(i,t,e){let n=lt("#checksView");if(!i){n.replaceChildren(_("div",{class:"wrap"},_("h1",{},"Checks"),_("p",{class:"muted"},"This project has no assembly spec yet, so only the plate checks below exist."),Bp(t,e)));return}let s=i.checks.filter(h=>h.pass&&!h.known).length,r=i.checks.filter(h=>h.known).length,o=i.checks.filter(h=>!h.pass).length,a=i.steps.filter(h=>h.warn||h.notVerified),c=i.instances.reduce((h,f)=>h+f.tris,0),l=h=>{let f=h.known&&h.pass;return _("tr",{},_("td",{},_("span",{class:"badge "+(h.pass?f?"known":"pass":"fail")},f?"Known":h.pass?"Pass":"Fail")),_("td",{},h.text,f?_("div",{class:"muted small"},h.known):null),_("td",{class:"muted small mono"},h.detail))};n.replaceChildren(_("div",{class:"wrap"},_("h1",{},"What was checked"),_("p",{class:"lead"},`${i.label}. Every check is a number computed on the CAD geometry (OpenSCAD boolean volumes). Nothing has been printed, test-fitted or load-tested.`),_("div",{class:"sum"},_("div",{class:"ok"},Ct("check"),_("b",{},s),_("span",{},"checks pass")),_("div",{class:r?"kn":""},Ct("warn"),_("b",{},r),_("span",{},"known, accepted")),_("div",{class:o?"bad":""},Ct("close"),_("b",{},o),_("span",{},"fail")),_("div",{},Ct("box"),_("b",{},i.instances.length),_("span",{},`parts, ${(c/1e3).toFixed(0)}k triangles`))),_("h2",{},"Build gates"),_("div",{class:"tablewrap"},_("table",{},_("thead",{},_("tr",{},_("th",{},"Result"),_("th",{},"Check"),_("th",{},"Numbers"))),_("tbody",{},i.checks.map(l)))),_("p",{class:"muted small"},"CAD poses are proved to sit inside the design\u2019s own assembly module. Derived poses (parts the design never places, such as wedges, pins and keys) are checked against the pockets they go into, each with a positive control: the part nudged 2\u20133 mm must then collide, or the check proves nothing."),Bp(t,e),a.length?[_("h2",{},"Findings and open points"),_("ul",{class:"findings"},a.map(h=>_("li",{},_("b",{},h.title),h.warn?_("div",{class:"warnc"},h.warn):null,h.notVerified?_("div",{class:"muted"},"Not verified: "+h.notVerified):null)))]:null,_("h2",{},"Notes"),_("ul",{},(i.notes||[]).map(h=>_("li",{},h))),_("p",{class:"muted small"},`Mode ${i.fastener_mode}, design file ${i.sources?.scad_sha1||"unknown"}, data build ${e.build||"unknown"}`)))}function Bp(i,t){if(!i)return null;let e=t.min_margin||0,n=i.packages.flatMap(r=>r.plates.map(o=>({pk:r,pl:o}))),s=n.filter(r=>r.pl.margin!=null&&r.pl.margin<e);return[_("h2",{},"Plates"),_("p",{},`${n.length} plates in ${i.packages.length} print packages fit the ${i.bed.join(" \xD7 ")} mm bed`+(s.length?`; ${s.length} have less than the ${Yt(e)} mm edge margin: ${s.map(r=>`${r.pk.title} ${r.pl.n} (${Yt(r.pl.margin)} mm)`).join(", ")}.`:`, each with at least ${Yt(e)} mm to the edge.`))]}var go=class extends Error{constructor(t,e){super(e),this.code=t}};function zb(i,t){let e=new URL(i).searchParams.get("v");return new URL("dist/import.worker.js"+(e?`?v=${encodeURIComponent(e)}`:""),t).href}function Hp(i={}){let t=i.workerUrl||zb(import.meta.url,document.baseURI),e=i.idleMs??En.workerIdleMs,n=i.ceilingMs??En.workerCeilingMs,s=null,r=null,o=0,a=()=>{s&&(s.terminate(),s=null)},c=(u,p)=>{if(!r)return;clearTimeout(r.idle),clearTimeout(r.ceiling);let x=r;r=null,u==="ok"?x.resolve(p):x.reject(p)},l=(u,p)=>{a(),c("err",new go(u,p))},h=()=>l("TIMEOUT",r?.long?"This CAD file took too long and was stopped. Try it on a computer, or export an STL or 3MF from your CAD program.":"This file took too long and was stopped. Try a smaller file, or split it."),f=(u=1)=>{clearTimeout(r.idle),r.idle=setTimeout(h,e*u)},d=()=>{s=new Worker(t,{type:"module",name:"import"}),s.onmessage=u=>{let p=u.data;!r||!p||p.id!==r.id||(p.type==="progress"?((p.stage==="engine"||p.stage==="cad")&&!r.long&&(r.long=!0,clearTimeout(r.ceiling),r.ceiling=setTimeout(h,i.longCeilingMs??En.longCeilingMs)),p.stage==="cad"?clearTimeout(r.idle):f(r.long?3:1),r.onProgress?.(p)):p.type==="result"?(a(),c("ok",p.result)):p.type==="failed"&&l("READ",`The file could not be read (${p.message}). Pick it again, or save it on this device first.`))},s.onerror=u=>{u.preventDefault?.(),l("WORKER","The reader stopped unexpectedly. Nothing was opened.")},s.onmessageerror=()=>l("WORKER","The reader sent something unreadable. Nothing was opened.")};return{async open(u,p){if(r)throw new go("BUSY","Another file is still opening.");if((u.size??u.bytes?.byteLength??u.bytes?.size??0)>En.compressedInput)throw new go("ZIP_TOO_BIG",`The file is over ${En.compressedInput/1048576} MB.`);let x=u instanceof Blob?u:u.bytes,m=x instanceof ArrayBuffer||x instanceof Blob?x:x.buffer.slice(x.byteOffset,x.byteOffset+x.byteLength);return s||d(),new Promise((g,y)=>{r={id:++o,resolve:g,reject:y,onProgress:p},f(),r.ceiling=setTimeout(h,n),s.postMessage({type:"open",id:r.id,name:String(u.name||""),bytes:m},m instanceof ArrayBuffer?[m]:[])})},cancel(){r&&l("CANCELLED","Stopped. Nothing was opened.")},get busy(){return!!r},dispose(){this.cancel(),a()}}}function Vp(i,t,e){let n=i.length/3,s=new Float64Array(n),r=new Float64Array(n),o=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],a=o.map(()=>-1/0),c=o.map(()=>0);for(let u=0;u<n;u++){let p=i[3*u],x=i[3*u+1],m=i[3*u+2],g=s[u]=t[0]*p+t[1]*x+t[2]*m,y=r[u]=e[0]*p+e[1]*x+e[2]*m;for(let w=0;w<8;w++){let b=o[w][0]*g+o[w][1]*y;b>a[w]&&(a[w]=b,c[w]=u)}}let l=c.map(u=>[s[u],r[u]]),h=[];for(let u=0;u<n;u++){let p=!0;for(let x=0;x<8&&p;x++){let m=l[x],g=l[(x+1)%8];(m[0]!==g[0]||m[1]!==g[1])&&(g[0]-m[0])*(r[u]-m[1])-(g[1]-m[1])*(s[u]-m[0])<=1e-9&&(p=!1)}p||h.push([s[u],r[u]])}h.sort((u,p)=>u[0]-p[0]||u[1]-p[1]);let f=u=>{let p=[];for(let x of u){for(;p.length>1&&(p.at(-1)[0]-p.at(-2)[0])*(x[1]-p.at(-2)[1])-(p.at(-1)[1]-p.at(-2)[1])*(x[0]-p.at(-2)[0])<=0;)p.pop();p.push(x)}return p.pop(),p},d=[...f(h),...f(h.reverse())];return d.length?d:[[s[0]||0,r[0]||0]]}var Hb=(i,t)=>{let e=Math.cos(t*Math.PI/180),n=Math.sin(t*Math.PI/180),s=1/0,r=-1/0,o=1/0,a=-1/0;for(let[c,l]of i){let h=e*c-n*l,f=n*c+e*l;h<s&&(s=h),h>r&&(r=h),f<o&&(o=f),f>a&&(a=f)}return[r-s,a-o]};function Gp(i){let t=(r,o)=>[(r[0]+o[0])/2,(r[1]+o[1])/2,Math.hypot(r[0]-o[0],r[1]-o[1])/2],e=(r,o,a)=>{let c=2*(r[0]*(o[1]-a[1])+o[0]*(a[1]-r[1])+a[0]*(r[1]-o[1]));if(Math.abs(c)<1e-12)return[t(r,o),t(o,a),t(r,a)].sort((p,x)=>x[2]-p[2])[0];let l=r[0]**2+r[1]**2,h=o[0]**2+o[1]**2,f=a[0]**2+a[1]**2,d=(l*(o[1]-a[1])+h*(a[1]-r[1])+f*(r[1]-o[1]))/c,u=(l*(a[0]-o[0])+h*(r[0]-a[0])+f*(o[0]-r[0]))/c;return[d,u,Math.hypot(r[0]-d,r[1]-u)]},n=(r,o)=>Math.hypot(o[0]-r[0],o[1]-r[1])>r[2]+1e-9,s=[i[0][0],i[0][1],0];for(let r=1;r<i.length;r++)if(n(s,i[r])){s=[i[r][0],i[r][1],0];for(let o=0;o<r;o++)if(n(s,i[o])){s=t(i[r],i[o]);for(let a=0;a<o;a++)n(s,i[a])&&(s=e(i[r],i[o],i[a]))}}return s[2]}var tr=1e-4,ec=i=>(Math.round(i*10)/10).toFixed(1);function Vb(i,t,e,n=!1){let s=t||[1,0,0,0,1,0,0,0,1,0,0,0],r=x=>[s[x],s[3+x],s[6+x]],o=[r(0),r(1),r(2)],[a,c]=e,l=e[2]||1/0,h=x=>{let m=1/0,g=-1/0;for(let y=0;y<i.length;y+=3){let w=x[0]*i[y]+x[1]*i[y+1]+x[2]*i[y+2];w<m&&(m=w),w>g&&(g=w)}return g-m},f=o.map(h),d=[],u=null;if(n){u=Vp(i,o[0],o[1]);let x=Gp(u);if(2*x>a+tr&&d.push(`${ec(2*x-a)} mm too wide for the round bed`),f[2]>l+tr&&d.push(`${ec(f[2]-l)} mm too tall`),!d.length)return{how:"placed",angle:0,over:d,scale:1,spare:Math.min(a/2-x,l-f[2])}}else if([[a,"wide"],[c,"deep"],[l,"tall"]].forEach(([x,m],g)=>{f[g]>x+tr&&d.push(`${ec(f[g]-x)} mm too ${m}`)}),!d.length)return{how:"placed",angle:0,over:d,scale:1,spare:Math.min((a-f[0])/2,(c-f[1])/2,l-f[2])};let p={scale:0};for(let[x,m,g]of[[0,1,2],[0,2,1],[1,2,0]]){let y=g===2&&u?u:Vp(i,o[x],o[m]),w=l/f[g],b={s:0,angle:0};if(n)b.s=a/(2*Gp(y));else{let A=E=>{let[P,I]=Hb(y,E),N=Math.min(a/P,c/I);N>b.s+1e-9&&(b={s:N,angle:E})};for(let E=0;E<180;E++)A(E);let v=b.angle;for(let E=-9;E<10;E++)A(v+E/10)}let T=Math.min(b.s,w);if(T>=1-1e-6)return{how:g===2?"turned":"side",angle:(b.angle%180+180)%180,over:d,scale:1,spare:0};T>p.scale&&(p={scale:T})}return{how:"no",angle:0,over:d,scale:p.scale}}var nc=i=>i.length>1?i.slice(0,-1).join(", ")+" and "+i.at(-1):i[0],Gb=i=>{let t=Math.round(i>90?180-i:i);return t<1?"a little":`about ${t}\xB0`};function Wp(i,t){return i.how==="placed"?`Fits the ${t}${Number.isFinite(i.spare)?`, with ${ec(i.spare)} mm to spare on the tightest side`:""}.`:i.how==="turned"?`Fits the ${t} if you turn it ${Gb(i.angle)} on the bed. As placed it is ${nc(i.over)}.`:i.how==="side"?`Fits the ${t} only lying on another side, which may need supports. As placed it is ${nc(i.over)}.`:`Does not fit the ${t}: ${nc(i.over)}. Turning it does not help. It would fit at ${Math.floor(i.scale*100)}% of its size, or cut into parts.`}function Xp(i,t,e){let n=new Map,s=[],r=[],o=e.bed_shape==="round",a=e.name;for(let u of i){let p=u.mesh+"|"+u.matrix.slice(0,9).map(x=>x.toFixed(5)).join();n.has(p)||n.set(p,{f:Vb(t.get(u.mesh).positions,u.matrix,e.bed,o),name:u.name})}let c=[...n.values()];if(c.length===1){let{f:u}=c[0];if(i.length===1)return{ok:u.how!=="no",easy:u.how==="placed",printer:a,text:Wp(u,a),lines:[]}}for(let u of c)(u.f.how==="no"?s:u.f.how==="placed"?[]:r).push(u);let l=[...s,...r].slice(0,6).map(u=>`${u.name}: ${Wp(u.f,a)}`),h=u=>u===1?"One part does":`${u} parts do`;if(s.length)return{ok:!1,easy:!1,printer:a,text:`${h(s.length)} not fit the ${a}.`,lines:l};if(r.length)return{ok:!0,easy:!1,printer:a,text:`Every part fits the ${a}, but ${r.length===1?"one has":`${r.length} have`} to be turned.`,lines:l};let f=new Map;for(let u of i){let p=f.get(u.plate)||[1/0,1/0,-1/0,-1/0];f.set(u.plate,[Math.min(p[0],u.bbox[0]),Math.min(p[1],u.bbox[1]),Math.max(p[2],u.bbox[3]),Math.max(p[3],u.bbox[4])])}let d=[...f].filter(([,u])=>o?Math.hypot(u[2]-u[0],u[3]-u[1])>e.bed[0]+tr:u[2]-u[0]>e.bed[0]+tr||u[3]-u[1]>e.bed[1]+tr);return d.length?{ok:!0,easy:!1,printer:a,text:`Every part fits the ${a}, but not in this arrangement: ${f.size>1?`plate ${nc(d.map(([u])=>String(u)))} is`:"together they are"} larger than the bed.`,lines:["Arrange the parts again in your slicer, over more plates if needed."]}:{ok:!0,easy:!0,printer:a,text:`Every part fits the ${a}.`,lines:[]}}var UT=Math.cos(30*Math.PI/180);function $p(i,t){let e=0;for(let n=0;n<t.length;n+=3){let s=t[n]*3,r=t[n+1]*3,o=t[n+2]*3;e+=i[s]*(i[r+1]*i[o+2]-i[r+2]*i[o+1])-i[s+1]*(i[r]*i[o+2]-i[r+2]*i[o])+i[s+2]*(i[r]*i[o+1]-i[r+1]*i[o])}return Math.abs(e/6)}function pu(i,t=null){let e=1/0,n=1/0,s=1/0,r=-1/0,o=-1/0,a=-1/0;for(let c=0;c<i.length;c+=3){let l=i[c],h=i[c+1],f=i[c+2];if(t){let d=l*t[0]+h*t[3]+f*t[6]+t[9],u=l*t[1]+h*t[4]+f*t[7]+t[10];f=l*t[2]+h*t[5]+f*t[8]+t[11],l=d,h=u}l<e&&(e=l),l>r&&(r=l),h<n&&(n=h),h>o&&(o=h),f<s&&(s=f),f>a&&(a=f)}return[e,n,s,r,o,a]}var FT=Array.from({length:23},(i,t)=>10**t);var WT=new TextDecoder("utf-8",{fatal:!0});var Wb=new Uint32Array(256);for(let i=0;i<256;i++){let t=i;for(let e=0;e<8;e++)t=t&1?3988292384^t>>>1:t>>>1;Wb[i]=t>>>0}var QT=new TextDecoder("utf-8",{fatal:!0});var cA=new TextDecoder("utf-8",{fatal:!0});var hA=Array.from({length:23},(i,t)=>10**t);var bA=Object.freeze([1,0,0,0,1,0,0,0,1,0,0,0]),ic=Object.freeze({mm:1,cm:10,in:25.4,ft:304.8,m:1e3,um:.001});function gu(i,t=""){if(typeof i=="string")return t==="full"?i:sd(i,4e3);if(Array.isArray(i))return i.map(e=>gu(e));if(i&&typeof i=="object"){let e={};for(let n of Object.keys(i))e[n]=gu(i[n],n);return e}return i}var qp=[()=>an("pal-1",14210248),()=>an("pal-2",9417942),()=>an("pal-3",14729280),()=>an("pal-4",13214330),()=>an("pal-5",10473648),()=>an("pal-6",14065588),()=>an("pal-7",11839456),()=>an("pal-8",15116651)],Yp=i=>qp[i%qp.length](),Zp=i=>typeof i=="string"&&/^#[0-9a-fA-F]{6}$/.test(i)?i:null,Yb={designed:"CAD",measured:"CAD",derived:"DERIVED",illustrative:"DERIVED",hardware:"HARDWARE"},jp=/^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$/;function Zb(i){let t=i.edges||new Uint32Array(0);return{id:i.id,positions:i.positions,indices:i.index,edges:t,bbox:i.bbox,volume:i.volume??$p(i.positions,i.index),nv:i.positions.length/3,nf:i.index.length/3,ne:t.length/2,open:i.open,over:i.over}}var Jp=i=>Math.abs(i[0]*(i[4]*i[8]-i[5]*i[7])-i[1]*(i[3]*i[8]-i[5]*i[6])+i[2]*(i[3]*i[7]-i[4]*i[6])),Kp=i=>[(i[0]+i[3])/2,(i[1]+i[4])/2,(i[2]+i[5])/2],Qp=(i,t)=>{let e=String(i||"").replace(/\s+\d+$/,"").toLowerCase().replace(/[^a-z0-9_.-]+/g,"_").replace(/^[^a-z0-9]+/,"").slice(0,60);return jp.test(e)?e:`part_${t}`},mu=(i,t)=>{let[e,n,s,r]=i,o=2*(n*t[2]-s*t[1]),a=2*(s*t[0]-e*t[2]),c=2*(e*t[1]-n*t[0]);return[t[0]+r*o+(n*c-s*a),t[1]+r*a+(s*o-e*c),t[2]+r*c+(e*a-n*o)]};function jb(i){let t=mu(i.quaternion,[1,0,0]),e=mu(i.quaternion,[0,1,0]),n=mu(i.quaternion,[0,0,1]);return[...t,...e,...n,...i.position]}var tm=i=>!["3mf","package","zip"].includes(i.kind),rc=i=>tm(i)||i.kind==="3mf"&&!i.printer&&i.plates.length===1,sc=i=>i.reduce((t,e)=>[Math.min(t[0],e.bbox[0]),Math.min(t[1],e.bbox[1]),Math.min(t[2],e.bbox[2]),Math.max(t[3],e.bbox[3]),Math.max(t[4],e.bbox[4]),Math.max(t[5],e.bbox[5])],[1/0,1/0,1/0,-1/0,-1/0,-1/0]);function Jb(i,t){return ic[t]?{...i,items:i.items.map(e=>{if(!e.unit||e.unit===t)return e;let n=ic[t]/ic[e.unit];return{...e,unit:t,matrix:e.matrix.map(s=>s*n),bbox:e.bbox.map(s=>s*n)}})}:i}function Kb(i,t){if(!t||!rc(i)||!i.items.length)return i;let e=new Map(i.meshes.map(c=>[c.id,c.positions])),n=sc(i.items),s=(c,l)=>[0,1,2].map(h=>c[l]*t[h]+c[l+1]*t[3+h]+c[l+2]*t[6+h]),r=i.items.map(c=>{let l=[0,3,6,9].flatMap(h=>s(c.matrix,h));return{...c,matrix:l,bbox:pu(e.get(c.mesh),l)}}),o=sc(r),a=[(n[0]+n[3]-o[0]-o[3])/2,(n[1]+n[4]-o[1]-o[4])/2,-o[2]];for(let c of r)for(let l=0;l<3;l++)c.matrix[9+l]+=a[l],c.bbox[l]+=a[l],c.bbox[3+l]+=a[l];return{...i,items:r}}function Qb(i,t,e,n,s){let r=i.plates.map(o=>{let a=i.items.filter(p=>p.plate===o.index),c=0,l=0,h=0;if(e&&!i.printer&&tm(i)){let p=sc(a);c=(e[0]-p[0]-p[3])/2,l=(e[1]-p[1]-p[4])/2,h=-p[2]}else e&&!i.printer&&s.origin==="centre"&&(c=e[0]/2,l=e[1]/2);let f=a.map(p=>{let x={...p,matrix:p.matrix.slice(),bbox:[p.bbox[0]+c,p.bbox[1]+l,p.bbox[2]+h,p.bbox[3]+c,p.bbox[4]+l,p.bbox[5]+h]};x.matrix[9]+=c,x.matrix[10]+=l,x.matrix[11]+=h;let m=n.get(x.mesh);return{part:x.part||Qp(x.name,0),name:x.name,mesh:x.mesh,m:x.matrix,at:[0,0],bbox:x.bbox.map(g=>Math.round(g*100)/100),vol:Math.round(m.volume*Jp(x.matrix)*10)/10}}),d=null,u=0;for(let p of f){if(e){let x=Math.min(p.bbox[0],p.bbox[1],e[0]-p.bbox[3],e[1]-p.bbox[4]);d=d==null?x:Math.min(d,x)}u=Math.max(u,p.bbox[5])}return{n:o.index,name:o.title,hours:o.hours??null,margin:d==null?null:Math.round(d*10)/10,height:Math.round(u*10)/10,items:f}});return{bed:e||[0,0],packages:[{id:"file",title:t,file:t,plates:r,hours:null}],default:"file"}}function tM(i,t){let e=[];if(t)for(let n of i.items){let s=n.bbox;(s[0]<-.01||s[1]<-.01||s[3]>t[0]+.01||s[4]>t[1]+.01)&&e.push(`${n.name} (plate ${n.plate}) is outside the ${t[0]} x ${t[1]} mm bed.`),s[2]<-.01&&e.push(`${n.name} (plate ${n.plate}) goes below the bed.`)}for(let n of i.meshes)n.open&&e.push(`${n.name||n.id}: ${n.open} open edge${n.open>1?"s":""}: the mesh is not closed (may slice badly).`);for(let n of i.meshes)n.over&&e.push(`${n.name||n.id}: ${n.over} edge${n.over>1?"s":""} shared by more than two faces: shapes touch or overlap there (a slicer may call it non-manifold).`);return e}function eM(i,t,e,n,s){let r=[],o=[],a=e?e[0]*1.15:0,c=new Map;i.items.forEach((l,h)=>{let f=l.part&&jp.test(l.part)?l.part:Qp(l.name,c.size);s[f]||(s[f]={title:l.part?l.part.replace(/_/g," "):String(l.name).replace(/\s+\d+$/,""),kind:"printed",color:Zp(l.color)||Yp(Object.keys(s).length)}),c.set(l.name,f);let d=(l.plate-1)*a,u=l.matrix.slice(),p=n.get(l.mesh);u[9]+=d;let x=[l.bbox[0]+d,l.bbox[1],l.bbox[2],l.bbox[3]+d,l.bbox[4],l.bbox[5]];r.push({id:`i${h}`,part:f,label:l.name,group:null,pose:"CAD",mesh:p.id,m:u,vol:p.volume*Jp(u),bbox:x,center:Kp(x),tris:p.nf,plate:l.plate})});for(let l of i.plates){let h=r.filter(f=>f.plate===l.index).map(f=>f.id);h.length&&o.push({id:`plate${l.index}`,stage:"model",title:i.plates.length>1?`Plate ${l.index}: ${String(l.title).replace(new RegExp(`^${l.index}\\s+`),"")}`:t,dur:2,text:h.length>1?`${h.length} objects, placed as in the file.`:"One object, placed as in the file.",moves:[{to:h,from:{dp:[0,0,0]},t:[0,1]}]})}return{schema:2,model:!0,project:"imported",mode:"A",label:t,short:t,params:{},parts:s,stages:{model:"Model"},groups:{},poses:{},controls:[],options:[],cameras:{iso:{az:38,el:34}},instances:r,steps:o,checks:[],notes:[],bed:e||null}}function nM(i,t,e,n){let s=i.assembly,r=(s.controls||[]).map(u=>({id:u.id,label:u.label,var:u.id,unit:u.unit||"",min:u.min,max:u.max,default:u.default,step:u.step||1,show_in:u.steps,hint:u.help})),o={};for(let u of s.poses||[])if(u.control){let p=r.find(x=>x.id===u.control);o[u.id]={title:u.title||u.id,vars:{[u.control]:p?p.default:u.samples[0][0]},samples:u.samples}}else o[u.id]={title:u.title||u.id,fixed:{p:u.position,q:u.quaternion}};let a={};for(let u of s.groups||[])a[u.id]={title:u.title,pose:u.rest||"world"};let c=s.instances.map(u=>{let p=u.mesh&&e.get("parts:"+u.mesh)||null,x=p&&u.rest?jb(u.rest):null,m=u.bbox||(p?x?pu(p.positions,x):p.bbox:[0,0,0,0,0,0]);return{id:u.id,part:u.part,label:u.label||null,group:u.group||null,pose:Yb[u.provenance]||"CAD",mesh:p?p.id:null,m:x,vol:u.volume??(p?p.volume:0),bbox:m,center:Kp(m),tris:p?p.nf:0}}).filter(u=>u.mesh),l=new Set(c.map(u=>u.id)),h=u=>{let p=(u.motions||[]).filter(m=>m.target.startsWith("@")||l.has(m.target)).map(m=>{let g={to:[m.target],t:m.window,hideAfter:!!m.hide_after};return m.target.startsWith("@")?g.keys=m.keys.map(y=>({t:y.u,pose:y.pose,...y.value!=null?{vars:{[((s.poses||[]).find(w=>w.id===y.pose)||{}).control]:y.value}}:{},...y.offset?{dp:y.offset}:{}})):g.keys=m.keys.map(y=>({t:y.u,dp:y.offset,...m.axis&&y.degrees?{rot:{axis:m.axis,deg:y.degrees,pivot:m.pivot||[0,0,0]}}:{}})),g}),x=u.evidence||{};return{id:u.id,stage:u.stage,title:u.title,text:u.text||"",dur:u.duration,optional:!!u.optional,option:u.when?(u.when.is?"":"!")+u.when.option:void 0,camera:u.camera,warn:u.warning,verified:x.verified,notVerified:x.not_verified,derived:x.derived,src:u.source,moves:p,ops:(u.operations||[]).filter(m=>m.type==="drill"||m.type==="callout").map(m=>({type:m.type,t:m.window||[0,1],group:m.group,label:m.label,at:m.at,axis:m.axis,dia:m.diameter,depth:m.depth,surface:m.surface,approach:m.approach,text:m.type==="callout"?m.text||m.label||"":void 0})),unknownOps:(u.operations||[]).filter(m=>m.type!=="drill"&&m.type!=="callout").map(m=>`${m.type}: ${m.label||m.text||""}`),undo:u.undo}},f=u=>Object.fromEntries((u||[]).map(p=>[p.id,p.phase==="post_print"?{title:p.title,kind:"post_print"}:p.title])),d={schema:2,project:"imported",mode:"A",label:i.manifest.title,short:i.manifest.title,params:{},parts:n,stages:f(s.stages),groups:a,poses:o,controls:r,options:(s.options||[]).map(u=>({id:u.id,label:u.label,default:u.default,help:u.help,hardware:u.hardware})),cameras:s.cameras||{iso:{az:38,el:34}},instances:c,steps:s.steps.map(h),checks:[],notes:i.manifest.notes||[],bed:i.manifest.printer?.bed||null};return s.disassembly&&(d.disassembly={title:s.disassembly.title||"Taking it apart",stages:f(s.disassembly.stages),steps:s.disassembly.steps.map(h)}),d}function em(i,t={}){i=Kb(Jb(i,t.unit),t.turn);let e=i.package?gu(i.package):null,n=i.printer||t.printer||null,s=n?.bed?n.bed.slice(0,2):null,r=e?e.manifest.title:i.name,o=new Map(i.meshes.map(m=>[m.id,Zb(m)])),a={};(e?.model?.parts||[]).forEach((m,g)=>{a[m.id]={title:m.title,kind:m.kind,color:Zp(m.color)||Yp(g),role:m.description||(m.hardware?m.hardware.spec:void 0)}});let c=i.items.length||!e?i:{...i,plates:[{index:1,title:r}],items:i.meshes.filter(m=>m.id.startsWith("parts:")).map((m,g)=>({mesh:m.id,name:m.name,part:(e.model?.meshes.objects.find(y=>"parts:"+y.object===m.id)||{}).part||null,object:String(g),plate:1,matrix:[1,0,0,0,1,0,0,0,1,0,0,0],bbox:m.bbox}))},l=e?.assembly?nM(e,i,o,a):c.items.length?eM(c,r,null,o,a):null,h=i.items.length?Qb(i,r,s,o,n):{bed:s||[0,0],packages:[],default:null},f={format:2,project:"imported",title:r,imported:!0,modes:{A:{label:r,short:r,dir:"mem",manifest:l?"manifest":null,plates:"plates"}},bed:s||[0,0],min_margin:n?.margin_mm??0,printer:n?.name||null,notes:e?.manifest.notes||[],build:null},d={kind:i.kind,name:i.name,size:i.size,title:r,read:[i.kind==="package"?`Build package, format ${e.manifest.version}: ${e.manifest.capabilities.join(", ")}`:ad(i.kind),`${i.meshes.length} mesh${i.meshes.length===1?"":"es"}, ${i.items.length} placed object${i.items.length===1?"":"s"} on ${i.plates.length} plate${i.plates.length===1?"":"s"}`],assumed:[],ignored:i.ignored||[],warnings:[...(i.warnings||[]).map(m=>m.message),...tM(i,i.printer?s:null)],notes:i.notes||[],printer:n,package:e?{title:e.manifest.title,version:e.manifest.version,generator:e.manifest.generator,created:e.manifest.created,licence:e.manifest.licence,capabilities:e.manifest.capabilities,claims:e.manifest.claims,fingerprint:e.fingerprint,notes:e.manifest.notes||[]}:null},u=i.items.find(m=>m.unit),p=u?sc(i.items):null;d.unit=u?{now:u.unit,size:[p[3]-p[0],p[4]-p[1],p[5]-p[2]]}:null;let x=t.printer||i.printer;if(d.fit=x?.bed&&i.items.length?Xp(i.items,o,x):null,n?n.source==="chosen"&&!i.printer&&d.assumed.push(`Printer chosen by you: ${n.name}.`):d.assumed.push("No printer named in the file: pick one to check the bed fit."),t.turn&&rc(i)&&d.assumed.push("Turned by you, not as in the file."),e?.assembly||d.assumed.push(l?"No assembly steps in this file: the Model view shows each plate as it is laid out.":"Nothing to place."),e)for(let m of[...e.assembly?.steps||[],...e.assembly?.disassembly?.steps||[]])for(let g of m.operations||[])g.type!=="drill"&&g.type!=="callout"&&d.warnings.push(`Step "${m.title}": unknown operation "${g.type}" is shown as text only.`);return{index:f,man:l,plates:h,meshes:[...o.values()],card:d}}var iM=i=>i>=1048576?(i/1048576).toFixed(1)+" MB":Math.max(1,Math.round(i/1024))+" KB",nm=i=>i>=1e3?(i/1e3).toFixed(1)+" s":Math.round(i)+" ms";function im(i,t){let e=i.res?.kind||od(i.name||"")||"unknown",n=i.res?.ok?i.res.meshes.reduce((s,r)=>s+r.triangles,0):0;return[`vywr ${t.build||"development"}`,`File: ${e}, ${iM(i.size||0)}`,i.res?.ok?`Inside: ${n.toLocaleString("en")} triangles, ${i.res.meshes.length} meshes, ${i.res.items.length} objects`:null,i.readMs!=null?`Reading: ${nm(i.readMs)}`:null,i.showMs!=null?`First picture: ${nm(i.showMs)} after that`:null,i.res?.ok?`Turning: ${t.slow?"slow, drawn simpler while it moves":"smooth so far"}`:null,i.errors?.length?`Problem: ${[...new Set(i.errors.map(s=>s.code))].slice(0,6).join(", ")}`:null,`Screen: ${t.screen}`,`Device: ${[t.cores&&`${t.cores} cores`,t.memory&&`${t.memory} GB memory or more`,t.gpu].filter(Boolean).join(", ")||"not known"}`,`Browser: ${t.agent}`].filter(Boolean).join(`
`)}var sM="viewer-files";var xu=null;function rM(){return xu||(xu=new Promise((i,t)=>{if(typeof indexedDB>"u"){t(new Error("This browser keeps no files for this page (private mode or storage turned off)."));return}let e=indexedDB.open(sM,1);e.onupgradeneeded=()=>{let n=e.result;n.createObjectStore("meta",{keyPath:"id"}),n.createObjectStore("bytes")},e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error||new Error("The file store could not be opened."))})),xu}var Jn=async(i,t,e)=>{let n=await rM();return new Promise((s,r)=>{let o=n.transaction(i,t),a;Promise.resolve(e(o)).then(c=>{a=c}),o.oncomplete=()=>s(a),o.onabort=o.onerror=()=>{let c=o.error;r(c&&c.name==="QuotaExceededError"?new Error("This browser has no room left for this site. Remove a file in My files, then try again."):c||new Error("The file store failed."))}})},Oi=i=>new Promise((t,e)=>{i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)});async function sm(i,t){let e=globalThis.crypto?.randomUUID?.()||String(Date.now())+Math.random().toString(16).slice(2);return await Jn(["meta","bytes"],"readwrite",n=>{n.objectStore("meta").put({id:e,name:String(i.name||"file").slice(0,200),size:i.size|0,kind:i.kind||"",title:String(i.title||"").slice(0,200),capabilities:(i.capabilities||[]).slice(0,8),added:Date.now()}),n.objectStore("bytes").put(t instanceof Blob?t:new Blob([t]),e)}),e}async function oc(){return(await Jn(["meta"],"readonly",t=>Oi(t.objectStore("meta").getAll()))||[]).sort((t,e)=>e.added-t.added)}async function ac(i){let t=await Jn(["bytes"],"readonly",e=>Oi(e.objectStore("bytes").get(i)));if(!t)throw new Error("That file is no longer stored in this browser.");return t}async function rm(i,{kind:t,title:e,capabilities:n}){await Jn(["meta"],"readwrite",async s=>{let r=s.objectStore("meta"),o=await Oi(r.get(i));o&&r.put({...o,kind:t,title:String(e||"").slice(0,200),capabilities:(n||[]).slice(0,8)})})}async function om(i,t){await Jn(["meta"],"readwrite",async e=>{let n=e.objectStore("meta"),s=await Oi(n.get(i));s&&n.put({...s,unit:t})})}async function am(i,t){await Jn(["meta"],"readwrite",async e=>{let n=e.objectStore("meta"),s=await Oi(n.get(i));s&&n.put({...s,turn:t})})}async function lm(i){let t=(await Jn(["meta"],"readonly",e=>Oi(e.objectStore("meta").get(i))))?.turn;return Array.isArray(t)&&t.length===9&&t.every(Number.isFinite)?t:null}async function cm(i){return(await Jn(["meta"],"readonly",t=>Oi(t.objectStore("meta").get(i))))?.unit||null}async function hm(i,t){await Jn(["meta"],"readwrite",async e=>{let n=e.objectStore("meta"),s=await Oi(n.get(i));s&&(s.name=String(t).slice(0,200),n.put(s))})}async function _u(i){await Jn(["meta","bytes"],"readwrite",t=>{t.objectStore("meta").delete(i),t.objectStore("bytes").delete(i)})}async function um(){try{let i=await navigator.storage.estimate();return{used:i.usage||0,quota:i.quota||0}}catch{return null}}async function dm(){try{return await navigator.storage.persisted()||await navigator.storage.persist()}catch{return!1}}var lc="Files you open stay on this device: nothing is uploaded, and this page sends them nowhere.",cc=i=>i>=1048576?Yt(i/1048576,1)+" MB":Yt(i/1024,0)+" KB",yu={get(i){try{return JSON.parse(localStorage.getItem(i))}catch{return null}},set(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}},hc=class{constructor(t){this.ctx=t,this.importer=Hp(),this.current=null,this.printers=null}mount(){this.input=_("input",{type:"file",accept:ld(),hidden:!0,"aria-hidden":"true",tabindex:"-1",onchange:()=>{let n=this.input.files[0];this.input.value="",n&&this.open(n)}}),document.body.append(this.input),lt("#btnOpen")?.addEventListener("click",()=>this.input.click()),lt("#btnFiles")?.addEventListener("click",()=>this.showFiles()),this.drop=_("div",{id:"drop",hidden:!0,"aria-hidden":"true"},_("div",{class:"dropin"},Ct("open"),_("b",{},"Drop the file to open it"),_("span",{},"3MF, STL, STEP, OBJ, GLB and more, or a zip"),_("span",{class:"muted small"},lc))),document.body.append(this.drop);let t=0,e=n=>[...n.dataTransfer?.types||[]].includes("Files");window.addEventListener("dragenter",n=>{e(n)&&(t++,this.drop.hidden=!1,n.preventDefault())}),window.addEventListener("dragover",n=>{e(n)&&n.preventDefault()}),window.addEventListener("dragleave",()=>{t=Math.max(0,t-1),t||(this.drop.hidden=!0)}),window.addEventListener("drop",n=>{if(!e(n))return;n.preventDefault(),t=0,this.drop.hidden=!0;let s=n.dataTransfer.files[0];n.dataTransfer.files.length>1&&fe("One file at a time: the first one is opened."),s&&this.open(s)})}async open(t,{fileId:e=null,keep:n=!0,link:s="",fresh:r=!1}={}){if(this.importer.busy){fe("Another file is still opening.");return}let o=String(t.name||"file"),a={start:"Starting",reading:"Reading",meshes:"Building meshes",cad:"Turning curves into a shape for"},c=f=>{let d=lt("#loading");d.hidden=!1,d.classList.remove("error"),d.replaceChildren(_("div",{class:"spin"}),_("div",{class:"msg"},f),_("p",{class:"muted small"},lc),_("button",{class:"btn",type:"button",onclick:()=>this.importer.cancel()},Ct("close"),"Cancel"))};c(`Opening ${o}\u2026`);let l=this.run={name:o,size:t.size??t.bytes?.size??t.bytes?.byteLength??0},h=performance.now();try{let f=await this.importer.open(t,u=>c(u.stage==="engine"?`Getting the CAD reader, once: ${u.done}%`:u.stage==="cad"?`${a.cad} ${o}. A large one can take a minute or more.`:`${a[u.stage]||"Reading"} ${o}${u.total>1?`: ${Math.round(100*u.done/u.total)}%`:"\u2026"}`));if(l.res=f,l.readMs=performance.now()-h,!f.ok){r&&await _u(e).catch(()=>{}),this.failed(o,f.errors);return}r&&rm(e,{kind:f.kind,title:f.package?.manifest.title,capabilities:f.package?.manifest.capabilities}).catch(()=>{});let d=this.current={res:f,fileId:e,name:o,unit:e?await cm(e).catch(()=>null):null,turn:e?await lm(e).catch(()=>null):null};if(await this.show(),requestAnimationFrame(()=>requestAnimationFrame(()=>{l.showMs=performance.now()-h-l.readMs})),this.sayFit(),this.sayUnit(),this.ctx.opened(e?"file="+encodeURIComponent(e):s),!e&&n)try{d.fileId=await sm({name:o,size:f.size,kind:f.kind,title:f.package?.manifest.title||"",capabilities:f.package?.manifest.capabilities||[]},t instanceof Blob?t:t.bytes),this.current===d&&this.ctx.opened("file="+encodeURIComponent(d.fileId))}catch(u){fe(`Opened, but not kept in My files: ${u.message}`,{kind:"error"})}}catch(f){f.code==="CANCELLED"||f.code==="TIMEOUT"||f.code==="WORKER"||f.code==="ZIP_TOO_BIG"||f.code==="BUSY"||f.code==="READ"?this.failed(o,[{code:f.code,message:f.message}]):(console.error(f),this.failed(o,[{code:"READ",message:`The file could not be read (${String(f.message||f).slice(0,120)}).`}]))}}failed(t,e){let n=lt("#loading");n.hidden=!1,n.classList.add("error");let s=e[0]?.code==="CANCELLED";this.run&&(this.run.errors=e),n.replaceChildren(Ct(s?"info":"warn"),_("div",{class:"msg"},s?"Stopped. Nothing was opened.":`${t} was not opened`),s?null:_("ul",{class:"errs"},e.slice(0,6).map(r=>_("li",{},/^FORMAT_/.test(r.code)?null:_("code",{},r.code)," ",r.message,r.where?_("span",{class:"muted small"},` (${r.where})`):null))),s?null:_("p",{class:"muted small"},e.length>6?`and ${e.length-6} more. `:"",/^(FORMAT|CAD)_/.test(e[0]?.code)?"Nothing from the file was shown or kept.":"Nothing from the file was shown or kept. If it is a build package, run its author's validator; a slicer file may open after you save it again from the slicer."),_("button",{class:"btn primary",type:"button",onclick:()=>{n.hidden=!0,n.classList.remove("error"),this.ctx.hasView()||this.ctx.showEmpty()}},"Close"),s||/^FORMAT_/.test(e[0]?.code)?null:this.reportButton())}reportButton(){return _("button",{class:"btn small",type:"button",onclick:()=>this.showReport()},Ct("copy"),"Copy details")}showReport(){let t=this.ctx.stage()?.renderer.getContext(),e=t?.getExtension("WEBGL_debug_renderer_info"),n=im(this.run||{},{build:new URL(import.meta.url).searchParams.get("v"),agent:navigator.userAgent,screen:`${innerWidth} \xD7 ${innerHeight}, density ${+devicePixelRatio.toFixed(2)}`,memory:navigator.deviceMemory,cores:navigator.hardwareConcurrency,gpu:e?String(t.getParameter(e.UNMASKED_RENDERER_WEBGL)).slice(0,120):"",slow:this.ctx.stage()?.heavy}),s=this.dialog("reportDlg","Details to copy");s.append(_("div",{class:"dbody"},_("p",{},"Send this when a file is slow or does not open. The name of the file and what is in it are left out. Nothing is sent from here: you paste it yourself."),_("pre",{class:"report",tabindex:"0"},n),_("div",{class:"dfoot"},_("button",{class:"btn primary",type:"button",onclick:async()=>{try{await navigator.clipboard.writeText(n),s.close(),fe("Details copied.")}catch{let r=document.createRange();r.selectNodeContents(s.querySelector(".report")),getSelection().removeAllRanges(),getSelection().addRange(r),fe("Copying was not allowed: the text is selected, copy it from there.")}}},Ct("copy"),"Copy")))),s.open||s.showModal()}printer(){let t=yu.get("viewer.printer");return t&&t.bed?{...t,source:"chosen"}:null}sayFit(t=!1){let e=this.card?.fit;e&&(t||!e.easy)&&fe(e.text,{ms:e.easy?4500:9e3})}sayUnit(){let t=this.card?.unit,e=t&&Math.max(...t.size);!t||this.current.unit||e>=3&&e<=3e3||fe(`This model is ${e<3?"only ":""}${Yt(e,e<3?2:0)} mm across. If that looks wrong, change its unit.`,{ms:9e3,action:{label:"Change",run:()=>this.ctx.about()}})}async useUnit(t){this.current.unit=t,this.current.fileId&&om(this.current.fileId,t).catch(()=>{}),await this.show(),this.ctx.about(),this.sayFit()}canTurn(){return!!this.current&&rc(this.current.res)}async turn(t){var s;let e=this.current.turn,n=(s=this.current).turns||(s.turns=[]);t!=="back"&&n.push(e),this.current.turn=t==="back"?n.pop():t&&(e?[0,3,6].flatMap(r=>[0,1,2].map(o=>e[r]*t[o]+e[r+1]*t[3+o]+e[r+2]*t[6+o])):t),this.current.fileId&&am(this.current.fileId,this.current.turn).catch(()=>{}),await this.show(),this.sayFit()}async show(){let t=em(this.current.res,{printer:this.printer(),unit:this.current.unit,turn:this.current.turn});this.card=t.card,await this.ctx.install(t,this.current)}dialog(t,e){let n=document.getElementById(t);return n||(n=_("dialog",{id:t,class:"panel","aria-labelledby":t+"T"}),document.body.append(n)),n.replaceChildren(_("div",{class:"dhead"},_("h2",{id:t+"T"},e),_("button",{class:"icon-b",type:"button",...le("Close"),onclick:()=>n.close()},Ct("close")))),n}async showFiles(){let t=this.dialog("filesDlg","My files");t.open||t.showModal();let e=_("div",{class:"dbody"},_("p",{class:"muted"},"Loading\u2026"));t.append(e);let n=[];try{n=await oc()}catch(o){e.replaceChildren(_("p",{class:"warnc"},o.message));return}let s=await um(),r=n.map(o=>{let a=_("li",{class:"frow"}),c=()=>a.replaceChildren(_("div",{class:"fmeta"},_("b",{},o.name),_("span",{class:"muted small"},`${cc(o.size)} \xB7 ${new Date(o.added).toLocaleString()} \xB7 ${o.kind==="package"?"build package":o.kind}${o.capabilities.length?" ("+o.capabilities.join(", ")+")":""}`)),_("div",{class:"facts"},_("button",{class:"btn small primary",type:"button",onclick:async()=>{t.close();try{await this.open({name:o.name,bytes:await ac(o.id)},{fileId:o.id})}catch(f){fe(f.message,{kind:"error"})}}},"Open"),_("button",{class:"btn small",type:"button",onclick:()=>l()},"Rename"),_("button",{class:"btn small",type:"button",onclick:()=>h()},"Remove"))),l=()=>{let f=_("input",{type:"text",value:o.name,maxlength:"200","aria-label":"New name"});a.replaceChildren(_("form",{class:"frename",onsubmit:async d=>{d.preventDefault();let u=f.value.trim();u&&(await hm(o.id,u),o.name=u),c()}},f,_("button",{class:"btn small primary",type:"submit"},"Save"),_("button",{class:"btn small",type:"button",onclick:c},"Keep the name"))),f.focus(),f.select()},h=()=>a.replaceChildren(_("span",{},`Remove ${o.name} from this browser?`),_("div",{class:"facts"},_("button",{class:"btn small primary",type:"button",onclick:async()=>{await _u(o.id),this.showFiles()}},"Remove"),_("button",{class:"btn small",type:"button",onclick:c},"Keep it")));return c(),a});e.replaceChildren(n.length?_("ul",{class:"flist"},r):_("div",{class:"empty"},_("p",{},"No files yet."),_("p",{class:"muted"},"Open a 3D file and it is kept here for next time.")),_("div",{class:"dfoot"},_("button",{class:"btn primary",type:"button",onclick:()=>{t.close(),this.input.click()}},Ct("open"),"Open a file"),this.ctx.builtIn?_("button",{class:"btn",type:"button",onclick:()=>location.reload()},`Back to ${this.ctx.builtIn.title}`):null,_("button",{class:"btn",type:"button",onclick:async()=>fe(await dm()?"The browser will try to keep these files when space runs low.":"The browser did not promise to keep them: it may clear stored files when space runs low.")},"Keep files when space is low")),_("p",{class:"muted small"},lc,s?` This site uses ${cc(s.used)} of the ${cc(s.quota)} the browser allows it.`:""," The browser may still clear stored files, so keep your originals."))}async pickPrinter(){if(!this.printers)try{this.printers=(await(await fetch("printers.json",{cache:"no-cache"})).json()).printers||[]}catch{this.printers=[]}let t=this.dialog("printerDlg","Which printer?"),e=this.printer(),n=this.current?.res,s=async d=>{yu.set("viewer.printer",d),t.close(),await this.show(),this.sayFit(!0)},r=_("input",{type:"number",min:"10",max:"2000",step:"1",value:e?.bed?.[0]||"","aria-label":"Bed width in mm"}),o=_("input",{type:"number",min:"10",max:"2000",step:"1",value:e?.bed?.[1]||"","aria-label":"Bed depth in mm"}),a=_("input",{type:"number",min:"10",max:"2000",step:"1",value:e?.bed?.[2]||"","aria-label":"Build height in mm"}),c=_("select",{"aria-label":"Where 0, 0 is"},_("option",{value:"corner"},"Front-left corner"),_("option",{value:"centre"},"Centre of the bed")),l=_("div",{class:"pgroups"}),h=(d,u)=>_("ul",{class:"plist"},d.map(p=>_("li",{},_("button",{class:"btn"+(e?.name===p.name?" primary":""),type:"button",onclick:()=>s(p)},_("span",{},u&&p.name.startsWith(u+" ")?p.name.slice(u.length+1):p.name),_("span",{class:"muted small"},(p.bed_shape==="round"?`${Yt(p.bed[0],0)} round \xD7 ${Yt(p.bed[2],0)}`:p.bed.map(x=>Yt(x,0)).join(" \xD7 "))+" mm"))))),f=d=>{let u=d.toLowerCase().split(/\s+/).filter(Boolean);if(u.length){let x=this.printers.filter(m=>u.every(g=>m.name.toLowerCase().includes(g)));l.replaceChildren(x.length?h(x.slice(0,40)):_("p",{class:"muted"},"Not in the list. Give its size under Another size."));return}let p=new Map;for(let x of this.printers)p.set(x.brand,[...p.get(x.brand)||[],x]);l.replaceChildren(...[...p].map(([x,m])=>_("details",{open:e&&m.some(g=>g.name===e.name)?"":null},_("summary",{},_("span",{},x),_("span",{class:"muted small"},String(m.length))),h(m,x))))};f(""),t.append(_("div",{class:"dbody"},n?.printer?_("p",{class:"note"},`The file names its printer: ${n.printer.name}. The plates stay laid out for it; the size check uses the printer you pick.`):null,_("input",{type:"search",class:"pfind",placeholder:"Search printers","aria-label":"Search printers",autocomplete:"off",oninput:d=>f(d.target.value)}),_("form",{class:"pcustom",onsubmit:d=>{d.preventDefault();let u=[+r.value,+o.value].concat(a.value?[+a.value]:[]);if(!(u[0]>=10&&u[1]>=10)){fe("Give the bed width and depth in millimetres.",{kind:"error"});return}s({name:`Custom ${u.map(p=>Yt(p,0)).join(" \xD7 ")} mm`,bed:u,bed_shape:"rectangular",origin:c.value})}},_("details",{},_("summary",{},"Another size"),_("div",{class:"prow"},_("label",{},"Width",r),_("label",{},"Depth",o),_("label",{},"Height",a),_("label",{},"Origin",c)),_("button",{class:"btn",type:"submit"},"Use this size"))),_("div",{class:"dfoot"},_("button",{class:"btn",type:"button",onclick:()=>{yu.set("viewer.printer",null),t.close(),this.show()}},"No printer")),l)),t.open||t.showModal()}renderCard(){let t=this.card,e=lt("#checksView");if(!t)return;let n=(o,a,c="")=>a&&a.length?[_("h2",{},o),_("ul",{class:c},a.map(l=>_("li",{},l)))]:null,s=t.package,r=s?.claims.records.some(o=>o.method==="physical_print_test"&&o.status==="pass");e.replaceChildren(_("div",{class:"wrap"},_("h1",{},"Imported file"),_("p",{class:"lead"},`${t.name}, ${cc(t.size)}. ${lc}`),_("div",{class:"card ctl"},_("h3",{},"Printer"),_("p",{},t.printer?`${t.printer.name}: ${t.printer.bed.map(o=>Yt(o,0)).join(" \xD7 ")} mm (${t.printer.source==="slicer-file"?"named in the file":t.printer.source==="chosen"?"chosen":"from the package"})`:"Not known: pick one to see whether the model fits."),t.fit?_("p",{class:t.fit.easy?"okc":"warnc"},t.fit.text):null,t.fit?.lines.length?_("ul",{},t.fit.lines.map(o=>_("li",{},o))):null,_("button",{class:"btn small",type:"button",onclick:()=>this.pickPrinter()},Ct("printer"),t.printer?"Change printer":"Pick a printer")),t.unit?_("div",{class:"card ctl",id:"unitCard"},_("h3",{},"Unit"),_("p",{},`Now ${t.unit.size.map(o=>Yt(o,o<10?2:1)).join(" \xD7 ")} mm. This kind of file does not reliably say its unit, so pick another if the size is wrong.`),_("select",{"aria-label":"Unit of the file",onchange:o=>this.useUnit(o.target.value)},[["mm","Millimetres"],["cm","Centimetres"],["in","Inches"],["m","Metres"]].map(([o,a])=>_("option",{value:o,selected:o===t.unit.now?"":null},a)))):null,n("What was read",t.read),n("What was assumed",t.assumed),n("Warnings",t.warnings,"warnl"),n("Notes",t.notes),t.ignored.length?[_("h2",{},"Ignored (never opened)"),_("p",{class:"muted small"},t.ignored.slice(0,40).join(", ")+(t.ignored.length>40?` and ${t.ignored.length-40} more`:""))]:null,s?[_("h2",{},"Package"),_("dl",{class:"kv"},_("dt",{},"Title"),_("dd",{},s.title),_("dt",{},"Format"),_("dd",{},s.version),_("dt",{},"Made by"),_("dd",{},[s.generator.name,s.generator.version].filter(Boolean).join(" ")),_("dt",{},"Created"),_("dd",{},s.created),_("dt",{},"Licence"),_("dd",{},s.licence||"not stated"),_("dt",{},"Contains"),_("dd",{},s.capabilities.join(", "))),_("div",{class:"card"},_("h3",{},"Integrity fingerprint (not a signature)"),_("p",{class:"mono big"},s.fingerprint.short),_("p",{class:"muted small"},"Compare it with the one the author published beside the download. It shows the file was not damaged; it does not prove who made it."),_("button",{class:"btn small",type:"button",onclick:()=>navigator.clipboard?.writeText(s.fingerprint.full).then(()=>fe("Full SHA-256 copied."),()=>fe("Copying was not allowed by the browser.",{kind:"error"}))},Ct("copy"),"Copy full SHA-256")),_("h2",{},"What the author says was checked"),_("p",{class:"muted small"},"Self-reported by the package author. Not checked by this viewer."),s.claims.records.length?_("div",{class:"tablewrap"},_("table",{},_("thead",{},_("tr",{},_("th",{},"Status"),_("th",{},"Check"),_("th",{},"Summary"))),_("tbody",{},s.claims.records.slice(0,200).map(o=>_("tr",{},_("td",{},_("span",{class:"badge "+(o.status==="pass"?"pass":o.status==="fail"?"fail":"known")},o.status==="not_run"?"not run":o.status)),_("td",{},o.scope,_("div",{class:"muted small"},o.method.replace(/_/g," "))),_("td",{class:"muted small"},o.summary)))))):_("p",{},"No checks recorded."),n("Not verified (says the author)",s.claims.not_verified),r?null:_("p",{class:"note"},"CAD only: no physical print test recorded.")]:null,_("h2",{},"Not checked by this viewer"),_("p",{},"Fit, strength, and whether parts overlap. Print check, under Tools, looks for steep overhangs, thin walls and gaps in the surface. CAD only: nothing here was printed."),_("h2",{},"Slow, or something wrong?"),_("p",{},this.reportButton())))}};var ce=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],cs=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],pe=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Kn=i=>Math.hypot(i[0],i[1],i[2]),er=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Sn=i=>{let t=Kn(i)||1;return[i[0]/t,i[1]/t,i[2]/t]},dc=i=>Math.cos(i*Math.PI/180),fm=i=>Math.acos(Math.max(-1,Math.min(1,i)))*180/Math.PI,oM=dc(30),xo=dc(.5),aM=dc(1),lM=dc(30),cM=24,hM=12,uM=4e3,mm=2e5,gm=4e3,vu=.01,dM=8,pm=new WeakMap;function _o(i,t){let e=pm.get(t);if(e)return e;let n=i.length/3,s=new Uint32Array(n+1),r=new Uint32Array(t.length);for(let a=0;a<t.length;a++)s[t[a]+1]++;for(let a=0;a<n;a++)s[a+1]+=s[a];let o=s.slice(0,n);for(let a=0;a<t.length;a++)r[o[t[a]]++]=a/3|0;return e={start:s,list:r},pm.set(t,e),e}var uc=class{constructor(t,e,n){this.pos=t,this.idx=e,this.m=n,this.t=_o(t,e),this.pts=new Map,this.nrm=new Map}point(t){let e=this.pts.get(t);if(!e){let n=this.pos[t*3],s=this.pos[t*3+1],r=this.pos[t*3+2],o=this.m;e=[o[0]*n+o[4]*s+o[8]*r+o[12],o[1]*n+o[5]*s+o[9]*r+o[13],o[2]*n+o[6]*s+o[10]*r+o[14]],this.pts.set(t,e)}return e}tri(t){return[this.idx[t*3],this.idx[t*3+1],this.idx[t*3+2]]}normal(t){let e=this.nrm.get(t);if(!e){let[n,s,r]=this.tri(t).map(o=>this.point(o));e=Sn(er(ce(s,n),ce(r,n))),this.nrm.set(t,e)}return e}has(t,e){let n=t*3;return this.idx[n]===e||this.idx[n+1]===e||this.idx[n+2]===e}across(t,e,n){let{start:s,list:r}=this.t;for(let o=s[e];o<s[e+1];o++)if(r[o]!==t&&this.has(r[o],n))return r[o];return-1}sharp(t,e){return e<0||pe(this.normal(t),this.normal(e))<oM}sharpFrom(t){let{start:e,list:n}=this.t,s=new Set;for(let r=e[t];r<e[t+1];r++)for(let o of this.tri(n[r]))o!==t&&!s.has(o)&&this.sharp(n[r],this.across(n[r],t,o))&&s.add(o);return[...s]}},fM=(i,t,e)=>{let n=e[0]-t[0],s=e[1]-t[1],r=n*n+s*s,o=r?Math.max(0,Math.min(1,((i[0]-t[0])*n+(i[1]-t[1])*s)/r)):0;return Math.hypot(i[0]-t[0]-o*n,i[1]-t[1]-o*s)},pM=(i,t,e)=>(t[0]-i[0])*(e[1]-i[1])-(t[1]-i[1])*(e[0]-i[0]);function xm(i,t,e){let n=[t,e],s=new Set(n);for(let r=t,o=e;n.length<gm;){let a=Sn(ce(i.point(o),i.point(r))),c=-1,l=-.5;for(let h of i.sharpFrom(o))if(h!==r){let f=pe(a,Sn(ce(i.point(h),i.point(o))));f>l&&(l=f,c=h)}if(c<0)return null;if(c===t)return n;if(s.has(c))return null;n.push(c),s.add(c),r=o,o=c}return null}function fc(i){if(i.length<dM)return null;let t=[0,0,0],e=[0,0,0];for(let P of i)for(let I=0;I<3;I++)t[I]+=P[I]/i.length;for(let P=0;P<i.length;P++){let I=er(ce(i[P],t),ce(i[(P+1)%i.length],t));for(let N=0;N<3;N++)e[N]+=I[N]}let n=Sn(e),s=Sn(er(Math.abs(n[0])<.9?[1,0,0]:[0,1,0],n)),r=er(n,s),o=0,a=0,c=0,l=0,h=0,f=0,d=0,u=0,p=i.map(P=>{let I=ce(P,t);return[pe(I,s),pe(I,r),pe(I,n)]}),x=p.length;for(let[P,I]of p){let N=P*P+I*I;o+=P*P,a+=P*I,c+=I*I,l+=P,h+=I,f+=N,d+=P*N,u+=I*N}let m=o-l*l/x,g=a-l*h/x,y=c-h*h/x,w=(d-l*f/x)/2,b=(u-h*f/x)/2,T=m*y-g*g;if(!(Math.abs(T)>1e-12*(m+y)**2))return null;let A=(w*y-b*g)/T,v=(m*b-g*w)/T,E=Math.sqrt(Math.max(0,(f-2*A*l-2*v*h)/x+A*A+v*v));return!(E>0)||p.some(([P,I,N])=>Math.abs(Math.hypot(P-A,I-v)-E)>vu*E||Math.abs(N)>vu*E)?null:{center:cs(cs(t,s,A),r,v),normal:n,r:E}}function mM(i,t,e,n){let s=[],r=new Set,o=new Set(t),a=new Set,{start:c,list:l}=i.t;for(let d=0;d<t.length;d++)for(let u=c[t[d]];u<c[t[d]+1];u++){let p=l[u];i.has(p,t[(d+1)%t.length])&&Math.abs(pe(i.normal(p),e.normal))<.7&&!r.has(p)&&(r.add(p),s.push(p))}let h=null,f=Kn(ce(e.center,n))-.005;for(let d=0;d<s.length&&d<mm/10;d++){let u=i.tri(s[d]);for(let p=0;p<3;p++){let x=u[p],m=u[(p+1)%3],g=i.across(s[d],x,m);if(!i.sharp(s[d],g)){r.has(g)||(r.add(g),s.push(g));continue}if(o.has(x)&&o.has(m)||a.has(x))continue;let y=xm(i,x,m),w=y&&fc(y.map(b=>i.point(b)));for(let b of y||[x])a.add(b);w&&Math.abs(pe(w.normal,e.normal))>xo&&Math.abs(w.r-e.r)<vu*e.r&&Kn(ce(w.center,n))<f&&(f=Kn(ce(w.center,n)),h={ring:y,circle:w})}}return h}function _m(i){return!!ym(new uc(i.positions,i.index,i.matrix),i.triangle)}function ym(i,t){let e=i.normal(t),n=new Set([t]),s=[t],r=[];for(let l=0;l<s.length;l++){let h=s[l],f=i.tri(h);for(let d=0;d<3;d++){let u=f[d],p=f[(d+1)%3],x=i.across(h,u,p);if(!(x>=0&&n.has(x)))if(x>=0&&pe(e,i.normal(x))>=xo){if(n.size>=mm)return null;n.add(x),s.push(x)}else r.push([u,p,h,x])}}let o=0,a=0,c=r.map(([l])=>i.point(l));for(let[l,h,f,d]of r){let u=i.point(l),p=ce(i.point(h),u),x=Kn(p);if(o+=x,i.sharp(f,d)){a+=x;continue}let m=Sn(er(e,p)),g=i.tri(d).find(b=>b!==l&&b!==h),y=1/0,w=-1/0;for(let b of c){let T=pe(ce(b,u),m);T<y&&(y=T),T>w&&(w=T)}Kn(er(p,ce(i.point(g),u)))/(x||1)<.5*(w-y)&&(a+=x)}return a>=.8*o?{normal:e}:null}function gM(i,t,e){let n=(s,r)=>{let o=Sn(ce(i.point(r),i.point(s)));for(let a=0,c=s;a<gm;a++){let l=i.sharpFrom(r).find(h=>h!==c&&pe(o,Sn(ce(i.point(h),i.point(r))))>aM);if(l===void 0)break;c=r,r=l}return r};return[i.point(n(e,t)),i.point(n(t,e))]}function xM(i,t,e){let n=ce(t,i),s=ce(i,e.origin),r=pe(n,n),o=pe(n,e.dir),a=r-o*o,c=a>1e-12*r?(o*pe(s,e.dir)-pe(s,n))/a:0;return cs(i,n,Math.max(0,Math.min(1,c)))}function vm(i,t){let e=new uc(i.positions,i.index,i.matrix),n=t.reach??cM,s=t.tap,r=new Map,o=x=>{let m=r.get(x);return m===void 0&&(m=t.project(e.point(x)),r.set(x,m)),m},a=x=>{let[m,g,y]=e.tri(x).map(o);return m&&g&&y?Math.sign(pM(m,g,y)):0},c=a(i.triangle),l=new Set([i.triangle]),h=[i.triangle],f=null,d=1/0,u=new Map;for(let x=0;x<h.length&&x<uM;x++){let m=h[x],g=e.tri(m);for(let y=0;y<3;y++){let w=g[y],b=g[(y+1)%3],T=o(w),A=o(b);if(!T||!A)continue;let v=fM(s,T,A);if(v>n)continue;let E=e.across(m,w,b);if(e.sharp(m,E)){v<d&&(d=v,f=[w,b]);for(let[P,I]of[[w,T],[b,A]]){let N=Math.hypot(s[0]-I[0],s[1]-I[1]);N<=n&&u.set(P,N)}}E>=0&&!l.has(E)&&a(E)===c&&(l.add(E),h.push(E))}}if(f){let x=xm(e,f[0],f[1]),m=x&&fc(x.map(T=>e.point(T)));if(m){let T=0;for(let E=0;E<x.length;E++){let P=x[E],I=x[(E+1)%x.length],{start:N,list:k}=e.t,W=Sn(ce(e.point(P),m.center));for(let L=N[P];L<N[P+1];L++)if(e.has(k[L],I)){let G=e.normal(k[L]);Math.abs(pe(G,m.normal))<.7&&(T+=pe(G,W))}}let A=Math.abs(T)<x.length*.2?"circle":T<0?"hole":"round",v=A==="hole"&&mM(e,x,m,t.ray.origin);return v&&(x=v.ring,m=v.circle),{kind:"circle",form:A,point:m.center,normal:m.normal,r:m.r,sides:x.length,ring:x.map(E=>e.point(E))}}let g=null,y=1/0;for(let[T,A]of u)if(A<y){let v=e.sharpFrom(T);(v.length!==2||pe(Sn(ce(e.point(T),e.point(v[0]))),Sn(ce(e.point(v[1]),e.point(T))))<lM)&&(y=A,g=T)}if(g!=null)return{kind:"corner",point:e.point(g)};let[w,b]=d<=Math.min(n,hM)?gM(e,f[0],f[1]):[];if(w)return{kind:"edge",point:xM(e.point(f[0]),e.point(f[1]),t.ray),a:w,b,dir:Sn(ce(b,w)),length:Kn(ce(b,w))}}let p=ym(e,i.triangle);return p?{kind:"face",point:i.point,normal:p.normal}:{kind:"point",point:i.point}}var ki=i=>`${Math.abs(i)<.005?"0.00":i.toFixed(2)}\xA0mm`,_M={hole:"Hole",round:"Round edge",circle:"Circle"},yM={corner:"corner",edge:"edge",face:"face",point:"point"},Fi=i=>i.name||(i.kind==="circle"?i.form==="hole"?"hole centre":"centre of the circle":yM[i.kind]);function bu(i){if(i.name)return{text:i.name[0].toUpperCase()+i.name.slice(1),note:i.plane?"A flat plane through the centre.":""};if(i.kind==="circle"){let t=2*i.r*Math.cos(Math.PI/i.sides);return{text:`${_M[i.form]}, ${ki(2*i.r)} across`,note:i.sides<24&&i.sides%2===0?`Drawn with ${i.sides} straight sides: ${ki(t)} between flats.`:""}}return i.kind==="edge"?{text:`Edge, ${ki(i.length)} long`,note:""}:{text:{corner:"Corner",face:"Flat face"}[i.kind]||"Point",note:""}}function Mu(i,t){let e=r=>({value:Kn(ce(t.point,i.point)),from:i.point,to:t.point,what:r}),n=null;if(i.side&&t.side&&i.axis===t.axis&&i.side!==t.side){let r=i.point.slice();r[i.axis]=t.point[i.axis],n={value:Math.abs(t.point[i.axis]-i.point[i.axis]),from:i.point,to:r,what:`Full ${["width","depth","height"][i.axis]}, ${i.side} to ${t.side}.`}}else if(i.kind==="face"&&t.kind==="face"){if(Math.abs(pe(i.normal,t.normal))<xo)return{angle:fm(pe(i.normal,t.normal)),text:`${(180-fm(pe(i.normal,t.normal))).toFixed(1)}\xB0`,note:"Angle between the two faces.",from:i.point,to:t.point};let o=pe(ce(t.point,i.point),i.normal);Math.abs(o)>.005&&(n={value:Math.abs(o),from:i.point,to:cs(i.point,i.normal,o),what:i.name||t.name?`From the ${Fi(i)} straight to the ${Fi(t)}.`:"Between the two faces, straight across."})}else if(i.kind==="face"||t.kind==="face"){let[r,o]=i.kind==="face"?[i,t]:[t,i],a=pe(ce(o.point,r.point),r.normal);Math.abs(a)>.005&&(n={value:Math.abs(a),from:o.point,to:cs(o.point,r.normal,-a),what:`From the ${Fi(o)} straight to the ${Fi(r)}.`})}else if(i.kind==="edge"||t.kind==="edge"){let[r,o]=i.kind==="edge"?[i,t]:[t,i];if(o.kind!=="edge"||Math.abs(pe(r.dir,o.dir))>=xo){let a=pe(ce(o.point,r.a),r.dir),c=cs(r.a,r.dir,a),l=Kn(ce(o.point,c));l>.005&&a>=-1e-6&&a<=r.length+1e-6&&(n={value:l,from:o.point,to:c,what:o.kind==="edge"?"Between the two edges, straight across.":`From the ${Fi(o)} straight to the edge.`})}}if(!n&&i.kind==="circle"&&t.kind==="circle"&&Math.abs(pe(i.normal,t.normal))>xo){let r=pe(ce(t.point,i.point),i.normal),o=cs(t.point,i.normal,-r),a=Kn(ce(o,i.point));Math.abs(r)>.005&&a>.005&&(n={value:a,from:i.point,to:o,what:`Between the two centres, seen along the holes. They end ${ki(Math.abs(r))} apart in depth.`})}n||(n=e(i.kind==="circle"&&t.kind==="circle"?"Between the two centres.":i.kind===t.kind&&!i.name&&!t.name?`Between the two ${Fi(i)}s.`:`From the ${Fi(i)} to the ${Fi(t)}.`));let s=ce(n.to,n.from).map(r=>Math.abs(r));return{...n,text:ki(n.value),note:n.what,axes:["X","Y","Z"].map((r,o)=>`${r} ${s[o].toFixed(2)}`)}}var pc=["x","y","z"],vM=Math.cos(Math.PI/6),bM=Math.cos(.5*Math.PI/180),MM=.02,nr=(i,t,e,n)=>{let s=i[e*3],r=i[e*3+1],o=i[e*3+2];for(let a=0;a<3;a++)n[a]=t[a]*s+t[4+a]*r+t[8+a]*o+t[12+a];return n},mc={left:[0,0,"Left"],right:[0,1,"Right"],front:[1,0,"Front"],back:[1,1,"Back"],bottom:[2,0,"Bottom"],top:[2,1,"Top"]},SM=["middle, left to right","middle, front to back","middle of the height"];function bm(i,t){let e=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0],s=[0,0,0],r=x=>{for(let m of i){let g=new Uint8Array(m.positions.length/3);for(let y of m.index)g[y]||(g[y]=1,x(nr(m.positions,m.matrix,y,s)))}};if(r(x=>{for(let m=0;m<3;m++)x[m]<e[m]&&(e[m]=x[m]),x[m]>n[m]&&(n[m]=x[m])}),!(n[0]>=e[0]))return null;let o=e.map((x,m)=>(x+n[m])/2);if(t==="centre")return{kind:"exact",point:o,name:"centre"};if(t.startsWith("mid-")){let x=pc.indexOf(t[4]);return{kind:"face",plane:!0,point:o,normal:pc.map((m,g)=>+(g===x)),name:SM[x]}}let[a,c,l]=mc[t],h=(c?n:e)[a],f=Math.max(.005,(n[a]-e[a])*1e-5),d=[1/0,1/0,1/0],u=[-1/0,-1/0,-1/0];r(x=>{if(Math.abs(x[a]-h)<=f)for(let m=0;m<3;m++)x[m]<d[m]&&(d[m]=x[m]),x[m]>u[m]&&(u[m]=x[m])});let p=d.map((x,m)=>(x+u[m])/2);return p[a]=h,{kind:"exact",side:t,axis:a,point:p,name:`${l.toLowerCase()}most point`.replace("frontmost","front").replace("backmost","back").replace("topmost","highest").replace("bottommost","lowest")}}var Mm=(i,t,e)=>(t[0]-i[0])*(e[1]-i[1])-(t[1]-i[1])*(e[0]-i[0]),ir=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]);function wM(i){let t=[...i].sort((n,s)=>n[0]-s[0]||n[1]-s[1]),e=n=>{let s=[];for(let r of n){for(;s.length>1&&Mm(s[s.length-2],s[s.length-1],r)<=0;)s.pop();s.push(r)}return s.pop(),s};return[...e(t),...e(t.reverse())]}function EM(i){let t=(o,a)=>({c:[(o[0]+a[0])/2,(o[1]+a[1])/2],r:ir(o,a)/2}),e=(o,a)=>ir(o.c,a)<=o.r*1.000000001+1e-9,n=(o,a,c)=>{let l=a[0]-o[0],h=a[1]-o[1],f=c[0]-o[0],d=c[1]-o[1],u=2*(l*d-h*f);if(Math.abs(u)<1e-12)return[t(o,a),t(o,c),t(a,c)].sort((m,g)=>g.r-m.r)[0];let p=(d*(l*l+h*h)-h*(f*f+d*d))/u,x=(l*(f*f+d*d)-f*(l*l+h*h))/u;return{c:[o[0]+p,o[1]+x],r:Math.hypot(p,x)}},s=i.map((o,a)=>[a*7919%1009,o]).sort((o,a)=>o[0]-a[0]).map(o=>o[1]),r={c:s[0],r:0};for(let o=1;o<s.length;o++)if(!e(r,s[o])){r={c:s[o],r:0};for(let a=0;a<o;a++)if(!e(r,s[a])){r=t(s[o],s[a]);for(let c=0;c<a;c++)e(r,s[c])||(r=n(s[o],s[a],s[c]))}}return r}var TM=(i,t,e)=>{let n=e[0]-t[0],s=e[1]-t[1],r=n*n+s*s,o=r?Math.max(0,Math.min(1,((i[0]-t[0])*n+(i[1]-t[1])*s)/r)):0;return Math.hypot(i[0]-t[0]-o*n,i[1]-t[1]-o*s)};function Su(i,t){let e=1/0,n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let o=t[s],a=t[r];e=Math.min(e,TM(i,o,a)),o[1]>i[1]!=a[1]>i[1]&&i[0]<(a[0]-o[0])*(i[1]-o[1])/(a[1]-o[1])+o[0]&&(n=!n)}return n?e:-e}function AM(i,t,e){let n=e[0]-t[0],s=e[1]-t[1],r=Math.min(n,s),o=Math.max(.002,Math.max(n,s)/2e4);if(!(r>0))return{c:t,r:0};let a=(f,d,u)=>{let p=Su([f,d],i);return{c:[f,d],s:u,d:p,most:p+u*Math.SQRT2}},c=a((t[0]+e[0])/2,(t[1]+e[1])/2,0),l=[],h=r/2;for(let f=t[0]+h;f<e[0]+h;f+=r)for(let d=t[1]+h;d<e[1]+h;d+=r)l.push(a(f,d,h));for(let f=0;l.length&&f<1500;f++){let d=0;for(let x=1;x<l.length;x++)l[x].most>l[d].most&&(d=x);let u=l[d];if(l[d]=l[l.length-1],l.pop(),u.d>c.d&&(c=u),u.most-c.d<=o)break;let p=u.s/2;for(let[x,m]of[[-p,-p],[p,-p],[-p,p],[p,p]]){let g=a(u.c[0]+x,u.c[1]+m,p);g.d>c.d&&(c=g),g.most-c.d>o&&l.push(g)}}return{c:c.c,r:Math.max(0,c.d)}}function CM(i){let t=[1/0,1/0],e=[-1/0,-1/0],n=0,s=0;i.forEach((h,f)=>{let d=i[(f+1)%i.length];n+=ir(h,d),s+=(h[0]*d[1]-d[0]*h[1])/2;for(let u=0;u<2;u++)t[u]=Math.min(t[u],h[u]),e[u]=Math.max(e[u],h[u])});let r=wM(i),o=0,a=1/0;for(let h=0;h<r.length;h++){let f=r[h],d=r[(h+1)%r.length],u=ir(f,d)||1,p=0;for(let x of r){let m=ir(f,x);m>o&&(o=m);let g=Math.abs(Mm(f,d,x))/u;g>p&&(p=g)}p<a&&(a=p)}let c=EM(r),l=AM(i,t,e);return{widest:o,narrowest:a,out:c,in:l,length:n,area:Math.abs(s),round:i.length>=8&&c.r-l.r<MM*c.r}}function RM(i,t,e){let{positions:n,index:s,matrix:r}=i,o=pc.indexOf(t),[a,c]=[0,1,2].filter(A=>A!==o),l=n.length/3,h=new Float64Array(l),f=1/0,d=-1/0;for(let A=0;A<l;A++){let v=r[o]*n[A*3]+r[4+o]*n[A*3+1]+r[8+o]*n[A*3+2]+r[12+o];h[A]=v,v<f&&(f=v),v>d&&(d=v)}let u=Math.min(.01,(d-f)/1e3);e=Math.max(f+u,Math.min(d-u,e));let p=new Map,x=new Map,m=[0,0,0],g=[0,0,0],y=(A,v)=>{A>v&&([A,v]=[v,A]);let E=A*l+v;if(!x.has(E)){nr(n,r,A,m),nr(n,r,v,g);let P=(e-h[A])/(h[v]-h[A]);x.set(E,[m[a]+P*(g[a]-m[a]),m[c]+P*(g[c]-m[c])])}return E};for(let A=0;A<s.length;A+=3){let v=s[A],E=s[A+1],P=s[A+2],I=h[v]>=e,N=h[E]>=e,k=h[P]>=e;if(I===N&&N===k)continue;let W=[];I!==N&&W.push(y(v,E)),N!==k&&W.push(y(E,P)),k!==I&&W.push(y(P,v));for(let[L,G]of[W,[W[1],W[0]]]){let X=p.get(L);X?X.push(G):p.set(L,[G])}}let w=[],b=new Set,T=0;for(let A of p.keys()){if(b.has(A))continue;let v=[A];b.add(A);for(let P=A;;){let I=p.get(P).find(N=>!b.has(N));if(I===void 0)break;b.add(I),v.push(I),P=I}if(v.length<3||!p.get(v[v.length-1]).includes(A)){T++;continue}let E=v.map(P=>x.get(P)).filter((P,I,N)=>ir(P,N[(I+1)%N.length])>1e-6);E.length>2&&w.push(E)}return{at:e,lo:f,hi:d,loops:w,broken:T}}function Sm(i,t){let e=pc.indexOf(t),n=[0,1,2].filter(p=>p!==e),s=RM(i,t,i.point[e]),r=n.map(p=>i.point[p]),o=null,a=1/0;for(let p of s.loops){let x=Math.abs(Su(r,p));x<a&&(a=x,o=p)}if(!o)return null;let c=s.loops.filter(p=>p!==o&&Su(o[0],p)>0).length%2===1,l=CM(o),h=([p,x])=>{let m=[0,0,0];return m[e]=s.at,m[n[0]]=p,m[n[1]]=x,m},f=c?l.in:l.out,d=l.round?fc(o.map(h))?.r??f.r:f.r,u=Array.from({length:72},(p,x)=>h([f.c[0]+f.r*Math.cos(x*Math.PI/36),f.c[1]+f.r*Math.sin(x*Math.PI/36)]));return{...l,axis:t,hole:c,main:2*d,at:s.at,above:s.at-s.lo,loop:o.map(h),ring:u,centre:h(f.c)}}function wm(i){let{positions:t,index:e,matrix:n}=i,s=[0,0,0],r=[0,0,0],o=[0,0,0];return(a,c)=>{nr(t,n,e[a*3],s),nr(t,n,e[a*3+1],r),nr(t,n,e[a*3+2],o);let l=r[0]-s[0],h=r[1]-s[1],f=r[2]-s[2],d=o[0]-s[0],u=o[1]-s[1],p=o[2]-s[2];return c[0]=h*p-f*u,c[1]=f*d-l*p,c[2]=l*u-h*d,Math.hypot(c[0],c[1],c[2])}}function Em(i,t=!!i.flat){let e=i.index,{start:n,list:s}=_o(i.positions,e),r=wm(i),o=new Uint8Array(e.length/3),a=[i.triangle],c=[0,0,0],l=[0,0,0],h=[0,0,0];o[i.triangle]=1;let f=0,d=r(i.triangle,c)||1;for(let u=0;u<a.length;u++){let p=a[u],x=r(p,l)||1;f+=x/2;for(let m=0;m<3;m++){let g=e[p*3+m],y=e[p*3+(m+1)%3];for(let w=n[g];w<n[g+1];w++){let b=s[w];if(o[b]||b===p||e[b*3]!==y&&e[b*3+1]!==y&&e[b*3+2]!==y)continue;let T=r(b,h),A=t?(h[0]*c[0]+h[1]*c[1]+h[2]*c[2])/(T*d):(h[0]*l[0]+h[1]*l[1]+h[2]*l[2])/(T*x);(T<1e-9||A>=(t?bM:vM))&&(o[b]=1,a.push(b))}}}return{area:f,flat:t,tris:Uint32Array.from(a)}}function Tm(i){let t=wm(i),e=[0,0,0],n=0;for(let s=0;s<i.index.length/3;s++)n+=t(s,e);return n/2}var yo=i=>`${i<100?i.toFixed(2):Math.round(i).toLocaleString("en")}\xA0mm\xB2`,Am=20,Cm=112,IM="http://www.w3.org/2000/svg",hs=(i,t)=>{let e=document.createElementNS(IM,i);for(let[n,s]of Object.entries(t))e.setAttribute(n,s);return e},Bi=_i()?"Tap":"Click",gc=class{constructor(t){this.ctx=t,this.on=!1,this.mode="distance",this.axis="z",this.list=[],this.past=[],this.sel=this.target=null,this.picking=!1,this.first=null,this.layer=_("div",{id:"measure",hidden:!0}),this.lines=hs("svg",{"aria-hidden":"true"}),this.layer.append(this.lines),this.panel=_("div",{id:"mpanel",role:"region","aria-label":"Measure",hidden:!0}),lt("#stageWrap").append(this.layer,this.panel)}toggle(t=!this.on){if(t!==this.on){if(this.on=t,t?this.ctx.before():this.reset(),document.body.classList.toggle("measuring",t),this.layer.hidden=this.panel.hidden=!t,this.show(),t){let e=this.ctx.view(),n=e.solids();n.length&&("autoCam"in e&&(e.autoCam=!1),this.ctx.stage.makeRoom(this.panel,n.reduce((s,r)=>s.union(r.box),n[0].box.clone())))}this.ctx.changed()}}reset(){this.list=[],this.past=[],this.first=this.sel=this.target=null,this.picking=!1,this.ctx.stage.lens=null,this.lensEl?.remove(),this.lensEl=null,this.rebuild()}clear(){this.reset(),this.show()}back(){this.picking?(this.picking=!1,this.show()):this.first?this.undo():this.list.length?this.wipe():this.toggle(!1)}at(t,e,n=!0){let s=this.ctx.stage,r=s.host.getBoundingClientRect(),o=this.ctx.view(),a=(f,d)=>{let u=o?.pickPoint({x:f/r.width*2-1,y:1-d/r.height*2});return u&&{hit:u,s:vm(u,{project:p=>s.project(p),tap:[t-r.left,e-r.top],ray:s.ray(t-r.left,e-r.top)})}},c=performance.now(),l=a(t-r.left,e-r.top),h=Math.min(8,Math.floor(150/(performance.now()-c+.1)));if(n&&(!l||l.s.kind==="point"||l.s.kind==="face"))for(let f=0;f<h;f++){let d=[0,4,2,6,1,5,3,7][f]*Math.PI/4,u=a(t-r.left+16*Math.cos(d),e-r.top+16*Math.sin(d));if(u&&(!l||u.hit.distance<l.hit.distance-.5)&&u.s.kind==="circle"){l=u;break}}return l&&{...l.s,plate:l.hit.plate}}raw(t,e){let n=this.ctx.stage,s=n.host.getBoundingClientRect();return this.ctx.view()?.pickPoint({x:(t-s.left)/s.width*2-1,y:1-(e-s.top)/s.height*2})}tap(t,e){this.tapped=performance.now();let n=this.raw(t,e),s=this.mode==="distance"?this.at(t,e):n;if(!s){this.show(`Nothing there: ${Bi.toLowerCase()} on the model.`);return}if(n&&(this.target=n.object),this.mode==="distance"){this.add(s);return}let r=this.mode==="across"?this.cut(n):this.area(n);if(!r){this.show("The surface is not closed there, so there is no outline to size.");return}let o=this.mode==="area"&&this.list.find(a=>a.type==="area"&&a.hit.object===n.object&&a.tris.includes(n.triangle));this.save(),this.list=o?this.list.filter(a=>a!==o):[...this.list,r].slice(-Am),this.sel=null,this.rebuild(),this.show()}add(t){if(this.first&&Math.hypot(...t.point.map((e,n)=>e-this.first.point[n]))<1e-6){this.show("That is the same place: pick another one.");return}if(this.save(),this.sel=null,!this.first)this.first=t;else if(t.plate!==this.first.plate){this.first=t,this.rebuild(),this.show("Those are on two plates: measure on one plate.");return}else this.list=[...this.list,{type:"distance",a:this.first,b:t,res:Mu(this.first,t)}].slice(-Am),this.first=null,this.picking=!1;this.rebuild(),this.show()}cut(t,e=this.axis){let n=Sm(t,e);if(!n)return null;let s={x:"from the left",y:"from the front",z:"up"}[e],r=ki(n.main);return{type:"across",axis:e,hit:t,a:{kind:"point",point:t.point,plate:t.plate},cut:n,res:{text:n.round?`${n.hole?"Round opening":"Circle"}, ${r} across`:`${r} ${n.hole?"opening":"across"}`,short:r,note:`${n.round?"Cut":n.hole?"The largest circle that fits inside, cut":"The smallest circle around it, cut"} ${ki(n.above)} ${s}.`,axes:[...n.round?[]:[n.hole?`Circle around ${(2*n.out.r).toFixed(2)}`:`Circle inside ${(2*n.in.r).toFixed(2)}`,`Widest ${n.widest.toFixed(2)}`,`Narrowest ${n.narrowest.toFixed(2)}`],`All round ${n.length.toFixed(1)}`,`Area ${yo(n.area)}`]}}}area(t){let e=Em(t,_m(t));return{type:"area",hit:t,a:{kind:"point",point:t.point,plate:t.plate},tris:e.tris,value:e.area,res:{text:`${e.flat?"Flat face":"Curved surface"}, ${yo(e.area)}`,short:yo(e.area),note:`Whole surface of this object: ${yo(Tm(t))}.`}}}hover(t,e){let n=this.mode==="distance"&&this.at(t,e,!1);return n&&n.kind!=="point"?bu(n).text:null}save(){this.key=this.ctx.view().poseKey,this.past.push({first:this.first,list:this.list.map(({type:t,a:e,b:n,res:s,axis:r,hit:o,cut:a,tris:c,value:l})=>({type:t,a:e,b:n,res:s,axis:r,hit:o,cut:a,tris:c,value:l}))}),this.past=this.past.slice(-50)}undo(){let t=this.past.pop();t&&(this.first=t.first,this.list=t.list,this.sel=null,this.first&&this.mode!=="distance"&&(this.mode="distance"),this.rebuild(),this.show())}remove(t){this.save(),this.list=this.list.filter(e=>e!==t),this.sel=null,this.rebuild(),this.show()}wipe(){this.save(),this.list=[],this.first=this.sel=null,this.rebuild(),this.show()}setMode(t){this.mode=t,this.first=this.sel=null,this.picking=!1,this.rebuild(),this.show()}setAxis(t){this.axis=t;let e=this.shown();if(e){let n=this.cut(e.hit,t);if(!n){this.show("No closed outline that way.");return}this.save(),this.list=this.list.map(s=>s===e?n:s),this.sel=null,this.rebuild()}this.show()}scope(){let t=this.ctx.view().solids(),e=t.filter(n=>n.mesh===this.target);return e.length?e:new Set(t.map(n=>n.plate)).size===1?t:null}exact(t){let e=this.scope();if(!e){this.show(`${Bi} the object first: there are several plates.`);return}let n=bm(e,t);n&&this.add({...n,plate:this.target?e[0].mesh.userData.plate:this.first?.plate??e[0].mesh.userData.plate})}shown(){let t=this.list.filter(e=>e.type===this.mode);return this.sel&&this.list.includes(this.sel)?this.sel:t[t.length-1]}show(t=""){if(!this.on){this.panel.replaceChildren();return}let e=this.shown(),n=this.first&&bu(this.first),s=this.mode==="area"&&!this.sel?this.list.filter(u=>u.type==="area"):[],r={distance:[`${Bi} two points`,"Corners, edges and round holes are found for you."],across:[`${Bi} where to measure across`,"Cuts the model there and sizes its outline, round or not."],area:[`${Bi} a face`,`${Bi} more faces to add them up.`]}[this.mode],o=n?n.text:s.length>1?`${s.length} faces, ${yo(s.reduce((u,p)=>u+p.value,0))} together`:e?e.res.text:r[0],a=t||(n?[n.note,`${Bi} a second point.`].filter(Boolean).join(" "):s.length>1?`Last one: ${e.res.short}. ${Bi} a face again to leave it out.`:e?e.res.note:r[1]),c=_("div",{class:"msay",role:"status"},_("b",{},o),_("span",{class:t?"warnc":"muted"},a)),l=!n&&!t&&s.length<2&&e?.res.axes?_("div",{class:"maxes"},e.res.axes.map(u=>_("span",{},u))):null,h=(u,p,x={})=>_("button",{class:"btn small",type:"button",onclick:p,...x},u),f=(u,p,x,m)=>_("div",{class:"seg",role:"group","aria-label":u},p.map(([g,y,w])=>_("button",{type:"button","aria-pressed":String(x===g),"data-m":g,...w?le(w):{},onclick:()=>m(g)},y))),d=h("Undo",()=>this.undo(),{disabled:!this.past.length,"data-m":"undo"});this.panel.replaceChildren(_("div",{class:"mtop"},c,_("button",{class:"icon-b",type:"button",...le("Stop measuring","Esc"),onclick:()=>this.toggle(!1)},Ct("close"))),...l?[l]:[],...this.picking?[this.picker(h,d)]:[f("What to measure",[["distance","Distance"],["across","Across"],["area","Area"]],this.mode,u=>this.setMode(u)),_("div",{class:"mbtns"},this.mode==="distance"?h("Exact point",()=>{this.picking=!0,this.show()},{"data-m":"exact"}):null,this.mode==="across"?f("Cut across",[["x","X","Cut across the width"],["y","Y","Cut across the depth"],["z","Z","Cut level, as printed"]],e?.axis||this.axis,u=>this.setAxis(u)):null,d,this.sel?h("Remove",()=>this.remove(this.sel)):this.first||this.list.length?h("Clear",()=>this.wipe()):null)])}picker(t,e){let n=(s,r,o,a)=>[_("span",{class:"muted"},s),...[[o,mc[o][2]],[`mid-${s.toLowerCase()}`,"Middle",r],[a,mc[a][2]]].map(([c,l,h])=>t(l,()=>this.exact(c),{"data-m":c,...h?le(h):{}}))];return _("div",{class:"mpick"},...n("X","Middle, left to right","left","right"),...n("Y","Middle, front to back","front","back"),...n("Z","Middle of the height","bottom","top"),_("div",{class:"mbtns"},t("Centre",()=>this.exact("centre"),{"data-m":"centre"}),e,t("Done",()=>{this.picking=!1,this.show()})))}rebuild(){for(let e of[...this.layer.children])e!==this.lines&&e!==this.lensEl&&e.remove();this.lines.replaceChildren(),this.marks=[];for(let e of this.fills||[])co(e);this.fills=this.list.filter(e=>e.type==="area").map(e=>this.fill(e));let t=[...this.list.flatMap(e=>e.b?[[e,"a"],[e,"b"]]:[[e,"a"]]),...this.first?[[this,"first"]]:[]];for(let[e,n]of t){let s=_("div",{class:"mpoint","data-kind":e[n].kind});this.layer.append(s),this.bindDrag(s,e,n);let r=e[n].ring?hs("path",{class:"mring"}):e[n].kind==="edge"?hs("path",{class:"mring"}):null;r&&this.lines.append(r),this.marks.push({e:s,m:e,k:n,ring:r})}for(let e of this.list)e.line=hs("path",{class:"mline"}),this.lines.append(e.line),e.cut&&(e.loop=hs("path",{class:"mring"}),this.lines.append(e.loop),e.line.setAttribute("class","mtail")),e.label=_("button",{class:"mlabel",type:"button","aria-pressed":String(e===this.sel),onclick:()=>{performance.now()-(this.tapped||0)<400||(this.sel=this.sel===e?null:e,this.sel&&(this.mode=e.type),this.first=null,this.picking=!1,this.rebuild(),this.show())}},e.res.short||e.res.text),this.layer.append(e.label);this.ctx.stage.request()}fill(t){let e=t.hit.index,n=new Uint32Array(t.tris.length*3);return t.tris.forEach((s,r)=>{for(let o=0;o<3;o++)n[r*3+o]=e[s*3+o]}),Bl(t.hit.object,n,zl(ae("measured",15777866)))}draw(){if(!this.on)return;if((this.first||this.list.length||this.past.length)&&this.key!==this.ctx.view()?.poseKey){this.clear();return}let t=this.ctx.stage,e=a=>t.project(a),n=(a,c)=>{a.style.visibility=c?"":"hidden",c&&(a.style.transform=`translate(${c[0].toFixed(1)}px, ${c[1].toFixed(1)}px)`)},s=(a,c)=>{let l=a.map(e);return l.every(Boolean)?"M"+l.map(h=>`${h[0].toFixed(1)} ${h[1].toFixed(1)}`).join("L")+(c?"Z":""):""};for(let{e:a,m:c,k:l,ring:h}of this.marks||[])n(a,e(c[l].point)),h&&h.setAttribute("d",c[l].ring?s(c[l].ring,!0):s([c[l].a,c[l].b]));let r=t.host.clientWidth,o=t.host.clientHeight;for(let a of this.list){if(a.type!=="distance"){a.cut&&(a.loop.setAttribute("d",s(a.cut.loop,!0)),a.line.setAttribute("d",a.cut.round?"":s(a.cut.ring,!0)));let x=e(a.cut?a.cut.centre:a.a.point);n(a.label,x&&[Math.max(48,Math.min(r-48,x[0])),Math.max(16,Math.min(o-16,x[1]-(a.cut?0:42)))]);continue}let c=e(a.res.from),l=e(a.res.to),h=e(a.a.point),f=e(a.b.point),d=(x,m)=>x&&m&&Math.hypot(x[0]-m[0],x[1]-m[1])>2?`M${x[0].toFixed(1)} ${x[1].toFixed(1)}L${m[0].toFixed(1)} ${m[1].toFixed(1)}`:"";a.line.setAttribute("d",c&&l?`M${c[0].toFixed(1)} ${c[1].toFixed(1)}L${l[0].toFixed(1)} ${l[1].toFixed(1)}`:""),a.tail||(a.tail=hs("path",{class:"mtail"})),a.tail.isConnected||this.lines.append(a.tail);let u=[h,f].filter(Boolean),p=u.filter(x=>c&&l&&Math.min(Math.hypot(x[0]-c[0],x[1]-c[1]),Math.hypot(x[0]-l[0],x[1]-l[1]))>2);a.tail.setAttribute("d",p.map(x=>d(x,l)).join("")),n(a.label,c&&l?[Math.max(40,Math.min(r-40,(c[0]+l[0])/2)),Math.max(16,Math.min(o-16,(c[1]+l[1])/2))]:null)}}bindDrag(t,e,n){let s=null,r=null,o=0,a=!1,c=0,l=0,h=()=>{if(o=0,!r)return;let d=e.type&&e.type!=="distance"&&this.raw(...r);if(d&&d.plate===e.a.plate){let p=e.type==="across"?this.cut(d,e.axis):this.area(d);if(p){if(Object.assign(e,p),e.label.textContent=e.res.short,e.type==="area"){let x=this.list.filter(m=>m.type==="area").indexOf(e);co(this.fills[x]),this.fills[x]=this.fill(e)}this.show()}}let u=!e.type||e.type==="distance"?this.at(...r):null;if(u&&u.plate===e[n].plate){e[n]=u,e!==this&&(e.res=Mu(e.a,e.b),e.label.textContent=e.res.text);let p=this.marks.find(m=>m.e===t),x=u.ring||u.kind==="edge";x&&!p.ring?(p.ring=hs("path",{class:"mring"}),this.lines.append(p.ring)):!x&&p.ring&&(p.ring.remove(),p.ring=null),this.show()}this.ctx.stage.request()};t.addEventListener("pointerdown",d=>{d.preventDefault(),d.stopPropagation(),s=d.pointerId,t.setPointerCapture(s),a=!1,c=d.clientX,l=d.clientY}),t.addEventListener("pointermove",d=>{d.pointerId!==s||!a&&Math.hypot(d.clientX-c,d.clientY-l)<5||(a||this.save(),a=!0,r=[d.clientX,d.clientY],d.pointerType!=="mouse"&&this.lens(d.clientX,d.clientY),o||(o=requestAnimationFrame(h)))});let f=d=>{d.pointerId===s&&(s=null,this.lens(null),!a&&d.type==="pointerup"&&this.tap(d.clientX,d.clientY))};t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f)}lens(t,e){let n=this.ctx.stage;if(t==null){n.lens=null,this.lensEl?.remove(),this.lensEl=null,n.request();return}let s=n.host.getBoundingClientRect(),r=t-s.left>s.width/2?8:s.width-Cm-8;this.lensEl||(this.lensEl=_("div",{class:"mlens","aria-hidden":"true"}),this.layer.append(this.lensEl)),this.lensEl.style.transform=`translate(${r}px, 8px)`,n.lens={x:t-s.left,y:e-s.top,left:r,top:8,size:Cm,zoom:3}}paint(t,e){if(!this.on)return;let n=getComputedStyle(this.panel),s=n.color,r=n.backgroundColor,o=a=>this.ctx.stage.project(a)?.map(c=>c*e);t.strokeStyle=s,t.lineWidth=2*e,t.font=`500 ${13*e}px ${n.fontFamily}`,t.textAlign="center",t.textBaseline="middle";for(let a of this.list){let c=a.type==="distance",l=(c?[a.res.from,a.res.to]:a.cut?a.cut.loop:[a.a.point]).map(o);if(!l.every(Boolean))continue;t.beginPath(),l.forEach((x,m)=>m?t.lineTo(...x):t.moveTo(...x)),a.cut&&t.closePath(),t.stroke();let h=c?l[0].map((x,m)=>(x+l[1][m])/2):o(a.cut?a.cut.centre:a.a.point),f=a.res.short||a.res.text;if(!h)continue;let[d,u]=h,p=t.measureText(f).width+12*e;t.fillStyle=r,t.fillRect(d-p/2,u-11*e,p,22*e),t.fillStyle=s,t.fillText(f,d,u)}}};var vo=45,bo=.8,Im=4,PM=.5,LM=10,DM=1e6,Cu=.3,NM=.05,UM=.5,Pm=2e4,OM=i=>i*Math.PI/180,Eu=class{constructor(t,e){let n=e.length/3,s=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let u=0;u<t.length;u++){let p=u%3;t[u]<s[p]&&(s[p]=t[u]),t[u]>r[p]&&(r[p]=t[u])}let o=s.map((u,p)=>1023/(3*(r[p]-u)||1)),a=u=>(u=(u|u<<16)&50331903,u=(u|u<<8)&50393103,u=(u|u<<4)&51130563,(u|u<<2)&153391689),c=new Uint32Array(n);for(let u=0;u<n;u++){let p=0;for(let x=0;x<3;x++)p|=a(Math.min(1023,Math.max(0,(t[e[u*3]*3+x]+t[e[u*3+1]*3+x]+t[e[u*3+2]*3+x]-3*s[x])*o[x]))|0)<<x;c[u]=p}let l=new Uint32Array(n),h=new Uint32Array(n);for(let u=0;u<n;u++)l[u]=u;for(let u=0;u<30;u+=10){let p=new Uint32Array(1025);for(let x=0;x<n;x++)p[(c[x]>>>u&1023)+1]++;for(let x=0;x<1024;x++)p[x+1]+=p[x];for(let x=0;x<n;x++)h[p[c[l[x]]>>>u&1023]++]=l[x];[l,h]=[h,l]}let f=1;for(;f*4<n;)f*=2;let d=new Float32Array(f*12);for(let u=f*2-1;u>0;u--){let p=u*6;for(let x=0;x<3;x++)d[p+x]=1/0,d[p+3+x]=-1/0;if(u>=f)for(let x=(u-f)*4,m=Math.min(n,x+4);x<m;x++)for(let g=0;g<3;g++)for(let y=0;y<3;y++){let w=t[e[l[x]*3+g]*3+y];w<d[p+y]&&(d[p+y]=w),w>d[p+3+y]&&(d[p+3+y]=w)}else for(let x=0;x<3;x++)d[p+x]=Math.min(d[2*p+x],d[2*p+6+x]),d[p+3+x]=Math.max(d[2*p+3+x],d[2*p+9+x])}Object.assign(this,{P:t,idx:e,n,order:l,leaves:f,box:d,stack:new Int32Array(64),t:0})}cast(t,e,n,s,r,o,a,c=-1){let{P:l,idx:h,n:f,order:d,leaves:u,box:p,stack:x}=this,m=1e-4,g=Math.min(t,t+s*a)-m,y=Math.max(t,t+s*a)+m,w=Math.min(e,e+r*a)-m,b=Math.max(e,e+r*a)+m,T=Math.min(n,n+o*a)-m,A=Math.max(n,n+o*a)+m,v=0,E=-1;for(x[v++]=1,this.t=a;v;){let P=x[--v],I=P*6;if(!(p[I]>y||p[I+3]<g||p[I+1]>b||p[I+4]<w||p[I+2]>A||p[I+5]<T)){if(P<u){x[v++]=2*P,x[v++]=2*P+1;continue}for(let N=(P-u)*4,k=Math.min(f,N+4);N<k;N++){let W=d[N];if(W===c)continue;let L=h[W*3]*3,G=h[W*3+1]*3,X=h[W*3+2]*3,V=l[G]-l[L],et=l[G+1]-l[L+1],q=l[G+2]-l[L+2],tt=l[X]-l[L],nt=l[X+1]-l[L+1],bt=l[X+2]-l[L+2],Ot=r*bt-o*nt,j=o*tt-s*bt,mt=s*nt-r*tt,vt=V*Ot+et*j+q*mt;if(Math.abs(vt)<1e-14)continue;let Rt=t-l[L],gt=e-l[L+1],Ft=n-l[L+2],ge=(Rt*Ot+gt*j+Ft*mt)/vt;if(ge<-1e-6||ge>1+1e-6)continue;let Pt=gt*q-Ft*et,ee=Ft*V-Rt*q,se=Rt*et-gt*V,$t=(s*Pt+r*ee+o*se)/vt;if($t<-1e-6||ge+$t>1+1e-6)continue;let we=(tt*Pt+nt*ee+bt*se)/vt;we>.001&&we<this.t&&(this.t=we,E=W)}}}return E}},Tu=class{constructor(t){let e=t.positions,n=t.matrix,s=this.P=new Float32Array(e.length),r=this.idx=t.index;for(let a=0;a<e.length;a+=3)for(let c=0;c<3;c++)s[a+c]=n[c]*e[a]+n[4+c]*e[a+1]+n[8+c]*e[a+2];this.n=r.length/3,this.top=_o(e,r),this.results=new Map,this.nrm=[0,0,0];let o=0;for(let a=0;a<r.length;a+=3){let c=r[a]*3,l=r[a+1]*3,h=r[a+2]*3;o+=s[c]*(s[l+1]*s[h+2]-s[l+2]*s[h+1])-s[c+1]*(s[l]*s[h+2]-s[l+2]*s[h])+s[c+2]*(s[l]*s[h+1]-s[l+1]*s[h])}this.out=o<0?-1:1,this.lo=[1/0,1/0,1/0],this.hi=[-1/0,-1/0,-1/0];for(let a=0;a<s.length;a++){let c=a%3;s[a]<this.lo[c]&&(this.lo[c]=s[a]),s[a]>this.hi[c]&&(this.hi[c]=s[a])}}get tree(){return this.tree_||(this.tree_=new Eu(this.P,this.idx))}face(t){let{P:e,idx:n,nrm:s}=this,r=n[t*3]*3,o=n[t*3+1]*3,a=n[t*3+2]*3,c=e[o]-e[r],l=e[o+1]-e[r+1],h=e[o+2]-e[r+2],f=e[a]-e[r],d=e[a+1]-e[r+1],u=e[a+2]-e[r+2],p=l*u-h*d,x=h*f-c*u,m=c*d-l*f,g=Math.sqrt(p*p+x*x+m*m),y=this.out/(g||1);return s[0]=p*y,s[1]=x*y,s[2]=m*y,g/2}zOf(t,e){return this.P[this.idx[t*3+e]*3+2]}high(t){return Math.max(this.zOf(t,0),this.zOf(t,1),this.zOf(t,2))}across(t,e,n){let{start:s,list:r}=this.top,o=this.idx;for(let a=s[e];a<s[e+1];a++){let c=r[a]*3;if(r[a]!==t&&(o[c]===n||o[c+1]===n||o[c+2]===n))return r[a]}return-1}*spots(t,e){let{P:n,idx:s}=this,r=s[t*3]*3,o=s[t*3+1]*3,a=s[t*3+2]*3;for(let c=0;c<e;c++)for(let l=0;l<e-c;l++)for(let h=0;h<(l<e-c-1?2:1);h++){let f=(c+(h?2:1)/3)/e,d=(l+(h?2:1)/3)/e,u=1-f-d;yield[n[r]*u+n[o]*f+n[a]*d,n[r+1]*u+n[o+1]*f+n[a+1]*d,n[r+2]*u+n[o+2]*f+n[a+2]*d]}}groups(t,e=null){let n=new Int32Array(this.n),s=Int32Array.from(t,(l,h)=>h),r=this.idx,o=[];t.forEach((l,h)=>{n[l]=h+1});let a=l=>{for(;s[l]!==l;)s[l]=s[s[l]],l=s[l];return l};t.forEach((l,h)=>{for(let f=0;f<3;f++){let d=r[l*3+f],u=r[l*3+(f+1)%3],p=this.across(l,d,u);p>=0&&n[p]?s[a(h)]=a(n[p]-1):o.push([h,d,u,p])}e&&n[e[h]]&&(s[a(h)]=a(n[e[h]]-1))});let c=new Map;t.forEach((l,h)=>{let f=a(h);c.has(f)||c.set(f,{tris:[],rim:[]}),c.get(f).tris.push(l)});for(let[l,h,f,d]of o)c.get(a(l)).rim.push([h,f,d]);return[...c.values()]}describe(t){let e=0,n=[0,0,0],s=[0,0,0],{P:r,idx:o}=this,a=(d,u)=>(r[o[d*3]*3+u]+r[o[d*3+1]*3+u]+r[o[d*3+2]*3+u])/3;for(let d of t.tris){let u=this.face(d);e+=u;for(let p=0;p<3;p++)n[p]+=a(d,p)*u,s[p]+=this.nrm[p]*u}for(let d=0;d<3;d++)n[d]/=e||1,s[d]/=e||1;let c=1/0,l=n,h=0,f=t.tris[0];for(let d of t.tris){let u=[a(d,0),a(d,1),a(d,2)],p=Math.hypot(u[0]-n[0],u[1]-n[1],u[2]-n[2]);p<c&&(c=p,l=u,f=d);for(let x=0;x<3;x++){let m=o[d*3+x]*3;h=Math.max(h,Math.hypot(r[m]-n[0],r[m+1]-n[1],r[m+2]-n[2]))}}if(Math.hypot(...s)<.3){this.face(f);for(let d=0;d<3;d++)s[d]=this.nrm[d]}return{tris:Uint32Array.from(t.tris),area:e,at:l,normal:s,r:h}}width(t,e){let n=0;for(let[s,r]of t.rim)n+=Math.hypot(this.P[s*3]-this.P[r*3],this.P[s*3+1]-this.P[r*3+1],this.P[s*3+2]-this.P[r*3+2]);return n?2*e/n:1/0}bridged(t,e){let{P:n,idx:s}=this,r=[];if(t.rim.length>2e4)return!1;for(let[f,d,u]of t.rim){let p=!1;if(u>=0){let x=[0,1,2].map(A=>s[u*3+A]).find(A=>A!==f&&A!==d),m=f*3,g=d*3,y=x*3,w=[n[g]-n[m],n[g+1]-n[m+1],n[g+2]-n[m+2]],b=[n[y]-n[m],n[y+1]-n[m+1],n[y+2]-n[m+2]],T=w[0]**2+w[1]**2+w[2]**2||1;p=b[2]-w[2]*(w[0]*b[0]+w[1]*b[1]+w[2]*b[2])/T<-.001||this.high(u)<=e+Cu}r.push([n[f*3],n[f*3+1],n[d*3],n[d*3+1],p])}if(r.filter(f=>f[4]).length<2)return!1;let o=0,a=t.tris.map(f=>o+=this.face(f)),c=120,l=0,h=0;for(let f=0;f<c;f++){for(;h<a.length-1&&a[h]<(f+.5)/c*o;)h++;let d=(f+1)*.7548777%1,u=(f+1)*.5698403%1;d+u>1&&(d=1-d,u=1-u);let p=s[t.tris[h]*3]*3,x=s[t.tris[h]*3+1]*3,m=s[t.tris[h]*3+2]*3,g=n[p]+d*(n[x]-n[p])+u*(n[m]-n[p]),y=n[p+1]+d*(n[x+1]-n[p+1])+u*(n[m+1]-n[p+1]);for(let w=0;w<8;w++){let b=Math.cos(w*Math.PI/8+.001),T=Math.sin(w*Math.PI/8+.001),A=1/0,v=1/0,E=!1,P=!1;for(let[I,N,k,W,L]of r){let G=k-I,X=W-N,V=G*T-X*b;if(Math.abs(V)<1e-12)continue;let et=((g-I)*T-(y-N)*b)/V;if(et<0||et>1)continue;let q=((g-I)*X-(y-N)*G)/V;q>=0?q<A&&(A=q,E=L):-q<v&&(v=-q,P=L)}if(E&&P&&A+v<=LM){l++;break}}}return l>=.9*c}};function*Rm(i,t,e,n){let s=-Math.sin(OM(Math.min(89,t+UM))),r=[],o=new Map,a=0;for(let h=0;h<i.n;h++){h%Pm===0&&(yield);let f=i.face(h),d=i.nrm[2];if(d>=s||!f)continue;let u=i.high(h);if(d<-.99&&u<e+NM&&(a+=f),!(u<=e+Cu)){{let p=0,x=0;for(let m of i.spots(h,f>100?8:f>4?3:1))x++,n(m,h)&&p++;if(p>=.95*x)continue;p&&o.set(h,1-p/x)}r.push(h)}}yield;let c=[],l=0;for(let h of i.groups(r)){let f=i.describe(h);for(let d of h.tris)o.has(d)&&(f.area-=i.face(d)*(1-o.get(d)));f.area<Im||i.width(h,f.area)<PM||(yield,i.bridged(h,e)?l++:c.push(f))}return{areas:c,bridges:l,contact:a}}function*FM(i,t){let e=[],n=[],s=i.tree;yield;for(let r=0;r<i.n;r++){r%2e3===0&&(yield);let o=i.face(r),[a,c,l]=i.nrm;if(!o||Math.abs(l)>.7)continue;let h=0,f=0,d=-1;for(let u of i.spots(r,o<1?1:o<16?2:4)){f++;let p=s.cast(u[0],u[1],u[2],-a,-c,-l,t-.02,r);p<0||(i.face(p),i.nrm[0]*a+i.nrm[1]*c+i.nrm[2]*l<-.9&&(h++,d=p))}h>=.5*f&&(e.push(r),n.push(d))}return yield,i.groups(e,n).map(r=>i.describe(r)).filter(r=>r.area>=Im)}function*kM(i){let t=[];for(let e=0;e<i.n;e++){e%Pm===0&&(yield);for(let n=0;n<3;n++){let s=i.idx[e*3+n],r=i.idx[e*3+(n+1)%3];s!==r&&i.across(e,s,r)<0&&t.push(s,r)}}return Uint32Array.from(t)}var Au=new WeakMap;function Lm(){Au=new WeakMap}function BM(i){let t=Au.get(i.index);t||Au.set(i.index,t=new Map);let e=[0,1,2,4,5,6,8,9,10].map(n=>i.matrix[n].toFixed(6)).join();return t.has(e)||t.set(e,new Tu(i)),t.get(e)}function*wu(i,t,e){return i.results.has(t)||i.results.set(t,yield*e()),i.results.get(t)}function*Dm(i,{angle:t=vo,thin:e=bo}={}){let n={overhangs:[],thin:[],bridges:0,open:[],openCount:0,shared:0,contact:0,low:[],unchecked:0},s=[],r=new Map;for(let a of i){if(a.index.length/3>DM){n.unchecked++;continue}let c=BM(a),l=[a.matrix[12],a.matrix[13],a.matrix[14]];s.push({e:a,s:c,at:l,lo:c.lo.map((h,f)=>h+l[f]),hi:c.hi.map((h,f)=>h+l[f])}),r.set(a.plate,Math.min(r.get(a.plate)??1/0,c.lo[2]+l[2])),yield}let o=(a,c)=>c.map(l=>({...l,item:a.e.id,at:l.at.map((h,f)=>h+a.at[f])}));for(let a of s){let{s:c,at:l,e:h}=a,f=r.get(h.plate)-l[2],d=s.filter(g=>g!==a&&g.e.plate===h.plate&&g.lo[2]<a.hi[2]&&g.lo[0]<a.hi[0]&&g.hi[0]>a.lo[0]&&g.lo[1]<a.hi[1]&&g.hi[1]>a.lo[1]),u=(g,y,w,b)=>{let T=g.tree.cast(w[0]+y[0],w[1]+y[1],w[2]+y[2]+.05,0,0,-1,.35,b);return T>=0&&(g.face(T),g.nrm[2]>.1)},p=(g,y)=>u(c,[0,0,0],g,y),x=(g,y)=>p(g,y)||d.some(w=>u(w.s,l.map((b,T)=>b-w.at[T]),g,-1)),m=d.length?yield*Rm(c,t,f,x):yield*wu(c,`u${t}|${f.toFixed(3)}`,()=>Rm(c,t,f,p));if(n.overhangs.push(...o(a,m.areas)),n.bridges+=m.bridges,n.contact+=m.contact,m.contact<Math.min(20,.02*(a.hi[0]-a.lo[0])*(a.hi[1]-a.lo[1]))&&a.lo[2]<r.get(h.plate)+Cu&&n.low.push(h.id),n.thin.push(...o(a,yield*wu(c,`thin${e}`,()=>FM(c,e)))),h.open!==0){let g=yield*wu(c,"open",()=>kM(c));g.length&&(n.open.push({item:h.id,edges:g,at:[...c.P.subarray(g[0]*3,g[0]*3+3)].map((y,w)=>y+l[w])}),n.openCount+=g.length/2)}n.shared+=h.over||0}for(let a of["overhangs","thin"])n[a].sort((c,l)=>l.area-c.area);return n}function Nm(i){let t=Math.hypot(...i),[e,n,s]=i.map(l=>l/t),r=-s;if(r>1-1e-12)return[1,0,0,0,1,0,0,0,1];if(r<-1+1e-12)return[1,0,0,0,-1,0,0,0,-1];let o=-n,a=e,c=1/(1+r);return[r+o*o*c,o*a*c,-a,o*a*c,r+a*a*c,o,a,-o,r]}var zM=12,HM=_i()?"Tap":"Click",zi=(i,t,e=t+"s")=>`${i.toLocaleString("en")} ${i===1?t:e}`,Ru=i=>`${Math.round(i).toLocaleString("en")}\xA0mm\xB2`,xc=class{constructor(t){this.ctx=t,this.on=this.turning=!1,this.angle=vo,this.wall=bo,this.marks=[],this.run=0,this.at={},this.label=_("div",{class:"mlabel",id:"clabel",hidden:!0}),this.rows=_("div",{class:"crows"}),this.panel=_("div",{id:"cpanel",role:"region","aria-label":"Print check",hidden:!0}),lt("#stageWrap").append(this.label,this.panel)}toggle(t=!this.on){t!==this.on&&(this.on=t,this.turning=!1,document.body.classList.toggle("checking",t),this.panel.hidden=!t,t?(this.ctx.before(),this.build(),this.start(!0)):(this.run++,this.res=null,this.clear(),Lm(),this.panel.replaceChildren()),this.ctx.changed())}back(){this.turning?this.setTurning(!1):this.toggle(!1)}build(){let t=0,e=()=>{clearTimeout(t),t=setTimeout(()=>this.on&&this.start(),150)};this.panel.replaceChildren(_("div",{class:"chead"},_("b",{},"Print check"),_("button",{class:"icon-b",type:"button",...le("Close Print check","Esc"),onclick:()=>this.toggle(!1)},Ct("close"))),this.rows,this.foot=_("div",{class:"cfoot"}),_("details",{},_("summary",{},"Limits, and what is not checked"),as({label:"Mark undersides leaning over",min:20,max:85,step:1,value:this.angle,unit:"\xB0",exact:!0,oninput:n=>{this.angle=n,e()}}),as({label:"Mark walls thinner than",min:.2,max:5,step:.1,digits:1,value:this.wall,unit:"mm",exact:!0,oninput:n=>{this.wall=n,e()}}),_("p",{class:"muted small"},"0\xB0 is upright, 90\xB0 is a flat ceiling. Most printers manage 45\xB0. A wall needs about two lines: 0.8 mm for a 0.4 mm nozzle. Bridges up to 10 mm held on both sides, and tops of small holes, are not marked. Not checked: strength, warping, supports already in the file, very small details. Your slicer has the last word."))),this.setTurning(!1)}async start(t=!1){let e=++this.run,n=this.ctx.view();if(this.key=n.poseKey,this.at={},this.label.hidden=!0,this.area=null,(t||!this.res)&&this.rows.replaceChildren(_("p",{role:"status"},"Looking at the model\u2026")),await n.ready,e!==this.run)return;let s=n.solids(),r=Dm(s,{angle:this.angle,thin:this.wall});for(;;){let o=performance.now(),a;do a=r.next();while(!a.done&&performance.now()-o<zM);if(a.done){this.res=a.value;break}if(await new Promise(c=>setTimeout(c)),e!==this.run)return}this.items=new Map(s.map(o=>[o.id,o])),this.box=s.reduce((o,a)=>o.union(a.box),new sn),this.paint(),this.show(),t&&this.makeRoom()}clear(){for(let t of this.marks)co(t);this.marks=[],this.label.hidden=!0,this.area=null,this.ctx.stage.request()}paint(){this.clear();let t=(e,n,s,r)=>this.marks.push(Bl(e.mesh,s,r,n));for(let[e,n]of[[this.res.overhangs,ae("overhang",16747039)],[this.res.thin,ae("thin",14243801)]]){let s=new Map;for(let r of e)s.set(r.item,[...s.get(r.item)||[],r.tris]);for(let[r,o]of s){let a=this.items.get(r),c=a.index,l=new Uint32Array(o.reduce((f,d)=>f+d.length,0)*3),h=0;for(let f of o)for(let d of f)l[h++]=c[d*3],l[h++]=c[d*3+1],l[h++]=c[d*3+2];t(a,Me,l,zl(n))}}for(let e of this.res.open){let n=this.items.get(e.item),s=ae("open",16731469);t(n,Pn,e.edges,new dn({color:s,depthTest:!1,transparent:!0})),t(n,Nr,e.edges,new ks({color:s,size:6,sizeAttenuation:!1,depthTest:!1,transparent:!0}))}this.ctx.stage.request()}show(){let t=this.res,e=[],n=[],s=(c,l,h,f)=>e.push(_("button",{class:"crow",type:"button","data-kind":c,onclick:()=>this.next(c,f)},_("span",{class:"sw k-"+c}),_("span",{class:"ct"},_("b",{},l),_("span",{class:"muted small"},h)),_("span",{class:"cn"},f.length>1&&c in this.at?`${this.at[c]+1} / ${f.length}`:""),Ct("next"))),r=c=>Ru(c.reduce((l,h)=>l+h.area,0));t.overhangs.length?s("overhang",zi(t.overhangs.length,"steep overhang"),`May need support: ${r(t.overhangs)}`,t.overhangs):n.push(`no overhangs over ${this.angle}\xB0`),t.thin.length?s("thin",zi(t.thin.length,"thin wall"),`Under ${Yt(this.wall)} mm: may not print`,t.thin):n.push(`no walls under ${Yt(this.wall)} mm`),t.openCount?s("open",zi(t.openCount,"open edge"),"The surface is not closed",t.open):n.push("the surface is closed"),t.shared&&e.push(_("p",{},`${zi(t.shared,"edge")} shared by more than two faces: shapes touch or overlap there.`)),t.low.length?e.push(_("p",{class:"warnc"},this.items.size>1?`${zi(t.low.length,"object")} barely touch${t.low.length===1?"es":""} the bed.`:"It barely touches the bed.")):t.contact&&n.push(`${Ru(t.contact)} on the bed`),t.bridges&&n.push(`${zi(t.bridges,"short bridge")} left unmarked`),t.unchecked&&e.push(_("p",{class:"warnc"},`${this.items.size>1?zi(t.unchecked,"object")+" with":"This model has"} over 1 million triangles: too large to check here.`));let o=t.unchecked<this.items.size,a=n.join(", ");this.rows.replaceChildren(...e,o?_("p",{class:"cgood",role:"status"},Ct("check"),_("span",{},a[0].toUpperCase()+a.slice(1)+".")):_("span"))}setTurning(t){this.turning=t,document.body.classList.toggle("turning",t);let e=this.ctx.turn;this.rows.hidden=t,this.foot.replaceChildren(...t?[_("p",{role:"status"},`${HM} the side that should lie on the bed, or turn it a quarter around an axis.`),_("div",{class:"mbtns"},["X","Y","Z"].map((n,s)=>_("button",{class:"btn small",type:"button",...le(`A quarter turn around ${n}`),onclick:()=>e.quarter(s)},`${n} 90\xB0`))),_("div",{class:"mbtns"},_("button",{class:"btn small",type:"button",disabled:!e.canBack(),onclick:()=>e.back()},Ct("undo"),"Undo"),_("button",{class:"btn small",type:"button",onclick:()=>this.setTurning(!1)},"Done"))]:e.can()?[_("button",{class:"btn small",type:"button",onclick:()=>this.setTurning(!0)},Ct("refresh"),"Turn the model"),e.on()?_("button",{class:"btn small",type:"button",onclick:()=>e.reset()},"As in the file"):null].filter(Boolean):[])}tap(t){let e=this.ctx.view().pickPoint(t);if(e){if(this.turning){let n=e.positions,s=e.matrix,r=[0,1,2].map(a=>{let c=e.index[e.triangle*3+a]*3;return new O(n[c],n[c+1],n[c+2]).applyMatrix4(this.m4||(this.m4=new oe().fromArray(s)))});this.m4=null;let o=r[1].sub(r[0]).cross(r[2].sub(r[0]));if(o.lengthSq()===0)return;o.dot(new O(...this.ctx.stage.ray(...this.px(t)).dir))>0&&o.negate(),this.ctx.turn.by(o.normalize().toArray());return}if(this.res){for(let[n,s]of[["overhang",this.res.overhangs],["thin",this.res.thin]]){let r=s.findIndex(o=>this.items.get(o.item)?.index===e.index&&this.sameSpot(o,e)&&o.tris.includes(e.triangle));if(r>=0){this.at[n]=r,this.name(n,s[r],r,s.length),this.show();return}}this.area=null,this.label.hidden=!0}}}px(t){let e=this.ctx.stage.host;return[(t.x+1)/2*e.clientWidth,(1-t.y)/2*e.clientHeight]}sameSpot(t,e){let n=this.items.get(t.item).matrix;return[12,13,14].every(s=>Math.abs(n[s]-e.matrix[s])<.001)}name(t,e,n,s){this.area=e,this.label.textContent=t==="open"?zi(e.edges.length/2,"open edge"):`${s>1?`${n+1} of ${s}: `:""}${Ru(e.area)}`,this.label.hidden=!1,this.ctx.stage.request()}next(t,e){let n=this.at[t]=((this.at[t]??-1)+1)%e.length,s=e[n];this.show(),this.name(t,s,n,e.length),this.panel.querySelector(`[data-kind=${t}]`)?.focus({preventScroll:!0});let r=this.ctx.stage,o=r.view(),a=this.box.getCenter(new O),c=this.box.getSize(new O).length(),l=s.normal||[0,0,0],h=this.items.get(s.item).box.getCenter(new O),f=Math.hypot(l[0],l[1])>.3?l:[s.at[0]-h.x,s.at[1]-h.y],d=Math.hypot(f[0],f[1])>.02*c?Math.atan2(f[0],-f[1])*180/Math.PI:o.az,u=t==="overhang"||t==="open"&&s.at[2]<a.z?-28:25;this.lookAt({target:s.at,az:d,el:u},Math.max((s.r||0)*1.4,Math.min(c*.25,this.items.get(s.item).box.getSize(new O).length()*.45)))}lookAt(t,e){let n=this.ctx.view();"autoCam"in n&&(n.autoCam=!1),this.ctx.stage.lookBeside(this.panel,t,e)}makeRoom(){this.ctx.stage.makeRoom(this.panel,this.box)}draw(){if(!this.on)return;if(this.key!==this.ctx.view()?.poseKey){this.res=null,this.clear(),this.start();return}if(!this.area)return;let t=this.ctx.stage.project(this.area.at),e=this.ctx.stage.host;this.label.style.visibility=t?"":"hidden",t&&(this.label.style.transform=`translate(${Math.max(50,Math.min(e.clientWidth-50,t[0])).toFixed(1)}px, ${Math.max(16,t[1]-26).toFixed(1)}px)`)}};var C={stage:null,index:null,base:"",mode:null,view:null,data:{},asmUI:null,plUI:null,playing:!1,printing:!1,speed:1,selInst:null,pkg:null,plate:"all",options:{},mem:null,builtIn:null,impUI:null,t0:performance.now(),marks:{}},Xt=i=>i==="assembly"||i==="disassembly",Du=i=>{i in C.marks||(C.marks[i]=Math.round(performance.now()-C.t0))},yc=new URLSearchParams(location.search).has("embed");async function VM(){document.body.classList.toggle("embed",yc);try{C.stage=new Ol(lt("#stage"))}catch(s){if(!/webgl/i.test(s.message))throw s;console.warn(s.message),XM();return}C.impUI=new hc({install:qM,opened:GM,hasView:()=>!!C.view,showEmpty:Iu,about:()=>mi("checks"),stage:()=>C.stage,get builtIn(){return C.builtIn}}),C.impUI.mount(),Xl(),Ui("Loading\u2026");let i=new URLSearchParams(location.search),t=i.get("file"),e=i.get("sample");if(e){_c();let s=(await Bm()).find(r=>r.id===e);s?await Nu(s):Iu(),yc&&C.mem&&(C.stage.showcase(),window.parent!==window&&WM());return}if(t){_c();try{let r=(await oc()).find(a=>a.id===t);if(!r)throw new Error("Saved file not found in this browser.");let o=await ac(t);await C.impUI.open({name:r.name,bytes:o},{fileId:t,fresh:i.has("new")});return}catch(s){Ui(`Could not open saved file: ${s.message}`,{error:!0,retry:()=>{location.href=lt("#btnHome").href}});return}}let n=await nd();if(!n){Iu(),_c();return}C.builtIn={title:n.idx.title},C.base=n.base,C.index=n.idx,Zu(n.idx.build),document.title=n.idx.title+": assembly viewer",lt("#title").textContent=n.idx.title,lt("#subtitle").textContent=n.idx.printer?`for ${n.idx.printer.replace(/_/g," ").toUpperCase()}`:"",Du("index"),Vm(n.idx),_c(),zm(),window.addEventListener("hashchange",()=>{!C.mem&&location.hash.slice(1)!==C.lastHash&&Fm()}),await Fm(!0)}function GM(i){!C.builtIn&&!yc&&history.replaceState(null,"",location.pathname+(i?"?"+i:"")+location.hash)}function WM(){let i=C.stage,t=[...Kt().asm.objs.values()].map(o=>o.mesh),e=t[0].position.clone(),n=Math.max(1,Math.ceil(t.reduce((o,a)=>o+a.geometry.attributes.position.count,0)/3e3)),s=[];i.scene.traverse(o=>{o.type==="GridHelper"&&s.push(o)});let r=o=>{let a=1,c=1,l=0,h=0;i.camera.updateMatrixWorld();for(let f of t){let d=f.geometry.attributes.position;for(let u=0;u<d.count;u+=n){e.fromBufferAttribute(d,u).applyMatrix4(f.matrixWorld).project(i.camera);let p=(e.x+1)/2,x=(1-e.y)/2;a=Math.min(a,p),l=Math.max(l,p),c=Math.min(c,x),h=Math.max(h,x)}}window.parent.postMessage({vywr:o?"ready":"at",at:[a,c,l,h]},location.origin)};window.addEventListener("message",o=>{if(o.source!==window.parent||o.origin!==location.origin||!Array.isArray(o.data?.turn))return;let[a,c]=o.data.turn.map(Number);if(!(!Number.isFinite(a)||!Number.isFinite(c))){i.turn(a,c);for(let l of s)l.visible=i.view().el>0;r()}}),new ResizeObserver(()=>requestAnimationFrame(()=>r())).observe(lt("#stage")),requestAnimationFrame(()=>r(!0))}async function Bm(){try{let i=await fetch("samples/samples.json",{cache:"no-cache"});return i.ok?(await i.json()).samples:[]}catch{return[]}}async function Nu(i){try{let t=await fetch(`samples/${i.id}.3mf`);if(!t.ok)throw new Error(`HTTP ${t.status}`);await C.impUI.open({name:i.title,bytes:await t.blob()},{keep:!1,link:"sample="+i.id})}catch(t){Ui(`${i.title} did not load: ${t.message}`,{error:!0,retry:()=>Nu(i)})}}function Iu(){document.body.dataset.view="empty",lt("#title").textContent="Viewer";let i=lt("#loading");i.hidden=!1,i.classList.remove("error");let t=_("div",{class:"tries",hidden:!0},_("p",{class:"muted small"},"No file at hand? Try one of these."));Bm().then(e=>{e.length&&(t.append(_("div",{class:"shapes"},e.map(n=>_("button",{class:"btn",type:"button",onclick:()=>Nu(n)},_("img",{src:`samples/${n.id}.webp`,alt:"",width:"640",height:"480"}),_("span",{},n.title))))),t.hidden=!1)}),i.replaceChildren(_("div",{class:"empty dropzone"},_("h1",{},_i()?"Open a 3D file":"Drop a 3D file here"),_("p",{},"3MF, STL, STEP, IGES, OBJ, PLY, GLB, AMF, FreeCAD and more, or a zip of them"),_("button",{class:"btn primary",type:"button",onclick:()=>lt("#btnOpen").click()},"Choose a file"),_("p",{class:"muted small"},"The file is read on this device. Nothing is uploaded."),t))}function XM(){document.body.dataset.view="empty",lt("#title").textContent="Viewer";let i=lt("#loading");i.hidden=!1,i.replaceChildren(_("div",{class:"empty"},_("h1",{},"Open a 3D file"),_("p",{},"3MF, STL, STEP, IGES, OBJ, PLY, GLB, AMF, FreeCAD and more, read on this device. Nothing is uploaded."),_("p",{},"This browser is not drawing 3D at the moment. Turn on graphics (hardware) acceleration in its settings, or open this page in another browser."),_("button",{class:"btn",type:"button",onclick:()=>location.reload()},"Try again")))}var Um=!1;function zm(){if(Um)return;Um=!0,C.stage.onFrame=JM;let i=()=>Xt(C.view)?Kt()?.asm:C.view==="plates"?Kt()?.plv:null,t=()=>Xt(C.view)?C.asmUI?.syncTools():C.plUI?.tools?.sync();C.measure=new gc({stage:C.stage,view:i,changed:t,before:()=>{C.check.toggle(!1),C.playing=C.printing=!1,jn("play",!1),Yn(),Ks(!1);let r=Kt()?.asm;Xt(C.view)&&r&&(r.select(C.selInst=null),r.opts.explode>0&&(r.setOption("explode",0),fe("Explode is off while you measure.")),C.asmUI.update(!0))}});let e=async(r,o=!1)=>{C.check.toggle(!1),await C.impUI.turn(r),C.check.toggle(!0),o&&C.check.setTurning(!0)},n=[[1,0,0,0,0,1,0,-1,0],[0,0,-1,0,1,0,1,0,0],[0,1,0,-1,0,0,0,0,1]];C.check=new xc({stage:C.stage,view:i,changed:t,turn:{can:()=>C.impUI.canTurn(),on:()=>!!C.impUI.current?.turn,by:r=>e(Nm(r)),quarter:r=>e(n[r],!0),canBack:()=>!!C.impUI.current?.turns?.length,back:()=>e("back",!0),reset:()=>e(null)},before:()=>{C.measure.toggle(!1),C.playing=C.printing=!1,jn("play",!1),Yn(),Ks(!1);let r=Kt()?.asm;Xt(C.view)&&r?(r.select(C.selInst=null),r.opts.explode>0&&r.setOption("explode",0),C.asmUI.update(!0)):(Kt().plv.setLayerMM(null),C.plUI.sync())}}),C.stage.onRender=()=>{KM(),C.measure.draw(),C.check.draw(),Up(C.stage.view())},Np(Hm),Pp(),C.stage.onUserCamera=()=>{let r=Kt()?.asm;r&&r.autoCam&&Xt(C.view)&&(r.autoCam=!1,C.asmUI?.syncTools())},yc||(QM(),_i()&&$M());let s=0;new ResizeObserver(()=>{clearTimeout(s),s=setTimeout(()=>{let r=Kt()?.asm;r?.tl&&(r.refreshCams(),Xt(C.view)&&r.autoCam&&r.applyCamera())},120)}).observe(lt("#stage")),window.addEventListener("keydown",tS)}function Hm(i,t){let e=Kt()?.asm;Xt(C.view)&&e&&(e.autoCam=!1,C.asmUI?.syncTools(),C.mem&&e.fit({az:i,el:t}))||C.stage.setView({...C.stage.view(),az:i,el:t},.45)}function $M(){try{if(localStorage.getItem("viewer.hinted"))return;localStorage.setItem("viewer.hinted","1")}catch{return}fe("Drag to turn, pinch to zoom.",{ms:4e3})}function Vm(i){let t=Object.keys(i.modes);lt("#modeSeg").replaceChildren(...t.map(n=>_("button",{"data-mode":n,role:"radio","aria-checked":"false",title:i.modes[n].label,onclick:()=>sr(n,C.view)},i.modes[n].short||i.modes[n].label))),lt("#variant").hidden=t.length<2}var Om=!1;function _c(){if(!Om){Om=!0;for(let i of vn("button[data-view]"))i.addEventListener("click",()=>mi(i.dataset.view));lt("#btnHelp").addEventListener("click",()=>lt("#help").showModal()),lt("#btnSteps").addEventListener("click",()=>Zn(!document.body.classList.contains("drawer-open"))),lt("#scrim").addEventListener("click",()=>Zn(!1))}}async function qM(i,t){C.measure?.toggle(!1),C.check?.toggle(!1),C.check&&C.info!==t&&(C.check.angle=vo,C.check.wall=bo),C.info=t;for(let s of Object.values(C.data))s.asm?.setActive(!1),s.plv?.setActive(!1),s.asm?.dispose(),s.plv?.dispose();Qu(),wp(),C.stage.resetSpeed(),C.asmUI=null,zm(),C.data={},C.mode=null,C.view=null,C.selInst=null,C.options={},C.pkg=null,C.plate="all",C.mem=i,C.index=i.index,C.base="mem",td(i.meshes,"mem/mem/plates.vpk.gz"),document.title=`${i.index.title}: opened file`,lt("#title").textContent=i.index.title;let e=C.impUI.printer()||i.card.printer;lt("#subtitle").replaceChildren(_("button",{class:"linkb",type:"button",...le(e?"Change the printer":"Pick a printer to check the bed fit"),onclick:()=>C.impUI.pickPrinter()},e?`for ${e.name}`:"printer not known: pick one")),Vm(i.index);let n=(s,r)=>vn(`button[data-view=${s}]`).forEach(o=>{let a=o.querySelector("span");(a||o).textContent=r});n("assembly",i.man?.model?"Model":"Assembly"),n("checks","File"),vn("button[data-view=plates]").forEach(s=>{s.hidden=!i.plates.packages.length||!i.plates.bed[0]&&i.plates.packages[0].plates.length<2}),document.body.classList.toggle("model",!!i.man?.model),document.body.classList.toggle("lone",!!i.man?.model&&(i.plates.packages[0]?.plates.length??0)<2&&(!e||e.source==="chosen")),lt("#loading").hidden=!0,await sr("A",i.man?"assembly":"checks",{first:!1}),i.card.warnings.length&&fe(`${i.card.warnings.length} warning${i.card.warnings.length>1?"s":""} about this file: see the File tab.`,{action:{label:"Show",run:()=>mi("checks")}})}var Kt=()=>C.data[C.mode];async function Fm(i){let t=new URLSearchParams(location.hash.slice(1)),e=Object.keys(C.index.modes),n=e.includes(t.get("m"))?t.get("m"):C.mode||e[0],s=["assembly","disassembly","plates","checks"].includes(t.get("v"))?t.get("v"):C.view||"assembly";C.pkg=t.get("pk")||C.pkg;let r={};for(let a of(t.get("o")||"").split(",")){let c=/^([a-z][a-z0-9_]*)\.([01])$/.exec(a);c&&(r[c[1]]=c[2]==="1")}let o=JSON.stringify(r)!==JSON.stringify(C.options);C.options=r,o&&Kt()?.asm?.tl&&Kt().asm.setOption("options",C.options),C.plate=t.get("pl")?t.get("pl")==="all"?"all":+t.get("pl")||"all":C.plate,await sr(n,s,{step:t.get("s"),first:i}),YM(t)}function YM(i){let t=Kt()?.asm;if(!t||!Xt(C.view))return;(i.has("hide")||i.has("fade"))&&t.restoreVis(i);for(let[n,s]of[["xr","xray"],["gh","ghost"],["ed","edges"]])i.has(n)&&t.setOption(s,i.get(n)==="1");let e=(i.get("cam")||"").split(",").map(Number);e.length===6&&e.every(Number.isFinite)&&(t.autoCam=!1,C.stage.setView({az:e[0],el:e[1],dist:e[2],target:e.slice(3)},0),C.asmUI?.syncTools())}var Lu=i=>`viewer.vis.${C.index.project}.${i}`;function Gm(i,t){try{let e=t.vis.serialize();e?sessionStorage.setItem(Lu(i),e):sessionStorage.removeItem(Lu(i))}catch{}}async function Wm(i){if(C.data[i]?.ready)return C.data[i];C.data[i]||(C.data[i]={});let t=C.data[i];t.ready=t.ready||(async()=>{let e=C.base+"/"+C.index.modes[i].dir,n=C.index.modes[i],[s,r]=C.mem?[C.mem.man,C.mem.plates]:await Promise.all([n.manifest?or(C.base+"/"+n.manifest):null,or(C.base+"/"+n.plates)]);if(!r||n.manifest&&!s)throw new Error(`the data for ${n.label} is missing (run tools/build_viewer.py)`);if(t.man=s,t.plates=r,t.dir=e,s){t.asm=new Vl(C.stage,s,e),t.asm.opts.options=C.options;try{let a=sessionStorage.getItem(Lu(i));a&&t.asm.vis.restore(a,s.instances.map(c=>c.id))}catch{}t.asm.onVis=()=>{Gm(i,t.asm),C.mode===i&&Kt()?.asm===t.asm&&Xt(C.view)&&C.asmUI?.visChanged()};let o=t.asm.load((a,c)=>{C.mode===i&&po(a/c,`Loading parts ${a} / ${c}`)});t.first=o.first,t.all=o.all,t.all.then(()=>{C.mode===i&&po(null),Du("all_"+i)}).catch(a=>ZM(a,i))}return t.plv=new Gl(C.stage,r,s,e),t})();try{return await t.ready}catch(e){throw delete C.data[i],e}}function ZM(i,t){console.error(i),fe(`Some parts did not load: ${i.message}`,{kind:"error",action:{label:"Try again",run:()=>{delete C.data[t],C.mode=null,sr(t,C.view)}}})}async function sr(i,t=C.view||"assembly",{step:e=null,first:n=!1}={}){if(C.mode!==i){C.playing=C.printing=!1,!C.data[i]?.man&&!C.data[i]?.plates&&Ui(`Loading ${C.index.modes[i].label}\u2026`);let r;try{r=await Wm(i)}catch(c){Ui(`Could not load ${C.index.modes[i].label}: ${c.message}`,{error:!0,retry:()=>sr(i,t,{step:e})});return}let o=Kt();o?.asm?.vis.any&&(o.asm.vis.reset(),Gm(C.mode,o.asm),fe(`Hidden and faded parts were reset for ${C.index.modes[i].label}.`));let a=o?.asm&&Xt(C.view)?o.asm.step?.id:null;o&&(o.asm?.setActive(!1),o.plv?.setActive(!1)),C.mode=i,vn("#modeSeg button").forEach(c=>c.setAttribute("aria-checked",String(c.dataset.mode===i))),C.view=null,vn("button[data-view=disassembly]").forEach(c=>{c.hidden=!r.man?.disassembly}),e=e||a,r.asm&&(r.asm.opts={...r.asm.opts,...o?.asm?{xray:o.asm.opts.xray,ghost:o.asm.opts.ghost,edges:o.asm.opts.edges,vars:o.asm.opts.vars}:{}},r.asm.opts.options!==C.options&&r.asm.tl?r.asm.setOption("options",C.options):r.asm.opts.options=C.options,await(r.first||Promise.resolve()),Du("first_step")),Ui(null),n&&setTimeout(jM,1500)}if(t==="disassembly"&&!Kt().man?.disassembly&&(t="assembly"),!Kt().man&&t!=="plates"&&t!=="checks"&&(t="plates"),t==="plates"&&!Kt().plates.packages.length&&(t=Kt().man?"assembly":"checks"),await mi(t,!0),e&&Xt(C.view)){let r=Kt().asm,o=r.tl.steps.findIndex(a=>a.id===e);o>=0&&(r.seekStep(o),r.applyCamera(),C.asmUI.update(!0))}}function jM(){for(let i of Object.keys(C.index.modes))i!==C.mode&&Wm(i).catch(()=>{})}async function mi(i,t){if(!t&&C.view===i)return;let e=Kt();C.measure?.toggle(!1),C.check?.toggle(!1),C.view=i,C.playing=C.printing=!1,Yn(),Zn(!1),Ks(!1),document.body.dataset.view=i,vn("button[data-view]").forEach(n=>n.setAttribute("aria-selected",String(n.dataset.view===i))),Xt(i)&&e.asm&&(e.asm.seq!==i&&(C.selInst=null),e.asm.setSequence(i)),e.asm?.setActive(Xt(i)),e.plv.setActive(i==="plates"),lt("#checksView").hidden=i!=="checks",lt("#labels").replaceChildren(),Xt(i)||lt("#vishud")?.replaceChildren(),Xt(i)?(C.asmUI=new Ql(km(),e.asm,e.man),C.asmUI.mount(),e.asm.apply(),e.asm.applyCamera()):i==="plates"?(C.plUI=new tc(km(),e.plv,e.plates,e.man),e.plates.packages.some(n=>n.id===C.pkg)||(C.pkg=(e.plates.packages.find(n=>n.id===e.plates.default)||e.plates.packages[0]).id),C.plUI.mount(),e.platesLoad=e.platesLoad||e.plv.loadMeshes((n,s)=>{C.view==="plates"&&po(n/s,`Loading plates ${n} / ${s}`)}),e.platesLoad.then(()=>po(null)).catch(n=>fe("Plates did not load: "+n.message,{kind:"error",action:{label:"Try again",run:()=>{e.platesLoad=null,mi("plates",!0)}}})),await Xm()):(C.mem?C.impUI.renderCard():zp(e.man,e.plates,C.index),lt("#left").replaceChildren(),lt("#right").replaceChildren(),ls(),Qs([])),vc()}async function Xm(){let i=Kt();C.plate!=="all"&&!i.plates.packages.find(e=>e.id===C.pkg)?.plates[C.plate-1]&&(C.plate="all"),C.plUI.buildLeft(),i.plv.setLayerMM(null);let t=await i.plv.show(C.pkg,C.plate);C.stage.setView(t,C.platesShown?.4:0),C.platesShown=!0,C.plUI.buildRight(),C.plUI.sync(),vc()}async function $m(){if(Xt(C.view)&&!C.asmUI.single){if(!Kt().plates.packages.length){fe("Print check needs the parts as they are printed, and this file has no plates.");return}await mi("plates")}C.check.toggle()}function km(){return{S:C,lookFrom:Hm,setView:mi,pickPrinter:()=>C.impUI.pickPrinter(),stage:C.stage,index:C.index,writeHash:vc,togglePlay:qm,screenshot:Ym,measure:C.measure,check:C.check,startCheck:$m,hasPlates:()=>!!Kt().plates.packages.length,showPlates:Xm,copyLink:eS,stepOfPart:i=>Kt().asm?.stepOfPart(i)??-1,gotoAssemblyPart:async(i,t)=>{await mi("assembly");let e=Kt().asm;e.seekStep(t,"end"),C.selInst=[...e.tl.steps[t].targets].find(n=>e.instById.get(n).part===i)||null,e.select(C.selInst),C.asmUI.update(!0)}}}function vc(){let i=new URLSearchParams({v:C.view,m:C.mode}),t=Kt()?.asm;Xt(C.view)&&t?.step&&i.set("s",t.step.id),C.view==="plates"&&(i.set("pk",C.pkg),i.set("pl",C.plate));let e=Kt()?.man;if(e?.options?.length){let n=e.options.filter(s=>typeof C.options[s.id]=="boolean"&&C.options[s.id]!==!!s.default);n.length&&i.set("o",n.map(s=>`${s.id}.${C.options[s.id]?1:0}`).join(","))}C.lastHash=i.toString(),location.hash.slice(1)!==C.lastHash&&history.replaceState(null,"","#"+C.lastHash)}function JM(i){let t=Kt();if(!t)return!1;let e=Xt(C.view)&&t.asm?t.asm.tick(i):!1;if(Xt(C.view)&&C.playing&&t.asm){let n=t.asm;return n.setT(n.T+i*C.speed),n.T>=n.total-1e-6&&(C.playing=!1,jn("play",!1)),C.asmUI.update(!1),C.playing||e}if(e)return!0;if(C.view==="plates"&&C.printing){let n=t.plv,s=(n.layerMM??0)+i*Math.max(2,n.maxZ/14)*C.speed;return s>=n.maxZ&&(s=n.maxZ,C.printing=!1),n.setLayerMM(s),C.plUI.sync(),C.printing}return!1}function qm(){let i=Kt();if(C.view==="plates")C.printing=!C.printing,C.printing&&(i.plv.layerMM==null||i.plv.layerMM>=i.plv.maxZ)&&i.plv.setLayerMM(0),C.plUI.sync();else if(Xt(C.view)){let t=i.asm;!C.playing&&t.T>=t.total-.001&&t.seekStep(0),C.playing=!C.playing,C.playing&&(t.autoCam=!0,C.asmUI.syncTools()),jn("play",C.playing)}C.stage.request()}function KM(){let i=lt("#labels"),t=Kt()?.asm,e=Xt(C.view)&&t?t.screenLabels():[];for(;i.children.length>e.length;)i.lastChild.remove();e.forEach((n,s)=>{let r=i.children[s];r||(r=_("div",{class:"callout"},_("span")),i.append(r)),r.className="callout "+n.kind+(n.active?" active":""),r.firstChild.textContent!==n.text&&(r.firstChild.textContent=n.text),r.style.transform=`translate(${n.x.toFixed(1)}px, ${n.y.toFixed(1)}px)`})}function QM(){let i=lt("#stage"),t=null,e=!1,n=null,s=o=>{let a=i.getBoundingClientRect();return{x:(o.clientX-a.left)/a.width*2-1,y:-((o.clientY-a.top)/a.height*2-1)}},r=null;i.addEventListener("pointerdown",o=>{t={x:o.clientX,y:o.clientY,button:o.button},Yn(),C.asmUI?.vis.closeMenu()}),i.addEventListener("pointerup",o=>{if(!t||Math.hypot(o.clientX-t.x,o.clientY-t.y)>5){t=null;return}let a=t.button;t=null;let c=Kt();if(a===2){if(Xt(C.view)&&o.pointerType==="mouse"){let l=c.asm.pick(s(o),{through:!0});l&&C.asmUI.vis.openMenu(l,o.clientX,o.clientY)}return}if(a===0){if(C.measure.on){C.measure.tap(o.clientX,o.clientY);return}if(C.check.on){C.check.tap(s(o));return}if(Xt(C.view)){let l=c.asm.pick(s(o),{through:o.altKey}),h=performance.now();if(l&&r&&r.id===l&&h-r.t<380&&Math.hypot(o.clientX-r.x,o.clientY-r.y)<14){r=null,C.selInst=l,c.asm.select(l),C.asmUI.update(!0),c.asm.focus(l),C.asmUI.syncTools();return}if(!l&&!C.selInst&&r&&!r.id&&h-r.t<380&&Math.hypot(o.clientX-r.x,o.clientY-r.y)<24){r=null,c.asm.fit(),C.asmUI.syncTools();return}r={id:l,t:h,x:o.clientX,y:o.clientY},C.selInst=l,c.asm.select(C.selInst),C.asmUI.update(!0)}else if(C.view==="plates"){let l=c.plv.pick(s(o));l?C.plUI.select(l):(c.plv.select(null),C.plUI.buildRight())}}}),i.addEventListener("contextmenu",o=>o.preventDefault()),i.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(n=o,!(e||t)&&(e=!0,requestAnimationFrame(()=>{e=!1;let a=lt("#tip"),c=Kt(),l=null;if(C.measure.on)l=C.measure.hover(n.clientX,n.clientY);else if(Xt(C.view)&&c?.asm){let h=c.asm.pick(s(n));if(h){let f=c.asm.instById.get(h),d=c.man.parts[f.part],u=f.label||d?.title||f.part;l=u+(d?.kind==="hardware"&&!/\bbought\b/i.test(u)?" (bought part)":"")}}else if(C.view==="plates"&&c?.plv){let h=c.plv.pick(s(n));c.plv.highlight(h),h&&(l=`${h.part.title||h.it.part}, ${h.it.name}`)}if(l){let h=i.getBoundingClientRect();a.hidden=!1,a.textContent=l,a.style.left=Math.min(h.width-240,n.clientX-h.left+14)+"px",a.style.top=n.clientY-h.top+16+"px"}else a.hidden=!0})))}),i.addEventListener("pointerleave",()=>{lt("#tip").hidden=!0})}var Pu=i=>i instanceof Element&&i.matches("input[type=text], input[type=search], textarea, [contenteditable=true]");function tS(i){if((i.metaKey||i.ctrlKey)&&!i.altKey&&!i.shiftKey&&i.key.toLowerCase()==="o"){i.preventDefault(),lt("#btnOpen").click();return}if((i.metaKey||i.ctrlKey)&&!i.altKey&&!i.shiftKey&&i.key.toLowerCase()==="z"&&C.measure?.on&&!Pu(i.target)){i.preventDefault(),C.measure.undo();return}if((i.metaKey||i.ctrlKey)&&!i.altKey&&!Pu(i.target)&&!lt("#help").open&&Xt(C.view)&&C.asmUI){let s=i.key.toLowerCase();if(s==="z"||s==="y"&&i.ctrlKey){i.preventDefault(),s==="y"||i.shiftKey?C.asmUI.vis.redo():C.asmUI.vis.undo();return}}if(Pu(i.target)||i.metaKey||i.ctrlKey||i.altKey||lt("#help").open)return;let t=i.key.toLowerCase(),e=Kt();if(!e)return;let n=i.target instanceof Element&&i.target.matches("button, select, input, [role=slider]");if(t===" "&&!n)i.preventDefault(),qm();else if(t==="arrowright"&&Xt(C.view)&&!i.target.matches("input, select"))C.asmUI.stepBy(1);else if(t==="arrowleft"&&Xt(C.view)&&!i.target.matches("input, select"))C.asmUI.stepBy(-1);else if(/^[1-4]$/.test(t)){let s=vn("nav.tabs [data-view]").filter(r=>!r.hidden)[+t-1];s&&(e.man||s.dataset.view!=="assembly")&&mi(s.dataset.view)}else/^[a-d]$/.test(t)&&C.index.modes[t.toUpperCase()]?sr(t.toUpperCase(),C.view):t==="x"&&Xt(C.view)?(e.asm.setOption("xray",!e.asm.opts.xray),C.asmUI.syncTools()):t==="g"&&Xt(C.view)?(e.asm.setOption("ghost",!e.asm.opts.ghost),C.asmUI.syncTools()):t==="e"&&Xt(C.view)?(e.asm.setOption("explode",e.asm.opts.explode>0?0:1),C.asmUI.syncTools()):t==="h"&&Xt(C.view)?i.shiftKey?C.asmUI.vis.showAll():C.asmUI.vis.toggleKey("hide"):t==="t"&&Xt(C.view)?C.asmUI.vis.toggleKey("fade"):t==="i"&&Xt(C.view)?C.asmUI.vis.isolate():t==="z"&&Xt(C.view)?C.asmUI.vis.focus():t==="f"&&Xt(C.view)?(e.asm.fit(),C.asmUI.syncTools()):t==="s"?Ym():t==="m"&&(Xt(C.view)||C.view==="plates")?C.measure.toggle():t==="p"&&(Xt(C.view)||C.view==="plates")?$m():t==="escape"?(lt(".popover")?Yn():C.measure.on?C.measure.back():C.check.on?C.check.back():Xt(C.view)&&C.selInst&&C.asmUI.vis.deselect(),Zn(!1)):i.key==="?"&&lt("#help").showModal()}async function eS(){let i=Kt()?.asm;if(!i||!Xt(C.view))vc();else{let n=new URLSearchParams(C.lastHash||"");for(let r of["hide","fade"])n.delete(r);for(let[r,o]of new URLSearchParams(i.vis.serialize()))n.set(r,o);n.set("xr",i.opts.xray?"1":"0"),n.set("gh",i.opts.ghost?"1":"0"),n.set("ed",i.opts.edges?"1":"0");let s=C.stage.view();n.set("cam",[s.az,s.el,s.dist,...s.target].map(r=>+r.toFixed(1)).join(",")),C.lastHash=C.lastHash||"",history.replaceState(null,"","#"+n.toString()),C.lastHash=n.toString()}let t=location.href,e=new URLSearchParams(location.search).has("file");try{await navigator.clipboard.writeText(t),fe(e?"Link copied. It opens only in this browser: your file was never uploaded.":"Link copied")}catch{fe("The link is in the address bar: copy it from there.")}}function Ym(){let i=C.stage.snapshot(C.measure.on?(n,s)=>C.measure.paint(n,s):null),t=Kt()?.asm,e=_("a",{href:i,download:`${C.index.project}-${C.mode}-${C.view}${Xt(C.view)&&t?.step?"-"+t.step.id:""}.png`});document.body.append(e),e.click(),e.remove(),fe("Picture saved")}window.__viewer=C;VM().catch(i=>{console.error(i),Ui("Something went wrong: "+i.message,{error:!0,retry:()=>location.reload()})});
