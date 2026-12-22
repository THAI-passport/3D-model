var lt=(i,t=document)=>t.querySelector(i),yn=(i,t=document)=>[...t.querySelectorAll(i)];function _(i,t,...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t||{}))r===!1||r==null||(s==="class"?n.className=r:s.startsWith("on")&&typeof r=="function"?n.addEventListener(s.slice(2),r):s==="style"&&typeof r=="object"?Object.assign(n.style,r):n.setAttribute(s,r===!0?"":r));for(let s of e.flat(1/0))s!=null&&s!==!1&&n.append(s.nodeType?s:document.createTextNode(String(s)));return n}var Kt=(i,t=1)=>i==null||Number.isNaN(+i)?"\u2013":Number(i).toFixed(t);function It(i){let t=Uu[i]||Uu.dot,e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true"),e.classList.add("ic");for(let n of Fm(t))e.append(n);return e}var Om="http://www.w3.org/2000/svg",hc=new Map;function Fm(i){if(!hc.has(i)){let t=[];for(let e of i.matchAll(/<(path|circle|rect)\s([^>]*?)\/>/g))t.push([e[1],[...e[2].matchAll(/([a-z-]+)="([^"]*)"/g)].map(n=>[n[1],n[2]])]);hc.set(i,t)}return hc.get(i).map(([t,e])=>{let n=document.createElementNS(Om,t);for(let[s,r]of e)n.setAttribute(s,r);return n})}var Gt=i=>`<path d="${i}"/>`,Uu={play:'<path d="M7 5l12 7-12 7z" class="fill"/>',pause:'<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" class="fill"/>',prev:Gt("M18 6l-8 6 8 6M6 6v12"),next:Gt("M6 6l8 6-8 6M18 6v12"),camera:Gt("M4 8h3l2-2h6l2 2h3v11H4z")+'<circle cx="12" cy="13" r="3.5"/>',auto:Gt("M12 3v3M12 18v3M3 12h3M18 12h3")+'<circle cx="12" cy="12" r="5"/>',iso:Gt("M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5"),top:'<rect x="5" y="5" width="14" height="14" rx="2"/>'+Gt("M5 12h14"),front:'<rect x="4" y="7" width="16" height="10" rx="2"/>',side:Gt("M8 4v16M8 4l8 4v8l-8 4"),xray:'<circle cx="12" cy="12" r="8"/>'+Gt("M12 4a8 8 0 0 1 0 16z"),ghost:Gt("M6 20V11a6 6 0 0 1 12 0v9l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5z")+'<circle cx="10" cy="11" r=".8" class="fill"/><circle cx="14" cy="11" r=".8" class="fill"/>',edges:Gt("M4 8l8-4 8 4v8l-8 4-8-4z"),explode:Gt("M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"),section:Gt("M4 20L20 4")+'<rect x="4" y="4" width="16" height="16" rx="2"/>',measure:Gt("M3 16L16 3l5 5L8 21zM7 12l2 2M10 9l3 3M13 6l2 2"),overhang:Gt("M5 4h14v5h-5v11h-4V9H5zM2 20h20M7 12l-3 3M17 12l3 3"),shot:Gt("M4 8h3l2-2h6l2 2h3v11H4z")+'<circle cx="12" cy="13" r="3.5"/>',help:'<circle cx="12" cy="12" r="9"/>'+Gt("M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17h.01"),list:Gt("M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"),info:'<circle cx="12" cy="12" r="9"/>'+Gt("M12 11v6M12 7.5h.01"),drill:Gt("M4 4h9v5H4zM13 6h3l4 1-4 1h-3M8.5 9v4M7 13h3l-1.5 7z"),check:Gt("M5 12.5l4.5 4.5L19 7"),warn:Gt("M12 4l9 16H3zM12 10v4M12 17h.01"),close:Gt("M6 6l12 12M18 6L6 18"),layers:Gt("M12 4l9 5-9 5-9-5zM3 14l9 5 9-5"),box:Gt("M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10"),dot:'<circle cx="12" cy="12" r="3" class="fill"/>',plus:Gt("M12 5v14M5 12h14"),refresh:Gt("M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"),eye:Gt("M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z")+'<circle cx="12" cy="12" r="3"/>',eyefade:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" stroke-dasharray="3 2.5"/><circle cx="12" cy="12" r="3" stroke-dasharray="2 2"/>',eyeoff:Gt("M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z")+Gt("M4 4l16 16"),isolate:'<rect x="3.5" y="3.5" width="17" height="17" stroke-dasharray="3 3"/><rect x="9" y="9" width="6" height="6"/>',focus:Gt("M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5")+'<circle cx="12" cy="12" r="2"/>',undo:Gt("M9 5L4 10l5 5M4 10h9a6 6 0 0 1 0 10h-2"),redo:Gt("M15 5l5 5-5 5M20 10h-9a6 6 0 0 0 0 10h2"),nextstep:'<rect x="4.5" y="4.5" width="15" height="15" stroke-dasharray="3 3"/>'+Gt("M8.5 12h7M12.5 9l3 3-3 3"),link:Gt("M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"),down:Gt("M6 9l6 6 6-6"),labels:Gt("M4 6h4M4 12h4M4 18h4M11 6h9M11 12h9M11 18h9"),more:'<circle cx="5" cy="12" r="1.6" class="fill"/><circle cx="12" cy="12" r="1.6" class="fill"/><circle cx="19" cy="12" r="1.6" class="fill"/>',open:Gt("M3 7h7l2 2h9v10H3zM12 17v-6M9 14l3-3 3 3"),files:Gt("M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"),printer:Gt("M7 9V3h10v6M5 9h14v7H5zM8 14h8v7H8z"),copy:'<rect x="8" y="8" width="12" height="12"/>'+Gt("M4 16V4h12")};var km=new TextDecoder;function Bm(i,t){let e=new DataView(i.buffer,i.byteOffset,i.byteLength),n=e.getUint32(t,!0),s=t+4,r=e.getUint16(s,!0),o=km.decode(i.subarray(s+2,s+2+r));s+=2+r;let a=e.getUint32(s,!0),c=e.getUint32(s+4,!0),l=e.getUint32(s+8,!0),h=e.getUint32(s+12,!0);s+=16;let f=[0,1,2,3,4,5].map(y=>e.getFloat32(s+y*4,!0));s+=24;let d=new Uint16Array(i.slice(s,s+a*6).buffer);s+=a*6;let u=h&1?2:4,m=h&1?Uint16Array:Uint32Array,x=new m(i.slice(s,s+c*3*u).buffer);s+=c*3*u;let p=new m(i.slice(s,s+l*2*u).buffer),g=new Float32Array(a*3);for(let y=0;y<3;y++){let E=f[y],M=(f[y+3]-f[y])/65535;for(let T=y;T<d.length;T+=3)g[T]=E+d[T]*M}return{mesh:{id:o,positions:g,indices:x,edges:p,bbox:f,nv:a,nf:c,ne:l},next:t+4+n}}function zm(i){let t=String.fromCharCode(i[0],i[1],i[2],i[3]);if(t!=="VPK1")throw new Error("not a VPK1 mesh pack (magic "+JSON.stringify(t)+")")}async function Ou(i,t){let e=new Uint8Array(65536),n=0,s=0,r=-1,o=0;for await(let a of i){if(n+a.length>e.length){let c=n-s,l=new Uint8Array(Math.max(e.length*2,c+a.length));l.set(e.subarray(s,n)),e=l,n=c,s=0}for(e.set(a,n),n+=a.length,r<0&&n-s>=8&&(zm(e.subarray(s)),r=new DataView(e.buffer).getUint32(s+4,!0),s+=8);r>=0&&o<r&&n-s>=4;){let c=new DataView(e.buffer).getUint32(s,!0);if(n-s<4+c)break;let{mesh:l,next:h}=Bm(e.subarray(0,n),s);s=h,t(l,o++,r)}}if(r<0||o!==r)throw new Error(`mesh pack ended early (${o} of ${r} records)`);return r}var go=new URLSearchParams(typeof location<"u"?location.search:"");function Hm(i,t=typeof location<"u"?location:null){if(!i||!t)return null;let e;try{e=new URL(i,t.href)}catch{return null}return e.protocol!=="http:"&&e.protocol!=="https:"?null:e.origin===t.origin||["localhost","127.0.0.1","[::1]"].includes(t.hostname)?e.href:null}var xo=null;function ku(i){xo=i?"viewer-"+i:null}async function Bu(i){if(xo&&typeof caches<"u")try{let t=await caches.open(xo),e=await t.match(i);if(e)return e;let n=await fetch(i);return n.ok&&(t.put(i,n.clone()).catch(()=>{}),Vm()),n}catch{}return fetch(i)}var Fu=!1;function Vm(){Fu||(Fu=!0,caches.keys().then(i=>i.filter(t=>t.startsWith("viewer-")&&t!==xo).forEach(t=>caches.delete(t))).catch(()=>{}))}async function*zu(i){let t=i.getReader(),e=await t.read();if(e.done)return;if(!(e.value[0]===31&&e.value[1]===139))for(yield e.value;;){let{value:o,done:a}=await t.read();if(a)return;yield o}if(typeof DecompressionStream>"u")throw new Error("this browser cannot unpack gzip (needs Chrome 80+, Firefox 113+ or Safari 16.4+)");let r=new ReadableStream({start(o){o.enqueue(e.value)},async pull(o){let{value:a,done:c}=await t.read();c?o.close():o.enqueue(a)}}).pipeThrough(new DecompressionStream("gzip")).getReader();for(;;){let{value:o,done:a}=await r.read();if(a)return;yield o}}async function Gm(i){let t=[],e=0;for await(let r of zu(i))t.push(r),e+=r.length;let n=new Uint8Array(e),s=0;for(let r of t)n.set(r,s),s+=r.length;return n}async function er(i,{cache:t=!1}={}){for(let e of[i+".gz",i])try{let n=t?await Bu(e):await fetch(e,{cache:"no-cache"});if(!n.ok)continue;let s=e.endsWith(".gz")?await Gm(n.body):new Uint8Array(await n.arrayBuffer());return JSON.parse(new TextDecoder().decode(s))}catch{}return null}var nr=new Map,os=new Map,Hi=new Map;function Hu(i){nr.set(i.id,i);for(let t of os.get(i.id)||[])t(i);os.delete(i.id)}function Vu(){nr.clear(),os.clear(),Hi.clear()}function Gu(i,t=null){for(let e of i)Hu(e);t&&Hi.set(t,Promise.resolve(i.length))}function ir(i){return nr.has(i)?Promise.resolve(nr.get(i)):new Promise(t=>{os.has(i)||os.set(i,[]),os.get(i).push(t)})}var Wu=i=>nr.has(i);function _o(i,t){return Hi.has(i)?t&&Hi.get(i).then(e=>t(null,e-1,e)).catch(()=>{}):Hi.set(i,(async()=>{let e=await Bu(i);if(!e.ok)throw new Error(`${i.split("/").slice(-2).join("/")}: HTTP ${e.status}`);return Ou(zu(e.body),(n,s,r)=>{Hu(n),t&&t(n,s,r)})})().catch(e=>{throw Hi.delete(i),e})),Hi.get(i)}async function Xu(){let i=[];if(go.get("data")){let t=Hm(go.get("data"));t?i.push(t):console.warn("?data= ignored: only this site's own data can be opened by link")}if(go.get("project")&&i.push(`../../projects/${go.get("project")}/exports/viewer`),!i.length){try{let t=await fetch("./projects.json",{cache:"no-cache"});if(t.ok){let e=await t.json();if(e.bundled&&e.base)i.push(e.base);else return null}}catch{}i.length||i.push("./data")}for(let t of i){let e=t.replace(/\/$/,""),n=await er(e+"/index.json");if(n)return{base:e,idx:n}}try{let t=await(await fetch("../../projects/")).text();for(let e of t.matchAll(/href="([^"/.][^"/]*)\/?"/g)){let n=`../../projects/${decodeURIComponent(e[1])}/exports/viewer`,s=await er(n+"/index.json");if(s)return{base:n,idx:s}}}catch{}return null}var En=Object.freeze({compressedInput:104857600,entries:500,looseEntries:5e3,entryBytes:52428800,sessionBytes:157286400,expansionRatio:100,expansionFloor:1048576,comment:65536,pathLength:255,nesting:2,jsonBytes:5242880,jsonDepth:64,jsonKeys:25e4,string:2e3,triangles:2e6,vertices:3e6,renderedTriangles:5e6,componentInstances:2e3,componentDepth:16,xmlDepth:64,xmlAttributes:64,xmlText:1048576,xmlComment:65536,coordinate:1e6,workerIdleMs:1e4,workerCeilingMs:45e3,progressEveryMs:100,cadInput:41943040,cadBodies:2e3,longCeilingMs:3e5});function $u(i){let t=i.slice(i.lastIndexOf("/")+1),e=t.lastIndexOf(".");return e>0?t.slice(e+1).toLowerCase():""}function qu(i,t=En.string){return typeof i!="string"?"":i.replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,"").slice(0,t)}var uc=Object.freeze([{kind:"3mf",ext:["3mf"],label:"3MF model"},{kind:"stl",ext:["stl"],label:"STL mesh"},{kind:"step",ext:["step","stp","stpz"],label:"STEP CAD model"},{kind:"iges",ext:["iges","igs"],label:"IGES CAD model"},{kind:"brep",ext:["brep","brp"],label:"BREP CAD model"},{kind:"fcstd",ext:["fcstd"],label:"FreeCAD model"},{kind:"obj",ext:["obj"],label:"OBJ mesh"},{kind:"ply",ext:["ply"],label:"PLY mesh"},{kind:"off",ext:["off"],label:"OFF mesh"},{kind:"amf",ext:["amf"],label:"AMF model"},{kind:"gltf",ext:["glb","gltf"],label:"glTF model"}]),Wm=new Map(uc.flatMap(i=>i.ext.map(t=>[t,i.kind]))),Yu=Object.freeze(["zip",...uc.flatMap(i=>i.ext)]),Zu=i=>Wm.get($u(i))||null,ju=i=>uc.find(t=>t.kind===i)?.label||"Zip with model files",yo="Export it as STEP from that program, then open the STEP file here.",zM=new Map([...["f3d","f3z"].map(i=>[i,`This is a Fusion file, which only Fusion can read. ${yo}`]),...["sldprt","sldasm","slddrw"].map(i=>[i,`This is a SolidWorks file, which only SolidWorks can read. ${yo}`]),...["ipt","iam"].map(i=>[i,`This is an Inventor file, which only Inventor can read. ${yo}`]),...["catpart","catproduct","prt","asm","par","x_t","x_b","sat","3dm","skp","dwg"].map(i=>[i,`A .${i} file belongs to one CAD program. ${yo}`]),["scad","This is OpenSCAD source text, not a shape yet. Render it in OpenSCAD and export an STL or 3MF."],["dxf","A DXF is a flat drawing. Open the 3D model it came from instead."],["blend","This is a Blender project. Export an STL, OBJ or GLB from Blender."],...["fbx","dae","3ds","max","usdz","wrl"].map(i=>[i,`A .${i} file cannot be opened here. Export an OBJ, GLB or STL from the program that made it.`]),...["gcode","bgcode","gco"].map(i=>[i,"This file holds printer movements, not a shape. Open the 3MF or STL it was sliced from."])]);var Xm=i=>typeof matchMedia=="function"&&matchMedia(i).matches;var _i=()=>Xm("(pointer: coarse)"),Ju=()=>_i()?null:Yu.map(i=>"."+i).join()+",application/zip,model/3mf,model/stl,model/step,model/gltf-binary,model/obj";var Ii={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Pi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Dd=0,Gc=1,Nd=2;var Gr=1,Ud=2,Fs=3,Li=0,en=1,$e=2,Yi=0,ks=1,Wc=2,Xc=3,$c=4,Od=5;var Zi=100,Fd=101,kd=102,Bd=103,zd=104,Hd=200,Vd=201,Gd=202,Wd=203,qc=204,Yc=205,Xd=206,$d=207,qd=208,Yd=209,Zd=210,jd=211,Jd=212,Kd=213,Qd=214,Zo=0,jo=1,Jo=2,Es=3,Ko=4,Qo=5,ta=6,ea=7,Zc=0,tf=1,ef=2,Vn=0,jc=1,Jc=2,Kc=3,Qc=4,th=5,eh=6,nh=7;var ih=300,ji=301,Bs=302,Ra=303,Ia=304,na=1e3,Bn=1001,ia=1002,ke=1003,nf=1004;var Wr=1005;var Qe=1006,Pa=1007;var ui=1008;var sn=1009,sh=1010,rh=1011,zs=1012,La=1013,Dn=1014,Nn=1015,Un=1016,Da=1017,Na=1018,Ji=1020,oh=35902,ah=35899,lh=1021,ch=1022,On=1023,ai=1026,di=1027,hh=1028,Ua=1029,Di=1030,Oa=1031;var Fa=1033,Xr=33776,$r=33777,qr=33778,Yr=33779,ka=35840,Ba=35841,za=35842,Ha=35843,Va=36196,Ga=37492,Wa=37496,Xa=37488,$a=37489,Zr=37490,qa=37491,Ya=37808,Za=37809,ja=37810,Ja=37811,Ka=37812,Qa=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,ll=36492,cl=36494,hl=36495,ul=36283,dl=36284,jr=36285,fl=36286;var gr=2300,sa=2301,qo=2302,Nc=2303,Uc=2400,Oc=2401,Fc=2402;var sf=3200;var pl=0,rf=1,fi="",je="srgb",xr="srgb-linear",_r="linear",re="srgb";var Yo=7680;var of=519,af=512,lf=513,cf=514,uh=515,hf=516,uf=517,dh=518,fh=519,ph=35044;var mh="300 es",bn=2e3,Ts=2001;function $m(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function df(){let i=yr("canvas");return i.style.display="block",i}var Ku={},As=null;function vr(...i){let t="THREE."+i.shift();As?As("log",t,...i):console.log(t,...i)}function ff(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Lt(...i){i=ff(i);let t="THREE."+i.shift();if(As)As("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ut(...i){i=ff(i);let t="THREE."+i.shift();if(As)As("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function fr(...i){let t=i.join(" ");t in Ku||(Ku[t]=!0,Lt(...i))}function pf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var mf={[Zo]:Zo,[Jo]:ta,[Ko]:Ko,[Es]:Qo,[jo]:jo,[ta]:Jo,[ea]:ea,[Qo]:Es},Rn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qu=1234567,pr=Math.PI/180,Cs=180/Math.PI;function Ni(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function gh(i,t){return(i%t+t)%t}function Ym(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Zm(i,t,e){return i!==t?(e-i)/(t-i):0}function mr(i,t,e){return(1-e)*i+e*t}function jm(i,t,e,n){return mr(i,t,1-Math.exp(-e*n))}function Jm(i,t=1){return t-Math.abs(gh(i,t*2)-t)}function Km(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Qm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function tg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function eg(i,t){return i+Math.random()*(t-i)}function ng(i){return i*(.5-Math.random())}function ig(i){i!==void 0&&(Qu=i);let t=Qu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sg(i){return i*pr}function rg(i){return i*Cs}function og(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ag(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),u=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*f,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*u,a*l);break;case"YXY":i.set(c*u,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*u,a*h,a*l);break;default:Lt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ml(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _h(i,t){if(t.constructor===Float32Array)return i;let e=ml(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yh(i,t){if(t.constructor===Float32Array)return i;let e=ml(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var vh={DEG2RAD:pr,RAD2DEG:Cs,generateUUID:Ni,clamp:qt,euclideanModulo:gh,mapLinear:Ym,inverseLerp:Zm,lerp:mr,damp:jm,pingpong:Jm,smoothstep:Km,smootherstep:Qm,randInt:tg,randFloat:eg,randFloatSpread:ng,seededRandom:ig,degToRad:sg,radToDeg:rg,isPowerOfTwo:og,ceilPowerOfTwo:ag,floorPowerOfTwo:xh,setQuaternionFromProperEuler:lg,normalize:yh,denormalize:_h},Eh=class Eh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Eh.prototype.isVector2=!0;var At=Eh,cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],u=r[o+1],m=r[o+2],x=r[o+3];if(f!==x||c!==d||l!==u||h!==m){let p=c*d+l*u+h*m+f*x;p<0&&(d=-d,u=-u,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),E=Math.sin(y);g=Math.sin(g*y)/E,a=Math.sin(a*y)/E,c=c*g+d*a,l=l*g+u*a,h=h*g+m*a,f=f*g+x*a}else{c=c*g+d*a,l=l*g+u*a,h=h*g+m*a,f=f*g+x*a;let y=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=y,l*=y,h*=y,f*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*f+c*u-l*d,t[e+1]=c*m+h*d+l*f-a*u,t[e+2]=l*m+h*u+a*d-c*f,t[e+3]=h*m-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),d=c(n/2),u=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"YZX":this._x=d*h*f+l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f-d*u*m;break;case"XZY":this._x=d*h*f-l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f+d*u*m;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Th=class Th{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(td.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(td.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dc.copy(this).projectOnVector(t),this.sub(dc)}reflect(t){return this.sub(dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Th.prototype.isVector3=!0;var O=Th,dc=new O,td=new cn,Ah=class Ah{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],x=s[0],p=s[3],g=s[6],y=s[1],E=s[4],M=s[7],T=s[2],A=s[5],v=s[8];return r[0]=o*x+a*y+c*T,r[3]=o*p+a*E+c*A,r[6]=o*g+a*M+c*v,r[1]=l*x+h*y+f*T,r[4]=l*p+h*E+f*A,r[7]=l*g+h*M+f*v,r[2]=d*x+u*y+m*T,r[5]=d*p+u*E+m*A,r[8]=d*g+u*M+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,m=e*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(t,e)),this}rotate(t){return fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-t)),this}translate(t,e){return fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ah.prototype.isMatrix3=!0;var kt=Ah,fc=new kt,ed=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nd=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cg(){let i={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===re&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?_r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xr]:{primaries:t,whitePoint:n,transfer:_r,toXYZ:ed,fromXYZ:nd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:re,toXYZ:ed,fromXYZ:nd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var jt=cg();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,ra=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{as===void 0&&(as=yr("canvas")),as.width=t.width,as.height=t.height;let s=as.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=as}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hg=0,Rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pc(s[o].image)):r.push(pc(s[o]))}else r=pc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var ug=0,mc=new O,tn=class i extends Rn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=Qe,o=ui,a=On,c=sn,l=i.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Ni(),this.name="",this.source=new Rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mc).x}get height(){return this.source.getSize(mc).y}get depth(){return this.source.getSize(mc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case na:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case na:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=ih;tn.DEFAULT_ANISOTROPY=1;var Ch=class Ch{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,M=(u+1)/2,T=(g+1)/2,A=(h+d)/4,v=(f+x)/4,w=(m+p)/4;return E>M&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=A/n,r=v/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=w/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(f-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ch.prototype.isVector4=!0;var ye=Ch,oa=class extends Rn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends oa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},br=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var aa=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ca=class Ca{constructor(t,e,n,s,r,o,a,c,l,h,f,d,u,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,d,u,m,x,p)}set(t,e,n,s,r,o,a,c,l,h,f,d,u,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ca().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),o=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,m=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+m*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=m+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,u=c*f,m=l*h,x=l*f;e[0]=d+x*a,e[4]=m*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,u=c*f,m=l*h,x=l*f;e[0]=d-x*a,e[4]=-o*f,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,u=o*f,m=a*h,x=a*f;e[0]=c*h,e[4]=m*l-u,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=u*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-d*f,e[8]=m*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+m,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*c,u=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dg,t,fg)}lookAt(t,e,n){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),yi.crossVectors(n,an),yi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),yi.crossVectors(n,an)),yi.normalize(),vo.crossVectors(an,yi),s[0]=yi.x,s[4]=vo.x,s[8]=an.x,s[1]=yi.y,s[5]=vo.y,s[9]=an.y,s[2]=yi.z,s[6]=vo.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],x=n[6],p=n[10],g=n[14],y=n[3],E=n[7],M=n[11],T=n[15],A=s[0],v=s[4],w=s[8],L=s[12],I=s[1],N=s[5],k=s[9],W=s[13],P=s[2],G=s[6],X=s[10],V=s[14],et=s[3],q=s[7],tt=s[11],nt=s[15];return r[0]=o*A+a*I+c*P+l*et,r[4]=o*v+a*N+c*G+l*q,r[8]=o*w+a*k+c*X+l*tt,r[12]=o*L+a*W+c*V+l*nt,r[1]=h*A+f*I+d*P+u*et,r[5]=h*v+f*N+d*G+u*q,r[9]=h*w+f*k+d*X+u*tt,r[13]=h*L+f*W+d*V+u*nt,r[2]=m*A+x*I+p*P+g*et,r[6]=m*v+x*N+p*G+g*q,r[10]=m*w+x*k+p*X+g*tt,r[14]=m*L+x*W+p*V+g*nt,r[3]=y*A+E*I+M*P+T*et,r[7]=y*v+E*N+M*G+T*q,r[11]=y*w+E*k+M*X+T*tt,r[15]=y*L+E*W+M*V+T*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],x=t[7],p=t[11],g=t[15],y=c*u-l*d,E=a*u-l*f,M=a*d-c*f,T=o*u-l*h,A=o*d-c*h,v=o*f-a*h;return e*(x*y-p*E+g*M)-n*(m*y-p*T+g*A)+s*(m*E-x*T+g*v)-r*(m*M-x*A+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],x=t[13],p=t[14],g=t[15],y=e*a-n*o,E=e*c-s*o,M=e*l-r*o,T=n*c-s*a,A=n*l-r*a,v=s*l-r*c,w=h*x-f*m,L=h*p-d*m,I=h*g-u*m,N=f*p-d*x,k=f*g-u*x,W=d*g-u*p,P=y*W-E*k+M*N+T*I-A*L+v*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/P;return t[0]=(a*W-c*k+l*N)*G,t[1]=(s*k-n*W-r*N)*G,t[2]=(x*v-p*A+g*T)*G,t[3]=(d*A-f*v-u*T)*G,t[4]=(c*I-o*W-l*L)*G,t[5]=(e*W-s*I+r*L)*G,t[6]=(p*M-m*v-g*E)*G,t[7]=(h*v-d*M+u*E)*G,t[8]=(o*k-a*I+l*w)*G,t[9]=(n*I-e*k-r*w)*G,t[10]=(m*A-x*M+g*y)*G,t[11]=(f*M-h*A-u*y)*G,t[12]=(a*L-o*N-c*w)*G,t[13]=(e*N-n*L+s*w)*G,t[14]=(x*E-m*T-p*y)*G,t[15]=(h*T-f*E+d*y)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,m=r*f,x=o*h,p=o*f,g=a*f,y=c*l,E=c*h,M=c*f,T=n.x,A=n.y,v=n.z;return s[0]=(1-(x+g))*T,s[1]=(u+M)*T,s[2]=(m-E)*T,s[3]=0,s[4]=(u-M)*A,s[5]=(1-(d+g))*A,s[6]=(p+y)*A,s[7]=0,s[8]=(m+E)*v,s[9]=(p-y)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ls.set(s[0],s[1],s[2]).length(),a=ls.set(s[4],s[5],s[6]).length(),c=ls.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Tn.copy(this);let l=1/o,h=1/a,f=1/c;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=f,Tn.elements[9]*=f,Tn.elements[10]*=f,e.setFromRotationMatrix(Tn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=bn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===bn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ts)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=bn,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===bn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ts)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ca.prototype.isMatrix4=!0;var oe=Ca,ls=new O,Tn=new oe,dg=new O(0,0,0),fg=new O(1,1,1),yi=new O,vo=new O,an=new O,id=new oe,sd=new cn,li=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return id.makeRotationFromQuaternion(t),this.setFromRotationMatrix(id,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sd.setFromEuler(this),this.setFromQuaternion(sd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pg=0,rd=new O,cs=new cn,ti=new oe,bo=new O,rr=new O,mg=new O,gg=new cn,od=new O(1,0,0),ad=new O(0,1,0),ld=new O(0,0,1),cd={type:"added"},xg={type:"removed"},hs={type:"childadded",child:null},gc={type:"childremoved",child:null},Ie=class i extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new li,n=new cn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new kt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(od,t)}rotateY(t){return this.rotateOnAxis(ad,t)}rotateZ(t){return this.rotateOnAxis(ld,t)}translateOnAxis(t,e){return rd.copy(t).applyQuaternion(this.quaternion),this.position.add(rd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(od,t)}translateY(t){return this.translateOnAxis(ad,t)}translateZ(t){return this.translateOnAxis(ld,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?bo.copy(t):bo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(rr,bo,this.up):ti.lookAt(bo,rr,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(ti),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cd),hs.child=t,this.dispatchEvent(hs),hs.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xg),gc.child=t,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cd),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,mg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,gg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ie.DEFAULT_UP=new O(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ke=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},_g={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;l.inputState.pinching&&d>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function xc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=gh(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xc(o,r,t+1/3),this.g=xc(o,r,t),this.b=xc(o,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return jt.workingToColorSpace(Xe.copy(this),t),Math.round(qt(Xe.r*255,0,255))*65536+Math.round(qt(Xe.g*255,0,255))*256+Math.round(qt(Xe.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=je){jt.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Mo);let n=mr(vi.h,Mo.h,e),s=mr(vi.s,Mo.s,e),r=mr(vi.l,Mo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Nt;Nt.NAMES=gf;var Mr=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},An=new O,ei=new O,_c=new O,ni=new O,us=new O,ds=new O,hd=new O,yc=new O,vc=new O,bc=new O,Mc=new ye,Sc=new ye,wc=new ye,ri=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),An.subVectors(t,e),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){An.subVectors(s,e),ei.subVectors(n,e),_c.subVectors(t,e);let o=An.dot(An),a=An.dot(ei),c=An.dot(_c),l=ei.dot(ei),h=ei.dot(_c),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ni.x),c.addScaledVector(o,ni.y),c.addScaledVector(a,ni.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Mc.setScalar(0),Sc.setScalar(0),wc.setScalar(0),Mc.fromBufferAttribute(t,e),Sc.fromBufferAttribute(t,n),wc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Mc,r.x),o.addScaledVector(Sc,r.y),o.addScaledVector(wc,r.z),o}static isFrontFacing(t,e,n,s){return An.subVectors(n,e),ei.subVectors(t,e),An.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),An.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;us.subVectors(s,n),ds.subVectors(r,n),yc.subVectors(t,n);let c=us.dot(yc),l=ds.dot(yc);if(c<=0&&l<=0)return e.copy(n);vc.subVectors(t,s);let h=us.dot(vc),f=ds.dot(vc);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(us,o);bc.subVectors(t,r);let u=us.dot(bc),m=ds.dot(bc);if(m>=0&&u<=m)return e.copy(r);let x=u*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(ds,a);let p=h*m-u*f;if(p<=0&&f-h>=0&&u-m>=0)return hd.subVectors(r,s),a=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(hd,a);let g=1/(p+x+d);return o=x*g,a=d*g,e.copy(n).addScaledVector(us,o).addScaledVector(ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),So.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),So.copy(n.boundingBox)),So.applyMatrix4(t.matrixWorld),this.union(So)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(or),wo.subVectors(this.max,or),fs.subVectors(t.a,or),ps.subVectors(t.b,or),ms.subVectors(t.c,or),bi.subVectors(ps,fs),Mi.subVectors(ms,ps),Vi.subVectors(fs,ms);let e=[0,-bi.z,bi.y,0,-Mi.z,Mi.y,0,-Vi.z,Vi.y,bi.z,0,-bi.x,Mi.z,0,-Mi.x,Vi.z,0,-Vi.x,-bi.y,bi.x,0,-Mi.y,Mi.x,0,-Vi.y,Vi.x,0];return!Ec(e,fs,ps,ms,wo)||(e=[1,0,0,0,1,0,0,0,1],!Ec(e,fs,ps,ms,wo))?!1:(Eo.crossVectors(bi,Mi),e=[Eo.x,Eo.y,Eo.z],Ec(e,fs,ps,ms,wo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new O,new O,new O,new O,new O,new O,new O,new O],Cn=new O,So=new Mn,fs=new O,ps=new O,ms=new O,bi=new O,Mi=new O,Vi=new O,or=new O,wo=new O,Eo=new O,Gi=new O;function Ec(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gi.fromArray(i,r);let a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),c=t.dot(Gi),l=e.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ae=new O,To=new At,yg=0,He=class extends Rn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ph,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=t!==void 0?ml(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_h(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yh(t,this.array)}};var Sr=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wr=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},vg=new Mn,ar=new O,Tc=new O,zn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);let e=ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(Tc)),this.expandByPoint(ar.copy(t.center).sub(Tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bg=0,vn=new oe,Ac=new Ie,gs=new O,ln=new Mn,lr=new Mn,Fe=new O,we=class i extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($m(t)?wr:Sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Ac.lookAt(t),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(ln.min,lr.min),ln.expandByPoint(Fe),Fe.addVectors(ln.max,lr.max),ln.expandByPoint(Fe)):(ln.expandByPoint(lr.min),ln.expandByPoint(lr.max))}ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Fe.fromBufferAttribute(a,l),c&&(gs.fromBufferAttribute(t,l),Fe.add(gs)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new O,c[L]=new O;let h=new O,f=new O,d=new O,u=new At,m=new At,x=new At,p=new O,g=new O;function y(L,I,N){l[L]=l[I]=l[N]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,I),d.fromBufferAttribute(n,N),u.fromBufferAttribute(r,L),m.fromBufferAttribute(r,I),x.fromBufferAttribute(r,N),f.sub(h),d.sub(h),m.sub(u),x.sub(u);let k=1/(m.x*x.y-x.x*m.y);isFinite(k)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(k),g.copy(d).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(k),a[L].add(p),a[I].add(p),a[N].add(p),c[L].add(g),c[I].add(g),c[N].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,I=E.length;L<I;++L){let N=E[L],k=N.start,W=N.count;for(let P=k,G=k+W;P<G;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let M=new O,T=new O,A=new O,v=new O;function w(L){A.fromBufferAttribute(s,L),v.copy(A);let I=a[L];M.copy(I),M.sub(A.multiplyScalar(A.dot(I))).normalize(),T.crossVectors(v,I);let k=T.dot(c[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,k)}for(let L=0,I=n.count;L<I;++L)l[L]&&w(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,f=new O;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,m=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let g=0;g<h;g++)d[m++]=l[u++]}return new He(d,h,f)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=t(d,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},la=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ph,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ud(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ud(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ud(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ze=new O,Er=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ml(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new He(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_h(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yh(t,this.data.array)}},Cc=new O,Mg=new O,Sg=new kt,ze=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cc.subVectors(n,e).cross(Mg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sg.getNormalMatrix(t),s=this.coplanarPoint(Cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wg=0,In=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=ks,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Yc,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ze().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ls=class extends In{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xs,cr=new O,_s=new O,ys=new O,vs=new At,hr=new At,xf=new oe,Ao=new O,ur=new O,Co=new O,dd=new At,Rc=new At,fd=new At,Tr=class extends Ie{constructor(t=new Ls){if(super(),this.isSprite=!0,this.type="Sprite",xs===void 0){xs=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new la(e,5);xs.setIndex([0,1,2,0,2,3]),xs.setAttribute("position",new Er(n,3,0,!1)),xs.setAttribute("uv",new Er(n,2,3,!1))}this.geometry=xs,this.material=t,this.center=new At(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ut('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_s.setFromMatrixScale(this.matrixWorld),xf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_s.multiplyScalar(-ys.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ro(Ao.set(-.5,-.5,0),ys,o,_s,s,r),Ro(ur.set(.5,-.5,0),ys,o,_s,s,r),Ro(Co.set(.5,.5,0),ys,o,_s,s,r),dd.set(0,0),Rc.set(1,0),fd.set(1,1);let a=t.ray.intersectTriangle(Ao,ur,Co,!1,cr);if(a===null&&(Ro(ur.set(-.5,.5,0),ys,o,_s,s,r),Rc.set(0,1),a=t.ray.intersectTriangle(Ao,Co,ur,!1,cr),a===null))return;let c=t.ray.origin.distanceTo(cr);c<t.near||c>t.far||e.push({distance:c,point:cr.clone(),uv:ri.getInterpolation(cr,Ao,ur,Co,dd,Rc,fd,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ro(i,t,e,n,s,r){vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(hr.x=r*vs.x-s*vs.y,hr.y=s*vs.x+r*vs.y):hr.copy(vs),i.copy(t),i.x+=hr.x,i.y+=hr.y,i.applyMatrix4(xf)}var si=new O,Ic=new O,Io=new O,Po=new O,ci=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ic.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),Po.copy(this.origin).sub(Ic);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Io),a=Po.dot(this.direction),c=-Po.dot(Io),l=Po.lengthSq(),h=Math.abs(1-o*o),f,d,u,m;if(h>0)if(f=o*c-a,d=o*a-c,m=r*h,f>=0)if(d>=-m)if(d<=m){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=m?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ic).addScaledVector(Io,d),u}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,m=e.x-o.x,x=e.y-o.y,p=e.z-o.z,g=n.x-o.x,y=n.y-o.y,E=n.z-o.z,M=Math.abs(c),T=Math.abs(l),A=Math.abs(h),v,w,L,I,N,k,W,P,G,X,V,et;if(M>=T&&M>=A?(L=c,k=f,G=m,et=g,c>=0?(v=l,w=h,I=d,N=u,W=x,P=p,X=y,V=E):(v=h,w=l,I=u,N=d,W=p,P=x,X=E,V=y)):T>=A?(L=l,k=d,G=x,et=y,l>=0?(v=h,w=c,I=u,N=f,W=p,P=m,X=E,V=g):(v=c,w=h,I=f,N=u,W=m,P=p,X=g,V=E)):(L=h,k=u,G=p,et=E,h>=0?(v=c,w=l,I=f,N=d,W=m,P=x,X=g,V=y):(v=l,w=c,I=d,N=f,W=x,P=m,X=y,V=g)),L===0)return null;let q=v/L,tt=w/L,nt=1/L,bt=I-q*k,Ot=N-tt*k,j=W-q*G,mt=P-tt*G,vt=X-q*et,Ct=V-tt*et,gt=vt*mt-Ct*j,Ft=bt*Ct-Ot*vt,ge=j*Ot-mt*bt;if(s){if(gt<0||Ft<0||ge<0)return null}else if((gt<0||Ft<0||ge<0)&&(gt>0||Ft>0||ge>0))return null;let Pt=gt+Ft+ge;if(Pt===0)return null;let ee=nt*(gt*k+Ft*G+ge*et);return(Pt>0?ee<0:ee>0)?null:this.at(ee/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wi=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pd=new oe,Wi=new ci,Lo=new zn,md=new O,Do=new O,No=new O,Uo=new O,Pc=new O,Oo=new O,gd=new O,Fo=new O,Ee=class extends Ie{constructor(t=new we,e=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Oo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Pc.fromBufferAttribute(f,t),o?Oo.addScaledVector(Pc,h):Oo.addScaledVector(Pc.sub(e),h))}e.add(Oo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(Lo.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Lo,md)===null||Wi.origin.distanceToSquared(md)>(t.far-t.near)**2))&&(pd.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(pd),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],y=Math.max(p.start,u.start),E=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let M=y,T=E;M<T;M+=3){let A=a.getX(M),v=a.getX(M+1),w=a.getX(M+2);s=ko(this,g,t,n,l,h,f,A,v,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let p=m,g=x;p<g;p+=3){let y=a.getX(p),E=a.getX(p+1),M=a.getX(p+2);s=ko(this,o,t,n,l,h,f,y,E,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],y=Math.max(p.start,u.start),E=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let M=y,T=E;M<T;M+=3){let A=M,v=M+1,w=M+2;s=ko(this,g,t,n,l,h,f,A,v,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let p=m,g=x;p<g;p+=3){let y=p,E=p+1,M=p+2;s=ko(this,o,t,n,l,h,f,y,E,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Eg(i,t,e,n,s,r,o,a){let c;if(t.side===en?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Li,a),c===null)return null;Fo.copy(a),Fo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Fo);return l<e.near||l>e.far?null:{distance:l,point:Fo.clone(),object:i}}function ko(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Do),i.getVertexPosition(c,No),i.getVertexPosition(l,Uo);let h=Eg(i,t,e,n,Do,No,Uo,gd);if(h){let f=new O;ri.getBarycoord(gd,Do,No,Uo,f),s&&(h.uv=ri.getInterpolatedAttribute(s,a,c,l,f,new At)),r&&(h.uv1=ri.getInterpolatedAttribute(r,a,c,l,f,new At)),o&&(h.normal=ri.getInterpolatedAttribute(o,a,c,l,f,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};ri.getNormal(Do,No,Uo,d.normal),h.face=d,h.barycoord=f}return h}var ca=class extends tn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ke,h=ke,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xi=new zn,Tg=new At(.5,.5),Bo=new O,Ei=class{constructor(t=new ze,e=new ze,n=new ze,s=new ze,r=new ze,o=new ze){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],x=r[9],p=r[10],g=r[11],y=r[12],E=r[13],M=r[14],T=r[15];if(s[0].setComponents(l-o,u-h,g-m,T-y).normalize(),s[1].setComponents(l+o,u+h,g+m,T+y).normalize(),s[2].setComponents(l+a,u+f,g+x,T+E).normalize(),s[3].setComponents(l-a,u-f,g-x,T-E).normalize(),n)s[4].setComponents(c,d,p,M).normalize(),s[5].setComponents(l-c,u-d,g-p,T-M).normalize();else if(s[4].setComponents(l-c,u-d,g-p,T-M).normalize(),e===bn)s[5].setComponents(l+c,u+d,g+p,T+M).normalize();else if(e===Ts)s[5].setComponents(c,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);let e=Tg.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Bo.x=s.normal.x>0?t.max.x:t.min.x,Bo.y=s.normal.y>0?t.max.y:t.min.y,Bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xd=new oe,ha=class i{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(xd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ei),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var un=class extends In{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ua=new O,da=new O,_d=new oe,dr=new ci,zo=new zn,Lc=new O,yd=new O,Ar=class extends Ie{constructor(t=new we,e=new un){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ua.fromBufferAttribute(e,s-1),da.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ua.distanceTo(da);t.setAttribute("lineDistance",new Me(n,1))}else Lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,t.ray.intersectsSphere(zo)===!1)return;_d.copy(s).invert(),dr.copy(t.ray).applyMatrix4(_d);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=u,p=m-1;x<p;x+=l){let g=h.getX(x),y=h.getX(x+1),E=Ho(this,t,dr,c,g,y,x);E&&e.push(E)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(u),g=Ho(this,t,dr,c,x,p,m-1);g&&e.push(g)}}else{let u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=u,p=m-1;x<p;x+=l){let g=Ho(this,t,dr,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Ho(this,t,dr,c,m-1,u,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ho(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ua.fromBufferAttribute(a,s),da.fromBufferAttribute(a,r),e.distanceSqToSegment(ua,da,Lc,yd)>n)return;Lc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Lc);if(!(l<t.near||l>t.far))return{distance:l,point:yd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var vd=new O,bd=new O,Pn=class extends Ar{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)vd.fromBufferAttribute(e,s),bd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+vd.distanceTo(bd);t.setAttribute("lineDistance",new Me(n,1))}else Lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Cr=class extends Ar{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ds=class extends In{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Md=new oe,kc=new ci,Vo=new zn,Go=new O,Rr=class extends Ie{constructor(t=new we,e=new Ds){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,t.ray.intersectsSphere(Vo)===!1)return;Md.copy(s).invert(),kc.copy(t.ray).applyMatrix4(Md);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let m=d,x=u;m<x;m++){let p=l.getX(m);Go.fromBufferAttribute(f,p),Sd(Go,p,c,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let m=d,x=u;m<x;m++)Go.fromBufferAttribute(f,m),Sd(Go,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sd(i,t,e,n,s,r,o){let a=kc.distanceSqToPoint(i);if(a<e){let c=new O;kc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ir=class extends tn{constructor(t=[],e=ji,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pr=class extends tn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class extends tn{constructor(t,e,n=Dn,s,r,o,a=ke,c=ke,l,h=ai,f=1){if(h!==ai&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Lr=class extends hi{constructor(t,e=Dn,n=ji,s,r,o=ke,a=ke,c,l=ai){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Dr=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ns=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(f,2));function m(x,p,g,y,E,M,T,A,v,w,L){let I=M/v,N=T/w,k=M/2,W=T/2,P=A/2,G=v+1,X=w+1,V=0,et=0,q=new O;for(let tt=0;tt<X;tt++){let nt=tt*N-W;for(let bt=0;bt<G;bt++){let Ot=bt*I-k;q[x]=Ot*y,q[p]=nt*E,q[g]=P,l.push(q.x,q.y,q.z),q[x]=0,q[p]=0,q[g]=A>0?1:-1,h.push(q.x,q.y,q.z),f.push(bt/v),f.push(1-tt/w),V+=1}}for(let tt=0;tt<w;tt++)for(let nt=0;nt<v;nt++){let bt=d+nt+G*tt,Ot=d+nt+G*(tt+1),j=d+(nt+1)+G*(tt+1),mt=d+(nt+1)+G*tt;c.push(bt,Ot,mt),c.push(Ot,j,mt),et+=6}a.addGroup(u,et,L),u+=et,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ti=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,x=[],p=n/2,g=0;y(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Me(f,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(u,2));function y(){let M=new O,T=new O,A=0,v=(e-t)/n;for(let w=0;w<=r;w++){let L=[],I=w/r,N=I*(e-t)+t;for(let k=0;k<=s;k++){let W=k/s,P=W*c+a,G=Math.sin(P),X=Math.cos(P);T.x=N*G,T.y=-I*n+p,T.z=N*X,f.push(T.x,T.y,T.z),M.set(G,v,X).normalize(),d.push(M.x,M.y,M.z),u.push(W,1-I),L.push(m++)}x.push(L)}for(let w=0;w<s;w++)for(let L=0;L<r;L++){let I=x[L][w],N=x[L+1][w],k=x[L+1][w+1],W=x[L][w+1];(t>0||L!==0)&&(h.push(I,N,W),A+=3),(e>0||L!==r-1)&&(h.push(N,k,W),A+=3)}l.addGroup(g,A,0),g+=A}function E(M){let T=m,A=new At,v=new O,w=0,L=M===!0?t:e,I=M===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,p*I,0),d.push(0,I,0),u.push(.5,.5),m++;let N=m;for(let k=0;k<=s;k++){let P=k/s*c+a,G=Math.cos(P),X=Math.sin(P);v.x=L*X,v.y=p*I,v.z=L*G,f.push(v.x,v.y,v.z),d.push(0,I,0),A.x=G*.5+.5,A.y=X*.5*I+.5,u.push(A.x,A.y),m++}for(let k=0;k<s;k++){let W=T+k,P=N+k;M===!0?h.push(P,P+1,W):h.push(P+1,P,W),w+=3}l.addGroup(g,w,M===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nr=class i extends Ti{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $i=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,u=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let y=g*d-o;for(let E=0;E<l;E++){let M=E*f-r;m.push(M,-y,0),x.push(0,0,1),p.push(E/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){let E=y+l*g,M=y+l*(g+1),T=y+1+l*(g+1),A=y+1+l*g;u.push(E,M,A),u.push(M,T,A)}this.setIndex(u),this.setAttribute("position",new Me(m,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ki(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(wd(s))s.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(wd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function qe(i){let t={};for(let e=0;e<i.length;e++){let n=Ki(i[e]);for(let s in n)t[s]=n[s]}return t}function wd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ag(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var _f={clone:Ki,merge:qe},Cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cg,this.fragmentShader=Rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=Ag(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new At().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fa=class extends Hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ln=class extends In{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var pa=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ma=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ga=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oc:r=t,a=2*e-n;break;case Fc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Oc:o=t,c=2*n-e;break;case Fc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,y=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,E=(-1-u)*p+(1.5+u)*x+.5*m,M=u*p-u*x;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+y*o[l+T]+E*o[c+T]+M*o[f+T];return r}},xa=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},_a=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ya=class extends Ai{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),x=1-m;for(let p=0;p!==a;++p)r[p]=o[l+p]*x+o[c+p]*m;return r}let d=a*2,u=t-1;for(let m=0;m!==a;++m){let x=o[l+m],p=o[c+m],g=u*d+m*2,y=f[g],E=f[g+1],M=t*d+m*2,T=h[M],A=h[M+1],v=Pg(n,e,y,T,s);r[m]=yf(v,x,E,A,p)}return r}};function yf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ig(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Pg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=yf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Ig(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bs(e,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bs(t.times,Array),values:bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Wo(t.settings)&&(n.settings={inTangents:bs(t.settings.inTangents,Array),outTangents:bs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ya(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case gr:e=this.InterpolantFactoryMethodDiscrete;break;case sa:e=this.InterpolantFactoryMethodLinear;break;case qo:e=this.InterpolantFactoryMethodSmooth;break;case Nc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Lt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return qo;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Wo(this.settings)&&(Ed(this.settings.inTangents,t),Ed(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Wo(this.settings)&&(Td(this.settings.inTangents,t),Td(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ut("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Ut("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&qm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ut("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[d+m]||x!==e[u+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ed(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Td(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=sa;var Ci=class extends dn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=gr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};va.prototype.ValueTypeName="color";var ba=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};ba.prototype.ValueTypeName="number";var Ma=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)cn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ur=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ma(this.times,this.values,this.getValueSize(),t)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends dn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=gr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};Sa.prototype.ValueTypeName="vector";var wa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],m=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vf=new wa,Ea=class{constructor(t){this.manager=t!==void 0?t:vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends Ie{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fr=class extends Or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Dc=new oe,Ad=new O,Cd=new O,Ta=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ad.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ad),Cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Dc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ts||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xo=new O,$o=new cn,kn=new O,kr=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xo,$o,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,$o,kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Xo,$o,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,$o,kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Si=new O,Rd=new At,Id=new At,Je=class extends kr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,Rd,Id),e.subVectors(Id,Rd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Br=class extends kr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bc=class extends Ta{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qi=class extends Or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new Bc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ms=-90,Ss=1,Us=class extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(Ms,Ss,t,e);s.layers=this.layers,this.add(s);let r=new Je(Ms,Ss,t,e);r.layers=this.layers,this.add(r);let o=new Je(Ms,Ss,t,e);o.layers=this.layers,this.add(o);let a=new Je(Ms,Ss,t,e);a.layers=this.layers,this.add(a);let c=new Je(Ms,Ss,t,e);c.layers=this.layers,this.add(c);let l=new Je(Ms,Ss,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Aa=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mh="\\[\\]\\.:\\/",Lg=new RegExp("["+Mh+"]","g"),Sh="[^"+Mh+"]",Dg="[^"+Mh.replace("\\.","")+"]",Ng=/((?:WC+[\/:])*)/.source.replace("WC",Sh),Ug=/(WCOD+)?/.source.replace("WCOD",Dg),Og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),Fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),kg=new RegExp("^"+Ng+Ug+Og+Fg+"$"),Bg=["material","materials","bones","map"],zc=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lg,"")}static parseTrackName(t){let e=kg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=zc;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WM=new Float32Array(1);var Pd=new oe,zr=class{constructor(t,e,n=0,s=1/0){this.ray=new ci(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ut("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pd),this}intersectObject(t,e=!0,n=[]){return Hc(t,this,n,e),n.sort(Ld),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Hc(t[s],this,n,e);return n.sort(Ld),n}};function Ld(i,t){return i.distance-t.distance}function Hc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Hc(r[o],t,e,!0)}}var Os=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Rh=class Rh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Rh.prototype.isMatrix2=!0;var Vc=Rh;var Hr=class extends Pn{constructor(t=10,e=10,n=4473924,s=8947848){n=new Nt(n),s=new Nt(s);let r=e/2,o=t/e,a=t/2,c=[],l=[];for(let d=0,u=0,m=-a;d<=e;d++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);let x=d===r?n:s;x.toArray(l,u),u+=3,x.toArray(l,u),u+=3,x.toArray(l,u),u+=3,x.toArray(l,u),u+=3}let h=new we;h.setAttribute("position",new Me(c,3)),h.setAttribute("color",new Me(l,3));let f=new un({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Vr=class extends Rn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function wh(i,t,e,n){let s=zg(n);switch(e){case lh:return i*t;case hh:return i*t/s.components*s.byteLength;case Ua:return i*t/s.components*s.byteLength;case Di:return i*t*2/s.components*s.byteLength;case Oa:return i*t*2/s.components*s.byteLength;case ch:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case Fa:return i*t*4/s.components*s.byteLength;case Xr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qr:case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:case Ha:return Math.max(i,16)*Math.max(t,8)/4;case ka:case za:return Math.max(i,8)*Math.max(t,8)/2;case Va:case Ga:case Xa:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Zr:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ll:case cl:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ul:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jr:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zg(i){switch(i){case sn:case sh:return{byteLength:1,components:1};case zs:case rh:case Un:return{byteLength:2,components:1};case Da:case Na:return{byteLength:2,components:4};case Dn:case La:case Nn:return{byteLength:4,components:1};case oh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Vf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vg(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],x=f[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let x=f[u];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wg=`#ifdef USE_ALPHAHASH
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
#endif`,Xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zg=`#ifdef USE_AOMAP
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
#endif`,jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jg=`#ifdef USE_BATCHING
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
#endif`,Kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n0=`#ifdef USE_IRIDESCENCE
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
#endif`,i0=`#ifdef USE_BUMPMAP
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,c0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,d0=`#define PI 3.141592653589793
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
} // validated`,f0=`vec3 transformedNormal = objectNormal;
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
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_0="gl_FragColor = linearToOutputTexel( gl_FragColor );",y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R0=`#ifdef USE_GRADIENTMAP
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
}`,I0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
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
#endif`,z0=`uniform sampler2D dfgLUT;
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
}`,H0=`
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,X0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K0=`#if defined( USE_POINTS_UV )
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
#endif`,Q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nx=`#if defined( USE_MORPHCOLORS )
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
#endif`,ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`#ifdef USE_MORPHTARGETS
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
#endif`,rx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ox=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ux=`#ifdef USE_NORMALMAP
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
#endif`,dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_x=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ax=`float getShadowMask() {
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
}`,Cx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Px=`#ifdef USE_SKINNING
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
#endif`,Lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ux=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ox=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gx=`uniform sampler2D t2D;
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform float backgroundBlurriness;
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`#include <common>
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
}`,Zx=`#if DEPTH_PACKING == 3200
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
}`,jx=`#define DISTANCE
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
}`,Jx=`#define DISTANCE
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`uniform float scale;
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
}`,e_=`uniform vec3 diffuse;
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
}`,n_=`#include <common>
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#define LAMBERT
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
}`,r_=`#define LAMBERT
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
}`,o_=`#define MATCAP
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
}`,a_=`#define MATCAP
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
}`,l_=`#define NORMAL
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
}`,c_=`#define NORMAL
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
}`,h_=`#define PHONG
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
}`,u_=`#define PHONG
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
}`,d_=`#define STANDARD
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
}`,f_=`#define STANDARD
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
}`,p_=`#define TOON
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
}`,m_=`#define TOON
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
}`,g_=`uniform float size;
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
}`,x_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,y_=`uniform vec3 color;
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
}`,v_=`uniform float rotation;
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
}`,b_=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Gg,alphahash_pars_fragment:Wg,alphamap_fragment:Xg,alphamap_pars_fragment:$g,alphatest_fragment:qg,alphatest_pars_fragment:Yg,aomap_fragment:Zg,aomap_pars_fragment:jg,batching_pars_vertex:Jg,batching_vertex:Kg,begin_vertex:Qg,beginnormal_vertex:t0,bsdfs:e0,iridescence_fragment:n0,bumpmap_pars_fragment:i0,clipping_planes_fragment:s0,clipping_planes_pars_fragment:r0,clipping_planes_pars_vertex:o0,clipping_planes_vertex:a0,color_fragment:l0,color_pars_fragment:c0,color_pars_vertex:h0,color_vertex:u0,common:d0,defaultnormal_vertex:f0,displacementmap_pars_vertex:p0,displacementmap_vertex:m0,emissivemap_fragment:g0,emissivemap_pars_fragment:x0,colorspace_fragment:_0,colorspace_pars_fragment:y0,envmap_fragment:v0,envmap_common_pars_fragment:b0,envmap_pars_fragment:M0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:N0,envmap_vertex:w0,fog_vertex:E0,fog_pars_vertex:T0,fog_fragment:A0,fog_pars_fragment:C0,gradientmap_pars_fragment:R0,lightmap_pars_fragment:I0,lights_lambert_fragment:P0,lights_lambert_pars_fragment:L0,lights_pars_begin:D0,lights_toon_fragment:U0,lights_toon_pars_fragment:O0,lights_phong_fragment:F0,lights_phong_pars_fragment:k0,lights_physical_fragment:B0,lights_physical_pars_fragment:z0,lights_fragment_begin:H0,lights_fragment_maps:V0,lights_fragment_end:G0,lightprobes_pars_fragment:W0,logdepthbuf_fragment:X0,logdepthbuf_pars_fragment:$0,logdepthbuf_pars_vertex:q0,logdepthbuf_vertex:Y0,map_fragment:Z0,map_pars_fragment:j0,map_particle_fragment:J0,map_particle_pars_fragment:K0,metalnessmap_fragment:Q0,metalnessmap_pars_fragment:tx,morphinstance_vertex:ex,morphcolor_vertex:nx,morphnormal_vertex:ix,morphtarget_pars_vertex:sx,morphtarget_vertex:rx,normal_fragment_begin:ox,normal_fragment_maps:ax,normal_pars_fragment:lx,normal_pars_vertex:cx,normal_vertex:hx,normalmap_pars_fragment:ux,clearcoat_normal_fragment_begin:dx,clearcoat_normal_fragment_maps:fx,clearcoat_pars_fragment:px,iridescence_pars_fragment:mx,opaque_fragment:gx,packing:xx,premultiplied_alpha_fragment:_x,project_vertex:yx,dithering_fragment:vx,dithering_pars_fragment:bx,roughnessmap_fragment:Mx,roughnessmap_pars_fragment:Sx,shadowmap_pars_fragment:wx,shadowmap_pars_vertex:Ex,shadowmap_vertex:Tx,shadowmask_pars_fragment:Ax,skinbase_vertex:Cx,skinning_pars_vertex:Rx,skinning_vertex:Ix,skinnormal_vertex:Px,specularmap_fragment:Lx,specularmap_pars_fragment:Dx,tonemapping_fragment:Nx,tonemapping_pars_fragment:Ux,transmission_fragment:Ox,transmission_pars_fragment:Fx,uv_pars_fragment:kx,uv_pars_vertex:Bx,uv_vertex:zx,worldpos_vertex:Hx,background_vert:Vx,background_frag:Gx,backgroundCube_vert:Wx,backgroundCube_frag:Xx,cube_vert:$x,cube_frag:qx,depth_vert:Yx,depth_frag:Zx,distance_vert:jx,distance_frag:Jx,equirect_vert:Kx,equirect_frag:Qx,linedashed_vert:t_,linedashed_frag:e_,meshbasic_vert:n_,meshbasic_frag:i_,meshlambert_vert:s_,meshlambert_frag:r_,meshmatcap_vert:o_,meshmatcap_frag:a_,meshnormal_vert:l_,meshnormal_frag:c_,meshphong_vert:h_,meshphong_frag:u_,meshphysical_vert:d_,meshphysical_frag:f_,meshtoon_vert:p_,meshtoon_frag:m_,points_vert:g_,points_frag:x_,shadow_vert:__,shadow_frag:y_,sprite_vert:v_,sprite_frag:b_},_t={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Wn={basic:{uniforms:qe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:qe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:qe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:qe([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:qe([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:qe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:qe([_t.points,_t.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:qe([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:qe([_t.common,_t.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:qe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:qe([_t.sprite,_t.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:qe([_t.common,_t.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:qe([_t.lights,_t.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Wn.physical={uniforms:qe([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var gl={r:0,b:0,g:0},M_=new oe,Gf=new kt;Gf.set(-1,0,0,0,1,0,0,0,1);function S_(i,t,e,n,s,r){let o=new Nt(0),a=s===!0?0:1,c,l,h=null,f=0,d=null;function u(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let M=y.backgroundBlurriness>0;E=t.get(E,M)}return E}function m(y){let E=!1,M=u(y);M===null?p(o,a):M&&M.isColor&&(p(M,1),E=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,E){let M=u(E);M&&M.isCubeTexture?(l===void 0&&(l=new Ee(new Ns(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Ki(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(M_.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Gf),l.material.toneMapped=jt.getTransfer(M.colorSpace)!==re,(h!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ee(new $i(2,2),new Hn({name:"BackgroundMaterial",uniforms:Ki(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=jt.getTransfer(M.colorSpace)!==re,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,E){y.getRGB(gl,bh(i)),e.buffers.color.setClear(gl.r,gl.g,gl.b,E,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,E=1){o.set(y),a=E,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:m,addToRenderList:x,dispose:g}}function w_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(N,k,W,P,G){let X=!1,V=f(N,P,W,k);r!==V&&(r=V,l(r.object)),X=u(N,P,W,G),X&&m(N,P,W,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(N,k,W,P),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,k,W,P){let G=P.wireframe===!0,X=n[k.id];X===void 0&&(X={},n[k.id]=X);let V=N.isInstancedMesh===!0?N.id:0,et=X[V];et===void 0&&(et={},X[V]=et);let q=et[W.id];q===void 0&&(q={},et[W.id]=q);let tt=q[G];return tt===void 0&&(tt=d(c()),q[G]=tt),tt}function d(N){let k=[],W=[],P=[];for(let G=0;G<e;G++)k[G]=0,W[G]=0,P[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:W,attributeDivisors:P,object:N,attributes:{},index:null}}function u(N,k,W,P){let G=r.attributes,X=k.attributes,V=0,et=W.getAttributes();for(let q in et)if(et[q].location>=0){let nt=G[q],bt=X[q];if(bt===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(bt=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(bt=N.instanceColor)),nt===void 0||nt.attribute!==bt||bt&&nt.data!==bt.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function m(N,k,W,P){let G={},X=k.attributes,V=0,et=W.getAttributes();for(let q in et)if(et[q].location>=0){let nt=X[q];nt===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(nt=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(nt=N.instanceColor));let bt={};bt.attribute=nt,nt&&nt.data&&(bt.data=nt.data),G[q]=bt,V++}r.attributes=G,r.attributesNum=V,r.index=P}function x(){let N=r.newAttributes;for(let k=0,W=N.length;k<W;k++)N[k]=0}function p(N){g(N,0)}function g(N,k){let W=r.newAttributes,P=r.enabledAttributes,G=r.attributeDivisors;W[N]=1,P[N]===0&&(i.enableVertexAttribArray(N),P[N]=1),G[N]!==k&&(i.vertexAttribDivisor(N,k),G[N]=k)}function y(){let N=r.newAttributes,k=r.enabledAttributes;for(let W=0,P=k.length;W<P;W++)k[W]!==N[W]&&(i.disableVertexAttribArray(W),k[W]=0)}function E(N,k,W,P,G,X,V){V===!0?i.vertexAttribIPointer(N,k,W,G,X):i.vertexAttribPointer(N,k,W,P,G,X)}function M(N,k,W,P){x();let G=P.attributes,X=W.getAttributes(),V=k.defaultAttributeValues;for(let et in X){let q=X[et];if(q.location>=0){let tt=G[et];if(tt===void 0&&(et==="instanceMatrix"&&N.instanceMatrix&&(tt=N.instanceMatrix),et==="instanceColor"&&N.instanceColor&&(tt=N.instanceColor)),tt!==void 0){let nt=tt.normalized,bt=tt.itemSize,Ot=t.get(tt);if(Ot===void 0)continue;let j=Ot.buffer,mt=Ot.type,vt=Ot.bytesPerElement,Ct=mt===i.INT||mt===i.UNSIGNED_INT||tt.gpuType===La;if(tt.isInterleavedBufferAttribute){let gt=tt.data,Ft=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,ge=tt.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Pt=0;Pt<q.locationSize;Pt++)g(q.location+Pt,gt.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Pt=0;Pt<q.locationSize;Pt++)p(q.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Pt=0;Pt<q.locationSize;Pt++)E(q.location+Pt,bt/q.locationSize,mt,nt,Ft*vt,(ge+bt/q.locationSize*Pt)*vt,Ct)}else{if(tt.isInstancedBufferAttribute){for(let gt=0;gt<q.locationSize;gt++)g(q.location+gt,tt.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let gt=0;gt<q.locationSize;gt++)p(q.location+gt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let gt=0;gt<q.locationSize;gt++)E(q.location+gt,bt/q.locationSize,mt,nt,bt*vt,bt/q.locationSize*gt*vt,Ct)}}else if(V!==void 0){let nt=V[et];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(q.location,nt);break;case 3:i.vertexAttrib3fv(q.location,nt);break;case 4:i.vertexAttrib4fv(q.location,nt);break;default:i.vertexAttrib1fv(q.location,nt)}}}}y()}function T(){L();for(let N in n){let k=n[N];for(let W in k){let P=k[W];for(let G in P){let X=P[G];for(let V in X)h(X[V].object),delete X[V];delete P[G]}}delete n[N]}}function A(N){if(n[N.id]===void 0)return;let k=n[N.id];for(let W in k){let P=k[W];for(let G in P){let X=P[G];for(let V in X)h(X[V].object),delete X[V];delete P[G]}}delete n[N.id]}function v(N){for(let k in n){let W=n[k];for(let P in W){let G=W[P];if(G[N.id]===void 0)continue;let X=G[N.id];for(let V in X)h(X[V].object),delete X[V];delete G[N.id]}}}function w(N){for(let k in n){let W=n[k],P=N.isInstancedMesh===!0?N.id:0,G=W[P];if(G!==void 0){for(let X in G){let V=G[X];for(let et in V)h(V[et].object),delete V[et];delete G[X]}delete W[P],Object.keys(W).length===0&&delete n[k]}}}function L(){I(),o=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function E_(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let u=0;u<h;u++)d+=l[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function T_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==On&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let w=v===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==sn&&v!==Nn&&!w&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Lt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:M,maxSamples:T,samples:A}}function A_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ze,a=new kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let y=r?0:n,E=y*4,M=g.clippingState||null;c.value=M,M=h(m,d,E,u);for(let T=0;T!==E;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=c.value,m!==!0||p===null){let g=u+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,M=u;E!==x;++E,M+=4)o.copy(f[E]).applyMatrix4(y,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Qr=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ir(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ns(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Yi});r.uniforms.tEquirect.value=e;let o=new Ee(s,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=Qe),new Us(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},bf=256,C_=3,R_=20,Wf=256,Xf=16,I_=3,P_=new O,L_=new Nt,_l=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Us(1,10,null),this._boxMesh=new Ee(new Ns(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=P_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,u=c.autoClearDepth,m=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(L_));let p=new Us(n,s,h);return p.position.copy(a),p.update(c,t),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=u,c.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bf,xh(t))}_fromTexture(t,e){t.mapping===ji||t.mapping===Bs?this._setSize(t.image.length===0?bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mf(t,!1,!1),n=Math.log2(t)-C_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ji||t.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=wf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=D_(),this._integrationMaterial=N_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-I_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Wf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=U_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Mf(i,t,e){return new Qr(i,{minFilter:ui,generateMipmaps:t,type:Un,colorSpace:xr,depthBuffer:e})}function to(i,t,e){return new Hn({name:i,uniforms:t,vertexShader:Wt.cube_vert,fragmentShader:e,side:en,blending:Yi,depthTest:!1,depthWrite:!1})}function D_(){return to("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wf}u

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
	`)}function N_(){return to("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xf}},`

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
	`)}function U_(){return to("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R_}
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
	`)}function Sf(){return to("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wf(){return to("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function O_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Ra||u===Ia)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Qr(m.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",l),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,m=u===Ra||u===Ia,x=u===ji||u===Bs;if(m||x){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new _l(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return m&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new _l(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,u){return u===Ra?d.mapping=ji:u===Ia&&(d.mapping=Bs),d}function c(d){let u=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&u++;return u===m}function l(d){let u=d.target;u.removeEventListener("dispose",l);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function F_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fr("WebGLRenderer: "+n+" extension not supported."),s}}}function k_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function f(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=x!==null?x.array.length:p.array.length/3-1,E=p.count>=65535?wr:Sr,M=new E(Math.ceil(y/3)*6,1),T=M.array;if(x!==null){let v=x.array;g=x.version;for(let w=0,L=0;w<y;w+=3){let I=v[w+0],N=v[w+1],k=v[w+2];T[L++]=I,T[L++]=N,T[L++]=N,T[L++]=k,T[L++]=k,T[L++]=I}}else{g=p.version;for(let v=0,w=0;v<y;v+=3){let L=v+0,I=v+1,N=v+2;T[w++]=L,T[w++]=I,T[w++]=I,T[w++]=N,T[w++]=N,T[w++]=L}}M.version=g;let A=r.get(m);A&&t.remove(A),r.set(m,M)}function d(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&f(m)}else f(m);return r.get(m)}function u(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:u}}function B_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*o,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let x=0;for(let p=0;p<u;p++)x+=d[p];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function z_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ut("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function H_(i,t,e){let n=new WeakMap,s=new ye;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let L=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],E=0;u===!0&&(E=1),m===!0&&(E=2),x===!0&&(E=3);let M=a.attributes.position.count*E,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*T*4*f),v=new br(A,M,T,f);v.type=Nn,v.needsUpdate=!0;let w=E*4;for(let I=0;I<f;I++){let N=p[I],k=g[I],W=y[I],P=M*T*4*I;for(let G=0;G<N.count;G++){let X=G*w;u===!0&&(s.fromBufferAttribute(N,G),A[P+X+0]=s.x,A[P+X+1]=s.y,A[P+X+2]=s.z,A[P+X+3]=0),m===!0&&(s.fromBufferAttribute(k,G),A[P+X+4]=s.x,A[P+X+5]=s.y,A[P+X+6]=s.z,A[P+X+7]=0),x===!0&&(s.fromBufferAttribute(W,G),A[P+X+8]=s.x,A[P+X+9]=s.y,A[P+X+10]=s.z,A[P+X+11]=W.itemSize===4?s.w:1)}}d={count:f,texture:v,size:new At(M,T)},n.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let m=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function V_(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,d=t.get(l,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var G_={[jc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[Kc]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[eh]:"AGX_TONE_MAPPING",[nh]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function W_(i,t,e,n,s,r){let o=new hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new we;h.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Me([0,2,0,0,2,0],2));let f=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ee(h,f),u=new Br(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,y=null,E=[],M=!1;this.setSize=function(T,A){o.setSize(T,A),a!==null&&a.setSize(T,A),c!==null&&c.setSize(T,A);for(let v=0;v<E.length;v++){let w=E[v];w.setSize&&w.setSize(T,A)}},this.setEffects=function(T){E=T,M=E.length>0&&E[0].isRenderPass===!0;let A=o.width,v=o.height;E.length>0&&a===null&&(a=new hn(A,v,{type:Un,depthBuffer:!1,stencilBuffer:!1}),c=new hn(A,v,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&E.some(L=>L.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new hi(A,v),r===!0&&(l.format=di,l.type=Ji)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let L=0;L<E.length;L++){let I=E[L];I.setSize&&I.setSize(A,v),w&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(T,A){if(p||T.toneMapping===Vn&&E.length===0)return!1;if(y=A,A!==null){let v=A.width,w=A.height;(o.width!==v||o.height!==w)&&this.setSize(v,w)}return M===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Vn,!0},this.hasRenderPass=function(){return M},this.end=function(T,A){T.toneMapping=g,p=!0;let v=o,w=a;for(let L=0;L<E.length;L++){let I=E[L];I.enabled!==!1&&(I.render(T,w,v,A),I.needsSwap!==!1&&(v=w,w=w===a?c:a))}if(m!==T.outputColorSpace||x!==T.toneMapping){m=T.outputColorSpace,x=T.toneMapping,f.defines={},jt.getTransfer(m)===re&&(f.defines.SRGB_TRANSFER="");let L=G_[x];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(y),T.render(d,u),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var $f=new tn,qf=new hi(1,1),Yf=new Lr(1),Zf=new br,jf=new aa,Jf=new Ir,Ef=[],Tf=[],Af=new Float32Array(16),Cf=new Float32Array(9),Rf=new Float32Array(4);function Vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ef[s];if(r===void 0&&(r=new Float32Array(s),Ef[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vl(i,t){let e=Tf[t];e===void 0&&(e=new Int32Array(t),Tf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function X_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function Z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Rf.set(n),i.uniformMatrix2fv(this.addr,!1,Rf),Le(e,n)}}function j_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Cf.set(n),i.uniformMatrix3fv(this.addr,!1,Cf),Le(e,n)}}function J_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Af.set(n),i.uniformMatrix4fv(this.addr,!1,Af),Le(e,n)}}function K_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function ny(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function bl(i){return i.version===0&&(i.compareFunction=fh,i.needsUpdate=!0),i}function oy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bl(qf):r=$f,e.setTexture2D(t||r,s)}function ay(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||jf,s)}function ly(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bl(Yf):r=Jf,e.setTextureCube(t||r,s)}function cy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zf,s)}function hy(i){switch(i){case 5126:return X_;case 35664:return $_;case 35665:return q_;case 35666:return Y_;case 35674:return Z_;case 35675:return j_;case 35676:return J_;case 5124:case 35670:return K_;case 35667:case 35671:return Q_;case 35668:case 35672:return ty;case 35669:case 35673:return ey;case 5125:return ny;case 36294:return iy;case 36295:return sy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return cy}}function uy(i,t){i.uniform1fv(this.addr,t)}function dy(i,t){let e=Vs(t,this.size,2);i.uniform2fv(this.addr,e)}function fy(i,t){let e=Vs(t,this.size,3);i.uniform3fv(this.addr,e)}function py(i,t){let e=Vs(t,this.size,4);i.uniform4fv(this.addr,e)}function my(i,t){let e=Vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gy(i,t){let e=Vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function xy(i,t){let e=Vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _y(i,t){i.uniform1iv(this.addr,t)}function yy(i,t){i.uniform2iv(this.addr,t)}function vy(i,t){i.uniform3iv(this.addr,t)}function by(i,t){i.uniform4iv(this.addr,t)}function My(i,t){i.uniform1uiv(this.addr,t)}function Sy(i,t){i.uniform2uiv(this.addr,t)}function wy(i,t){i.uniform3uiv(this.addr,t)}function Ey(i,t){i.uniform4uiv(this.addr,t)}function Ty(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=bl(qf):o=$f;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ay(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||jf,r[o])}function Cy(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=bl(Yf):o=Jf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Ry(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Zf,r[o])}function Iy(i){switch(i){case 5126:return uy;case 35664:return dy;case 35665:return fy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return xy;case 5124:case 35670:return _y;case 35667:case 35671:return yy;case 35668:case 35672:return vy;case 35669:case 35673:return by;case 5125:return My;case 36294:return Sy;case 36295:return wy;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Cy;case 36289:case 36303:case 36311:case 36292:return Ry}}var Lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hy(e.type)}},Dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Iy(e.type)}},Nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function If(i,t){i.seq.push(t),i.map[t.id]=t}function Py(i,t,e){let n=i.name,s=n.length;for(Ih.lastIndex=0;;){let r=Ih.exec(n),o=Ih.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){If(e,l===void 0?new Lh(a,i,t):new Dh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Nh(a),If(e,f)),e=f}}}var Hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Py(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Pf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ly=37297,Dy=0;function Ny(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Lf=new kt;function Uy(i){jt._getMatrix(Lf,jt.workingColorSpace,i);let t=`mat3( ${Lf.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case _r:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Df(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ny(i.getShaderSource(t),a)}else return r}function Oy(i,t){let e=Uy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fy={[jc]:"Linear",[Jc]:"Reinhard",[Kc]:"Cineon",[Qc]:"ACESFilmic",[eh]:"AgX",[nh]:"Neutral",[th]:"Custom"};function ky(i,t){let e=Fy[t];return e===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xl=new O;function By(){jt.getLuminanceCoefficients(xl);let i=xl.x.toFixed(4),t=xl.y.toFixed(4),e=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function Hy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Kr(i){return i!==""}function Nf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Uf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(i){return i.replace(Gy,Wy)}function Wy(i,t){let e=Wt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uh(e)}var Xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Of(i){return i.replace(Xy,$y)}function $y(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ff(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var qy={[Gr]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function Yy(i){return qy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zy={[Bs]:"ENVMAP_MODE_REFRACTION"};function jy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jy={[Zc]:"ENVMAP_BLENDING_MULTIPLY",[tf]:"ENVMAP_BLENDING_MIX",[ef]:"ENVMAP_BLENDING_ADD"};function Ky(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jy[i.combine]||"ENVMAP_BLENDING_NONE"}function Qy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Yy(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=jy(e),f=Ky(e),d=zy(e),u=Hy(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Kr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Kr).join(`
`),p.length>0&&(p+=`
`)):(x=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),p=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?ky("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Oy("linearToOutputTexel",e.outputColorSpace),By(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Kr).join(`
`)),o=Uh(o),o=Nf(o,e),o=Uf(o,e),a=Uh(a),a=Nf(a,e),a=Uf(a,e),o=Of(o),a=Of(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+x+o,E=g+p+a,M=Pf(s,s.VERTEX_SHADER,y),T=Pf(s,s.FRAGMENT_SHADER,E);s.attachShader(m,M),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(I){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(M)||"",W=s.getShaderInfoLog(T)||"",P=N.trim(),G=k.trim(),X=W.trim(),V=!0,et=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,T);else{let q=Df(s,M,"vertex"),tt=Df(s,T,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+q+`
`+tt)}else P!==""?Lt("WebGLProgram: Program Info Log:",P):(G===""||X==="")&&(et=!1);et&&(I.diagnostics={runnable:V,programLog:P,vertexShader:{log:G,prefix:x},fragmentShader:{log:X,prefix:p}})}s.deleteShader(M),s.deleteShader(T),v=new Hs(s,m),w=Vy(s,m)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,Ly)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}var tv=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fh(t),e.set(t,n)),n}},Fh=class{constructor(t){this.id=tv++,this.code=t,this.usedTimes=0}};function ev(i){return i===Di||i===Zr||i===jr}function nv(i,t,e,n,s,r){let o=new Is,a=new Oh,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,w,L,I,N,k){let W=I.fog,P=N.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=t.get(v.envMap||G,X),et=d[v.type],q=n.precision;v.precision!==null&&(q=n.getMaxPrecision(v.precision),q!==v.precision&&Lt("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let tt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,nt=tt!==void 0?tt.length:0,bt=0;P.morphAttributes.position!==void 0&&(bt=1),P.morphAttributes.normal!==void 0&&(bt=2),P.morphAttributes.color!==void 0&&(bt=3);let Ot,j,mt,vt;if(et){let xt=Wn[et];Ot=xt.vertexShader,j=xt.fragmentShader}else{Ot=v.vertexShader,j=v.fragmentShader;let xt=a.getVertexShaderStage(v),le=a.getFragmentShaderStage(v);a.update(v,xt,le),mt=xt.id,vt=le.id}let Ct=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Ft=N.isInstancedMesh===!0,ge=N.isBatchedMesh===!0,Pt=!!v.map,ee=!!v.matcap,se=!!V,$t=se&&V.isPMREMTexture===!0,Se=!!v.aoMap,Ce=!!v.lightMap,nn=!!v.bumpMap&&v.wireframe===!1,ve=!!v.normalMap,Fn=!!v.displacementMap,Ne=!!v.emissiveMap,mn=!!v.metalnessMap,gn=!!v.roughnessMap,xn=v.anisotropy>0,F=v.clearcoat>0,_n=v.diffuseRoughness>0,xe=v.dispersion>0,_e=v.retroreflectivity>0,pt=v.iridescence>0,Re=v.sheen>0,Dt=v.transmission>0,Bt=xn&&!!v.anisotropyMap,R=F&&!!v.clearcoatMap,b=F&&!!v.clearcoatNormalMap,z=F&&!!v.clearcoatRoughnessMap,it=_n&&!!v.diffuseRoughnessMap,Q=pt&&!!v.iridescenceMap,ot=pt&&!!v.iridescenceThicknessMap,dt=Re&&!!v.sheenColorMap,Z=Re&&!!v.sheenRoughnessMap,J=!!v.specularMap,ct=!!v.specularColorMap,D=!!v.specularIntensityMap,K=Dt&&!!v.transmissionMap,Y=Dt&&!!v.thicknessMap,ht=!!v.gradientMap,rt=!!v.alphaMap,at=v.alphaTest>0,Tt=!!v.alphaHash,Vt=!!v.extensions,st=Vn;v.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(st=i.toneMapping);let Rt=$t?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ht={shaderID:et,shaderType:v.type,shaderName:v.name,vertexShader:Ot,fragmentShader:j,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:vt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:ge,batchingColor:ge&&N._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&N.instanceColor!==null,instancingMorph:Ft&&N.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pt,matcap:ee,envMap:se,envMapMode:se&&V.mapping,envMapPMREM:$t,envMapMaxLod:$t?Rt.length-1:null,envMapSize:$t?Rt[0].width:null,aoMap:Se,lightMap:Ce,bumpMap:nn,normalMap:ve,displacementMap:Fn,emissiveMap:Ne,normalMapObjectSpace:ve&&v.normalMapType===rf,normalMapTangentSpace:ve&&v.normalMapType===pl,packedNormalMap:ve&&v.normalMapType===pl&&ev(v.normalMap.format),metalnessMap:mn,roughnessMap:gn,anisotropy:xn,anisotropyMap:Bt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:_n,diffuseRoughnessMap:it,dispersion:xe,retroreflection:_e,iridescence:pt,iridescenceMap:Q,iridescenceThicknessMap:ot,sheen:Re,sheenColorMap:dt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ct,specularIntensityMap:D,transmission:Dt,transmissionMap:K,thicknessMap:Y,gradientMap:ht,opaque:v.transparent===!1&&v.blending===ks&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:at,alphaHash:Tt,combine:v.combine,mapUv:Pt&&u(v.map.channel),aoMapUv:Se&&u(v.aoMap.channel),lightMapUv:Ce&&u(v.lightMap.channel),bumpMapUv:nn&&u(v.bumpMap.channel),normalMapUv:ve&&u(v.normalMap.channel),displacementMapUv:Fn&&u(v.displacementMap.channel),emissiveMapUv:Ne&&u(v.emissiveMap.channel),metalnessMapUv:mn&&u(v.metalnessMap.channel),roughnessMapUv:gn&&u(v.roughnessMap.channel),anisotropyMapUv:Bt&&u(v.anisotropyMap.channel),clearcoatMapUv:R&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&u(v.sheenRoughnessMap.channel),specularMapUv:J&&u(v.specularMap.channel),specularColorMapUv:ct&&u(v.specularColorMap.channel),specularIntensityMapUv:D&&u(v.specularIntensityMap.channel),transmissionMapUv:K&&u(v.transmissionMap.channel),thicknessMapUv:Y&&u(v.thicknessMap.channel),alphaMapUv:rt&&u(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ve||xn),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(Pt||rt),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&ve===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:bt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:k.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Pt&&v.map.isVideoTexture===!0&&jt.getTransfer(v.map.colorSpace)===re,decodeVideoTextureEmissive:Ne&&v.emissiveMap.isVideoTexture===!0&&jt.getTransfer(v.emissiveMap.colorSpace)===re,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===$e,flipSided:v.side===en,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Vt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&v.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)w.push(L),w.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(p(w,v),g(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function p(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function g(v,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let w=d[v.type],L;if(w){let I=Wn[w];L=_f.clone(I.uniforms)}else L=v.uniforms;return L}function E(v,w){let L=h.get(w);return L!==void 0?++L.usedTimes:(L=new Qy(i,w,v,s),l.push(L),h.set(w,L)),L}function M(v){if(--v.usedTimes===0){let w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function A(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:E,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:A}}function iv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function kf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,m,x,p,g){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:u,material:m,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},i[t]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=m,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=p,y.group=g),t++,y}function c(d,u,m,x,p,g,y){y.reversedDepth===!0&&(p=-p);let E=a(d,u,m,x,p,g);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):e.push(E)}function l(d,u,m,x,p,g){let y=a(d,u,m,x,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,u){e.length>1&&e.sort(d||sv),n.length>1&&n.sort(u||kf),s.length>1&&s.sort(u||kf)}function f(){for(let d=t,u=i.length;d<u;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function rv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Bf,i.set(n,[o])):s>=r.length?(o=new Bf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ov(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Nt};break;case"SpotLight":e={position:new O,direction:new O,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function av(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var lv=0;function cv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hv(i){let t=new ov,e=av(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new oe,o=new oe;function a(l){let h=0,f=0,d=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let u=0,m=0,x=0,p=0,g=0,y=0,E=0,M=0,T=0,A=0,v=0,w=0,L=0,I=0;l.sort(cv);for(let k=0,W=l.length;k<W;k++){let P=l[k],G=P.color,X=P.intensity,V=P.distance,et=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Di?et=P.shadow.map.texture:et=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=G.r*X,f+=G.g*X,d+=G.b*X;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],X);I++}else if(P.isSunLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let tt=P.shadow,nt=e.get(P);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[m]=nt,n.sunShadowMap[m]=et;let bt=tt.getViewportCount();for(let Ot=0;Ot<bt;Ot++)n.sunShadowMatrix[x+Ot]=tt.getMatrix(Ot),n.sunShadowCascade[x+Ot]=tt._cascadeData[Ot];x+=bt,m++}n.sun[u]=q,u++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let tt=P.shadow,nt=e.get(P);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,n.directionalShadow[p]=nt,n.directionalShadowMap[p]=et,n.directionalShadowMatrix[p]=P.shadow.matrix,T++}n.directional[p]=q,p++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(G).multiplyScalar(X),q.distance=V,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[y]=q;let tt=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,tt.updateMatrices(P),P.castShadow&&L++),n.spotLightMatrix[y]=tt.matrix,P.castShadow){let nt=e.get(P);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,n.spotShadow[y]=nt,n.spotShadowMap[y]=et,v++}y++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(G).multiplyScalar(X),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[E]=q,E++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let tt=P.shadow,nt=e.get(P);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,nt.shadowCameraNear=tt.camera.near,nt.shadowCameraFar=tt.camera.far,n.pointShadow[g]=nt,n.pointShadowMap[g]=et,n.pointShadowMatrix[g]=P.shadow.matrix,A++}n.point[g]=q,g++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(X),q.groundColor.copy(P.groundColor).multiplyScalar(X),n.hemi[M]=q,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let N=n.hash;(N.sunLength!==u||N.directionalLength!==p||N.pointLength!==g||N.spotLength!==y||N.rectAreaLength!==E||N.hemiLength!==M||N.numSunShadows!==m||N.numDirectionalShadows!==T||N.numPointShadows!==A||N.numSpotShadows!==v||N.numSpotMaps!==w||N.numLightProbes!==I)&&(n.sun.length=u,n.directional.length=p,n.spot.length=y,n.rectArea.length=E,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-L,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=I,N.sunLength=u,N.directionalLength=p,N.pointLength=g,N.spotLength=y,N.rectAreaLength=E,N.hemiLength=M,N.numSunShadows=m,N.numDirectionalShadows=T,N.numPointShadows=A,N.numSpotShadows=v,N.numSpotMaps=w,N.numLightProbes=I,n.version=lv++)}function c(l,h){let f=0,d=0,u=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let y=0,E=l.length;y<E;y++){let M=l[y];if(M.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(M.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:n}}function zf(i){let t=new hv(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function c(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function uv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new zf(i),t.set(s,[a])):r>=o.length?(a=new zf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`,pv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],mv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Hf=new oe,Jr=new O,Ph=new O;function gv(i,t,e){let n=new Ei,s=new At,r=new At,o=new ye,a=new pa,c=new ma,l={},h=e.maxTextureSize,f={[Li]:en,[en]:Li,[$e]:$e},d=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:dv,fragmentShader:fv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new we;m.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ee(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let g=this.type;this.render=function(A,v,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===Ud&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gr);let L=i.getRenderTarget(),I=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Yi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let W=g!==this.type;W&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(G=>G.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,G=A.length;P<G;P++){let X=A[P],V=X.shadow;if(V===void 0){Lt("WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let et=V.getFrameExtents();s.multiply(et),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,V.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||W===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Fs){if(X.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new hn(s.x,s.y,{format:Di,type:Un,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),V.map.texture.name=X.name+".shadowMap",V.map.depthTexture=new hi(s.x,s.y,Nn),V.map.depthTexture.name=X.name+".shadowMapDepth",V.map.depthTexture.format=ai,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ke,V.map.depthTexture.magFilter=ke}else X.isPointLight?(V.map=new Qr(s.x),V.map.depthTexture=new Lr(s.x,Dn)):(V.map=new hn(s.x,s.y),V.map.depthTexture=new hi(s.x,s.y,Dn)),V.map.depthTexture.name=X.name+".shadowMap",V.map.depthTexture.format=ai,this.type===Gr?(V.map.depthTexture.compareFunction=q?dh:uh,V.map.depthTexture.minFilter=Qe,V.map.depthTexture.magFilter=Qe):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ke,V.map.depthTexture.magFilter=ke);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let tt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();X.isPointLight!==!0&&V.updateMatrices(X,w);let nt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let bt=0;bt<tt;bt++){let Ot=V.getCamera(bt);if(X.isPointLight){let j=V.camera,mt=V.matrix,vt=X.distance||j.far;vt!==j.far&&(j.far=vt,j.updateProjectionMatrix()),Jr.setFromMatrixPosition(X.matrixWorld),j.position.copy(Jr),Ph.copy(j.position),Ph.add(pv[bt]),j.up.copy(mv[bt]),j.lookAt(Ph),j.updateMatrixWorld(),mt.makeTranslation(-Jr.x,-Jr.y,-Jr.z),Hf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Hf,j.coordinateSystem,j.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(V.map),i.clear());let j=V.getViewport(bt);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),k.viewport(o)}n=V.getFrustum(bt),M(v,w,Ot,X,nt,this.type)}V.isPointLightShadow!==!0&&this.type===Fs&&y(V,w),V.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(L,I,N)};function y(A,v){let w=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null?A.mapPass=new hn(s.x,s.y,{format:Di,type:Un}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(v,null,w,d,x,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(v,null,w,u,x,null)}function E(A,v,w,L){let I=null,N=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)I=N;else if(I=w.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let k=I.uuid,W=v.uuid,P=l[k];P===void 0&&(P={},l[k]=P);let G=P[W];G===void 0&&(G=I.clone(),P[W]=G,v.addEventListener("dispose",T)),I=G}if(I.visible=v.visible,I.wireframe=v.wireframe,L===Fs?I.side=v.shadowSide!==null?v.shadowSide:v.side:I.side=v.shadowSide!==null?v.shadowSide:f[v.side],I.alphaMap=v.alphaMap,I.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,I.map=v.map,I.clipShadows=v.clipShadows,I.clippingPlanes=v.clippingPlanes,I.clipIntersection=v.clipIntersection,I.displacementMap=v.displacementMap,I.displacementScale=v.displacementScale,I.displacementBias=v.displacementBias,I.wireframeLinewidth=v.wireframeLinewidth,I.linewidth=v.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let k=i.properties.get(I);k.light=w}return I}function M(A,v,w,L,I,N){if(A.visible===!1)return;if(A.layers.test(I)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===Fs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let P=t.update(A),G=A.material;if(Array.isArray(G)){let X=P.groups;for(let V=0,et=X.length;V<et;V++){let q=X[V],tt=G[q.materialIndex];if(tt&&tt.visible){let nt=E(A,tt,L,N);A.onBeforeShadow(i,A,v,w,P,nt,q),i.renderBufferDirect(w,null,P,nt,A,q),A.onAfterShadow(i,A,v,w,P,nt,q)}}}else if(G.visible){let X=E(A,G,L,N);A.onBeforeShadow(i,A,v,w,P,X,null),i.renderBufferDirect(w,null,P,X,A,null),A.onAfterShadow(i,A,v,w,P,X,null)}}let W=A.children;for(let P=0,G=W.length;P<G;P++)M(W[P],v,w,L,I,N)}function T(A){A.target.removeEventListener("dispose",T);for(let w in l){let L=l[w],I=A.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function xv(i,t){function e(){let D=!1,K=new ye,Y=null,ht=new ye(0,0,0,0);return{setMask:function(rt){Y!==rt&&!D&&(i.colorMask(rt,rt,rt,rt),Y=rt)},setLocked:function(rt){D=rt},setClear:function(rt,at,Tt,Vt,st){st===!0&&(rt*=Vt,at*=Vt,Tt*=Vt),K.set(rt,at,Tt,Vt),ht.equals(K)===!1&&(i.clearColor(rt,at,Tt,Vt),ht.copy(K))},reset:function(){D=!1,Y=null,ht.set(-1,0,0,0)}}}function n(){let D=!1,K=!1,Y=null,ht=null,rt=null;return{setReversed:function(at){if(K!==at){let Tt=t.get("EXT_clip_control");at?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),K=at;let Vt=rt;rt=null,this.setClear(Vt)}},getReversed:function(){return K},setTest:function(at){at?gt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(at){Y!==at&&!D&&(i.depthMask(at),Y=at)},setFunc:function(at){if(K&&(at=mf[at]),ht!==at){switch(at){case Zo:i.depthFunc(i.NEVER);break;case jo:i.depthFunc(i.ALWAYS);break;case Jo:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case Ko:i.depthFunc(i.EQUAL);break;case Qo:i.depthFunc(i.GEQUAL);break;case ta:i.depthFunc(i.GREATER);break;case ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=at}},setLocked:function(at){D=at},setClear:function(at){rt!==at&&(rt=at,K&&(at=1-at),i.clearDepth(at))},reset:function(){D=!1,Y=null,ht=null,rt=null,K=!1}}}function s(){let D=!1,K=null,Y=null,ht=null,rt=null,at=null,Tt=null,Vt=null,st=null;return{setTest:function(Rt){D||(Rt?gt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Rt){K!==Rt&&!D&&(i.stencilMask(Rt),K=Rt)},setFunc:function(Rt,Ht,xt){(Y!==Rt||ht!==Ht||rt!==xt)&&(i.stencilFunc(Rt,Ht,xt),Y=Rt,ht=Ht,rt=xt)},setOp:function(Rt,Ht,xt){(at!==Rt||Tt!==Ht||Vt!==xt)&&(i.stencilOp(Rt,Ht,xt),at=Rt,Tt=Ht,Vt=xt)},setLocked:function(Rt){D=Rt},setClear:function(Rt){st!==Rt&&(i.clearStencil(Rt),st=Rt)},reset:function(){D=!1,K=null,Y=null,ht=null,rt=null,at=null,Tt=null,Vt=null,st=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},f={},d={},u=new WeakMap,m=[],x=null,p=!1,g=null,y=null,E=null,M=null,T=null,A=null,v=null,w=new Nt(0,0,0),L=0,I=!1,N=null,k=null,W=null,P=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,et=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=et>=1):q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=et>=2);let tt=null,nt={},bt=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),j=new ye().fromArray(bt),mt=new ye().fromArray(Ot);function vt(D,K,Y,ht){let rt=new Uint8Array(4),at=i.createTexture();i.bindTexture(D,at),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<Y;Tt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(K+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return at}let Ct={};Ct[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),o.setFunc(Es),nn(!1),ve(Gc),gt(i.CULL_FACE),Se(Yi);function gt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ft(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function ge(D,K){return d[D]!==K?(i.bindFramebuffer(D,K),d[D]=K,D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=K),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Pt(D,K){let Y=m,ht=!1;if(D){Y=u.get(K),Y===void 0&&(Y=[],u.set(K,Y));let rt=D.textures;if(Y.length!==rt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Tt=rt.length;at<Tt;at++)Y[at]=i.COLOR_ATTACHMENT0+at;Y.length=rt.length,ht=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ht=!0);ht&&i.drawBuffers(Y)}function ee(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let se={[Zi]:i.FUNC_ADD,[Fd]:i.FUNC_SUBTRACT,[kd]:i.FUNC_REVERSE_SUBTRACT};se[Bd]=i.MIN,se[zd]=i.MAX;let $t={[Hd]:i.ZERO,[Vd]:i.ONE,[Gd]:i.SRC_COLOR,[qc]:i.SRC_ALPHA,[Zd]:i.SRC_ALPHA_SATURATE,[qd]:i.DST_COLOR,[Xd]:i.DST_ALPHA,[Wd]:i.ONE_MINUS_SRC_COLOR,[Yc]:i.ONE_MINUS_SRC_ALPHA,[Yd]:i.ONE_MINUS_DST_COLOR,[$d]:i.ONE_MINUS_DST_ALPHA,[jd]:i.CONSTANT_COLOR,[Jd]:i.ONE_MINUS_CONSTANT_COLOR,[Kd]:i.CONSTANT_ALPHA,[Qd]:i.ONE_MINUS_CONSTANT_ALPHA};function Se(D,K,Y,ht,rt,at,Tt,Vt,st,Rt){if(D===Yi){p===!0&&(Ft(i.BLEND),p=!1);return}if(p===!1&&(gt(i.BLEND),p=!0),D!==Od){if(D!==g||Rt!==I){if((y!==Zi||T!==Zi)&&(i.blendEquation(i.FUNC_ADD),y=Zi,T=Zi),Rt)switch(D){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wc:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $c:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ut("WebGLState: Invalid blending: ",D);break}else switch(D){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",D);break}E=null,M=null,A=null,v=null,w.set(0,0,0),L=0,g=D,I=Rt}return}rt=rt||K,at=at||Y,Tt=Tt||ht,(K!==y||rt!==T)&&(i.blendEquationSeparate(se[K],se[rt]),y=K,T=rt),(Y!==E||ht!==M||at!==A||Tt!==v)&&(i.blendFuncSeparate($t[Y],$t[ht],$t[at],$t[Tt]),E=Y,M=ht,A=at,v=Tt),(Vt.equals(w)===!1||st!==L)&&(i.blendColor(Vt.r,Vt.g,Vt.b,st),w.copy(Vt),L=st),g=D,I=!1}function Ce(D,K){D.side===$e?Ft(i.CULL_FACE):gt(i.CULL_FACE);let Y=D.side===en;K&&(Y=!Y),nn(Y),D.blending===ks&&D.transparent===!1?Se(Yi):Se(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let ht=D.stencilWrite;a.setTest(ht),ht&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ne(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function nn(D){N!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),N=D)}function ve(D){D!==Dd?(gt(i.CULL_FACE),D!==k&&(D===Gc?i.cullFace(i.BACK):D===Nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),k=D}function Fn(D){D!==W&&(V&&i.lineWidth(D),W=D)}function Ne(D,K,Y){D?(gt(i.POLYGON_OFFSET_FILL),(P!==K||G!==Y)&&(P=K,G=Y,o.getReversed()&&(K=-K,Y=-Y),i.polygonOffset(K,Y))):Ft(i.POLYGON_OFFSET_FILL)}function mn(D){D?gt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function gn(D){D===void 0&&(D=i.TEXTURE0+X-1),tt!==D&&(i.activeTexture(D),tt=D)}function xn(D,K,Y){Y===void 0&&(tt===null?Y=i.TEXTURE0+X-1:Y=tt);let ht=nt[Y];ht===void 0&&(ht={type:void 0,texture:void 0},nt[Y]=ht),(ht.type!==D||ht.texture!==K)&&(tt!==Y&&(i.activeTexture(Y),tt=Y),i.bindTexture(D,K||Ct[D]),ht.type=D,ht.texture=K)}function F(){let D=nt[tt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _n(){try{i.compressedTexImage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function xe(){try{i.compressedTexImage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function _e(){try{i.texSubImage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function pt(){try{i.texSubImage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function Bt(){try{i.texStorage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function R(){try{i.texStorage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function b(){try{i.texImage2D(...arguments)}catch(D){Ut("WebGLState:",D)}}function z(){try{i.texImage3D(...arguments)}catch(D){Ut("WebGLState:",D)}}function it(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function Q(D,K){f[D]!==K&&(i.pixelStorei(D,K),f[D]=K)}function ot(D){j.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),j.copy(D))}function dt(D){mt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),mt.copy(D))}function Z(D,K){let Y=l.get(K);Y===void 0&&(Y=new WeakMap,l.set(K,Y));let ht=Y.get(D);ht===void 0&&(ht=i.getUniformBlockIndex(K,D.name),i.uniformBlockBinding(K,ht,ht),Y.set(D,ht))}function J(D,K,Y){let rt=l.get(K).get(D);c[rt]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,rt,Y),c[rt]=Y)}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},tt=null,nt={},d={},c={},u=new WeakMap,m=[],x=null,p=!1,g=null,y=null,E=null,M=null,T=null,A=null,v=null,w=new Nt(0,0,0),L=0,I=!1,N=null,k=null,W=null,P=null,G=null,j.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:Ft,bindFramebuffer:ge,drawBuffers:Pt,useProgram:ee,setBlending:Se,setMaterial:Ce,setFlipSided:nn,setCullFace:ve,setLineWidth:Fn,setPolygonOffset:Ne,setScissorTest:mn,activeTexture:gn,bindTexture:xn,unbindTexture:F,compressedTexImage2D:_n,compressedTexImage3D:xe,texImage2D:b,texImage3D:z,pixelStorei:Q,getParameter:it,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Bt,texStorage3D:R,texSubImage2D:_e,texSubImage3D:pt,compressedTexSubImage2D:Re,compressedTexSubImage3D:Dt,scissor:ot,viewport:dt,reset:ct}}function _v(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,h=new WeakMap,f=new Set,d,u=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return p?new OffscreenCanvas(R,b):yr("canvas")}function y(R,b,z){let it=1,Q=Bt(R);if((Q.width>z||Q.height>z)&&(it=z/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ot=Math.floor(it*Q.width),dt=Math.floor(it*Q.height);d===void 0&&(d=g(ot,dt));let Z=b?g(ot,dt):d;return Z.width=ot,Z.height=dt,Z.getContext("2d").drawImage(R,0,0,ot,dt),Lt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ot+"x"+dt+")."),Z}else return"data"in R&&Lt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function E(R){return R.generateMipmaps}function M(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(R,b,z,it,Q,ot=!1){if(R!==null){if(i[R]!==void 0)return i[R];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let dt;it&&(dt=t.get("EXT_texture_norm16"),dt||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8),z===i.UNSIGNED_SHORT&&dt&&(Z=dt.R16_EXT),z===i.SHORT&&dt&&(Z=dt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),b===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8),z===i.UNSIGNED_SHORT&&dt&&(Z=dt.RG16_EXT),z===i.SHORT&&dt&&(Z=dt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&(z===i.UNSIGNED_SHORT&&dt&&(Z=dt.RGB16_EXT),z===i.SHORT&&dt&&(Z=dt.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),b===i.RGBA){let J=ot?_r:jt.getTransfer(Q);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=J===re?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&dt&&(Z=dt.RGBA16_EXT),z===i.SHORT&&dt&&(Z=dt.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(R,b){let z;return R?b===null||b===Dn||b===Ji?z=i.DEPTH24_STENCIL8:b===Nn?z=i.DEPTH32F_STENCIL8:b===zs&&(z=i.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Dn||b===Ji?z=i.DEPTH_COMPONENT24:b===Nn?z=i.DEPTH_COMPONENT32F:b===zs&&(z=i.DEPTH_COMPONENT16),z}function w(R,b){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==ke&&R.minFilter!==Qe?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function L(R){let b=new WeakRef(R);n.get(R).__ref=b,m.add(b),x.register(R,b,b)}function I(R){let b=n.get(R).__ref;b!==void 0&&(m.delete(b),x.unregister(b))}function N(R){W(R.target)}function k(R){P(R.target)}function W(R){R.removeEventListener("dispose",N),I(R),X(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function P(R){R.removeEventListener("dispose",k),I(R),et(R)}function G(){for(let R of m){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):W(b))}m.clear(),f.clear()}function X(R){let b=n.get(R);if(b.__webglInit===void 0)return;let z=R.source,it=u.get(z);if(it){let Q=it[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(R),Object.keys(it).length===0&&u.delete(z)}n.remove(R)}function V(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let z=R.source,it=u.get(z);delete it[b.__cacheKey],o.memory.textures--}function et(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&W(z),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let ot=0;ot<b.__webglFramebuffer[Q].length;ot++)i.deleteFramebuffer(b.__webglFramebuffer[Q][ot]);else i.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[Q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let it=R.textures;for(let Q=0,ot=it.length;Q<ot;Q++){let dt=n.get(it[Q]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(it[Q])}n.remove(R)}let q=0;function tt(){q=0}function nt(){return q}function bt(R){q=R}function Ot(){let R=q;return R>=s.maxTextures&&Lt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function j(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function mt(R,b){let z=n.get(R);if(R.isVideoTexture&&Re(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let it=R.image;if(it===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(z,R,b);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function vt(R,b){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ce(z,R,b);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function Ct(R,b){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ce(z,R,b);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function gt(R,b){let z=n.get(R);if(R.version>0&&z.__version!==R.version){nn(z,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}let Ft={[na]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[ia]:i.MIRRORED_REPEAT},ge={[ke]:i.NEAREST,[nf]:i.NEAREST_MIPMAP_NEAREST,[Wr]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},Pt={[af]:i.NEVER,[fh]:i.ALWAYS,[lf]:i.LESS,[uh]:i.LEQUAL,[cf]:i.EQUAL,[dh]:i.GEQUAL,[hf]:i.GREATER,[uf]:i.NOTEQUAL};function ee(R,b){if(b.type===Nn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Qe||b.magFilter===Pa||b.magFilter===Wr||b.magFilter===ui||b.minFilter===Qe||b.minFilter===Pa||b.minFilter===Wr||b.minFilter===ui)&&Lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ft[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ft[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ft[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ge[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ge[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Pt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ke||b.minFilter!==Wr&&b.minFilter!==ui||b.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function se(R,b){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",N),L(b));let it=b.source,Q=u.get(it);Q===void 0&&(Q={},u.set(it,Q));let ot=j(b);if(ot!==R.__cacheKey){Q[ot]===void 0&&(Q[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Q[ot].usedTimes++;let dt=Q[R.__cacheKey];dt!==void 0&&(Q[R.__cacheKey].usedTimes--,dt.usedTimes===0&&V(b)),R.__cacheKey=ot,R.__webglTexture=Q[ot].texture}return z}function $t(R,b,z){return Math.floor(Math.floor(R/z)/b)}function Se(R,b,z,it){let ot=R.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,z,it,b.data);else{ot.sort((D,K)=>D.start-K.start);let dt=0;for(let D=1;D<ot.length;D++){let K=ot[dt],Y=ot[D],ht=K.start+K.count,rt=$t(Y.start,b.width,4),at=$t(K.start,b.width,4);Y.start<=ht+1&&rt===at&&$t(Y.start+Y.count-1,b.width,4)===rt?K.count=Math.max(K.count,Y.start+Y.count-K.start):(++dt,ot[dt]=Y)}ot.length=dt+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let D=0,K=ot.length;D<K;D++){let Y=ot[D],ht=Math.floor(Y.start/4),rt=Math.ceil(Y.count/4),at=ht%b.width,Tt=Math.floor(ht/b.width),Vt=rt,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,at,Tt,Vt,st,z,it,b.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function Ce(R,b,z){let it=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(it=i.TEXTURE_3D);let Q=se(R,b),ot=b.source;e.bindTexture(it,R.__webglTexture,i.TEXTURE0+z);let dt=n.get(ot);if(ot.version!==dt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let st=jt.getPrimaries(jt.workingColorSpace),Rt=b.colorSpace===fi?null:jt.getPrimaries(b.colorSpace),Ht=b.colorSpace===fi||st===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let J=y(b.image,!1,s.maxTextureSize);J=Dt(b,J);let ct=r.convert(b.format,b.colorSpace),D=r.convert(b.type),K=A(b.internalFormat,ct,D,b.normalized,b.colorSpace,b.isVideoTexture);ee(it,b);let Y,ht=b.mipmaps,rt=b.isVideoTexture!==!0,at=dt.__version===void 0||Q===!0,Tt=ot.dataReady,Vt=w(b,J);if(b.isDepthTexture)K=v(b.format===di,b.type),at&&(rt?e.texStorage2D(i.TEXTURE_2D,1,K,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,K,J.width,J.height,0,ct,D,null));else if(b.isDataTexture)if(ht.length>0){rt&&at&&e.texStorage2D(i.TEXTURE_2D,Vt,K,ht[0].width,ht[0].height);for(let st=0,Rt=ht.length;st<Rt;st++)Y=ht[st],rt?Tt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ct,D,Y.data):e.texImage2D(i.TEXTURE_2D,st,K,Y.width,Y.height,0,ct,D,Y.data);b.generateMipmaps=!1}else rt?(at&&e.texStorage2D(i.TEXTURE_2D,Vt,K,J.width,J.height),Tt&&Se(b,J,ct,D)):e.texImage2D(i.TEXTURE_2D,0,K,J.width,J.height,0,ct,D,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){rt&&at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,K,ht[0].width,ht[0].height,J.depth);for(let st=0,Rt=ht.length;st<Rt;st++)if(Y=ht[st],b.format!==On)if(ct!==null)if(rt){if(Tt)if(b.layerUpdates.size>0){let Ht=wh(Y.width,Y.height,b.format,b.type);for(let xt of b.layerUpdates){let le=Y.data.subarray(xt*Ht/Y.data.BYTES_PER_ELEMENT,(xt+1)*Ht/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,xt,Y.width,Y.height,1,ct,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,J.depth,ct,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,K,Y.width,Y.height,J.depth,0,Y.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,J.depth,ct,D,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,K,Y.width,Y.height,J.depth,0,ct,D,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{rt&&at&&e.texStorage2D(i.TEXTURE_2D,Vt,K,ht[0].width,ht[0].height);for(let st=0,Rt=ht.length;st<Rt;st++)Y=ht[st],b.format!==On?ct!==null?rt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ct,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,st,K,Y.width,Y.height,0,Y.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Tt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ct,D,Y.data):e.texImage2D(i.TEXTURE_2D,st,K,Y.width,Y.height,0,ct,D,Y.data)}else if(b.isDataArrayTexture)if(rt){if(at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,K,J.width,J.height,J.depth),Tt)if(b.layerUpdates.size>0){let st=wh(J.width,J.height,b.format,b.type);for(let Rt of b.layerUpdates){let Ht=J.data.subarray(Rt*st/J.data.BYTES_PER_ELEMENT,(Rt+1)*st/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Rt,J.width,J.height,1,ct,D,Ht)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ct,D,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,K,J.width,J.height,J.depth,0,ct,D,J.data);else if(b.isData3DTexture)rt?(at&&e.texStorage3D(i.TEXTURE_3D,Vt,K,J.width,J.height,J.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ct,D,J.data)):e.texImage3D(i.TEXTURE_3D,0,K,J.width,J.height,J.depth,0,ct,D,J.data);else if(b.isFramebufferTexture){if(at)if(rt)e.texStorage2D(i.TEXTURE_2D,Vt,K,J.width,J.height);else{let st=J.width,Rt=J.height;for(let Ht=0;Ht<Vt;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,K,st,Rt,0,ct,D,null),st>>=1,Rt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let st=i.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),J.parentNode!==st){st.appendChild(J),f.add(b),st.onpaint=Rt=>{let Ht=Rt.changedElements;for(let xt of f)Ht.includes(xt.image)&&(xt.needsUpdate=!0)},st.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let Ht=i.RGBA,xt=i.RGBA,le=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ht,xt,le,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(rt&&at){let st=Bt(ht[0]);e.texStorage2D(i.TEXTURE_2D,Vt,K,st.width,st.height)}for(let st=0,Rt=ht.length;st<Rt;st++)Y=ht[st],rt?Tt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ct,D,Y):e.texImage2D(i.TEXTURE_2D,st,K,ct,D,Y);b.generateMipmaps=!1}else if(rt){if(at){let st=Bt(J);e.texStorage2D(i.TEXTURE_2D,Vt,K,st.width,st.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,D,J)}else e.texImage2D(i.TEXTURE_2D,0,K,ct,D,J);E(b)&&b.mipmapsAutoUpdate===!0&&M(it),dt.__version=ot.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function nn(R,b,z){if(b.image.length!==6)return;let it=se(R,b),Q=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let ot=n.get(Q);if(Q.version!==ot.__version||it===!0){e.activeTexture(i.TEXTURE0+z);let dt=jt.getPrimaries(jt.workingColorSpace),Z=b.colorSpace===fi?null:jt.getPrimaries(b.colorSpace),J=b.colorSpace===fi||dt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ct=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,K=[];for(let xt=0;xt<6;xt++)!ct&&!D?K[xt]=y(b.image[xt],!0,s.maxCubemapSize):K[xt]=D?b.image[xt].image:b.image[xt],K[xt]=Dt(b,K[xt]);let Y=K[0],ht=r.convert(b.format,b.colorSpace),rt=r.convert(b.type),at=A(b.internalFormat,ht,rt,b.normalized,b.colorSpace),Tt=b.isVideoTexture!==!0,Vt=ot.__version===void 0||it===!0,st=Q.dataReady,Rt=w(b,Y);ee(i.TEXTURE_CUBE_MAP,b);let Ht;if(b.isDepthTexture){if(at=v(b.format===di,b.type),Vt)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,at,Y.width,Y.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,at,Y.width,Y.height,0,ht,rt,null)}else if(ct){Tt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,at,Y.width,Y.height);for(let xt=0;xt<6;xt++){Ht=K[xt].mipmaps;for(let le=0;le<Ht.length;le++){let Ue=Ht[le];b.format!==On?ht!==null?Tt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,le,0,0,Ue.width,Ue.height,ht,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,le,at,Ue.width,Ue.height,0,Ue.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,le,0,0,Ue.width,Ue.height,ht,rt,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,le,at,Ue.width,Ue.height,0,ht,rt,Ue.data)}}}else{if(Ht=b.mipmaps,Tt&&Vt){Ht.length>0&&Rt++;let xt=Bt(K[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,at,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(D){Tt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,K[xt].width,K[xt].height,ht,rt,K[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,at,K[xt].width,K[xt].height,0,ht,rt,K[xt].data);for(let le=0;le<Ht.length;le++){let gi=Ht[le].image[xt].image;Tt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,le+1,0,0,gi.width,gi.height,ht,rt,gi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,le+1,at,gi.width,gi.height,0,ht,rt,gi.data)}}else{Tt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ht,rt,K[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,at,ht,rt,K[xt]);for(let le=0;le<Ht.length;le++){let Ue=Ht[le];Tt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,le+1,0,0,ht,rt,Ue.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,le+1,at,ht,rt,Ue.image[xt])}}}E(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ot.__version=Q.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ve(R,b,z,it,Q,ot){let dt=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),J=A(z.internalFormat,dt,Z,z.normalized,z.colorSpace),ct=n.get(b),D=n.get(z);if(D.__renderTarget=b,!ct.__hasExternalTextures){let K=Math.max(1,b.width>>ot),Y=Math.max(1,b.height>>ot);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ot,J,K,Y,b.depth,0,dt,Z,null):e.texImage2D(Q,ot,J,K,Y,0,dt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),pt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,Q,D.__webglTexture,0,_e(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,Q,D.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Fn(R,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let it=b.depthTexture,Q=it&&it.isDepthTexture?it.type:null,ot=v(b.stencilBuffer,Q),dt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(b),ot,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(b),ot,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ot,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,R)}else{let it=b.textures;for(let Q=0;Q<it.length;Q++){let ot=it[Q],dt=r.convert(ot.format,ot.colorSpace),Z=r.convert(ot.type),J=A(ot.internalFormat,dt,Z,ot.normalized,ot.colorSpace);pt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(b),J,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(b),J,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,J,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(R,b,z){let it=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(b.depthTexture);Q.__renderTarget=b;let ot=it?b.depthTexture.image[0]:b.depthTexture.image;(!Q.__webglTexture||ot.width!==b.width||ot.height!==b.height)&&(ot.width=b.width,ot.height=b.height,b.depthTexture.needsUpdate=!0),it?gt(b.depthTexture,0):mt(b.depthTexture,0);let dt=Q.__webglTexture,Z=_e(b),J=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ct=b.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ai)pt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,dt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,dt,0);else if(b.depthTexture.format===di)pt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,dt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mn(R){let b=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let it=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),it){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=it}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let it=0;it<6;it++)Ne(b.__webglFramebuffer[it],R,it);else R.texture.mipmaps.length>0?Ne(b.__webglFramebuffer[0],R,0):Ne(b.__webglFramebuffer,R,0);else if(z){b.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[it]),b.__webglDepthbuffer[it]===void 0)b.__webglDepthbuffer[it]=i.createRenderbuffer(),Fn(b.__webglDepthbuffer[it],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ot)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Fn(b.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function gn(R,b,z){let it=n.get(R);b!==void 0&&ve(it.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&mn(R)}function xn(R){let b=R.texture,z=n.get(R),it=n.get(b);R.addEventListener("dispose",k),L(R);let Q=R.textures,ot=R.isWebGLCubeRenderTarget===!0,dt=Q.length>1;if(dt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=b.version,o.memory.textures++),ot){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let J=0;J<b.mipmaps.length;J++)z.__webglFramebuffer[Z][J]=i.createFramebuffer()}else z.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)z.__webglFramebuffer[Z]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(dt)for(let Z=0,J=Q.length;Z<J;Z++){let ct=n.get(Q[Z]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&pt(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let J=Q[Z];z.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let ct=r.convert(J.format,J.colorSpace),D=r.convert(J.type),K=A(J.internalFormat,ct,D,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),Y=_e(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,K,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Fn(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),ee(i.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)ve(z.__webglFramebuffer[Z][J],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else ve(z.__webglFramebuffer[Z],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Z=0,J=Q.length;Z<J;Z++){let ct=Q[Z],D=n.get(ct),K=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,D.__webglTexture),ee(K,ct),ve(z.__webglFramebuffer,R,ct,i.COLOR_ATTACHMENT0+Z,K,0),E(ct)&&M(K)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,it.__webglTexture),ee(Z,b),b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)ve(z.__webglFramebuffer[J],R,b,i.COLOR_ATTACHMENT0,Z,J);else ve(z.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,Z,0);E(b)?M(Z):b.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&mn(R)}function F(R){let b=R.textures;for(let z=0,it=b.length;z<it;z++){let Q=b[z];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let ot=T(R),dt=n.get(Q).__webglTexture;e.bindTexture(ot,dt),M(ot),e.unbindTexture()}}}let _n=[];function xe(R){if(R.samples>0){if(pt(R)===!1){let b=R.textures,z=R.width,it=R.height,Q=i.COLOR_BUFFER_BIT,ot=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(R),Z=b.length>1;if(Z)for(let ct=0;ct<b.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ct=0;ct<b.length;ct++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let D=n.get(b[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,z,it,0,0,z,it,Q,i.NEAREST),c===!0&&(_n.length=0,_n.push(i.COLOR_ATTACHMENT0+ct),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&_n.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_n))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ct=0;ct<b.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let D=n.get(b[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,D,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function _e(R){return Math.min(s.maxSamples,R.samples)}function pt(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Re(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Dt(R,b){let z=R.colorSpace,it=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==xr&&z!==fi&&(jt.getTransfer(z)===re?(it!==On||Q!==sn)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",z)),b}function Bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Ot,this.resetTextureUnits=tt,this.getTextureUnits=nt,this.setTextureUnits=bt,this.setTexture2D=mt,this.setTexture2DArray=vt,this.setTexture3D=Ct,this.setTextureCube=gt,this.rebindTextures=gn,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=mn,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=pt,this.dispose=G}function yv(i,t){function e(n,s=fi){let r,o=jt.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===Da)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Na)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===La)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===ch)return i.RGB;if(n===On)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===hh)return i.RED;if(n===Ua)return i.RED_INTEGER;if(n===Di)return i.RG;if(n===Oa)return i.RG_INTEGER;if(n===Fa)return i.RGBA_INTEGER;if(n===Xr||n===$r||n===qr||n===Yr)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===Ba||n===za||n===Ha)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Va||n===Ga||n===Wa||n===Xa||n===$a||n===Zr||n===qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Va||n===Ga)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xa)return r.COMPRESSED_R11_EAC;if(n===$a)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zr)return r.COMPRESSED_RG11_EAC;if(n===qa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ya||n===Za||n===ja||n===Ja||n===Ka||n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qa)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===cl||n===hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ll)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===dl||n===jr||n===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bv=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Hn({vertexShader:vv,fragmentShader:bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new $i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends Rn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,m=null,x=typeof XRWebGLBinding<"u",p=new kh,g={},y=e.getContextAttributes(),E=null,M=null,T=[],A=[],v=new At,w=null,L=null,I=new Je;I.viewport=new ye;let N=new Je;N.viewport=new ye;let k=[I,N],W=new Aa,P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let mt=T[j];return mt===void 0&&(mt=new Ps,T[j]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(j){let mt=T[j];return mt===void 0&&(mt=new Ps,T[j]=mt),mt.getGripSpace()},this.getHand=function(j){let mt=T[j];return mt===void 0&&(mt=new Ps,T[j]=mt),mt.getHandSpace()};function X(j){let mt=A.indexOf(j.inputSource);if(mt===-1)return;let vt=T[mt];vt!==void 0&&(vt.update(j.inputSource,j.frame,l||o),vt.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",et);for(let j=0;j<T.length;j++){let mt=A[j];mt!==null&&(A[j]=null,T[j].disconnect(mt))}P=null,G=null,p.reset();for(let j in g)delete g[j];if(t.setRenderTarget(E),u=null,d=null,f=null,s=null,M=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",V),s.addEventListener("inputsourceschange",et),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Ct=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=y.stencil?di:ai,Ct=y.stencil?Ji:Dn);let Ft={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new hn(d.textureWidth,d.textureHeight,{format:On,type:sn,depthTexture:new hi(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new hn(u.framebufferWidth,u.framebufferHeight,{format:On,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function et(j){for(let mt=0;mt<j.removed.length;mt++){let vt=j.removed[mt],Ct=A.indexOf(vt);Ct>=0&&(A[Ct]=null,T[Ct].disconnect(vt))}for(let mt=0;mt<j.added.length;mt++){let vt=j.added[mt],Ct=A.indexOf(vt);if(Ct===-1){for(let Ft=0;Ft<T.length;Ft++)if(Ft>=A.length){A.push(vt),Ct=Ft;break}else if(A[Ft]===null){A[Ft]=vt,Ct=Ft;break}if(Ct===-1)break}let gt=T[Ct];gt&&gt.connect(vt)}}function q(j,mt){mt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(mt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let mt=j.near,vt=j.far;p.texture!==null&&(p.depthNear>0&&(mt=p.depthNear),p.depthFar>0&&(vt=p.depthFar)),W.near=N.near=I.near=mt,W.far=N.far=I.far=vt,(P!==W.near||G!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),P=W.near,G=W.far),W.layers.mask=j.layers.mask|6,I.layers.mask=W.layers.mask&-5,N.layers.mask=W.layers.mask&-3;let Ct=j.parent,gt=W.cameras;q(W,Ct);for(let Ft=0;Ft<gt.length;Ft++)q(gt[Ft],Ct);W.projectionMatrix.copy(I.projectionMatrix),W.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),tt(j,W,Ct)};function tt(j,mt,vt){vt===null?j.matrix.copy(mt.matrixWorld):(j.matrix.copy(vt.matrixWorld),j.matrix.invert(),j.matrix.multiply(mt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(mt.projectionMatrix),j.projectionMatrixInverse.copy(mt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Cs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(j){return g[j]};let nt=null;function bt(j,mt){if(h=mt.getViewerPose(l||o),m=mt,h!==null){let vt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let Ct=!1;vt.length!==W.cameras.length&&(W.cameras.length=0,Ct=!0);for(let Pt=0;Pt<vt.length;Pt++){let ee=vt[Pt],se=null;if(u!==null)se=u.getViewport(ee);else{let Se=f.getViewSubImage(d,ee);se=Se.viewport,Pt===0&&(t.setRenderTargetTextures(M,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(M))}let $t=k[Pt];$t===void 0&&($t=new Je,$t.layers.enable(Pt),$t.viewport=new ye,k[Pt]=$t),$t.matrix.fromArray(ee.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(ee.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(se.x,se.y,se.width,se.height),Pt===0&&(W.matrix.copy($t.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Ct===!0&&W.cameras.push($t)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Pt=f.getDepthInformation(vt[0]);Pt&&Pt.isValid&&Pt.texture&&p.init(Pt,s.renderState)}if(gt&&gt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Pt=0;Pt<vt.length;Pt++){let ee=vt[Pt].camera;if(ee){let se=g[ee];se||(se=new Dr,g[ee]=se);let $t=f.getCameraImage(ee);se.sourceTexture=$t}}}}for(let vt=0;vt<T.length;vt++){let Ct=A[vt],gt=T[vt];Ct!==null&&gt!==void 0&&gt.update(Ct,mt,l||o)}nt&&nt(j,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),m=null}let Ot=new Vf;Ot.setAnimationLoop(bt),this.setAnimationLoop=function(j){nt=j},this.dispose=function(){}}},Mv=new oe,Kf=new kt;Kf.set(-1,0,0,0,1,0,0,0,1);function Sv(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,bh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,E,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&u(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,y,E):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===en&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===en&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),E=y.envMap,M=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Kf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,y,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=E*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wv(i,t,e,n){let s={},r={};function o(y,E){let M=E.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,E){let M=s[y.id];M===void 0&&(m(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",p));let T=E.program;n.updateUBOMapping(y,T);let A=t.render.frame;r[y.id]!==A&&(l(y),r[y.id]=A)}function c(y){let E=i.createBuffer(),M=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(y){let E=s[y.id],M=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,v=M.length;A<v;A++){let w=M[A];if(Array.isArray(w))for(let L=0,I=w.length;L<I;L++)h(w[L],A,L,T);else h(w,A,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,E,M,T){if(d(y,E,M,T)===!0){let A=y.__offset,v=y.value;if(Array.isArray(v)){let w=0;for(let L=0;L<v.length;L++){let I=v[L],N=x(I,!0);f(I,y.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,y.__data)}}function f(y,E,M){typeof y=="number"||typeof y=="boolean"?E[M]=y:y.isMatrix3?(E[M]=y.elements[0],E[M+1]=y.elements[1],E[M+2]=y.elements[2],E[M+3]=0,E[M+4]=y.elements[3],E[M+5]=y.elements[4],E[M+6]=y.elements[5],E[M+7]=0,E[M+8]=y.elements[6],E[M+9]=y.elements[7],E[M+10]=y.elements[8],E[M+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-M),M):y.toArray(E,M)}function d(y,E,M,T){let A=y.value,v=E+"_"+M;if(Array.isArray(A)){T[v]===void 0&&(T[v]=[]);let w=T[v],L=!1;for(let I=0;I<A.length;I++)u(A[I],w,I)===!0&&(L=!0);return L}return u(A,T,v)}function u(y,E,M){if(E[M]===void 0)return typeof y=="number"||typeof y=="boolean"?E[M]=y:ArrayBuffer.isView(y)?E[M]=y.slice():E[M]=y.clone(),!0;{let T=E[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return E[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function m(y){let E=y.uniforms,M=0,T=16;for(let v=0,w=E.length;v<w;v++){let L=Array.isArray(E[v])?E[v]:[E[v]];for(let I=0,N=L.length;I<N;I++){let k=L[I],W=Array.isArray(k.value)?k.value:[k.value],P=Array.isArray(E[v])||Array.isArray(k.value),G=M;for(let V=0,et=W.length;V<et;V++){let q=W[V],tt=x(q,P),nt=M%T,bt=nt%tt.boundary,Ot=nt+bt;M+=bt,Ot!==0&&T-Ot<tt.storage&&(M+=T-Ot),V===0&&(G=M),M+=tt.storage}let X=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new X((M-G)/Float32Array.BYTES_PER_ELEMENT),k.__offset=G}}let A=M%T;return A>0&&(M+=T-A),y.__size=M,y.__cache={},this}function x(y,E){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let E=y.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var Ev=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function Tv(){return Gn===null&&(Gn=new ca(Ev,16,16,Di,Un),Gn.name="DFG_LUT",Gn.minFilter=Qe,Gn.magFilter=Qe,Gn.wrapS=Bn,Gn.wrapT=Bn,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var yl=class{constructor(t={}){let{canvas:e=df(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=sn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=u,p=new Set([Fa,Oa,Ua]),g=new Set([sn,Dn,zs,Ji,Da,Na]),y=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,A=null,v=[],w=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,N=!1,k=null,W=null,P=null,G=null;this._outputColorSpace=je;let X=0,V=0,et=null,q=-1,tt=null,nt=new ye,bt=new ye,Ot=null,j=new Nt(0),mt=0,vt=e.width,Ct=e.height,gt=1,Ft=null,ge=null,Pt=new ye(0,0,vt,Ct),ee=new ye(0,0,vt,Ct),se=!1,$t=new Ei,Se=new ha,Ce=!1,nn=!1,ve=new oe,Fn=new O,Ne=new ye,mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gn=!1;function xn(){return et===null?gt:1}let F=n;function _n(S,U){return e.getContext(S,U)}let xe,_e,pt,Re,Dt,Bt,R,b,z,it,Q,ot,dt,Z,J,ct,D,K,Y,ht,rt,at,Tt;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",xt,!1),F===null){let U="webgl2";if(F=_n(U,S),F===null)throw _n(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(S){throw e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ut("WebGLRenderer: "+S.message),S}function Vt(){xe=new F_(F),xe.init(),rt=new yv(F,xe),_e=new T_(F,xe,t,rt),pt=new xv(F,xe),_e.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),W=F.createFramebuffer(),P=F.createFramebuffer(),G=F.createFramebuffer(),Re=new z_(F),Dt=new iv,Bt=new _v(F,xe,pt,Dt,_e,rt,Re),R=new O_(I),b=new Vg(F),at=new w_(F,b),z=new k_(F,b,Re,at),it=new V_(F,z,b,at,Re),K=new H_(F,_e,Bt),J=new A_(Dt),Q=new nv(I,R,xe,_e,at,J),ot=new Sv(I,Dt),dt=new rv,Z=new uv(xe),D=new S_(I,R,pt,it,m,c),ct=new gv(I,it,_e),Tt=new wv(F,Re,_e,pt),Y=new E_(F,xe,Re),ht=new B_(F,xe,Re),Re.programs=Q.programs,I.capabilities=_e,I.extensions=xe,I.properties=Dt,I.renderLists=dt,I.shadowMap=ct,I.state=pt,I.info=Re}x!==sn&&(L=new W_(x,e.width,e.height,a,s,r));let st=new Bh(I,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=xe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=xe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(S){S!==void 0&&(gt=S,this.setSize(vt,Ct,!1))},this.getSize=function(S){return S.set(vt,Ct)},this.setSize=function(S,U,$=!0){if(st.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=S,Ct=U,e.width=Math.floor(S*gt),e.height=Math.floor(U*gt),$===!0&&(e.style.width=S+"px",e.style.height=U+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(vt*gt,Ct*gt).floor()},this.setDrawingBufferSize=function(S,U,$){vt=S,Ct=U,gt=$,e.width=Math.floor(S*$),e.height=Math.floor(U*$),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(x===sn){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(nt)},this.getViewport=function(S){return S.copy(Pt)},this.setViewport=function(S,U,$,B){S.isVector4?Pt.set(S.x,S.y,S.z,S.w):Pt.set(S,U,$,B),pt.viewport(nt.copy(Pt).multiplyScalar(xn()).round())},this.getScissor=function(S){return S.copy(ee)},this.setScissor=function(S,U,$,B){S.isVector4?ee.set(S.x,S.y,S.z,S.w):ee.set(S,U,$,B),pt.scissor(bt.copy(ee).multiplyScalar(xn()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(S){pt.setScissorTest(se=S)},this.setOpaqueSort=function(S){Ft=S},this.setTransparentSort=function(S){ge=S},this.getClearColor=function(S){return S.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,$=!0){let B=0;if(S){let H=!1;if(et!==null){let ft=et.texture.format;H=p.has(ft)}if(H){let ft=et.texture.type,Mt=g.has(ft),ut=D.getClearColor(),yt=D.getClearAlpha(),Et=ut.r,zt=ut.g,Yt=ut.b;Mt?(y[0]=Et,y[1]=zt,y[2]=Yt,y[3]=yt,F.clearBufferuiv(F.COLOR,0,y)):(E[0]=Et,E[1]=zt,E[2]=Yt,E[3]=yt,F.clearBufferiv(F.COLOR,0,E))}else B|=F.COLOR_BUFFER_BIT}U&&(B|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(B|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&F.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),k=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),D.dispose(),dt.dispose(),Z.dispose(),Bt.dispose(),Dt.dispose(),R.dispose(),it.dispose(),z.dispose(),at.dispose(),Tt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",Eu),st.removeEventListener("sessionend",Tu),ki.stop()};function Rt(S){S.preventDefault(),vr("WebGLRenderer: Context Lost."),N=!0}function Ht(){vr("WebGLRenderer: Context Restored."),N=!1;let S=Re.autoReset,U=ct.enabled,$=ct.autoUpdate,B=ct.needsUpdate,H=ct.type;Vt(),Re.autoReset=S,ct.enabled=U,ct.autoUpdate=$,ct.needsUpdate=B,ct.type=H}function xt(S){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function le(S){let U=S.target;U.removeEventListener("dispose",le),Ue(U)}function Ue(S){gi(S),Dt.remove(S)}function gi(S){let U=Dt.get(S).programs;U!==void 0&&(U.forEach(function($){Q.releaseProgram($)}),S.isShaderMaterial&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,$,B,H,ft){U===null&&(U=mn);let Mt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ut=Dm(S,U,$,B,H);pt.setMaterial(B,Mt);let yt=$.index,Et=1;if(B.wireframe===!0){if(yt=z.getWireframeAttribute($),yt===void 0)return;Et=2}let zt=$.drawRange,Yt=$.attributes.position,St=zt.start*Et,Zt=(zt.start+zt.count)*Et;ft!==null&&(St=Math.max(St,ft.start*Et),Zt=Math.min(Zt,(ft.start+ft.count)*Et)),yt!==null?(St=Math.max(St,0),Zt=Math.min(Zt,yt.count)):Yt!=null&&(St=Math.max(St,0),Zt=Math.min(Zt,Yt.count));let Te=Zt-St;if(Te<0||Te===1/0)return;at.setup(H,B,ut,$,yt);let ue,he=Y;if(yt!==null&&(ue=b.get(yt),he=ht,he.setIndex(ue)),H.isMesh)B.wireframe===!0?(pt.setLineWidth(B.wireframeLinewidth*xn()),he.setMode(F.LINES)):he.setMode(F.TRIANGLES);else if(H.isLine){let Ve=B.linewidth;Ve===void 0&&(Ve=1),pt.setLineWidth(Ve*xn()),H.isLineSegments?he.setMode(F.LINES):H.isLineLoop?he.setMode(F.LINE_LOOP):he.setMode(F.LINE_STRIP)}else H.isPoints?he.setMode(F.POINTS):H.isSprite&&he.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))he.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ve=H._multiDrawStarts,wt=H._multiDrawCounts,Ye=H._multiDrawCount,ne=yt?b.get(yt).bytesPerElement:1,Bi=Dt.get(B).currentProgram.getUniforms();for(let Ge=0;Ge<Ye;Ge++)Bi.setValue(F,"_gl_DrawID",Ge),he.render(Ve[Ge]/ne,wt[Ge])}else if(H.isInstancedMesh)he.renderInstances(St,Te,H.count);else if($.isInstancedBufferGeometry){let Ve=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,wt=Math.min($.instanceCount,Ve);he.renderInstances(St,Te,wt)}else he.render(St,Te)};function wu(S,U,$,B){k!==null&&S.isNodeMaterial&&k.setObject(B,S),Ce===!0&&J.setState(S,$,!1),S.transparent===!0&&S.side===$e&&S.forceSinglePass===!1?(S.side=en,S.needsUpdate=!0,tr(S,U,B),S.side=Li,S.needsUpdate=!0,tr(S,U,B),S.side=$e):tr(S,U,B)}this.compile=function(S,U,$=null){$===null&&($=S),k!==null&&k.renderStart(S,U,$),A=Z.get($),A.init(U),w.push(A),$.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),S!==$&&S.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),A.setupLights(),k!==null&&k.updateLights(A.state.lightsArray),nn=this.localClippingEnabled,Ce=J.init(this.clippingPlanes,nn),Ce===!0&&J.setGlobalState(this.clippingPlanes,U),k!==null&&ct.render(A.state.shadowsArray,$,U);let B=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ft=H.material;if(ft)if(Array.isArray(ft))for(let Mt=0;Mt<ft.length;Mt++){let ut=ft[Mt];wu(ut,$,U,H),B.add(ut)}else wu(ft,$,U,H),B.add(ft)}),A=w.pop(),k!==null&&k.renderEnd(),B},this.compileAsync=function(S,U,$=null){let B=this.compile(S,U,$);return new Promise(H=>{function ft(){if(B.forEach(function(Mt){let yt=Dt.get(Mt).currentProgram;(yt===void 0||yt.isReady())&&B.delete(Mt)}),B.size===0){H(S);return}setTimeout(ft,10)}xe.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let lc=null;function Pm(S){lc&&lc(S)}function Eu(){ki.stop()}function Tu(){ki.start()}let ki=new Vf;ki.setAnimationLoop(Pm),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(S){lc=S,st.setAnimationLoop(S),S===null?ki.stop():ki.start()},st.addEventListener("sessionstart",Eu),st.addEventListener("sessionend",Tu),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(S,U);let $=st.enabled===!0&&st.isPresenting===!0,B=L!==null&&(et===null||$)&&L.begin(I,et);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(U),U=st.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,U,et),A=Z.get(S,w.length),A.init(U),A.state.textureUnits=Bt.getTextureUnits(),w.push(A),ve.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Se.setFromArrayCamera(U):$t.setFromProjectionMatrix(ve,bn,U.reversedDepth),nn=this.localClippingEnabled,Ce=J.init(this.clippingPlanes,nn),T=dt.get(S,v.length),T.init(),v.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Mt=I.xr.getDepthSensingMesh();Mt!==null&&cc(Mt,U,-1/0,I.sortObjects)}cc(S,U,0,I.sortObjects),T.finish(),k!==null&&k.updateLights(A.state.lightsArray),I.sortObjects===!0&&T.sort(Ft,ge),gn=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,gn&&D.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&J.beginShadows();let H=A.state.shadowsArray;if(ct.render(H,S,U),Ce===!0&&J.endShadows(),(B&&L.hasRenderPass())===!1){let Mt=T.opaque,ut=T.transmissive;if(A.setupLights(),U.isArrayCamera){let yt=U.cameras;if(ut.length>0)for(let Et=0,zt=yt.length;Et<zt;Et++){let Yt=yt[Et];Cu(Mt,ut,S,Yt)}gn&&D.render(S);for(let Et=0,zt=yt.length;Et<zt;Et++){let Yt=yt[Et];Au(T,S,Yt,Yt.viewport)}}else ut.length>0&&Cu(Mt,ut,S,U),gn&&D.render(S),Au(T,S,U)}et!==null&&V===0&&(Bt.updateMultisampleRenderTarget(et),Bt.updateRenderTargetMipmap(et)),B&&L.end(I),S.isScene===!0&&S.onAfterRender(I,S,U),at.resetDefaultState(),q=-1,tt=null,w.pop(),w.length>0?(A=w[w.length-1],Bt.setTextureUnits(A.state.textureUnits),Ce===!0&&J.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,k!==null&&k.renderEnd()};function cc(S,U,$,B){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)$=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){let Mt=U.isArrayCamera?Se:$t;if(!S.frustumCulled||S.intersectsFrustum(Mt)){B&&Ne.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ve);let ut=it.update(S),yt=S.material;yt.visible&&T.push(S,ut,yt,$,Ne.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let Mt=U.isArrayCamera?Se:$t;if(!S.frustumCulled||S.intersectsFrustum(Mt)){let ut=it.update(S),yt=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ne.copy(S.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ne.copy(ut.boundingSphere.center)),Ne.applyMatrix4(S.matrixWorld).applyMatrix4(ve)),Array.isArray(yt)){let Et=ut.groups;for(let zt=0,Yt=Et.length;zt<Yt;zt++){let St=Et[zt],Zt=yt[St.materialIndex];Zt&&Zt.visible&&T.push(S,ut,Zt,$,Ne.z,St,U)}}else yt.visible&&T.push(S,ut,yt,$,Ne.z,null,U)}}}let ft=S.children;for(let Mt=0,ut=ft.length;Mt<ut;Mt++)cc(ft[Mt],U,$,B)}function Au(S,U,$,B){let{opaque:H,transmissive:ft,transparent:Mt}=S;A.setupLightsView($),Ce===!0&&J.setGlobalState(I.clippingPlanes,$),B&&pt.viewport(nt.copy(B)),H.length>0&&po(H,U,$),ft.length>0&&po(ft,U,$),Mt.length>0&&po(Mt,U,$),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Cu(S,U,$,B){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[B.id]===void 0){let St=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[B.id]=new hn(1,1,{generateMipmaps:!0,type:St?Un:sn,minFilter:ui,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let ft=A.state.transmissionRenderTarget[B.id],Mt=B.viewport||nt;ft.setSize(Mt.z*I.transmissionResolutionScale,Mt.w*I.transmissionResolutionScale);let ut=I.getRenderTarget(),yt=I.getActiveCubeFace(),Et=I.getActiveMipmapLevel();I.setRenderTarget(ft),I.getClearColor(j),mt=I.getClearAlpha(),mt<1&&I.setClearColor(16777215,.5),I.clear(),gn&&D.render($);let zt=I.toneMapping;I.toneMapping=Vn;let Yt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),A.setupLightsView(B),Ce===!0&&J.setGlobalState(I.clippingPlanes,B),po(S,$,B),Bt.updateMultisampleRenderTarget(ft),Bt.updateRenderTargetMipmap(ft),xe.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Zt=0,Te=U.length;Zt<Te;Zt++){let ue=U[Zt],{object:he,geometry:Ve,material:wt,group:Ye}=ue;if(wt.side===$e&&he.layers.test(B.layers)){let ne=wt.side;wt.side=en,wt.needsUpdate=!0,Ru(he,$,B,Ve,wt,Ye),wt.side=ne,wt.needsUpdate=!0,St=!0}}St===!0&&(Bt.updateMultisampleRenderTarget(ft),Bt.updateRenderTargetMipmap(ft))}I.setRenderTarget(ut,yt,Et),I.setClearColor(j,mt),Yt!==void 0&&(B.viewport=Yt),I.toneMapping=zt}function po(S,U,$){let B=U.isScene===!0?U.overrideMaterial:null;for(let H=0,ft=S.length;H<ft;H++){let Mt=S[H],{object:ut,geometry:yt,group:Et}=Mt,zt=Mt.material;zt.allowOverride===!0&&B!==null&&(zt=B),ut.layers.test($.layers)&&Ru(ut,U,$,yt,zt,Et)}}function Ru(S,U,$,B,H,ft){k!==null&&H.isNodeMaterial&&k.setObject(S,H),S.onBeforeRender(I,U,$,B,H,ft),S.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(I,U,$,B,S,ft),H.transparent===!0&&H.side===$e&&H.forceSinglePass===!1?(H.side=en,H.needsUpdate=!0,I.renderBufferDirect($,U,B,H,S,ft),H.side=Li,H.needsUpdate=!0,I.renderBufferDirect($,U,B,H,S,ft),H.side=$e):I.renderBufferDirect($,U,B,H,S,ft),S.onAfterRender(I,U,$,B,H,ft)}function Iu(S){let U=0;for(let $ of S)$.texture!==null&&U++;return U}function tr(S,U,$){U.isScene!==!0&&(U=mn);let B=Dt.get(S),H=A.state.lights,ft=A.state.shadowsArray,Mt=H.state.version,ut=Q.getParameters(S,H.state,ft,U,$,A.state.lightProbeGridArray),yt=Q.getProgramCacheKey(ut),Et=B.programs;B.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,B.fog=U.fog;let zt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;B.envMap=R.get(S.envMap||B.environment,zt),B.envMapRotation=B.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Et===void 0&&(S.addEventListener("dispose",le),Et=new Map,B.programs=Et,B.programVariants=new Map);let Yt=Et.get(yt);if(Yt!==void 0){if(B.currentProgram===Yt&&B.lightsStateVersion===Mt)return Lu(S,ut),Yt}else ut.uniforms=Q.getUniforms(S),k!==null&&S.isNodeMaterial&&k.build(S,$,ut),S.onBeforeCompile(ut,I),Yt=Q.acquireProgram(ut,yt),Et.set(yt,Yt),B.uniforms=ut.uniforms;let St=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(St.clippingPlanes=J.uniform),Lu(S,ut),B.needsLights=Um(S),B.lightsStateVersion=Mt,B.needsLights&&(St.ambientLightColor.value=H.state.ambient,St.lightProbe.value=H.state.probe,St.sunLights.value=H.state.sun,St.sunLightShadows.value=H.state.sunShadow,St.directionalLights.value=H.state.directional,St.directionalLightShadows.value=H.state.directionalShadow,St.spotLights.value=H.state.spot,St.spotLightShadows.value=H.state.spotShadow,St.rectAreaLights.value=H.state.rectArea,St.ltc_1.value=H.state.rectAreaLTC1,St.ltc_2.value=H.state.rectAreaLTC2,St.pointLights.value=H.state.point,St.pointLightShadows.value=H.state.pointShadow,St.hemisphereLights.value=H.state.hemi,St.sunShadowMatrix.value=H.state.sunShadowMatrix,St.sunShadowCascade.value=H.state.sunShadowCascade,St.directionalShadowMatrix.value=H.state.directionalShadowMatrix,St.spotLightMatrix.value=H.state.spotLightMatrix,St.spotLightMap.value=H.state.spotLightMap,St.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=Iu(A.state.lightProbeGridArray),B.currentProgram=Yt,B.uniformsList=null,Yt}function Lm(S,U,$,B,H){let ft=Dt.get(S),Mt=ft.currentProgram.id+","+B+","+H,ut=ft.programVariants.get(Mt);return ut===void 0?(ut=tr(S,U,$),ft.programVariants.set(Mt,ut)):(ft.currentProgram=ut,ft.uniformsList=null,ft.outputColorSpace=B,ft.toneMapping=H),ut}function Pu(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Hs.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Lu(S,U){let $=Dt.get(S);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function Dm(S,U,$,B,H){U.isScene!==!0&&(U=mn),Bt.resetTextureUnits();let ft=U.fog,Mt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?U.environment:null,ut=et===null?I.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:jt.workingColorSpace,yt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Et=R.get(B.envMap||Mt,yt),zt=B.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Yt=!!$.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),St=!!$.morphAttributes.position,Zt=!!$.morphAttributes.normal,Te=!!$.morphAttributes.color,ue=Vn;B.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ue=I.toneMapping);let he=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ve=he!==void 0?he.length:0,wt=Dt.get(B),Ye=A.state.lights;if(Ce===!0&&(nn===!0||S!==tt)){let be=S===tt&&B.id===q;J.setState(B,S,be)}let ne=!1,Bi=!1;B.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Ye.state.version||H.isBatchedMesh&&wt.batching===!1||!H.isBatchedMesh&&wt.batching===!0||H.isBatchedMesh&&wt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&wt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&wt.instancing===!1||!H.isInstancedMesh&&wt.instancing===!0||H.isSkinnedMesh&&wt.skinning===!1||!H.isSkinnedMesh&&wt.skinning===!0||H.isInstancedMesh&&wt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&wt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&wt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&wt.instancingMorph===!1&&H.morphTexture!==null||wt.envMap!==Et||B.fog===!0&&wt.fog!==ft||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==J.numPlanes||wt.numIntersection!==J.numIntersection)||wt.vertexAlphas!==zt||wt.vertexTangents!==Yt||wt.morphTargets!==St||wt.morphNormals!==Zt||wt.morphColors!==Te||wt.morphTargetsCount!==Ve||wt.numLightProbeGrids!==Iu(A.state.lightProbeGridArray)?ne=!0:(wt.outputColorSpace!==ut||wt.toneMapping!==ue)&&(Bi=!0):(ne=!0,wt.__version=B.version);let Ge=wt.currentProgram;(ne===!0||Bi===!0)&&(Ge=Bi===!0?Lm(B,U,H,ut,ue):tr(B,U,H),k&&B.isNodeMaterial&&k.onUpdateProgram(B,Ge,wt));let mo=!1,xi=!1,zi=!1,te=Ge.getUniforms(),Be=wt.uniforms;if(pt.useProgram(Ge.program)&&(mo=!0,xi=!0,zi=!0),B.id!==q&&(q=B.id,xi=!0),mo||tt!==S){pt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),te.setValue(F,"projectionMatrix",S.projectionMatrix),te.setValue(F,"viewMatrix",S.matrixWorldInverse);let Oe=te.map.cameraPosition;Oe!==void 0&&Oe.setValue(F,Fn.setFromMatrixPosition(S.matrixWorld)),_e.logarithmicDepthBuffer&&te.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&te.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),tt!==S&&(tt=S,xi=!0,zi=!0)}if(wt.needsLights&&(Ye.state.sunShadowMap.length>0&&te.setValue(F,"sunShadowMap",Ye.state.sunShadowMap,Bt),Ye.state.directionalShadowMap.length>0&&te.setValue(F,"directionalShadowMap",Ye.state.directionalShadowMap,Bt),Ye.state.spotShadowMap.length>0&&te.setValue(F,"spotShadowMap",Ye.state.spotShadowMap,Bt),Ye.state.pointShadowMap.length>0&&te.setValue(F,"pointShadowMap",Ye.state.pointShadowMap,Bt)),H.isSkinnedMesh){te.setOptional(F,H,"bindMatrix"),te.setOptional(F,H,"bindMatrixInverse");let be=H.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),te.setValue(F,"boneTexture",be.boneTexture,Bt))}H.isBatchedMesh&&(te.setOptional(F,H,"batchingTexture"),te.setValue(F,"batchingTexture",H._matricesTexture,Bt),te.setOptional(F,H,"batchingIdTexture"),te.setValue(F,"batchingIdTexture",H._indirectTexture,Bt),te.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&te.setValue(F,"batchingColorTexture",H._colorsTexture,Bt));let wn=$.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&K.update(H,$,Ge),(xi||wt.receiveShadow!==H.receiveShadow)&&(wt.receiveShadow=H.receiveShadow,te.setValue(F,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&U.environment!==null&&(Be.envMapIntensity.value=U.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=Tv()),xi){if(te.setValue(F,"toneMappingExposure",I.toneMappingExposure),wt.needsLights&&Nm(Be,zi),ft&&B.fog===!0&&ot.refreshFogUniforms(Be,ft),ot.refreshMaterialUniforms(Be,B,gt,Ct,A.state.transmissionRenderTarget[S.id]),wt.needsLights&&wt.numLightProbeGrids>0){let be=M,Oe=0;for(let Qn of A.state.lightProbeGridArray)Qn.texture!==null&&(be.textures[Oe]=Qn.texture,be.min[Oe]=Qn.boundingBox.min,be.max[Oe]=Qn.boundingBox.max,be.resolution[Oe]=Qn.resolution,Oe++);for(let Qn in be)be[Qn].length=Oe;Be.probesSH.value=be.textures,Be.probesMin.value=be.min,Be.probesMax.value=be.max,Be.probesResolution.value=be.resolution}Hs.upload(F,Pu(wt),Be,Bt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Hs.upload(F,Pu(wt),Be,Bt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&te.setValue(F,"center",H.center),te.setValue(F,"modelViewMatrix",H.modelViewMatrix),te.setValue(F,"normalMatrix",H.normalMatrix),te.setValue(F,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let be=B.uniformsGroups;for(let Oe=0,Qn=be.length;Oe<Qn;Oe++){let Nu=be[Oe];Tt.update(Nu,Ge),Tt.bind(Nu,Ge)}}return Ge}function Nm(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Um(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(S,U,$){let B=Dt.get(S);B.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Dt.get(S.texture).__webglTexture=U,Dt.get(S.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:$,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let $=Dt.get(S);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,$=0){et=S,X=U,V=$;let B=null,H=!1,ft=!1;if(S){let ut=Dt.get(S);if(ut.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(F.FRAMEBUFFER,ut.__webglFramebuffer),nt.copy(S.viewport),bt.copy(S.scissor),Ot=S.scissorTest,pt.viewport(nt),pt.scissor(bt),pt.setScissorTest(Ot),q=-1;return}else if(ut.__webglFramebuffer===void 0)Bt.setupRenderTarget(S);else if(ut.__hasExternalTextures)Bt.rebindTextures(S,Dt.get(S.texture).__webglTexture,Dt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let zt=S.depthTexture;if(ut.__boundDepthTexture!==zt){if(zt!==null&&Dt.has(zt)&&(S.width!==zt.image.width||S.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(S)}}let yt=S.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ft=!0);let Et=Dt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Et[U])?B=Et[U][$]:B=Et[U],H=!0):S.samples>0&&Bt.useMultisampledRTT(S)===!1?B=Dt.get(S).__webglMultisampledFramebuffer:Array.isArray(Et)?B=Et[$]:B=Et,nt.copy(S.viewport),bt.copy(S.scissor),Ot=S.scissorTest}else nt.copy(Pt).multiplyScalar(gt).floor(),bt.copy(ee).multiplyScalar(gt).floor(),Ot=se;if($!==0&&(B=W),pt.bindFramebuffer(F.FRAMEBUFFER,B)&&pt.drawBuffers(S,B),pt.viewport(nt),pt.scissor(bt),pt.setScissorTest(Ot),H){let ut=Dt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,ut.__webglTexture,$)}else if(ft){let ut=U;for(let yt=0;yt<S.textures.length;yt++){let Et=Dt.get(S.textures[yt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+yt,Et.__webglTexture,$,ut)}}else if(S!==null&&$!==0){let ut=Dt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ut.__webglTexture,$)}q=-1};function Du(S){let U=Dt.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=_e.textureFormatReadable(S.format),U.__typeReadable=_e.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,$,B,H,ft,Mt,ut=0){if(!(S&&S.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Mt!==void 0&&(yt=yt[Mt],Array.isArray(yt)&&(yt=yt[0])),yt){pt.bindFramebuffer(F.FRAMEBUFFER,yt);try{let Et=S.textures[ut],zt=Et.format,Yt=Et.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ut);let St=Du(Et);if(St.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-B&&$>=0&&$<=S.height-H&&F.readPixels(U,$,B,H,rt.convert(zt),rt.convert(Yt),ft)}finally{let Et=et!==null?Dt.get(et).__webglFramebuffer:null;pt.bindFramebuffer(F.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(S,U,$,B,H,ft,Mt,ut=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Mt!==void 0&&(yt=yt[Mt],Array.isArray(yt)&&(yt=yt[0])),yt)if(U>=0&&U<=S.width-B&&$>=0&&$<=S.height-H){pt.bindFramebuffer(F.FRAMEBUFFER,yt);let Et=S.textures[ut],zt=Et.format,Yt=Et.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ut);let St=Du(Et);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Zt),F.bufferData(F.PIXEL_PACK_BUFFER,ft.byteLength,F.STREAM_READ),F.readPixels(U,$,B,H,rt.convert(zt),rt.convert(Yt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Te=et!==null?Dt.get(et).__webglFramebuffer:null;pt.bindFramebuffer(F.FRAMEBUFFER,Te);let ue=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await pf(F,ue,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Zt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ft),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Zt),F.deleteSync(ue),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,$=0){let B=Math.pow(2,-$),H=Math.floor(S.image.width*B),ft=Math.floor(S.image.height*B),Mt=U!==null?U.x:0,ut=U!==null?U.y:0;Bt.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Mt,ut,H,ft),pt.unbindTexture()},this.copyTextureToTexture=function(S,U,$=null,B=null,H=0,ft=0){let Mt,ut,yt,Et,zt,Yt,St,Zt,Te,ue=S.isCompressedTexture?S.mipmaps[ft]:S.image;if($!==null)Mt=$.max.x-$.min.x,ut=$.max.y-$.min.y,yt=$.isBox3?$.max.z-$.min.z:1,Et=$.min.x,zt=$.min.y,Yt=$.isBox3?$.min.z:0;else{let te=Math.pow(2,-H);Mt=Math.floor(ue.width*te),ut=Math.floor(ue.height*te),S.isDataArrayTexture?yt=ue.depth:S.isData3DTexture?yt=Math.floor(ue.depth*te):yt=1,Et=0,zt=0,Yt=0}B!==null?(St=B.x,Zt=B.y,Te=B.z):(St=0,Zt=0,Te=0);let he=rt.convert(U.format),Ve=rt.convert(U.type),wt;U.isData3DTexture?(Bt.setTexture3D(U,0),wt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Bt.setTexture2DArray(U,0),wt=F.TEXTURE_2D_ARRAY):(Bt.setTexture2D(U,0),wt=F.TEXTURE_2D),pt.activeTexture(F.TEXTURE0),pt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),pt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),pt.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Ye=pt.getParameter(F.UNPACK_ROW_LENGTH),ne=pt.getParameter(F.UNPACK_IMAGE_HEIGHT),Bi=pt.getParameter(F.UNPACK_SKIP_PIXELS),Ge=pt.getParameter(F.UNPACK_SKIP_ROWS),mo=pt.getParameter(F.UNPACK_SKIP_IMAGES);pt.pixelStorei(F.UNPACK_ROW_LENGTH,ue.width),pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ue.height),pt.pixelStorei(F.UNPACK_SKIP_PIXELS,Et),pt.pixelStorei(F.UNPACK_SKIP_ROWS,zt),pt.pixelStorei(F.UNPACK_SKIP_IMAGES,Yt);let xi=S.isDataArrayTexture||S.isData3DTexture,zi=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let te=Dt.get(S),Be=Dt.get(U),wn=Dt.get(te.__renderTarget),be=Dt.get(Be.__renderTarget);pt.bindFramebuffer(F.READ_FRAMEBUFFER,wn.__webglFramebuffer),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Oe=0;Oe<yt;Oe++)xi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(S).__webglTexture,H,Yt+Oe),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(U).__webglTexture,ft,Te+Oe)),F.blitFramebuffer(Et,zt,Et+Mt,zt+ut,St,Zt,St+Mt,Zt+ut,F.DEPTH_BUFFER_BIT,F.NEAREST);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||Dt.has(S)){let te=Dt.get(S),Be=Dt.get(U);pt.bindFramebuffer(F.READ_FRAMEBUFFER,P),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let wn=0;wn<yt;wn++)xi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,te.__webglTexture,H,Yt+wn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,te.__webglTexture,H),zi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.__webglTexture,ft,Te+wn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Be.__webglTexture,ft),H!==0?F.blitFramebuffer(Et,zt,Et+Mt,zt+ut,St,Zt,St+Mt,Zt+ut,F.COLOR_BUFFER_BIT,F.NEAREST):zi?F.copyTexSubImage3D(wt,ft,St,Zt,Te+wn,Et,zt,Mt,ut):F.copyTexSubImage2D(wt,ft,St,Zt,Et,zt,Mt,ut);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else zi?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(wt,ft,St,Zt,Te,Mt,ut,yt,he,Ve,ue.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(wt,ft,St,Zt,Te,Mt,ut,yt,he,ue.data):F.texSubImage3D(wt,ft,St,Zt,Te,Mt,ut,yt,he,Ve,ue):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ft,St,Zt,Mt,ut,he,Ve,ue.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ft,St,Zt,ue.width,ue.height,he,ue.data):F.texSubImage2D(F.TEXTURE_2D,ft,St,Zt,Mt,ut,he,Ve,ue);pt.pixelStorei(F.UNPACK_ROW_LENGTH,Ye),pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ne),pt.pixelStorei(F.UNPACK_SKIP_PIXELS,Bi),pt.pixelStorei(F.UNPACK_SKIP_ROWS,Ge),pt.pixelStorei(F.UNPACK_SKIP_IMAGES,mo),ft===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(wt),pt.unbindTexture()},this.initRenderTarget=function(S){Dt.get(S).__webglFramebuffer===void 0&&Bt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Bt.setTextureCube(S,0):S.isData3DTexture?Bt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Bt.setTexture2DArray(S,0):Bt.setTexture2D(S,0),pt.unbindTexture()},this.resetState=function(){X=0,V=0,et=null,pt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var Qf={type:"change"},Hh={type:"start"},ep={type:"end"},Ml=new ci,tp=new ze,Av=Math.cos(70*vh.DEG2RAD),De=new O,rn=2*Math.PI,ie={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zh=1e-6,eo=class extends Vr{constructor(t,e=null){super(t,e),this.state=ie.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ii.ROTATE,MIDDLE:Ii.DOLLY,RIGHT:Ii.PAN},this.touches={ONE:Pi.ROTATE,TWO:Pi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new cn,this._lastTargetPosition=new O,this._quat=new cn().setFromUnitVectors(t.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Os,this._sphericalDelta=new Os,this._scale=1,this._panOffset=new O,this._rotateStart=new At,this._rotateEnd=new At,this._rotateDelta=new At,this._panStart=new At,this._panEnd=new At,this._panDelta=new At,this._dollyStart=new At,this._dollyEnd=new At,this._dollyDelta=new At,this._dollyDirection=new O,this._mouse=new At,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Rv.bind(this),this._onPointerDown=Cv.bind(this),this._onPointerUp=Iv.bind(this),this._onContextMenu=Fv.bind(this),this._onMouseWheel=Dv.bind(this),this._onKeyDown=Nv.bind(this),this._onTouchStart=Uv.bind(this),this._onTouchMove=Ov.bind(this),this._onMouseDown=Pv.bind(this),this._onMouseMove=Lv.bind(this),this._interceptControlDown=kv.bind(this),this._interceptControlUp=Bv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ie.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qf),this.update(),this.state=ie.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;De.copy(e).sub(this.target),De.applyQuaternion(this._quat),this._spherical.setFromVector3(De),this.autoRotate&&this.state===ie.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=rn:n>Math.PI&&(n-=rn),s<-Math.PI?s+=rn:s>Math.PI&&(s-=rn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(De.setFromSpherical(this._spherical),De.applyQuaternion(this._quatInverse),e.copy(this.target).add(De),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=De.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new O(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new O(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=De.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ml.origin.copy(this.object.position),Ml.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ml.direction))<Av?this.object.lookAt(this.target):(tp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ml.intersectPlane(tp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>zh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zh||this._lastTargetPosition.distanceToSquared(this.target)>zh?(this.dispatchEvent(Qf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?rn/60*this.autoRotateSpeed*t:rn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){De.setFromMatrixColumn(e,0),De.multiplyScalar(-t),this._panOffset.add(De)}_panUp(t,e){this.screenSpacePanning===!0?De.setFromMatrixColumn(e,1):(De.setFromMatrixColumn(e,0),De.crossVectors(this.object.up,De)),De.multiplyScalar(t),this._panOffset.add(De)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;De.copy(s).sub(this.target);let r=De.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new At,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Cv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Rv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Iv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ep),this.state=ie.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Pv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ie.DOLLY;break;case Ii.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ie.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ie.ROTATE}break;case Ii.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ie.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ie.PAN}break;default:this.state=ie.NONE}this.state!==ie.NONE&&this.dispatchEvent(Hh)}function Lv(i){switch(this.state){case ie.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ie.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Dv(i){this.enabled===!1||this.enableZoom===!1||this.state!==ie.NONE||(i.preventDefault(),this.dispatchEvent(Hh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(ep))}function Nv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Uv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Pi.ROTATE:if(this.enableRotate===!1){this.state=ie.NONE;break}this._handleTouchStartRotate(i),this.state=ie.TOUCH_ROTATE;break;case Pi.PAN:if(this.enablePan===!1){this.state=ie.NONE;break}this._handleTouchStartPan(i),this.state=ie.TOUCH_PAN;break;default:this.state=ie.NONE}break;case 2:switch(this.touches.TWO){case Pi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ie.TOUCH_DOLLY_PAN;break;case Pi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ie.TOUCH_DOLLY_ROTATE;break;default:this.state=ie.NONE}break;default:this.state=ie.NONE}this.state!==ie.NONE&&this.dispatchEvent(Hh)}function Ov(i){switch(this._trackPointer(i),this.state){case ie.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ie.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ie.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ie.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ie.NONE}}function Fv(i){this.enabled!==!1&&i.preventDefault()}function kv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Bv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Qi=Math.PI/180,np={sin:i=>Math.sin(i*Qi),cos:i=>Math.cos(i*Qi),tan:i=>Math.tan(i*Qi),asin:i=>Math.asin(i)/Qi,acos:i=>Math.acos(i)/Qi,atan:i=>Math.atan(i)/Qi,atan2:(i,t)=>Math.atan2(i,t)/Qi,sqrt:Math.sqrt,abs:Math.abs,min:Math.min,max:Math.max,round:Math.round,floor:Math.floor,ceil:Math.ceil},ip={pi:Math.PI};function zv(i){let t=[],e=/\s*(?:(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)|([A-Za-z_][A-Za-z0-9_]*)|(\S))/y,n;for(e.lastIndex=0;e.lastIndex<i.length&&(n=e.exec(i));)if(n[1]!==void 0)t.push({k:"num",v:parseFloat(n[1])});else if(n[2]!==void 0)t.push({k:"name",v:n[2]});else if(n[3]!==void 0){if(!"+-*/%(),".includes(n[3]))throw new Error(`expression "${i}": unexpected "${n[3]}"`);t.push({k:"op",v:n[3]})}return t}function Hv(i){let t=zv(String(i)),e=0,n=new Set,s=()=>t[e],r=()=>t[e++],o=d=>{let u=r();if(!u||u.v!==d)throw new Error(`expression "${i}": expected "${d}"`)};function a(){let d=r();if(!d)throw new Error(`expression "${i}": unexpected end`);if(d.k==="num")return()=>d.v;if(d.k==="op"&&d.v==="("){let u=h();return o(")"),u}if(d.k==="op"&&d.v==="-"){let u=c();return m=>-u(m)}if(d.k==="op"&&d.v==="+")return c();if(d.k==="name"){if(s()&&s().v==="("){let u=Object.hasOwn(np,d.v)?np[d.v]:null;if(!u)throw new Error(`expression "${i}": unknown function ${d.v}`);r();let m=[];if(s()&&s().v!==")")for(m.push(h());s()&&s().v===",";)r(),m.push(h());return o(")"),x=>u(...m.map(p=>p(x)))}return Object.hasOwn(ip,d.v)?()=>ip[d.v]:(n.add(d.v),u=>{let m=Object.hasOwn(u,d.v)?u[d.v]:void 0;if(typeof m!="number"||!Number.isFinite(m))throw new Error(`expression "${i}": unknown name ${d.v}`);return m})}throw new Error(`expression "${i}": unexpected "${d.v}"`)}function c(){return a()}function l(){let d=c();for(;s()&&"*/%".includes(s().v)&&s().k==="op";){let u=r().v,m=c(),x=d;d=u==="*"?p=>x(p)*m(p):u==="/"?p=>x(p)/m(p):p=>x(p)%m(p)}return d}function h(){let d=l();for(;s()&&(s().v==="+"||s().v==="-")&&s().k==="op";){let u=r().v,m=l(),x=d;d=u==="+"?p=>x(p)+m(p):p=>x(p)-m(p)}return d}let f=h();if(e<t.length)throw new Error(`expression "${i}": unexpected "${t[e].v}"`);return{names:n,fn:f}}var sp=new Map;function fn(i,t={}){if(typeof i=="number")return i;if(typeof i!="string")throw new Error(`expected a number or an expression, got ${JSON.stringify(i)}`);let e=sp.get(i);return e||(e=Hv(i),sp.set(i,e)),e.fn(t)}var ts=(i,t)=>i.map(e=>fn(e,t));function Vh(i,t={}){return String(i).replace(/\{([^{}:]+)(?::(\d))?\}/g,(e,n,s)=>{let r=fn(n.trim(),t),o=s!==void 0?+s:Math.abs(r-Math.round(r))<1e-9?0:1;return r.toFixed(o)})}var Qt={add:(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],sub:(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],scale:(i,t)=>[i[0]*t,i[1]*t,i[2]*t],lerp:(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],len:i=>Math.hypot(i[0],i[1],i[2])},pn={ident:()=>[0,0,0,1],fromAxisAngle(i,t){let e=Math.hypot(i[0],i[1],i[2])||1,n=Math.sin(t/2)/e;return[i[0]*n,i[1]*n,i[2]*n,Math.cos(t/2)]},mul(i,t){return[i[3]*t[0]+i[0]*t[3]+i[1]*t[2]-i[2]*t[1],i[3]*t[1]-i[0]*t[2]+i[1]*t[3]+i[2]*t[0],i[3]*t[2]+i[0]*t[1]-i[1]*t[0]+i[2]*t[3],i[3]*t[3]-i[0]*t[0]-i[1]*t[1]-i[2]*t[2]]},rotate(i,t){let[e,n,s,r]=i,o=2*(n*t[2]-s*t[1]),a=2*(s*t[0]-e*t[2]),c=2*(e*t[1]-n*t[0]);return[t[0]+r*o+(n*c-s*a),t[1]+r*a+(s*o-e*c),t[2]+r*c+(e*a-n*o)]},slerp(i,t,e){let[n,s,r,o]=t,a=i[0]*n+i[1]*s+i[2]*r+i[3]*o;a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c,l;if(a>.9995)c=1-e,l=e;else{let d=Math.acos(a),u=Math.sin(d);c=Math.sin((1-e)*d)/u,l=Math.sin(e*d)/u}let h=[i[0]*c+n*l,i[1]*c+s*l,i[2]*c+r*l,i[3]*c+o*l],f=Math.hypot(...h)||1;return h.map(d=>d/f)}},es={linear:i=>i,inOut:i=>i*i*(3-2*i),out:i=>1-(1-i)*(1-i)},no=i=>Math.min(1,Math.max(0,i)),Gs=i=>i*Math.PI/180,Xn=()=>({p:[0,0,0],q:pn.ident()}),Tl=(i,t)=>Qt.add(pn.rotate(i.q,t),i.p),Al=(i,t)=>({q:pn.mul(i.q,t.q),p:Qt.add(pn.rotate(i.q,t.p),i.p)});function Vv(i,t,e){return{p:Qt.lerp(i.p,t.p,e),q:pn.slerp(i.q,t.q,e)}}function El(i,t=[0,0,0]){if(!i)return[0,0,0];if(Array.isArray(i))return i.slice(0,3);let e=[0,0,i.dz||0];if(i.outx!==void 0&&(e[0]=(t[0]>=0?1:-1)*i.outx),i.radial!==void 0){let n=Math.hypot(t[0],t[1]),s=n>1e-6?[t[0]/n,t[1]/n]:[1,0];e[0]+=s[0]*i.radial,e[1]+=s[1]*i.radial}return i.dx!==void 0&&(e[0]+=i.dx),i.dy!==void 0&&(e[1]+=i.dy),e}function Gh(i,t){let e=i.rot||null,n=i.dp;if(n===void 0&&((i.radial!==void 0||i.outx!==void 0)&&(n={radial:i.radial,outx:i.outx,dz:i.dz}),n))for(let s of Object.keys(n))n[s]===void 0&&delete n[s];return{t:i.t??0,dp:El(n,t),deg:e?e.deg:0,axis:e?e.axis:null,pivot:e?e.pivot||[0,0,0]:null}}function wl(i){if(!i.axis||!i.deg)return{p:i.dp.slice(),q:pn.ident()};let t=pn.fromAxisAngle(i.axis,Gs(i.deg)),e=i.pivot||[0,0,0];return{q:t,p:Qt.add(Qt.sub(e,pn.rotate(t,e)),i.dp)}}function Gv(i,t,e){return{t:0,dp:Qt.lerp(i.dp,t.dp,e),deg:i.deg+(t.deg-i.deg)*e,axis:i.axis||t.axis,pivot:i.pivot||t.pivot}}function Wv(i,t,e=es.inOut){if(t<=i[0].t)return wl(i[0]);let n=i[i.length-1];if(t>=n.t)return wl(n);for(let s=0;s<i.length-1;s++){let r=i[s],o=i[s+1];if(t>=r.t&&t<=o.t){let a=o.t>r.t?(t-r.t)/(o.t-r.t):1;return wl(Gv(r,o,e(a)))}}return wl(n)}function Xh(i,t,e,n,s={}){let r=s[i],o=Xn();if(r?.fixed)o={p:r.fixed.p.slice(),q:r.fixed.q.slice()};else if(r?.samples)o=Xv(r.samples,$h(r,t,n)[Object.keys(r.vars)[0]]);else if(r){let c={...n,...$h(r,t,n)};for(let l of r.chain||[]){let h;if(l.t)h={q:pn.ident(),p:ts(l.t,c)};else if(l.rx!==void 0||l.ry!==void 0||l.rz!==void 0){let f=l.rx!==void 0?[1,0,0]:l.ry!==void 0?[0,1,0]:[0,0,1];h={q:pn.fromAxisAngle(f,Gs(fn(l.rx??l.ry??l.rz,c))),p:[0,0,0]}}else if(l.rot){let f=pn.fromAxisAngle(ts(l.rot.axis,c),Gs(fn(l.rot.deg,c))),d=l.rot.pivot?ts(l.rot.pivot,c):[0,0,0];h={q:f,p:Qt.sub(d,pn.rotate(f,d))}}else throw new Error(`pose ${i}: unknown chain entry ${JSON.stringify(l)}`);o=Al(h,o)}}let a=e?El(e):[0,0,0];return{q:o.q,p:Qt.add(o.p,a)}}function Xv(i,t){if(!(t>i[0][0]))return{p:i[0][1].slice(),q:i[0][2].slice()};let e=i[i.length-1];if(t>=e[0])return{p:e[1].slice(),q:e[2].slice()};let n=0,s=i.length-1;for(;s-n>1;){let o=n+s>>1;i[o][0]<=t?n=o:s=o}let r=(t-i[n][0])/(i[s][0]-i[n][0]);return{p:Qt.lerp(i[n][1],i[s][1],r),q:pn.slerp(i[n][2],i[s][2],r)}}function $h(i,t,e){let n={};for(let[s,r]of Object.entries(i?.vars||{}))n[s]=t&&t[s]!=null?t[s]:fn(r,e);return n}function Wh(i,t,e,n){let s={};for(let r of Object.keys(t?.vars||{})){let o=i.vars?.[r]??i[r];s[r]=n&&n[r]!=null?n[r]:o!=null?fn(o,e):null}return $h(t,s,e)}function $v(i,t,e,n,s){let r=a=>Xh(a.pose,Wh(a,n[a.pose],e,s),a.dp,e,n);if(t<=i[0].t)return r(i[0]);let o=i[i.length-1];if(t>=o.t)return r(o);for(let a=0;a<i.length-1;a++){let c=i[a],l=i[a+1];if(t>=c.t&&t<=l.t){let h=es.inOut(l.t>c.t?(t-c.t)/(l.t-c.t):1);if(c.pose===l.pose){let f=n[c.pose],d=Wh(c,f,e,s),u=Wh(l,f,e,s),m={};for(let g of Object.keys(d))m[g]=d[g]+(u[g]-d[g])*h;let x=c.dp?El(c.dp):[0,0,0],p=l.dp?El(l.dp):[0,0,0];return Xh(c.pose,m,Qt.lerp(x,p,h),e,n)}return Vv(r(c),r(l),h)}}return r(o)}function qv(i,t){let e=i.groups[t]?.pose;return i.poses[e]?Xh(e,null,null,i.params,i.poses):Xn()}function Yv(i,t){return i.initial?.group[t]||qv(i,t)}function Zv(i,t){let e=[];for(let n of i||[]){let s=n.repeat?Object.entries(n.repeat)[0]:null;(s?s[1]:[null]).forEach((o,a)=>{let c=s?{...t,[s[0]]:o}:t,l={type:n.type,group:n.group||null,index:a,label:n.label?Vh(n.label,c):""},h=n.t?ts(n.t,c):[0,1];if(l.t=[Math.max(0,Math.min(1,h[0])),Math.max(0,Math.min(1,h[1]))],l.at=ts(n.at||[0,0,0],c),n.type==="drill"){let f=ts(n.axis||[0,0,-1],c),d=Qt.len(f)||1;l.axis=Qt.scale(f,1/d),l.dia=fn(n.dia??3,c),l.depth=fn(n.depth??10,c),l.surface=fn(n.surface??0,c),l.approach=fn(n.approach??12,c)}else if(n.type==="callout")l.text=Vh(n.text||"",c);else throw new Error(`unknown op type ${n.type}`);e.push(l)})}return e}function rp(i,t){return t<=.15?-i.approach*(1-es.inOut(t/.15)):t<=.75?i.depth*es.inOut((t-.15)/.6):i.depth-(i.depth+i.approach)*es.inOut((t-.75)/.25)}function op(i,t){let e=[];for(let n of i.ops){if(t<n.step.t0)break;let s=n.t1-n.t0,r=s>0?no((t-n.t0)/s):1,o=t<n.t0?"pending":t>=n.t1?"done":"active",a={op:n,phase:o,u:r};if(n.type==="drill"){a.tip=o==="active"?rp(n,r):null;let c=o==="done"?n.depth:o==="active"?Math.max(...[.15,.75].map(l=>rp(n,Math.min(r,l)))):0;a.hole=Math.max(0,c-n.surface)}e.push(a)}return e}function Yh(i,t={}){let e={};for(let n of i.options||[])e[n.id]=typeof t[n.id]=="boolean"?t[n.id]:!!n.default;return e}function jv(i,t){if(!i.option)return!0;let e=i.option.startsWith("!"),n=!!t[e?i.option.slice(1):i.option];return e?!n:n}function Zh(i,t={}){let e=t.optional||{},n=Yh(i,t.options),s=p=>!(p.optional&&e[p.id]===!1)&&jv(p,n),r=new Map;for(let p of t.steps||i.steps)for(let g of p.moves||[])for(let y of g.to)!y.startsWith("@")&&!r.has(y)&&r.set(y,p);let o=new Set([...r].filter(([,p])=>!s(p)).map(([p])=>p)),a=t.initial||null,c=new Map(i.instances.map(p=>[p.id,p])),l=[],h=new Map,f=new Map,d=[],u=0;for(let p of t.steps||i.steps){if(!s(p))continue;let g=p.dur??3,y={id:p.id,index:l.length,stage:p.stage,title:p.title,text:p.text||"",dur:g,t0:u,t1:u+g,raw:p,targets:new Set,groupTargets:new Set},E=[];for(let T of p.moves||[]){let A=T.to,v=A.length,[w,L]=T.t||[0,1],I=Math.min(T.stagger||0,v>1?.7/(v-1):0);for(let N=0;N<v;N++){let k=A[N];if(o.has(k)&&!a)continue;let W=w+N*I*(L-w),P=L-(v-1-N)*I*(L-w),G={step:y,t0:u+W*g,t1:u+P*g,hideAfter:!!T.hideAfter};if(k.startsWith("@")){let X=k.slice(1);G.keys=T.keys.map(V=>({...V,pose:V.pose||i.groups?.[X]?.pose})).sort((V,et)=>V.t-et.t),f.has(X)||f.set(X,[]),f.get(X).push(G),E.push(f.get(X)),y.groupTargets.add(X)}else{if(a&&!a.inst[k]?.visible)continue;let X=c.get(k)?.center||[0,0,0],V;T.keys?V=T.keys.map(et=>Gh(et,X)):V=[Gh({t:0,...T.from},X),Gh({t:1},X)],V.sort((et,q)=>et.t-q.t),G.keys=V,h.has(k)||h.set(k,[]),h.get(k).push(G),y.targets.add(k)}}}let M=Zv(p.ops,i.params||{});if(!((p.moves||[]).length&&!y.targets.size&&!y.groupTargets.size&&!M.length)){for(let T of M)d.push({...T,step:y,t0:u+T.t[0]*g,t1:u+T.t[1]*g}),y.ops=(y.ops||0)+1;l.push(y),u+=g}}for(let p of h.values())p.sort((g,y)=>g.step.t0-y.step.t0||g.t0-y.t0);for(let p of f.values())p.sort((g,y)=>g.step.t0-y.step.t0||g.t0-y.t0);let m=new Set,x=new Set;for(let p of i.instances)h.has(p.id)||(a&&a.inst[p.id]?.visible?m.add(p.id):x.add(p.id));return d.sort((p,g)=>p.step.t0-g.step.t0||p.t0-g.t0),{steps:l,total:u,tracks:h,groupTracks:f,absent:x,idle:m,initial:a,ops:d,params:i.params||{},poses:i.poses||{},groups:i.groups||{}}}function ap(i,t){let e=Ws(i,i.total,{vars:t}),n={};for(let[s,r]of Object.entries(e.inst))n[s]={visible:r.visible,pose:r.pose};return{inst:n,group:e.group}}function ns(i,t){if(!i.steps.length)return-1;for(let e=i.steps.length-1;e>=0;e--)if(t>=i.steps[e].t0)return e;return 0}function Ws(i,t,e={}){let n={},s={},r=ns(i,t),o=i.steps[r];for(let[a,c]of i.tracks){let l=i.initial?.inst[a],h=l?l.pose:Xn(),f=!!l,d=!1,u=l?"placed":"future";for(let m of c){if(t<m.step.t0)break;f=!0,u="placed";let x=m.t1-m.t0,p=x>0?no((t-m.t0)/x):t>=m.t1?1:0;h=Wv(m.keys,p),t>m.t0&&t<m.t1&&(d=!0),m.hideAfter&&t>=m.t1&&(f=!1,u="gone")}n[a]={visible:f,absent:!1,phase:u,pose:h,active:d}}for(let a of i.absent)n[a]={visible:!1,absent:!0,phase:"absent",pose:Xn(),active:!1};for(let a of i.idle||[])n[a]={visible:!0,absent:!1,phase:"placed",pose:i.initial.inst[a].pose,active:!1};for(let a of Object.keys(i.initial?.group||{}))i.groupTracks.has(a)||(s[a]=i.initial.group[a]);for(let[a,c]of i.groupTracks){let l=Yv(i,a);for(let h of c){if(t<h.step.t0)break;let f=h.t1-h.t0,d=f>0?no((t-h.t0)/f):t>=h.t1?1:0;l=$v(h.keys,d,i.params,i.poses,e.vars)}s[a]=l}return{T:t,stepIndex:r,step:o,inst:n,group:s}}var Jv=(i,t)=>((t-i)%360+540)%360-180;function jh(i,t,e){return{target:Qt.lerp(i.target,t.target,e),az:i.az+Jv(i.az,t.az)*e,el:i.el+(t.el-i.el)*e,dist:i.dist+(t.dist-i.dist)*e}}function Kv(i,t,e){if(!t.length)return null;let n=ns(i,e),s=i.steps[n],r=t[n],o=t[Math.max(0,n-1)],a=Math.min(2.4,s.dur*.7),c=a>0?es.inOut(no((e-s.t0)/a)):1;return jh(o,r,n===0?1:c)}function lp(i){let t=Gs(i.az),e=Gs(i.el);return[i.target[0]+i.dist*Math.sin(t)*Math.cos(e),i.target[1]-i.dist*Math.cos(t)*Math.cos(e),i.target[2]+i.dist*Math.sin(e)]}function qh(i,t,e,n=null,s=0){let r=[1e9,1e9,1e9],o=[-1e9,-1e9,-1e9],a=0;for(let h of e){let f=t.get(h),d=i.inst[h];if(!f||!d||!d.visible)continue;let u=i.group[f.group]||Xn(),m=s&&n?n.get(h):null,x=m?{p:Qt.add(d.pose.p,Qt.scale(m,s)),q:d.pose.q}:d.pose,p=Al(u,x),g=f.bbox;for(let y=0;y<8;y++){let E=Tl(p,[y&1?g[3]:g[0],y&2?g[4]:g[1],y&4?g[5]:g[2]]);for(let M=0;M<3;M++)r[M]=Math.min(r[M],E[M]),o[M]=Math.max(o[M],E[M])}a++}let c=a?[(r[0]+o[0])/2,(r[1]+o[1])/2,(r[2]+o[2])/2]:[0,0,0],l=a?Qt.len(Qt.sub(o,r))/2:0;return{lo:r,hi:o,n:a,center:c,radius:l}}function cp(i,t,e,{fov:n=38,aspect:s=1.5,opts:r={},allIds:o=null}={}){let a=t.raw.camera||{},l=[t.t0+1e-6,(t.t0+t.t1)/2,t.t1-1e-6].map(L=>Ws(i,L,r)),h=a.focus&&a.focus.length?a.focus:o||[...e.keys()],f=l.map(L=>qh(L,e,h)).filter(L=>L.n);if(!f.length)return{target:[0,0,100],endTarget:[0,0,100],az:a.az??38,el:a.el??35,dist:1200,follow:!1,focus:h,travel:0,rOne:0};let d=[1e9,1e9,1e9],u=[-1e9,-1e9,-1e9];for(let L of f)for(let I=0;I<3;I++)d[I]=Math.min(d[I],L.lo[I]),u[I]=Math.max(u[I],L.hi[I]);let m=[(d[0]+u[0])/2,(d[1]+u[1])/2,(d[2]+u[2])/2],x=Math.tan(Gs(n)/2),p=Math.min(x,x*(s||1)),g=2*Math.atan(p),y=L=>Math.max(220,Math.max(60,L)/Math.sin(g/2)*1.05/(a.zoom||1)),E=Qt.len(Qt.sub(u,d))/2,M=Math.max(...f.map(L=>L.radius)),T=0;for(let L=0;L<f.length;L++)for(let I=L+1;I<f.length;I++)T=Math.max(T,Qt.len(Qt.sub(f[L].center,f[I].center)));let A=a.follow!=null?!!a.follow:T>Math.max(120,M*.6),v=qh(l[l.length-1],e,h),w=A&&v.n?v.center:m;return{target:m,endTarget:w,az:a.az??38,el:a.el??35,dist:y(A?M*1.15:E),follow:A,focus:h,travel:T,rOne:M}}function hp(i,t,e,n,{state:s=null,opts:r={},explodeOff:o=null,explode:a=0}={}){let c=Kv(i,t,e);if(!c)return null;let l=ns(i,e),h=t[l],f=l>0&&t[l-1].follow;if(h?.follow||f){let d=s||Ws(i,e,r),u=h.target;if(h.follow){let y=qh(d,n,h.focus,o,a);y.n&&(u=y.center)}let m=i.steps[l],x=Math.min(2.4,m.dur*.7),p=es.inOut(x>0?no((e-m.t0)/x):1),g=l===0?u:t[l-1].endTarget||t[l-1].target;c.target=Qt.lerp(g,u,p)}return c}function up(i,t,e){let n=[],s=[],r=[...t.values()].filter(o=>o.part===e);if(!r.length)return{direct:n,group:s};for(let o=0;o<i.steps.length;o++){let a=i.steps[o];if([...a.targets].some(h=>t.get(h)?.part===e)){n.push(o);continue}if(!a.groupTargets.size)continue;let c=r.filter(h=>h.group&&a.groupTargets.has(h.group));if(!c.length)continue;let l=Ws(i,a.t0+1e-6);c.some(h=>l.inst[h.id]?.visible)&&s.push(o)}return{direct:n,group:s}}var Jh=new Map;function ce(i,t){if(Jh.has(i))return Jh.get(i);let e=t;try{let n=getComputedStyle(document.documentElement).getPropertyValue("--3d-"+i).trim(),s=/^#([0-9a-f]{6})$/i.exec(n);s&&(e=parseInt(s[1],16))}catch{}return Jh.set(i,e),e}var on=(i,t)=>"#"+ce(i,t).toString(16).padStart(6,"0");function dp(i,t=""){try{return getComputedStyle(document.documentElement).getPropertyValue(i).trim()||t}catch{return t}}var is=1,Cl=new Map;function Il(i){let t=Cl.get(i.id);if(!t){let e=new we;e.userData={open:i.open,over:i.over};let n=new He(i.positions,3);e.setAttribute("position",n),e.setIndex(new He(i.indices,1));let s=new Mn(new O(...i.bbox.slice(0,3)),new O(...i.bbox.slice(3)));e.boundingBox=s,e.boundingSphere=s.getBoundingSphere(new zn);let r=new we;r.setAttribute("position",n),r.setIndex(new He(i.edges,1)),r.boundingSphere=e.boundingSphere,t={geo:e,edges:r,bbox:i.bbox,nf:i.nf},Cl.set(i.id,t)}return t}function Pl(i,t,e){let n=i.geometry;return{id:t,plate:e,mesh:i,positions:n.attributes.position.array,index:n.index.array,matrix:i.matrixWorld.elements.slice(),open:n.userData.open,over:n.userData.over,box:n.boundingBox.clone().applyMatrix4(i.matrixWorld)}}function fp(){for(let i of Cl.values())i.geo.dispose(),i.edges.dispose();Cl.clear()}var Qv=.034,tb=5,Rl=class{constructor(t){this.host=t,this.renderer=new yl({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.sharp=Math.min(window.devicePixelRatio||1,2),this.renderer.setPixelRatio(this.sharp),this.slow=0,this.heavy=!1,this.draft=!1,this.renderer.localClippingEnabled=!0,this.renderer.outputColorSpace=je,t.appendChild(this.renderer.domElement),this.scene=new Mr,this.camera=new Je(30,1,5,12e3),this.camera.up.set(0,0,1),this.camera.layers.enable(is),this.camera.position.set(600,-900,700),this.controls=new eo(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.14,this.controls.maxDistance=6e4,this.controls.zoomToCursor=!0,this.controls.screenSpacePanning=!0,this.scene.add(new Fr(ce("sky",15265526),ce("ground",3159356),1.1));let e=new qi(ce("sun",16777215),1.6);e.position.set(400,-600,900),this.scene.add(e);let n=new qi(ce("fill",11848684),.6);n.position.set(-700,500,300),this.scene.add(n);let s=new qi(ce("rim",16769728),.35);s.position.set(0,900,-300),this.scene.add(s),this.onFrame=null,this.onRender=null,this.onUserCamera=null,this.glide=null,this.frames=0,this.raf=0,this.last=0,this.controls.addEventListener("start",()=>{this.glide=null,this.onUserCamera&&this.onUserCamera(),this.request()}),this.controls.addEventListener("change",()=>this.request()),this.renderer.domElement.addEventListener("webglcontextrestored",()=>this.request()),new ResizeObserver(()=>this.resize()).observe(t),this.resize()}showcase(){let t=this.controls,e=()=>{t.autoRotate=!1};t.enableZoom=!1,t.enablePan=!1,!matchMedia("(prefers-reduced-motion: reduce)").matches&&(t.autoRotate=!0,t.autoRotateSpeed=4,t.addEventListener("start",e),setTimeout(e,15e3),this.request())}turn(t,e){this.controls.autoRotate=!1;let n=this.view();this.setView({...n,az:n.az+t,el:Math.max(-85,Math.min(85,n.el+e))})}request(){this.raf||(this.raf=requestAnimationFrame(t=>this.tick(t)))}tick(t){this.raf=0;let e=this.last?Math.min(.25,(t-this.last)/1e3):0;this.last=t;let n=!1;if(this.onFrame&&this.onFrame(e)&&(n=!0),this.glide){let s=this.glide;s.t=Math.min(1,s.t+e/s.dur);let r=s.t*s.t*(3-2*s.t);this.place(jh(s.from,s.to,r)),s.t>=1?this.glide=null:n=!0}this.controls.update()&&(n=!0),e>0&&(this.slow=e>Qv?this.slow+1:0,this.slow>=tb&&(this.heavy=!0)),this.draftMode(n&&this.heavy),this.fitDepth(),this.renderer.render(this.scene,this.camera),this.lens&&this.drawLens(),this.frames++,this.onRender&&this.onRender(),n?this.request():this.last=0}draftMode(t){if(clearTimeout(this.settle),t!==this.draft){if(!t){this.settle=setTimeout(()=>{this.applyDraft(!1),this.request()},120);return}this.applyDraft(!0)}}applyDraft(t){this.draft=t,this.renderer.setPixelRatio(t?Math.max(1,this.sharp/2):this.sharp),t?this.camera.layers.disable(is):this.camera.layers.enable(is)}resetSpeed(){this.slow=0,this.heavy=!1}fitDepth(){let t=this.camera,e=t.position.distanceTo(this.controls.target),n=Math.min(5,Math.max(.01,e/200)),s=Math.max(12e3,e*6);(Math.abs(n-t.near)>n*.1||s!==t.far)&&(t.near=n,t.far=s,t.updateProjectionMatrix())}resize(){let t=Math.max(1,this.host.clientWidth),e=Math.max(1,this.host.clientHeight);this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.request()}view(){let t=this.camera.position,e=this.controls.target,n=Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z)||1,s=Math.asin((t.z-e.z)/n)*180/Math.PI,r=Math.atan2(t.x-e.x,-(t.y-e.y))*180/Math.PI;return{target:[e.x,e.y,e.z],az:r,el:s,dist:n}}place(t){let e=lp(t);this.camera.position.set(e[0],e[1],e[2]),this.controls.target.set(t.target[0],t.target[1],t.target[2]),this.camera.lookAt(this.controls.target)}setView(t,e=0){e>0&&!matchMedia("(prefers-reduced-motion: reduce)").matches?this.glide={from:this.view(),to:t,t:0,dur:e}:(this.glide=null,this.place(t)),this.request()}setClip(t){this.renderer.clippingPlanes=t||[],this.request()}hit(t,e){let n=this.rc||(this.rc=new zr);return n.setFromCamera(new At(e.x,e.y),this.camera),n.intersectObjects(t,!1).find(s=>[...this.renderer.clippingPlanes,...s.object.material.clippingPlanes||[]].every(r=>r.distanceToPoint(s.point)>=-1e-6))||null}ray(t,e){let n=new O(t/this.host.clientWidth*2-1,1-e/this.host.clientHeight*2,.5).unproject(this.camera),s=this.camera.position;return{origin:s.toArray(),dir:n.sub(s).normalize().toArray()}}drawLens(){let{x:t,y:e,left:n,top:s,size:r,zoom:o}=this.lens,a=this.renderer,c=this.camera,l=this.host.clientWidth,h=this.host.clientHeight,f=r/o;c.setViewOffset(l,h,t-f/2,e-f/2,f,f),a.setViewport(n,h-s-r,r,r),a.setScissor(n,h-s-r,r,r),a.setScissorTest(!0),a.render(this.scene,c),a.setScissorTest(!1),a.setViewport(0,0,l,h),c.clearViewOffset()}project(t){let e=new O(t[0],t[1],t[2]).project(this.camera);return e.z>1?null:[(e.x*.5+.5)*this.host.clientWidth,(-e.y*.5+.5)*this.host.clientHeight]}snapshot(t=null){this.applyDraft(!1),this.renderer.render(this.scene,this.camera);let e=this.renderer.domElement;if(!t)return e.toDataURL("image/png");let n=document.createElement("canvas"),s=n.getContext("2d");return n.width=e.width,n.height=e.height,s.drawImage(e,0,0),t(s,e.width/this.host.clientWidth),n.toDataURL("image/png")}};var eb=["show","fade","hide"];function nb(i,t){let e=i.find(n=>n.id===t);return e?i.filter(n=>n.part===e.part).map(n=>n.id):[]}var Ll=class{constructor(t=50){this.cap=t,this.map=new Map,this.past=[],this.future=[],this.rev=0,this.scopeAll=!1,this.scopePart=null}selectPart(t){let e=t||null;return e!==this.scopePart&&(this.scopePart=e,this.scopeAll=!1),this.scopeAll}setScope(t){return this.scopeAll=!!t,this.scopeAll}targetIds(t,e){if(!e)return[];let n=nb(t,e);return this.scopeAll&&n.length>1?n:[e]}get(t){return this.map.get(t)||"show"}get size(){return this.map.size}counts(){let t=0,e=0;for(let n of this.map.values())n==="hide"?t++:e++;return{hidden:t,faded:e}}get any(){return this.map.size>0}snap(){return[...this.map]}load(t){this.map=new Map(t),this.rev++}set(t,e){if(!eb.includes(e))return!1;let n=new Map(this.map);for(let s of t)e==="show"?n.delete(s):n.set(s,e);return this.commit(n)}isolate(t,e){let n=new Set(e);if(t.every(c=>n.has(c)?this.get(c)==="show":this.get(c)==="hide")&&this.isoBefore){let c=this.isoBefore;return this.isoBefore=null,this.commit(new Map(c))}let r=this.snap(),o=new Map;for(let c of t)n.has(c)||o.set(c,"hide");let a=this.commit(o);return a&&(this.isoBefore=r),a}reset(){return this.commit(new Map)}commit(t){return ib(t,this.map)?!1:(this.past.push(this.snap()),this.past.length>this.cap&&this.past.shift(),this.future=[],this.map=t,this.rev++,this.isoBefore=null,!0)}get canUndo(){return this.past.length>0}get canRedo(){return this.future.length>0}undo(){return this.past.length?(this.future.push(this.snap()),this.load(this.past.pop()),!0):!1}redo(){return this.future.length?(this.past.push(this.snap()),this.load(this.future.pop()),!0):!1}serialize(){let t={hide:[],fade:[]};for(let[n,s]of this.map)t[s].push(n);let e=[];for(let n of["hide","fade"])t[n].length&&e.push(`${n}=${t[n].sort().join(",")}`);return e.join("&")}restore(t,e){let n=typeof t=="string"?new URLSearchParams(t):t,s=e?new Set(e):null,r=new Map;for(let o of["fade","hide"])for(let a of(n.get(o)||"").split(","))a&&/^[\w.-]{1,64}$/.test(a)&&(!s||s.has(a))&&r.set(a,o);this.map=r,this.rev++,this.past=[],this.future=[],this.isoBefore=null}};function ib(i,t){if(i.size!==t.size)return!1;for(let[e,n]of i)if(t.get(e)!==n)return!1;return!0}function pp({added:i,user:t="show",xray:e=!1,focus:n=!1,partGhost:s=!1,nextPreview:r=!1}){return!i&&!r?{draw:!1,opacity:0,pickable:!1,outline:0,tier:"absent"}:t==="hide"?{draw:!1,opacity:0,pickable:!1,outline:0,tier:"hide"}:t==="fade"?{draw:!0,opacity:.16,pickable:!1,outline:.35,tier:"fade"}:!i&&r?{draw:!0,opacity:.14,pickable:!1,outline:0,tier:"preview"}:e&&!n?{draw:!0,opacity:.18,pickable:!0,outline:.5,tier:"xray"}:s?{draw:!0,opacity:.42,pickable:!0,outline:1,tier:"ghost"}:{draw:!0,opacity:1,pickable:!0,outline:1,tier:"normal"}}function mp(i,t,e){if(!i)return"show";let n=t.filter(o=>o.group===i).map(o=>o.id);if(!n.length)return"show";let s=n.map(e);if(s.every(o=>o==="hide"))return"hide";let r=s.filter(o=>o!=="hide");return r.length&&r.every(o=>o==="fade")?"fade":"show"}function gp(i,t){return[...i].filter(e=>t(e)==="hide")}function xp(i,t){return i==="hide"?`${t} hidden`:i==="fade"?`${t} faded`:`${t} shown`}var sb=new Nt(ce("highlight",3900150)),rb=new wi({color:ce("hole",461068),polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),ob=new Ln({color:ce("steel",12174028),metalness:.85,roughness:.28}),ab=new Ln({color:ce("chuck",2962235),metalness:.5,roughness:.5}),_p=new O(0,1,0),lb=new Nt(ce("edge",658446)),cb=new Nt(ce("edge-faded",6258608)),hb=.12,Dl=class{constructor(t,e,n){this.stage=t,this.m=e,this.base=n,this.root=new Ke,this.root.visible=!1,t.scene.add(this.root),this.seq="assembly",this.opts={xray:!1,ghost:!1,explode:0,edges:!0,section:{on:!1,axis:"x",pos:0},optional:{},options:{},vars:{}},this.objs=new Map,this.groups=new Map,this.T=0,this.autoCam=!0,this.clipPlane=new ze(new O(-1,0,0),0),this.instById=new Map(e.instances.map(s=>[s.id,s])),this.labels=[],this.opObjs=new Map,this.loaded=0,this.vis=new Ll,this.hover=null,this.opState=new Map,this.opRev=-1,this.onVis=null,this.groupInsts=new Map;for(let s of e.instances)this.groupInsts.has(s.group)||this.groupInsts.set(s.group,[]),this.groupInsts.get(s.group).push({id:s.id,group:s.group})}load(t){let e=new Hr(1600,32,ce("grid-major",4936541),ce("grid",3159613));e.rotation.x=Math.PI/2,e.position.set(0,300,-.2),e.material.transparent=!0,e.material.opacity=.5,this.root.add(e);for(let l of Object.keys(this.m.groups)){let h=new Ke;this.groups.set(l,h),this.root.add(h)}for(let l of this.m.instances){let h=this.m.parts[l.part]||{color:on("part",13421772),kind:"printed"},f=new Ln({color:h.color,roughness:h.kind==="hardware"?.35:.62,metalness:h.kind==="hardware"?.6:.03,flatShading:!0,side:$e,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});f.emissive=sb.clone(),f.emissiveIntensity=0;let d=new un({color:ce("edge",658446),transparent:!0,opacity:.45}),u=new Ke;u.name=l.id,u.visible=!1,(this.groups.get(l.group)||this.root).add(u),this.objs.set(l.id,{inst:l,holder:u,mesh:null,lines:null,mat:f,lmat:d,part:h})}this.recompile();let n=this.m.instances.length,s=l=>ir(l.mesh).then(h=>{let f=this.objs.get(l.id),{geo:d,edges:u}=Il(h);if(f.mesh=new Ee(d,f.mat),f.mesh.userData.instance=l.id,f.lines=new Pn(u,f.lmat),f.lines.layers.set(is),l.m)for(let m of[f.mesh,f.lines]){let x=l.m;m.matrixAutoUpdate=!1,m.matrix.set(x[0],x[3],x[6],x[9],x[1],x[4],x[7],x[10],x[2],x[5],x[8],x[11],0,0,0,1)}f.holder.add(f.mesh,f.lines),this.loaded++,t&&t(this.loaded,n),this.applyObj(l.id),this.stage.request()}),r=Promise.all(this.m.instances.map(s)),o=this.tl.steps[0]?[...this.tl.steps[0].targets]:[],a=Promise.all(o.map(l=>ir(this.instById.get(l).mesh))),c=this.m.instances.every(l=>Wu(l.mesh))?Promise.resolve():_o(this.base+"/"+(this.m.pack||"assembly.vpk.gz"));return{first:Promise.race([a,c.then(()=>a)]),all:Promise.all([r,c])}}dispose(){for(let t of this.objs.values())t.mat.dispose(),t.lmat.dispose();this.root.children.find(t=>t.type==="GridHelper")?.dispose(),this.clearOps(),this.stage.scene.remove(this.root)}setActive(t){this.root.visible=t,t?(this.applyClip(),this.stage.request()):(this.stage.setClip([]),this.labels=[])}recompile(){let t=this.tl&&this.tl.steps[ns(this.tl,this.T)]?.id,e=Zh(this.m,{optional:this.opts.optional,options:this.opts.options});this.asmTl=e,this.explodeOff=new Map;for(let[s,r]of e.tracks){let a=r[0].keys[0].dp.slice();if(Qt.len(a)<1){let c=this.instById.get(s).center,l=Math.hypot(c[0],c[1]);a=l>30?[c[0]/l*60,c[1]/l*60,0]:[0,0,60]}this.explodeOff.set(s,a)}if(this.tl=this.seq==="disassembly"&&this.m.disassembly?Zh(this.m,{optional:this.opts.optional,options:this.opts.options,steps:this.m.disassembly.steps,initial:ap(e)}):e,this.tl!==e){let s={t0:-2,t1:-1,id:""},r=e.ops.filter(o=>o.type==="drill").map(o=>({...o,step:s,t0:-2,t1:-1}));this.tl.ops=[...r,...this.tl.ops]}this.cams=this.tl.steps.map(s=>this.stepCamera(s)),this.buildOps();let n=t?this.tl.steps.findIndex(s=>s.id===t):-1;this.T=Math.min(this.T,this.tl.total),n>=0&&(this.T=Math.min(Math.max(this.T,this.tl.steps[n].t0),this.tl.steps[n].t1-1e-6)),this.apply()}setSequence(t){t==="disassembly"&&!this.m.disassembly&&(t="assembly"),!(t===this.seq&&this.tl)&&(this.seq=t,this.tl=null,this.T=0,this.selected=null,this.recompile())}refreshCams(){this.cams=this.tl.steps.map(t=>this.stepCamera(t))}get total(){return this.tl.total}stepCamera(t){let e=this.stage.camera;return cp(this.tl,t,this.instById,{fov:e.fov,aspect:e.aspect||1,opts:this.opts})}get stepIndex(){return ns(this.tl,this.T)}get step(){return this.tl.steps[this.stepIndex]}setT(t,{camera:e=!0}={}){this.T=Math.min(this.tl.total,Math.max(0,t)),this.apply(),e&&this.autoCam&&this.applyCamera()}applyCamera(t=0){if(this.m.model){this.frame(this.shownIds(),1.18,{az:38,el:34},t);return}let e=hp(this.tl,this.cams,this.T,this.instById,{state:this.state,opts:this.opts,explodeOff:this.explodeOff,explode:this.opts.explode});e&&this.stage.setView(e,t)}seekStep(t,e="start"){let n=this.tl.steps[Math.max(0,Math.min(this.tl.steps.length-1,t))];this.autoCam=!0,this.setT(e==="end"?n.t1-1e-6:n.t0+1e-6,{camera:!1}),this.applyCamera(.45)}setOption(t,e){this.opts[t]=e,t==="optional"||t==="options"?this.recompile():(this.apply(),this.applyClip())}setVar(t,e){this.opts.vars={...this.opts.vars,[t]:e},this.apply()}applyClip(){let t=this.opts.section;if(this.root.visible&&t.on){let e={x:[-1,0,0],y:[0,-1,0],z:[0,0,-1]}[t.axis];this.clipPlane.normal.set(e[0],e[1],e[2]),this.clipPlane.constant=t.pos,this.stage.setClip([this.clipPlane])}else this.stage.setClip([])}apply(){this.state=Ws(this.tl,this.T,this.opts);let t=this.state;for(let[n,s]of this.groups){let r=t.group[n]||Xn();s.position.set(...r.p),s.quaternion.set(...r.q)}let e=this.tl.steps[t.stepIndex+1];this.nextTargets=e?e.targets:new Set;for(let n of this.objs.keys())this.applyObj(n);this.applyOps(),this.stage.request()}applyObj(t){let e=this.state,n=this.objs.get(t);if(!e||!n)return;let s=e.inst[t],r=e.step,o=!s.visible&&s.phase==="future"&&this.opts.ghost&&!s.absent&&this.nextTargets.has(t),a=this.vis.get(t),c=!!(r&&r.targets.has(t)),l=pp({added:s.visible,user:a,xray:this.opts.xray,focus:c,partGhost:!!n.part.ghost,nextPreview:o});n.lk=l,n.pickable=l.pickable;let h=l.draw?l.opacity:0;n.opT=h,n.op===void 0||n.user===void 0?(n.op=h,n.ramp=!1):n.user!==a&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(n.ramp=!0),n.user=a,n.ramp||(n.op=h),this.paint(n,t,s,o?Xn():s.pose)}paint(t,e,n,s){let r=t.lk;if(t.holder.visible=!!t.mesh&&(r.draw||t.op>.004),!t.holder.visible)return;if(s){let l=this.opts.explode?this.explodeOff.get(e):null,h=l?Qt.add(s.p,Qt.scale(l,this.opts.explode)):s.p;t.holder.position.set(...h),t.holder.quaternion.set(...s.q)}let o=t.op;t.mat.transparent=o<1,t.mat.opacity=o,t.mat.depthWrite=o>=.5;let a=e===this.selected||e===this.hover;t.mat.emissiveIntensity=r.tier==="preview"?.55:a?.35:r.tier==="fade"?0:this.m.model?.14:this.state.step?.targets.has(e)?.35:0;let c=this.opts.edges&&r.outline>0&&o>.004;t.lines.visible=c,c&&(t.lmat.color.copy(r.tier==="fade"?cb:lb),t.lmat.opacity=r.tier==="fade"?.5*Math.min(1,o/.16):.18+.3*o)}tick(t){let e=!1,n=t/hb;for(let[s,r]of this.objs){if(!r.ramp)continue;let o=r.opT-r.op;Math.abs(o)<=n?(r.op=r.opT,r.ramp=!1):(r.op+=Math.sign(o)*n,e=!0),this.paint(r,s,null,null)}return e}userState(t){return this.vis.get(t)}setVis(t,e){let n=this.vis.set(t,e);return n&&this.visChanged(),n}isolate(t){let e=Array.isArray(t)?t:[t],n=this.vis.isolate(this.m.instances.map(s=>s.id),e);return n&&this.visChanged(),n}resetVis(){let t=this.vis.reset();return t&&this.visChanged(),t}undoVis(){let t=this.vis.undo();return t&&this.visChanged(),t}redoVis(){let t=this.vis.redo();return t&&this.visChanged(),t}restoreVis(t){this.vis.restore(t,this.m.instances.map(e=>e.id)),this.visChanged()}visChanged(){this.apply(),this.onVis&&this.onVis()}copies(t){let e=this.instById.get(t);return e?this.m.instances.filter(n=>n.part===e.part).map(n=>n.id):[]}setHover(t){if(t===this.hover)return;let e=this.hover;this.hover=t,this.state&&(e&&this.applyObj(e),t&&this.applyObj(t),this.stage.request())}boundsOf(t){let e=[1e9,1e9,1e9],n=[-1e9,-1e9,-1e9];for(let s of t){let r=this.instById.get(s),o=this.state?.inst[s];if(!r||!o)continue;let a=this.state.group[r.group]||Xn(),c=Al(a,o.visible?o.pose:Xn()),l=r.bbox;for(let h=0;h<8;h++){let f=Tl(c,[h&1?l[3]:l[0],h&2?l[4]:l[1],h&4?l[5]:l[2]]);for(let d=0;d<3;d++)e[d]=Math.min(e[d],f[d]),n[d]=Math.max(n[d],f[d])}}return e[0]>n[0]?null:{lo:e,hi:n}}shownIds(){return[...this.objs].filter(([,t])=>t.lk?.draw&&t.pickable).map(([t])=>t)}fit(t={},e=.45){return this.autoCam=!1,this.frame(this.shownIds(),1.18,t,e)}focus(t){return this.autoCam=!1,this.frame([t],1.5)}frame(t,e,n={},s=.45){let r=this.boundsOf(t);if(!r)return!1;let{lo:o,hi:a}=r,c=this.stage.camera,l={...this.stage.view(),...n},h=l.az*Math.PI/180,f=l.el*Math.PI/180,d=Math.tan(c.fov*Math.PI/360),u=d*(c.aspect||1),m=Qt.scale(Qt.sub(a,o),.5),x=[Math.cos(h),Math.sin(h),0],p=[Math.sin(h)*Math.cos(f),-Math.cos(h)*Math.cos(f),Math.sin(f)],g=[-Math.sin(h)*Math.sin(f),Math.cos(h)*Math.sin(f),Math.cos(f)],y=this.m.model?1:60;for(let E=0;E<8;E++){let M=[E&1?m[0]:-m[0],E&2?m[1]:-m[1],E&4?m[2]:-m[2]],T=A=>A[0]*M[0]+A[1]*M[1]+A[2]*M[2];y=Math.max(y,T(p)+e*Math.max(Math.abs(T(x))/u,Math.abs(T(g))/d))}return this.stage.setView({...l,target:[(o[0]+a[0])/2,(o[1]+a[1])/2,(o[2]+a[2])/2],dist:y},s),!0}select(t){this.selected=t,this.apply()}clearOps(){for(let t of this.opObjs.values())t.bit?.removeFromParent(),t.hole?.removeFromParent(),t.hole?.geometry.dispose(),t.bit?.traverse(e=>e.geometry?.dispose()),t.mats?.forEach(e=>e.dispose());this.opObjs.clear()}buildOps(){this.clearOps(),this.tl.ops.forEach((t,e)=>{if(t.type!=="drill")return;let n=t.group&&this.groups.get(t.group)||this.root,s=t.dia/2,r=t.depth+t.approach+25,o=new Ke,a=ob.clone(),c=ab.clone(),l=rb.clone(),h=new Ee(new Ti(s,s*.92,r,18).translate(0,r/2,0),a),f=new Ee(new Nr(s,s*1.2,18).rotateX(Math.PI).translate(0,s*.6,0),a);h.position.y=s*1.2;let d=Math.max(7,s*3),u=new Ee(new Ti(d,d*.8,34,24).translate(0,17+r+s*1.2,0),c);o.add(h,f,u),o.quaternion.setFromUnitVectors(_p,new O(-t.axis[0],-t.axis[1],-t.axis[2])),o.visible=!1,n.add(o);let m=new Ee(new Ti(s*1.04,s*1.04,1,20).translate(0,-.5,0),l);m.quaternion.copy(o.quaternion),m.visible=!1,n.add(m),this.opObjs.set(e,{bit:o,hole:m,op:t,mats:[a,c,l]})})}applyOps(){let t=op(this.tl,this.T),e=this.state.step,n=[],s=new Map(t.map(r=>[r.op,r]));this.opRev!==this.vis.rev&&(this.opRev=this.vis.rev,this.opState.clear()),this.tl.ops.forEach((r,o)=>{let a=s.get(r),c=this.opObjs.get(o),l=e&&r.step===e,h=this.opState.get(o);if(h===void 0&&(h=mp(r.group,this.groupInsts.get(r.group)||[],d=>this.vis.get(d)),this.opState.set(o,h)),h==="hide"){c&&(c.bit.visible=!1,c.hole.visible=!1);return}let f=h==="fade";if(c)for(let d of c.mats)d.transparent=f,d.opacity=f?.16:1,d.depthWrite=!f;if(r.type==="drill"&&c){if(c.bit.visible=!!a&&a.phase==="active",c.bit.visible){let u=Qt.add(r.at,Qt.scale(r.axis,a.tip));c.bit.position.set(...u),c.bit.rotateOnAxis(_p,.9)}let d=a?a.hole:0;if(c.hole.visible=d>.05,c.hole.visible){let u=Qt.add(r.at,Qt.scale(r.axis,r.surface-.3));c.hole.position.set(...u),c.hole.scale.set(1,d+.3,1)}l&&a&&r.label&&(a.phase==="active"||a.phase==="done"&&r.index===0)&&n.push({group:r.group,at:Qt.add(r.at,Qt.scale(r.axis,r.surface)),text:r.label,kind:"drill",active:a.phase==="active",faded:f})}else r.type==="callout"&&l&&a&&a.phase!=="pending"&&n.push({group:r.group,at:r.at,text:r.text,kind:"callout",active:!0,faded:f})}),this.labels=n}screenLabels(){return this.root.visible?this.labels.map(t=>{let e=t.group&&this.state.group[t.group],n=e?Tl(e,t.at):t.at,s=this.stage.project(n);return s?{...t,x:s[0],y:s[1]}:null}).filter(Boolean):[]}pick(t,e){return this.hit(t,e)?.object.userData.instance??null}hit(t,{through:e=!1}={}){let n=[];for(let s of this.objs.values())s.holder.visible&&s.mesh&&(s.pickable||e&&s.lk?.tier==="fade")&&n.push(s.mesh);return this.root.updateMatrixWorld(!0),this.stage.hit(n,t)}pickPoint(t){let e=this.hit(t);return e&&{positions:e.object.geometry.attributes.position.array,index:e.object.geometry.index.array,matrix:e.object.matrixWorld.elements.slice(),triangle:e.faceIndex,point:e.point.toArray(),distance:e.distance}}solids(){return this.root.updateMatrixWorld(!0),this.m.instances.map(t=>[t,this.objs.get(t.id)?.mesh]).filter(([,t])=>t).map(([t,e])=>Pl(e,t.id,t.plate||1))}get poseKey(){return`${this.T.toFixed(4)}|${this.opts.explode}|${JSON.stringify(this.opts.vars)}|${this.seq}`}stepOfPart(t){for(let e of this.tl.steps)for(let n of e.targets)if(this.instById.get(n)?.part===t)return e.index;return-1}};var ub=new Nt(ce("highlight",3900150));function db(i,t=26){let e=document.createElement("canvas");e.width=256,e.height=64;let n=e.getContext("2d");n.font=`500 ${t*1.6}px ${dp("--font-outlier","ui-monospace, monospace")}`,n.fillStyle=on("label",14410474),n.textAlign="left",n.textBaseline="middle",n.fillText(i,6,32);let s=new Pr(e),r=new Tr(new Ls({map:s,transparent:!0,depthTest:!1}));return r.scale.set(70,17.5,1),r.center.set(0,.5),r}var Nl=class{constructor(t,e,n,s){this.stage=t,this.doc=e,this.m=n,this.base=s,this.bed=e.bed,this.root=new Ke,this.root.visible=!1,t.scene.add(this.root),this.items=[],this.clip=new ze(new O(0,0,-1),1e6),this.layerMM=null,this.selected=null,this.hovered=null}setActive(t){this.root.visible=t,t?this.applyClip():this.stage.setClip([]),this.stage.request()}dispose(){this.clear(),this.stage.scene.remove(this.root)}clear(){for(;this.root.children.length;){let t=this.root.children[0];this.root.remove(t),t.traverse(e=>{e.material&&!e.userData.shared&&((e.material.map||null)?.dispose?.(),e.material.dispose?.())})}this.items=[]}loadMeshes(t){return _o(this.base+"/"+(this.doc.pack||"plates.vpk.gz"),(e,n,s)=>t&&t(n+1,s))}async show(t,e){let n=this.token=(this.token||0)+1,s=this.doc.packages.find(h=>h.id===t);this.pkg=s,this.plateSel=e,this.clear();let[r,o]=this.bed,a=e==="all"?s.plates:[s.plates[e-1]],c=e==="all"?Math.ceil(Math.sqrt(s.plates.length)):1;this.plateOrigins=[],this.maxZ=0;let l=[];a.forEach((h,f)=>{let d=e==="all"?f%c*1.2*r:0,u=e==="all"?-Math.floor(f/c)*1.2*o:0;this.plateOrigins.push([d,u]),r&&this.root.add(this.bedObject(d,u,h,e==="all")),h.items.forEach((m,x)=>{l.push(ir(m.mesh).then(p=>{if(n!==this.token)return;let{geo:g,edges:y}=Il(p),E=this.m.parts[m.part]||{title:m.part,color:on("part",12303291),kind:"printed",role:""},M=new Ln({color:E.color,roughness:.6,metalness:.04,flatShading:!0,side:$e,clippingPlanes:[this.clip],emissive:ub.clone(),emissiveIntensity:0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),T=new Ee(g,M),A=m.m;T.matrixAutoUpdate=!1,T.matrix.set(A[0],A[3],A[6],A[9]+m.at[0]+d,A[1],A[4],A[7],A[10]+m.at[1]+u,A[2],A[5],A[8],A[11],0,0,0,1),T.matrixWorldNeedsUpdate=!0;let v=new Pn(y,new un({color:ce("edge",658446),transparent:!0,opacity:.4,clippingPlanes:[this.clip]}));v.layers.set(is),v.matrixAutoUpdate=!1,v.matrix.copy(T.matrix),T.userData={plate:h.n,idx:x,item:m,part:m.part},this.root.add(T,v),this.items.push({mesh:T,lines:v,mat:M,it:m,plate:h.n,part:E}),this.maxZ=Math.max(this.maxZ,m.bbox[5]),this.stage.request()}))})});for(let h of a)for(let f of h.items)this.maxZ=Math.max(this.maxZ,f.bbox[5]);return this.ready=Promise.all(l).then(()=>{this.root.updateMatrixWorld(!0),this.stage.request()}),this.root.updateMatrixWorld(!0),this.applyClip(),this.stage.request(),this.view()}bedObject(t,e,n,s){let[r,o]=this.bed,a=new Ke,c=new Ee(new $i(r,o),new wi({color:ce("bed",2369839),transparent:!0,opacity:.95,depthWrite:!1}));c.position.set(t+r/2,e+o/2,-.3),c.userData.shared=!1,a.add(c);let l=[];for(let u=0;u<=r;u+=10)l.push(t+u,e,-.2,t+u,e+o,-.2);for(let u=0;u<=o;u+=10)l.push(t,e+u,-.2,t+r,e+u,-.2);let h=new we;h.setAttribute("position",new Me(l,3)),a.add(new Pn(h,new un({color:ce("bed-grid",4015180),transparent:!0,opacity:.5})));let f=n.margin!=null&&n.margin<3,d=new we;if(d.setAttribute("position",new Me([t,e,0,t+r,e,0,t+r,e+o,0,t,e+o,0],3)),a.add(new Cr(d,new un({color:f?ce("tight",15774761):ce("bed-edge",9279653)}))),s){let u=db(`Plate ${n.n}${n.hours!=null?"  "+n.hours+" h":""}`);u.position.set(t+2,e+o+12,0),a.add(u)}return a}view(t=90){let[e,n]=this.bed;if(!e){let x=[1/0,1/0,-1/0,-1/0];for(let p of this.pkg.plates)for(let g of p.items)x[0]=Math.min(x[0],g.bbox[0]),x[1]=Math.min(x[1],g.bbox[1]),x[2]=Math.max(x[2],g.bbox[3]),x[3]=Math.max(x[3],g.bbox[4]);return{target:[(x[0]+x[2])/2,(x[1]+x[3])/2,0],az:0,el:t,dist:Math.hypot(x[2]-x[0],x[3]-x[1])/2/Math.sin(this.stage.camera.fov*Math.PI/360)/Math.min(1,this.stage.camera.aspect||1)*1.1+this.maxZ}}let s=this.plateOrigins.map(x=>x[0]),r=this.plateOrigins.map(x=>x[1]),o=Math.min(...s),a=Math.max(...s)+e,c=Math.min(...r),l=Math.max(...r)+n,h=a-o,f=l-c,d=this.stage.camera.aspect||1.5,u=this.stage.camera.fov*Math.PI/180,m=Math.max(f/2/Math.tan(u/2),h/2/Math.tan(u/2)/d)*1.12;return{target:[(o+a)/2,(c+l)/2,0],az:0,el:t,dist:m}}setLayerMM(t){this.layerMM=t,this.applyClip()}applyClip(){this.layerMM==null?this.clip.constant=1e6:this.clip.constant=this.layerMM,this.root.visible&&this.stage.setClip([]),this.stage.request()}pick(t){let e=this.stage.hit(this.items.map(n=>n.mesh),t);return e?this.items.find(n=>n.mesh===e.object):null}pickPoint(t){let e=this.stage.hit(this.items.map(n=>n.mesh),t);return e&&{positions:e.object.geometry.attributes.position.array,index:e.object.geometry.index.array,matrix:e.object.matrixWorld.elements.slice(),triangle:e.faceIndex,point:e.point.toArray(),distance:e.distance,plate:e.object.userData.plate}}get poseKey(){return`${this.pkg?.id}|${this.plateSel}`}solids(){return this.root.updateMatrixWorld(!0),this.items.map(t=>Pl(t.mesh,`${t.plate}:${t.mesh.userData.idx}`,t.plate))}highlight(t,e=!1){for(let n of this.items)n.mat.emissiveIntensity=n===this.selected?.5:n===t?.28:0;this.stage.request()}highlightMany(t){let e=new Set(t);for(let n of this.items)n.mat.emissiveIntensity=n===this.selected?.5:e.has(n)?.3:0;this.stage.request()}select(t){this.selected=t,this.highlight(t)}byKey(t,e){return this.items.find(n=>n.plate===t&&n.mesh.userData.idx===e)}};var fb=250,pb=400,mb=8,gb=400,xb=1800,$s=null,$n=null,Kh=0,io=0,Qh=0,pi=null,Xs=null,yp=0,me=(i,t,e)=>({"aria-label":i,"data-tip":i,"data-key":t||null,"data-what":e||null});function _b(){return $s||($s=_("div",{id:"tt",role:"tooltip",hidden:!0}),document.body.append($s)),$s}function so(){clearTimeout(Kh),clearTimeout(yp),!(!$s||!$n)&&($n.removeAttribute("aria-describedby"),$n=null,$s.hidden=!0,Qh=performance.now())}function Ul(i){if(!i||!i.isConnected)return;let t=_b();$n&&$n!==i&&$n.removeAttribute("aria-describedby"),$n=i,t.replaceChildren(...[_("span",{class:"tt-n"},i.dataset.tip),i.dataset.key?_("kbd",{},i.dataset.key):null,i.dataset.what&&!i.closest(".labelled")?_("span",{class:"tt-w"},i.dataset.what):null].filter(Boolean)),t.hidden=!1,i.setAttribute("aria-describedby","tt");let e=i.getBoundingClientRect(),n=t.getBoundingClientRect(),s=i.closest("#toolbar"),r=!!s&&getComputedStyle(s).flexDirection==="column",o,a;r?(o=e.right+8,a=e.top+(e.height-n.height)/2,o+n.width>innerWidth-8&&(o=e.left-8-n.width)):(o=e.left+(e.width-n.width)/2,a=e.top-n.height-8,a<8&&(a=e.bottom+8)),t.style.left=Math.round(Math.min(Math.max(8,o),innerWidth-n.width-8))+"px",t.style.top=Math.round(Math.min(Math.max(8,a),innerHeight-n.height-8))+"px",Qh=performance.now()}function Ol(){if(Ol.done)return;Ol.done=!0;let i=e=>e instanceof Element?e.closest("[data-tip]"):null;document.addEventListener("pointerover",e=>{if(e.pointerType!=="mouse")return;let n=i(e.target);!n||n===$n||(clearTimeout(Kh),$n||performance.now()-Qh<gb?Ul(n):Kh=setTimeout(()=>Ul(n),fb))}),document.addEventListener("pointerout",e=>{let n=i(e.target);n&&!n.contains(e.relatedTarget)&&e.pointerType==="mouse"&&so()}),document.addEventListener("focusin",e=>{let n=i(e.target);n&&n.matches(":focus-visible")&&Ul(n)}),document.addEventListener("focusout",()=>so()),document.addEventListener("keydown",e=>{e.key==="Escape"&&$n&&so()},!0),document.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"){so();return}let n=i(e.target);clearTimeout(io),pi=n?{b:n,x:e.clientX,y:e.clientY}:null,n&&(io=setTimeout(()=>{pi&&(Ul(n),Xs=n,yp=setTimeout(so,xb))},pb))}),document.addEventListener("pointermove",e=>{pi&&Math.hypot(e.clientX-pi.x,e.clientY-pi.y)>mb&&(clearTimeout(io),pi=null)});let t=()=>{clearTimeout(io),pi=null,setTimeout(()=>{Xs=null},350)};document.addEventListener("pointerup",t),document.addEventListener("pointercancel",()=>{clearTimeout(io),pi=null,Xs=null}),document.addEventListener("click",e=>{Xs&&Xs.contains(e.target)&&(e.preventDefault(),e.stopPropagation(),Xs=null)},!0),document.addEventListener("contextmenu",e=>{pi&&i(e.target)&&e.preventDefault()})}var Fl={auto:"Moves the camera to each step for you. Turning the model yourself switches it off.",fit:"Brings the whole model back into view.",views:"Look straight from the front, back, top or a side.",vis:"Hide parts, or make them see-through, to reach what is behind.",xray:"Makes the parts see-through so you can look inside.",ghost:"Shows the parts of the next step as faint shapes.",edges:"Draws a line along the sharp edges.",explode:"Pulls the parts away from each other.",section:"Cuts the model open with a flat plane you can move.",measure:"Tap two points for the distance, or a round hole for its size.",check:"Marks steep overhangs, thin walls and gaps before you print.",shot:"Saves what you see now as an image.",link:"Copies a link to this view. A file of your own is not in it, only on this device.",printer:"Pick your printer to see whether the model fits it.",about:"What was read from the file, and any warnings.",files:"Files you opened before, kept in this browser.",help:"Gestures and shortcuts for the viewer.",top:"Look straight down on the print plate.",iso:"Look at the print plate from a corner."};function Ui(i,{error:t=!1,retry:e=null}={}){let n=lt("#loading");if(i==null){n.hidden=!0;return}n.hidden=!1,n.classList.toggle("error",t),n.replaceChildren(t?It("warn"):_("div",{class:"spin"}),_("div",{class:"msg"},i),e?_("button",{class:"btn primary",onclick:e},It("refresh"),"Try again"):null)}function oo(i,t=""){let e=lt("#loadbar");if(i==null||i>=1){e.classList.remove("on"),e.title="";return}e.classList.add("on"),e.firstElementChild.style.width=Math.max(3,i*100).toFixed(1)+"%",e.title=t}function de(i,{kind:t="info",action:e=null,ms:n=4500}={}){let s=_("div",{class:"toast "+t,role:t==="error"?"alert":"status"},It(t==="error"?"warn":"info"),_("span",{},i),e?_("button",{class:"btn small",onclick:()=>{s.remove(),e.run()}},e.label):null,_("button",{class:"x","aria-label":"Dismiss",onclick:()=>s.remove()},It("close")));lt("#toasts").append(s);let r=e?t==="error"?0:Math.max(n,6e3):n;return r&&setTimeout(()=>s.remove(),r),s}var kl={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,t){try{localStorage.setItem(i,t)}catch{}}};function Ys(i){let t=lt("#toolbar");t.replaceChildren(),t.classList.toggle("labelled",kl.get("viewer.railLabels")==="1");let e=[],n=[],s=t;for(let a of i){if(a==="sep"){t.append(_("span",{class:"sep",role:"separator"})),s=t;continue}if(a.group){s=_("div",{class:"tgroup",role:"group","aria-label":a.group},_("span",{class:"gn","aria-hidden":"true"},a.group)),t.append(s);continue}if(a.more){n.push([null,a]);continue}let c=_("button",{class:"tool"+(a.phone?" ph":""),"data-tool":a.id,...me(a.label,a.key,Fl[a.id])},It(a.icon),_("span",{class:"tl","aria-hidden":"true"},a.label,_("small",{class:"tw"},Fl[a.id])));a.pressed&&c.setAttribute("aria-pressed",String(a.pressed())),c.addEventListener("click",l=>{if(a.popover){ro(c,a.popover);return}a.onClick(l),o()}),s.append(c),e.push([c,a])}let r=[...e.filter(([,a])=>!a.phone),...n];if(r.length){let a=_("button",{class:"tool ph tmore","data-tool":"more",...me("Tools")},It("more"),_("span",{class:"tl","aria-hidden":"true"},"Tools")),c=()=>{let l=_("div",{class:"tools"+(kl.get("viewer.toolHelp")==="1"?" explained":"")}),h=_("button",{type:"button",class:"task","aria-expanded":String(l.classList.contains("explained")),onclick:()=>{let f=l.classList.toggle("explained");h.setAttribute("aria-expanded",String(f)),kl.set("viewer.toolHelp",f?"1":"0")}},_("span",{},"What do these do?"),It("down"));return l.append(h,_("div",{class:"tgrid tiles"},r.map(([,f])=>{let d=_("button",{type:"button",class:"btn","aria-pressed":f.pressed?String(f.pressed()):null,onclick:u=>{if(f.popover){Yn(),ro(a,f.popover);return}f.onClick(u),o(),f.pressed&&!f.closes?d.setAttribute("aria-pressed",String(f.pressed())):Yn()}},It(f.icon),_("span",{class:"tn"},f.label),_("small",{class:"tw"},Fl[f.id]));return d}))),l};a.addEventListener("click",()=>ro(a,c)),t.append(a)}if(i.length){let a=_("button",{class:"tool","data-tool":"labels",...me("Explain the tools",null,"Shows the name of every tool and what it does."),"aria-pressed":String(t.classList.contains("labelled"))},It("labels"),_("span",{class:"tl","aria-hidden":"true"},"Explain the tools"));a.addEventListener("click",()=>{let c=t.classList.toggle("labelled");a.setAttribute("aria-pressed",String(c)),kl.set("viewer.railLabels",c?"1":"0")}),t.append(_("div",{class:"tgroup",role:"group","aria-label":"Rail"},a))}function o(){for(let[a,c]of e)c.pressed&&a.setAttribute("aria-pressed",String(c.pressed()))}return{sync:o}}var qn=null;function Yn(){qn&&(qn.el.remove(),qn.btn.setAttribute("aria-expanded","false"),qn=null)}function ro(i,t){let e=qn&&qn.btn===i;if(Yn(),e)return;let n=_("div",{class:"popover",role:"dialog"},t());lt("#stageWrap").append(n);let s=i.getBoundingClientRect(),r=lt("#stageWrap").getBoundingClientRect();n.style.left=s.right-r.left+8+"px",n.style.top=Math.max(8,s.top-r.top-4)+"px",i.setAttribute("aria-expanded","true"),qn={el:n,btn:i}}document.addEventListener("pointerdown",i=>{qn&&!qn.el.contains(i.target)&&!qn.btn.contains(i.target)&&Yn()});function Zs({label:i,min:t,max:e,step:n=1,value:s,unit:r="",digits:o=0,oninput:a,id:c}){let l=_("output",{class:"val"},Number(s).toFixed(o)+r),h=_("input",{type:"range",min:t,max:e,step:n,value:s,id:c,"aria-label":i,oninput:f=>{l.textContent=Number(f.target.value).toFixed(o)+r,a(+f.target.value)}});return _("label",{class:"slider"},_("span",{class:"lbl"},i),h,l)}function Zn(i){document.body.classList.toggle("drawer-open",i),lt("#btnSteps")?.setAttribute("aria-expanded",String(i))}function qs(i){document.body.classList.toggle("sheet-open",i),lt("#sheetBtn")?.setAttribute("aria-expanded",String(i))}function Bl(i,t=""){lt("#sheetBtn .sm").textContent=i,lt("#sheetBtn .ss").textContent=t}function vp(){let i=lt("#sheetBtn"),t=null,e=!1;i.addEventListener("pointerdown",n=>{t=n.clientY,e=!1,i.setPointerCapture(n.pointerId)}),i.addEventListener("pointermove",n=>{t!=null&&Math.abs(n.clientY-t)>24&&(e=!0,qs(n.clientY<t),t=n.clientY)});for(let n of["pointerup","pointercancel"])i.addEventListener(n,()=>{t=null});i.addEventListener("click",()=>{e||qs(!document.body.classList.contains("sheet-open")),e=!1})}var zl=i=>[{id:"about",icon:"info",label:"About this file",more:!0,onClick:()=>i("checks")},{id:"files",icon:"files",label:"My files",more:!0,onClick:()=>lt("#btnFiles").click()},{id:"help",icon:"help",label:"Help",more:!0,onClick:()=>lt("#btnHelp").click()}];function ss(...i){lt("#dock").replaceChildren(...i),lt("#dock").hidden=!i.length}function Hl(i,t){return _("button",{class:"tbtn play",id:i,...me("Play","Space"),onclick:t},It("play"))}function jn(i,t){let e=document.getElementById(i);e&&(e.replaceChildren(It(t?"pause":"play")),e.setAttribute("aria-label",t?"Pause":"Play"),e.dataset.tip=t?"Pause":"Play")}function Vl(i,t){return _("select",{class:"speed",...me("Playback speed"),onchange:e=>t(parseFloat(e.target.value))},...[.5,1,2,4].map(e=>_("option",{value:e,selected:e===i},e+"\xD7")))}var Mp=[["iso","Angled","iso",38,34],["front","Front","front",0,0],["back","Back","front",180,0],["left","Left","side",-90,0],["right","Right","side",90,0],["top","Top","top",0,89.9],["bottom","Bottom","top",0,-89.9]],yb=(i,t)=>`rotateX(${(-t).toFixed(1)}deg) rotateY(${(-i).toFixed(1)}deg)`,ao=null,bp="";function Sp(i){ao||(ao=_("div",{class:"cube-in"},Mp.slice(1).map(([t,e,,n,s])=>_("button",{type:"button",tabindex:"-1",class:"cf cf-"+t,onclick:()=>i(n,s)},e))),lt("#stageWrap").append(_("div",{id:"cube","aria-hidden":"true"},ao)))}function wp(i){let t=yb(i.az,i.el);ao&&t!==bp&&(ao.style.transform=t,bp=t)}function Ep(i){return _("div",{},_("h3",{},"Look from"),_("div",{class:"tgrid"},Mp.map(([,t,,e,n])=>_("button",{type:"button",class:"btn",onclick:()=>i(e,n)},t))))}var Tp={show:"eye",fade:"eyefade",hide:"eyeoff"},vb={show:"Shown",fade:"Faded",hide:"Hidden"},bb={show:"fade",fade:"hide",hide:"show"},Gl=class{constructor(t,e,n){this.ctx=t,this.a=e,this.ui=n,this.menu=null}get S(){return this.ctx.S}get man(){return this.ui.man}get all(){return this.a.vis.scopeAll}name(t){let e=this.a.instById.get(t),n=this.man.parts[e?.part];return e?.label||n?.title||e?.part||t}partName(t){return this.man.parts[t]?.title||t}sel(){return this.S.selInst&&this.a.instById.has(this.S.selInst)?this.S.selInst:null}copies(t){return this.a.copies(t)}scope(t){return this.a.vis.targetIds(this.a.m.instances,t)}setSel(t){let e=this.sel();if(!e)return;let n=this.scope(e),s=n.every(r=>this.a.userState(r)===t)?"show":t;this.run(n,s)}run(t,e){if(!this.a.setVis(t,e))return;let n=t.length,s=n>1?`${n} copies of ${this.partName(this.a.instById.get(t[0]).part)}`:this.name(t[0]);this.say(xp(e,s))}toggleKey(t){this.setSel(t)}isolate(){let t=this.sel();if(!t)return;let e=this.scope(t);if(!this.a.isolate(e))return;let n=this.a.vis.counts(),s=e.length>1?`all ${e.length} copies of ${this.partName(this.a.instById.get(t).part)}`:this.name(t);this.say(n.hidden||n.faded?`Showing only ${s}`:"All parts shown again")}focus(){let t=this.sel();t&&this.a.focus(t),this.sync()}showAll(){this.a.resetVis()&&this.say("All parts shown")}undo(){this.a.undoVis()&&this.say("Undone")}redo(){this.a.redoVis()&&this.say("Redone")}setScope(t){this.a.vis.setScope(t),this.sync(),this.refreshMenu();let e=this.sel(),n=e?this.copies(e).length:0;this.live&&(this.live.textContent=t&&n>1?`Scope changed: fade and hide now apply to all ${n} copies.`:"Scope changed: fade and hide now apply to this piece only.")}say(t){let e=lt("#tip");e&&(e.hidden=!0),this.toastEl?.remove(),this.toastEl=de(t,{action:{label:"Undo",run:()=>{this.a.undoVis()}},ms:6e3})}mount(){let t=lt("#vishud");t||(t=_("div",{id:"vishud"}),lt("#stageWrap").append(t)),this.hud=t,this.chip=_("div",{class:"vchip",role:"group","aria-label":"Hidden parts",hidden:!0}),this.bar=_("div",{id:"selbar",role:"toolbar","aria-label":"Selected part",hidden:!0}),this.live=_("div",{class:"sr-only",role:"status","aria-live":"polite"}),t.replaceChildren(this.chip,this.bar,this.live),this.sync()}unmount(){this.hud?.replaceChildren(),this.menu?.remove()}btn(t,e,n,s={}){return _("button",{class:"vb"+(s.icon?" ionly":""),type:"button",...me(t,s.key),"aria-pressed":s.pressed==null?null:String(s.pressed),disabled:s.disabled||null,onclick:n},e?It(e):null,_("span",{class:"vt"},s.text||t))}seg(t){let e=this.a.userState(t),n=this.scope(t),r=n.length>1?`all ${n.length} copies`:"this piece";return _("div",{class:"vseg",role:"group","aria-label":"On screen"},...["show","fade","hide"].map(o=>_("button",{type:"button","aria-pressed":String(e===o),class:"vsb","data-vs":o,...o==="show"?me(`Show ${r}`):me(o==="fade"?`Fade ${r}`:`Hide ${r}`,o==="fade"?"T":"H"),onclick:()=>o==="show"?this.run(this.scope(t),"show"):this.setSel(o)},It(Tp[o]),_("span",{},o==="show"?"Show":o==="fade"?"Fade":"Hide"))))}scopeSeg(t){return _("div",{class:"vseg vscope",role:"group","aria-label":"Fade or hide applies to"},_("button",{type:"button",class:"vsb","aria-pressed":String(!this.all),...me("Fade or hide only the selected piece"),onclick:()=>this.setScope(!1)},_("span",{},"This piece")),_("button",{type:"button",class:"vsb","aria-pressed":String(this.all),...me(`Fade or hide all ${t} copies of this part together`),onclick:()=>this.setScope(!0)},_("span",{},`All ${t}`)))}extras(t){let e=this.a,n=this.copies(t).length;return[n>1?this.scopeSeg(n):null,this.btn("Show only this part","isolate",()=>this.isolate(),{key:"I",text:"Isolate",icon:!0}),this.btn("Focus on this part","focus",()=>this.focus(),{key:"Z",text:"Focus",icon:!0}),this.btn("Undo","undo",()=>this.undo(),{key:"Ctrl Z",disabled:!e.vis.canUndo,text:"Undo",icon:!0}),this.btn("Redo","redo",()=>this.redo(),{key:"Ctrl Shift Z",disabled:!e.vis.canRedo,text:"Redo",icon:!0})]}sync(){if(!this.bar)return;let t=this.a,e=this.sel(),n=t.vis.counts(),s=e?t.instById.get(e)?.part:null;t.vis.selectPart(s);let r=[n.hidden?`${n.hidden} hidden`:null,n.faded?`${n.faded} faded`:null].filter(Boolean);if(this.chip.hidden=!r.length,this.chip.replaceChildren(_("span",{class:"vc",role:"status","aria-label":r.join(", ")},It("eyeoff"),_("span",{class:"vn"},r.join(", ")),_("span",{class:"vtotal","aria-hidden":"true"},String(n.hidden+n.faded))),this.btn("Show all parts","eye",()=>this.showAll(),{key:"Shift H",text:"Show all"}),this.btn("Undo","undo",()=>this.undo(),{key:"Ctrl Z",disabled:!t.vis.canUndo,text:"Undo"}),this.btn("Redo","redo",()=>this.redo(),{key:"Ctrl Shift Z",disabled:!t.vis.canRedo,text:"Redo"})),this.bar.hidden=!e,e){let o=this.btn("More actions",null,a=>ro(a.currentTarget,()=>this.moreSheet()),{text:"More"});o.classList.add("vmore"),o.setAttribute("aria-haspopup","dialog"),this.bar.replaceChildren(_("span",{class:"vname",title:this.name(e)},this.name(e)),this.seg(e),_("span",{class:"vx"},...this.extras(e)),o,this.btn("Clear selection","close",()=>this.deselect(),{key:"Esc",text:"Clear selection",icon:!0})),this.bar.lastChild.classList.add("vclear")}this.railSync?.()}moreSheet(){let t=this.sel();return t?_("div",{class:"vsheet"},_("h3",{},this.name(t)),this.seg(t),_("div",{class:"vlist-b"},...this.extras(t)),this.chipSummary()):_("div",{},_("p",{class:"muted small"},"Select a part first."))}chipSummary(){let t=this.a.vis.counts();return _("p",{class:"muted small"},t.hidden||t.faded?[t.hidden?`${t.hidden} hidden`:null,t.faded?`${t.faded} faded`:null].filter(Boolean).join(", "):"Nothing is hidden or faded.")}refreshMenu(){}deselect(){this.S.selInst=null,this.a.select(null),this.ui.update(!0)}railPanel(){let t=this.sel(),e=this.a.vis.counts();return _("div",{class:"vsheet"},_("h3",{},"Hide and fade"),t?[_("p",{class:"small"},this.name(t)),this.seg(t),_("div",{class:"vlist-b"},...this.extras(t))]:_("p",{class:"muted small"},"Click a part in the 3D view, or use the list of parts in the details panel."),_("div",{class:"vlist-b"},this.btn("Show all parts","eye",()=>this.showAll(),{key:"Shift H",text:"Show all",disabled:!(e.hidden||e.faded)}),this.btn("Redo","redo",()=>this.redo(),{key:"Ctrl Shift Z",disabled:!this.a.vis.canRedo,text:"Redo"})))}partsCard(){let t=this.a,e=t.state;if(!e)return null;let n=new Map;for(let r of t.m.instances){let o=e.inst[r.id],a=t.userState(r.id);if(!o?.visible&&a==="show")continue;let c=n.get(r.part)||{ids:[],states:new Set};c.ids.push(r.id),c.states.add(a),n.set(r.part,c)}if(!n.size)return null;let s=_("ul",{class:"vlist","aria-label":"Parts on screen"});for(let[r,o]of n){let a=this.man.parts[r]||{title:r,color:"var(--color-muted)"},c=o.states.size>1,l=c?"mixed":[...o.states][0],h=c?"Mixed":vb[l],f=c?"show":bb[l],d=_("li",{class:"vrow"+(l==="show"?"":" changed")},_("span",{class:"sw"+(a.kind==="hardware"?" hw":""),style:{background:a.color}}),_("span",{class:"pn"},(o.ids.length>1?o.ids.length+" \xD7 ":"")+a.title),l!=="show"?_("span",{class:"chip"},h):null,_("button",{type:"button",class:"eye","data-state":l,"aria-pressed":String(l!=="show"),"aria-label":`${a.title}: ${h.toLowerCase()}. ${f==="show"?"Show":f==="fade"?"Fade":"Hide"} it`,onclick:()=>{this.run(o.ids,f)}},It(c?"eyefade":Tp[l])));d.addEventListener("pointerenter",()=>{this.a.setHover(o.ids[0])}),d.addEventListener("pointerleave",()=>{this.a.setHover(null)}),d.querySelector(".eye").addEventListener("focus",()=>this.a.setHover(o.ids[0])),d.querySelector(".eye").addEventListener("blur",()=>this.a.setHover(null)),s.append(d)}return _("section",{class:"card vparts"},_("h3",{},"On screen"),s,_("p",{class:"muted small"},"The eye goes from shown to faded to hidden."+(this.man.model?"":" It changes only what you see: the steps, the timeline and the camera stay as they are.")))}notice(){let t=this.a,e=t.step;if(!e)return null;let n=gp(e.targets,r=>t.userState(r));if(!n.length)return null;let s=n.every(r=>t.userState(r)==="fade")?"faded":"hidden";return _("section",{class:"card note vnote",role:"status"},_("h3",{},It("eyeoff"),"Hidden in this step"),_("p",{},`${n.length} part${n.length>1?"s":""} this step is about ${n.length>1?"are":"is"} ${s}.`),_("button",{class:"btn small",onclick:()=>this.run(n,"show")},n.length>1?"Show them":"Show it"))}openMenu(t,e,n){if(this.closeMenu(),!t)return;this.S.selInst=t,this.a.select(t),this.ui.update(!0);let s=this.a.userState(t),r=lt("#stageWrap").getBoundingClientRect(),o=this.copies(t).length,a=this.all&&o>1,c=a?` (all ${o})`:"",l=(f,d,u)=>_("button",{role:"menuitem",type:"button",class:"mi",onclick:()=>{this.closeMenu(),d()}},_("span",{},f),u?_("kbd",{},u):null),h=_("div",{class:"popover ctxmenu",role:"menu","aria-label":this.name(t)},_("div",{class:"mh"},this.name(t)),l((s==="hide"?"Show":"Hide")+c,()=>this.setSel("hide"),"H"),l((s==="fade"?"Show":"Fade")+c,()=>this.setSel("fade"),"T"),l(a?`Show only all ${o} copies`:"Show only this part",()=>this.isolate(),"I"),l("Focus on this part",()=>this.focus(),"Z"),o>1?l(this.all?"Scope: switch to this piece only":`Scope: switch to all ${o} copies`,()=>this.setScope(!this.all)):null,l("Show all parts",()=>this.showAll(),"Shift H"));h.style.left=Math.min(e-r.left,r.width-230)+"px",h.style.top=Math.min(n-r.top,r.height-240)+"px",lt("#stageWrap").append(h),this.menu=h,this.menuFrom=document.activeElement,h.querySelector("button")?.focus(),h.addEventListener("keydown",f=>{let d=yn("[role=menuitem]",h),u=d.indexOf(document.activeElement);f.key==="ArrowDown"?(d[(u+1)%d.length].focus(),f.preventDefault()):f.key==="ArrowUp"?(d[(u-1+d.length)%d.length].focus(),f.preventDefault()):f.key==="Escape"&&(this.closeMenu(!0),f.stopPropagation())}),this.outside=f=>{h.contains(f.target)||this.closeMenu()},setTimeout(()=>document.addEventListener("pointerdown",this.outside),0)}closeMenu(t){this.menu&&(this.menu.remove(),this.menu=null,document.removeEventListener("pointerdown",this.outside),t&&this.menuFrom?.focus?.())}};var Ap=(i,t)=>{let e=i[t];return e==null?t:typeof e=="string"?e:e.title||t},tu=(i,t)=>{let e=i[t];return e&&typeof e=="object"&&e.kind||null},Wl=class{constructor(t,e,n){this.ctx=t,this.a=e,this.man=n,this.dis=e.seq==="disassembly"&&!!n.disassembly,this.steps=this.dis?n.disassembly.steps:n.steps,this.stages=this.dis?n.disassembly.stages:n.stages,this.single=!!n.model&&this.steps.length<2,this.key="",this.vis=new Gl(t,e,this)}mount(){document.body.classList.toggle("single",this.single),this.buildLeft(),this.buildDock(),this.vis.mount(),this.buildToolbar(),this.update(!0)}visChanged(){this.vis.sync(),this.syncTools(),this.update(!0)}buildLeft(){let t=this.a,e=this.man,n=lt("#left"),s=new Map(t.tl.steps.map(h=>[h.id,h.index])),r=_("div",{class:"panel-head"},_("div",{class:"row"},_("h2",{},this.dis?e.disassembly.title||"Disassembly":e.model?"Model":"Assembly"),_("span",{class:"muted",id:"stepCount"},"")),_("div",{class:"prog"},_("i",{id:"stepProg"})),this.optionsBlock()),o=_("ol",{class:"steps","aria-label":(this.dis?"Disassembly":e.model?"Model":"Assembly")+" steps"}),a=null,c=null,l=0;for(let h of this.steps){if(h.stage!==a){a=h.stage;let p=tu(this.stages,h.stage),g=this.steps.filter(y=>y.stage===h.stage).length;c=_("ol",{class:"stage-steps"}),o.append(_("li",{class:"stage"+(p?" k-"+p:"")},_("div",{class:"stage-h"},p==="post_print"?It("drill"):null,_("span",{},Ap(this.stages,h.stage)),p==="post_print"?_("span",{class:"chip post"},"after printing"):null,_("span",{class:"cnt"},g)),c))}let f=s.has(h.id);f&&l++;let d=[];h.optional&&d.push(_("span",{class:"chip opt"},"optional"));let u=this.optionLabel(h);u&&d.push(_("span",{class:"chip opt"},u)),h.warn&&d.push(_("span",{class:"chip warn"},"design finding")),(h.ops||[]).some(p=>p.type==="drill")&&d.push(_("span",{class:"chip post"},"drill")),!f&&this.dis&&h.undo&&!h.optional&&d.push(_("span",{class:"chip"},"not needed"));let m=!f&&h.option?`Turn ${h.option.startsWith("!")?"off":"on"} "${this.optionLabel(h,!0)}" above to include this step`:!f&&this.dis?"Skipped: nothing to take out here with the options you chose":"",x=_("li",{class:"step"+(f?"":" off"),"data-step":h.id,title:m},_("button",{class:"step-b",disabled:!f,onclick:()=>this.go(s.get(h.id))},_("span",{class:"n"},f?l:"\u2013"),_("span",{class:"t"},_("span",{class:"tt"},h.title),d.length?_("span",{class:"tags"},d):null)));if(h.optional){let p=_("input",{type:"checkbox",class:"switch",title:f?"Skip this optional step":"Include this optional step","aria-label":"Include "+h.title,onchange:g=>{t.setOption("optional",{...t.opts.optional,[h.id]:g.target.checked}),this.buildLeft(),this.buildDock(),this.update(!0)}});p.checked=f,x.append(p)}c.append(x)}n.replaceChildren(r,o)}optionsBlock(){let t=this.man.options||[];if(!t.length)return null;let e=Yh(this.man,this.ctx.S.options),n=t.map(r=>`${r.label} ${e[r.id]?"on":"off"}`).join(", ");return _("details",{class:"opts",open:this.optsOpen||null,ontoggle:r=>{this.optsOpen=r.target.open}},_("summary",{},_("span",{class:"opts-h"},"Build options"),_("span",{class:"os"},n)),...t.map(r=>{let o=_("input",{type:"checkbox",class:"switch",id:"opt-"+r.id,"aria-describedby":r.help?"opth-"+r.id:null,onchange:a=>this.setBuildOption(r.id,a.target.checked)});return o.checked=e[r.id],_("label",{class:"opt",for:"opt-"+r.id,title:r.help||""},o,_("span",{class:"ol"},r.label),_("span",{class:"onoff"+(e[r.id]?" on":"")},e[r.id]?"On":"Off"),r.hardware?_("span",{class:"oh",id:"opth-"+r.id},r.hardware):null)}))}optionLabel(t,e=!1){if(!t.option)return null;let n=t.option.replace(/^!/,""),s=(this.man.options||[]).find(r=>r.id===n)?.label||n;return e||!t.option.startsWith("!")?s:"without "+s.toLowerCase()}setBuildOption(t,e){let n=this.ctx.S;n.options={...n.options,[t]:e},n.playing=!1,this.a.setOption("options",n.options),this.buildLeft(),this.buildDock(),this.update(!0),lt("#opt-"+t)?.focus()}usedIn(t){return up(this.a.tl,this.a.instById,t)}stepButtons(t,e=-1){let n=this.a,s=this.dis?"disassembly step":"step";return t.filter(r=>r!==e).map(r=>_("button",{type:"button",class:"chip link",...me(`Go to ${s} ${r+1}: ${n.tl.steps[r].title}`),onclick:()=>this.go(r)},String(r+1)))}stepJumps(t,e=-1){return this.stepButtons(this.usedIn(t).direct,e)}go(t,e){let n=this.ctx.S;n.playing=!1,this.a.seekStep(t,e),Zn(!1),this.syncTools(),this.update(!0)}buildDock(){if(this.single){ss();return}let t=this.a,e=this.ctx.S,n=_("div",{class:"track",role:"slider",tabindex:0,"aria-label":"Timeline","aria-valuemin":0,"aria-valuemax":Math.round(t.total)});for(let o of t.tl.steps){let a=tu(this.stages,o.stage);n.append(_("button",{class:"seg"+(o.raw.optional?" opt":"")+(a?" k-"+a:""),tabindex:-1,"data-i":o.index,...me(`${o.index+1}. ${o.title}`),style:{flexGrow:o.dur}},_("i")))}let s=!1,r=o=>{let a=n.getBoundingClientRect();return Math.min(1,Math.max(0,(o.clientX-a.left)/a.width))*t.total};n.addEventListener("pointerdown",o=>{s=!0,n.setPointerCapture(o.pointerId),e.playing=!1,t.autoCam=!0,t.setT(r(o)),this.update(!1)}),n.addEventListener("pointermove",o=>{s&&(t.setT(r(o)),this.update(!1))}),n.addEventListener("pointerup",()=>{s=!1,this.update(!0)}),n.addEventListener("keydown",o=>{o.key==="Home"?this.go(0):o.key==="End"&&this.go(t.tl.steps.length-1,"end")}),ss(_("button",{class:"tbtn",...me("Previous step","\u2190"),onclick:()=>this.stepBy(-1)},It("prev")),Hl("play",()=>this.ctx.togglePlay()),_("button",{class:"tbtn",...me("Next step","\u2192"),onclick:()=>this.stepBy(1)},It("next")),n,_("span",{class:"time",id:"time"}),Vl(e.speed,o=>{e.speed=o})),jn("play",e.playing)}stepBy(t){let e=this.a,n=e.stepIndex,s=t<0&&e.T-e.step.t0>.3?n:n+t;this.go(Math.max(0,Math.min(e.tl.steps.length-1,s)))}buildToolbar(){let t=this.a,e=this.single&&this.man.instances.length<2;this.tools=Ys([{group:"View"},...this.single?[]:[{id:"auto",icon:"auto",label:"Auto camera",pressed:()=>t.autoCam,onClick:()=>{t.autoCam=!t.autoCam,t.autoCam&&t.applyCamera(.5)}}],{id:"fit",icon:"focus",label:"Fit",key:"F",phone:!0,onClick:()=>t.fit()},{id:"views",icon:"iso",label:"Views",popover:()=>Ep(this.ctx.lookFrom)},{group:"Show"},...e?[]:[{id:"vis",icon:"eye",label:"Hide and fade",key:"H",pressed:()=>t.vis.any,popover:()=>this.vis.railPanel()},{id:"xray",icon:"xray",label:"X-ray",key:"X",pressed:()=>t.opts.xray,onClick:()=>t.setOption("xray",!t.opts.xray)}],...this.single?[]:[{id:"ghost",icon:"nextstep",label:"Next step",key:"G",pressed:()=>t.opts.ghost,onClick:()=>t.setOption("ghost",!t.opts.ghost)}],{id:"edges",icon:"edges",label:"Outlines",pressed:()=>t.opts.edges,onClick:()=>t.setOption("edges",!t.opts.edges)},{group:"Section"},{id:"measure",icon:"measure",label:"Measure",key:"M",closes:!0,pressed:()=>this.ctx.measure.on,onClick:()=>this.ctx.measure.toggle()},...this.man.model||this.ctx.hasPlates()?[{id:"check",icon:"overhang",label:"Print check",key:"P",closes:!0,pressed:()=>this.ctx.check.on,onClick:()=>this.ctx.startCheck()}]:[],...e?[]:[{id:"explode",icon:"explode",label:"Explode",key:"E",pressed:()=>t.opts.explode>0,popover:()=>_("div",{},_("h3",{},"Explode"),Zs({label:"Spread",min:0,max:1.5,step:.05,value:t.opts.explode,digits:2,oninput:n=>{t.setOption("explode",n),this.syncTools()}}))}],{id:"section",icon:"section",label:"Section",pressed:()=>t.opts.section.on,popover:()=>this.sectionPop()},{group:"Capture"},{id:"shot",icon:"shot",label:"Picture",key:"S",onClick:()=>this.ctx.screenshot()},{id:"link",icon:"link",label:"Copy link",onClick:()=>this.ctx.copyLink()},...this.man.model?[{id:"printer",icon:"printer",label:"Printer",more:!0,onClick:()=>this.ctx.pickPrinter()}]:[],...zl(this.ctx.setView)])}sectionPop(){let t=this.a,e=t.opts.section,n=c=>{let l=t.boundsOf(t.m.instances.map(f=>f.id)),h="xyz".indexOf(c);return l?[Math.floor(l.lo[h]-1),Math.ceil(l.hi[h]+1)]:[-400,700]},[s,r]=n(e.axis),o=e.on&&e.pos>=s&&e.pos<=r?e.pos:(s+r)/2,a=c=>{t.setOption("section",{...t.opts.section,...c}),this.syncTools()};return _("div",{},_("h3",{},"Section"),_("label",{class:"row-l"},_("input",{type:"checkbox",checked:e.on,onchange:c=>a({on:c.target.checked,pos:o})}),"Cut the model"),_("div",{class:"seg-ctl"},...["x","y","z"].map(c=>_("button",{"aria-pressed":String(e.axis===c),onclick:l=>{let[h,f]=n(c);a({axis:c,on:!0,pos:(h+f)/2}),l.target.closest(".popover").replaceChildren(this.sectionPop())}},c.toUpperCase()))),Zs({label:"Position",min:s,max:r,step:(r-s)/200,digits:1,value:o,unit:" mm",oninput:c=>a({pos:c,on:!0})}))}syncTools(){this.tools?.sync()}update(t){let e=this.a,n=this.ctx.S,s=e.step;if(!s)return;let r=e.tl.steps.length,o=lt("#time");o&&(o.textContent=`${s.index+1} / ${r}`);let a=lt("#dock .track");if(a){a.setAttribute("aria-valuenow",Math.round(e.T)),a.setAttribute("aria-valuetext",`Step ${s.index+1} of ${r}: ${s.title}`);for(let l of a.children){let h=+l.dataset.i,f=e.tl.steps[h];l.classList.toggle("past",h<s.index),l.classList.toggle("cur",h===s.index),l.firstChild.style.width=h<s.index?"100%":h>s.index?"0%":(Math.min(1,(e.T-f.t0)/f.dur)*100).toFixed(1)+"%"}}let c=s.id+"|"+(n.selInst||"")+"|"+e.vis.rev;if(!(!t&&c===this.key)){this.key=c,lt("#stepCount").textContent=`step ${s.index+1} of ${r}`,lt("#stepProg").style.width=((s.index+1)/r*100).toFixed(1)+"%";for(let l of yn("#left .step")){let h=e.tl.steps.findIndex(u=>u.id===l.dataset.step),f=h===s.index;l.classList.toggle("cur",f),l.classList.toggle("past",h>=0&&h<s.index);let d=l.firstChild;f?(d.setAttribute("aria-current","step"),l.scrollIntoView({block:"nearest"})):d.removeAttribute("aria-current")}this.vis.sync(),this.buildCard(),this.ctx.writeHash()}}buildCard(){let t=this.a,e=this.man,n=t.step,s=n.raw,r=this.ctx.S,o=tu(this.stages,n.stage),a=[...n.targets].map(g=>t.instById.get(g)),c=new Map;for(let g of a)c.set(g.part,(c.get(g.part)||0)+1);let h=[this.vis.notice(),_("div",{class:"card-top"},_("span",{class:"pill"+(o?" k-"+o:"")},o==="post_print"?It("drill"):null,Ap(this.stages,n.stage)),_("span",{class:"muted"},`Step ${n.index+1} of ${t.tl.steps.length}`),s.optional?_("span",{class:"chip opt"},"optional"):null,this.optionLabel(s)?_("span",{class:"chip opt"},this.optionLabel(s)):null),_("h1",{class:"step-title"},n.title),_("p",{class:"step-text"},n.text)],f=[n.title,`step ${n.index+1} of ${t.tl.steps.length}`];if(e.model){let g=t.boundsOf(n.targets),y=g?g.hi.map((M,T)=>Kt(M-g.lo[T])).join(" \xD7 ")+" mm":"";f=[g?g.hi.map((M,T)=>{let A=M-g.lo[T];return Kt(A,A<10?1:0)}).join(" \xD7 ")+" mm":"",a.length>1?`${a.length} objects`:""],this.single&&h.splice(1,1),h.push(_("dl",{class:"kv"},_("dt",{},"Size"),_("dd",{},y),_("dt",{},"Volume"),_("dd",{},Kt(a.reduce((M,T)=>M+T.vol,0)/1e3)+" cm\xB3"),_("dt",{},"Triangles"),_("dd",{},a.reduce((M,T)=>M+T.tris,0).toLocaleString("en"))))}let d=r.mem?.card.fit;e.model&&(d&&!d.easy&&(f[1]=d.ok?"Check fit":"Does not fit"),h.push(_("div",{class:"card fit"},_("h3",{},d?"Printer":"Does it fit your printer?"),d?_("p",{class:d.easy?"okc":"warnc"},It(d.easy?"check":"warn"),_("span",{},d.text)):null,d?.lines.length?_("ul",{class:"small"},d.lines.map(g=>_("li",{},g))):null,_("button",{class:"btn",type:"button",onclick:()=>this.ctx.pickPrinter()},d?"Change printer":"Pick a printer"))));let u=r.selInst&&t.instById.get(r.selInst);u&&(f=[u.label||e.parts[u.part]?.title||u.part,u.bbox.slice(3).map((g,y)=>Kt(g-u.bbox[y])).join(" \xD7 ")+" mm"]),Bl(...f);for(let g of e.controls||[]){if(g.show_in&&!g.show_in.includes(n.id))continue;let y=(M,T)=>M==null?T:fn(M,e.params),E=t.opts.vars[g.var]??y(g.default,0);h.push(_("section",{class:"card ctl"},_("h3",{},g.label),Zs({label:g.short||g.label,min:y(g.min,0),max:y(g.max,100),step:g.step||1,value:E,unit:g.unit||"",digits:g.digits||0,id:"ctl-"+g.id,oninput:M=>this.setControl(g,M)}),g.help?_("p",{class:"muted small"},g.help):null))}let m=t.tl.ops.filter(g=>g.step===n),x=m.filter(g=>g.type==="drill");if(x.length){let g=new Map;for(let y of x){let E=`${Kt(y.dia,1)}|${Kt(y.depth-y.surface,1)}|${y.label}`;g.set(E,[...g.get(E)||[],y])}h.push(_("section",{class:"card op"},_("h3",{},It("drill"),"Drilling"),...[...g.values()].map(y=>_("div",{class:"op-row"},_("span",{class:"big"},y.length+" \xD7"),_("div",{},_("div",{},y[0].label||`\xD8${Kt(y[0].dia)} mm`),_("div",{class:"muted small"},`\xD8${Kt(y[0].dia)} mm bit, ${Kt(y[0].depth-y[0].surface)} mm into the part`)))),_("p",{class:"muted small"},"Drill straight, with the part supported underneath. Clear the chips between holes.")))}for(let g of m.filter(y=>y.type==="callout"))h.push(_("section",{class:"card op"},_("h3",{},It("info"),"Note"),g.text));if(!e.model&&(c.size||n.groupTargets.size)){let g=_("ul",{class:"parts"});for(let[y,E]of c){let M=e.parts[y]||{title:y,color:"var(--color-muted)",kind:"printed"};g.append(_("li",{},_("span",{class:"sw"+(M.kind==="hardware"?" hw":""),style:{background:M.color}}),_("span",{class:"pn"},(E>1?E+" \xD7 ":"")+M.title),M.kind==="hardware"?_("span",{class:"chip"},"buy"):null,...(()=>{let T=this.stepJumps(y,n.index);return T.length?[_("span",{class:"also-wrap"},_("span",{class:"also muted small"},this.dis?"also in disassembly step":"also in step"),...T)]:[]})()))}n.groupTargets.size&&g.append(_("li",{class:"muted"},"The assembled "+[...n.groupTargets].map(y=>e.groups[y]?.title||y).join(", ")+" moves as one piece")),h.push(_("section",{class:"card"},_("h3",{},o==="post_print"?"Parts and tools":"Parts in this step"),g))}if(t.opts.ghost&&t.nextTargets?.size){let g=[...new Set([...t.nextTargets].map(y=>e.parts[t.instById.get(y)?.part]?.title).filter(Boolean))];g.length&&h.push(_("p",{class:"muted small vpreview"},`Faint in the 3D view: what the next step adds (${g.join(", ")}). It is not placed yet. Turn it off with the Next step tool (G).`))}a.some(g=>g.pose==="DERIVED")&&h.push(_("section",{class:"card note dv"},_("h3",{},"Illustrative position"),"The CAD does not place this part itself: its position is worked out from the pocket it goes into and checked on the Checks page.")),s.verified&&h.push(_("section",{class:"card note ok"},_("h3",{},It("check"),"Verified in CAD"),s.verified)),s.warn&&h.push(_("section",{class:"card note warn"},_("h3",{},It("warn"),"Design finding"),s.warn)),s.notVerified&&h.push(_("section",{class:"card note warn"},_("h3",{},"Not verified"),s.notVerified));let p=this.vis.partsCard();if(p&&h.push(p),r.selInst&&t.instById.has(r.selInst)){let g=t.instById.get(r.selInst),y=e.parts[g.part]||{},E=t.copies(g.id).length,M=t.tl.steps.findIndex(T=>T.targets.has(g.id))+1;h.push(_("section",{class:"card sel","aria-label":"Selected part"},_("h3",{},g.label||y.title||g.part),y.role?_("p",{},y.role):null,_("dl",{class:"kv"},_("dt",{},"Kind"),_("dd",{},y.kind==="hardware"?"bought hardware":"printed part"),_("dt",{},"Volume"),_("dd",{},Kt(g.vol/1e3)+" cm\xB3"),_("dt",{},this.dis?"Taken out in":"Placed in"),_("dd",{},M?`step ${M}`:"not in this sequence"),...(()=>{let{direct:T,group:A}=this.usedIn(g.part),v=this.stepButtons(T),w=this.stepButtons(A),L=[];return v.length&&L.push(_("dt",{},this.dis?"In disassembly step":"Used in step"),_("dd",{class:"jumps"},...v)),w.length&&L.push(_("dt",{},this.dis?"Moves with group (dis.)":"Moves with group"),_("dd",{class:"jumps"},...w)),L})(),_("dt",{},"Copies"),_("dd",{},String(E)),_("dt",{},"On screen"),_("dd",{},{show:"Shown",fade:"Faded",hide:"Hidden"}[t.userState(g.id)]))))}e.model||h.push(_("p",{class:"foot muted small"},s.src?["From ",_("code",{},s.src),". "]:null,"CAD only: nothing here has been printed or fit-tested.")),lt("#right").replaceChildren(...h.filter(Boolean))}setControl(t,e){let n=this.a,s=this.ctx.S;s.playing=!1,jn("play",!1);let r=t.live_in||[];if(r.length&&!r.includes(n.step.id)&&t.seek){let o=n.tl.steps.find(a=>a.id===t.seek);o&&n.setT(o.t1-1e-6,{camera:!1})}n.setVar(t.var,e),n.autoCam&&n.applyCamera(.3),this.update(!1)}};var Xl=class{constructor(t,e,n,s){this.ctx=t,this.p=e,this.doc=n,this.man=s}parts(){return this.man?.parts||{}}mount(){this.buildLeft(),this.buildDock();let t=this.ctx.stage;this.tools=Ys([{id:"top",icon:"top",label:"Top",onClick:()=>t.setView({...this.p.view(90),az:0},.5)},{id:"iso",icon:"iso",label:"Angled",phone:!0,onClick:()=>t.setView({...this.p.view(45),az:20},.5)},{id:"measure",icon:"measure",label:"Measure",key:"M",closes:!0,pressed:()=>this.ctx.measure.on,onClick:()=>this.ctx.measure.toggle()},{id:"check",icon:"overhang",label:"Print check",key:"P",closes:!0,pressed:()=>this.ctx.check.on,onClick:()=>this.ctx.startCheck()},"sep",{id:"shot",icon:"shot",label:"Save a picture",key:"S",onClick:()=>this.ctx.screenshot()},...zl(this.ctx.setView)])}buildLeft(){let t=this.ctx.S,e=this.doc,n=_("ul",{class:"pkgs"});for(let s of e.packages){let r=s.id===t.pkg,o=s.plates.reduce((c,l)=>c+l.items.length,0),a=_("li",{class:"pkg"+(r?" cur":"")},_("button",{class:"pkg-b","aria-current":r?"true":null,onclick:()=>{r||(t.pkg=s.id,t.plate="all",this.ctx.showPlates(),Zn(!1))}},_("span",{class:"pt"},s.title),s.hours!=null?_("span",{class:"ph"},Kt(s.hours)+" h"):null,_("span",{class:"muted small"},`${s.plates.length} plate${s.plates.length>1?"s":""}, ${o} objects`)));if(r){let c=_("div",{class:"plate-chips",role:"group","aria-label":"Plates"});s.plates.length>1&&c.append(_("button",{"aria-pressed":String(t.plate==="all"),onclick:()=>{t.plate="all",this.ctx.showPlates()}},"All"));for(let l of s.plates){let h=l.margin!=null&&l.margin<(this.ctx.index.min_margin||0);c.append(_("button",{"aria-pressed":String(t.plate===l.n),title:l.name,class:h?"tight":"",onclick:()=>{t.plate=l.n,this.ctx.showPlates(),Zn(!1)}},_("b",{},l.n),l.hours!=null?_("span",{},l.hours+" h"):null))}a.append(c)}n.append(a)}lt("#left").replaceChildren(_("div",{class:"panel-head"},_("div",{class:"row"},_("h2",{},"Print plates"),_("span",{class:"muted"},e.bed[0]?"bed "+e.bed.join(" \xD7 ")+" mm":"bed not known"))),n)}buildDock(){let t=this.ctx.S,e=_("input",{type:"range",class:"layer",id:"layer",min:0,max:100,step:.2,value:100,"aria-label":"Print height",oninput:n=>{t.printing=!1,this.p.setLayerMM(+n.target.value>=this.p.maxZ?null:+n.target.value),this.sync()}});ss(Hl("play",()=>this.ctx.togglePlay()),_("span",{class:"dock-l"},It("layers"),"Print"),e,_("span",{class:"time",id:"time"}),_("button",{class:"btn small",onclick:()=>{t.printing=!1,this.p.setLayerMM(null),this.sync()}},"Finished"),Vl(t.speed,n=>{t.speed=n})),this.sync()}sync(){let t=this.p,e=this.ctx.S,n=lt("#layer"),s=lt("#time");n&&(n.max=Math.ceil(t.maxZ||1),document.activeElement!==n&&(n.value=t.layerMM??t.maxZ)),s&&(s.textContent=t.layerMM==null?`${Kt(t.maxZ)} mm tall`:`layer ${Math.round(t.layerMM/.2)} at ${Kt(t.layerMM)} mm`),jn("play",e.printing)}buildRight(t){let e=this.p,n=this.ctx.S,s=this.doc,r=this.parts(),o=s.packages.find(y=>y.id===n.pkg),a=n.plate==="all"?o.plates:[o.plates[n.plate-1]],c=a.flatMap(y=>y.items.map((E,M)=>({pl:y,it:E,idx:M}))),l=a.reduce((y,E)=>y+(E.hours||0),0),h=a.some(y=>y.hours!=null),f=a.map(y=>y.margin).filter(y=>y!=null),d=f.length?Math.min(...f):null,u=Math.max(...c.map(y=>y.it.bbox[5])),m=this.ctx.index.min_margin||0,x=[_("div",{class:"card-top"},_("span",{class:"pill"},It("layers"),o.title),n.plate!=="all"?_("span",{class:"muted"},`plate ${n.plate} of ${o.plates.length}`):null),_("h1",{class:"step-title"},n.plate==="all"?`${o.plates.length} plate${o.plates.length>1?"s":""}`:a[0].name||`Plate ${n.plate}`),_("div",{class:"stats"},h?_("div",{},_("b",{},Kt(l)+" h"),_("span",{},"print time")):null,_("div",{},_("b",{},c.length),_("span",{},"objects")),d!=null?_("div",{class:d<m?"bad":""},_("b",{},Kt(d)+" mm"),_("span",{},"edge margin")):null,_("div",{},_("b",{},Kt(u)+" mm"),_("span",{},"tallest"))),_("p",{class:"muted small"},(h?"Times are the slicer-model estimate (\xB110 %). ":"")+"Layouts are read from the 3MF files, so this is exactly what the printer gets.")];Bl(t?t.it.name:n.plate==="all"&&a.length>1?`${a.length} plates`:a[0].name||`Plate ${a[0].n}`,`${c.length} object${c.length>1?"s":""}`);let p=new Map;for(let y of c)p.set(y.it.part,[...p.get(y.it.part)||[],y]);let g=_("ul",{class:"legend"});for(let[y,E]of p){let M=r[y]||{title:y,color:"var(--color-muted)"};g.append(_("li",{tabindex:0,onpointerenter:()=>e.highlightMany(E.map(T=>e.byKey(T.pl.n,T.idx))),onpointerleave:()=>e.highlight(null),onclick:()=>this.select(e.byKey(E[0].pl.n,E[0].idx)),onkeydown:T=>{T.key==="Enter"&&T.currentTarget.click()}},_("span",{class:"sw",style:{background:M.color}}),_("span",{class:"pn"},M.title),_("span",{class:"cnt"},"\xD7 "+E.length)))}if(x.push(_("section",{class:"card"},_("h3",{},"On this plate"),g)),t){let y=t.it,E=r[y.part]||{title:y.part,role:""},M=[y.bbox[3]-y.bbox[0],y.bbox[4]-y.bbox[1],y.bbox[5]-y.bbox[2]],T=this.ctx.stepOfPart(y.part);x.push(_("section",{class:"card sel"},_("h3",{},E.title),E.role?_("p",{},E.role):null,_("dl",{class:"kv"},_("dt",{},"Object"),_("dd",{},y.name),_("dt",{},"Size"),_("dd",{},M.map(A=>Kt(A)).join(" \xD7 ")+" mm"),_("dt",{},"Volume"),_("dd",{},Kt(y.vol/1e3)+" cm\xB3"),_("dt",{},"Walls / top"),_("dd",{},`${y.walls??"\u2013"} / ${y.top??"\u2013"} layers`),_("dt",{},"Infill"),_("dd",{},y.infill??"\u2013")),T>=0?_("button",{class:"btn primary",onclick:()=>this.ctx.gotoAssemblyPart(y.part,T)},"Show where it goes",It("next")):_("p",{class:"muted small"},"Not used in the assembly steps (fit kit or spare).")))}lt("#right").replaceChildren(...x)}select(t){this.p.select(t),this.buildRight(t)}};function Rp(i,t,e){let n=lt("#checksView");if(!i){n.replaceChildren(_("div",{class:"wrap"},_("h1",{},"Checks"),_("p",{class:"muted"},"This project has no assembly spec yet, so only the plate checks below exist."),Cp(t,e)));return}let s=i.checks.filter(h=>h.pass&&!h.known).length,r=i.checks.filter(h=>h.known).length,o=i.checks.filter(h=>!h.pass).length,a=i.steps.filter(h=>h.warn||h.notVerified),c=i.instances.reduce((h,f)=>h+f.tris,0),l=h=>{let f=h.known&&h.pass;return _("tr",{},_("td",{},_("span",{class:"badge "+(h.pass?f?"known":"pass":"fail")},f?"Known":h.pass?"Pass":"Fail")),_("td",{},h.text,f?_("div",{class:"muted small"},h.known):null),_("td",{class:"muted small mono"},h.detail))};n.replaceChildren(_("div",{class:"wrap"},_("h1",{},"What was checked"),_("p",{class:"lead"},`${i.label}. Every check is a number computed on the CAD geometry (OpenSCAD boolean volumes). Nothing has been printed, test-fitted or load-tested.`),_("div",{class:"sum"},_("div",{class:"ok"},It("check"),_("b",{},s),_("span",{},"checks pass")),_("div",{class:r?"kn":""},It("warn"),_("b",{},r),_("span",{},"known, accepted")),_("div",{class:o?"bad":""},It("close"),_("b",{},o),_("span",{},"fail")),_("div",{},It("box"),_("b",{},i.instances.length),_("span",{},`parts, ${(c/1e3).toFixed(0)}k triangles`))),_("h2",{},"Build gates"),_("div",{class:"tablewrap"},_("table",{},_("thead",{},_("tr",{},_("th",{},"Result"),_("th",{},"Check"),_("th",{},"Numbers"))),_("tbody",{},i.checks.map(l)))),_("p",{class:"muted small"},"CAD poses are proved to sit inside the design\u2019s own assembly module. Derived poses (parts the design never places, such as wedges, pins and keys) are checked against the pockets they go into, each with a positive control: the part nudged 2\u20133 mm must then collide, or the check proves nothing."),Cp(t,e),a.length?[_("h2",{},"Findings and open points"),_("ul",{class:"findings"},a.map(h=>_("li",{},_("b",{},h.title),h.warn?_("div",{class:"warnc"},h.warn):null,h.notVerified?_("div",{class:"muted"},"Not verified: "+h.notVerified):null)))]:null,_("h2",{},"Notes"),_("ul",{},(i.notes||[]).map(h=>_("li",{},h))),_("p",{class:"muted small"},`Mode ${i.fastener_mode}, design file ${i.sources?.scad_sha1||"unknown"}, data build ${e.build||"unknown"}`)))}function Cp(i,t){if(!i)return null;let e=t.min_margin||0,n=i.packages.flatMap(r=>r.plates.map(o=>({pk:r,pl:o}))),s=n.filter(r=>r.pl.margin!=null&&r.pl.margin<e);return[_("h2",{},"Plates"),_("p",{},`${n.length} plates in ${i.packages.length} print packages fit the ${i.bed.join(" \xD7 ")} mm bed`+(s.length?`; ${s.length} have less than the ${Kt(e)} mm edge margin: ${s.map(r=>`${r.pk.title} ${r.pl.n} (${Kt(r.pl.margin)} mm)`).join(", ")}.`:`, each with at least ${Kt(e)} mm to the edge.`))]}var lo=class extends Error{constructor(t,e){super(e),this.code=t}};function Mb(i,t){let e=new URL(i).searchParams.get("v");return new URL("dist/import.worker.js"+(e?`?v=${encodeURIComponent(e)}`:""),t).href}function Ip(i={}){let t=i.workerUrl||Mb(import.meta.url,document.baseURI),e=i.idleMs??En.workerIdleMs,n=i.ceilingMs??En.workerCeilingMs,s=null,r=null,o=0,a=()=>{s&&(s.terminate(),s=null)},c=(u,m)=>{if(!r)return;clearTimeout(r.idle),clearTimeout(r.ceiling);let x=r;r=null,u==="ok"?x.resolve(m):x.reject(m)},l=(u,m)=>{a(),c("err",new lo(u,m))},h=()=>l("TIMEOUT",r?.long?"This CAD file took too long and was stopped. Try it on a computer, or export an STL or 3MF from your CAD program.":"This file took too long and was stopped. Try a smaller file, or split it."),f=(u=1)=>{clearTimeout(r.idle),r.idle=setTimeout(h,e*u)},d=()=>{s=new Worker(t,{type:"module",name:"import"}),s.onmessage=u=>{let m=u.data;!r||!m||m.id!==r.id||(m.type==="progress"?((m.stage==="engine"||m.stage==="cad")&&!r.long&&(r.long=!0,clearTimeout(r.ceiling),r.ceiling=setTimeout(h,i.longCeilingMs??En.longCeilingMs)),m.stage==="cad"?clearTimeout(r.idle):f(r.long?3:1),r.onProgress?.(m)):m.type==="result"?(a(),c("ok",m.result)):m.type==="failed"&&l("READ",`The file could not be read (${m.message}). Pick it again, or save it on this device first.`))},s.onerror=u=>{u.preventDefault?.(),l("WORKER","The reader stopped unexpectedly. Nothing was opened.")},s.onmessageerror=()=>l("WORKER","The reader sent something unreadable. Nothing was opened.")};return{async open(u,m){if(r)throw new lo("BUSY","Another file is still opening.");if((u.size??u.bytes?.byteLength??u.bytes?.size??0)>En.compressedInput)throw new lo("ZIP_TOO_BIG",`The file is over ${En.compressedInput/1048576} MB.`);let x=u instanceof Blob?u:u.bytes,p=x instanceof ArrayBuffer||x instanceof Blob?x:x.buffer.slice(x.byteOffset,x.byteOffset+x.byteLength);return s||d(),new Promise((g,y)=>{r={id:++o,resolve:g,reject:y,onProgress:m},f(),r.ceiling=setTimeout(h,n),s.postMessage({type:"open",id:r.id,name:String(u.name||""),bytes:p},p instanceof ArrayBuffer?[p]:[])})},cancel(){r&&l("CANCELLED","Stopped. Nothing was opened.")},get busy(){return!!r},dispose(){this.cancel(),a()}}}function Pp(i,t,e){let n=i.length/3,s=new Float64Array(n),r=new Float64Array(n),o=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],a=o.map(()=>-1/0),c=o.map(()=>0);for(let u=0;u<n;u++){let m=i[3*u],x=i[3*u+1],p=i[3*u+2],g=s[u]=t[0]*m+t[1]*x+t[2]*p,y=r[u]=e[0]*m+e[1]*x+e[2]*p;for(let E=0;E<8;E++){let M=o[E][0]*g+o[E][1]*y;M>a[E]&&(a[E]=M,c[E]=u)}}let l=c.map(u=>[s[u],r[u]]),h=[];for(let u=0;u<n;u++){let m=!0;for(let x=0;x<8&&m;x++){let p=l[x],g=l[(x+1)%8];(p[0]!==g[0]||p[1]!==g[1])&&(g[0]-p[0])*(r[u]-p[1])-(g[1]-p[1])*(s[u]-p[0])<=1e-9&&(m=!1)}m||h.push([s[u],r[u]])}h.sort((u,m)=>u[0]-m[0]||u[1]-m[1]);let f=u=>{let m=[];for(let x of u){for(;m.length>1&&(m.at(-1)[0]-m.at(-2)[0])*(x[1]-m.at(-2)[1])-(m.at(-1)[1]-m.at(-2)[1])*(x[0]-m.at(-2)[0])<=0;)m.pop();m.push(x)}return m.pop(),m},d=[...f(h),...f(h.reverse())];return d.length?d:[[s[0]||0,r[0]||0]]}var Sb=(i,t)=>{let e=Math.cos(t*Math.PI/180),n=Math.sin(t*Math.PI/180),s=1/0,r=-1/0,o=1/0,a=-1/0;for(let[c,l]of i){let h=e*c-n*l,f=n*c+e*l;h<s&&(s=h),h>r&&(r=h),f<o&&(o=f),f>a&&(a=f)}return[r-s,a-o]};function Lp(i){let t=(r,o)=>[(r[0]+o[0])/2,(r[1]+o[1])/2,Math.hypot(r[0]-o[0],r[1]-o[1])/2],e=(r,o,a)=>{let c=2*(r[0]*(o[1]-a[1])+o[0]*(a[1]-r[1])+a[0]*(r[1]-o[1]));if(Math.abs(c)<1e-12)return[t(r,o),t(o,a),t(r,a)].sort((m,x)=>x[2]-m[2])[0];let l=r[0]**2+r[1]**2,h=o[0]**2+o[1]**2,f=a[0]**2+a[1]**2,d=(l*(o[1]-a[1])+h*(a[1]-r[1])+f*(r[1]-o[1]))/c,u=(l*(a[0]-o[0])+h*(r[0]-a[0])+f*(o[0]-r[0]))/c;return[d,u,Math.hypot(r[0]-d,r[1]-u)]},n=(r,o)=>Math.hypot(o[0]-r[0],o[1]-r[1])>r[2]+1e-9,s=[i[0][0],i[0][1],0];for(let r=1;r<i.length;r++)if(n(s,i[r])){s=[i[r][0],i[r][1],0];for(let o=0;o<r;o++)if(n(s,i[o])){s=t(i[r],i[o]);for(let a=0;a<o;a++)n(s,i[a])&&(s=e(i[r],i[o],i[a]))}}return s[2]}var js=1e-4,$l=i=>(Math.round(i*10)/10).toFixed(1);function wb(i,t,e,n=!1){let s=t||[1,0,0,0,1,0,0,0,1,0,0,0],r=x=>[s[x],s[3+x],s[6+x]],o=[r(0),r(1),r(2)],[a,c]=e,l=e[2]||1/0,h=x=>{let p=1/0,g=-1/0;for(let y=0;y<i.length;y+=3){let E=x[0]*i[y]+x[1]*i[y+1]+x[2]*i[y+2];E<p&&(p=E),E>g&&(g=E)}return g-p},f=o.map(h),d=[],u=null;if(n){u=Pp(i,o[0],o[1]);let x=Lp(u);if(2*x>a+js&&d.push(`${$l(2*x-a)} mm too wide for the round bed`),f[2]>l+js&&d.push(`${$l(f[2]-l)} mm too tall`),!d.length)return{how:"placed",angle:0,over:d,scale:1,spare:Math.min(a/2-x,l-f[2])}}else if([[a,"wide"],[c,"deep"],[l,"tall"]].forEach(([x,p],g)=>{f[g]>x+js&&d.push(`${$l(f[g]-x)} mm too ${p}`)}),!d.length)return{how:"placed",angle:0,over:d,scale:1,spare:Math.min((a-f[0])/2,(c-f[1])/2,l-f[2])};let m={scale:0};for(let[x,p,g]of[[0,1,2],[0,2,1],[1,2,0]]){let y=g===2&&u?u:Pp(i,o[x],o[p]),E=l/f[g],M={s:0,angle:0};if(n)M.s=a/(2*Lp(y));else{let A=w=>{let[L,I]=Sb(y,w),N=Math.min(a/L,c/I);N>M.s+1e-9&&(M={s:N,angle:w})};for(let w=0;w<180;w++)A(w);let v=M.angle;for(let w=-9;w<10;w++)A(v+w/10)}let T=Math.min(M.s,E);if(T>=1-1e-6)return{how:g===2?"turned":"side",angle:(M.angle%180+180)%180,over:d,scale:1,spare:0};T>m.scale&&(m={scale:T})}return{how:"no",angle:0,over:d,scale:m.scale}}var ql=i=>i.length>1?i.slice(0,-1).join(", ")+" and "+i.at(-1):i[0],Eb=i=>{let t=Math.round(i>90?180-i:i);return t<1?"a little":`about ${t}\xB0`};function Dp(i,t){return i.how==="placed"?`Fits the ${t}${Number.isFinite(i.spare)?`, with ${$l(i.spare)} mm to spare on the tightest side`:""}.`:i.how==="turned"?`Fits the ${t} if you turn it ${Eb(i.angle)} on the bed. As placed it is ${ql(i.over)}.`:i.how==="side"?`Fits the ${t} only lying on another side, which may need supports. As placed it is ${ql(i.over)}.`:`Does not fit the ${t}: ${ql(i.over)}. Turning it does not help. It would fit at ${Math.floor(i.scale*100)}% of its size, or cut into parts.`}function Np(i,t,e){let n=new Map,s=[],r=[],o=e.bed_shape==="round",a=e.name;for(let u of i){let m=u.mesh+"|"+u.matrix.slice(0,9).map(x=>x.toFixed(5)).join();n.has(m)||n.set(m,{f:wb(t.get(u.mesh).positions,u.matrix,e.bed,o),name:u.name})}let c=[...n.values()];if(c.length===1){let{f:u}=c[0];if(i.length===1)return{ok:u.how!=="no",easy:u.how==="placed",printer:a,text:Dp(u,a),lines:[]}}for(let u of c)(u.f.how==="no"?s:u.f.how==="placed"?[]:r).push(u);let l=[...s,...r].slice(0,6).map(u=>`${u.name}: ${Dp(u.f,a)}`),h=u=>u===1?"One part does":`${u} parts do`;if(s.length)return{ok:!1,easy:!1,printer:a,text:`${h(s.length)} not fit the ${a}.`,lines:l};if(r.length)return{ok:!0,easy:!1,printer:a,text:`Every part fits the ${a}, but ${r.length===1?"one has":`${r.length} have`} to be turned.`,lines:l};let f=new Map;for(let u of i){let m=f.get(u.plate)||[1/0,1/0,-1/0,-1/0];f.set(u.plate,[Math.min(m[0],u.bbox[0]),Math.min(m[1],u.bbox[1]),Math.max(m[2],u.bbox[3]),Math.max(m[3],u.bbox[4])])}let d=[...f].filter(([,u])=>o?Math.hypot(u[2]-u[0],u[3]-u[1])>e.bed[0]+js:u[2]-u[0]>e.bed[0]+js||u[3]-u[1]>e.bed[1]+js);return d.length?{ok:!0,easy:!1,printer:a,text:`Every part fits the ${a}, but not in this arrangement: ${f.size>1?`plate ${ql(d.map(([u])=>String(u)))} is`:"together they are"} larger than the bed.`,lines:["Arrange the parts again in your slicer, over more plates if needed."]}:{ok:!0,easy:!0,printer:a,text:`Every part fits the ${a}.`,lines:[]}}var cT=Math.cos(30*Math.PI/180);function Up(i,t){let e=0;for(let n=0;n<t.length;n+=3){let s=t[n]*3,r=t[n+1]*3,o=t[n+2]*3;e+=i[s]*(i[r+1]*i[o+2]-i[r+2]*i[o+1])-i[s+1]*(i[r]*i[o+2]-i[r+2]*i[o])+i[s+2]*(i[r]*i[o+1]-i[r+1]*i[o])}return Math.abs(e/6)}function eu(i,t=null){let e=1/0,n=1/0,s=1/0,r=-1/0,o=-1/0,a=-1/0;for(let c=0;c<i.length;c+=3){let l=i[c],h=i[c+1],f=i[c+2];if(t){let d=l*t[0]+h*t[3]+f*t[6]+t[9],u=l*t[1]+h*t[4]+f*t[7]+t[10];f=l*t[2]+h*t[5]+f*t[8]+t[11],l=d,h=u}l<e&&(e=l),l>r&&(r=l),h<n&&(n=h),h>o&&(o=h),f<s&&(s=f),f>a&&(a=f)}return[e,n,s,r,o,a]}var uT=Array.from({length:23},(i,t)=>10**t);var _T=new TextDecoder("utf-8",{fatal:!0});var Tb=new Uint32Array(256);for(let i=0;i<256;i++){let t=i;for(let e=0;e<8;e++)t=t&1?3988292384^t>>>1:t>>>1;Tb[i]=t>>>0}var AT=new TextDecoder("utf-8",{fatal:!0});var FT=new TextDecoder("utf-8",{fatal:!0});var kT=Array.from({length:23},(i,t)=>10**t);var ZT=Object.freeze([1,0,0,0,1,0,0,0,1,0,0,0]),Yl=Object.freeze({mm:1,cm:10,in:25.4,ft:304.8,m:1e3,um:.001});function iu(i,t=""){if(typeof i=="string")return t==="full"?i:qu(i,4e3);if(Array.isArray(i))return i.map(e=>iu(e));if(i&&typeof i=="object"){let e={};for(let n of Object.keys(i))e[n]=iu(i[n],n);return e}return i}var Op=[()=>on("pal-1",14210248),()=>on("pal-2",9417942),()=>on("pal-3",14729280),()=>on("pal-4",13214330),()=>on("pal-5",10473648),()=>on("pal-6",14065588),()=>on("pal-7",11839456),()=>on("pal-8",15116651)],Fp=i=>Op[i%Op.length](),kp=i=>typeof i=="string"&&/^#[0-9a-fA-F]{6}$/.test(i)?i:null,Ib={designed:"CAD",measured:"CAD",derived:"DERIVED",illustrative:"DERIVED",hardware:"HARDWARE"},Bp=/^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$/;function Pb(i){let t=i.edges||new Uint32Array(0);return{id:i.id,positions:i.positions,indices:i.index,edges:t,bbox:i.bbox,volume:i.volume??Up(i.positions,i.index),nv:i.positions.length/3,nf:i.index.length/3,ne:t.length/2,open:i.open,over:i.over}}var zp=i=>Math.abs(i[0]*(i[4]*i[8]-i[5]*i[7])-i[1]*(i[3]*i[8]-i[5]*i[6])+i[2]*(i[3]*i[7]-i[4]*i[6])),Hp=i=>[(i[0]+i[3])/2,(i[1]+i[4])/2,(i[2]+i[5])/2],Vp=(i,t)=>{let e=String(i||"").replace(/\s+\d+$/,"").toLowerCase().replace(/[^a-z0-9_.-]+/g,"_").replace(/^[^a-z0-9]+/,"").slice(0,60);return Bp.test(e)?e:`part_${t}`},nu=(i,t)=>{let[e,n,s,r]=i,o=2*(n*t[2]-s*t[1]),a=2*(s*t[0]-e*t[2]),c=2*(e*t[1]-n*t[0]);return[t[0]+r*o+(n*c-s*a),t[1]+r*a+(s*o-e*c),t[2]+r*c+(e*a-n*o)]};function Lb(i){let t=nu(i.quaternion,[1,0,0]),e=nu(i.quaternion,[0,1,0]),n=nu(i.quaternion,[0,0,1]);return[...t,...e,...n,...i.position]}var Gp=i=>!["3mf","package","zip"].includes(i.kind),jl=i=>Gp(i)||i.kind==="3mf"&&!i.printer&&i.plates.length===1,Zl=i=>i.reduce((t,e)=>[Math.min(t[0],e.bbox[0]),Math.min(t[1],e.bbox[1]),Math.min(t[2],e.bbox[2]),Math.max(t[3],e.bbox[3]),Math.max(t[4],e.bbox[4]),Math.max(t[5],e.bbox[5])],[1/0,1/0,1/0,-1/0,-1/0,-1/0]);function Db(i,t){return Yl[t]?{...i,items:i.items.map(e=>{if(!e.unit||e.unit===t)return e;let n=Yl[t]/Yl[e.unit];return{...e,unit:t,matrix:e.matrix.map(s=>s*n),bbox:e.bbox.map(s=>s*n)}})}:i}function Nb(i,t){if(!t||!jl(i)||!i.items.length)return i;let e=new Map(i.meshes.map(c=>[c.id,c.positions])),n=Zl(i.items),s=(c,l)=>[0,1,2].map(h=>c[l]*t[h]+c[l+1]*t[3+h]+c[l+2]*t[6+h]),r=i.items.map(c=>{let l=[0,3,6,9].flatMap(h=>s(c.matrix,h));return{...c,matrix:l,bbox:eu(e.get(c.mesh),l)}}),o=Zl(r),a=[(n[0]+n[3]-o[0]-o[3])/2,(n[1]+n[4]-o[1]-o[4])/2,-o[2]];for(let c of r)for(let l=0;l<3;l++)c.matrix[9+l]+=a[l],c.bbox[l]+=a[l],c.bbox[3+l]+=a[l];return{...i,items:r}}function Ub(i,t,e,n,s){let r=i.plates.map(o=>{let a=i.items.filter(m=>m.plate===o.index),c=0,l=0,h=0;if(e&&!i.printer&&Gp(i)){let m=Zl(a);c=(e[0]-m[0]-m[3])/2,l=(e[1]-m[1]-m[4])/2,h=-m[2]}else e&&!i.printer&&s.origin==="centre"&&(c=e[0]/2,l=e[1]/2);let f=a.map(m=>{let x={...m,matrix:m.matrix.slice(),bbox:[m.bbox[0]+c,m.bbox[1]+l,m.bbox[2]+h,m.bbox[3]+c,m.bbox[4]+l,m.bbox[5]+h]};x.matrix[9]+=c,x.matrix[10]+=l,x.matrix[11]+=h;let p=n.get(x.mesh);return{part:x.part||Vp(x.name,0),name:x.name,mesh:x.mesh,m:x.matrix,at:[0,0],bbox:x.bbox.map(g=>Math.round(g*100)/100),vol:Math.round(p.volume*zp(x.matrix)*10)/10}}),d=null,u=0;for(let m of f){if(e){let x=Math.min(m.bbox[0],m.bbox[1],e[0]-m.bbox[3],e[1]-m.bbox[4]);d=d==null?x:Math.min(d,x)}u=Math.max(u,m.bbox[5])}return{n:o.index,name:o.title,hours:o.hours??null,margin:d==null?null:Math.round(d*10)/10,height:Math.round(u*10)/10,items:f}});return{bed:e||[0,0],packages:[{id:"file",title:t,file:t,plates:r,hours:null}],default:"file"}}function Ob(i,t){let e=[];if(t)for(let n of i.items){let s=n.bbox;(s[0]<-.01||s[1]<-.01||s[3]>t[0]+.01||s[4]>t[1]+.01)&&e.push(`${n.name} (plate ${n.plate}) is outside the ${t[0]} x ${t[1]} mm bed.`),s[2]<-.01&&e.push(`${n.name} (plate ${n.plate}) goes below the bed.`)}for(let n of i.meshes)n.open&&e.push(`${n.name||n.id}: ${n.open} open edge${n.open>1?"s":""}: the mesh is not closed (may slice badly).`);for(let n of i.meshes)n.over&&e.push(`${n.name||n.id}: ${n.over} edge${n.over>1?"s":""} shared by more than two faces: shapes touch or overlap there (a slicer may call it non-manifold).`);return e}function Fb(i,t,e,n,s){let r=[],o=[],a=e?e[0]*1.15:0,c=new Map;i.items.forEach((l,h)=>{let f=l.part&&Bp.test(l.part)?l.part:Vp(l.name,c.size);s[f]||(s[f]={title:l.part?l.part.replace(/_/g," "):String(l.name).replace(/\s+\d+$/,""),kind:"printed",color:kp(l.color)||Fp(Object.keys(s).length)}),c.set(l.name,f);let d=(l.plate-1)*a,u=l.matrix.slice(),m=n.get(l.mesh);u[9]+=d;let x=[l.bbox[0]+d,l.bbox[1],l.bbox[2],l.bbox[3]+d,l.bbox[4],l.bbox[5]];r.push({id:`i${h}`,part:f,label:l.name,group:null,pose:"CAD",mesh:m.id,m:u,vol:m.volume*zp(u),bbox:x,center:Hp(x),tris:m.nf,plate:l.plate})});for(let l of i.plates){let h=r.filter(f=>f.plate===l.index).map(f=>f.id);h.length&&o.push({id:`plate${l.index}`,stage:"model",title:i.plates.length>1?`Plate ${l.index}: ${String(l.title).replace(new RegExp(`^${l.index}\\s+`),"")}`:t,dur:2,text:h.length>1?`${h.length} objects, placed as in the file.`:"One object, placed as in the file.",moves:[{to:h,from:{dp:[0,0,0]},t:[0,1]}]})}return{schema:2,model:!0,project:"imported",mode:"A",label:t,short:t,params:{},parts:s,stages:{model:"Model"},groups:{},poses:{},controls:[],options:[],cameras:{iso:{az:38,el:34}},instances:r,steps:o,checks:[],notes:[],bed:e||null}}function kb(i,t,e,n){let s=i.assembly,r=(s.controls||[]).map(u=>({id:u.id,label:u.label,var:u.id,unit:u.unit||"",min:u.min,max:u.max,default:u.default,step:u.step||1,show_in:u.steps,hint:u.help})),o={};for(let u of s.poses||[])if(u.control){let m=r.find(x=>x.id===u.control);o[u.id]={title:u.title||u.id,vars:{[u.control]:m?m.default:u.samples[0][0]},samples:u.samples}}else o[u.id]={title:u.title||u.id,fixed:{p:u.position,q:u.quaternion}};let a={};for(let u of s.groups||[])a[u.id]={title:u.title,pose:u.rest||"world"};let c=s.instances.map(u=>{let m=u.mesh&&e.get("parts:"+u.mesh)||null,x=m&&u.rest?Lb(u.rest):null,p=u.bbox||(m?x?eu(m.positions,x):m.bbox:[0,0,0,0,0,0]);return{id:u.id,part:u.part,label:u.label||null,group:u.group||null,pose:Ib[u.provenance]||"CAD",mesh:m?m.id:null,m:x,vol:u.volume??(m?m.volume:0),bbox:p,center:Hp(p),tris:m?m.nf:0}}).filter(u=>u.mesh),l=new Set(c.map(u=>u.id)),h=u=>{let m=(u.motions||[]).filter(p=>p.target.startsWith("@")||l.has(p.target)).map(p=>{let g={to:[p.target],t:p.window,hideAfter:!!p.hide_after};return p.target.startsWith("@")?g.keys=p.keys.map(y=>({t:y.u,pose:y.pose,...y.value!=null?{vars:{[((s.poses||[]).find(E=>E.id===y.pose)||{}).control]:y.value}}:{},...y.offset?{dp:y.offset}:{}})):g.keys=p.keys.map(y=>({t:y.u,dp:y.offset,...p.axis&&y.degrees?{rot:{axis:p.axis,deg:y.degrees,pivot:p.pivot||[0,0,0]}}:{}})),g}),x=u.evidence||{};return{id:u.id,stage:u.stage,title:u.title,text:u.text||"",dur:u.duration,optional:!!u.optional,option:u.when?(u.when.is?"":"!")+u.when.option:void 0,camera:u.camera,warn:u.warning,verified:x.verified,notVerified:x.not_verified,derived:x.derived,src:u.source,moves:m,ops:(u.operations||[]).filter(p=>p.type==="drill"||p.type==="callout").map(p=>({type:p.type,t:p.window||[0,1],group:p.group,label:p.label,at:p.at,axis:p.axis,dia:p.diameter,depth:p.depth,surface:p.surface,approach:p.approach,text:p.type==="callout"?p.text||p.label||"":void 0})),unknownOps:(u.operations||[]).filter(p=>p.type!=="drill"&&p.type!=="callout").map(p=>`${p.type}: ${p.label||p.text||""}`),undo:u.undo}},f=u=>Object.fromEntries((u||[]).map(m=>[m.id,m.phase==="post_print"?{title:m.title,kind:"post_print"}:m.title])),d={schema:2,project:"imported",mode:"A",label:i.manifest.title,short:i.manifest.title,params:{},parts:n,stages:f(s.stages),groups:a,poses:o,controls:r,options:(s.options||[]).map(u=>({id:u.id,label:u.label,default:u.default,help:u.help,hardware:u.hardware})),cameras:s.cameras||{iso:{az:38,el:34}},instances:c,steps:s.steps.map(h),checks:[],notes:i.manifest.notes||[],bed:i.manifest.printer?.bed||null};return s.disassembly&&(d.disassembly={title:s.disassembly.title||"Taking it apart",stages:f(s.disassembly.stages),steps:s.disassembly.steps.map(h)}),d}function Wp(i,t={}){i=Nb(Db(i,t.unit),t.turn);let e=i.package?iu(i.package):null,n=i.printer||t.printer||null,s=n?.bed?n.bed.slice(0,2):null,r=e?e.manifest.title:i.name,o=new Map(i.meshes.map(p=>[p.id,Pb(p)])),a={};(e?.model?.parts||[]).forEach((p,g)=>{a[p.id]={title:p.title,kind:p.kind,color:kp(p.color)||Fp(g),role:p.description||(p.hardware?p.hardware.spec:void 0)}});let c=i.items.length||!e?i:{...i,plates:[{index:1,title:r}],items:i.meshes.filter(p=>p.id.startsWith("parts:")).map((p,g)=>({mesh:p.id,name:p.name,part:(e.model?.meshes.objects.find(y=>"parts:"+y.object===p.id)||{}).part||null,object:String(g),plate:1,matrix:[1,0,0,0,1,0,0,0,1,0,0,0],bbox:p.bbox}))},l=e?.assembly?kb(e,i,o,a):c.items.length?Fb(c,r,null,o,a):null,h=i.items.length?Ub(i,r,s,o,n):{bed:s||[0,0],packages:[],default:null},f={format:2,project:"imported",title:r,imported:!0,modes:{A:{label:r,short:r,dir:"mem",manifest:l?"manifest":null,plates:"plates"}},bed:s||[0,0],min_margin:n?.margin_mm??0,printer:n?.name||null,notes:e?.manifest.notes||[],build:null},d={kind:i.kind,name:i.name,size:i.size,title:r,read:[i.kind==="package"?`Build package, format ${e.manifest.version}: ${e.manifest.capabilities.join(", ")}`:ju(i.kind),`${i.meshes.length} mesh${i.meshes.length===1?"":"es"}, ${i.items.length} placed object${i.items.length===1?"":"s"} on ${i.plates.length} plate${i.plates.length===1?"":"s"}`],assumed:[],ignored:i.ignored||[],warnings:[...(i.warnings||[]).map(p=>p.message),...Ob(i,i.printer?s:null)],notes:i.notes||[],printer:n,package:e?{title:e.manifest.title,version:e.manifest.version,generator:e.manifest.generator,created:e.manifest.created,licence:e.manifest.licence,capabilities:e.manifest.capabilities,claims:e.manifest.claims,fingerprint:e.fingerprint,notes:e.manifest.notes||[]}:null},u=i.items.find(p=>p.unit),m=u?Zl(i.items):null;d.unit=u?{now:u.unit,size:[m[3]-m[0],m[4]-m[1],m[5]-m[2]]}:null;let x=t.printer||i.printer;if(d.fit=x?.bed&&i.items.length?Np(i.items,o,x):null,n?n.source==="chosen"&&!i.printer&&d.assumed.push(`Printer chosen by you: ${n.name}.`):d.assumed.push("No printer named in the file: pick one to check the bed fit."),t.turn&&jl(i)&&d.assumed.push("Turned by you, not as in the file."),e?.assembly||d.assumed.push(l?"No assembly steps in this file: the Model view shows each plate as it is laid out.":"Nothing to place."),e)for(let p of[...e.assembly?.steps||[],...e.assembly?.disassembly?.steps||[]])for(let g of p.operations||[])g.type!=="drill"&&g.type!=="callout"&&d.warnings.push(`Step "${p.title}": unknown operation "${g.type}" is shown as text only.`);return{index:f,man:l,plates:h,meshes:[...o.values()],card:d}}var Bb=i=>i>=1048576?(i/1048576).toFixed(1)+" MB":Math.max(1,Math.round(i/1024))+" KB",Xp=i=>i>=1e3?(i/1e3).toFixed(1)+" s":Math.round(i)+" ms";function $p(i,t){let e=i.res?.kind||Zu(i.name||"")||"unknown",n=i.res?.ok?i.res.meshes.reduce((s,r)=>s+r.triangles,0):0;return[`vywr ${t.build||"development"}`,`File: ${e}, ${Bb(i.size||0)}`,i.res?.ok?`Inside: ${n.toLocaleString("en")} triangles, ${i.res.meshes.length} meshes, ${i.res.items.length} objects`:null,i.readMs!=null?`Reading: ${Xp(i.readMs)}`:null,i.showMs!=null?`First picture: ${Xp(i.showMs)} after that`:null,i.res?.ok?`Turning: ${t.slow?"slow, drawn simpler while it moves":"smooth so far"}`:null,i.errors?.length?`Problem: ${[...new Set(i.errors.map(s=>s.code))].slice(0,6).join(", ")}`:null,`Screen: ${t.screen}`,`Device: ${[t.cores&&`${t.cores} cores`,t.memory&&`${t.memory} GB memory or more`,t.gpu].filter(Boolean).join(", ")||"not known"}`,`Browser: ${t.agent}`].filter(Boolean).join(`
`)}var zb="viewer-files";var su=null;function Hb(){return su||(su=new Promise((i,t)=>{if(typeof indexedDB>"u"){t(new Error("This browser keeps no files for this page (private mode or storage turned off)."));return}let e=indexedDB.open(zb,1);e.onupgradeneeded=()=>{let n=e.result;n.createObjectStore("meta",{keyPath:"id"}),n.createObjectStore("bytes")},e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error||new Error("The file store could not be opened."))})),su}var Jn=async(i,t,e)=>{let n=await Hb();return new Promise((s,r)=>{let o=n.transaction(i,t),a;Promise.resolve(e(o)).then(c=>{a=c}),o.oncomplete=()=>s(a),o.onabort=o.onerror=()=>{let c=o.error;r(c&&c.name==="QuotaExceededError"?new Error("This browser has no room left for this site. Remove a file in My files, then try again."):c||new Error("The file store failed."))}})},Oi=i=>new Promise((t,e)=>{i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)});async function qp(i,t){let e=globalThis.crypto?.randomUUID?.()||String(Date.now())+Math.random().toString(16).slice(2);return await Jn(["meta","bytes"],"readwrite",n=>{n.objectStore("meta").put({id:e,name:String(i.name||"file").slice(0,200),size:i.size|0,kind:i.kind||"",title:String(i.title||"").slice(0,200),capabilities:(i.capabilities||[]).slice(0,8),added:Date.now()}),n.objectStore("bytes").put(t instanceof Blob?t:new Blob([t]),e)}),e}async function Jl(){return(await Jn(["meta"],"readonly",t=>Oi(t.objectStore("meta").getAll()))||[]).sort((t,e)=>e.added-t.added)}async function Kl(i){let t=await Jn(["bytes"],"readonly",e=>Oi(e.objectStore("bytes").get(i)));if(!t)throw new Error("That file is no longer stored in this browser.");return t}async function Yp(i,{kind:t,title:e,capabilities:n}){await Jn(["meta"],"readwrite",async s=>{let r=s.objectStore("meta"),o=await Oi(r.get(i));o&&r.put({...o,kind:t,title:String(e||"").slice(0,200),capabilities:(n||[]).slice(0,8)})})}async function Zp(i,t){await Jn(["meta"],"readwrite",async e=>{let n=e.objectStore("meta"),s=await Oi(n.get(i));s&&n.put({...s,unit:t})})}async function jp(i,t){await Jn(["meta"],"readwrite",async e=>{let n=e.objectStore("meta"),s=await Oi(n.get(i));s&&n.put({...s,turn:t})})}async function Jp(i){let t=(await Jn(["meta"],"readonly",e=>Oi(e.objectStore("meta").get(i))))?.turn;return Array.isArray(t)&&t.length===9&&t.every(Number.isFinite)?t:null}async function Kp(i){return(await Jn(["meta"],"readonly",t=>Oi(t.objectStore("meta").get(i))))?.unit||null}async function Qp(i,t){await Jn(["meta"],"readwrite",async e=>{let n=e.objectStore("meta"),s=await Oi(n.get(i));s&&(s.name=String(t).slice(0,200),n.put(s))})}async function ru(i){await Jn(["meta","bytes"],"readwrite",t=>{t.objectStore("meta").delete(i),t.objectStore("bytes").delete(i)})}async function tm(){try{let i=await navigator.storage.estimate();return{used:i.usage||0,quota:i.quota||0}}catch{return null}}async function em(){try{return await navigator.storage.persisted()||await navigator.storage.persist()}catch{return!1}}var Ql="Files you open stay on this device: nothing is uploaded, and this page sends them nowhere.",tc=i=>i>=1048576?Kt(i/1048576,1)+" MB":Kt(i/1024,0)+" KB",ou={get(i){try{return JSON.parse(localStorage.getItem(i))}catch{return null}},set(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}},ec=class{constructor(t){this.ctx=t,this.importer=Ip(),this.current=null,this.printers=null}mount(){this.input=_("input",{type:"file",accept:Ju(),hidden:!0,"aria-hidden":"true",tabindex:"-1",onchange:()=>{let n=this.input.files[0];this.input.value="",n&&this.open(n)}}),document.body.append(this.input),lt("#btnOpen")?.addEventListener("click",()=>this.input.click()),lt("#btnFiles")?.addEventListener("click",()=>this.showFiles()),this.drop=_("div",{id:"drop",hidden:!0,"aria-hidden":"true"},_("div",{class:"dropin"},It("open"),_("b",{},"Drop the file to open it"),_("span",{},"3MF, STL, STEP, OBJ, GLB and more, or a zip"),_("span",{class:"muted small"},Ql))),document.body.append(this.drop);let t=0,e=n=>[...n.dataTransfer?.types||[]].includes("Files");window.addEventListener("dragenter",n=>{e(n)&&(t++,this.drop.hidden=!1,n.preventDefault())}),window.addEventListener("dragover",n=>{e(n)&&n.preventDefault()}),window.addEventListener("dragleave",()=>{t=Math.max(0,t-1),t||(this.drop.hidden=!0)}),window.addEventListener("drop",n=>{if(!e(n))return;n.preventDefault(),t=0,this.drop.hidden=!0;let s=n.dataTransfer.files[0];n.dataTransfer.files.length>1&&de("One file at a time: the first one is opened."),s&&this.open(s)})}async open(t,{fileId:e=null,keep:n=!0,link:s="",fresh:r=!1}={}){if(this.importer.busy){de("Another file is still opening.");return}let o=String(t.name||"file"),a={start:"Starting",reading:"Reading",meshes:"Building meshes",cad:"Turning curves into a shape for"},c=f=>{let d=lt("#loading");d.hidden=!1,d.classList.remove("error"),d.replaceChildren(_("div",{class:"spin"}),_("div",{class:"msg"},f),_("p",{class:"muted small"},Ql),_("button",{class:"btn",type:"button",onclick:()=>this.importer.cancel()},It("close"),"Cancel"))};c(`Opening ${o}\u2026`);let l=this.run={name:o,size:t.size??t.bytes?.size??t.bytes?.byteLength??0},h=performance.now();try{let f=await this.importer.open(t,u=>c(u.stage==="engine"?`Getting the CAD reader, once: ${u.done}%`:u.stage==="cad"?`${a.cad} ${o}. A large one can take a minute or more.`:`${a[u.stage]||"Reading"} ${o}${u.total>1?`: ${Math.round(100*u.done/u.total)}%`:"\u2026"}`));if(l.res=f,l.readMs=performance.now()-h,!f.ok){r&&await ru(e).catch(()=>{}),this.failed(o,f.errors);return}r&&Yp(e,{kind:f.kind,title:f.package?.manifest.title,capabilities:f.package?.manifest.capabilities}).catch(()=>{});let d=this.current={res:f,fileId:e,name:o,unit:e?await Kp(e).catch(()=>null):null,turn:e?await Jp(e).catch(()=>null):null};if(await this.show(),requestAnimationFrame(()=>requestAnimationFrame(()=>{l.showMs=performance.now()-h-l.readMs})),this.sayFit(),this.sayUnit(),this.ctx.opened(e?"file="+encodeURIComponent(e):s),!e&&n)try{d.fileId=await qp({name:o,size:f.size,kind:f.kind,title:f.package?.manifest.title||"",capabilities:f.package?.manifest.capabilities||[]},t instanceof Blob?t:t.bytes),this.current===d&&this.ctx.opened("file="+encodeURIComponent(d.fileId))}catch(u){de(`Opened, but not kept in My files: ${u.message}`,{kind:"error"})}}catch(f){f.code==="CANCELLED"||f.code==="TIMEOUT"||f.code==="WORKER"||f.code==="ZIP_TOO_BIG"||f.code==="BUSY"||f.code==="READ"?this.failed(o,[{code:f.code,message:f.message}]):(console.error(f),this.failed(o,[{code:"READ",message:`The file could not be read (${String(f.message||f).slice(0,120)}).`}]))}}failed(t,e){let n=lt("#loading");n.hidden=!1,n.classList.add("error");let s=e[0]?.code==="CANCELLED";this.run&&(this.run.errors=e),n.replaceChildren(It(s?"info":"warn"),_("div",{class:"msg"},s?"Stopped. Nothing was opened.":`${t} was not opened`),s?null:_("ul",{class:"errs"},e.slice(0,6).map(r=>_("li",{},/^FORMAT_/.test(r.code)?null:_("code",{},r.code)," ",r.message,r.where?_("span",{class:"muted small"},` (${r.where})`):null))),s?null:_("p",{class:"muted small"},e.length>6?`and ${e.length-6} more. `:"",/^(FORMAT|CAD)_/.test(e[0]?.code)?"Nothing from the file was shown or kept.":"Nothing from the file was shown or kept. If it is a build package, run its author's validator; a slicer file may open after you save it again from the slicer."),_("button",{class:"btn primary",type:"button",onclick:()=>{n.hidden=!0,n.classList.remove("error"),this.ctx.hasView()||this.ctx.showEmpty()}},"Close"),s||/^FORMAT_/.test(e[0]?.code)?null:this.reportButton())}reportButton(){return _("button",{class:"btn small",type:"button",onclick:()=>this.showReport()},It("copy"),"Copy details")}showReport(){let t=this.ctx.stage()?.renderer.getContext(),e=t?.getExtension("WEBGL_debug_renderer_info"),n=$p(this.run||{},{build:new URL(import.meta.url).searchParams.get("v"),agent:navigator.userAgent,screen:`${innerWidth} \xD7 ${innerHeight}, density ${+devicePixelRatio.toFixed(2)}`,memory:navigator.deviceMemory,cores:navigator.hardwareConcurrency,gpu:e?String(t.getParameter(e.UNMASKED_RENDERER_WEBGL)).slice(0,120):"",slow:this.ctx.stage()?.heavy}),s=this.dialog("reportDlg","Details to copy");s.append(_("div",{class:"dbody"},_("p",{},"Send this when a file is slow or does not open. The name of the file and what is in it are left out. Nothing is sent from here: you paste it yourself."),_("pre",{class:"report",tabindex:"0"},n),_("div",{class:"dfoot"},_("button",{class:"btn primary",type:"button",onclick:async()=>{try{await navigator.clipboard.writeText(n),s.close(),de("Details copied.")}catch{let r=document.createRange();r.selectNodeContents(s.querySelector(".report")),getSelection().removeAllRanges(),getSelection().addRange(r),de("Copying was not allowed: the text is selected, copy it from there.")}}},It("copy"),"Copy")))),s.open||s.showModal()}printer(){let t=ou.get("viewer.printer");return t&&t.bed?{...t,source:"chosen"}:null}sayFit(t=!1){let e=this.card?.fit;e&&(t||!e.easy)&&de(e.text,{ms:e.easy?4500:9e3})}sayUnit(){let t=this.card?.unit,e=t&&Math.max(...t.size);!t||this.current.unit||e>=3&&e<=3e3||de(`This model is ${e<3?"only ":""}${Kt(e,e<3?2:0)} mm across. If that looks wrong, change its unit.`,{ms:9e3,action:{label:"Change",run:()=>this.ctx.about()}})}async useUnit(t){this.current.unit=t,this.current.fileId&&Zp(this.current.fileId,t).catch(()=>{}),await this.show(),this.ctx.about(),this.sayFit()}canTurn(){return!!this.current&&jl(this.current.res)}async turn(t){let e=this.current.turn;this.current.turn=t&&(e?[0,3,6].flatMap(n=>[0,1,2].map(s=>e[n]*t[s]+e[n+1]*t[3+s]+e[n+2]*t[6+s])):t),this.current.fileId&&jp(this.current.fileId,this.current.turn).catch(()=>{}),await this.show(),this.sayFit()}async show(){let t=Wp(this.current.res,{printer:this.printer(),unit:this.current.unit,turn:this.current.turn});this.card=t.card,await this.ctx.install(t,this.current)}dialog(t,e){let n=document.getElementById(t);return n||(n=_("dialog",{id:t,class:"panel","aria-labelledby":t+"T"}),document.body.append(n)),n.replaceChildren(_("div",{class:"dhead"},_("h2",{id:t+"T"},e),_("button",{class:"icon-b",type:"button",...me("Close"),onclick:()=>n.close()},It("close")))),n}async showFiles(){let t=this.dialog("filesDlg","My files");t.open||t.showModal();let e=_("div",{class:"dbody"},_("p",{class:"muted"},"Loading\u2026"));t.append(e);let n=[];try{n=await Jl()}catch(o){e.replaceChildren(_("p",{class:"warnc"},o.message));return}let s=await tm(),r=n.map(o=>{let a=_("li",{class:"frow"}),c=()=>a.replaceChildren(_("div",{class:"fmeta"},_("b",{},o.name),_("span",{class:"muted small"},`${tc(o.size)} \xB7 ${new Date(o.added).toLocaleString()} \xB7 ${o.kind==="package"?"build package":o.kind}${o.capabilities.length?" ("+o.capabilities.join(", ")+")":""}`)),_("div",{class:"facts"},_("button",{class:"btn small primary",type:"button",onclick:async()=>{t.close();try{await this.open({name:o.name,bytes:await Kl(o.id)},{fileId:o.id})}catch(f){de(f.message,{kind:"error"})}}},"Open"),_("button",{class:"btn small",type:"button",onclick:()=>l()},"Rename"),_("button",{class:"btn small",type:"button",onclick:()=>h()},"Remove"))),l=()=>{let f=_("input",{type:"text",value:o.name,maxlength:"200","aria-label":"New name"});a.replaceChildren(_("form",{class:"frename",onsubmit:async d=>{d.preventDefault();let u=f.value.trim();u&&(await Qp(o.id,u),o.name=u),c()}},f,_("button",{class:"btn small primary",type:"submit"},"Save"),_("button",{class:"btn small",type:"button",onclick:c},"Keep the name"))),f.focus(),f.select()},h=()=>a.replaceChildren(_("span",{},`Remove ${o.name} from this browser?`),_("div",{class:"facts"},_("button",{class:"btn small primary",type:"button",onclick:async()=>{await ru(o.id),this.showFiles()}},"Remove"),_("button",{class:"btn small",type:"button",onclick:c},"Keep it")));return c(),a});e.replaceChildren(n.length?_("ul",{class:"flist"},r):_("div",{class:"empty"},_("p",{},"No files yet."),_("p",{class:"muted"},"Open a 3D file and it is kept here for next time.")),_("div",{class:"dfoot"},_("button",{class:"btn primary",type:"button",onclick:()=>{t.close(),this.input.click()}},It("open"),"Open a file"),this.ctx.builtIn?_("button",{class:"btn",type:"button",onclick:()=>location.reload()},`Back to ${this.ctx.builtIn.title}`):null,_("button",{class:"btn",type:"button",onclick:async()=>de(await em()?"The browser will try to keep these files when space runs low.":"The browser did not promise to keep them: it may clear stored files when space runs low.")},"Keep files when space is low")),_("p",{class:"muted small"},Ql,s?` This site uses ${tc(s.used)} of the ${tc(s.quota)} the browser allows it.`:""," The browser may still clear stored files, so keep your originals."))}async pickPrinter(){if(!this.printers)try{this.printers=(await(await fetch("printers.json",{cache:"no-cache"})).json()).printers||[]}catch{this.printers=[]}let t=this.dialog("printerDlg","Which printer?"),e=this.printer(),n=this.current?.res,s=async d=>{ou.set("viewer.printer",d),t.close(),await this.show(),this.sayFit(!0)},r=_("input",{type:"number",min:"10",max:"2000",step:"1",value:e?.bed?.[0]||"","aria-label":"Bed width in mm"}),o=_("input",{type:"number",min:"10",max:"2000",step:"1",value:e?.bed?.[1]||"","aria-label":"Bed depth in mm"}),a=_("input",{type:"number",min:"10",max:"2000",step:"1",value:e?.bed?.[2]||"","aria-label":"Build height in mm"}),c=_("select",{"aria-label":"Where 0, 0 is"},_("option",{value:"corner"},"Front-left corner"),_("option",{value:"centre"},"Centre of the bed")),l=_("div",{class:"pgroups"}),h=(d,u)=>_("ul",{class:"plist"},d.map(m=>_("li",{},_("button",{class:"btn"+(e?.name===m.name?" primary":""),type:"button",onclick:()=>s(m)},_("span",{},u&&m.name.startsWith(u+" ")?m.name.slice(u.length+1):m.name),_("span",{class:"muted small"},(m.bed_shape==="round"?`${Kt(m.bed[0],0)} round \xD7 ${Kt(m.bed[2],0)}`:m.bed.map(x=>Kt(x,0)).join(" \xD7 "))+" mm"))))),f=d=>{let u=d.toLowerCase().split(/\s+/).filter(Boolean);if(u.length){let x=this.printers.filter(p=>u.every(g=>p.name.toLowerCase().includes(g)));l.replaceChildren(x.length?h(x.slice(0,40)):_("p",{class:"muted"},"Not in the list. Give its size under Another size."));return}let m=new Map;for(let x of this.printers)m.set(x.brand,[...m.get(x.brand)||[],x]);l.replaceChildren(...[...m].map(([x,p])=>_("details",{open:e&&p.some(g=>g.name===e.name)?"":null},_("summary",{},_("span",{},x),_("span",{class:"muted small"},String(p.length))),h(p,x))))};f(""),t.append(_("div",{class:"dbody"},n?.printer?_("p",{class:"note"},`The file names its printer: ${n.printer.name}. The plates stay laid out for it; the size check uses the printer you pick.`):null,_("input",{type:"search",class:"pfind",placeholder:"Search printers","aria-label":"Search printers",autocomplete:"off",oninput:d=>f(d.target.value)}),_("form",{class:"pcustom",onsubmit:d=>{d.preventDefault();let u=[+r.value,+o.value].concat(a.value?[+a.value]:[]);if(!(u[0]>=10&&u[1]>=10)){de("Give the bed width and depth in millimetres.",{kind:"error"});return}s({name:`Custom ${u.map(m=>Kt(m,0)).join(" \xD7 ")} mm`,bed:u,bed_shape:"rectangular",origin:c.value})}},_("details",{},_("summary",{},"Another size"),_("div",{class:"prow"},_("label",{},"Width",r),_("label",{},"Depth",o),_("label",{},"Height",a),_("label",{},"Origin",c)),_("button",{class:"btn",type:"submit"},"Use this size"))),_("div",{class:"dfoot"},_("button",{class:"btn",type:"button",onclick:()=>{ou.set("viewer.printer",null),t.close(),this.show()}},"No printer")),l)),t.open||t.showModal()}renderCard(){let t=this.card,e=lt("#checksView");if(!t)return;let n=(o,a,c="")=>a&&a.length?[_("h2",{},o),_("ul",{class:c},a.map(l=>_("li",{},l)))]:null,s=t.package,r=s?.claims.records.some(o=>o.method==="physical_print_test"&&o.status==="pass");e.replaceChildren(_("div",{class:"wrap"},_("h1",{},"Imported file"),_("p",{class:"lead"},`${t.name}, ${tc(t.size)}. ${Ql}`),_("div",{class:"card ctl"},_("h3",{},"Printer"),_("p",{},t.printer?`${t.printer.name}: ${t.printer.bed.map(o=>Kt(o,0)).join(" \xD7 ")} mm (${t.printer.source==="slicer-file"?"named in the file":t.printer.source==="chosen"?"chosen":"from the package"})`:"Not known: pick one to see whether the model fits."),t.fit?_("p",{class:t.fit.easy?"okc":"warnc"},t.fit.text):null,t.fit?.lines.length?_("ul",{},t.fit.lines.map(o=>_("li",{},o))):null,_("button",{class:"btn small",type:"button",onclick:()=>this.pickPrinter()},It("printer"),t.printer?"Change printer":"Pick a printer")),t.unit?_("div",{class:"card ctl",id:"unitCard"},_("h3",{},"Unit"),_("p",{},`Now ${t.unit.size.map(o=>Kt(o,o<10?2:1)).join(" \xD7 ")} mm. This kind of file does not reliably say its unit, so pick another if the size is wrong.`),_("select",{"aria-label":"Unit of the file",onchange:o=>this.useUnit(o.target.value)},[["mm","Millimetres"],["cm","Centimetres"],["in","Inches"],["m","Metres"]].map(([o,a])=>_("option",{value:o,selected:o===t.unit.now?"":null},a)))):null,n("What was read",t.read),n("What was assumed",t.assumed),n("Warnings",t.warnings,"warnl"),n("Notes",t.notes),t.ignored.length?[_("h2",{},"Ignored (never opened)"),_("p",{class:"muted small"},t.ignored.slice(0,40).join(", ")+(t.ignored.length>40?` and ${t.ignored.length-40} more`:""))]:null,s?[_("h2",{},"Package"),_("dl",{class:"kv"},_("dt",{},"Title"),_("dd",{},s.title),_("dt",{},"Format"),_("dd",{},s.version),_("dt",{},"Made by"),_("dd",{},[s.generator.name,s.generator.version].filter(Boolean).join(" ")),_("dt",{},"Created"),_("dd",{},s.created),_("dt",{},"Licence"),_("dd",{},s.licence||"not stated"),_("dt",{},"Contains"),_("dd",{},s.capabilities.join(", "))),_("div",{class:"card"},_("h3",{},"Integrity fingerprint (not a signature)"),_("p",{class:"mono big"},s.fingerprint.short),_("p",{class:"muted small"},"Compare it with the one the author published beside the download. It shows the file was not damaged; it does not prove who made it."),_("button",{class:"btn small",type:"button",onclick:()=>navigator.clipboard?.writeText(s.fingerprint.full).then(()=>de("Full SHA-256 copied."),()=>de("Copying was not allowed by the browser.",{kind:"error"}))},It("copy"),"Copy full SHA-256")),_("h2",{},"What the author says was checked"),_("p",{class:"muted small"},"Self-reported by the package author. Not checked by this viewer."),s.claims.records.length?_("div",{class:"tablewrap"},_("table",{},_("thead",{},_("tr",{},_("th",{},"Status"),_("th",{},"Check"),_("th",{},"Summary"))),_("tbody",{},s.claims.records.slice(0,200).map(o=>_("tr",{},_("td",{},_("span",{class:"badge "+(o.status==="pass"?"pass":o.status==="fail"?"fail":"known")},o.status==="not_run"?"not run":o.status)),_("td",{},o.scope,_("div",{class:"muted small"},o.method.replace(/_/g," "))),_("td",{class:"muted small"},o.summary)))))):_("p",{},"No checks recorded."),n("Not verified (says the author)",s.claims.not_verified),r?null:_("p",{class:"note"},"CAD only: no physical print test recorded.")]:null,_("h2",{},"Not checked by this viewer"),_("p",{},"Fit, strength, and whether parts overlap. Print check, under Tools, looks for steep overhangs, thin walls and gaps in the surface. CAD only: nothing here was printed."),_("h2",{},"Slow, or something wrong?"),_("p",{},this.reportButton())))}};var ae=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],rs=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],fe=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Kn=i=>Math.hypot(i[0],i[1],i[2]),Js=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Sn=i=>{let t=Kn(i)||1;return[i[0]/t,i[1]/t,i[2]/t]},nc=i=>Math.cos(i*Math.PI/180),nm=i=>Math.acos(Math.max(-1,Math.min(1,i)))*180/Math.PI,Vb=nc(30),ho=nc(.5),Gb=nc(1),Wb=nc(30),Xb=24,$b=12,qb=4e3,sm=2e5,rm=4e3,au=.01,Yb=8,im=new WeakMap;function cu(i,t){let e=im.get(t);if(e)return e;let n=i.length/3,s=new Uint32Array(n+1),r=new Uint32Array(t.length);for(let a=0;a<t.length;a++)s[t[a]+1]++;for(let a=0;a<n;a++)s[a+1]+=s[a];let o=s.slice(0,n);for(let a=0;a<t.length;a++)r[o[t[a]]++]=a/3|0;return e={start:s,list:r},im.set(t,e),e}var lu=class{constructor(t,e,n){this.pos=t,this.idx=e,this.m=n,this.t=cu(t,e),this.pts=new Map,this.nrm=new Map}point(t){let e=this.pts.get(t);if(!e){let n=this.pos[t*3],s=this.pos[t*3+1],r=this.pos[t*3+2],o=this.m;e=[o[0]*n+o[4]*s+o[8]*r+o[12],o[1]*n+o[5]*s+o[9]*r+o[13],o[2]*n+o[6]*s+o[10]*r+o[14]],this.pts.set(t,e)}return e}tri(t){return[this.idx[t*3],this.idx[t*3+1],this.idx[t*3+2]]}normal(t){let e=this.nrm.get(t);if(!e){let[n,s,r]=this.tri(t).map(o=>this.point(o));e=Sn(Js(ae(s,n),ae(r,n))),this.nrm.set(t,e)}return e}has(t,e){let n=t*3;return this.idx[n]===e||this.idx[n+1]===e||this.idx[n+2]===e}across(t,e,n){let{start:s,list:r}=this.t;for(let o=s[e];o<s[e+1];o++)if(r[o]!==t&&this.has(r[o],n))return r[o];return-1}sharp(t,e){return e<0||fe(this.normal(t),this.normal(e))<Vb}sharpFrom(t){let{start:e,list:n}=this.t,s=new Set;for(let r=e[t];r<e[t+1];r++)for(let o of this.tri(n[r]))o!==t&&!s.has(o)&&this.sharp(n[r],this.across(n[r],t,o))&&s.add(o);return[...s]}},Zb=(i,t,e)=>{let n=e[0]-t[0],s=e[1]-t[1],r=n*n+s*s,o=r?Math.max(0,Math.min(1,((i[0]-t[0])*n+(i[1]-t[1])*s)/r)):0;return Math.hypot(i[0]-t[0]-o*n,i[1]-t[1]-o*s)},jb=(i,t,e)=>(t[0]-i[0])*(e[1]-i[1])-(t[1]-i[1])*(e[0]-i[0]);function om(i,t,e){let n=[t,e],s=new Set(n);for(let r=t,o=e;n.length<rm;){let a=Sn(ae(i.point(o),i.point(r))),c=-1,l=-.5;for(let h of i.sharpFrom(o))if(h!==r){let f=fe(a,Sn(ae(i.point(h),i.point(o))));f>l&&(l=f,c=h)}if(c<0)return null;if(c===t)return n;if(s.has(c))return null;n.push(c),s.add(c),r=o,o=c}return null}function am(i){if(i.length<Yb)return null;let t=[0,0,0],e=[0,0,0];for(let L of i)for(let I=0;I<3;I++)t[I]+=L[I]/i.length;for(let L=0;L<i.length;L++){let I=Js(ae(i[L],t),ae(i[(L+1)%i.length],t));for(let N=0;N<3;N++)e[N]+=I[N]}let n=Sn(e),s=Sn(Js(Math.abs(n[0])<.9?[1,0,0]:[0,1,0],n)),r=Js(n,s),o=0,a=0,c=0,l=0,h=0,f=0,d=0,u=0,m=i.map(L=>{let I=ae(L,t);return[fe(I,s),fe(I,r),fe(I,n)]}),x=m.length;for(let[L,I]of m){let N=L*L+I*I;o+=L*L,a+=L*I,c+=I*I,l+=L,h+=I,f+=N,d+=L*N,u+=I*N}let p=o-l*l/x,g=a-l*h/x,y=c-h*h/x,E=(d-l*f/x)/2,M=(u-h*f/x)/2,T=p*y-g*g;if(!(Math.abs(T)>1e-12*(p+y)**2))return null;let A=(E*y-M*g)/T,v=(p*M-g*E)/T,w=Math.sqrt(Math.max(0,(f-2*A*l-2*v*h)/x+A*A+v*v));return!(w>0)||m.some(([L,I,N])=>Math.abs(Math.hypot(L-A,I-v)-w)>au*w||Math.abs(N)>au*w)?null:{center:rs(rs(t,s,A),r,v),normal:n,r:w}}function Jb(i,t,e,n){let s=[],r=new Set,o=new Set(t),a=new Set,{start:c,list:l}=i.t;for(let d=0;d<t.length;d++)for(let u=c[t[d]];u<c[t[d]+1];u++){let m=l[u];i.has(m,t[(d+1)%t.length])&&Math.abs(fe(i.normal(m),e.normal))<.7&&!r.has(m)&&(r.add(m),s.push(m))}let h=null,f=Kn(ae(e.center,n))-.005;for(let d=0;d<s.length&&d<sm/10;d++){let u=i.tri(s[d]);for(let m=0;m<3;m++){let x=u[m],p=u[(m+1)%3],g=i.across(s[d],x,p);if(!i.sharp(s[d],g)){r.has(g)||(r.add(g),s.push(g));continue}if(o.has(x)&&o.has(p)||a.has(x))continue;let y=om(i,x,p),E=y&&am(y.map(M=>i.point(M)));for(let M of y||[x])a.add(M);E&&Math.abs(fe(E.normal,e.normal))>ho&&Math.abs(E.r-e.r)<au*e.r&&Kn(ae(E.center,n))<f&&(f=Kn(ae(E.center,n)),h={ring:y,circle:E})}}return h}function Kb(i,t){let e=i.normal(t),n=new Set([t]),s=[t],r=[];for(let l=0;l<s.length;l++){let h=s[l],f=i.tri(h);for(let d=0;d<3;d++){let u=f[d],m=f[(d+1)%3],x=i.across(h,u,m);if(!(x>=0&&n.has(x)))if(x>=0&&fe(e,i.normal(x))>=ho){if(n.size>=sm)return null;n.add(x),s.push(x)}else r.push([u,m,h,x])}}let o=0,a=0,c=r.map(([l])=>i.point(l));for(let[l,h,f,d]of r){let u=i.point(l),m=ae(i.point(h),u),x=Kn(m);if(o+=x,i.sharp(f,d)){a+=x;continue}let p=Sn(Js(e,m)),g=i.tri(d).find(M=>M!==l&&M!==h),y=1/0,E=-1/0;for(let M of c){let T=fe(ae(M,u),p);T<y&&(y=T),T>E&&(E=T)}Kn(Js(m,ae(i.point(g),u)))/(x||1)<.5*(E-y)&&(a+=x)}return a>=.8*o?{normal:e}:null}function Qb(i,t,e){let n=(s,r)=>{let o=Sn(ae(i.point(r),i.point(s)));for(let a=0,c=s;a<rm;a++){let l=i.sharpFrom(r).find(h=>h!==c&&fe(o,Sn(ae(i.point(h),i.point(r))))>Gb);if(l===void 0)break;c=r,r=l}return r};return[i.point(n(e,t)),i.point(n(t,e))]}function tM(i,t,e){let n=ae(t,i),s=ae(i,e.origin),r=fe(n,n),o=fe(n,e.dir),a=r-o*o,c=a>1e-12*r?(o*fe(s,e.dir)-fe(s,n))/a:0;return rs(i,n,Math.max(0,Math.min(1,c)))}function lm(i,t){let e=new lu(i.positions,i.index,i.matrix),n=t.reach??Xb,s=t.tap,r=new Map,o=x=>{let p=r.get(x);return p===void 0&&(p=t.project(e.point(x)),r.set(x,p)),p},a=x=>{let[p,g,y]=e.tri(x).map(o);return p&&g&&y?Math.sign(jb(p,g,y)):0},c=a(i.triangle),l=new Set([i.triangle]),h=[i.triangle],f=null,d=1/0,u=new Map;for(let x=0;x<h.length&&x<qb;x++){let p=h[x],g=e.tri(p);for(let y=0;y<3;y++){let E=g[y],M=g[(y+1)%3],T=o(E),A=o(M);if(!T||!A)continue;let v=Zb(s,T,A);if(v>n)continue;let w=e.across(p,E,M);if(e.sharp(p,w)){v<d&&(d=v,f=[E,M]);for(let[L,I]of[[E,T],[M,A]]){let N=Math.hypot(s[0]-I[0],s[1]-I[1]);N<=n&&u.set(L,N)}}w>=0&&!l.has(w)&&a(w)===c&&(l.add(w),h.push(w))}}if(f){let x=om(e,f[0],f[1]),p=x&&am(x.map(T=>e.point(T)));if(p){let T=0;for(let w=0;w<x.length;w++){let L=x[w],I=x[(w+1)%x.length],{start:N,list:k}=e.t,W=Sn(ae(e.point(L),p.center));for(let P=N[L];P<N[L+1];P++)if(e.has(k[P],I)){let G=e.normal(k[P]);Math.abs(fe(G,p.normal))<.7&&(T+=fe(G,W))}}let A=Math.abs(T)<x.length*.2?"circle":T<0?"hole":"round",v=A==="hole"&&Jb(e,x,p,t.ray.origin);return v&&(x=v.ring,p=v.circle),{kind:"circle",form:A,point:p.center,normal:p.normal,r:p.r,sides:x.length,ring:x.map(w=>e.point(w))}}let g=null,y=1/0;for(let[T,A]of u)if(A<y){let v=e.sharpFrom(T);(v.length!==2||fe(Sn(ae(e.point(T),e.point(v[0]))),Sn(ae(e.point(v[1]),e.point(T))))<Wb)&&(y=A,g=T)}if(g!=null)return{kind:"corner",point:e.point(g)};let[E,M]=d<=Math.min(n,$b)?Qb(e,f[0],f[1]):[];if(E)return{kind:"edge",point:tM(e.point(f[0]),e.point(f[1]),t.ray),a:E,b:M,dir:Sn(ae(M,E)),length:Kn(ae(M,E))}}let m=Kb(e,i.triangle);return m?{kind:"face",point:i.point,normal:m.normal}:{kind:"point",point:i.point}}var uo=i=>`${Math.abs(i)<.005?"0.00":i.toFixed(2)}\xA0mm`,eM={hole:"Hole",round:"Round edge",circle:"Circle"},nM={corner:"corner",edge:"edge",face:"face",point:"point"},co=i=>i.kind==="circle"?i.form==="hole"?"hole centre":"centre of the circle":nM[i.kind];function hu(i){if(i.kind==="circle"){let t=2*i.r*Math.cos(Math.PI/i.sides);return{text:`${eM[i.form]}, ${uo(2*i.r)} across`,note:i.sides<24&&i.sides%2===0?`Drawn with ${i.sides} straight sides: ${uo(t)} between flats.`:""}}return i.kind==="edge"?{text:`Edge, ${uo(i.length)} long`,note:""}:{text:{corner:"Corner",face:"Flat face"}[i.kind]||"Point",note:""}}function uu(i,t){let e=r=>({value:Kn(ae(t.point,i.point)),from:i.point,to:t.point,what:r}),n=null;if(i.kind==="face"&&t.kind==="face"){if(Math.abs(fe(i.normal,t.normal))<ho)return{angle:nm(fe(i.normal,t.normal)),text:`${(180-nm(fe(i.normal,t.normal))).toFixed(1)}\xB0`,note:"Angle between the two faces.",from:i.point,to:t.point};let o=fe(ae(t.point,i.point),i.normal);Math.abs(o)>.005&&(n={value:Math.abs(o),from:i.point,to:rs(i.point,i.normal,o),what:"Between the two faces, straight across."})}else if(i.kind==="face"||t.kind==="face"){let[r,o]=i.kind==="face"?[i,t]:[t,i],a=fe(ae(o.point,r.point),r.normal);Math.abs(a)>.005&&(n={value:Math.abs(a),from:o.point,to:rs(o.point,r.normal,-a),what:`From the ${co(o)} straight to the face.`})}else if(i.kind==="edge"||t.kind==="edge"){let[r,o]=i.kind==="edge"?[i,t]:[t,i];if(o.kind!=="edge"||Math.abs(fe(r.dir,o.dir))>=ho){let a=fe(ae(o.point,r.a),r.dir),c=rs(r.a,r.dir,a),l=Kn(ae(o.point,c));l>.005&&a>=-1e-6&&a<=r.length+1e-6&&(n={value:l,from:o.point,to:c,what:o.kind==="edge"?"Between the two edges, straight across.":`From the ${co(o)} straight to the edge.`})}}if(!n&&i.kind==="circle"&&t.kind==="circle"&&Math.abs(fe(i.normal,t.normal))>ho){let r=fe(ae(t.point,i.point),i.normal),o=rs(t.point,i.normal,-r),a=Kn(ae(o,i.point));Math.abs(r)>.005&&a>.005&&(n={value:a,from:i.point,to:o,what:`Between the two centres, seen along the holes. They end ${uo(Math.abs(r))} apart in depth.`})}n||(n=e(i.kind==="circle"&&t.kind==="circle"?"Between the two centres.":i.kind===t.kind?`Between the two ${co(i)}s.`:`From the ${co(i)} to the ${co(t)}.`));let s=ae(n.to,n.from).map(r=>Math.abs(r));return{...n,text:uo(n.value),note:n.what,axes:["X","Y","Z"].map((r,o)=>`${r} ${s[o].toFixed(2)}`)}}var iM=5,cm=112,sM="http://www.w3.org/2000/svg",Ks=(i,t)=>{let e=document.createElementNS(sM,i);for(let[n,s]of Object.entries(t))e.setAttribute(n,s);return e},du=_i()?"Tap":"Click",ic=class{constructor(t){this.ctx=t,this.on=!1,this.list=[],this.first=null,this.layer=_("div",{id:"measure",hidden:!0}),this.lines=Ks("svg",{"aria-hidden":"true"}),this.layer.append(this.lines),this.panel=_("div",{id:"mpanel",role:"region","aria-label":"Measure",hidden:!0}),lt("#stageWrap").append(this.layer,this.panel)}toggle(t=!this.on){t!==this.on&&(this.on=t,t?this.ctx.before():this.reset(),document.body.classList.toggle("measuring",t),this.layer.hidden=this.panel.hidden=!t,this.show(),this.ctx.changed())}reset(){this.list=[],this.first=null,this.ctx.stage.lens=null,this.lensEl?.remove(),this.lensEl=null,this.rebuild()}clear(){this.reset(),this.show()}back(){this.first?(this.first=null,this.rebuild(),this.show()):this.list.length?this.clear():this.toggle(!1)}at(t,e,n=!0){let s=this.ctx.stage,r=s.host.getBoundingClientRect(),o=this.ctx.view(),a=(f,d)=>{let u=o?.pickPoint({x:f/r.width*2-1,y:1-d/r.height*2});return u&&{hit:u,s:lm(u,{project:m=>s.project(m),tap:[t-r.left,e-r.top],ray:s.ray(t-r.left,e-r.top)})}},c=performance.now(),l=a(t-r.left,e-r.top),h=Math.min(8,Math.floor(150/(performance.now()-c+.1)));if(n&&(!l||l.s.kind==="point"||l.s.kind==="face"))for(let f=0;f<h;f++){let d=[0,4,2,6,1,5,3,7][f]*Math.PI/4,u=a(t-r.left+16*Math.cos(d),e-r.top+16*Math.sin(d));if(u&&(!l||u.hit.distance<l.hit.distance-.5)&&u.s.kind==="circle"){l=u;break}}return l&&{...l.s,plate:l.hit.plate}}tap(t,e){let n=this.at(t,e);if(!n){this.show(`Nothing there: ${du.toLowerCase()} on the model.`);return}if(this.key=this.ctx.view().poseKey,!this.first)this.first=n;else{if(Math.hypot(...n.point.map((s,r)=>s-this.first.point[r]))<1e-6)return;if(n.plate!==this.first.plate){this.first=n,this.rebuild(),this.show("Those are on two plates: measure on one plate.");return}this.list.push({a:this.first,b:n,res:uu(this.first,n)}),this.list=this.list.slice(-iM),this.first=null}this.rebuild(),this.show()}hover(t,e){let n=this.at(t,e,!1);return n&&n.kind!=="point"?hu(n).text:null}show(t=""){if(!this.on){this.panel.replaceChildren();return}let e=this.list[this.list.length-1],n=this.first&&hu(this.first),s=n?n.text:e?e.res.text:`${du} two points`,r=t||(n?[n.note,`${du} a second point.`].filter(Boolean).join(" "):e?e.res.note:"Corners, edges and round holes are found for you."),o=_("div",{class:"msay",role:"status"},_("b",{},s),_("span",{class:t?"warnc":"muted"},r),!n&&!t&&e?.res.axes?_("span",{class:"maxes"},e.res.axes.map(a=>_("span",{},a))):null);this.panel.replaceChildren(o,_("div",{class:"mbtns"},this.first||this.list.length?_("button",{class:"btn small",type:"button",onclick:()=>this.clear()},"Clear"):null,_("button",{class:"icon-b",type:"button",...me("Stop measuring","Esc"),onclick:()=>this.toggle(!1)},It("close"))))}rebuild(){for(let e of[...this.layer.children])e!==this.lines&&e!==this.lensEl&&e.remove();this.lines.replaceChildren(),this.marks=[];let t=[...this.list.flatMap(e=>[[e,"a"],[e,"b"]]),...this.first?[[this,"first"]]:[]];for(let[e,n]of t){let s=_("div",{class:"mpoint","data-kind":e[n].kind});this.layer.append(s),this.bindDrag(s,e,n);let r=e[n].ring?Ks("path",{class:"mring"}):e[n].kind==="edge"?Ks("path",{class:"mring"}):null;r&&this.lines.append(r),this.marks.push({e:s,m:e,k:n,ring:r})}for(let e of this.list)e.line=Ks("path",{class:"mline"}),this.lines.append(e.line),e.label=_("div",{class:"mlabel"},e.res.text),this.layer.append(e.label);this.ctx.stage.request()}draw(){if(!this.on)return;if((this.first||this.list.length)&&this.key!==this.ctx.view()?.poseKey){this.clear();return}let t=this.ctx.stage,e=a=>t.project(a),n=(a,c)=>{a.style.visibility=c?"":"hidden",c&&(a.style.transform=`translate(${c[0].toFixed(1)}px, ${c[1].toFixed(1)}px)`)},s=(a,c)=>{let l=a.map(e);return l.every(Boolean)?"M"+l.map(h=>`${h[0].toFixed(1)} ${h[1].toFixed(1)}`).join("L")+(c?"Z":""):""};for(let{e:a,m:c,k:l,ring:h}of this.marks||[])n(a,e(c[l].point)),h&&h.setAttribute("d",c[l].ring?s(c[l].ring,!0):s([c[l].a,c[l].b]));let r=t.host.clientWidth,o=t.host.clientHeight;for(let a of this.list){let c=e(a.res.from),l=e(a.res.to),h=e(a.a.point),f=e(a.b.point),d=(x,p)=>x&&p&&Math.hypot(x[0]-p[0],x[1]-p[1])>2?`M${x[0].toFixed(1)} ${x[1].toFixed(1)}L${p[0].toFixed(1)} ${p[1].toFixed(1)}`:"";a.line.setAttribute("d",c&&l?`M${c[0].toFixed(1)} ${c[1].toFixed(1)}L${l[0].toFixed(1)} ${l[1].toFixed(1)}`:""),a.tail||(a.tail=Ks("path",{class:"mtail"})),a.tail.isConnected||this.lines.append(a.tail);let u=[h,f].filter(Boolean),m=u.filter(x=>c&&l&&Math.min(Math.hypot(x[0]-c[0],x[1]-c[1]),Math.hypot(x[0]-l[0],x[1]-l[1]))>2);a.tail.setAttribute("d",m.map(x=>d(x,l)).join("")),n(a.label,c&&l?[Math.max(40,Math.min(r-40,(c[0]+l[0])/2)),Math.max(16,Math.min(o-16,(c[1]+l[1])/2))]:null)}}bindDrag(t,e,n){let s=null,r=null,o=0,a=!1,c=0,l=0,h=()=>{if(o=0,!r)return;let d=this.at(...r);if(d&&d.plate===e[n].plate){e[n]=d,e!==this&&(e.res=uu(e.a,e.b),e.label.textContent=e.res.text);let u=this.marks.find(x=>x.e===t),m=d.ring||d.kind==="edge";m&&!u.ring?(u.ring=Ks("path",{class:"mring"}),this.lines.append(u.ring)):!m&&u.ring&&(u.ring.remove(),u.ring=null),this.show()}this.ctx.stage.request()};t.addEventListener("pointerdown",d=>{d.preventDefault(),d.stopPropagation(),s=d.pointerId,t.setPointerCapture(s),a=!1,c=d.clientX,l=d.clientY}),t.addEventListener("pointermove",d=>{d.pointerId!==s||!a&&Math.hypot(d.clientX-c,d.clientY-l)<5||(a=!0,r=[d.clientX,d.clientY],d.pointerType!=="mouse"&&this.lens(d.clientX,d.clientY),o||(o=requestAnimationFrame(h)))});let f=d=>{d.pointerId===s&&(s=null,this.lens(null),!a&&d.type==="pointerup"&&this.tap(d.clientX,d.clientY))};t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f)}lens(t,e){let n=this.ctx.stage;if(t==null){n.lens=null,this.lensEl?.remove(),this.lensEl=null,n.request();return}let s=n.host.getBoundingClientRect(),r=t-s.left>s.width/2?8:s.width-cm-8;this.lensEl||(this.lensEl=_("div",{class:"mlens","aria-hidden":"true"}),this.layer.append(this.lensEl)),this.lensEl.style.transform=`translate(${r}px, 8px)`,n.lens={x:t-s.left,y:e-s.top,left:r,top:8,size:cm,zoom:3}}paint(t,e){if(!this.on)return;let n=getComputedStyle(this.panel),s=n.color,r=n.backgroundColor,o=a=>this.ctx.stage.project(a)?.map(c=>c*e);t.strokeStyle=s,t.lineWidth=2*e,t.font=`500 ${13*e}px ${n.fontFamily}`,t.textAlign="center",t.textBaseline="middle";for(let a of this.list){let c=o(a.res.from),l=o(a.res.to);if(!c||!l)continue;t.beginPath(),t.moveTo(...c),t.lineTo(...l),t.stroke();let h=(c[0]+l[0])/2,f=(c[1]+l[1])/2,d=t.measureText(a.res.text).width+12*e;t.fillStyle=r,t.fillRect(h-d/2,f-11*e,d,22*e),t.fillStyle=s,t.fillText(a.res.text,h,f)}}};var fo=45,xu=.8,um=4,rM=.5,oM=10,aM=1e6,_u=.3,lM=.05,cM=.5,dm=2e4,hM=i=>i*Math.PI/180,pu=class{constructor(t,e){let n=e.length/3,s=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let u=0;u<t.length;u++){let m=u%3;t[u]<s[m]&&(s[m]=t[u]),t[u]>r[m]&&(r[m]=t[u])}let o=s.map((u,m)=>1023/(3*(r[m]-u)||1)),a=u=>(u=(u|u<<16)&50331903,u=(u|u<<8)&50393103,u=(u|u<<4)&51130563,(u|u<<2)&153391689),c=new Uint32Array(n);for(let u=0;u<n;u++){let m=0;for(let x=0;x<3;x++)m|=a(Math.min(1023,Math.max(0,(t[e[u*3]*3+x]+t[e[u*3+1]*3+x]+t[e[u*3+2]*3+x]-3*s[x])*o[x]))|0)<<x;c[u]=m}let l=new Uint32Array(n),h=new Uint32Array(n);for(let u=0;u<n;u++)l[u]=u;for(let u=0;u<30;u+=10){let m=new Uint32Array(1025);for(let x=0;x<n;x++)m[(c[x]>>>u&1023)+1]++;for(let x=0;x<1024;x++)m[x+1]+=m[x];for(let x=0;x<n;x++)h[m[c[l[x]]>>>u&1023]++]=l[x];[l,h]=[h,l]}let f=1;for(;f*4<n;)f*=2;let d=new Float32Array(f*12);for(let u=f*2-1;u>0;u--){let m=u*6;for(let x=0;x<3;x++)d[m+x]=1/0,d[m+3+x]=-1/0;if(u>=f)for(let x=(u-f)*4,p=Math.min(n,x+4);x<p;x++)for(let g=0;g<3;g++)for(let y=0;y<3;y++){let E=t[e[l[x]*3+g]*3+y];E<d[m+y]&&(d[m+y]=E),E>d[m+3+y]&&(d[m+3+y]=E)}else for(let x=0;x<3;x++)d[m+x]=Math.min(d[2*m+x],d[2*m+6+x]),d[m+3+x]=Math.max(d[2*m+3+x],d[2*m+9+x])}Object.assign(this,{P:t,idx:e,n,order:l,leaves:f,box:d,stack:new Int32Array(64),t:0})}cast(t,e,n,s,r,o,a,c=-1){let{P:l,idx:h,n:f,order:d,leaves:u,box:m,stack:x}=this,p=1e-4,g=Math.min(t,t+s*a)-p,y=Math.max(t,t+s*a)+p,E=Math.min(e,e+r*a)-p,M=Math.max(e,e+r*a)+p,T=Math.min(n,n+o*a)-p,A=Math.max(n,n+o*a)+p,v=0,w=-1;for(x[v++]=1,this.t=a;v;){let L=x[--v],I=L*6;if(!(m[I]>y||m[I+3]<g||m[I+1]>M||m[I+4]<E||m[I+2]>A||m[I+5]<T)){if(L<u){x[v++]=2*L,x[v++]=2*L+1;continue}for(let N=(L-u)*4,k=Math.min(f,N+4);N<k;N++){let W=d[N];if(W===c)continue;let P=h[W*3]*3,G=h[W*3+1]*3,X=h[W*3+2]*3,V=l[G]-l[P],et=l[G+1]-l[P+1],q=l[G+2]-l[P+2],tt=l[X]-l[P],nt=l[X+1]-l[P+1],bt=l[X+2]-l[P+2],Ot=r*bt-o*nt,j=o*tt-s*bt,mt=s*nt-r*tt,vt=V*Ot+et*j+q*mt;if(Math.abs(vt)<1e-14)continue;let Ct=t-l[P],gt=e-l[P+1],Ft=n-l[P+2],ge=(Ct*Ot+gt*j+Ft*mt)/vt;if(ge<-1e-6||ge>1+1e-6)continue;let Pt=gt*q-Ft*et,ee=Ft*V-Ct*q,se=Ct*et-gt*V,$t=(s*Pt+r*ee+o*se)/vt;if($t<-1e-6||ge+$t>1+1e-6)continue;let Se=(tt*Pt+nt*ee+bt*se)/vt;Se>.001&&Se<this.t&&(this.t=Se,w=W)}}}return w}},mu=class{constructor(t){let e=t.positions,n=t.matrix,s=this.P=new Float32Array(e.length),r=this.idx=t.index;for(let a=0;a<e.length;a+=3)for(let c=0;c<3;c++)s[a+c]=n[c]*e[a]+n[4+c]*e[a+1]+n[8+c]*e[a+2];this.n=r.length/3,this.top=cu(e,r),this.results=new Map,this.nrm=[0,0,0];let o=0;for(let a=0;a<r.length;a+=3){let c=r[a]*3,l=r[a+1]*3,h=r[a+2]*3;o+=s[c]*(s[l+1]*s[h+2]-s[l+2]*s[h+1])-s[c+1]*(s[l]*s[h+2]-s[l+2]*s[h])+s[c+2]*(s[l]*s[h+1]-s[l+1]*s[h])}this.out=o<0?-1:1,this.lo=[1/0,1/0,1/0],this.hi=[-1/0,-1/0,-1/0];for(let a=0;a<s.length;a++){let c=a%3;s[a]<this.lo[c]&&(this.lo[c]=s[a]),s[a]>this.hi[c]&&(this.hi[c]=s[a])}}get tree(){return this.tree_||(this.tree_=new pu(this.P,this.idx))}face(t){let{P:e,idx:n,nrm:s}=this,r=n[t*3]*3,o=n[t*3+1]*3,a=n[t*3+2]*3,c=e[o]-e[r],l=e[o+1]-e[r+1],h=e[o+2]-e[r+2],f=e[a]-e[r],d=e[a+1]-e[r+1],u=e[a+2]-e[r+2],m=l*u-h*d,x=h*f-c*u,p=c*d-l*f,g=Math.sqrt(m*m+x*x+p*p),y=this.out/(g||1);return s[0]=m*y,s[1]=x*y,s[2]=p*y,g/2}zOf(t,e){return this.P[this.idx[t*3+e]*3+2]}high(t){return Math.max(this.zOf(t,0),this.zOf(t,1),this.zOf(t,2))}across(t,e,n){let{start:s,list:r}=this.top,o=this.idx;for(let a=s[e];a<s[e+1];a++){let c=r[a]*3;if(r[a]!==t&&(o[c]===n||o[c+1]===n||o[c+2]===n))return r[a]}return-1}*spots(t,e){let{P:n,idx:s}=this,r=s[t*3]*3,o=s[t*3+1]*3,a=s[t*3+2]*3;for(let c=0;c<e;c++)for(let l=0;l<e-c;l++)for(let h=0;h<(l<e-c-1?2:1);h++){let f=(c+(h?2:1)/3)/e,d=(l+(h?2:1)/3)/e,u=1-f-d;yield[n[r]*u+n[o]*f+n[a]*d,n[r+1]*u+n[o+1]*f+n[a+1]*d,n[r+2]*u+n[o+2]*f+n[a+2]*d]}}groups(t,e=null){let n=new Int32Array(this.n),s=Int32Array.from(t,(l,h)=>h),r=this.idx,o=[];t.forEach((l,h)=>{n[l]=h+1});let a=l=>{for(;s[l]!==l;)s[l]=s[s[l]],l=s[l];return l};t.forEach((l,h)=>{for(let f=0;f<3;f++){let d=r[l*3+f],u=r[l*3+(f+1)%3],m=this.across(l,d,u);m>=0&&n[m]?s[a(h)]=a(n[m]-1):o.push([h,d,u,m])}e&&n[e[h]]&&(s[a(h)]=a(n[e[h]]-1))});let c=new Map;t.forEach((l,h)=>{let f=a(h);c.has(f)||c.set(f,{tris:[],rim:[]}),c.get(f).tris.push(l)});for(let[l,h,f,d]of o)c.get(a(l)).rim.push([h,f,d]);return[...c.values()]}describe(t){let e=0,n=[0,0,0],s=[0,0,0],{P:r,idx:o}=this,a=(d,u)=>(r[o[d*3]*3+u]+r[o[d*3+1]*3+u]+r[o[d*3+2]*3+u])/3;for(let d of t.tris){let u=this.face(d);e+=u;for(let m=0;m<3;m++)n[m]+=a(d,m)*u,s[m]+=this.nrm[m]*u}for(let d=0;d<3;d++)n[d]/=e||1,s[d]/=e||1;let c=1/0,l=n,h=0,f=t.tris[0];for(let d of t.tris){let u=[a(d,0),a(d,1),a(d,2)],m=Math.hypot(u[0]-n[0],u[1]-n[1],u[2]-n[2]);m<c&&(c=m,l=u,f=d);for(let x=0;x<3;x++){let p=o[d*3+x]*3;h=Math.max(h,Math.hypot(r[p]-n[0],r[p+1]-n[1],r[p+2]-n[2]))}}if(Math.hypot(...s)<.3){this.face(f);for(let d=0;d<3;d++)s[d]=this.nrm[d]}return{tris:Uint32Array.from(t.tris),area:e,at:l,normal:s,r:h}}width(t,e){let n=0;for(let[s,r]of t.rim)n+=Math.hypot(this.P[s*3]-this.P[r*3],this.P[s*3+1]-this.P[r*3+1],this.P[s*3+2]-this.P[r*3+2]);return n?2*e/n:1/0}bridged(t,e){let{P:n,idx:s}=this,r=[];if(t.rim.length>2e4)return!1;for(let[f,d,u]of t.rim){let m=!1;if(u>=0){let x=[0,1,2].map(A=>s[u*3+A]).find(A=>A!==f&&A!==d),p=f*3,g=d*3,y=x*3,E=[n[g]-n[p],n[g+1]-n[p+1],n[g+2]-n[p+2]],M=[n[y]-n[p],n[y+1]-n[p+1],n[y+2]-n[p+2]],T=E[0]**2+E[1]**2+E[2]**2||1;m=M[2]-E[2]*(E[0]*M[0]+E[1]*M[1]+E[2]*M[2])/T<-.001||this.high(u)<=e+_u}r.push([n[f*3],n[f*3+1],n[d*3],n[d*3+1],m])}if(r.filter(f=>f[4]).length<2)return!1;let o=0,a=t.tris.map(f=>o+=this.face(f)),c=120,l=0,h=0;for(let f=0;f<c;f++){for(;h<a.length-1&&a[h]<(f+.5)/c*o;)h++;let d=(f+1)*.7548777%1,u=(f+1)*.5698403%1;d+u>1&&(d=1-d,u=1-u);let m=s[t.tris[h]*3]*3,x=s[t.tris[h]*3+1]*3,p=s[t.tris[h]*3+2]*3,g=n[m]+d*(n[x]-n[m])+u*(n[p]-n[m]),y=n[m+1]+d*(n[x+1]-n[m+1])+u*(n[p+1]-n[m+1]);for(let E=0;E<8;E++){let M=Math.cos(E*Math.PI/8+.001),T=Math.sin(E*Math.PI/8+.001),A=1/0,v=1/0,w=!1,L=!1;for(let[I,N,k,W,P]of r){let G=k-I,X=W-N,V=G*T-X*M;if(Math.abs(V)<1e-12)continue;let et=((g-I)*T-(y-N)*M)/V;if(et<0||et>1)continue;let q=((g-I)*X-(y-N)*G)/V;q>=0?q<A&&(A=q,w=P):-q<v&&(v=-q,L=P)}if(w&&L&&A+v<=oM){l++;break}}}return l>=.9*c}};function*hm(i,t,e,n){let s=-Math.sin(hM(Math.min(89,t+cM))),r=[],o=new Map,a=0;for(let h=0;h<i.n;h++){h%dm===0&&(yield);let f=i.face(h),d=i.nrm[2];if(d>=s||!f)continue;let u=i.high(h);if(d<-.99&&u<e+lM&&(a+=f),!(u<=e+_u)){{let m=0,x=0;for(let p of i.spots(h,f>100?8:f>4?3:1))x++,n(p,h)&&m++;if(m>=.95*x)continue;m&&o.set(h,1-m/x)}r.push(h)}}yield;let c=[],l=0;for(let h of i.groups(r)){let f=i.describe(h);for(let d of h.tris)o.has(d)&&(f.area-=i.face(d)*(1-o.get(d)));f.area<um||i.width(h,f.area)<rM||(yield,i.bridged(h,e)?l++:c.push(f))}return{areas:c,bridges:l,contact:a}}function*uM(i){let t=[],e=[],n=i.tree;yield;for(let s=0;s<i.n;s++){s%2e3===0&&(yield);let r=i.face(s),[o,a,c]=i.nrm;if(!r||Math.abs(c)>.7)continue;let l=0,h=0,f=-1;for(let d of i.spots(s,r<1?1:r<16?2:4)){h++;let u=n.cast(d[0],d[1],d[2],-o,-a,-c,xu-.02,s);u<0||(i.face(u),i.nrm[0]*o+i.nrm[1]*a+i.nrm[2]*c<-.9&&(l++,f=u))}l>=.5*h&&(t.push(s),e.push(f))}return yield,i.groups(t,e).map(s=>i.describe(s)).filter(s=>s.area>=um)}function*dM(i){let t=[];for(let e=0;e<i.n;e++){e%dm===0&&(yield);for(let n=0;n<3;n++){let s=i.idx[e*3+n],r=i.idx[e*3+(n+1)%3];s!==r&&i.across(e,s,r)<0&&t.push(s,r)}}return Uint32Array.from(t)}var gu=new WeakMap;function fm(){gu=new WeakMap}function fM(i){let t=gu.get(i.index);t||gu.set(i.index,t=new Map);let e=[0,1,2,4,5,6,8,9,10].map(n=>i.matrix[n].toFixed(6)).join();return t.has(e)||t.set(e,new mu(i)),t.get(e)}function*fu(i,t,e){return i.results.has(t)||i.results.set(t,yield*e()),i.results.get(t)}function*pm(i,{angle:t=fo}={}){let e={overhangs:[],thin:[],bridges:0,open:[],openCount:0,shared:0,contact:0,low:[],unchecked:0},n=[],s=new Map;for(let o of i){if(o.index.length/3>aM){e.unchecked++;continue}let a=fM(o),c=[o.matrix[12],o.matrix[13],o.matrix[14]];n.push({e:o,s:a,at:c,lo:a.lo.map((l,h)=>l+c[h]),hi:a.hi.map((l,h)=>l+c[h])}),s.set(o.plate,Math.min(s.get(o.plate)??1/0,a.lo[2]+c[2])),yield}let r=(o,a)=>a.map(c=>({...c,item:o.e.id,at:c.at.map((l,h)=>l+o.at[h])}));for(let o of n){let{s:a,at:c,e:l}=o,h=s.get(l.plate)-c[2],f=n.filter(p=>p!==o&&p.e.plate===l.plate&&p.lo[2]<o.hi[2]&&p.lo[0]<o.hi[0]&&p.hi[0]>o.lo[0]&&p.lo[1]<o.hi[1]&&p.hi[1]>o.lo[1]),d=(p,g,y,E)=>{let M=p.tree.cast(y[0]+g[0],y[1]+g[1],y[2]+g[2]+.05,0,0,-1,.35,E);return M>=0&&(p.face(M),p.nrm[2]>.1)},u=(p,g)=>d(a,[0,0,0],p,g),m=(p,g)=>u(p,g)||f.some(y=>d(y.s,c.map((E,M)=>E-y.at[M]),p,-1)),x=f.length?yield*hm(a,t,h,m):yield*fu(a,`u${t}|${h.toFixed(3)}`,()=>hm(a,t,h,u));if(e.overhangs.push(...r(o,x.areas)),e.bridges+=x.bridges,e.contact+=x.contact,x.contact<Math.min(20,.02*(o.hi[0]-o.lo[0])*(o.hi[1]-o.lo[1]))&&o.lo[2]<s.get(l.plate)+_u&&e.low.push(l.id),e.thin.push(...r(o,yield*fu(a,"thin",()=>uM(a)))),l.open!==0){let p=yield*fu(a,"open",()=>dM(a));p.length&&(e.open.push({item:l.id,edges:p,at:[...a.P.subarray(p[0]*3,p[0]*3+3)].map((g,y)=>g+c[y])}),e.openCount+=p.length/2)}e.shared+=l.over||0}for(let o of["overhangs","thin"])e[o].sort((a,c)=>c.area-a.area);return e}function mm(i){let t=Math.hypot(...i),[e,n,s]=i.map(l=>l/t),r=-s;if(r>1-1e-12)return[1,0,0,0,1,0,0,0,1];if(r<-1+1e-12)return[1,0,0,0,-1,0,0,0,-1];let o=-n,a=e,c=1/(1+r);return[r+o*o*c,o*a*c,-a,o*a*c,r+a*a*c,o,a,-o,r]}var pM=12,mM=_i()?"Tap":"Click",Fi=(i,t,e=t+"s")=>`${i.toLocaleString("en")} ${i===1?t:e}`,yu=i=>`${Math.round(i).toLocaleString("en")}\xA0mm\xB2`,sc=class{constructor(t){this.ctx=t,this.on=this.turning=!1,this.angle=fo,this.marks=[],this.run=0,this.at={},this.label=_("div",{class:"mlabel",id:"clabel",hidden:!0}),this.rows=_("div",{class:"crows"}),this.panel=_("div",{id:"cpanel",role:"region","aria-label":"Print check",hidden:!0}),lt("#stageWrap").append(this.label,this.panel)}toggle(t=!this.on){t!==this.on&&(this.on=t,this.turning=!1,document.body.classList.toggle("checking",t),this.panel.hidden=!t,t?(this.ctx.before(),this.build(),this.start(!0)):(this.run++,this.res=null,this.clear(),fm(),this.panel.replaceChildren()),this.ctx.changed())}back(){this.turning?this.setTurning(!1):this.toggle(!1)}build(){let t=0;this.panel.replaceChildren(_("div",{class:"chead"},_("b",{},"Print check"),_("button",{class:"icon-b",type:"button",...me("Close Print check","Esc"),onclick:()=>this.toggle(!1)},It("close"))),this.rows,this.foot=_("div",{class:"cfoot"}),_("details",{},_("summary",{},"Angle, and what is not checked"),Zs({label:"Mark undersides leaning over",min:30,max:70,step:5,value:this.angle,unit:"\xB0",oninput:e=>{this.angle=e,clearTimeout(t),t=setTimeout(()=>this.on&&this.start(),150)}}),_("p",{class:"muted small"},"0\xB0 is upright, 90\xB0 is a flat ceiling. Most printers manage 45\xB0. Bridges up to 10 mm held on both sides, and tops of small holes, are not marked. Not checked: strength, warping, supports already in the file, very small details. Your slicer has the last word."))),this.setTurning(!1)}async start(t=!1){let e=++this.run,n=this.ctx.view();if(this.key=n.poseKey,this.at={},this.label.hidden=!0,this.area=null,(t||!this.res)&&this.rows.replaceChildren(_("p",{role:"status"},"Looking at the model\u2026")),await n.ready,e!==this.run)return;let s=n.solids(),r=pm(s,{angle:this.angle});for(;;){let o=performance.now(),a;do a=r.next();while(!a.done&&performance.now()-o<pM);if(a.done){this.res=a.value;break}if(await new Promise(c=>setTimeout(c)),e!==this.run)return}this.items=new Map(s.map(o=>[o.id,o])),this.box=s.reduce((o,a)=>o.union(a.box),new Mn),this.paint(),this.show(),t&&this.makeRoom()}clear(){for(let t of this.marks)t.removeFromParent(),t.geometry.deleteAttribute("position"),t.geometry.dispose(),t.material.dispose();this.marks=[],this.label.hidden=!0,this.area=null,this.ctx.stage.request()}paint(){this.clear();let t=(e,n,s,r)=>{let o=new we;o.setAttribute("position",e.mesh.geometry.attributes.position),o.setIndex(new He(s,1)),o.boundingSphere=e.mesh.geometry.boundingSphere;let a=new n(o,r);a.matrixAutoUpdate=!1,a.matrix.copy(e.mesh.matrix),a.matrixWorldNeedsUpdate=!0,r.clippingPlanes=e.mesh.material.clippingPlanes,e.mesh.parent.add(a),this.marks.push(a)};for(let[e,n]of[[this.res.overhangs,ce("overhang",16747039)],[this.res.thin,ce("thin",14243801)]]){let s=new Map;for(let r of e)s.set(r.item,[...s.get(r.item)||[],r.tris]);for(let[r,o]of s){let a=this.items.get(r),c=a.index,l=new Uint32Array(o.reduce((d,u)=>d+u.length,0)*3),h=0;for(let d of o)for(let u of d)l[h++]=c[u*3],l[h++]=c[u*3+1],l[h++]=c[u*3+2];let f=new Nt(n);t(a,Ee,l,new Ln({color:f,emissive:f,emissiveIntensity:.55,roughness:.8,flatShading:!0,side:$e}))}}for(let e of this.res.open){let n=this.items.get(e.item),s=ce("open",16731469);t(n,Pn,e.edges,new un({color:s,depthTest:!1,transparent:!0})),t(n,Rr,e.edges,new Ds({color:s,size:6,sizeAttenuation:!1,depthTest:!1,transparent:!0}))}this.ctx.stage.request()}show(){let t=this.res,e=[],n=[],s=(c,l,h,f)=>e.push(_("button",{class:"crow",type:"button","data-kind":c,onclick:()=>this.next(c,f)},_("span",{class:"sw k-"+c}),_("span",{class:"ct"},_("b",{},l),_("span",{class:"muted small"},h)),_("span",{class:"cn"},f.length>1&&c in this.at?`${this.at[c]+1} / ${f.length}`:""),It("next"))),r=c=>yu(c.reduce((l,h)=>l+h.area,0));t.overhangs.length?s("overhang",Fi(t.overhangs.length,"steep overhang"),`May need support: ${r(t.overhangs)}`,t.overhangs):n.push(`no overhangs over ${this.angle}\xB0`),t.thin.length?s("thin",Fi(t.thin.length,"thin wall"),`Under ${xu} mm: may not print`,t.thin):n.push("no thin walls"),t.openCount?s("open",Fi(t.openCount,"open edge"),"The surface is not closed",t.open):n.push("the surface is closed"),t.shared&&e.push(_("p",{},`${Fi(t.shared,"edge")} shared by more than two faces: shapes touch or overlap there.`)),t.low.length?e.push(_("p",{class:"warnc"},this.items.size>1?`${Fi(t.low.length,"object")} barely touch${t.low.length===1?"es":""} the bed.`:"It barely touches the bed.")):t.contact&&n.push(`${yu(t.contact)} on the bed`),t.bridges&&n.push(`${Fi(t.bridges,"short bridge")} left unmarked`),t.unchecked&&e.push(_("p",{class:"warnc"},`${this.items.size>1?Fi(t.unchecked,"object")+" with":"This model has"} over 1 million triangles: too large to check here.`));let o=t.unchecked<this.items.size,a=n.join(", ");this.rows.replaceChildren(...e,o?_("p",{class:"cgood",role:"status"},It("check"),_("span",{},a[0].toUpperCase()+a.slice(1)+".")):_("span"))}setTurning(t){this.turning=t,document.body.classList.toggle("turning",t);let e=this.ctx.turn;this.rows.hidden=t,this.foot.replaceChildren(...t?[_("p",{role:"status"},`${mM} the side that should lie on the bed.`),_("button",{class:"btn small",type:"button",onclick:()=>this.setTurning(!1)},"Cancel")]:e.can()?[_("button",{class:"btn small",type:"button",onclick:()=>this.setTurning(!0)},It("refresh"),"Turn the model"),e.on()?_("button",{class:"btn small",type:"button",onclick:()=>e.undo()},"As in the file"):null].filter(Boolean):[])}tap(t){let e=this.ctx.view().pickPoint(t);if(e){if(this.turning){let n=e.positions,s=e.matrix,r=[0,1,2].map(a=>{let c=e.index[e.triangle*3+a]*3;return new O(n[c],n[c+1],n[c+2]).applyMatrix4(this.m4||(this.m4=new oe().fromArray(s)))});this.m4=null;let o=r[1].sub(r[0]).cross(r[2].sub(r[0]));if(o.lengthSq()===0)return;o.dot(new O(...this.ctx.stage.ray(...this.px(t)).dir))>0&&o.negate(),this.ctx.turn.by(o.normalize().toArray());return}if(this.res){for(let[n,s]of[["overhang",this.res.overhangs],["thin",this.res.thin]]){let r=s.findIndex(o=>this.items.get(o.item)?.index===e.index&&this.sameSpot(o,e)&&o.tris.includes(e.triangle));if(r>=0){this.at[n]=r,this.name(n,s[r],r,s.length),this.show();return}}this.area=null,this.label.hidden=!0}}}px(t){let e=this.ctx.stage.host;return[(t.x+1)/2*e.clientWidth,(1-t.y)/2*e.clientHeight]}sameSpot(t,e){let n=this.items.get(t.item).matrix;return[12,13,14].every(s=>Math.abs(n[s]-e.matrix[s])<.001)}name(t,e,n,s){this.area=e,this.label.textContent=t==="open"?Fi(e.edges.length/2,"open edge"):`${s>1?`${n+1} of ${s}: `:""}${yu(e.area)}`,this.label.hidden=!1,this.ctx.stage.request()}next(t,e){let n=this.at[t]=((this.at[t]??-1)+1)%e.length,s=e[n];this.show(),this.name(t,s,n,e.length),this.panel.querySelector(`[data-kind=${t}]`)?.focus({preventScroll:!0});let r=this.ctx.stage,o=r.view(),a=this.box.getCenter(new O),c=this.box.getSize(new O).length(),l=s.normal||[0,0,0],h=this.items.get(s.item).box.getCenter(new O),f=Math.hypot(l[0],l[1])>.3?l:[s.at[0]-h.x,s.at[1]-h.y],d=Math.hypot(f[0],f[1])>.02*c?Math.atan2(f[0],-f[1])*180/Math.PI:o.az,u=t==="overhang"||t==="open"&&s.at[2]<a.z?-28:25;this.lookAt({target:s.at,az:d,el:u},Math.max((s.r||0)*1.4,Math.min(c*.25,this.items.get(s.item).box.getSize(new O).length()*.45)))}lookAt(t,e,n=.45){let s=this.ctx.stage,r=s.host.clientHeight,o=s.host.clientWidth,a=this.panel.getBoundingClientRect().top-s.host.getBoundingClientRect().top,l=o>700?r:Math.max(120,a),h=Math.tan(s.camera.fov*Math.PI/360),f=e/h*Math.max(r/l,r/o),d=t.az*Math.PI/180,u=t.el*Math.PI/180,m=[-Math.sin(d)*Math.sin(u),Math.cos(d)*Math.sin(u),Math.cos(u)],x=(1-l/r)*f*h,p=this.ctx.view();"autoCam"in p&&(p.autoCam=!1),s.setView({az:t.az,el:t.el,dist:f,target:t.target.map((g,y)=>g-m[y]*x)},n)}makeRoom(){this.ctx.stage.host.clientWidth>700||this.lookAt({...this.ctx.stage.view(),target:this.box.getCenter(new O).toArray()},this.box.getSize(new O).length()*.5)}draw(){if(!this.on)return;if(this.key!==this.ctx.view()?.poseKey){this.res=null,this.clear(),this.start();return}if(!this.area)return;let t=this.ctx.stage.project(this.area.at),e=this.ctx.stage.host;this.label.style.visibility=t?"":"hidden",t&&(this.label.style.transform=`translate(${Math.max(50,Math.min(e.clientWidth-50,t[0])).toFixed(1)}px, ${Math.max(16,t[1]-26).toFixed(1)}px)`)}};var C={stage:null,index:null,base:"",mode:null,view:null,data:{},asmUI:null,plUI:null,playing:!1,printing:!1,speed:1,selInst:null,pkg:null,plate:"all",options:{},mem:null,builtIn:null,impUI:null,t0:performance.now(),marks:{}},Xt=i=>i==="assembly"||i==="disassembly",Mu=i=>{i in C.marks||(C.marks[i]=Math.round(performance.now()-C.t0))},oc=new URLSearchParams(location.search).has("embed");async function gM(){document.body.classList.toggle("embed",oc);try{C.stage=new Rl(lt("#stage"))}catch(s){if(!/webgl/i.test(s.message))throw s;console.warn(s.message),yM();return}C.impUI=new ec({install:bM,opened:xM,hasView:()=>!!C.view,showEmpty:vu,about:()=>mi("checks"),stage:()=>C.stage,get builtIn(){return C.builtIn}}),C.impUI.mount(),Ol(),Ui("Loading\u2026");let i=new URLSearchParams(location.search),t=i.get("file"),e=i.get("sample");if(e){rc();let s=(await bm()).find(r=>r.id===e);s?await Su(s):vu(),oc&&C.mem&&(C.stage.showcase(),window.parent!==window&&_M());return}if(t){rc();try{let r=(await Jl()).find(a=>a.id===t);if(!r)throw new Error("Saved file not found in this browser.");let o=await Kl(t);await C.impUI.open({name:r.name,bytes:o},{fileId:t,fresh:i.has("new")});return}catch(s){Ui(`Could not open saved file: ${s.message}`,{error:!0,retry:()=>{location.href=lt("#btnHome").href}});return}}let n=await Xu();if(!n){vu(),rc();return}C.builtIn={title:n.idx.title},C.base=n.base,C.index=n.idx,ku(n.idx.build),document.title=n.idx.title+": assembly viewer",lt("#title").textContent=n.idx.title,lt("#subtitle").textContent=n.idx.printer?`for ${n.idx.printer.replace(/_/g," ").toUpperCase()}`:"",Mu("index"),wm(n.idx),rc(),Mm(),window.addEventListener("hashchange",()=>{!C.mem&&location.hash.slice(1)!==C.lastHash&&_m()}),await _m(!0)}function xM(i){!C.builtIn&&!oc&&history.replaceState(null,"",location.pathname+(i?"?"+i:"")+location.hash)}function _M(){let i=C.stage,t=[...Jt().asm.objs.values()].map(o=>o.mesh),e=t[0].position.clone(),n=Math.max(1,Math.ceil(t.reduce((o,a)=>o+a.geometry.attributes.position.count,0)/3e3)),s=[];i.scene.traverse(o=>{o.type==="GridHelper"&&s.push(o)});let r=o=>{let a=1,c=1,l=0,h=0;i.camera.updateMatrixWorld();for(let f of t){let d=f.geometry.attributes.position;for(let u=0;u<d.count;u+=n){e.fromBufferAttribute(d,u).applyMatrix4(f.matrixWorld).project(i.camera);let m=(e.x+1)/2,x=(1-e.y)/2;a=Math.min(a,m),l=Math.max(l,m),c=Math.min(c,x),h=Math.max(h,x)}}window.parent.postMessage({vywr:o?"ready":"at",at:[a,c,l,h]},location.origin)};window.addEventListener("message",o=>{if(o.source!==window.parent||o.origin!==location.origin||!Array.isArray(o.data?.turn))return;let[a,c]=o.data.turn.map(Number);if(!(!Number.isFinite(a)||!Number.isFinite(c))){i.turn(a,c);for(let l of s)l.visible=i.view().el>0;r()}}),new ResizeObserver(()=>requestAnimationFrame(()=>r())).observe(lt("#stage")),requestAnimationFrame(()=>r(!0))}async function bm(){try{let i=await fetch("samples/samples.json",{cache:"no-cache"});return i.ok?(await i.json()).samples:[]}catch{return[]}}async function Su(i){try{let t=await fetch(`samples/${i.id}.3mf`);if(!t.ok)throw new Error(`HTTP ${t.status}`);await C.impUI.open({name:i.title,bytes:await t.blob()},{keep:!1,link:"sample="+i.id})}catch(t){Ui(`${i.title} did not load: ${t.message}`,{error:!0,retry:()=>Su(i)})}}function vu(){document.body.dataset.view="empty",lt("#title").textContent="Viewer";let i=lt("#loading");i.hidden=!1,i.classList.remove("error");let t=_("div",{class:"tries",hidden:!0},_("p",{class:"muted small"},"No file at hand? Try one of these."));bm().then(e=>{e.length&&(t.append(_("div",{class:"shapes"},e.map(n=>_("button",{class:"btn",type:"button",onclick:()=>Su(n)},_("img",{src:`samples/${n.id}.webp`,alt:"",width:"640",height:"480"}),_("span",{},n.title))))),t.hidden=!1)}),i.replaceChildren(_("div",{class:"empty dropzone"},_("h1",{},_i()?"Open a 3D file":"Drop a 3D file here"),_("p",{},"3MF, STL, STEP, IGES, OBJ, PLY, GLB, AMF, FreeCAD and more, or a zip of them"),_("button",{class:"btn primary",type:"button",onclick:()=>lt("#btnOpen").click()},"Choose a file"),_("p",{class:"muted small"},"The file is read on this device. Nothing is uploaded."),t))}function yM(){document.body.dataset.view="empty",lt("#title").textContent="Viewer";let i=lt("#loading");i.hidden=!1,i.replaceChildren(_("div",{class:"empty"},_("h1",{},"Open a 3D file"),_("p",{},"3MF, STL, STEP, IGES, OBJ, PLY, GLB, AMF, FreeCAD and more, read on this device. Nothing is uploaded."),_("p",{},"This browser is not drawing 3D at the moment. Turn on graphics (hardware) acceleration in its settings, or open this page in another browser."),_("button",{class:"btn",type:"button",onclick:()=>location.reload()},"Try again")))}var gm=!1;function Mm(){if(gm)return;gm=!0,C.stage.onFrame=EM;let i=()=>Xt(C.view)?Jt()?.asm:C.view==="plates"?Jt()?.plv:null,t=()=>Xt(C.view)?C.asmUI?.syncTools():C.plUI?.tools?.sync();C.measure=new ic({stage:C.stage,view:i,changed:t,before:()=>{C.check.toggle(!1),C.playing=C.printing=!1,jn("play",!1),Yn(),qs(!1);let s=Jt()?.asm;Xt(C.view)&&s&&(s.select(C.selInst=null),s.opts.explode>0&&(s.setOption("explode",0),de("Explode is off while you measure.")),C.asmUI.update(!0))}});let e=async s=>{C.check.toggle(!1),await C.impUI.turn(s),C.check.toggle(!0)};C.check=new sc({stage:C.stage,view:i,changed:t,turn:{can:()=>C.impUI.canTurn(),on:()=>!!C.impUI.current?.turn,by:s=>e(mm(s)),undo:()=>e(null)},before:()=>{C.measure.toggle(!1),C.playing=C.printing=!1,jn("play",!1),Yn(),qs(!1);let s=Jt()?.asm;Xt(C.view)&&s?(s.select(C.selInst=null),s.opts.explode>0&&s.setOption("explode",0),C.asmUI.update(!0)):(Jt().plv.setLayerMM(null),C.plUI.sync())}}),C.stage.onRender=()=>{TM(),C.measure.draw(),C.check.draw(),wp(C.stage.view())},Sp(Sm),vp(),C.stage.onUserCamera=()=>{let s=Jt()?.asm;s&&s.autoCam&&Xt(C.view)&&(s.autoCam=!1,C.asmUI?.syncTools())},oc||(AM(),_i()&&vM());let n=0;new ResizeObserver(()=>{clearTimeout(n),n=setTimeout(()=>{let s=Jt()?.asm;s?.tl&&(s.refreshCams(),Xt(C.view)&&s.autoCam&&s.applyCamera())},120)}).observe(lt("#stage")),window.addEventListener("keydown",CM)}function Sm(i,t){let e=Jt()?.asm;Xt(C.view)&&e&&(e.autoCam=!1,C.asmUI?.syncTools(),C.mem&&e.fit({az:i,el:t}))||C.stage.setView({...C.stage.view(),az:i,el:t},.45)}function vM(){try{if(localStorage.getItem("viewer.hinted"))return;localStorage.setItem("viewer.hinted","1")}catch{return}de("Drag to turn, pinch to zoom.",{ms:4e3})}function wm(i){let t=Object.keys(i.modes);lt("#modeSeg").replaceChildren(...t.map(n=>_("button",{"data-mode":n,role:"radio","aria-checked":"false",title:i.modes[n].label,onclick:()=>Qs(n,C.view)},i.modes[n].short||i.modes[n].label))),lt("#variant").hidden=t.length<2}var xm=!1;function rc(){if(!xm){xm=!0;for(let i of yn("button[data-view]"))i.addEventListener("click",()=>mi(i.dataset.view));lt("#btnHelp").addEventListener("click",()=>lt("#help").showModal()),lt("#btnSteps").addEventListener("click",()=>Zn(!document.body.classList.contains("drawer-open"))),lt("#scrim").addEventListener("click",()=>Zn(!1))}}async function bM(i,t){C.measure?.toggle(!1),C.check?.toggle(!1),C.check&&C.info!==t&&(C.check.angle=fo),C.info=t;for(let s of Object.values(C.data))s.asm?.setActive(!1),s.plv?.setActive(!1),s.asm?.dispose(),s.plv?.dispose();Vu(),fp(),C.stage.resetSpeed(),C.asmUI=null,Mm(),C.data={},C.mode=null,C.view=null,C.selInst=null,C.options={},C.pkg=null,C.plate="all",C.mem=i,C.index=i.index,C.base="mem",Gu(i.meshes,"mem/mem/plates.vpk.gz"),document.title=`${i.index.title}: opened file`,lt("#title").textContent=i.index.title;let e=C.impUI.printer()||i.card.printer;lt("#subtitle").replaceChildren(_("button",{class:"linkb",type:"button",...me(e?"Change the printer":"Pick a printer to check the bed fit"),onclick:()=>C.impUI.pickPrinter()},e?`for ${e.name}`:"printer not known: pick one")),wm(i.index);let n=(s,r)=>yn(`button[data-view=${s}]`).forEach(o=>{let a=o.querySelector("span");(a||o).textContent=r});n("assembly",i.man?.model?"Model":"Assembly"),n("checks","File"),yn("button[data-view=plates]").forEach(s=>{s.hidden=!i.plates.packages.length||!i.plates.bed[0]&&i.plates.packages[0].plates.length<2}),document.body.classList.toggle("model",!!i.man?.model),document.body.classList.toggle("lone",!!i.man?.model&&(i.plates.packages[0]?.plates.length??0)<2&&(!e||e.source==="chosen")),lt("#loading").hidden=!0,await Qs("A",i.man?"assembly":"checks",{first:!1}),i.card.warnings.length&&de(`${i.card.warnings.length} warning${i.card.warnings.length>1?"s":""} about this file: see the File tab.`,{action:{label:"Show",run:()=>mi("checks")}})}var Jt=()=>C.data[C.mode];async function _m(i){let t=new URLSearchParams(location.hash.slice(1)),e=Object.keys(C.index.modes),n=e.includes(t.get("m"))?t.get("m"):C.mode||e[0],s=["assembly","disassembly","plates","checks"].includes(t.get("v"))?t.get("v"):C.view||"assembly";C.pkg=t.get("pk")||C.pkg;let r={};for(let a of(t.get("o")||"").split(",")){let c=/^([a-z][a-z0-9_]*)\.([01])$/.exec(a);c&&(r[c[1]]=c[2]==="1")}let o=JSON.stringify(r)!==JSON.stringify(C.options);C.options=r,o&&Jt()?.asm?.tl&&Jt().asm.setOption("options",C.options),C.plate=t.get("pl")?t.get("pl")==="all"?"all":+t.get("pl")||"all":C.plate,await Qs(n,s,{step:t.get("s"),first:i}),MM(t)}function MM(i){let t=Jt()?.asm;if(!t||!Xt(C.view))return;(i.has("hide")||i.has("fade"))&&t.restoreVis(i);for(let[n,s]of[["xr","xray"],["gh","ghost"],["ed","edges"]])i.has(n)&&t.setOption(s,i.get(n)==="1");let e=(i.get("cam")||"").split(",").map(Number);e.length===6&&e.every(Number.isFinite)&&(t.autoCam=!1,C.stage.setView({az:e[0],el:e[1],dist:e[2],target:e.slice(3)},0),C.asmUI?.syncTools())}var bu=i=>`viewer.vis.${C.index.project}.${i}`;function Em(i,t){try{let e=t.vis.serialize();e?sessionStorage.setItem(bu(i),e):sessionStorage.removeItem(bu(i))}catch{}}async function Tm(i){if(C.data[i]?.ready)return C.data[i];C.data[i]||(C.data[i]={});let t=C.data[i];t.ready=t.ready||(async()=>{let e=C.base+"/"+C.index.modes[i].dir,n=C.index.modes[i],[s,r]=C.mem?[C.mem.man,C.mem.plates]:await Promise.all([n.manifest?er(C.base+"/"+n.manifest):null,er(C.base+"/"+n.plates)]);if(!r||n.manifest&&!s)throw new Error(`the data for ${n.label} is missing (run tools/build_viewer.py)`);if(t.man=s,t.plates=r,t.dir=e,s){t.asm=new Dl(C.stage,s,e),t.asm.opts.options=C.options;try{let a=sessionStorage.getItem(bu(i));a&&t.asm.vis.restore(a,s.instances.map(c=>c.id))}catch{}t.asm.onVis=()=>{Em(i,t.asm),C.mode===i&&Jt()?.asm===t.asm&&Xt(C.view)&&C.asmUI?.visChanged()};let o=t.asm.load((a,c)=>{C.mode===i&&oo(a/c,`Loading parts ${a} / ${c}`)});t.first=o.first,t.all=o.all,t.all.then(()=>{C.mode===i&&oo(null),Mu("all_"+i)}).catch(a=>SM(a,i))}return t.plv=new Nl(C.stage,r,s,e),t})();try{return await t.ready}catch(e){throw delete C.data[i],e}}function SM(i,t){console.error(i),de(`Some parts did not load: ${i.message}`,{kind:"error",action:{label:"Try again",run:()=>{delete C.data[t],C.mode=null,Qs(t,C.view)}}})}async function Qs(i,t=C.view||"assembly",{step:e=null,first:n=!1}={}){if(C.mode!==i){C.playing=C.printing=!1,!C.data[i]?.man&&!C.data[i]?.plates&&Ui(`Loading ${C.index.modes[i].label}\u2026`);let r;try{r=await Tm(i)}catch(c){Ui(`Could not load ${C.index.modes[i].label}: ${c.message}`,{error:!0,retry:()=>Qs(i,t,{step:e})});return}let o=Jt();o?.asm?.vis.any&&(o.asm.vis.reset(),Em(C.mode,o.asm),de(`Hidden and faded parts were reset for ${C.index.modes[i].label}.`));let a=o?.asm&&Xt(C.view)?o.asm.step?.id:null;o&&(o.asm?.setActive(!1),o.plv?.setActive(!1)),C.mode=i,yn("#modeSeg button").forEach(c=>c.setAttribute("aria-checked",String(c.dataset.mode===i))),C.view=null,yn("button[data-view=disassembly]").forEach(c=>{c.hidden=!r.man?.disassembly}),e=e||a,r.asm&&(r.asm.opts={...r.asm.opts,...o?.asm?{xray:o.asm.opts.xray,ghost:o.asm.opts.ghost,edges:o.asm.opts.edges,vars:o.asm.opts.vars}:{}},r.asm.opts.options!==C.options&&r.asm.tl?r.asm.setOption("options",C.options):r.asm.opts.options=C.options,await(r.first||Promise.resolve()),Mu("first_step")),Ui(null),n&&setTimeout(wM,1500)}if(t==="disassembly"&&!Jt().man?.disassembly&&(t="assembly"),!Jt().man&&t!=="plates"&&t!=="checks"&&(t="plates"),t==="plates"&&!Jt().plates.packages.length&&(t=Jt().man?"assembly":"checks"),await mi(t,!0),e&&Xt(C.view)){let r=Jt().asm,o=r.tl.steps.findIndex(a=>a.id===e);o>=0&&(r.seekStep(o),r.applyCamera(),C.asmUI.update(!0))}}function wM(){for(let i of Object.keys(C.index.modes))i!==C.mode&&Tm(i).catch(()=>{})}async function mi(i,t){if(!t&&C.view===i)return;let e=Jt();C.measure?.toggle(!1),C.check?.toggle(!1),C.view=i,C.playing=C.printing=!1,Yn(),Zn(!1),qs(!1),document.body.dataset.view=i,yn("button[data-view]").forEach(n=>n.setAttribute("aria-selected",String(n.dataset.view===i))),Xt(i)&&e.asm&&(e.asm.seq!==i&&(C.selInst=null),e.asm.setSequence(i)),e.asm?.setActive(Xt(i)),e.plv.setActive(i==="plates"),lt("#checksView").hidden=i!=="checks",lt("#labels").replaceChildren(),Xt(i)||lt("#vishud")?.replaceChildren(),Xt(i)?(C.asmUI=new Wl(ym(),e.asm,e.man),C.asmUI.mount(),e.asm.apply(),e.asm.applyCamera()):i==="plates"?(C.plUI=new Xl(ym(),e.plv,e.plates,e.man),e.plates.packages.some(n=>n.id===C.pkg)||(C.pkg=(e.plates.packages.find(n=>n.id===e.plates.default)||e.plates.packages[0]).id),C.plUI.mount(),e.platesLoad=e.platesLoad||e.plv.loadMeshes((n,s)=>{C.view==="plates"&&oo(n/s,`Loading plates ${n} / ${s}`)}),e.platesLoad.then(()=>oo(null)).catch(n=>de("Plates did not load: "+n.message,{kind:"error",action:{label:"Try again",run:()=>{e.platesLoad=null,mi("plates",!0)}}})),await Am()):(C.mem?C.impUI.renderCard():Rp(e.man,e.plates,C.index),lt("#left").replaceChildren(),lt("#right").replaceChildren(),ss(),Ys([])),ac()}async function Am(){let i=Jt();C.plate!=="all"&&!i.plates.packages.find(e=>e.id===C.pkg)?.plates[C.plate-1]&&(C.plate="all"),C.plUI.buildLeft(),i.plv.setLayerMM(null);let t=await i.plv.show(C.pkg,C.plate);C.stage.setView(t,C.platesShown?.4:0),C.platesShown=!0,C.plUI.buildRight(),C.plUI.sync(),ac()}async function Cm(){if(Xt(C.view)&&!C.asmUI.single){if(!Jt().plates.packages.length){de("Print check needs the parts as they are printed, and this file has no plates.");return}await mi("plates")}C.check.toggle()}function ym(){return{S:C,lookFrom:Sm,setView:mi,pickPrinter:()=>C.impUI.pickPrinter(),stage:C.stage,index:C.index,writeHash:ac,togglePlay:Rm,screenshot:Im,measure:C.measure,check:C.check,startCheck:Cm,hasPlates:()=>!!Jt().plates.packages.length,showPlates:Am,copyLink:RM,stepOfPart:i=>Jt().asm?.stepOfPart(i)??-1,gotoAssemblyPart:async(i,t)=>{await mi("assembly");let e=Jt().asm;e.seekStep(t,"end"),C.selInst=[...e.tl.steps[t].targets].find(n=>e.instById.get(n).part===i)||null,e.select(C.selInst),C.asmUI.update(!0)}}}function ac(){let i=new URLSearchParams({v:C.view,m:C.mode}),t=Jt()?.asm;Xt(C.view)&&t?.step&&i.set("s",t.step.id),C.view==="plates"&&(i.set("pk",C.pkg),i.set("pl",C.plate));let e=Jt()?.man;if(e?.options?.length){let n=e.options.filter(s=>typeof C.options[s.id]=="boolean"&&C.options[s.id]!==!!s.default);n.length&&i.set("o",n.map(s=>`${s.id}.${C.options[s.id]?1:0}`).join(","))}C.lastHash=i.toString(),location.hash.slice(1)!==C.lastHash&&history.replaceState(null,"","#"+C.lastHash)}function EM(i){let t=Jt();if(!t)return!1;let e=Xt(C.view)&&t.asm?t.asm.tick(i):!1;if(Xt(C.view)&&C.playing&&t.asm){let n=t.asm;return n.setT(n.T+i*C.speed),n.T>=n.total-1e-6&&(C.playing=!1,jn("play",!1)),C.asmUI.update(!1),C.playing||e}if(e)return!0;if(C.view==="plates"&&C.printing){let n=t.plv,s=(n.layerMM??0)+i*Math.max(2,n.maxZ/14)*C.speed;return s>=n.maxZ&&(s=n.maxZ,C.printing=!1),n.setLayerMM(s),C.plUI.sync(),C.printing}return!1}function Rm(){let i=Jt();if(C.view==="plates")C.printing=!C.printing,C.printing&&(i.plv.layerMM==null||i.plv.layerMM>=i.plv.maxZ)&&i.plv.setLayerMM(0),C.plUI.sync();else if(Xt(C.view)){let t=i.asm;!C.playing&&t.T>=t.total-.001&&t.seekStep(0),C.playing=!C.playing,C.playing&&(t.autoCam=!0,C.asmUI.syncTools()),jn("play",C.playing)}C.stage.request()}function TM(){let i=lt("#labels"),t=Jt()?.asm,e=Xt(C.view)&&t?t.screenLabels():[];for(;i.children.length>e.length;)i.lastChild.remove();e.forEach((n,s)=>{let r=i.children[s];r||(r=_("div",{class:"callout"},_("span")),i.append(r)),r.className="callout "+n.kind+(n.active?" active":""),r.firstChild.textContent!==n.text&&(r.firstChild.textContent=n.text),r.style.transform=`translate(${n.x.toFixed(1)}px, ${n.y.toFixed(1)}px)`})}function AM(){let i=lt("#stage"),t=null,e=!1,n=null,s=o=>{let a=i.getBoundingClientRect();return{x:(o.clientX-a.left)/a.width*2-1,y:-((o.clientY-a.top)/a.height*2-1)}},r=null;i.addEventListener("pointerdown",o=>{t={x:o.clientX,y:o.clientY,button:o.button},Yn(),C.asmUI?.vis.closeMenu()}),i.addEventListener("pointerup",o=>{if(!t||Math.hypot(o.clientX-t.x,o.clientY-t.y)>5){t=null;return}let a=t.button;t=null;let c=Jt();if(a===2){if(Xt(C.view)&&o.pointerType==="mouse"){let l=c.asm.pick(s(o),{through:!0});l&&C.asmUI.vis.openMenu(l,o.clientX,o.clientY)}return}if(a===0){if(C.measure.on){C.measure.tap(o.clientX,o.clientY);return}if(C.check.on){C.check.tap(s(o));return}if(Xt(C.view)){let l=c.asm.pick(s(o),{through:o.altKey}),h=performance.now();if(l&&r&&r.id===l&&h-r.t<380&&Math.hypot(o.clientX-r.x,o.clientY-r.y)<14){r=null,C.selInst=l,c.asm.select(l),C.asmUI.update(!0),c.asm.focus(l),C.asmUI.syncTools();return}if(!l&&!C.selInst&&r&&!r.id&&h-r.t<380&&Math.hypot(o.clientX-r.x,o.clientY-r.y)<24){r=null,c.asm.fit(),C.asmUI.syncTools();return}r={id:l,t:h,x:o.clientX,y:o.clientY},C.selInst=l,c.asm.select(C.selInst),C.asmUI.update(!0)}else if(C.view==="plates"){let l=c.plv.pick(s(o));l?C.plUI.select(l):(c.plv.select(null),C.plUI.buildRight())}}}),i.addEventListener("contextmenu",o=>o.preventDefault()),i.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(n=o,!(e||t)&&(e=!0,requestAnimationFrame(()=>{e=!1;let a=lt("#tip"),c=Jt(),l=null;if(C.measure.on)l=C.measure.hover(n.clientX,n.clientY);else if(Xt(C.view)&&c?.asm){let h=c.asm.pick(s(n));if(h){let f=c.asm.instById.get(h),d=c.man.parts[f.part],u=f.label||d?.title||f.part;l=u+(d?.kind==="hardware"&&!/\bbought\b/i.test(u)?" (bought part)":"")}}else if(C.view==="plates"&&c?.plv){let h=c.plv.pick(s(n));c.plv.highlight(h),h&&(l=`${h.part.title||h.it.part}, ${h.it.name}`)}if(l){let h=i.getBoundingClientRect();a.hidden=!1,a.textContent=l,a.style.left=Math.min(h.width-240,n.clientX-h.left+14)+"px",a.style.top=n.clientY-h.top+16+"px"}else a.hidden=!0})))}),i.addEventListener("pointerleave",()=>{lt("#tip").hidden=!0})}var vm=i=>i instanceof Element&&i.matches("input[type=text], input[type=search], textarea, [contenteditable=true]");function CM(i){if((i.metaKey||i.ctrlKey)&&!i.altKey&&!i.shiftKey&&i.key.toLowerCase()==="o"){i.preventDefault(),lt("#btnOpen").click();return}if((i.metaKey||i.ctrlKey)&&!i.altKey&&!vm(i.target)&&!lt("#help").open&&Xt(C.view)&&C.asmUI){let s=i.key.toLowerCase();if(s==="z"||s==="y"&&i.ctrlKey){i.preventDefault(),s==="y"||i.shiftKey?C.asmUI.vis.redo():C.asmUI.vis.undo();return}}if(vm(i.target)||i.metaKey||i.ctrlKey||i.altKey||lt("#help").open)return;let t=i.key.toLowerCase(),e=Jt();if(!e)return;let n=i.target instanceof Element&&i.target.matches("button, select, input, [role=slider]");if(t===" "&&!n)i.preventDefault(),Rm();else if(t==="arrowright"&&Xt(C.view)&&!i.target.matches("input, select"))C.asmUI.stepBy(1);else if(t==="arrowleft"&&Xt(C.view)&&!i.target.matches("input, select"))C.asmUI.stepBy(-1);else if(/^[1-4]$/.test(t)){let s=yn("nav.tabs [data-view]").filter(r=>!r.hidden)[+t-1];s&&(e.man||s.dataset.view!=="assembly")&&mi(s.dataset.view)}else/^[a-d]$/.test(t)&&C.index.modes[t.toUpperCase()]?Qs(t.toUpperCase(),C.view):t==="x"&&Xt(C.view)?(e.asm.setOption("xray",!e.asm.opts.xray),C.asmUI.syncTools()):t==="g"&&Xt(C.view)?(e.asm.setOption("ghost",!e.asm.opts.ghost),C.asmUI.syncTools()):t==="e"&&Xt(C.view)?(e.asm.setOption("explode",e.asm.opts.explode>0?0:1),C.asmUI.syncTools()):t==="h"&&Xt(C.view)?i.shiftKey?C.asmUI.vis.showAll():C.asmUI.vis.toggleKey("hide"):t==="t"&&Xt(C.view)?C.asmUI.vis.toggleKey("fade"):t==="i"&&Xt(C.view)?C.asmUI.vis.isolate():t==="z"&&Xt(C.view)?C.asmUI.vis.focus():t==="f"&&Xt(C.view)?(e.asm.fit(),C.asmUI.syncTools()):t==="s"?Im():t==="m"&&(Xt(C.view)||C.view==="plates")?C.measure.toggle():t==="p"&&(Xt(C.view)||C.view==="plates")?Cm():t==="escape"?(lt(".popover")?Yn():C.measure.on?C.measure.back():C.check.on?C.check.back():Xt(C.view)&&C.selInst&&C.asmUI.vis.deselect(),Zn(!1)):i.key==="?"&&lt("#help").showModal()}async function RM(){let i=Jt()?.asm;if(!i||!Xt(C.view))ac();else{let n=new URLSearchParams(C.lastHash||"");for(let r of["hide","fade"])n.delete(r);for(let[r,o]of new URLSearchParams(i.vis.serialize()))n.set(r,o);n.set("xr",i.opts.xray?"1":"0"),n.set("gh",i.opts.ghost?"1":"0"),n.set("ed",i.opts.edges?"1":"0");let s=C.stage.view();n.set("cam",[s.az,s.el,s.dist,...s.target].map(r=>+r.toFixed(1)).join(",")),C.lastHash=C.lastHash||"",history.replaceState(null,"","#"+n.toString()),C.lastHash=n.toString()}let t=location.href,e=new URLSearchParams(location.search).has("file");try{await navigator.clipboard.writeText(t),de(e?"Link copied. It opens only in this browser: your file was never uploaded.":"Link copied")}catch{de("The link is in the address bar: copy it from there.")}}function Im(){let i=C.stage.snapshot(C.measure.on?(n,s)=>C.measure.paint(n,s):null),t=Jt()?.asm,e=_("a",{href:i,download:`${C.index.project}-${C.mode}-${C.view}${Xt(C.view)&&t?.step?"-"+t.step.id:""}.png`});document.body.append(e),e.click(),e.remove(),de("Picture saved")}window.__viewer=C;gM().catch(i=>{console.error(i),Ui("Something went wrong: "+i.message,{error:!0,retry:()=>location.reload()})});
