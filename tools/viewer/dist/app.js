var ft=(n,t=document)=>t.querySelector(n),xn=(n,t=document)=>[...t.querySelectorAll(n)];function x(n,t,...e){let i=document.createElement(n);for(let[s,r]of Object.entries(t||{}))r===!1||r==null||(s==="class"?i.className=r:s.startsWith("on")&&typeof r=="function"?i.addEventListener(s.slice(2),r):s==="style"&&typeof r=="object"?Object.assign(i.style,r):i.setAttribute(s,r===!0?"":r));for(let s of e.flat(1/0))s!=null&&s!==!1&&i.append(s.nodeType?s:document.createTextNode(String(s)));return i}var Jt=(n,t=1)=>n==null||Number.isNaN(+n)?"\u2013":Number(n).toFixed(t);function Dt(n){let t=mu[n]||mu.dot,e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true"),e.classList.add("ic");for(let i of am(t))e.append(i);return e}var om="http://www.w3.org/2000/svg",Ql=new Map;function am(n){if(!Ql.has(n)){let t=[];for(let e of n.matchAll(/<(path|circle|rect)\s([^>]*?)\/>/g))t.push([e[1],[...e[2].matchAll(/([a-z-]+)="([^"]*)"/g)].map(i=>[i[1],i[2]])]);Ql.set(n,t)}return Ql.get(n).map(([t,e])=>{let i=document.createElementNS(om,t);for(let[s,r]of e)i.setAttribute(s,r);return i})}var Wt=n=>`<path d="${n}"/>`,mu={play:'<path d="M7 5l12 7-12 7z" class="fill"/>',pause:'<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" class="fill"/>',prev:Wt("M18 6l-8 6 8 6M6 6v12"),next:Wt("M6 6l8 6-8 6M18 6v12"),camera:Wt("M4 8h3l2-2h6l2 2h3v11H4z")+'<circle cx="12" cy="13" r="3.5"/>',auto:Wt("M12 3v3M12 18v3M3 12h3M18 12h3")+'<circle cx="12" cy="12" r="5"/>',iso:Wt("M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5"),top:'<rect x="5" y="5" width="14" height="14" rx="2"/>'+Wt("M5 12h14"),front:'<rect x="4" y="7" width="16" height="10" rx="2"/>',side:Wt("M8 4v16M8 4l8 4v8l-8 4"),xray:'<circle cx="12" cy="12" r="8"/>'+Wt("M12 4a8 8 0 0 1 0 16z"),ghost:Wt("M6 20V11a6 6 0 0 1 12 0v9l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5z")+'<circle cx="10" cy="11" r=".8" class="fill"/><circle cx="14" cy="11" r=".8" class="fill"/>',edges:Wt("M4 8l8-4 8 4v8l-8 4-8-4z"),explode:Wt("M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"),section:Wt("M4 20L20 4")+'<rect x="4" y="4" width="16" height="16" rx="2"/>',measure:Wt("M3 16L16 3l5 5L8 21zM7 12l2 2M10 9l3 3M13 6l2 2"),shot:Wt("M4 8h3l2-2h6l2 2h3v11H4z")+'<circle cx="12" cy="13" r="3.5"/>',help:'<circle cx="12" cy="12" r="9"/>'+Wt("M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17h.01"),list:Wt("M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"),info:'<circle cx="12" cy="12" r="9"/>'+Wt("M12 11v6M12 7.5h.01"),drill:Wt("M4 4h9v5H4zM13 6h3l4 1-4 1h-3M8.5 9v4M7 13h3l-1.5 7z"),check:Wt("M5 12.5l4.5 4.5L19 7"),warn:Wt("M12 4l9 16H3zM12 10v4M12 17h.01"),close:Wt("M6 6l12 12M18 6L6 18"),layers:Wt("M12 4l9 5-9 5-9-5zM3 14l9 5 9-5"),box:Wt("M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10"),dot:'<circle cx="12" cy="12" r="3" class="fill"/>',plus:Wt("M12 5v14M5 12h14"),refresh:Wt("M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"),eye:Wt("M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z")+'<circle cx="12" cy="12" r="3"/>',eyefade:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" stroke-dasharray="3 2.5"/><circle cx="12" cy="12" r="3" stroke-dasharray="2 2"/>',eyeoff:Wt("M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z")+Wt("M4 4l16 16"),isolate:'<rect x="3.5" y="3.5" width="17" height="17" stroke-dasharray="3 3"/><rect x="9" y="9" width="6" height="6"/>',focus:Wt("M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5")+'<circle cx="12" cy="12" r="2"/>',undo:Wt("M9 5L4 10l5 5M4 10h9a6 6 0 0 1 0 10h-2"),redo:Wt("M15 5l5 5-5 5M20 10h-9a6 6 0 0 0 0 10h2"),nextstep:'<rect x="4.5" y="4.5" width="15" height="15" stroke-dasharray="3 3"/>'+Wt("M8.5 12h7M12.5 9l3 3-3 3"),link:Wt("M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"),down:Wt("M6 9l6 6 6-6"),labels:Wt("M4 6h4M4 12h4M4 18h4M11 6h9M11 12h9M11 18h9"),more:'<circle cx="5" cy="12" r="1.6" class="fill"/><circle cx="12" cy="12" r="1.6" class="fill"/><circle cx="19" cy="12" r="1.6" class="fill"/>',open:Wt("M3 7h7l2 2h9v10H3zM12 17v-6M9 14l3-3 3 3"),files:Wt("M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"),printer:Wt("M7 9V3h10v6M5 9h14v7H5zM8 14h8v7H8z"),copy:'<rect x="8" y="8" width="12" height="12"/>'+Wt("M4 16V4h12")};var lm=new TextDecoder;function cm(n,t){let e=new DataView(n.buffer,n.byteOffset,n.byteLength),i=e.getUint32(t,!0),s=t+4,r=e.getUint16(s,!0),o=lm.decode(n.subarray(s+2,s+2+r));s+=2+r;let a=e.getUint32(s,!0),c=e.getUint32(s+4,!0),l=e.getUint32(s+8,!0),h=e.getUint32(s+12,!0);s+=16;let f=[0,1,2,3,4,5].map(y=>e.getFloat32(s+y*4,!0));s+=24;let d=new Uint16Array(n.slice(s,s+a*6).buffer);s+=a*6;let u=h&1?2:4,m=h&1?Uint16Array:Uint32Array,_=new m(n.slice(s,s+c*3*u).buffer);s+=c*3*u;let p=new m(n.slice(s,s+l*2*u).buffer),g=new Float32Array(a*3);for(let y=0;y<3;y++){let T=f[y],S=(f[y+3]-f[y])/65535;for(let E=y;E<d.length;E+=3)g[E]=T+d[E]*S}return{mesh:{id:o,positions:g,indices:_,edges:p,bbox:f,nv:a,nf:c,ne:l},next:t+4+i}}function hm(n){let t=String.fromCharCode(n[0],n[1],n[2],n[3]);if(t!=="VPK1")throw new Error("not a VPK1 mesh pack (magic "+JSON.stringify(t)+")")}async function gu(n,t){let e=new Uint8Array(65536),i=0,s=0,r=-1,o=0;for await(let a of n){if(i+a.length>e.length){let c=i-s,l=new Uint8Array(Math.max(e.length*2,c+a.length));l.set(e.subarray(s,i)),e=l,i=c,s=0}for(e.set(a,i),i+=a.length,r<0&&i-s>=8&&(hm(e.subarray(s)),r=new DataView(e.buffer).getUint32(s+4,!0),s+=8);r>=0&&o<r&&i-s>=4;){let c=new DataView(e.buffer).getUint32(s,!0);if(i-s<4+c)break;let{mesh:l,next:h}=cm(e.subarray(0,i),s);s=h,t(l,o++,r)}}if(r<0||o!==r)throw new Error(`mesh pack ended early (${o} of ${r} records)`);return r}var ho=new URLSearchParams(typeof location<"u"?location.search:"");function um(n,t=typeof location<"u"?location:null){if(!n||!t)return null;let e;try{e=new URL(n,t.href)}catch{return null}return e.protocol!=="http:"&&e.protocol!=="https:"?null:e.origin===t.origin||["localhost","127.0.0.1","[::1]"].includes(t.hostname)?e.href:null}var uo=null;function xu(n){uo=n?"viewer-"+n:null}async function yu(n){if(uo&&typeof caches<"u")try{let t=await caches.open(uo),e=await t.match(n);if(e)return e;let i=await fetch(n);return i.ok&&(t.put(n,i.clone()).catch(()=>{}),dm()),i}catch{}return fetch(n)}var _u=!1;function dm(){_u||(_u=!0,caches.keys().then(n=>n.filter(t=>t.startsWith("viewer-")&&t!==uo).forEach(t=>caches.delete(t))).catch(()=>{}))}async function*vu(n){let t=n.getReader(),e=await t.read();if(e.done)return;if(!(e.value[0]===31&&e.value[1]===139))for(yield e.value;;){let{value:o,done:a}=await t.read();if(a)return;yield o}if(typeof DecompressionStream>"u")throw new Error("this browser cannot unpack gzip (needs Chrome 80+, Firefox 113+ or Safari 16.4+)");let r=new ReadableStream({start(o){o.enqueue(e.value)},async pull(o){let{value:a,done:c}=await t.read();c?o.close():o.enqueue(a)}}).pipeThrough(new DecompressionStream("gzip")).getReader();for(;;){let{value:o,done:a}=await r.read();if(a)return;yield o}}async function fm(n){let t=[],e=0;for await(let r of vu(n))t.push(r),e+=r.length;let i=new Uint8Array(e),s=0;for(let r of t)i.set(r,s),s+=r.length;return i}async function Js(n,{cache:t=!1}={}){for(let e of[n+".gz",n])try{let i=t?await yu(e):await fetch(e,{cache:"no-cache"});if(!i.ok)continue;let s=e.endsWith(".gz")?await fm(i.body):new Uint8Array(await i.arrayBuffer());return JSON.parse(new TextDecoder().decode(s))}catch{}return null}var Ks=new Map,is=new Map,Bi=new Map;function bu(n){Ks.set(n.id,n);for(let t of is.get(n.id)||[])t(n);is.delete(n.id)}function Mu(){Ks.clear(),is.clear(),Bi.clear()}function Su(n,t=null){for(let e of n)bu(e);t&&Bi.set(t,Promise.resolve(n.length))}function Qs(n){return Ks.has(n)?Promise.resolve(Ks.get(n)):new Promise(t=>{is.has(n)||is.set(n,[]),is.get(n).push(t)})}var wu=n=>Ks.has(n);function fo(n,t){return Bi.has(n)?t&&Bi.get(n).then(e=>t(null,e-1,e)).catch(()=>{}):Bi.set(n,(async()=>{let e=await yu(n);if(!e.ok)throw new Error(`${n.split("/").slice(-2).join("/")}: HTTP ${e.status}`);return gu(vu(e.body),(i,s,r)=>{bu(i),t&&t(i,s,r)})})().catch(e=>{throw Bi.delete(n),e})),Bi.get(n)}async function Eu(){let n=[];if(ho.get("data")){let t=um(ho.get("data"));t?n.push(t):console.warn("?data= ignored: only this site's own data can be opened by link")}if(ho.get("project")&&n.push(`../../projects/${ho.get("project")}/exports/viewer`),!n.length){try{let t=await fetch("./projects.json",{cache:"no-cache"});if(t.ok){let e=await t.json();if(e.bundled&&e.base)n.push(e.base);else return null}}catch{}n.length||n.push("./data")}for(let t of n){let e=t.replace(/\/$/,""),i=await Js(e+"/index.json");if(i)return{base:e,idx:i}}try{let t=await(await fetch("../../projects/")).text();for(let e of t.matchAll(/href="([^"/.][^"/]*)\/?"/g)){let i=`../../projects/${decodeURIComponent(e[1])}/exports/viewer`,s=await Js(i+"/index.json");if(s)return{base:i,idx:s}}}catch{}return null}var Sn=Object.freeze({compressedInput:104857600,entries:500,looseEntries:5e3,entryBytes:52428800,sessionBytes:157286400,expansionRatio:100,expansionFloor:1048576,comment:65536,pathLength:255,nesting:2,jsonBytes:5242880,jsonDepth:64,jsonKeys:25e4,string:2e3,triangles:2e6,vertices:3e6,renderedTriangles:5e6,componentInstances:2e3,componentDepth:16,xmlDepth:64,xmlAttributes:64,xmlText:1048576,xmlComment:65536,coordinate:1e6,workerIdleMs:1e4,workerCeilingMs:45e3,progressEveryMs:100,cadInput:41943040,cadBodies:2e3,longCeilingMs:3e5});function Tu(n){let t=n.slice(n.lastIndexOf("/")+1),e=t.lastIndexOf(".");return e>0?t.slice(e+1).toLowerCase():""}function Au(n,t=Sn.string){return typeof n!="string"?"":n.replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,"").slice(0,t)}var tc=Object.freeze([{kind:"3mf",ext:["3mf"],label:"3MF model"},{kind:"stl",ext:["stl"],label:"STL mesh"},{kind:"step",ext:["step","stp","stpz"],label:"STEP CAD model"},{kind:"iges",ext:["iges","igs"],label:"IGES CAD model"},{kind:"brep",ext:["brep","brp"],label:"BREP CAD model"},{kind:"fcstd",ext:["fcstd"],label:"FreeCAD model"},{kind:"obj",ext:["obj"],label:"OBJ mesh"},{kind:"ply",ext:["ply"],label:"PLY mesh"},{kind:"off",ext:["off"],label:"OFF mesh"},{kind:"amf",ext:["amf"],label:"AMF model"},{kind:"gltf",ext:["glb","gltf"],label:"glTF model"}]),pm=new Map(tc.flatMap(n=>n.ext.map(t=>[t,n.kind]))),Cu=Object.freeze(["zip",...tc.flatMap(n=>n.ext)]),Ru=n=>pm.get(Tu(n))||null,Iu=n=>tc.find(t=>t.kind===n)?.label||"Zip with model files",po="Export it as STEP from that program, then open the STEP file here.",Qb=new Map([...["f3d","f3z"].map(n=>[n,`This is a Fusion file, which only Fusion can read. ${po}`]),...["sldprt","sldasm","slddrw"].map(n=>[n,`This is a SolidWorks file, which only SolidWorks can read. ${po}`]),...["ipt","iam"].map(n=>[n,`This is an Inventor file, which only Inventor can read. ${po}`]),...["catpart","catproduct","prt","asm","par","x_t","x_b","sat","3dm","skp","dwg"].map(n=>[n,`A .${n} file belongs to one CAD program. ${po}`]),["scad","This is OpenSCAD source text, not a shape yet. Render it in OpenSCAD and export an STL or 3MF."],["dxf","A DXF is a flat drawing. Open the 3D model it came from instead."],["blend","This is a Blender project. Export an STL, OBJ or GLB from Blender."],...["fbx","dae","3ds","max","usdz","wrl"].map(n=>[n,`A .${n} file cannot be opened here. Export an OBJ, GLB or STL from the program that made it.`]),...["gcode","bgcode","gco"].map(n=>[n,"This file holds printer movements, not a shape. Open the 3MF or STL it was sliced from."])]);var mm=n=>typeof matchMedia=="function"&&matchMedia(n).matches;var ss=()=>mm("(pointer: coarse)"),Pu=()=>ss()?null:Cu.map(n=>"."+n).join()+",application/zip,model/3mf,model/stl,model/step,model/gltf-binary,model/obj";var Ai={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ci={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ud=0,Pc=1,dd=2;var Br=1,fd=2,Ns=3,Ri=0,tn=1,nn=2,Xi=0,Us=1,Lc=2,Dc=3,Nc=4,pd=5;var $i=100,md=101,gd=102,_d=103,xd=104,yd=200,vd=201,bd=202,Md=203,Uc=204,Oc=205,Sd=206,wd=207,Ed=208,Td=209,Ad=210,Cd=211,Rd=212,Id=213,Pd=214,Vo=0,Go=1,Wo=2,Ss=3,Xo=4,$o=5,qo=6,Yo=7,Fc=0,Ld=1,Dd=2,kn=0,Bc=1,kc=2,zc=3,Hc=4,Vc=5,Gc=6,Wc=7;var Xc=300,qi=301,Os=302,Ma=303,Sa=304,Zo=1e3,Un=1001,jo=1002,Ue=1003,Nd=1004;var kr=1005;var Ke=1006,wa=1007;var ai=1008;var sn=1009,$c=1010,qc=1011,Fs=1012,Ea=1013,Rn=1014,In=1015,Pn=1016,Ta=1017,Aa=1018,Yi=1020,Yc=35902,Zc=35899,jc=1021,Jc=1022,Ln=1023,ei=1026,li=1027,Kc=1028,Ca=1029,Ii=1030,Ra=1031;var Ia=1033,zr=33776,Hr=33777,Vr=33778,Gr=33779,Pa=35840,La=35841,Da=35842,Na=35843,Ua=36196,Oa=37492,Fa=37496,Ba=37488,ka=37489,Wr=37490,za=37491,Ha=37808,Va=37809,Ga=37810,Wa=37811,Xa=37812,$a=37813,qa=37814,Ya=37815,Za=37816,ja=37817,Ja=37818,Ka=37819,Qa=37820,tl=37821,el=36492,nl=36494,il=36495,sl=36283,rl=36284,Xr=36285,ol=36286;var dr=2300,Jo=2301,zo=2302,Sc=2303,wc=2400,Ec=2401,Tc=2402;var Ud=3200;var al=0,Od=1,ci="",Ye="srgb",fr="srgb-linear",pr="linear",ie="srgb";var Ho=7680;var Fd=519,Bd=512,kd=513,zd=514,Qc=515,Hd=516,Vd=517,th=518,eh=519,nh=35044;var ih="300 es",vn=2e3,ws=2001;function gm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function _m(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gd(){let n=mr("canvas");return n.style.display="block",n}var Lu={},Es=null;function gr(...n){let t="THREE."+n.shift();Es?Es("log",t,...n):console.log(t,...n)}function Wd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Rt(...n){n=Wd(n);let t="THREE."+n.shift();if(Es)Es("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Nt(...n){n=Wd(n);let t="THREE."+n.shift();if(Es)Es("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function cr(...n){let t=n.join(" ");t in Lu||(Lu[t]=!0,Rt(...n))}function Xd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var $d={[Vo]:Vo,[Wo]:qo,[Xo]:Xo,[Ss]:$o,[Go]:Go,[qo]:Wo,[Yo]:Yo,[$o]:Ss},An=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Du=1234567,hr=Math.PI/180,Ts=180/Math.PI;function Pi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function Xt(n,t,e){return Math.max(t,Math.min(e,n))}function sh(n,t){return(n%t+t)%t}function xm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function ym(n,t,e){return n!==t?(e-n)/(t-n):0}function ur(n,t,e){return(1-e)*n+e*t}function vm(n,t,e,i){return ur(n,t,1-Math.exp(-e*i))}function bm(n,t=1){return t-Math.abs(sh(n,t*2)-t)}function Mm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Sm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function wm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Em(n,t){return n+Math.random()*(t-n)}function Tm(n){return n*(.5-Math.random())}function Am(n){n!==void 0&&(Du=n);let t=Du+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cm(n){return n*hr}function Rm(n){return n*Ts}function Im(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Pm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function rh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Lm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*u,a*l);break;case"YXY":n.set(c*u,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*u,a*h,a*l);break;default:Rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ll(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function oh(n,t){if(t.constructor===Float32Array)return n;let e=ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function ah(n,t){if(t.constructor===Float32Array)return n;let e=ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var lh={DEG2RAD:hr,RAD2DEG:Ts,generateUUID:Pi,clamp:Xt,euclideanModulo:sh,mapLinear:xm,inverseLerp:ym,lerp:ur,damp:vm,pingpong:bm,smoothstep:Mm,smootherstep:Sm,randInt:wm,randFloat:Em,randFloatSpread:Tm,seededRandom:Am,degToRad:Cm,radToDeg:Rm,isPowerOfTwo:Im,ceilPowerOfTwo:Pm,floorPowerOfTwo:rh,setQuaternionFromProperEuler:Lm,normalize:ah,denormalize:oh},fh=class fh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fh.prototype.isVector2=!0;var At=fh,cn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],u=r[o+1],m=r[o+2],_=r[o+3];if(f!==_||c!==d||l!==u||h!==m){let p=c*d+l*u+h*m+f*_;p<0&&(d=-d,u=-u,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),T=Math.sin(y);g=Math.sin(g*y)/T,a=Math.sin(a*y)/T,c=c*g+d*a,l=l*g+u*a,h=h*g+m*a,f=f*g+_*a}else{c=c*g+d*a,l=l*g+u*a,h=h*g+m*a,f=f*g+_*a;let y=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=y,l*=y,h*=y,f*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*f+c*u-l*d,t[e+1]=c*m+h*d+l*f-a*u,t[e+2]=l*m+h*u+a*d-c*f,t[e+3]=h*m-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),d=c(i/2),u=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"YZX":this._x=d*h*f+l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f-d*u*m;break;case"XZY":this._x=d*h*f-l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f+d*u*m;break;default:Rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ph=class ph{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ec.copy(this).projectOnVector(t),this.sub(ec)}reflect(t){return this.sub(ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ph.prototype.isVector3=!0;var F=ph,ec=new F,Nu=new cn,mh=class mh{constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],m=i[8],_=s[0],p=s[3],g=s[6],y=s[1],T=s[4],S=s[7],E=s[2],A=s[5],v=s[8];return r[0]=o*_+a*y+c*E,r[3]=o*p+a*T+c*A,r[6]=o*g+a*S+c*v,r[1]=l*_+h*y+f*E,r[4]=l*p+h*T+f*A,r[7]=l*g+h*S+f*v,r[2]=d*_+u*y+m*E,r[5]=d*p+u*T+m*A,r[8]=d*g+u*S+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,m=e*f+i*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nc.makeScale(t,e)),this}rotate(t){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nc.makeRotation(-t)),this}translate(t,e){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mh.prototype.isMatrix3=!0;var Ot=mh,nc=new Ot,Uu=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dm(){let n={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ie&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ie&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ci?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[fr]:{primaries:t,whitePoint:i,transfer:pr,toXYZ:Uu,fromXYZ:Ou,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:i,transfer:ie,toXYZ:Uu,fromXYZ:Ou,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),n}var jt=Dm();function ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rs,Ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{rs===void 0&&(rs=mr("canvas")),rs.width=t.width,rs.height=t.height;let s=rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=rs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ti(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ti(e[i]/255)*255):e[i]=ti(e[i]);return{data:e,width:t.width,height:t.height}}else return Rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nm=0,As=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ic(s[o].image)):r.push(ic(s[o]))}else r=ic(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ic(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ko.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Rt("Texture: Unable to serialize Texture."),{})}var Um=0,sc=new F,Qe=class n extends An{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Un,s=Un,r=Ke,o=ai,a=Ln,c=sn,l=n.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Pi(),this.name="",this.source=new As(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sc).x}get height(){return this.source.getSize(sc).y}get depth(){return this.source.getSize(sc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Rt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Rt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zo:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zo:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Xc;Qe.DEFAULT_ANISOTROPY=1;var gh=class gh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],m=c[9],_=c[2],p=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(m+p)<.1&&Math.abs(l+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,S=(u+1)/2,E=(g+1)/2,A=(h+d)/4,v=(f+_)/4,w=(m+p)/4;return T>S&&T>E?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=A/i,r=v/i):S>E?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=A/s,r=w/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=v/r,s=w/r),this.set(i,s,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(f-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gh.prototype.isVector4=!0;var ge=gh,Qo=class extends An{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Qe({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new As(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Qo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},_r=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ta=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ba=class ba{constructor(t,e,i,s,r,o,a,c,l,h,f,d,u,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,d,u,m,_,p)}set(t,e,i,s,r,o,a,c,l,h,f,d,u,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ba().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),o=1/os.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,m=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+m*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=m+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,u=c*f,m=l*h,_=l*f;e[0]=d+_*a,e[4]=m*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,u=c*f,m=l*h,_=l*f;e[0]=d-_*a,e[4]=-o*f,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,u=o*f,m=a*h,_=a*f;e[0]=c*h,e[4]=m*l-u,e[8]=d*l+_,e[1]=c*f,e[5]=_*l+d,e[9]=u*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=_-d*f,e[8]=m*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+m,e[10]=d-_*f}else if(t.order==="XZY"){let d=o*c,u=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+_,e[5]=o*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=a*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Om,t,Fm)}lookAt(t,e,i){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),mi.crossVectors(i,an),mi.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),mi.crossVectors(i,an)),mi.normalize(),mo.crossVectors(an,mi),s[0]=mi.x,s[4]=mo.x,s[8]=an.x,s[1]=mi.y,s[5]=mo.y,s[9]=an.y,s[2]=mi.z,s[6]=mo.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],m=i[2],_=i[6],p=i[10],g=i[14],y=i[3],T=i[7],S=i[11],E=i[15],A=s[0],v=s[4],w=s[8],L=s[12],I=s[1],U=s[5],B=s[9],X=s[13],D=s[2],G=s[6],$=s[10],V=s[14],et=s[3],q=s[7],tt=s[11],nt=s[15];return r[0]=o*A+a*I+c*D+l*et,r[4]=o*v+a*U+c*G+l*q,r[8]=o*w+a*B+c*$+l*tt,r[12]=o*L+a*X+c*V+l*nt,r[1]=h*A+f*I+d*D+u*et,r[5]=h*v+f*U+d*G+u*q,r[9]=h*w+f*B+d*$+u*tt,r[13]=h*L+f*X+d*V+u*nt,r[2]=m*A+_*I+p*D+g*et,r[6]=m*v+_*U+p*G+g*q,r[10]=m*w+_*B+p*$+g*tt,r[14]=m*L+_*X+p*V+g*nt,r[3]=y*A+T*I+S*D+E*et,r[7]=y*v+T*U+S*G+E*q,r[11]=y*w+T*B+S*$+E*tt,r[15]=y*L+T*X+S*V+E*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],_=t[7],p=t[11],g=t[15],y=c*u-l*d,T=a*u-l*f,S=a*d-c*f,E=o*u-l*h,A=o*d-c*h,v=o*f-a*h;return e*(_*y-p*T+g*S)-i*(m*y-p*E+g*A)+s*(m*T-_*E+g*v)-r*(m*S-_*A+p*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],_=t[13],p=t[14],g=t[15],y=e*a-i*o,T=e*c-s*o,S=e*l-r*o,E=i*c-s*a,A=i*l-r*a,v=s*l-r*c,w=h*_-f*m,L=h*p-d*m,I=h*g-u*m,U=f*p-d*_,B=f*g-u*_,X=d*g-u*p,D=y*X-T*B+S*U+E*I-A*L+v*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/D;return t[0]=(a*X-c*B+l*U)*G,t[1]=(s*B-i*X-r*U)*G,t[2]=(_*v-p*A+g*E)*G,t[3]=(d*A-f*v-u*E)*G,t[4]=(c*I-o*X-l*L)*G,t[5]=(e*X-s*I+r*L)*G,t[6]=(p*S-m*v-g*T)*G,t[7]=(h*v-d*S+u*T)*G,t[8]=(o*B-a*I+l*w)*G,t[9]=(i*I-e*B-r*w)*G,t[10]=(m*A-_*S+g*y)*G,t[11]=(f*S-h*A-u*y)*G,t[12]=(a*L-o*U-c*w)*G,t[13]=(e*U-i*L+s*w)*G,t[14]=(_*T-m*E-p*y)*G,t[15]=(h*E-f*T+d*y)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,m=r*f,_=o*h,p=o*f,g=a*f,y=c*l,T=c*h,S=c*f,E=i.x,A=i.y,v=i.z;return s[0]=(1-(_+g))*E,s[1]=(u+S)*E,s[2]=(m-T)*E,s[3]=0,s[4]=(u-S)*A,s[5]=(1-(d+g))*A,s[6]=(p+y)*A,s[7]=0,s[8]=(m+T)*v,s[9]=(p-y)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=os.set(s[0],s[1],s[2]).length(),a=os.set(s[4],s[5],s[6]).length(),c=os.set(s[8],s[9],s[10]).length();r<0&&(o=-o),wn.copy(this);let l=1/o,h=1/a,f=1/c;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=f,wn.elements[9]*=f,wn.elements[10]*=f,e.setFromRotationMatrix(wn),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=vn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===vn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ws)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=vn,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s),m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===vn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===ws)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ba.prototype.isMatrix4=!0;var ce=ba,os=new F,wn=new ce,Om=new F(0,0,0),Fm=new F(1,1,1),mi=new F,mo=new F,an=new F,Fu=new ce,Bu=new cn,ni=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bm=0,ku=new F,as=new cn,Yn=new ce,go=new F,er=new F,km=new F,zm=new cn,zu=new F(1,0,0),Hu=new F(0,1,0),Vu=new F(0,0,1),Gu={type:"added"},Hm={type:"removed"},ls={type:"childadded",child:null},rc={type:"childremoved",child:null},Oe=class n extends An{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new ni,i=new cn,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Ot}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(zu,t)}rotateY(t){return this.rotateOnAxis(Hu,t)}rotateZ(t){return this.rotateOnAxis(Vu,t)}translateOnAxis(t,e){return ku.copy(t).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zu,t)}translateY(t){return this.translateOnAxis(Hu,t)}translateZ(t){return this.translateOnAxis(Vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?go.copy(t):go.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(er,go,this.up):Yn.lookAt(go,er,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(Yn),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gu),ls.child=t,this.dispatchEvent(ls),ls.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hm),rc.child=t,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gu),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,km),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,zm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Oe.DEFAULT_UP=new F(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var je=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vm={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),g=this._getHandJoint(l,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;l.inputState.pinching&&d>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new je;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},_o={h:0,s:0,l:0};function oc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=jt.workingColorSpace){if(t=sh(t,1),e=Xt(e,0,1),i=Xt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=oc(o,r,t+1/3),this.g=oc(o,r,t),this.b=oc(o,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function i(r){r!==void 0&&parseFloat(r)<1&&Rt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Rt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Rt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let i=qd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Rt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return jt.workingToColorSpace(We.copy(this),t),Math.round(Xt(We.r*255,0,255))*65536+Math.round(Xt(We.g*255,0,255))*256+Math.round(Xt(We.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(We.copy(this),e);let i=We.r,s=We.g,r=We.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Ye){jt.workingToColorSpace(We.copy(this),t);let e=We.r,i=We.g,s=We.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(_o);let i=ur(gi.h,_o.h,e),s=ur(gi.s,_o.s,e),r=ur(gi.l,_o.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new Ut;Ut.NAMES=qd;var xr=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},En=new F,Zn=new F,ac=new F,jn=new F,cs=new F,hs=new F,Wu=new F,lc=new F,cc=new F,hc=new F,uc=new ge,dc=new ge,fc=new ge,Qn=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),En.subVectors(t,e),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){En.subVectors(s,e),Zn.subVectors(i,e),ac.subVectors(t,e);let o=En.dot(En),a=En.dot(Zn),c=En.dot(ac),l=Zn.dot(Zn),h=Zn.dot(ac),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,jn.x),c.addScaledVector(o,jn.y),c.addScaledVector(a,jn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return uc.setScalar(0),dc.setScalar(0),fc.setScalar(0),uc.fromBufferAttribute(t,e),dc.fromBufferAttribute(t,i),fc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uc,r.x),o.addScaledVector(dc,r.y),o.addScaledVector(fc,r.z),o}static isFrontFacing(t,e,i,s){return En.subVectors(i,e),Zn.subVectors(t,e),En.cross(Zn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),En.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;cs.subVectors(s,i),hs.subVectors(r,i),lc.subVectors(t,i);let c=cs.dot(lc),l=hs.dot(lc);if(c<=0&&l<=0)return e.copy(i);cc.subVectors(t,s);let h=cs.dot(cc),f=hs.dot(cc);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(i).addScaledVector(cs,o);hc.subVectors(t,r);let u=cs.dot(hc),m=hs.dot(hc);if(m>=0&&u<=m)return e.copy(r);let _=u*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(hs,a);let p=h*m-u*f;if(p<=0&&f-h>=0&&u-m>=0)return Wu.subVectors(r,s),a=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(Wu,a);let g=1/(p+_+d);return o=_*g,a=d*g,e.copy(i).addScaledVector(cs,o).addScaledVector(hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},On=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xo.copy(i.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),yo.subVectors(this.max,nr),us.subVectors(t.a,nr),ds.subVectors(t.b,nr),fs.subVectors(t.c,nr),_i.subVectors(ds,us),xi.subVectors(fs,ds),ki.subVectors(us,fs);let e=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-ki.z,ki.y,_i.z,0,-_i.x,xi.z,0,-xi.x,ki.z,0,-ki.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-ki.y,ki.x,0];return!pc(e,us,ds,fs,yo)||(e=[1,0,0,0,1,0,0,0,1],!pc(e,us,ds,fs,yo))?!1:(vo.crossVectors(_i,xi),e=[vo.x,vo.y,vo.z],pc(e,us,ds,fs,yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Jn=[new F,new F,new F,new F,new F,new F,new F,new F],Tn=new F,xo=new On,us=new F,ds=new F,fs=new F,_i=new F,xi=new F,ki=new F,nr=new F,yo=new F,vo=new F,zi=new F;function pc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){zi.fromArray(n,r);let a=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),c=t.dot(zi),l=e.dot(zi),h=i.dot(zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var we=new F,bo=new At,Gm=0,Je=class extends An{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nh,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?ll(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)bo.fromBufferAttribute(this,e),bo.applyMatrix3(t),this.setXY(e,bo.x,bo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):oh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ah(t,this.array)}};var yr=class extends Je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var vr=class extends Je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var be=class extends Je{constructor(t,e,i){super(new Float32Array(t),e,i)}},Wm=new On,ir=new F,mc=new F,ii=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Wm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ir,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(mc)),this.expandByPoint(ir.copy(t.center).sub(mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xm=0,yn=new ce,gc=new Oe,ps=new F,ln=new On,sr=new On,Ne=new F,Fe=class n extends An{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gm(t)?vr:yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,i){return yn.makeTranslation(t,e,i),this.applyMatrix4(yn),this}scale(t,e,i){return yn.makeScale(t,e,i),this.applyMatrix4(yn),this}lookAt(t){return gc.lookAt(t),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new be(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(ln.min,sr.min),ln.expandByPoint(Ne),Ne.addVectors(ln.max,sr.max),ln.expandByPoint(Ne)):(ln.expandByPoint(sr.min),ln.expandByPoint(sr.max))}ln.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ne.fromBufferAttribute(a,l),c&&(ps.fromBufferAttribute(t,l),Ne.add(ps)),s=Math.max(s,i.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Je(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new F,c[L]=new F;let h=new F,f=new F,d=new F,u=new At,m=new At,_=new At,p=new F,g=new F;function y(L,I,U){l[L]=l[I]=l[U]=1,h.fromBufferAttribute(i,L),f.fromBufferAttribute(i,I),d.fromBufferAttribute(i,U),u.fromBufferAttribute(r,L),m.fromBufferAttribute(r,I),_.fromBufferAttribute(r,U),f.sub(h),d.sub(h),m.sub(u),_.sub(u);let B=1/(m.x*_.y-_.x*m.y);isFinite(B)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(B),g.copy(d).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(B),a[L].add(p),a[I].add(p),a[U].add(p),c[L].add(g),c[I].add(g),c[U].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let L=0,I=T.length;L<I;++L){let U=T[L],B=U.start,X=U.count;for(let D=B,G=B+X;D<G;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let S=new F,E=new F,A=new F,v=new F;function w(L){A.fromBufferAttribute(s,L),v.copy(A);let I=a[L];S.copy(I),S.sub(A.multiplyScalar(A.dot(I))).normalize(),E.crossVectors(v,I);let B=E.dot(c[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,B)}for(let L=0,I=i.count;L<I;++L)l[L]&&w(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,f=new F;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,m=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?u=c[_]*a.data.stride+a.offset:u=c[_]*h;for(let g=0;g<h;g++)d[m++]=l[u++]}return new Je(d,h,f)}if(this.index===null)return Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=t(d,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ea=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nh,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Xu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Xu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Xu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Pi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var qe=new F,br=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?ll(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):oh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ah(t,this.data.array)}},_c=new F,$m=new F,qm=new Ot,ze=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=_c.subVectors(i,e).cross($m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(_c),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||qm.getNormalMatrix(t),s=this.coplanarPoint(_c).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ym=0,Fn=class extends An{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Us,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Oc,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ho,this.stencilZFail=Ho,this.stencilZPass=Ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Rt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Rt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ze().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new At().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Is=class extends Fn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ms,rr=new F,gs=new F,_s=new F,xs=new At,or=new At,Yd=new ce,Mo=new F,ar=new F,So=new F,$u=new At,xc=new At,qu=new At,Mr=class extends Oe{constructor(t=new Is){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new Fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ea(e,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new br(i,3,0,!1)),ms.setAttribute("uv",new br(i,2,3,!1))}this.geometry=ms,this.material=t,this.center=new At(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Nt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gs.setFromMatrixScale(this.matrixWorld),Yd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-_s.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;wo(Mo.set(-.5,-.5,0),_s,o,gs,s,r),wo(ar.set(.5,-.5,0),_s,o,gs,s,r),wo(So.set(.5,.5,0),_s,o,gs,s,r),$u.set(0,0),xc.set(1,0),qu.set(1,1);let a=t.ray.intersectTriangle(Mo,ar,So,!1,rr);if(a===null&&(wo(ar.set(-.5,.5,0),_s,o,gs,s,r),xc.set(0,1),a=t.ray.intersectTriangle(Mo,So,ar,!1,rr),a===null))return;let c=t.ray.origin.distanceTo(rr);c<t.near||c>t.far||e.push({distance:c,point:rr.clone(),uv:Qn.getInterpolation(rr,Mo,ar,So,$u,xc,qu,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function wo(n,t,e,i,s,r){xs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(or.x=r*xs.x-s*xs.y,or.y=s*xs.x+r*xs.y):or.copy(xs),n.copy(t),n.x+=or.x,n.y+=or.y,n.applyMatrix4(Yd)}var Kn=new F,yc=new F,Eo=new F,To=new F,vi=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){yc.copy(t).add(e).multiplyScalar(.5),Eo.copy(e).sub(t).normalize(),To.copy(this.origin).sub(yc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Eo),a=To.dot(this.direction),c=-To.dot(Eo),l=To.lengthSq(),h=Math.abs(1-o*o),f,d,u,m;if(h>0)if(f=o*c-a,d=o*a-c,m=r*h,f>=0)if(d>=-m)if(d<=m){let _=1/h;f*=_,d*=_,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=m?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yc).addScaledVector(Eo,d),u}intersectSphere(t,e){if(t.radius<0)return null;Kn.subVectors(t.center,this.origin);let i=Kn.dot(this.direction),s=Kn.dot(Kn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,m=e.x-o.x,_=e.y-o.y,p=e.z-o.z,g=i.x-o.x,y=i.y-o.y,T=i.z-o.z,S=Math.abs(c),E=Math.abs(l),A=Math.abs(h),v,w,L,I,U,B,X,D,G,$,V,et;if(S>=E&&S>=A?(L=c,B=f,G=m,et=g,c>=0?(v=l,w=h,I=d,U=u,X=_,D=p,$=y,V=T):(v=h,w=l,I=u,U=d,X=p,D=_,$=T,V=y)):E>=A?(L=l,B=d,G=_,et=y,l>=0?(v=h,w=c,I=u,U=f,X=p,D=m,$=T,V=g):(v=c,w=h,I=f,U=u,X=m,D=p,$=g,V=T)):(L=h,B=u,G=p,et=T,h>=0?(v=c,w=l,I=f,U=d,X=m,D=_,$=g,V=y):(v=l,w=c,I=d,U=f,X=_,D=m,$=y,V=g)),L===0)return null;let q=v/L,tt=w/L,nt=1/L,wt=I-q*B,Bt=U-tt*B,J=X-q*G,_t=D-tt*G,bt=$-q*et,It=V-tt*et,xt=bt*_t-It*J,zt=wt*It-Bt*bt,Me=J*Bt-_t*wt;if(s){if(xt<0||zt<0||Me<0)return null}else if((xt<0||zt<0||Me<0)&&(xt>0||zt>0||Me>0))return null;let Lt=xt+zt+Me;if(Lt===0)return null;let re=nt*(xt*B+zt*G+Me*et);return(Lt>0?re<0:re>0)?null:this.at(re/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bi=class extends Fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yu=new ce,Hi=new vi,Ao=new ii,Zu=new F,Co=new F,Ro=new F,Io=new F,vc=new F,Po=new F,ju=new F,Lo=new F,Ae=class extends Oe{constructor(t=new Fe,e=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Po.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(vc.fromBufferAttribute(f,t),o?Po.addScaledVector(vc,h):Po.addScaledVector(vc.sub(e),h))}e.add(Po)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(Ao.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Ao,Zu)===null||Hi.origin.distanceToSquared(Zu)>(t.far-t.near)**2))&&(Yu.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(Yu),!(i.boundingBox!==null&&Hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=o[p.materialIndex],y=Math.max(p.start,u.start),T=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let S=y,E=T;S<E;S+=3){let A=a.getX(S),v=a.getX(S+1),w=a.getX(S+2);s=Do(this,g,t,i,l,h,f,A,v,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let p=m,g=_;p<g;p+=3){let y=a.getX(p),T=a.getX(p+1),S=a.getX(p+2);s=Do(this,o,t,i,l,h,f,y,T,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=o[p.materialIndex],y=Math.max(p.start,u.start),T=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let S=y,E=T;S<E;S+=3){let A=S,v=S+1,w=S+2;s=Do(this,g,t,i,l,h,f,A,v,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let p=m,g=_;p<g;p+=3){let y=p,T=p+1,S=p+2;s=Do(this,o,t,i,l,h,f,y,T,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Zm(n,t,e,i,s,r,o,a){let c;if(t.side===tn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ri,a),c===null)return null;Lo.copy(a),Lo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Lo);return l<e.near||l>e.far?null:{distance:l,point:Lo.clone(),object:n}}function Do(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Co),n.getVertexPosition(c,Ro),n.getVertexPosition(l,Io);let h=Zm(n,t,e,i,Co,Ro,Io,ju);if(h){let f=new F;Qn.getBarycoord(ju,Co,Ro,Io,f),s&&(h.uv=Qn.getInterpolatedAttribute(s,a,c,l,f,new At)),r&&(h.uv1=Qn.getInterpolatedAttribute(r,a,c,l,f,new At)),o&&(h.normal=Qn.getInterpolatedAttribute(o,a,c,l,f,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new F,materialIndex:0};Qn.getNormal(Co,Ro,Io,d.normal),h.face=d,h.barycoord=f}return h}var na=class extends Qe{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Ue,h=Ue,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vi=new ii,jm=new At(.5,.5),No=new F,Mi=class{constructor(t=new ze,e=new ze,i=new ze,s=new ze,r=new ze,o=new ze){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],_=r[9],p=r[10],g=r[11],y=r[12],T=r[13],S=r[14],E=r[15];if(s[0].setComponents(l-o,u-h,g-m,E-y).normalize(),s[1].setComponents(l+o,u+h,g+m,E+y).normalize(),s[2].setComponents(l+a,u+f,g+_,E+T).normalize(),s[3].setComponents(l-a,u-f,g-_,E-T).normalize(),i)s[4].setComponents(c,d,p,S).normalize(),s[5].setComponents(l-c,u-d,g-p,E-S).normalize();else if(s[4].setComponents(l-c,u-d,g-p,E-S).normalize(),e===vn)s[5].setComponents(l+c,u+d,g+p,E+S).normalize();else if(e===ws)s[5].setComponents(c,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){Vi.center.set(0,0,0);let e=jm.distanceTo(t.center);return Vi.radius=.7071067811865476+e,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ju=new ce,ia=class n{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ju.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Mi),i[s].setFromProjectionMatrix(Ju,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Mi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Cn=class extends Fn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sa=new F,ra=new F,Ku=new ce,lr=new vi,Uo=new ii,bc=new F,Qu=new F,Sr=class extends Oe{constructor(t=new Fe,e=new Cn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)sa.fromBufferAttribute(e,s-1),ra.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=sa.distanceTo(ra);t.setAttribute("lineDistance",new be(i,1))}else Rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Uo.copy(i.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,t.ray.intersectsSphere(Uo)===!1)return;Ku.copy(s).invert(),lr.copy(t.ray).applyMatrix4(Ku);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=u,p=m-1;_<p;_+=l){let g=h.getX(_),y=h.getX(_+1),T=Oo(this,t,lr,c,g,y,_);T&&e.push(T)}if(this.isLineLoop){let _=h.getX(m-1),p=h.getX(u),g=Oo(this,t,lr,c,_,p,m-1);g&&e.push(g)}}else{let u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=u,p=m-1;_<p;_+=l){let g=Oo(this,t,lr,c,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=Oo(this,t,lr,c,m-1,u,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Oo(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(sa.fromBufferAttribute(a,s),ra.fromBufferAttribute(a,r),e.distanceSqToSegment(sa,ra,bc,Qu)>i)return;bc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(bc);if(!(l<t.near||l>t.far))return{distance:l,point:Qu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var td=new F,ed=new F,si=class extends Sr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)td.fromBufferAttribute(e,s),ed.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+td.distanceTo(ed);t.setAttribute("lineDistance",new be(i,1))}else Rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wr=class extends Sr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}};var Er=class extends Qe{constructor(t=[],e=qi,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Tr=class extends Qe{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ri=class extends Qe{constructor(t,e,i=Rn,s,r,o,a=Ue,c=Ue,l,h=ei,f=1){if(h!==ei&&h!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new As(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ar=class extends ri{constructor(t,e=Rn,i=qi,s,r,o=Ue,a=Ue,c,l=ei){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Cr=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ps=class n extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(f,2));function m(_,p,g,y,T,S,E,A,v,w,L){let I=S/v,U=E/w,B=S/2,X=E/2,D=A/2,G=v+1,$=w+1,V=0,et=0,q=new F;for(let tt=0;tt<$;tt++){let nt=tt*U-X;for(let wt=0;wt<G;wt++){let Bt=wt*I-B;q[_]=Bt*y,q[p]=nt*T,q[g]=D,l.push(q.x,q.y,q.z),q[_]=0,q[p]=0,q[g]=A>0?1:-1,h.push(q.x,q.y,q.z),f.push(wt/v),f.push(1-tt/w),V+=1}}for(let tt=0;tt<w;tt++)for(let nt=0;nt<v;nt++){let wt=d+nt+G*tt,Bt=d+nt+G*(tt+1),J=d+(nt+1)+G*(tt+1),_t=d+(nt+1)+G*tt;c.push(wt,Bt,_t),c.push(Bt,J,_t),et+=6}a.addGroup(u,et,L),u+=et,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Si=class n extends Fe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,_=[],p=i/2,g=0;y(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(d,3)),this.setAttribute("uv",new be(u,2));function y(){let S=new F,E=new F,A=0,v=(e-t)/i;for(let w=0;w<=r;w++){let L=[],I=w/r,U=I*(e-t)+t;for(let B=0;B<=s;B++){let X=B/s,D=X*c+a,G=Math.sin(D),$=Math.cos(D);E.x=U*G,E.y=-I*i+p,E.z=U*$,f.push(E.x,E.y,E.z),S.set(G,v,$).normalize(),d.push(S.x,S.y,S.z),u.push(X,1-I),L.push(m++)}_.push(L)}for(let w=0;w<s;w++)for(let L=0;L<r;L++){let I=_[L][w],U=_[L+1][w],B=_[L+1][w+1],X=_[L][w+1];(t>0||L!==0)&&(h.push(I,U,X),A+=3),(e>0||L!==r-1)&&(h.push(U,B,X),A+=3)}l.addGroup(g,A,0),g+=A}function T(S){let E=m,A=new At,v=new F,w=0,L=S===!0?t:e,I=S===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,p*I,0),d.push(0,I,0),u.push(.5,.5),m++;let U=m;for(let B=0;B<=s;B++){let D=B/s*c+a,G=Math.cos(D),$=Math.sin(D);v.x=L*$,v.y=p*I,v.z=L*G,f.push(v.x,v.y,v.z),d.push(0,I,0),A.x=G*.5+.5,A.y=$*.5*I+.5,u.push(A.x,A.y),m++}for(let B=0;B<s;B++){let X=E+B,D=U+B;S===!0?h.push(D,D+1,X):h.push(D+1,D,X),w+=3}l.addGroup(g,w,S===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rr=class n extends Si{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Gi=class n extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,u=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let y=g*d-o;for(let T=0;T<l;T++){let S=T*f-r;m.push(S,-y,0),_.push(0,0,1),p.push(T/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){let T=y+l*g,S=y+l*(g+1),E=y+1+l*(g+1),A=y+1+l*g;u.push(T,S,A),u.push(S,E,A)}this.setIndex(u),this.setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Zi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(nd(s))s.isRenderTargetTexture?(Rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(nd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Xe(n){let t={};for(let e=0;e<n.length;e++){let i=Zi(n[e]);for(let s in i)t[s]=i[s]}return t}function nd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Jm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ch(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var Zd={clone:Zi,merge:Xe},Km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends Fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Km,this.fragmentShader=Qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zi(t.uniforms),this.uniformsGroups=Jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[i].value=new At().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ce().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},oa=class extends Bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},oi=class extends Fn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var aa=class extends Fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},la=class extends Fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ys(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Fo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var wi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ca=class extends wi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ec:r=t,a=2*e-i;break;case Tc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ec:o=t,c=2*i-e;break;case Tc:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(i-e)/(s-e),_=m*m,p=_*m,g=-d*p+2*d*_-d*m,y=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*m+1,T=(-1-u)*p+(1.5+u)*_+.5*m,S=u*p-u*_;for(let E=0;E!==a;++E)r[E]=g*o[h+E]+y*o[l+E]+T*o[c+E]+S*o[f+E];return r}},ha=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},ua=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},da=class extends wi{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-e)/(s-e),_=1-m;for(let p=0;p!==a;++p)r[p]=o[l+p]*_+o[c+p]*m;return r}let d=a*2,u=t-1;for(let m=0;m!==a;++m){let _=o[l+m],p=o[c+m],g=u*d+m*2,y=f[g],T=f[g+1],S=t*d+m*2,E=h[S],A=h[S+1],v=eg(i,e,y,E,s);r[m]=jd(v,_,T,A,p)}return r}};function jd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function tg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function eg(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=jd(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=tg(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var un=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ys(e,this.TimeBufferType),this.values=ys(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ys(t.times,Array),values:ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Fo(t.settings)&&(i.settings={inTangents:ys(t.settings.inTangents,Array),outTangents:ys(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new da(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case Jo:e=this.InterpolantFactoryMethodLinear;break;case zo:e=this.InterpolantFactoryMethodSmooth;break;case Sc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Rt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Fo(this.settings)&&(id(this.settings.inTangents,t),id(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Fo(this.settings)&&(sd(this.settings.inTangents,t),sd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Nt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Nt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&_m(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Nt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,d=f-i,u=f+i;for(let m=0;m!==i;++m){let _=e[f+m];if(_!==e[d+m]||_!==e[u+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function id(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function sd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=Jo;var Ei=class extends un{constructor(t,e,i){super(t,e,i)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=dr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends un{constructor(t,e,i,s){super(t,e,i,s)}};fa.prototype.ValueTypeName="color";var pa=class extends un{constructor(t,e,i,s){super(t,e,i,s)}};pa.prototype.ValueTypeName="number";var ma=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)cn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ir=class extends un{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ma(this.times,this.values,this.getValueSize(),t)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends un{constructor(t,e,i){super(t,e,i)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=dr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends un{constructor(t,e,i,s){super(t,e,i,s)}};ga.prototype.ValueTypeName="vector";var _a=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],m=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jd=new _a,xa=class{constructor(t){this.manager=t!==void 0?t:Jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=class extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Lr=class extends Pr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mc=new ce,rd=new F,od=new F,ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(rd),od.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(od),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Mc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===ws||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bo=new F,ko=new cn,Nn=new F,Dr=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bo,ko,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,ko,Nn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Bo,ko,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,ko,Nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yi=new F,ad=new At,ld=new At,Ze=class extends Dr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,ad,ld),e.subVectors(ld,ad)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Nr=class extends Dr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ac=class extends ya{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wi=class extends Pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Ac}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var vs=-90,bs=1,Ls=class extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(vs,bs,t,e);s.layers=this.layers,this.add(s);let r=new Ze(vs,bs,t,e);r.layers=this.layers,this.add(r);let o=new Ze(vs,bs,t,e);o.layers=this.layers,this.add(o);let a=new Ze(vs,bs,t,e);a.layers=this.layers,this.add(a);let c=new Ze(vs,bs,t,e);c.layers=this.layers,this.add(c);let l=new Ze(vs,bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ws)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},va=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hh="\\[\\]\\.:\\/",ng=new RegExp("["+hh+"]","g"),uh="[^"+hh+"]",ig="[^"+hh.replace("\\.","")+"]",sg=/((?:WC+[\/:])*)/.source.replace("WC",uh),rg=/(WCOD+)?/.source.replace("WCOD",ig),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),lg=new RegExp("^"+sg+rg+og+ag+"$"),cg=["material","materials","bones","map"],Cc=class{constructor(t,e,i){let s=i||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},de=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ng,"")}static parseTrackName(t){let e=lg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);cg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=Cc;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iM=new Float32Array(1);var cd=new ce,Ur=class{constructor(t,e,i=0,s=1/0){this.ray=new vi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Nt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cd),this}intersectObject(t,e=!0,i=[]){return Rc(t,this,i,e),i.sort(hd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Rc(t[s],this,i,e);return i.sort(hd),i}};function hd(n,t){return n.distance-t.distance}function Rc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Rc(r[o],t,e,!0)}}var Ds=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Xt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Xt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var _h=class _h{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};_h.prototype.isMatrix2=!0;var Ic=_h;var Or=class extends si{constructor(t=10,e=10,i=4473924,s=8947848){i=new Ut(i),s=new Ut(s);let r=e/2,o=t/e,a=t/2,c=[],l=[];for(let d=0,u=0,m=-a;d<=e;d++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);let _=d===r?i:s;_.toArray(l,u),u+=3,_.toArray(l,u),u+=3,_.toArray(l,u),u+=3,_.toArray(l,u),u+=3}let h=new Fe;h.setAttribute("position",new be(c,3)),h.setAttribute("color",new be(l,3));let f=new Cn({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Fr=class extends An{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function dh(n,t,e,i){let s=hg(i);switch(e){case jc:return n*t;case Kc:return n*t/s.components*s.byteLength;case Ca:return n*t/s.components*s.byteLength;case Ii:return n*t*2/s.components*s.byteLength;case Ra:return n*t*2/s.components*s.byteLength;case Jc:return n*t*3/s.components*s.byteLength;case Ln:return n*t*4/s.components*s.byteLength;case Ia:return n*t*4/s.components*s.byteLength;case zr:case Hr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vr:case Gr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case La:case Na:return Math.max(n,16)*Math.max(t,8)/4;case Pa:case Da:return Math.max(n,8)*Math.max(t,8)/2;case Ua:case Oa:case Ba:case ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fa:case Wr:case za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case $a:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case qa:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Za:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ja:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case el:case nl:case il:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sl:case rl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Xr:case ol:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hg(n){switch(n){case sn:case $c:return{byteLength:1,components:1};case Fs:case qc:case Pn:return{byteLength:2,components:1};case Ta:case Aa:return{byteLength:2,components:4};case Rn:case Ea:case In:return{byteLength:4,components:1};case Yc:case Zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function vf(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function dg(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],_=f[u];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,f[d]=_)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let _=f[u];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pg=`#ifdef USE_ALPHAHASH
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
#endif`,mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yg=`#ifdef USE_AOMAP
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
#endif`,vg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bg=`#ifdef USE_BATCHING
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
#endif`,Mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ag=`#ifdef USE_BUMPMAP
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
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Og=`#define PI 3.141592653589793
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
} // validated`,Fg=`vec3 transformedNormal = objectNormal;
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
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qg=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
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
#endif`,h0=`uniform sampler2D dfgLUT;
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
}`,u0=`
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T0=`#if defined( USE_MORPHCOLORS )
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
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,K0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,t_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e_=`#ifdef USE_SKINNING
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
#endif`,n_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,a_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f_=`uniform sampler2D t2D;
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform float backgroundBlurriness;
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`#include <common>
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
}`,y_=`#if DEPTH_PACKING == 3200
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
}`,v_=`#define DISTANCE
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
}`,b_=`#define DISTANCE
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`uniform float scale;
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
}`,E_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,A_=`uniform vec3 diffuse;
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
}`,C_=`#define LAMBERT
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
}`,R_=`#define LAMBERT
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
}`,I_=`#define MATCAP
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
}`,P_=`#define MATCAP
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
}`,L_=`#define NORMAL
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
}`,D_=`#define NORMAL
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
}`,N_=`#define PHONG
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
}`,U_=`#define PHONG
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
}`,O_=`#define STANDARD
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
}`,F_=`#define STANDARD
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
}`,B_=`#define TOON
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
}`,k_=`#define TOON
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
}`,z_=`uniform float size;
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
}`,H_=`uniform vec3 diffuse;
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
}`,V_=`#include <common>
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
}`,G_=`uniform vec3 color;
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
}`,W_=`uniform float rotation;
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
}`,X_=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:fg,alphahash_pars_fragment:pg,alphamap_fragment:mg,alphamap_pars_fragment:gg,alphatest_fragment:_g,alphatest_pars_fragment:xg,aomap_fragment:yg,aomap_pars_fragment:vg,batching_pars_vertex:bg,batching_vertex:Mg,begin_vertex:Sg,beginnormal_vertex:wg,bsdfs:Eg,iridescence_fragment:Tg,bumpmap_pars_fragment:Ag,clipping_planes_fragment:Cg,clipping_planes_pars_fragment:Rg,clipping_planes_pars_vertex:Ig,clipping_planes_vertex:Pg,color_fragment:Lg,color_pars_fragment:Dg,color_pars_vertex:Ng,color_vertex:Ug,common:Og,defaultnormal_vertex:Fg,displacementmap_pars_vertex:Bg,displacementmap_vertex:kg,emissivemap_fragment:zg,emissivemap_pars_fragment:Hg,colorspace_fragment:Vg,colorspace_pars_fragment:Gg,envmap_fragment:Wg,envmap_common_pars_fragment:Xg,envmap_pars_fragment:$g,envmap_pars_vertex:qg,envmap_physical_pars_fragment:s0,envmap_vertex:Yg,fog_vertex:Zg,fog_pars_vertex:jg,fog_fragment:Jg,fog_pars_fragment:Kg,gradientmap_pars_fragment:Qg,lightmap_pars_fragment:t0,lights_lambert_fragment:e0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:o0,lights_phong_fragment:a0,lights_phong_pars_fragment:l0,lights_physical_fragment:c0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:d0,lights_fragment_end:f0,lightprobes_pars_fragment:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:x0,map_fragment:y0,map_pars_fragment:v0,map_particle_fragment:b0,map_particle_pars_fragment:M0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:w0,morphinstance_vertex:E0,morphcolor_vertex:T0,morphnormal_vertex:A0,morphtarget_pars_vertex:C0,morphtarget_vertex:R0,normal_fragment_begin:I0,normal_fragment_maps:P0,normal_pars_fragment:L0,normal_pars_vertex:D0,normal_vertex:N0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:B0,iridescence_pars_fragment:k0,opaque_fragment:z0,packing:H0,premultiplied_alpha_fragment:V0,project_vertex:G0,dithering_fragment:W0,dithering_pars_fragment:X0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:Z0,shadowmap_vertex:j0,shadowmask_pars_fragment:J0,skinbase_vertex:K0,skinning_pars_vertex:Q0,skinning_vertex:t_,skinnormal_vertex:e_,specularmap_fragment:n_,specularmap_pars_fragment:i_,tonemapping_fragment:s_,tonemapping_pars_fragment:r_,transmission_fragment:o_,transmission_pars_fragment:a_,uv_pars_fragment:l_,uv_pars_vertex:c_,uv_vertex:h_,worldpos_vertex:u_,background_vert:d_,background_frag:f_,backgroundCube_vert:p_,backgroundCube_frag:m_,cube_vert:g_,cube_frag:__,depth_vert:x_,depth_frag:y_,distance_vert:v_,distance_frag:b_,equirect_vert:M_,equirect_frag:S_,linedashed_vert:w_,linedashed_frag:E_,meshbasic_vert:T_,meshbasic_frag:A_,meshlambert_vert:C_,meshlambert_frag:R_,meshmatcap_vert:I_,meshmatcap_frag:P_,meshnormal_vert:L_,meshnormal_frag:D_,meshphong_vert:N_,meshphong_frag:U_,meshphysical_vert:O_,meshphysical_frag:F_,meshtoon_vert:B_,meshtoon_frag:k_,points_vert:z_,points_frag:H_,shadow_vert:V_,shadow_frag:G_,sprite_vert:W_,sprite_frag:X_},gt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Hn={basic:{uniforms:Xe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Xe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Xe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Xe([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Xe([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Xe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Xe([gt.points,gt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Xe([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Xe([gt.common,gt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Xe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Xe([gt.sprite,gt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:Xe([gt.common,gt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:Xe([gt.lights,gt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Hn.physical={uniforms:Xe([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var cl={r:0,b:0,g:0},$_=new ce,bf=new Ot;bf.set(-1,0,0,0,1,0,0,0,1);function q_(n,t,e,i,s,r){let o=new Ut(0),a=s===!0?0:1,c,l,h=null,f=0,d=null;function u(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){let S=y.backgroundBlurriness>0;T=t.get(T,S)}return T}function m(y){let T=!1,S=u(y);S===null?p(o,a):S&&S.isColor&&(p(S,1),T=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(y,T){let S=u(T);S&&S.isCubeTexture?(l===void 0&&(l=new Ae(new Ps(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Zi(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4($_.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bf),l.material.toneMapped=jt.getTransfer(S.colorSpace)!==ie,(h!==S||f!==S.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,f=S.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ae(new Gi(2,2),new Bn({name:"BackgroundMaterial",uniforms:Zi(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=jt.getTransfer(S.colorSpace)!==ie,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,T){y.getRGB(cl,ch(n)),e.buffers.color.setClear(cl.r,cl.g,cl.b,T,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,T=1){o.set(y),a=T,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:m,addToRenderList:_,dispose:g}}function Y_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(U,B,X,D,G){let $=!1,V=f(U,D,X,B);r!==V&&(r=V,l(r.object)),$=u(U,D,X,G),$&&m(U,D,X,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,S(U,B,X,D),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return n.createVertexArray()}function l(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function f(U,B,X,D){let G=D.wireframe===!0,$=i[B.id];$===void 0&&($={},i[B.id]=$);let V=U.isInstancedMesh===!0?U.id:0,et=$[V];et===void 0&&(et={},$[V]=et);let q=et[X.id];q===void 0&&(q={},et[X.id]=q);let tt=q[G];return tt===void 0&&(tt=d(c()),q[G]=tt),tt}function d(U){let B=[],X=[],D=[];for(let G=0;G<e;G++)B[G]=0,X[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:X,attributeDivisors:D,object:U,attributes:{},index:null}}function u(U,B,X,D){let G=r.attributes,$=B.attributes,V=0,et=X.getAttributes();for(let q in et)if(et[q].location>=0){let nt=G[q],wt=$[q];if(wt===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(wt=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(wt=U.instanceColor)),nt===void 0||nt.attribute!==wt||wt&&nt.data!==wt.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function m(U,B,X,D){let G={},$=B.attributes,V=0,et=X.getAttributes();for(let q in et)if(et[q].location>=0){let nt=$[q];nt===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(nt=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(nt=U.instanceColor));let wt={};wt.attribute=nt,nt&&nt.data&&(wt.data=nt.data),G[q]=wt,V++}r.attributes=G,r.attributesNum=V,r.index=D}function _(){let U=r.newAttributes;for(let B=0,X=U.length;B<X;B++)U[B]=0}function p(U){g(U,0)}function g(U,B){let X=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;X[U]=1,D[U]===0&&(n.enableVertexAttribArray(U),D[U]=1),G[U]!==B&&(n.vertexAttribDivisor(U,B),G[U]=B)}function y(){let U=r.newAttributes,B=r.enabledAttributes;for(let X=0,D=B.length;X<D;X++)B[X]!==U[X]&&(n.disableVertexAttribArray(X),B[X]=0)}function T(U,B,X,D,G,$,V){V===!0?n.vertexAttribIPointer(U,B,X,G,$):n.vertexAttribPointer(U,B,X,D,G,$)}function S(U,B,X,D){_();let G=D.attributes,$=X.getAttributes(),V=B.defaultAttributeValues;for(let et in $){let q=$[et];if(q.location>=0){let tt=G[et];if(tt===void 0&&(et==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),et==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor)),tt!==void 0){let nt=tt.normalized,wt=tt.itemSize,Bt=t.get(tt);if(Bt===void 0)continue;let J=Bt.buffer,_t=Bt.type,bt=Bt.bytesPerElement,It=_t===n.INT||_t===n.UNSIGNED_INT||tt.gpuType===Ea;if(tt.isInterleavedBufferAttribute){let xt=tt.data,zt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Me=tt.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Lt=0;Lt<q.locationSize;Lt++)g(q.location+Lt,xt.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Lt=0;Lt<q.locationSize;Lt++)p(q.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Lt=0;Lt<q.locationSize;Lt++)T(q.location+Lt,wt/q.locationSize,_t,nt,zt*bt,(Me+wt/q.locationSize*Lt)*bt,It)}else{if(tt.isInstancedBufferAttribute){for(let xt=0;xt<q.locationSize;xt++)g(q.location+xt,tt.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let xt=0;xt<q.locationSize;xt++)p(q.location+xt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let xt=0;xt<q.locationSize;xt++)T(q.location+xt,wt/q.locationSize,_t,nt,wt*bt,wt/q.locationSize*xt*bt,It)}}else if(V!==void 0){let nt=V[et];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(q.location,nt);break;case 3:n.vertexAttrib3fv(q.location,nt);break;case 4:n.vertexAttrib4fv(q.location,nt);break;default:n.vertexAttrib1fv(q.location,nt)}}}}y()}function E(){L();for(let U in i){let B=i[U];for(let X in B){let D=B[X];for(let G in D){let $=D[G];for(let V in $)h($[V].object),delete $[V];delete D[G]}}delete i[U]}}function A(U){if(i[U.id]===void 0)return;let B=i[U.id];for(let X in B){let D=B[X];for(let G in D){let $=D[G];for(let V in $)h($[V].object),delete $[V];delete D[G]}}delete i[U.id]}function v(U){for(let B in i){let X=i[B];for(let D in X){let G=X[D];if(G[U.id]===void 0)continue;let $=G[U.id];for(let V in $)h($[V].object),delete $[V];delete G[U.id]}}}function w(U){for(let B in i){let X=i[B],D=U.isInstancedMesh===!0?U.id:0,G=X[D];if(G!==void 0){for(let $ in G){let V=G[$];for(let et in V)h(V[et].object),delete V[et];delete G[$]}delete X[D],Object.keys(X).length===0&&delete i[B]}}}function L(){I(),o=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function Z_(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let u=0;u<h;u++)d+=l[u];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function j_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Ln&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let w=v===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==sn&&v!==In&&!w&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Rt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:S,maxSamples:E,samples:A}}function J_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ze,a=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,g=n.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let y=r?0:i,T=y*4,S=g.clippingState||null;c.value=S,S=h(m,d,T,u);for(let E=0;E!==T;++E)S[E]=e[E];g.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,m){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=c.value,m!==!0||p===null){let g=u+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,S=u;T!==_;++T,S+=4)o.copy(f[T]).applyMatrix4(y,a),o.normal.toArray(p,S),p[S+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var Yr=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Er(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ps(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:Zi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Xi});r.uniforms.tEquirect.value=e;let o=new Ae(s,r),a=e.minFilter;return e.minFilter===ai&&(e.minFilter=Ke),new Ls(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Kd=256,K_=3,Q_=20,Mf=256,Sf=16,tx=3,ex=new F,nx=new Ut,ul=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new Ae(new Ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=ex}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,u=c.autoClearDepth,m=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(nx));let p=new Ls(i,s,h);return p.position.copy(a),p.update(c,t),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=u,c.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Kd,rh(t))}_fromTexture(t,e){t.mapping===qi||t.mapping===Os?this._setSize(t.image.length===0?Kd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Qd(t,!1,!1),i=Math.log2(t)-K_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Qd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===qi||t.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=ef()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ix(),this._integrationMaterial=sx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sf);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-tx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Mf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Qd(n,t,e){return new Yr(n,{minFilter:ai,generateMipmaps:t,type:Pn,colorSpace:fr,depthBuffer:e})}function Zr(n,t,e){return new Bn({name:n,uniforms:t,vertexShader:Gt.cube_vert,fragmentShader:e,side:tn,blending:Xi,depthTest:!1,depthWrite:!1})}function ix(){return Zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mf}u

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
	`)}function sx(){return Zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sf}},`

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
	`)}function rx(){return Zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q_}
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
	`)}function tf(){return Zr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ef(){return Zr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ox(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Ma||u===Sa)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new Yr(m.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",l),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,m=u===Ma||u===Sa,_=u===qi||u===Os;if(m||_){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new ul(n)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return m&&y&&y.height>0||_&&y&&c(y)?(i===null&&(i=new ul(n)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,u){return u===Ma?d.mapping=qi:u===Sa&&(d.mapping=Os),d}function c(d){let u=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&u++;return u===m}function l(d){let u=d.target;u.removeEventListener("dispose",l);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function ax(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&cr("WebGLRenderer: "+i+" extension not supported."),s}}}function lx(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)t.update(_[p],n.ARRAY_BUFFER)}function f(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=_!==null?_.array.length:p.array.length/3-1,T=p.count>=65535?vr:yr,S=new T(Math.ceil(y/3)*6,1),E=S.array;if(_!==null){let v=_.array;g=_.version;for(let w=0,L=0;w<y;w+=3){let I=v[w+0],U=v[w+1],B=v[w+2];E[L++]=I,E[L++]=U,E[L++]=U,E[L++]=B,E[L++]=B,E[L++]=I}}else{g=p.version;for(let v=0,w=0;v<y;v+=3){let L=v+0,I=v+1,U=v+2;E[w++]=L,E[w++]=I,E[w++]=I,E[w++]=U,E[w++]=U,E[w++]=L}}S.version=g;let A=r.get(m);A&&t.remove(A),r.set(m,S)}function d(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&f(m)}else f(m);return r.get(m)}function u(){for(let m in s){let _=s[m].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:d,dispose:u}}function cx(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,u){u!==0&&(n.drawElementsInstanced(i,d,r,f*o,u),e.update(d,i,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,u);let _=0;for(let p=0;p<u;p++)_+=d[p];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function hx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Nt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ux(n,t,e){let i=new WeakMap,s=new ge;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let L=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],T=0;u===!0&&(T=1),m===!0&&(T=2),_===!0&&(T=3);let S=a.attributes.position.count*T,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let A=new Float32Array(S*E*4*f),v=new _r(A,S,E,f);v.type=In,v.needsUpdate=!0;let w=T*4;for(let I=0;I<f;I++){let U=p[I],B=g[I],X=y[I],D=S*E*4*I;for(let G=0;G<U.count;G++){let $=G*w;u===!0&&(s.fromBufferAttribute(U,G),A[D+$+0]=s.x,A[D+$+1]=s.y,A[D+$+2]=s.z,A[D+$+3]=0),m===!0&&(s.fromBufferAttribute(B,G),A[D+$+4]=s.x,A[D+$+5]=s.y,A[D+$+6]=s.z,A[D+$+7]=0),_===!0&&(s.fromBufferAttribute(X,G),A[D+$+8]=s.x,A[D+$+9]=s.y,A[D+$+10]=s.z,A[D+$+11]=X.itemSize===4?s.w:1)}}d={count:f,texture:v,size:new At(S,E)},i.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<l.length;_++)u+=l[_];let m=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function dx(n,t,e,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,d=t.get(l,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var fx={[Bc]:"LINEAR_TONE_MAPPING",[kc]:"REINHARD_TONE_MAPPING",[zc]:"CINEON_TONE_MAPPING",[Hc]:"ACES_FILMIC_TONE_MAPPING",[Gc]:"AGX_TONE_MAPPING",[Wc]:"NEUTRAL_TONE_MAPPING",[Vc]:"CUSTOM_TONE_MAPPING"};function px(n,t,e,i,s,r){let o=new hn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Fe;h.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new be([0,2,0,0,2,0],2));let f=new oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ae(h,f),u=new Nr(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,y=null,T=[],S=!1;this.setSize=function(E,A){o.setSize(E,A),a!==null&&a.setSize(E,A),c!==null&&c.setSize(E,A);for(let v=0;v<T.length;v++){let w=T[v];w.setSize&&w.setSize(E,A)}},this.setEffects=function(E){T=E,S=T.length>0&&T[0].isRenderPass===!0;let A=o.width,v=o.height;T.length>0&&a===null&&(a=new hn(A,v,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),c=new hn(A,v,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&T.some(L=>L.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new ri(A,v),r===!0&&(l.format=li,l.type=Yi)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let L=0;L<T.length;L++){let I=T[L];I.setSize&&I.setSize(A,v),w&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(E,A){if(p||E.toneMapping===kn&&T.length===0)return!1;if(y=A,A!==null){let v=A.width,w=A.height;(o.width!==v||o.height!==w)&&this.setSize(v,w)}return S===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=kn,!0},this.hasRenderPass=function(){return S},this.end=function(E,A){E.toneMapping=g,p=!0;let v=o,w=a;for(let L=0;L<T.length;L++){let I=T[L];I.enabled!==!1&&(I.render(E,w,v,A),I.needsSwap!==!1&&(v=w,w=w===a?c:a))}if(m!==E.outputColorSpace||_!==E.toneMapping){m=E.outputColorSpace,_=E.toneMapping,f.defines={},jt.getTransfer(m)===ie&&(f.defines.SRGB_TRANSFER="");let L=fx[_];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(y),E.render(d,u),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var wf=new Qe,Ef=new ri(1,1),Tf=new Ar(1),Af=new _r,Cf=new ta,Rf=new Er,nf=[],sf=[],rf=new Float32Array(16),of=new Float32Array(9),af=new Float32Array(4);function ks(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=nf[s];if(r===void 0&&(r=new Float32Array(s),nf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ce(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Re(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function fl(n,t){let e=sf[t];e===void 0&&(e=new Int32Array(t),sf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function mx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2fv(this.addr,t),Re(e,t)}}function _x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;n.uniform3fv(this.addr,t),Re(e,t)}}function xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4fv(this.addr,t),Re(e,t)}}function yx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;af.set(i),n.uniformMatrix2fv(this.addr,!1,af),Re(e,i)}}function vx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;of.set(i),n.uniformMatrix3fv(this.addr,!1,of),Re(e,i)}}function bx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;rf.set(i),n.uniformMatrix4fv(this.addr,!1,rf),Re(e,i)}}function Mx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2iv(this.addr,t),Re(e,t)}}function wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3iv(this.addr,t),Re(e,t)}}function Ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4iv(this.addr,t),Re(e,t)}}function Tx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2uiv(this.addr,t),Re(e,t)}}function Cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3uiv(this.addr,t),Re(e,t)}}function Rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4uiv(this.addr,t),Re(e,t)}}function pl(n){return n.version===0&&(n.compareFunction=eh,n.needsUpdate=!0),n}function Ix(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=pl(Ef):r=wf,e.setTexture2D(t||r,s)}function Px(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Cf,s)}function Lx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=pl(Tf):r=Rf,e.setTextureCube(t||r,s)}function Dx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Af,s)}function Nx(n){switch(n){case 5126:return mx;case 35664:return gx;case 35665:return _x;case 35666:return xx;case 35674:return yx;case 35675:return vx;case 35676:return bx;case 5124:case 35670:return Mx;case 35667:case 35671:return Sx;case 35668:case 35672:return wx;case 35669:case 35673:return Ex;case 5125:return Tx;case 36294:return Ax;case 36295:return Cx;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}function Ux(n,t){n.uniform1fv(this.addr,t)}function Ox(n,t){let e=ks(t,this.size,2);n.uniform2fv(this.addr,e)}function Fx(n,t){let e=ks(t,this.size,3);n.uniform3fv(this.addr,e)}function Bx(n,t){let e=ks(t,this.size,4);n.uniform4fv(this.addr,e)}function kx(n,t){let e=ks(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function zx(n,t){let e=ks(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Hx(n,t){let e=ks(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Vx(n,t){n.uniform1iv(this.addr,t)}function Gx(n,t){n.uniform2iv(this.addr,t)}function Wx(n,t){n.uniform3iv(this.addr,t)}function Xx(n,t){n.uniform4iv(this.addr,t)}function $x(n,t){n.uniform1uiv(this.addr,t)}function qx(n,t){n.uniform2uiv(this.addr,t)}function Yx(n,t){n.uniform3uiv(this.addr,t)}function Zx(n,t){n.uniform4uiv(this.addr,t)}function jx(n,t,e){let i=this.cache,s=t.length,r=fl(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=pl(Ef):o=wf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Jx(n,t,e){let i=this.cache,s=t.length,r=fl(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cf,r[o])}function Kx(n,t,e){let i=this.cache,s=t.length,r=fl(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=pl(Tf):o=Rf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Qx(n,t,e){let i=this.cache,s=t.length,r=fl(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Af,r[o])}function ty(n){switch(n){case 5126:return Ux;case 35664:return Ox;case 35665:return Fx;case 35666:return Bx;case 35674:return kx;case 35675:return zx;case 35676:return Hx;case 5124:case 35670:return Vx;case 35667:case 35671:return Gx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return $x;case 36294:return qx;case 36295:return Yx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return Qx}}var vh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Nx(e.type)}},bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ty(e.type)}},Mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},xh=/(\w+)(\])?(\[|\.)?/g;function lf(n,t){n.seq.push(t),n.map[t.id]=t}function ey(n,t,e){let i=n.name,s=i.length;for(xh.lastIndex=0;;){let r=xh.exec(i),o=xh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){lf(e,l===void 0?new vh(a,n,t):new bh(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Mh(a),lf(e,f)),e=f}}}var Bs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);ey(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function cf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ny=37297,iy=0;function sy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var hf=new Ot;function ry(n){jt._getMatrix(hf,jt.workingColorSpace,n);let t=`mat3( ${hf.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(n)){case pr:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return Rt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function uf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+sy(n.getShaderSource(t),a)}else return r}function oy(n,t){let e=ry(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ay={[Bc]:"Linear",[kc]:"Reinhard",[zc]:"Cineon",[Hc]:"ACESFilmic",[Gc]:"AgX",[Wc]:"Neutral",[Vc]:"Custom"};function ly(n,t){let e=ay[t];return e===void 0?(Rt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hl=new F;function cy(){jt.getLuminanceCoefficients(hl);let n=hl.x.toFixed(4),t=hl.y.toFixed(4),e=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function uy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function dy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function qr(n){return n!==""}function df(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ff(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(n){return n.replace(fy,py)}function py(n,t){let e=Gt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sh(e)}var my=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pf(n){return n.replace(my,gy)}function gy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var _y={[Br]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function xy(n){return _y[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yy={[Os]:"ENVMAP_MODE_REFRACTION"};function vy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":yy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var by={[Fc]:"ENVMAP_BLENDING_MULTIPLY",[Ld]:"ENVMAP_BLENDING_MIX",[Dd]:"ENVMAP_BLENDING_ADD"};function My(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":by[n.combine]||"ENVMAP_BLENDING_NONE"}function Sy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=xy(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=vy(e),f=My(e),d=hy(e),u=uy(r),m=s.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(qr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(qr).join(`
`),p.length>0&&(p+=`
`)):(_=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),p=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==kn?ly("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,oy("linearToOutputTexel",e.outputColorSpace),cy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qr).join(`
`)),o=Sh(o),o=df(o,e),o=ff(o,e),a=Sh(a),a=df(a,e),a=ff(a,e),o=pf(o),a=pf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+_+o,T=g+p+a,S=cf(s,s.VERTEX_SHADER,y),E=cf(s,s.FRAGMENT_SHADER,T);s.attachShader(m,S),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(I){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(S)||"",X=s.getShaderInfoLog(E)||"",D=U.trim(),G=B.trim(),$=X.trim(),V=!0,et=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,S,E);else{let q=uf(s,S,"vertex"),tt=uf(s,E,"fragment");Nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+q+`
`+tt)}else D!==""?Rt("WebGLProgram: Program Info Log:",D):(G===""||$==="")&&(et=!1);et&&(I.diagnostics={runnable:V,programLog:D,vertexShader:{log:G,prefix:_},fragmentShader:{log:$,prefix:p}})}s.deleteShader(S),s.deleteShader(E),v=new Bs(s,m),w=dy(s,m)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,ny)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=iy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=E,this}var wy=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Eh(t),e.set(t,i)),i}},Eh=class{constructor(t){this.id=wy++,this.code=t,this.usedTimes=0}};function Ey(n){return n===Ii||n===Wr||n===Xr}function Ty(n,t,e,i,s,r){let o=new Cs,a=new wh,c=new Set,l=[],h=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,w,L,I,U,B){let X=I.fog,D=U.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=t.get(v.envMap||G,$),et=d[v.type],q=i.precision;v.precision!==null&&(q=i.getMaxPrecision(v.precision),q!==v.precision&&Rt("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let tt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,nt=tt!==void 0?tt.length:0,wt=0;D.morphAttributes.position!==void 0&&(wt=1),D.morphAttributes.normal!==void 0&&(wt=2),D.morphAttributes.color!==void 0&&(wt=3);let Bt,J,_t,bt;if(et){let mt=Hn[et];Bt=mt.vertexShader,J=mt.fragmentShader}else{Bt=v.vertexShader,J=v.fragmentShader;let mt=a.getVertexShaderStage(v),oe=a.getFragmentShaderStage(v);a.update(v,mt,oe),_t=mt.id,bt=oe.id}let It=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),zt=U.isInstancedMesh===!0,Me=U.isBatchedMesh===!0,Lt=!!v.map,re=!!v.matcap,ae=!!V,qt=ae&&V.isPMREMTexture===!0,Be=!!v.aoMap,Ee=!!v.lightMap,en=!!v.bumpMap&&v.wireframe===!1,xe=!!v.normalMap,Dn=!!v.displacementMap,Pe=!!v.emissiveMap,pn=!!v.metalnessMap,mn=!!v.roughnessMap,gn=v.anisotropy>0,O=v.clearcoat>0,_n=v.diffuseRoughness>0,pe=v.dispersion>0,me=v.retroreflectivity>0,pt=v.iridescence>0,Te=v.sheen>0,Pt=v.transmission>0,Ft=gn&&!!v.anisotropyMap,C=O&&!!v.clearcoatMap,b=O&&!!v.clearcoatNormalMap,z=O&&!!v.clearcoatRoughnessMap,it=_n&&!!v.diffuseRoughnessMap,Q=pt&&!!v.iridescenceMap,ot=pt&&!!v.iridescenceThicknessMap,ut=Te&&!!v.sheenColorMap,Z=Te&&!!v.sheenRoughnessMap,j=!!v.specularMap,lt=!!v.specularColorMap,P=!!v.specularIntensityMap,K=Pt&&!!v.transmissionMap,Y=Pt&&!!v.thicknessMap,ct=!!v.gradientMap,rt=!!v.alphaMap,at=v.alphaTest>0,Tt=!!v.alphaHash,Vt=!!v.extensions,st=kn;v.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(st=n.toneMapping);let Ct=qt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ht={shaderID:et,shaderType:v.type,shaderName:v.name,vertexShader:Bt,fragmentShader:J,defines:v.defines,customVertexShaderID:_t,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:Me,batchingColor:Me&&U._colorsTexture!==null,instancing:zt,instancingColor:zt&&U.instanceColor!==null,instancingMorph:zt&&U.morphTexture!==null,outputColorSpace:It===null?n.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Lt,matcap:re,envMap:ae,envMapMode:ae&&V.mapping,envMapPMREM:qt,envMapMaxLod:qt?Ct.length-1:null,envMapSize:qt?Ct[0].width:null,aoMap:Be,lightMap:Ee,bumpMap:en,normalMap:xe,displacementMap:Dn,emissiveMap:Pe,normalMapObjectSpace:xe&&v.normalMapType===Od,normalMapTangentSpace:xe&&v.normalMapType===al,packedNormalMap:xe&&v.normalMapType===al&&Ey(v.normalMap.format),metalnessMap:pn,roughnessMap:mn,anisotropy:gn,anisotropyMap:Ft,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:_n,diffuseRoughnessMap:it,dispersion:pe,retroreflection:me,iridescence:pt,iridescenceMap:Q,iridescenceThicknessMap:ot,sheen:Te,sheenColorMap:ut,sheenRoughnessMap:Z,specularMap:j,specularColorMap:lt,specularIntensityMap:P,transmission:Pt,transmissionMap:K,thicknessMap:Y,gradientMap:ct,opaque:v.transparent===!1&&v.blending===Us&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:at,alphaHash:Tt,combine:v.combine,mapUv:Lt&&u(v.map.channel),aoMapUv:Be&&u(v.aoMap.channel),lightMapUv:Ee&&u(v.lightMap.channel),bumpMapUv:en&&u(v.bumpMap.channel),normalMapUv:xe&&u(v.normalMap.channel),displacementMapUv:Dn&&u(v.displacementMap.channel),emissiveMapUv:Pe&&u(v.emissiveMap.channel),metalnessMapUv:pn&&u(v.metalnessMap.channel),roughnessMapUv:mn&&u(v.roughnessMap.channel),anisotropyMapUv:Ft&&u(v.anisotropyMap.channel),clearcoatMapUv:C&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&u(v.sheenRoughnessMap.channel),specularMapUv:j&&u(v.specularMap.channel),specularColorMapUv:lt&&u(v.specularColorMap.channel),specularIntensityMapUv:P&&u(v.specularIntensityMap.channel),transmissionMapUv:K&&u(v.transmissionMap.channel),thicknessMapUv:Y&&u(v.thicknessMap.channel),alphaMapUv:rt&&u(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(xe||gn),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(Lt||rt),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&xe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:wt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:B.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:Lt&&v.map.isVideoTexture===!0&&jt.getTransfer(v.map.colorSpace)===ie,decodeVideoTextureEmissive:Pe&&v.emissiveMap.isVideoTexture===!0&&jt.getTransfer(v.emissiveMap.colorSpace)===ie,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===nn,flipSided:v.side===tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Vt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&v.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function _(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)w.push(L),w.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(p(w,v),g(w,v),w.push(n.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function p(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function g(v,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let w=d[v.type],L;if(w){let I=Hn[w];L=Zd.clone(I.uniforms)}else L=v.uniforms;return L}function T(v,w){let L=h.get(w);return L!==void 0?++L.usedTimes:(L=new Sy(n,w,v,s),l.push(L),h.set(w,L)),L}function S(v){if(--v.usedTimes===0){let w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function A(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:E,programs:l,dispose:A}}function Ay(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Cy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function gf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function _f(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,m,_,p,g){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:u,material:m,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},n[t]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=m,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=p,y.group=g),t++,y}function c(d,u,m,_,p,g,y){y.reversedDepth===!0&&(p=-p);let T=a(d,u,m,_,p,g);m.transmission>0?i.push(T):m.transparent===!0?s.push(T):e.push(T)}function l(d,u,m,_,p,g){let y=a(d,u,m,_,p,g);m.transmission>0?i.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,u){e.length>1&&e.sort(d||Cy),i.length>1&&i.sort(u||gf),s.length>1&&s.sort(u||gf)}function f(){for(let d=t,u=n.length;d<u;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function Ry(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new _f,n.set(i,[o])):s>=r.length?(o=new _f,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Iy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Ut};break;case"SpotLight":e={position:new F,direction:new F,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function Py(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ly=0;function Dy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ny(n){let t=new Iy,e=Py(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);let s=new F,r=new ce,o=new ce;function a(l){let h=0,f=0,d=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let u=0,m=0,_=0,p=0,g=0,y=0,T=0,S=0,E=0,A=0,v=0,w=0,L=0,I=0;l.sort(Dy);for(let B=0,X=l.length;B<X;B++){let D=l[B],G=D.color,$=D.intensity,V=D.distance,et=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ii?et=D.shadow.map.texture:et=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*$,f+=G.g*$,d+=G.b*$;else if(D.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(D.sh.coefficients[q],$);I++}else if(D.isSunLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let tt=D.shadow,nt=e.get(D);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[m]=nt,i.sunShadowMap[m]=et;let wt=tt.getViewportCount();for(let Bt=0;Bt<wt;Bt++)i.sunShadowMatrix[_+Bt]=tt.getMatrix(Bt),i.sunShadowCascade[_+Bt]=tt._cascadeData[Bt];_+=wt,m++}i.sun[u]=q,u++}else if(D.isDirectionalLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let tt=D.shadow,nt=e.get(D);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,i.directionalShadow[p]=nt,i.directionalShadowMap[p]=et,i.directionalShadowMatrix[p]=D.shadow.matrix,E++}i.directional[p]=q,p++}else if(D.isSpotLight){let q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(G).multiplyScalar($),q.distance=V,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[y]=q;let tt=D.shadow;if(D.map&&(i.spotLightMap[w]=D.map,w++,tt.updateMatrices(D),D.castShadow&&L++),i.spotLightMatrix[y]=tt.matrix,D.castShadow){let nt=e.get(D);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,i.spotShadow[y]=nt,i.spotShadowMap[y]=et,v++}y++}else if(D.isRectAreaLight){let q=t.get(D);q.color.copy(G).multiplyScalar($),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[T]=q,T++}else if(D.isPointLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){let tt=D.shadow,nt=e.get(D);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,nt.shadowCameraNear=tt.camera.near,nt.shadowCameraFar=tt.camera.far,i.pointShadow[g]=nt,i.pointShadowMap[g]=et,i.pointShadowMatrix[g]=D.shadow.matrix,A++}i.point[g]=q,g++}else if(D.isHemisphereLight){let q=t.get(D);q.skyColor.copy(D.color).multiplyScalar($),q.groundColor.copy(D.groundColor).multiplyScalar($),i.hemi[S]=q,S++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let U=i.hash;(U.sunLength!==u||U.directionalLength!==p||U.pointLength!==g||U.spotLength!==y||U.rectAreaLength!==T||U.hemiLength!==S||U.numSunShadows!==m||U.numDirectionalShadows!==E||U.numPointShadows!==A||U.numSpotShadows!==v||U.numSpotMaps!==w||U.numLightProbes!==I)&&(i.sun.length=u,i.directional.length=p,i.spot.length=y,i.rectArea.length=T,i.point.length=g,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-L,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=I,U.sunLength=u,U.directionalLength=p,U.pointLength=g,U.spotLength=y,U.rectAreaLength=T,U.hemiLength=S,U.numSunShadows=m,U.numDirectionalShadows=E,U.numPointShadows=A,U.numSpotShadows=v,U.numSpotMaps=w,U.numLightProbes=I,i.version=Ly++)}function c(l,h){let f=0,d=0,u=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let y=0,T=l.length;y<T;y++){let S=l[y];if(S.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),f++}else if(S.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(S.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),u++}else if(S.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:i}}function xf(n){let t=new Ny(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function c(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Uy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new xf(n),t.set(s,[a])):r>=o.length?(a=new xf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fy=`uniform sampler2D shadow_pass;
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
}`,By=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],ky=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],yf=new ce,$r=new F,yh=new F;function zy(n,t,e){let i=new Mi,s=new At,r=new At,o=new ge,a=new aa,c=new la,l={},h=e.maxTextureSize,f={[Ri]:tn,[tn]:Ri,[nn]:nn},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Oy,fragmentShader:Fy}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new Fe;m.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ae(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Br;let g=this.type;this.render=function(A,v,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===fd&&(Rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Br);let L=n.getRenderTarget(),I=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Xi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let X=g!==this.type;X&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=A.length;D<G;D++){let $=A[D],V=$.shadow;if(V===void 0){Rt("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let et=V.getFrameExtents();s.multiply(et),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,V.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||X===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ns){if($.isPointLight){Rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new hn(s.x,s.y,{format:Ii,type:Pn,minFilter:Ke,magFilter:Ke,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new ri(s.x,s.y,In),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=ei,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ue,V.map.depthTexture.magFilter=Ue}else $.isPointLight?(V.map=new Yr(s.x),V.map.depthTexture=new Ar(s.x,Rn)):(V.map=new hn(s.x,s.y),V.map.depthTexture=new ri(s.x,s.y,Rn)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=ei,this.type===Br?(V.map.depthTexture.compareFunction=q?th:Qc,V.map.depthTexture.minFilter=Ke,V.map.depthTexture.magFilter=Ke):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ue,V.map.depthTexture.magFilter=Ue);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let tt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,w);let nt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let wt=0;wt<tt;wt++){let Bt=V.getCamera(wt);if($.isPointLight){let J=V.camera,_t=V.matrix,bt=$.distance||J.far;bt!==J.far&&(J.far=bt,J.updateProjectionMatrix()),$r.setFromMatrixPosition($.matrixWorld),J.position.copy($r),yh.copy(J.position),yh.add(By[wt]),J.up.copy(ky[wt]),J.lookAt(yh),J.updateMatrixWorld(),_t.makeTranslation(-$r.x,-$r.y,-$r.z),yf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),V._frustum.setFromProjectionMatrix(yf,J.coordinateSystem,J.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,wt),n.clear();else{wt===0&&(n.setRenderTarget(V.map),n.clear());let J=V.getViewport(wt);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),B.viewport(o)}i=V.getFrustum(wt),S(v,w,Bt,$,nt,this.type)}V.isPointLightShadow!==!0&&this.type===Ns&&y(V,w),V.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(L,I,U)};function y(A,v){let w=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null?A.mapPass=new hn(s.x,s.y,{format:Ii,type:Pn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(v,null,w,d,_,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(v,null,w,u,_,null)}function T(A,v,w,L){let I=null,U=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)I=U;else if(I=w.isPointLight===!0?c:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=I.uuid,X=v.uuid,D=l[B];D===void 0&&(D={},l[B]=D);let G=D[X];G===void 0&&(G=I.clone(),D[X]=G,v.addEventListener("dispose",E)),I=G}if(I.visible=v.visible,I.wireframe=v.wireframe,L===Ns?I.side=v.shadowSide!==null?v.shadowSide:v.side:I.side=v.shadowSide!==null?v.shadowSide:f[v.side],I.alphaMap=v.alphaMap,I.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,I.map=v.map,I.clipShadows=v.clipShadows,I.clippingPlanes=v.clippingPlanes,I.clipIntersection=v.clipIntersection,I.displacementMap=v.displacementMap,I.displacementScale=v.displacementScale,I.displacementBias=v.displacementBias,I.wireframeLinewidth=v.wireframeLinewidth,I.linewidth=v.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=n.properties.get(I);B.light=w}return I}function S(A,v,w,L,I,U){if(A.visible===!1)return;if(A.layers.test(I)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===Ns)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let D=t.update(A),G=A.material;if(Array.isArray(G)){let $=D.groups;for(let V=0,et=$.length;V<et;V++){let q=$[V],tt=G[q.materialIndex];if(tt&&tt.visible){let nt=T(A,tt,L,U);A.onBeforeShadow(n,A,v,w,D,nt,q),n.renderBufferDirect(w,null,D,nt,A,q),A.onAfterShadow(n,A,v,w,D,nt,q)}}}else if(G.visible){let $=T(A,G,L,U);A.onBeforeShadow(n,A,v,w,D,$,null),n.renderBufferDirect(w,null,D,$,A,null),A.onAfterShadow(n,A,v,w,D,$,null)}}let X=A.children;for(let D=0,G=X.length;D<G;D++)S(X[D],v,w,L,I,U)}function E(A){A.target.removeEventListener("dispose",E);for(let w in l){let L=l[w],I=A.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function Hy(n,t){function e(){let P=!1,K=new ge,Y=null,ct=new ge(0,0,0,0);return{setMask:function(rt){Y!==rt&&!P&&(n.colorMask(rt,rt,rt,rt),Y=rt)},setLocked:function(rt){P=rt},setClear:function(rt,at,Tt,Vt,st){st===!0&&(rt*=Vt,at*=Vt,Tt*=Vt),K.set(rt,at,Tt,Vt),ct.equals(K)===!1&&(n.clearColor(rt,at,Tt,Vt),ct.copy(K))},reset:function(){P=!1,Y=null,ct.set(-1,0,0,0)}}}function i(){let P=!1,K=!1,Y=null,ct=null,rt=null;return{setReversed:function(at){if(K!==at){let Tt=t.get("EXT_clip_control");at?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),K=at;let Vt=rt;rt=null,this.setClear(Vt)}},getReversed:function(){return K},setTest:function(at){at?xt(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(at){Y!==at&&!P&&(n.depthMask(at),Y=at)},setFunc:function(at){if(K&&(at=$d[at]),ct!==at){switch(at){case Vo:n.depthFunc(n.NEVER);break;case Go:n.depthFunc(n.ALWAYS);break;case Wo:n.depthFunc(n.LESS);break;case Ss:n.depthFunc(n.LEQUAL);break;case Xo:n.depthFunc(n.EQUAL);break;case $o:n.depthFunc(n.GEQUAL);break;case qo:n.depthFunc(n.GREATER);break;case Yo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=at}},setLocked:function(at){P=at},setClear:function(at){rt!==at&&(rt=at,K&&(at=1-at),n.clearDepth(at))},reset:function(){P=!1,Y=null,ct=null,rt=null,K=!1}}}function s(){let P=!1,K=null,Y=null,ct=null,rt=null,at=null,Tt=null,Vt=null,st=null;return{setTest:function(Ct){P||(Ct?xt(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(Ct){K!==Ct&&!P&&(n.stencilMask(Ct),K=Ct)},setFunc:function(Ct,Ht,mt){(Y!==Ct||ct!==Ht||rt!==mt)&&(n.stencilFunc(Ct,Ht,mt),Y=Ct,ct=Ht,rt=mt)},setOp:function(Ct,Ht,mt){(at!==Ct||Tt!==Ht||Vt!==mt)&&(n.stencilOp(Ct,Ht,mt),at=Ct,Tt=Ht,Vt=mt)},setLocked:function(Ct){P=Ct},setClear:function(Ct){st!==Ct&&(n.clearStencil(Ct),st=Ct)},reset:function(){P=!1,K=null,Y=null,ct=null,rt=null,at=null,Tt=null,Vt=null,st=null}}}let r=new e,o=new i,a=new s,c={},l=new WeakMap,h={},f={},d={},u=new WeakMap,m=[],_=null,p=!1,g=null,y=null,T=null,S=null,E=null,A=null,v=null,w=new Ut(0,0,0),L=0,I=!1,U=null,B=null,X=null,D=null,G=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,et=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=et>=1):q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=et>=2);let tt=null,nt={},wt=n.getParameter(n.SCISSOR_BOX),Bt=n.getParameter(n.VIEWPORT),J=new ge().fromArray(wt),_t=new ge().fromArray(Bt);function bt(P,K,Y,ct){let rt=new Uint8Array(4),at=n.createTexture();n.bindTexture(P,at),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Tt=0;Tt<Y;Tt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,rt):n.texImage2D(K+Tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,rt);return at}let It={};It[n.TEXTURE_2D]=bt(n.TEXTURE_2D,n.TEXTURE_2D,1),It[n.TEXTURE_CUBE_MAP]=bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[n.TEXTURE_2D_ARRAY]=bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),It[n.TEXTURE_3D]=bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(n.DEPTH_TEST),o.setFunc(Ss),en(!1),xe(Pc),xt(n.CULL_FACE),Be(Xi);function xt(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function zt(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function Me(P,K){return d[P]!==K?(n.bindFramebuffer(P,K),d[P]=K,P===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=K),P===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=K),!0):!1}function Lt(P,K){let Y=m,ct=!1;if(P){Y=u.get(K),Y===void 0&&(Y=[],u.set(K,Y));let rt=P.textures;if(Y.length!==rt.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let at=0,Tt=rt.length;at<Tt;at++)Y[at]=n.COLOR_ATTACHMENT0+at;Y.length=rt.length,ct=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,ct=!0);ct&&n.drawBuffers(Y)}function re(P){return _!==P?(n.useProgram(P),_=P,!0):!1}let ae={[$i]:n.FUNC_ADD,[md]:n.FUNC_SUBTRACT,[gd]:n.FUNC_REVERSE_SUBTRACT};ae[_d]=n.MIN,ae[xd]=n.MAX;let qt={[yd]:n.ZERO,[vd]:n.ONE,[bd]:n.SRC_COLOR,[Uc]:n.SRC_ALPHA,[Ad]:n.SRC_ALPHA_SATURATE,[Ed]:n.DST_COLOR,[Sd]:n.DST_ALPHA,[Md]:n.ONE_MINUS_SRC_COLOR,[Oc]:n.ONE_MINUS_SRC_ALPHA,[Td]:n.ONE_MINUS_DST_COLOR,[wd]:n.ONE_MINUS_DST_ALPHA,[Cd]:n.CONSTANT_COLOR,[Rd]:n.ONE_MINUS_CONSTANT_COLOR,[Id]:n.CONSTANT_ALPHA,[Pd]:n.ONE_MINUS_CONSTANT_ALPHA};function Be(P,K,Y,ct,rt,at,Tt,Vt,st,Ct){if(P===Xi){p===!0&&(zt(n.BLEND),p=!1);return}if(p===!1&&(xt(n.BLEND),p=!0),P!==pd){if(P!==g||Ct!==I){if((y!==$i||E!==$i)&&(n.blendEquation(n.FUNC_ADD),y=$i,E=$i),Ct)switch(P){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lc:n.blendFunc(n.ONE,n.ONE);break;case Dc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Nt("WebGLState: Invalid blending: ",P);break}else switch(P){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dc:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",P);break}T=null,S=null,A=null,v=null,w.set(0,0,0),L=0,g=P,I=Ct}return}rt=rt||K,at=at||Y,Tt=Tt||ct,(K!==y||rt!==E)&&(n.blendEquationSeparate(ae[K],ae[rt]),y=K,E=rt),(Y!==T||ct!==S||at!==A||Tt!==v)&&(n.blendFuncSeparate(qt[Y],qt[ct],qt[at],qt[Tt]),T=Y,S=ct,A=at,v=Tt),(Vt.equals(w)===!1||st!==L)&&(n.blendColor(Vt.r,Vt.g,Vt.b,st),w.copy(Vt),L=st),g=P,I=!1}function Ee(P,K){P.side===nn?zt(n.CULL_FACE):xt(n.CULL_FACE);let Y=P.side===tn;K&&(Y=!Y),en(Y),P.blending===Us&&P.transparent===!1?Be(Xi):Be(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let ct=P.stencilWrite;a.setTest(ct),ct&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Pe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function en(P){U!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),U=P)}function xe(P){P!==ud?(xt(n.CULL_FACE),P!==B&&(P===Pc?n.cullFace(n.BACK):P===dd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),B=P}function Dn(P){P!==X&&(V&&n.lineWidth(P),X=P)}function Pe(P,K,Y){P?(xt(n.POLYGON_OFFSET_FILL),(D!==K||G!==Y)&&(D=K,G=Y,o.getReversed()&&(K=-K,Y=-Y),n.polygonOffset(K,Y))):zt(n.POLYGON_OFFSET_FILL)}function pn(P){P?xt(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function mn(P){P===void 0&&(P=n.TEXTURE0+$-1),tt!==P&&(n.activeTexture(P),tt=P)}function gn(P,K,Y){Y===void 0&&(tt===null?Y=n.TEXTURE0+$-1:Y=tt);let ct=nt[Y];ct===void 0&&(ct={type:void 0,texture:void 0},nt[Y]=ct),(ct.type!==P||ct.texture!==K)&&(tt!==Y&&(n.activeTexture(Y),tt=Y),n.bindTexture(P,K||It[P]),ct.type=P,ct.texture=K)}function O(){let P=nt[tt];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function _n(){try{n.compressedTexImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function pe(){try{n.compressedTexImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function me(){try{n.texSubImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function pt(){try{n.texSubImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function Te(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function Pt(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function Ft(){try{n.texStorage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function C(){try{n.texStorage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function b(){try{n.texImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function z(){try{n.texImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function it(P){return f[P]!==void 0?f[P]:n.getParameter(P)}function Q(P,K){f[P]!==K&&(n.pixelStorei(P,K),f[P]=K)}function ot(P){J.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function ut(P){_t.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),_t.copy(P))}function Z(P,K){let Y=l.get(K);Y===void 0&&(Y=new WeakMap,l.set(K,Y));let ct=Y.get(P);ct===void 0&&(ct=n.getUniformBlockIndex(K,P.name),n.uniformBlockBinding(K,ct,ct),Y.set(P,ct))}function j(P,K,Y){let rt=l.get(K).get(P);c[rt]!==Y&&(n.bindBufferBase(n.UNIFORM_BUFFER,rt,Y),c[rt]=Y)}function lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},tt=null,nt={},d={},c={},u=new WeakMap,m=[],_=null,p=!1,g=null,y=null,T=null,S=null,E=null,A=null,v=null,w=new Ut(0,0,0),L=0,I=!1,U=null,B=null,X=null,D=null,G=null,J.set(0,0,n.canvas.width,n.canvas.height),_t.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:zt,bindFramebuffer:Me,drawBuffers:Lt,useProgram:re,setBlending:Be,setMaterial:Ee,setFlipSided:en,setCullFace:xe,setLineWidth:Dn,setPolygonOffset:Pe,setScissorTest:pn,activeTexture:mn,bindTexture:gn,unbindTexture:O,compressedTexImage2D:_n,compressedTexImage3D:pe,texImage2D:b,texImage3D:z,pixelStorei:Q,getParameter:it,updateUBOMapping:Z,uniformBlockBinding:j,texStorage2D:Ft,texStorage3D:C,texSubImage2D:me,texSubImage3D:pt,compressedTexSubImage2D:Te,compressedTexSubImage3D:Pt,scissor:ot,viewport:ut,reset:lt}}function Vy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,h=new WeakMap,f=new Set,d,u=new WeakMap,m=new Set,_=new FinalizationRegistry(C=>m.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return p?new OffscreenCanvas(C,b):mr("canvas")}function y(C,b,z){let it=1,Q=Ft(C);if((Q.width>z||Q.height>z)&&(it=z/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ot=Math.floor(it*Q.width),ut=Math.floor(it*Q.height);d===void 0&&(d=g(ot,ut));let Z=b?g(ot,ut):d;return Z.width=ot,Z.height=ut,Z.getContext("2d").drawImage(C,0,0,ot,ut),Rt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ot+"x"+ut+")."),Z}else return"data"in C&&Rt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function T(C){return C.generateMipmaps}function S(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(C,b,z,it,Q,ot=!1){if(C!==null){if(n[C]!==void 0)return n[C];Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ut;it&&(ut=t.get("EXT_texture_norm16"),ut||Rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===n.RED&&(z===n.FLOAT&&(Z=n.R32F),z===n.HALF_FLOAT&&(Z=n.R16F),z===n.UNSIGNED_BYTE&&(Z=n.R8),z===n.UNSIGNED_SHORT&&ut&&(Z=ut.R16_EXT),z===n.SHORT&&ut&&(Z=ut.R16_SNORM_EXT)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.R8UI),z===n.UNSIGNED_SHORT&&(Z=n.R16UI),z===n.UNSIGNED_INT&&(Z=n.R32UI),z===n.BYTE&&(Z=n.R8I),z===n.SHORT&&(Z=n.R16I),z===n.INT&&(Z=n.R32I)),b===n.RG&&(z===n.FLOAT&&(Z=n.RG32F),z===n.HALF_FLOAT&&(Z=n.RG16F),z===n.UNSIGNED_BYTE&&(Z=n.RG8),z===n.UNSIGNED_SHORT&&ut&&(Z=ut.RG16_EXT),z===n.SHORT&&ut&&(Z=ut.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RG8UI),z===n.UNSIGNED_SHORT&&(Z=n.RG16UI),z===n.UNSIGNED_INT&&(Z=n.RG32UI),z===n.BYTE&&(Z=n.RG8I),z===n.SHORT&&(Z=n.RG16I),z===n.INT&&(Z=n.RG32I)),b===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),z===n.UNSIGNED_INT&&(Z=n.RGB32UI),z===n.BYTE&&(Z=n.RGB8I),z===n.SHORT&&(Z=n.RGB16I),z===n.INT&&(Z=n.RGB32I)),b===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),z===n.UNSIGNED_INT&&(Z=n.RGBA32UI),z===n.BYTE&&(Z=n.RGBA8I),z===n.SHORT&&(Z=n.RGBA16I),z===n.INT&&(Z=n.RGBA32I)),b===n.RGB&&(z===n.UNSIGNED_SHORT&&ut&&(Z=ut.RGB16_EXT),z===n.SHORT&&ut&&(Z=ut.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),b===n.RGBA){let j=ot?pr:jt.getTransfer(Q);z===n.FLOAT&&(Z=n.RGBA32F),z===n.HALF_FLOAT&&(Z=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Z=j===ie?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ut&&(Z=ut.RGBA16_EXT),z===n.SHORT&&ut&&(Z=ut.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(C,b){let z;return C?b===null||b===Rn||b===Yi?z=n.DEPTH24_STENCIL8:b===In?z=n.DEPTH32F_STENCIL8:b===Fs&&(z=n.DEPTH24_STENCIL8,Rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Rn||b===Yi?z=n.DEPTH_COMPONENT24:b===In?z=n.DEPTH_COMPONENT32F:b===Fs&&(z=n.DEPTH_COMPONENT16),z}function w(C,b){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ue&&C.minFilter!==Ke?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function L(C){let b=new WeakRef(C);i.get(C).__ref=b,m.add(b),_.register(C,b,b)}function I(C){let b=i.get(C).__ref;b!==void 0&&(m.delete(b),_.unregister(b))}function U(C){X(C.target)}function B(C){D(C.target)}function X(C){C.removeEventListener("dispose",U),I(C),$(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function D(C){C.removeEventListener("dispose",B),I(C),et(C)}function G(){for(let C of m){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):X(b))}m.clear(),f.clear()}function $(C){let b=i.get(C);if(b.__webglInit===void 0)return;let z=C.source,it=u.get(z);if(it){let Q=it[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(C),Object.keys(it).length===0&&u.delete(z)}i.remove(C)}function V(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let z=C.source,it=u.get(z);delete it[b.__cacheKey],o.memory.textures--}function et(C){let b=i.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let z=C.depthTexture;if(z&&z.renderTarget===C&&X(z),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let ot=0;ot<b.__webglFramebuffer[Q].length;ot++)n.deleteFramebuffer(b.__webglFramebuffer[Q][ot]);else n.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[Q]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let it=C.textures;for(let Q=0,ot=it.length;Q<ot;Q++){let ut=i.get(it[Q]);ut.__webglTexture&&(n.deleteTexture(ut.__webglTexture),o.memory.textures--),i.remove(it[Q])}i.remove(C)}let q=0;function tt(){q=0}function nt(){return q}function wt(C){q=C}function Bt(){let C=q;return C>=s.maxTextures&&Rt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,C}function J(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function _t(C,b){let z=i.get(C);if(C.isVideoTexture&&Te(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let it=C.image;if(it===null)Rt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Rt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(z,C,b);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function bt(C,b){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Ee(z,C,b);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function It(C,b){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Ee(z,C,b);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function xt(C,b){let z=i.get(C);if(C.version>0&&z.__version!==C.version){en(z,C,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}let zt={[Zo]:n.REPEAT,[Un]:n.CLAMP_TO_EDGE,[jo]:n.MIRRORED_REPEAT},Me={[Ue]:n.NEAREST,[Nd]:n.NEAREST_MIPMAP_NEAREST,[kr]:n.NEAREST_MIPMAP_LINEAR,[Ke]:n.LINEAR,[wa]:n.LINEAR_MIPMAP_NEAREST,[ai]:n.LINEAR_MIPMAP_LINEAR},Lt={[Bd]:n.NEVER,[eh]:n.ALWAYS,[kd]:n.LESS,[Qc]:n.LEQUAL,[zd]:n.EQUAL,[th]:n.GEQUAL,[Hd]:n.GREATER,[Vd]:n.NOTEQUAL};function re(C,b){if(b.type===In&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ke||b.magFilter===wa||b.magFilter===kr||b.magFilter===ai||b.minFilter===Ke||b.minFilter===wa||b.minFilter===kr||b.minFilter===ai)&&Rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,zt[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,zt[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,zt[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Me[b.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Me[b.minFilter]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Lt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ue||b.minFilter!==kr&&b.minFilter!==ai||b.type===In&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ae(C,b){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",U),L(b));let it=b.source,Q=u.get(it);Q===void 0&&(Q={},u.set(it,Q));let ot=J(b);if(ot!==C.__cacheKey){Q[ot]===void 0&&(Q[ot]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Q[ot].usedTimes++;let ut=Q[C.__cacheKey];ut!==void 0&&(Q[C.__cacheKey].usedTimes--,ut.usedTimes===0&&V(b)),C.__cacheKey=ot,C.__webglTexture=Q[ot].texture}return z}function qt(C,b,z){return Math.floor(Math.floor(C/z)/b)}function Be(C,b,z,it){let ot=C.updateRanges;if(ot.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,z,it,b.data);else{ot.sort((P,K)=>P.start-K.start);let ut=0;for(let P=1;P<ot.length;P++){let K=ot[ut],Y=ot[P],ct=K.start+K.count,rt=qt(Y.start,b.width,4),at=qt(K.start,b.width,4);Y.start<=ct+1&&rt===at&&qt(Y.start+Y.count-1,b.width,4)===rt?K.count=Math.max(K.count,Y.start+Y.count-K.start):(++ut,ot[ut]=Y)}ot.length=ut+1;let Z=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let P=0,K=ot.length;P<K;P++){let Y=ot[P],ct=Math.floor(Y.start/4),rt=Math.ceil(Y.count/4),at=ct%b.width,Tt=Math.floor(ct/b.width),Vt=rt,st=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,at),e.pixelStorei(n.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(n.TEXTURE_2D,0,at,Tt,Vt,st,z,it,b.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,lt)}}function Ee(C,b,z){let it=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(it=n.TEXTURE_3D);let Q=ae(C,b),ot=b.source;e.bindTexture(it,C.__webglTexture,n.TEXTURE0+z);let ut=i.get(ot);if(ot.version!==ut.__version||Q===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let st=jt.getPrimaries(jt.workingColorSpace),Ct=b.colorSpace===ci?null:jt.getPrimaries(b.colorSpace),Ht=b.colorSpace===ci||st===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let j=y(b.image,!1,s.maxTextureSize);j=Pt(b,j);let lt=r.convert(b.format,b.colorSpace),P=r.convert(b.type),K=A(b.internalFormat,lt,P,b.normalized,b.colorSpace,b.isVideoTexture);re(it,b);let Y,ct=b.mipmaps,rt=b.isVideoTexture!==!0,at=ut.__version===void 0||Q===!0,Tt=ot.dataReady,Vt=w(b,j);if(b.isDepthTexture)K=v(b.format===li,b.type),at&&(rt?e.texStorage2D(n.TEXTURE_2D,1,K,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,K,j.width,j.height,0,lt,P,null));else if(b.isDataTexture)if(ct.length>0){rt&&at&&e.texStorage2D(n.TEXTURE_2D,Vt,K,ct[0].width,ct[0].height);for(let st=0,Ct=ct.length;st<Ct;st++)Y=ct[st],rt?Tt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Y.width,Y.height,lt,P,Y.data):e.texImage2D(n.TEXTURE_2D,st,K,Y.width,Y.height,0,lt,P,Y.data);b.generateMipmaps=!1}else rt?(at&&e.texStorage2D(n.TEXTURE_2D,Vt,K,j.width,j.height),Tt&&Be(b,j,lt,P)):e.texImage2D(n.TEXTURE_2D,0,K,j.width,j.height,0,lt,P,j.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){rt&&at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,K,ct[0].width,ct[0].height,j.depth);for(let st=0,Ct=ct.length;st<Ct;st++)if(Y=ct[st],b.format!==Ln)if(lt!==null)if(rt){if(Tt)if(b.layerUpdates.size>0){let Ht=dh(Y.width,Y.height,b.format,b.type);for(let mt of b.layerUpdates){let oe=Y.data.subarray(mt*Ht/Y.data.BYTES_PER_ELEMENT,(mt+1)*Ht/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,mt,Y.width,Y.height,1,lt,oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,j.depth,lt,Y.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,K,Y.width,Y.height,j.depth,0,Y.data,0,0);else Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Tt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,j.depth,lt,P,Y.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,K,Y.width,Y.height,j.depth,0,lt,P,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{rt&&at&&e.texStorage2D(n.TEXTURE_2D,Vt,K,ct[0].width,ct[0].height);for(let st=0,Ct=ct.length;st<Ct;st++)Y=ct[st],b.format!==Ln?lt!==null?rt?Tt&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,Y.width,Y.height,lt,Y.data):e.compressedTexImage2D(n.TEXTURE_2D,st,K,Y.width,Y.height,0,Y.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Tt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Y.width,Y.height,lt,P,Y.data):e.texImage2D(n.TEXTURE_2D,st,K,Y.width,Y.height,0,lt,P,Y.data)}else if(b.isDataArrayTexture)if(rt){if(at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,K,j.width,j.height,j.depth),Tt)if(b.layerUpdates.size>0){let st=dh(j.width,j.height,b.format,b.type);for(let Ct of b.layerUpdates){let Ht=j.data.subarray(Ct*st/j.data.BYTES_PER_ELEMENT,(Ct+1)*st/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ct,j.width,j.height,1,lt,P,Ht)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,lt,P,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,K,j.width,j.height,j.depth,0,lt,P,j.data);else if(b.isData3DTexture)rt?(at&&e.texStorage3D(n.TEXTURE_3D,Vt,K,j.width,j.height,j.depth),Tt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,lt,P,j.data)):e.texImage3D(n.TEXTURE_3D,0,K,j.width,j.height,j.depth,0,lt,P,j.data);else if(b.isFramebufferTexture){if(at)if(rt)e.texStorage2D(n.TEXTURE_2D,Vt,K,j.width,j.height);else{let st=j.width,Ct=j.height;for(let Ht=0;Ht<Vt;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,K,st,Ct,0,lt,P,null),st>>=1,Ct>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let st=n.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),j.parentNode!==st){st.appendChild(j),f.add(b),st.onpaint=Ct=>{let Ht=Ct.changedElements;for(let mt of f)Ht.includes(mt.image)&&(mt.needsUpdate=!0)},st.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let Ht=n.RGBA,mt=n.RGBA,oe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ht,mt,oe,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ct.length>0){if(rt&&at){let st=Ft(ct[0]);e.texStorage2D(n.TEXTURE_2D,Vt,K,st.width,st.height)}for(let st=0,Ct=ct.length;st<Ct;st++)Y=ct[st],rt?Tt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,lt,P,Y):e.texImage2D(n.TEXTURE_2D,st,K,lt,P,Y);b.generateMipmaps=!1}else if(rt){if(at){let st=Ft(j);e.texStorage2D(n.TEXTURE_2D,Vt,K,st.width,st.height)}Tt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt,P,j)}else e.texImage2D(n.TEXTURE_2D,0,K,lt,P,j);T(b)&&b.mipmapsAutoUpdate===!0&&S(it),ut.__version=ot.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function en(C,b,z){if(b.image.length!==6)return;let it=ae(C,b),Q=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+z);let ot=i.get(Q);if(Q.version!==ot.__version||it===!0){e.activeTexture(n.TEXTURE0+z);let ut=jt.getPrimaries(jt.workingColorSpace),Z=b.colorSpace===ci?null:jt.getPrimaries(b.colorSpace),j=b.colorSpace===ci||ut===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let lt=b.isCompressedTexture||b.image[0].isCompressedTexture,P=b.image[0]&&b.image[0].isDataTexture,K=[];for(let mt=0;mt<6;mt++)!lt&&!P?K[mt]=y(b.image[mt],!0,s.maxCubemapSize):K[mt]=P?b.image[mt].image:b.image[mt],K[mt]=Pt(b,K[mt]);let Y=K[0],ct=r.convert(b.format,b.colorSpace),rt=r.convert(b.type),at=A(b.internalFormat,ct,rt,b.normalized,b.colorSpace),Tt=b.isVideoTexture!==!0,Vt=ot.__version===void 0||it===!0,st=Q.dataReady,Ct=w(b,Y);re(n.TEXTURE_CUBE_MAP,b);let Ht;if(b.isDepthTexture){if(at=v(b.format===li,b.type),Vt)if(Tt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,at,Y.width,Y.height);else for(let mt=0;mt<6;mt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,at,Y.width,Y.height,0,ct,rt,null)}else if(lt){Tt&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,at,Y.width,Y.height);for(let mt=0;mt<6;mt++){Ht=K[mt].mipmaps;for(let oe=0;oe<Ht.length;oe++){let Le=Ht[oe];b.format!==Ln?ct!==null?Tt?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,oe,0,0,Le.width,Le.height,ct,Le.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,oe,at,Le.width,Le.height,0,Le.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,oe,0,0,Le.width,Le.height,ct,rt,Le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,oe,at,Le.width,Le.height,0,ct,rt,Le.data)}}}else{if(Ht=b.mipmaps,Tt&&Vt){Ht.length>0&&Ct++;let mt=Ft(K[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,at,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(P){Tt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,K[mt].width,K[mt].height,ct,rt,K[mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,at,K[mt].width,K[mt].height,0,ct,rt,K[mt].data);for(let oe=0;oe<Ht.length;oe++){let fi=Ht[oe].image[mt].image;Tt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,oe+1,0,0,fi.width,fi.height,ct,rt,fi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,oe+1,at,fi.width,fi.height,0,ct,rt,fi.data)}}else{Tt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,ct,rt,K[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,at,ct,rt,K[mt]);for(let oe=0;oe<Ht.length;oe++){let Le=Ht[oe];Tt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,oe+1,0,0,ct,rt,Le.image[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,oe+1,at,ct,rt,Le.image[mt])}}}T(b)&&b.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ot.__version=Q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function xe(C,b,z,it,Q,ot){let ut=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),j=A(z.internalFormat,ut,Z,z.normalized,z.colorSpace),lt=i.get(b),P=i.get(z);if(P.__renderTarget=b,!lt.__hasExternalTextures){let K=Math.max(1,b.width>>ot),Y=Math.max(1,b.height>>ot);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,ot,j,K,Y,b.depth,0,ut,Z,null):e.texImage2D(Q,ot,j,K,Y,0,ut,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),pt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,Q,P.__webglTexture,0,me(b)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,Q,P.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dn(C,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let it=b.depthTexture,Q=it&&it.isDepthTexture?it.type:null,ot=v(b.stencilBuffer,Q),ut=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me(b),ot,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,me(b),ot,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ot,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,C)}else{let it=b.textures;for(let Q=0;Q<it.length;Q++){let ot=it[Q],ut=r.convert(ot.format,ot.colorSpace),Z=r.convert(ot.type),j=A(ot.internalFormat,ut,Z,ot.normalized,ot.colorSpace);pt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me(b),j,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,me(b),j,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,j,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(C,b,z){let it=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(b.depthTexture);Q.__renderTarget=b;let ot=it?b.depthTexture.image[0]:b.depthTexture.image;(!Q.__webglTexture||ot.width!==b.width||ot.height!==b.height)&&(ot.width=b.width,ot.height=b.height,b.depthTexture.needsUpdate=!0),it?xt(b.depthTexture,0):_t(b.depthTexture,0);let ut=Q.__webglTexture,Z=me(b),j=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,lt=b.depthTexture.format===li?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===ei)pt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,j,ut,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,lt,j,ut,0);else if(b.depthTexture.format===li)pt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,j,ut,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,lt,j,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pn(C){let b=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let it=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),it){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=it}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let it=0;it<6;it++)Pe(b.__webglFramebuffer[it],C,it);else C.texture.mipmaps.length>0?Pe(b.__webglFramebuffer[0],C,0):Pe(b.__webglFramebuffer,C,0);else if(z){b.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[it]),b.__webglDepthbuffer[it]===void 0)b.__webglDepthbuffer[it]=n.createRenderbuffer(),Dn(b.__webglDepthbuffer[it],C,!1);else{let Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ot)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Dn(b.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function mn(C,b,z){let it=i.get(C);b!==void 0&&xe(it.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&pn(C)}function gn(C){let b=C.texture,z=i.get(C),it=i.get(b);C.addEventListener("dispose",B),L(C);let Q=C.textures,ot=C.isWebGLCubeRenderTarget===!0,ut=Q.length>1;if(ut||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=b.version,o.memory.textures++),ot){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let j=0;j<b.mipmaps.length;j++)z.__webglFramebuffer[Z][j]=n.createFramebuffer()}else z.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)z.__webglFramebuffer[Z]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ut)for(let Z=0,j=Q.length;Z<j;Z++){let lt=i.get(Q[Z]);lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&pt(C)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let j=Q[Z];z.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let lt=r.convert(j.format,j.colorSpace),P=r.convert(j.type),K=A(j.internalFormat,lt,P,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),Y=me(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,K,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Dn(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),re(n.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)xe(z.__webglFramebuffer[Z][j],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else xe(z.__webglFramebuffer[Z],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(b)?S(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Z=0,j=Q.length;Z<j;Z++){let lt=Q[Z],P=i.get(lt),K=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,P.__webglTexture),re(K,lt),xe(z.__webglFramebuffer,C,lt,n.COLOR_ATTACHMENT0+Z,K,0),T(lt)&&S(K)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,it.__webglTexture),re(Z,b),b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)xe(z.__webglFramebuffer[j],C,b,n.COLOR_ATTACHMENT0,Z,j);else xe(z.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,Z,0);T(b)?S(Z):b.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&pn(C)}function O(C){let b=C.textures;for(let z=0,it=b.length;z<it;z++){let Q=b[z];if(T(Q)&&Q.mipmapsAutoUpdate===!0){let ot=E(C),ut=i.get(Q).__webglTexture;e.bindTexture(ot,ut),S(ot),e.unbindTexture()}}}let _n=[];function pe(C){if(C.samples>0){if(pt(C)===!1){let b=C.textures,z=C.width,it=C.height,Q=n.COLOR_BUFFER_BIT,ot=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=i.get(C),Z=b.length>1;if(Z)for(let lt=0;lt<b.length;lt++)e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<b.length;lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let P=i.get(b[lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,z,it,0,0,z,it,Q,n.NEAREST),c===!0&&(_n.length=0,_n.push(n.COLOR_ATTACHMENT0+lt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&_n.push(ot),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_n))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let lt=0;lt<b.length;lt++){e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let P=i.get(b[lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,P,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function me(C){return Math.min(s.maxSamples,C.samples)}function pt(C){let b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Te(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Pt(C,b){let z=C.colorSpace,it=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==fr&&z!==ci&&(jt.getTransfer(z)===ie?(it!==Ln||Q!==sn)&&Rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",z)),b}function Ft(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Bt,this.resetTextureUnits=tt,this.getTextureUnits=nt,this.setTextureUnits=wt,this.setTexture2D=_t,this.setTexture2DArray=bt,this.setTexture3D=It,this.setTextureCube=xt,this.rebindTextures=mn,this.setupRenderTarget=gn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=pn,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=pt,this.dispose=G}function Gy(n,t){function e(i,s=ci){let r,o=jt.getTransfer(s);if(i===sn)return n.UNSIGNED_BYTE;if(i===Ta)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Aa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$c)return n.BYTE;if(i===qc)return n.SHORT;if(i===Fs)return n.UNSIGNED_SHORT;if(i===Ea)return n.INT;if(i===Rn)return n.UNSIGNED_INT;if(i===In)return n.FLOAT;if(i===Pn)return n.HALF_FLOAT;if(i===jc)return n.ALPHA;if(i===Jc)return n.RGB;if(i===Ln)return n.RGBA;if(i===ei)return n.DEPTH_COMPONENT;if(i===li)return n.DEPTH_STENCIL;if(i===Kc)return n.RED;if(i===Ca)return n.RED_INTEGER;if(i===Ii)return n.RG;if(i===Ra)return n.RG_INTEGER;if(i===Ia)return n.RGBA_INTEGER;if(i===zr||i===Hr||i===Vr||i===Gr)if(o===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pa||i===La||i===Da||i===Na)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===La)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Da)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Na)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ua||i===Oa||i===Fa||i===Ba||i===ka||i===Wr||i===za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ua||i===Oa)return o===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ba)return r.COMPRESSED_R11_EAC;if(i===ka)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Wr)return r.COMPRESSED_RG11_EAC;if(i===za)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ha||i===Va||i===Ga||i===Wa||i===Xa||i===$a||i===qa||i===Ya||i===Za||i===ja||i===Ja||i===Ka||i===Qa||i===tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ha)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Va)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ga)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$a)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ya)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Za)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ja)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ja)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ka)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tl)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===el||i===nl||i===il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===el)return o===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sl||i===rl||i===Xr||i===ol)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xy=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Cr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Bn({vertexShader:Wy,fragmentShader:Xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new Gi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends An{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,m=null,_=typeof XRWebGLBinding<"u",p=new Th,g={},y=e.getContextAttributes(),T=null,S=null,E=[],A=[],v=new At,w=null,L=null,I=new Ze;I.viewport=new ge;let U=new Ze;U.viewport=new ge;let B=[I,U],X=new va,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let _t=E[J];return _t===void 0&&(_t=new Rs,E[J]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(J){let _t=E[J];return _t===void 0&&(_t=new Rs,E[J]=_t),_t.getGripSpace()},this.getHand=function(J){let _t=E[J];return _t===void 0&&(_t=new Rs,E[J]=_t),_t.getHandSpace()};function $(J){let _t=A.indexOf(J.inputSource);if(_t===-1)return;let bt=E[_t];bt!==void 0&&(bt.update(J.inputSource,J.frame,l||o),bt.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",et);for(let J=0;J<E.length;J++){let _t=A[J];_t!==null&&(A[J]=null,E[J].disconnect(_t))}D=null,G=null,p.reset();for(let J in g)delete g[J];if(t.setRenderTarget(T),u=null,d=null,f=null,s=null,S=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),L!==null){let J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&Rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",et),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,It=null,xt=null;y.depth&&(xt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=y.stencil?li:ei,It=y.stencil?Yi:Rn);let zt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new hn(d.textureWidth,d.textureHeight,{format:Ln,type:sn,depthTexture:new ri(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let bt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new hn(u.framebufferWidth,u.framebufferHeight,{format:Ln,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function et(J){for(let _t=0;_t<J.removed.length;_t++){let bt=J.removed[_t],It=A.indexOf(bt);It>=0&&(A[It]=null,E[It].disconnect(bt))}for(let _t=0;_t<J.added.length;_t++){let bt=J.added[_t],It=A.indexOf(bt);if(It===-1){for(let zt=0;zt<E.length;zt++)if(zt>=A.length){A.push(bt),It=zt;break}else if(A[zt]===null){A[zt]=bt,It=zt;break}if(It===-1)break}let xt=E[It];xt&&xt.connect(bt)}}function q(J,_t){_t===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(_t.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let _t=J.near,bt=J.far;p.texture!==null&&(p.depthNear>0&&(_t=p.depthNear),p.depthFar>0&&(bt=p.depthFar)),X.near=U.near=I.near=_t,X.far=U.far=I.far=bt,(D!==X.near||G!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),D=X.near,G=X.far),X.layers.mask=J.layers.mask|6,I.layers.mask=X.layers.mask&-5,U.layers.mask=X.layers.mask&-3;let It=J.parent,xt=X.cameras;q(X,It);for(let zt=0;zt<xt.length;zt++)q(xt[zt],It);X.projectionMatrix.copy(I.projectionMatrix),X.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),tt(J,X,It)};function tt(J,_t,bt){bt===null?J.matrix.copy(_t.matrixWorld):(J.matrix.copy(bt.matrixWorld),J.matrix.invert(),J.matrix.multiply(_t.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(_t.projectionMatrix),J.projectionMatrixInverse.copy(_t.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ts*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(X)},this.getCameraTexture=function(J){return g[J]};let nt=null;function wt(J,_t){if(h=_t.getViewerPose(l||o),m=_t,h!==null){let bt=h.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let It=!1;bt.length!==X.cameras.length&&(X.cameras.length=0,It=!0);for(let Lt=0;Lt<bt.length;Lt++){let re=bt[Lt],ae=null;if(u!==null)ae=u.getViewport(re);else{let Be=f.getViewSubImage(d,re);ae=Be.viewport,Lt===0&&(t.setRenderTargetTextures(S,Be.colorTexture,Be.depthStencilTexture),t.setRenderTarget(S))}let qt=B[Lt];qt===void 0&&(qt=new Ze,qt.layers.enable(Lt),qt.viewport=new ge,B[Lt]=qt),qt.matrix.fromArray(re.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(re.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(ae.x,ae.y,ae.width,ae.height),Lt===0&&(X.matrix.copy(qt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),It===!0&&X.cameras.push(qt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let Lt=f.getDepthInformation(bt[0]);Lt&&Lt.isValid&&Lt.texture&&p.init(Lt,s.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let Lt=0;Lt<bt.length;Lt++){let re=bt[Lt].camera;if(re){let ae=g[re];ae||(ae=new Cr,g[re]=ae);let qt=f.getCameraImage(re);ae.sourceTexture=qt}}}}for(let bt=0;bt<E.length;bt++){let It=A[bt],xt=E[bt];It!==null&&xt!==void 0&&xt.update(It,_t,l||o)}nt&&nt(J,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),m=null}let Bt=new vf;Bt.setAnimationLoop(wt),this.setAnimationLoop=function(J){nt=J},this.dispose=function(){}}},$y=new ce,If=new Ot;If.set(-1,0,0,0,1,0,0,0,1);function qy(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,ch(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&u(p,g,S)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,y,T):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===tn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===tn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),T=y.envMap,S=y.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4($y.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(If),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,y,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=T*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===tn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Yy(n,t,e,i){let s={},r={};function o(y,T){let S=T.program;i.uniformBlockBinding(y,S,s[y.id])}function a(y,T){let S=s[y.id];S===void 0&&(m(y),S=c(y),s[y.id]=S,y.addEventListener("dispose",p));let E=T.program;i.updateUBOMapping(y,E);let A=t.render.frame;r[y.id]!==A&&(l(y),r[y.id]=A)}function c(y){let T=n.createBuffer(),S=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function l(y){let T=s[y.id],S=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let A=0,v=S.length;A<v;A++){let w=S[A];if(Array.isArray(w))for(let L=0,I=w.length;L<I;L++)h(w[L],A,L,E);else h(w,A,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,T,S,E){if(d(y,T,S,E)===!0){let A=y.__offset,v=y.value;if(Array.isArray(v)){let w=0;for(let L=0;L<v.length;L++){let I=v[L],U=_(I,!0);f(I,y.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,y.__data)}}function f(y,T,S){typeof y=="number"||typeof y=="boolean"?T[S]=y:y.isMatrix3?(T[S]=y.elements[0],T[S+1]=y.elements[1],T[S+2]=y.elements[2],T[S+3]=0,T[S+4]=y.elements[3],T[S+5]=y.elements[4],T[S+6]=y.elements[5],T[S+7]=0,T[S+8]=y.elements[6],T[S+9]=y.elements[7],T[S+10]=y.elements[8],T[S+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-S),S):y.toArray(T,S)}function d(y,T,S,E){let A=y.value,v=T+"_"+S;if(Array.isArray(A)){E[v]===void 0&&(E[v]=[]);let w=E[v],L=!1;for(let I=0;I<A.length;I++)u(A[I],w,I)===!0&&(L=!0);return L}return u(A,E,v)}function u(y,T,S){if(T[S]===void 0)return typeof y=="number"||typeof y=="boolean"?T[S]=y:ArrayBuffer.isView(y)?T[S]=y.slice():T[S]=y.clone(),!0;{let E=T[S];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return T[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function m(y){let T=y.uniforms,S=0,E=16;for(let v=0,w=T.length;v<w;v++){let L=Array.isArray(T[v])?T[v]:[T[v]];for(let I=0,U=L.length;I<U;I++){let B=L[I],X=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(T[v])||Array.isArray(B.value),G=S;for(let V=0,et=X.length;V<et;V++){let q=X[V],tt=_(q,D),nt=S%E,wt=nt%tt.boundary,Bt=nt+wt;S+=wt,Bt!==0&&E-Bt<tt.storage&&(S+=E-Bt),V===0&&(G=S),S+=tt.storage}let $=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new $((S-G)/Float32Array.BYTES_PER_ELEMENT),B.__offset=G}}let A=S%E;return A>0&&(S+=E-A),y.__size=S,y.__cache={},this}function _(y,T){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Rt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(y){let T=y.target;T.removeEventListener("dispose",p),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var Zy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zn=null;function jy(){return zn===null&&(zn=new na(Zy,16,16,Ii,Pn),zn.name="DFG_LUT",zn.minFilter=Ke,zn.magFilter=Ke,zn.wrapS=Un,zn.wrapT=Un,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}var dl=class{constructor(t={}){let{canvas:e=Gd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=sn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=u,p=new Set([Ia,Ra,Ca]),g=new Set([sn,Rn,Fs,Yi,Ta,Aa]),y=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},E=null,A=null,v=[],w=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,B=null,X=null,D=null,G=null;this._outputColorSpace=Ye;let $=0,V=0,et=null,q=-1,tt=null,nt=new ge,wt=new ge,Bt=null,J=new Ut(0),_t=0,bt=e.width,It=e.height,xt=1,zt=null,Me=null,Lt=new ge(0,0,bt,It),re=new ge(0,0,bt,It),ae=!1,qt=new Mi,Be=new ia,Ee=!1,en=!1,xe=new ce,Dn=new F,Pe=new ge,pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mn=!1;function gn(){return et===null?xt:1}let O=i;function _n(M,N){return e.getContext(M,N)}let pe,me,pt,Te,Pt,Ft,C,b,z,it,Q,ot,ut,Z,j,lt,P,K,Y,ct,rt,at,Tt;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",mt,!1),O===null){let N="webgl2";if(O=_n(N,M),O===null)throw _n(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(M){throw e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Nt("WebGLRenderer: "+M.message),M}function Vt(){pe=new ax(O),pe.init(),rt=new Gy(O,pe),me=new j_(O,pe,t,rt),pt=new Hy(O,pe),me.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),X=O.createFramebuffer(),D=O.createFramebuffer(),G=O.createFramebuffer(),Te=new hx(O),Pt=new Ay,Ft=new Vy(O,pe,pt,Pt,me,rt,Te),C=new ox(I),b=new dg(O),at=new Y_(O,b),z=new lx(O,b,Te,at),it=new dx(O,z,b,at,Te),K=new ux(O,me,Ft),j=new J_(Pt),Q=new Ty(I,C,pe,me,at,j),ot=new qy(I,Pt),ut=new Ry,Z=new Uy(pe),P=new q_(I,C,pt,it,m,c),lt=new zy(I,it,me),Tt=new Yy(O,Te,me,pt),Y=new Z_(O,pe,Te),ct=new cx(O,pe,Te),Te.programs=Q.programs,I.capabilities=me,I.extensions=pe,I.properties=Pt,I.renderLists=ut,I.shadowMap=lt,I.state=pt,I.info=Te}_!==sn&&(L=new px(_,e.width,e.height,a,s,r));let st=new Ah(I,O);this.xr=st,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let M=pe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=pe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(M){M!==void 0&&(xt=M,this.setSize(bt,It,!1))},this.getSize=function(M){return M.set(bt,It)},this.setSize=function(M,N,W=!0){if(st.isPresenting){Rt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=M,It=N,e.width=Math.floor(M*xt),e.height=Math.floor(N*xt),W===!0&&(e.style.width=M+"px",e.style.height=N+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(bt*xt,It*xt).floor()},this.setDrawingBufferSize=function(M,N,W){bt=M,It=N,xt=W,e.width=Math.floor(M*W),e.height=Math.floor(N*W),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(_===sn){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){Rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(nt)},this.getViewport=function(M){return M.copy(Lt)},this.setViewport=function(M,N,W,k){M.isVector4?Lt.set(M.x,M.y,M.z,M.w):Lt.set(M,N,W,k),pt.viewport(nt.copy(Lt).multiplyScalar(gn()).round())},this.getScissor=function(M){return M.copy(re)},this.setScissor=function(M,N,W,k){M.isVector4?re.set(M.x,M.y,M.z,M.w):re.set(M,N,W,k),pt.scissor(wt.copy(re).multiplyScalar(gn()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(M){pt.setScissorTest(ae=M)},this.setOpaqueSort=function(M){zt=M},this.setTransparentSort=function(M){Me=M},this.getClearColor=function(M){return M.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,W=!0){let k=0;if(M){let H=!1;if(et!==null){let dt=et.texture.format;H=p.has(dt)}if(H){let dt=et.texture.type,vt=g.has(dt),ht=P.getClearColor(),yt=P.getClearAlpha(),Et=ht.r,kt=ht.g,Yt=ht.b;vt?(y[0]=Et,y[1]=kt,y[2]=Yt,y[3]=yt,O.clearBufferuiv(O.COLOR,0,y)):(T[0]=Et,T[1]=kt,T[2]=Yt,T[3]=yt,O.clearBufferiv(O.COLOR,0,T))}else k|=O.COLOR_BUFFER_BIT}N&&(k|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&O.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),B=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),P.dispose(),ut.dispose(),Z.dispose(),Ft.dispose(),Pt.dispose(),C.dispose(),it.dispose(),z.dispose(),at.dispose(),Tt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",ru),st.removeEventListener("sessionend",ou),Ui.stop()};function Ct(M){M.preventDefault(),gr("WebGLRenderer: Context Lost."),U=!0}function Ht(){gr("WebGLRenderer: Context Restored."),U=!1;let M=Te.autoReset,N=lt.enabled,W=lt.autoUpdate,k=lt.needsUpdate,H=lt.type;Vt(),Te.autoReset=M,lt.enabled=N,lt.autoUpdate=W,lt.needsUpdate=k,lt.type=H}function mt(M){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function oe(M){let N=M.target;N.removeEventListener("dispose",oe),Le(N)}function Le(M){fi(M),Pt.remove(M)}function fi(M){let N=Pt.get(M).programs;N!==void 0&&(N.forEach(function(W){Q.releaseProgram(W)}),M.isShaderMaterial&&Q.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,W,k,H,dt){N===null&&(N=pn);let vt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ht=im(M,N,W,k,H);pt.setMaterial(k,vt);let yt=W.index,Et=1;if(k.wireframe===!0){if(yt=z.getWireframeAttribute(W),yt===void 0)return;Et=2}let kt=W.drawRange,Yt=W.attributes.position,Mt=kt.start*Et,Zt=(kt.start+kt.count)*Et;dt!==null&&(Mt=Math.max(Mt,dt.start*Et),Zt=Math.min(Zt,(dt.start+dt.count)*Et)),yt!==null?(Mt=Math.max(Mt,0),Zt=Math.min(Zt,yt.count)):Yt!=null&&(Mt=Math.max(Mt,0),Zt=Math.min(Zt,Yt.count));let Se=Zt-Mt;if(Se<0||Se===1/0)return;at.setup(H,k,ht,W,yt);let he,le=Y;if(yt!==null&&(he=b.get(yt),le=ct,le.setIndex(he)),H.isMesh)k.wireframe===!0?(pt.setLineWidth(k.wireframeLinewidth*gn()),le.setMode(O.LINES)):le.setMode(O.TRIANGLES);else if(H.isLine){let He=k.linewidth;He===void 0&&(He=1),pt.setLineWidth(He*gn()),H.isLineSegments?le.setMode(O.LINES):H.isLineLoop?le.setMode(O.LINE_LOOP):le.setMode(O.LINE_STRIP)}else H.isPoints?le.setMode(O.POINTS):H.isSprite&&le.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))le.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let He=H._multiDrawStarts,St=H._multiDrawCounts,$e=H._multiDrawCount,te=yt?b.get(yt).bytesPerElement:1,Oi=Pt.get(k).currentProgram.getUniforms();for(let Ve=0;Ve<$e;Ve++)Oi.setValue(O,"_gl_DrawID",Ve),le.render(He[Ve]/te,St[Ve])}else if(H.isInstancedMesh)le.renderInstances(Mt,Se,H.count);else if(W.isInstancedBufferGeometry){let He=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,St=Math.min(W.instanceCount,He);le.renderInstances(Mt,Se,St)}else le.render(Mt,Se)};function su(M,N,W,k){B!==null&&M.isNodeMaterial&&B.setObject(k,M),Ee===!0&&j.setState(M,W,!1),M.transparent===!0&&M.side===nn&&M.forceSinglePass===!1?(M.side=tn,M.needsUpdate=!0,js(M,N,k),M.side=Ri,M.needsUpdate=!0,js(M,N,k),M.side=nn):js(M,N,k)}this.compile=function(M,N,W=null){W===null&&(W=M),B!==null&&B.renderStart(M,N,W),A=Z.get(W),A.init(N),w.push(A),W.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),M!==W&&M.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),A.setupLights(),B!==null&&B.updateLights(A.state.lightsArray),en=this.localClippingEnabled,Ee=j.init(this.clippingPlanes,en),Ee===!0&&j.setGlobalState(this.clippingPlanes,N),B!==null&&lt.render(A.state.shadowsArray,W,N);let k=new Set;return M.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let dt=H.material;if(dt)if(Array.isArray(dt))for(let vt=0;vt<dt.length;vt++){let ht=dt[vt];su(ht,W,N,H),k.add(ht)}else su(dt,W,N,H),k.add(dt)}),A=w.pop(),B!==null&&B.renderEnd(),k},this.compileAsync=function(M,N,W=null){let k=this.compile(M,N,W);return new Promise(H=>{function dt(){if(k.forEach(function(vt){let yt=Pt.get(vt).currentProgram;(yt===void 0||yt.isReady())&&k.delete(vt)}),k.size===0){H(M);return}setTimeout(dt,10)}pe.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Jl=null;function em(M){Jl&&Jl(M)}function ru(){Ui.stop()}function ou(){Ui.start()}let Ui=new vf;Ui.setAnimationLoop(em),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(M){Jl=M,st.setAnimationLoop(M),M===null?Ui.stop():Ui.start()},st.addEventListener("sessionstart",ru),st.addEventListener("sessionend",ou),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(M,N);let W=st.enabled===!0&&st.isPresenting===!0,k=L!==null&&(et===null||W)&&L.begin(I,et);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),M.isScene===!0&&M.onBeforeRender(I,M,N,et),A=Z.get(M,w.length),A.init(N),A.state.textureUnits=Ft.getTextureUnits(),w.push(A),xe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Be.setFromArrayCamera(N):qt.setFromProjectionMatrix(xe,vn,N.reversedDepth),en=this.localClippingEnabled,Ee=j.init(this.clippingPlanes,en),E=ut.get(M,v.length),E.init(),v.push(E),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let vt=I.xr.getDepthSensingMesh();vt!==null&&Kl(vt,N,-1/0,I.sortObjects)}Kl(M,N,0,I.sortObjects),E.finish(),B!==null&&B.updateLights(A.state.lightsArray),I.sortObjects===!0&&E.sort(zt,Me),mn=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,mn&&P.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&j.beginShadows();let H=A.state.shadowsArray;if(lt.render(H,M,N),Ee===!0&&j.endShadows(),(k&&L.hasRenderPass())===!1){let vt=E.opaque,ht=E.transmissive;if(A.setupLights(),N.isArrayCamera){let yt=N.cameras;if(ht.length>0)for(let Et=0,kt=yt.length;Et<kt;Et++){let Yt=yt[Et];lu(vt,ht,M,Yt)}mn&&P.render(M);for(let Et=0,kt=yt.length;Et<kt;Et++){let Yt=yt[Et];au(E,M,Yt,Yt.viewport)}}else ht.length>0&&lu(vt,ht,M,N),mn&&P.render(M),au(E,M,N)}et!==null&&V===0&&(Ft.updateMultisampleRenderTarget(et),Ft.updateRenderTargetMipmap(et)),k&&L.end(I),M.isScene===!0&&M.onAfterRender(I,M,N),at.resetDefaultState(),q=-1,tt=null,w.pop(),w.length>0?(A=w[w.length-1],Ft.setTextureUnits(A.state.textureUnits),Ee===!0&&j.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,B!==null&&B.renderEnd()};function Kl(M,N,W,k){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)A.pushLight(M),M.castShadow&&A.pushShadow(M);else if(M.isSprite){let vt=N.isArrayCamera?Be:qt;if(!M.frustumCulled||M.intersectsFrustum(vt)){k&&Pe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(xe);let ht=it.update(M),yt=M.material;yt.visible&&E.push(M,ht,yt,W,Pe.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let vt=N.isArrayCamera?Be:qt;if(!M.frustumCulled||M.intersectsFrustum(vt)){let ht=it.update(M),yt=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Pe.copy(M.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Pe.copy(ht.boundingSphere.center)),Pe.applyMatrix4(M.matrixWorld).applyMatrix4(xe)),Array.isArray(yt)){let Et=ht.groups;for(let kt=0,Yt=Et.length;kt<Yt;kt++){let Mt=Et[kt],Zt=yt[Mt.materialIndex];Zt&&Zt.visible&&E.push(M,ht,Zt,W,Pe.z,Mt,N)}}else yt.visible&&E.push(M,ht,yt,W,Pe.z,null,N)}}}let dt=M.children;for(let vt=0,ht=dt.length;vt<ht;vt++)Kl(dt[vt],N,W,k)}function au(M,N,W,k){let{opaque:H,transmissive:dt,transparent:vt}=M;A.setupLightsView(W),Ee===!0&&j.setGlobalState(I.clippingPlanes,W),k&&pt.viewport(nt.copy(k)),H.length>0&&lo(H,N,W),dt.length>0&&lo(dt,N,W),vt.length>0&&lo(vt,N,W),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function lu(M,N,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[k.id]===void 0){let Mt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[k.id]=new hn(1,1,{generateMipmaps:!0,type:Mt?Pn:sn,minFilter:ai,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let dt=A.state.transmissionRenderTarget[k.id],vt=k.viewport||nt;dt.setSize(vt.z*I.transmissionResolutionScale,vt.w*I.transmissionResolutionScale);let ht=I.getRenderTarget(),yt=I.getActiveCubeFace(),Et=I.getActiveMipmapLevel();I.setRenderTarget(dt),I.getClearColor(J),_t=I.getClearAlpha(),_t<1&&I.setClearColor(16777215,.5),I.clear(),mn&&P.render(W);let kt=I.toneMapping;I.toneMapping=kn;let Yt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),A.setupLightsView(k),Ee===!0&&j.setGlobalState(I.clippingPlanes,k),lo(M,W,k),Ft.updateMultisampleRenderTarget(dt),Ft.updateRenderTargetMipmap(dt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Zt=0,Se=N.length;Zt<Se;Zt++){let he=N[Zt],{object:le,geometry:He,material:St,group:$e}=he;if(St.side===nn&&le.layers.test(k.layers)){let te=St.side;St.side=tn,St.needsUpdate=!0,cu(le,W,k,He,St,$e),St.side=te,St.needsUpdate=!0,Mt=!0}}Mt===!0&&(Ft.updateMultisampleRenderTarget(dt),Ft.updateRenderTargetMipmap(dt))}I.setRenderTarget(ht,yt,Et),I.setClearColor(J,_t),Yt!==void 0&&(k.viewport=Yt),I.toneMapping=kt}function lo(M,N,W){let k=N.isScene===!0?N.overrideMaterial:null;for(let H=0,dt=M.length;H<dt;H++){let vt=M[H],{object:ht,geometry:yt,group:Et}=vt,kt=vt.material;kt.allowOverride===!0&&k!==null&&(kt=k),ht.layers.test(W.layers)&&cu(ht,N,W,yt,kt,Et)}}function cu(M,N,W,k,H,dt){B!==null&&H.isNodeMaterial&&B.setObject(M,H),M.onBeforeRender(I,N,W,k,H,dt),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),H.onBeforeRender(I,N,W,k,M,dt),H.transparent===!0&&H.side===nn&&H.forceSinglePass===!1?(H.side=tn,H.needsUpdate=!0,I.renderBufferDirect(W,N,k,H,M,dt),H.side=Ri,H.needsUpdate=!0,I.renderBufferDirect(W,N,k,H,M,dt),H.side=nn):I.renderBufferDirect(W,N,k,H,M,dt),M.onAfterRender(I,N,W,k,H,dt)}function hu(M){let N=0;for(let W of M)W.texture!==null&&N++;return N}function js(M,N,W){N.isScene!==!0&&(N=pn);let k=Pt.get(M),H=A.state.lights,dt=A.state.shadowsArray,vt=H.state.version,ht=Q.getParameters(M,H.state,dt,N,W,A.state.lightProbeGridArray),yt=Q.getProgramCacheKey(ht),Et=k.programs;k.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;let kt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;k.envMap=C.get(M.envMap||k.environment,kt),k.envMapRotation=k.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Et===void 0&&(M.addEventListener("dispose",oe),Et=new Map,k.programs=Et,k.programVariants=new Map);let Yt=Et.get(yt);if(Yt!==void 0){if(k.currentProgram===Yt&&k.lightsStateVersion===vt)return du(M,ht),Yt}else ht.uniforms=Q.getUniforms(M),B!==null&&M.isNodeMaterial&&B.build(M,W,ht),M.onBeforeCompile(ht,I),Yt=Q.acquireProgram(ht,yt),Et.set(yt,Yt),k.uniforms=ht.uniforms;let Mt=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Mt.clippingPlanes=j.uniform),du(M,ht),k.needsLights=rm(M),k.lightsStateVersion=vt,k.needsLights&&(Mt.ambientLightColor.value=H.state.ambient,Mt.lightProbe.value=H.state.probe,Mt.sunLights.value=H.state.sun,Mt.sunLightShadows.value=H.state.sunShadow,Mt.directionalLights.value=H.state.directional,Mt.directionalLightShadows.value=H.state.directionalShadow,Mt.spotLights.value=H.state.spot,Mt.spotLightShadows.value=H.state.spotShadow,Mt.rectAreaLights.value=H.state.rectArea,Mt.ltc_1.value=H.state.rectAreaLTC1,Mt.ltc_2.value=H.state.rectAreaLTC2,Mt.pointLights.value=H.state.point,Mt.pointLightShadows.value=H.state.pointShadow,Mt.hemisphereLights.value=H.state.hemi,Mt.sunShadowMatrix.value=H.state.sunShadowMatrix,Mt.sunShadowCascade.value=H.state.sunShadowCascade,Mt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Mt.spotLightMatrix.value=H.state.spotLightMatrix,Mt.spotLightMap.value=H.state.spotLightMap,Mt.pointShadowMatrix.value=H.state.pointShadowMatrix),k.numLightProbeGrids=hu(A.state.lightProbeGridArray),k.currentProgram=Yt,k.uniformsList=null,Yt}function nm(M,N,W,k,H){let dt=Pt.get(M),vt=dt.currentProgram.id+","+k+","+H,ht=dt.programVariants.get(vt);return ht===void 0?(ht=js(M,N,W),dt.programVariants.set(vt,ht)):(dt.currentProgram=ht,dt.uniformsList=null,dt.outputColorSpace=k,dt.toneMapping=H),ht}function uu(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=Bs.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function du(M,N){let W=Pt.get(M);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function im(M,N,W,k,H){N.isScene!==!0&&(N=pn),Ft.resetTextureUnits();let dt=N.fog,vt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,ht=et===null?I.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:jt.workingColorSpace,yt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Et=C.get(k.envMap||vt,yt),kt=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Yt=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Mt=!!W.morphAttributes.position,Zt=!!W.morphAttributes.normal,Se=!!W.morphAttributes.color,he=kn;k.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(he=I.toneMapping);let le=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,He=le!==void 0?le.length:0,St=Pt.get(k),$e=A.state.lights;if(Ee===!0&&(en===!0||M!==tt)){let ye=M===tt&&k.id===q;j.setState(k,M,ye)}let te=!1,Oi=!1;k.version===St.__version?St.needsLights&&St.lightsStateVersion!==$e.state.version||H.isBatchedMesh&&St.batching===!1||!H.isBatchedMesh&&St.batching===!0||H.isBatchedMesh&&St.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&St.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&St.instancing===!1||!H.isInstancedMesh&&St.instancing===!0||H.isSkinnedMesh&&St.skinning===!1||!H.isSkinnedMesh&&St.skinning===!0||H.isInstancedMesh&&St.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&St.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&St.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&St.instancingMorph===!1&&H.morphTexture!==null||St.envMap!==Et||k.fog===!0&&St.fog!==dt||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==j.numPlanes||St.numIntersection!==j.numIntersection)||St.vertexAlphas!==kt||St.vertexTangents!==Yt||St.morphTargets!==Mt||St.morphNormals!==Zt||St.morphColors!==Se||St.morphTargetsCount!==He||St.numLightProbeGrids!==hu(A.state.lightProbeGridArray)?te=!0:(St.outputColorSpace!==ht||St.toneMapping!==he)&&(Oi=!0):(te=!0,St.__version=k.version);let Ve=St.currentProgram;(te===!0||Oi===!0)&&(Ve=Oi===!0?nm(k,N,H,ht,he):js(k,N,H),B&&k.isNodeMaterial&&B.onUpdateProgram(k,Ve,St));let co=!1,pi=!1,Fi=!1,Qt=Ve.getUniforms(),ke=St.uniforms;if(pt.useProgram(Ve.program)&&(co=!0,pi=!0,Fi=!0),k.id!==q&&(q=k.id,pi=!0),co||tt!==M){pt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Qt.setValue(O,"projectionMatrix",M.projectionMatrix),Qt.setValue(O,"viewMatrix",M.matrixWorldInverse);let De=Qt.map.cameraPosition;De!==void 0&&De.setValue(O,Dn.setFromMatrixPosition(M.matrixWorld)),me.logarithmicDepthBuffer&&Qt.setValue(O,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Qt.setValue(O,"isOrthographic",M.isOrthographicCamera===!0),tt!==M&&(tt=M,pi=!0,Fi=!0)}if(St.needsLights&&($e.state.sunShadowMap.length>0&&Qt.setValue(O,"sunShadowMap",$e.state.sunShadowMap,Ft),$e.state.directionalShadowMap.length>0&&Qt.setValue(O,"directionalShadowMap",$e.state.directionalShadowMap,Ft),$e.state.spotShadowMap.length>0&&Qt.setValue(O,"spotShadowMap",$e.state.spotShadowMap,Ft),$e.state.pointShadowMap.length>0&&Qt.setValue(O,"pointShadowMap",$e.state.pointShadowMap,Ft)),H.isSkinnedMesh){Qt.setOptional(O,H,"bindMatrix"),Qt.setOptional(O,H,"bindMatrixInverse");let ye=H.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),Qt.setValue(O,"boneTexture",ye.boneTexture,Ft))}H.isBatchedMesh&&(Qt.setOptional(O,H,"batchingTexture"),Qt.setValue(O,"batchingTexture",H._matricesTexture,Ft),Qt.setOptional(O,H,"batchingIdTexture"),Qt.setValue(O,"batchingIdTexture",H._indirectTexture,Ft),Qt.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&Qt.setValue(O,"batchingColorTexture",H._colorsTexture,Ft));let Mn=W.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&K.update(H,W,Ve),(pi||St.receiveShadow!==H.receiveShadow)&&(St.receiveShadow=H.receiveShadow,Qt.setValue(O,"receiveShadow",H.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null&&(ke.envMapIntensity.value=N.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=jy()),pi){if(Qt.setValue(O,"toneMappingExposure",I.toneMappingExposure),St.needsLights&&sm(ke,Fi),dt&&k.fog===!0&&ot.refreshFogUniforms(ke,dt),ot.refreshMaterialUniforms(ke,k,xt,It,A.state.transmissionRenderTarget[M.id]),St.needsLights&&St.numLightProbeGrids>0){let ye=S,De=0;for(let qn of A.state.lightProbeGridArray)qn.texture!==null&&(ye.textures[De]=qn.texture,ye.min[De]=qn.boundingBox.min,ye.max[De]=qn.boundingBox.max,ye.resolution[De]=qn.resolution,De++);for(let qn in ye)ye[qn].length=De;ke.probesSH.value=ye.textures,ke.probesMin.value=ye.min,ke.probesMax.value=ye.max,ke.probesResolution.value=ye.resolution}Bs.upload(O,uu(St),ke,Ft)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Bs.upload(O,uu(St),ke,Ft),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Qt.setValue(O,"center",H.center),Qt.setValue(O,"modelViewMatrix",H.modelViewMatrix),Qt.setValue(O,"normalMatrix",H.normalMatrix),Qt.setValue(O,"modelMatrix",H.matrixWorld),k.uniformsGroups!==void 0){let ye=k.uniformsGroups;for(let De=0,qn=ye.length;De<qn;De++){let pu=ye[De];Tt.update(pu,Ve),Tt.bind(pu,Ve)}}return Ve}function sm(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function rm(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(M,N,W){let k=Pt.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Pt.get(M.texture).__webglTexture=N,Pt.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let W=Pt.get(M);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,W=0){et=M,$=N,V=W;let k=null,H=!1,dt=!1;if(M){let ht=Pt.get(M);if(ht.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(O.FRAMEBUFFER,ht.__webglFramebuffer),nt.copy(M.viewport),wt.copy(M.scissor),Bt=M.scissorTest,pt.viewport(nt),pt.scissor(wt),pt.setScissorTest(Bt),q=-1;return}else if(ht.__webglFramebuffer===void 0)Ft.setupRenderTarget(M);else if(ht.__hasExternalTextures)Ft.rebindTextures(M,Pt.get(M.texture).__webglTexture,Pt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let kt=M.depthTexture;if(ht.__boundDepthTexture!==kt){if(kt!==null&&Pt.has(kt)&&(M.width!==kt.image.width||M.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(M)}}let yt=M.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(dt=!0);let Et=Pt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Et[N])?k=Et[N][W]:k=Et[N],H=!0):M.samples>0&&Ft.useMultisampledRTT(M)===!1?k=Pt.get(M).__webglMultisampledFramebuffer:Array.isArray(Et)?k=Et[W]:k=Et,nt.copy(M.viewport),wt.copy(M.scissor),Bt=M.scissorTest}else nt.copy(Lt).multiplyScalar(xt).floor(),wt.copy(re).multiplyScalar(xt).floor(),Bt=ae;if(W!==0&&(k=X),pt.bindFramebuffer(O.FRAMEBUFFER,k)&&pt.drawBuffers(M,k),pt.viewport(nt),pt.scissor(wt),pt.setScissorTest(Bt),H){let ht=Pt.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,ht.__webglTexture,W)}else if(dt){let ht=N;for(let yt=0;yt<M.textures.length;yt++){let Et=Pt.get(M.textures[yt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+yt,Et.__webglTexture,W,ht)}}else if(M!==null&&W!==0){let ht=Pt.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ht.__webglTexture,W)}q=-1};function fu(M){let N=Pt.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=me.textureFormatReadable(M.format),N.__typeReadable=me.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,W,k,H,dt,vt,ht=0){if(!(M&&M.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Pt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&vt!==void 0&&(yt=yt[vt],Array.isArray(yt)&&(yt=yt[0])),yt){pt.bindFramebuffer(O.FRAMEBUFFER,yt);try{let Et=M.textures[ht],kt=Et.format,Yt=Et.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ht);let Mt=fu(Et);if(Mt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-k&&W>=0&&W<=M.height-H&&O.readPixels(N,W,k,H,rt.convert(kt),rt.convert(Yt),dt)}finally{let Et=et!==null?Pt.get(et).__webglFramebuffer:null;pt.bindFramebuffer(O.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(M,N,W,k,H,dt,vt,ht=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Pt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&vt!==void 0&&(yt=yt[vt],Array.isArray(yt)&&(yt=yt[0])),yt)if(N>=0&&N<=M.width-k&&W>=0&&W<=M.height-H){pt.bindFramebuffer(O.FRAMEBUFFER,yt);let Et=M.textures[ht],kt=Et.format,Yt=Et.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ht);let Mt=fu(Et);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Zt),O.bufferData(O.PIXEL_PACK_BUFFER,dt.byteLength,O.STREAM_READ),O.readPixels(N,W,k,H,rt.convert(kt),rt.convert(Yt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Se=et!==null?Pt.get(et).__webglFramebuffer:null;pt.bindFramebuffer(O.FRAMEBUFFER,Se);let he=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Xd(O,he,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Zt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,dt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Zt),O.deleteSync(he),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,W=0){let k=Math.pow(2,-W),H=Math.floor(M.image.width*k),dt=Math.floor(M.image.height*k),vt=N!==null?N.x:0,ht=N!==null?N.y:0;Ft.setTexture2D(M,0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,vt,ht,H,dt),pt.unbindTexture()},this.copyTextureToTexture=function(M,N,W=null,k=null,H=0,dt=0){let vt,ht,yt,Et,kt,Yt,Mt,Zt,Se,he=M.isCompressedTexture?M.mipmaps[dt]:M.image;if(W!==null)vt=W.max.x-W.min.x,ht=W.max.y-W.min.y,yt=W.isBox3?W.max.z-W.min.z:1,Et=W.min.x,kt=W.min.y,Yt=W.isBox3?W.min.z:0;else{let Qt=Math.pow(2,-H);vt=Math.floor(he.width*Qt),ht=Math.floor(he.height*Qt),M.isDataArrayTexture?yt=he.depth:M.isData3DTexture?yt=Math.floor(he.depth*Qt):yt=1,Et=0,kt=0,Yt=0}k!==null?(Mt=k.x,Zt=k.y,Se=k.z):(Mt=0,Zt=0,Se=0);let le=rt.convert(N.format),He=rt.convert(N.type),St;N.isData3DTexture?(Ft.setTexture3D(N,0),St=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ft.setTexture2DArray(N,0),St=O.TEXTURE_2D_ARRAY):(Ft.setTexture2D(N,0),St=O.TEXTURE_2D),pt.activeTexture(O.TEXTURE0),pt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),pt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),pt.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let $e=pt.getParameter(O.UNPACK_ROW_LENGTH),te=pt.getParameter(O.UNPACK_IMAGE_HEIGHT),Oi=pt.getParameter(O.UNPACK_SKIP_PIXELS),Ve=pt.getParameter(O.UNPACK_SKIP_ROWS),co=pt.getParameter(O.UNPACK_SKIP_IMAGES);pt.pixelStorei(O.UNPACK_ROW_LENGTH,he.width),pt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,he.height),pt.pixelStorei(O.UNPACK_SKIP_PIXELS,Et),pt.pixelStorei(O.UNPACK_SKIP_ROWS,kt),pt.pixelStorei(O.UNPACK_SKIP_IMAGES,Yt);let pi=M.isDataArrayTexture||M.isData3DTexture,Fi=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let Qt=Pt.get(M),ke=Pt.get(N),Mn=Pt.get(Qt.__renderTarget),ye=Pt.get(ke.__renderTarget);pt.bindFramebuffer(O.READ_FRAMEBUFFER,Mn.__webglFramebuffer),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let De=0;De<yt;De++)pi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pt.get(M).__webglTexture,H,Yt+De),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pt.get(N).__webglTexture,dt,Se+De)),O.blitFramebuffer(Et,kt,Et+vt,kt+ht,Mt,Zt,Mt+vt,Zt+ht,O.DEPTH_BUFFER_BIT,O.NEAREST);pt.bindFramebuffer(O.READ_FRAMEBUFFER,null),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||M.isRenderTargetTexture||Pt.has(M)){let Qt=Pt.get(M),ke=Pt.get(N);pt.bindFramebuffer(O.READ_FRAMEBUFFER,D),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let Mn=0;Mn<yt;Mn++)pi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qt.__webglTexture,H,Yt+Mn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Qt.__webglTexture,H),Fi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ke.__webglTexture,dt,Se+Mn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ke.__webglTexture,dt),H!==0?O.blitFramebuffer(Et,kt,Et+vt,kt+ht,Mt,Zt,Mt+vt,Zt+ht,O.COLOR_BUFFER_BIT,O.NEAREST):Fi?O.copyTexSubImage3D(St,dt,Mt,Zt,Se+Mn,Et,kt,vt,ht):O.copyTexSubImage2D(St,dt,Mt,Zt,Et,kt,vt,ht);pt.bindFramebuffer(O.READ_FRAMEBUFFER,null),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Fi?M.isDataTexture||M.isData3DTexture?O.texSubImage3D(St,dt,Mt,Zt,Se,vt,ht,yt,le,He,he.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(St,dt,Mt,Zt,Se,vt,ht,yt,le,he.data):O.texSubImage3D(St,dt,Mt,Zt,Se,vt,ht,yt,le,He,he):M.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,dt,Mt,Zt,vt,ht,le,He,he.data):M.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,dt,Mt,Zt,he.width,he.height,le,he.data):O.texSubImage2D(O.TEXTURE_2D,dt,Mt,Zt,vt,ht,le,He,he);pt.pixelStorei(O.UNPACK_ROW_LENGTH,$e),pt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,te),pt.pixelStorei(O.UNPACK_SKIP_PIXELS,Oi),pt.pixelStorei(O.UNPACK_SKIP_ROWS,Ve),pt.pixelStorei(O.UNPACK_SKIP_IMAGES,co),dt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(St),pt.unbindTexture()},this.initRenderTarget=function(M){Pt.get(M).__webglFramebuffer===void 0&&Ft.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ft.setTextureCube(M,0):M.isData3DTexture?Ft.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ft.setTexture2DArray(M,0):Ft.setTexture2D(M,0),pt.unbindTexture()},this.resetState=function(){$=0,V=0,et=null,pt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var Pf={type:"change"},Rh={type:"start"},Df={type:"end"},ml=new vi,Lf=new ze,Jy=Math.cos(70*lh.DEG2RAD),Ie=new F,rn=2*Math.PI,ee={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ch=1e-6,jr=class extends Fr{constructor(t,e=null){super(t,e),this.state=ee.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ai.ROTATE,MIDDLE:Ai.DOLLY,RIGHT:Ai.PAN},this.touches={ONE:Ci.ROTATE,TWO:Ci.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new cn,this._lastTargetPosition=new F,this._quat=new cn().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ds,this._sphericalDelta=new Ds,this._scale=1,this._panOffset=new F,this._rotateStart=new At,this._rotateEnd=new At,this._rotateDelta=new At,this._panStart=new At,this._panEnd=new At,this._panDelta=new At,this._dollyStart=new At,this._dollyEnd=new At,this._dollyDelta=new At,this._dollyDirection=new F,this._mouse=new At,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Qy.bind(this),this._onPointerDown=Ky.bind(this),this._onPointerUp=tv.bind(this),this._onContextMenu=av.bind(this),this._onMouseWheel=iv.bind(this),this._onKeyDown=sv.bind(this),this._onTouchStart=rv.bind(this),this._onTouchMove=ov.bind(this),this._onMouseDown=ev.bind(this),this._onMouseMove=nv.bind(this),this._interceptControlDown=lv.bind(this),this._interceptControlUp=cv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ee.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pf),this.update(),this.state=ee.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ie.copy(e).sub(this.target),Ie.applyQuaternion(this._quat),this._spherical.setFromVector3(Ie),this.autoRotate&&this.state===ee.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=rn:i>Math.PI&&(i-=rn),s<-Math.PI?s+=rn:s>Math.PI&&(s-=rn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ie.setFromSpherical(this._spherical),Ie.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ie),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ie.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ie.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ml.origin.copy(this.object.position),ml.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ml.direction))<Jy?this.object.lookAt(this.target):(Lf.setFromNormalAndCoplanarPoint(this.object.up,this.target),ml.intersectPlane(Lf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ch||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ch||this._lastTargetPosition.distanceToSquared(this.target)>Ch?(this.dispatchEvent(Pf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?rn/60*this.autoRotateSpeed*t:rn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ie.setFromMatrixColumn(e,0),Ie.multiplyScalar(-t),this._panOffset.add(Ie)}_panUp(t,e){this.screenSpacePanning===!0?Ie.setFromMatrixColumn(e,1):(Ie.setFromMatrixColumn(e,0),Ie.crossVectors(this.object.up,Ie)),Ie.multiplyScalar(t),this._panOffset.add(Ie)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ie.copy(s).sub(this.target);let r=Ie.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new At,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Ky(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Qy(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function tv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Df),this.state=ee.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ev(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ai.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ee.DOLLY;break;case Ai.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ee.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ee.ROTATE}break;case Ai.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ee.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ee.PAN}break;default:this.state=ee.NONE}this.state!==ee.NONE&&this.dispatchEvent(Rh)}function nv(n){switch(this.state){case ee.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ee.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ee.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function iv(n){this.enabled===!1||this.enableZoom===!1||this.state!==ee.NONE||(n.preventDefault(),this.dispatchEvent(Rh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Df))}function sv(n){this.enabled!==!1&&this._handleKeyDown(n)}function rv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ci.ROTATE:if(this.enableRotate===!1){this.state=ee.NONE;break}this._handleTouchStartRotate(n),this.state=ee.TOUCH_ROTATE;break;case Ci.PAN:if(this.enablePan===!1){this.state=ee.NONE;break}this._handleTouchStartPan(n),this.state=ee.TOUCH_PAN;break;default:this.state=ee.NONE}break;case 2:switch(this.touches.TWO){case Ci.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ee.TOUCH_DOLLY_PAN;break;case Ci.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ee.TOUCH_DOLLY_ROTATE;break;default:this.state=ee.NONE}break;default:this.state=ee.NONE}this.state!==ee.NONE&&this.dispatchEvent(Rh)}function ov(n){switch(this._trackPointer(n),this.state){case ee.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ee.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ee.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ee.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ee.NONE}}function av(n){this.enabled!==!1&&n.preventDefault()}function lv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ji=Math.PI/180,Nf={sin:n=>Math.sin(n*ji),cos:n=>Math.cos(n*ji),tan:n=>Math.tan(n*ji),asin:n=>Math.asin(n)/ji,acos:n=>Math.acos(n)/ji,atan:n=>Math.atan(n)/ji,atan2:(n,t)=>Math.atan2(n,t)/ji,sqrt:Math.sqrt,abs:Math.abs,min:Math.min,max:Math.max,round:Math.round,floor:Math.floor,ceil:Math.ceil},Uf={pi:Math.PI};function hv(n){let t=[],e=/\s*(?:(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)|([A-Za-z_][A-Za-z0-9_]*)|(\S))/y,i;for(e.lastIndex=0;e.lastIndex<n.length&&(i=e.exec(n));)if(i[1]!==void 0)t.push({k:"num",v:parseFloat(i[1])});else if(i[2]!==void 0)t.push({k:"name",v:i[2]});else if(i[3]!==void 0){if(!"+-*/%(),".includes(i[3]))throw new Error(`expression "${n}": unexpected "${i[3]}"`);t.push({k:"op",v:i[3]})}return t}function uv(n){let t=hv(String(n)),e=0,i=new Set,s=()=>t[e],r=()=>t[e++],o=d=>{let u=r();if(!u||u.v!==d)throw new Error(`expression "${n}": expected "${d}"`)};function a(){let d=r();if(!d)throw new Error(`expression "${n}": unexpected end`);if(d.k==="num")return()=>d.v;if(d.k==="op"&&d.v==="("){let u=h();return o(")"),u}if(d.k==="op"&&d.v==="-"){let u=c();return m=>-u(m)}if(d.k==="op"&&d.v==="+")return c();if(d.k==="name"){if(s()&&s().v==="("){let u=Object.hasOwn(Nf,d.v)?Nf[d.v]:null;if(!u)throw new Error(`expression "${n}": unknown function ${d.v}`);r();let m=[];if(s()&&s().v!==")")for(m.push(h());s()&&s().v===",";)r(),m.push(h());return o(")"),_=>u(...m.map(p=>p(_)))}return Object.hasOwn(Uf,d.v)?()=>Uf[d.v]:(i.add(d.v),u=>{let m=Object.hasOwn(u,d.v)?u[d.v]:void 0;if(typeof m!="number"||!Number.isFinite(m))throw new Error(`expression "${n}": unknown name ${d.v}`);return m})}throw new Error(`expression "${n}": unexpected "${d.v}"`)}function c(){return a()}function l(){let d=c();for(;s()&&"*/%".includes(s().v)&&s().k==="op";){let u=r().v,m=c(),_=d;d=u==="*"?p=>_(p)*m(p):u==="/"?p=>_(p)/m(p):p=>_(p)%m(p)}return d}function h(){let d=l();for(;s()&&(s().v==="+"||s().v==="-")&&s().k==="op";){let u=r().v,m=l(),_=d;d=u==="+"?p=>_(p)+m(p):p=>_(p)-m(p)}return d}let f=h();if(e<t.length)throw new Error(`expression "${n}": unexpected "${t[e].v}"`);return{names:i,fn:f}}var Of=new Map;function dn(n,t={}){if(typeof n=="number")return n;if(typeof n!="string")throw new Error(`expected a number or an expression, got ${JSON.stringify(n)}`);let e=Of.get(n);return e||(e=uv(n),Of.set(n,e)),e.fn(t)}var Ji=(n,t)=>n.map(e=>dn(e,t));function Ph(n,t={}){return String(n).replace(/\{([^{}:]+)(?::(\d))?\}/g,(e,i,s)=>{let r=dn(i.trim(),t),o=s!==void 0?+s:Math.abs(r-Math.round(r))<1e-9?0:1;return r.toFixed(o)})}var Kt={add:(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],sub:(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],scale:(n,t)=>[n[0]*t,n[1]*t,n[2]*t],lerp:(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e],len:n=>Math.hypot(n[0],n[1],n[2])},fn={ident:()=>[0,0,0,1],fromAxisAngle(n,t){let e=Math.hypot(n[0],n[1],n[2])||1,i=Math.sin(t/2)/e;return[n[0]*i,n[1]*i,n[2]*i,Math.cos(t/2)]},mul(n,t){return[n[3]*t[0]+n[0]*t[3]+n[1]*t[2]-n[2]*t[1],n[3]*t[1]-n[0]*t[2]+n[1]*t[3]+n[2]*t[0],n[3]*t[2]+n[0]*t[1]-n[1]*t[0]+n[2]*t[3],n[3]*t[3]-n[0]*t[0]-n[1]*t[1]-n[2]*t[2]]},rotate(n,t){let[e,i,s,r]=n,o=2*(i*t[2]-s*t[1]),a=2*(s*t[0]-e*t[2]),c=2*(e*t[1]-i*t[0]);return[t[0]+r*o+(i*c-s*a),t[1]+r*a+(s*o-e*c),t[2]+r*c+(e*a-i*o)]},slerp(n,t,e){let[i,s,r,o]=t,a=n[0]*i+n[1]*s+n[2]*r+n[3]*o;a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c,l;if(a>.9995)c=1-e,l=e;else{let d=Math.acos(a),u=Math.sin(d);c=Math.sin((1-e)*d)/u,l=Math.sin(e*d)/u}let h=[n[0]*c+i*l,n[1]*c+s*l,n[2]*c+r*l,n[3]*c+o*l],f=Math.hypot(...h)||1;return h.map(d=>d/f)}},Ki={linear:n=>n,inOut:n=>n*n*(3-2*n),out:n=>1-(1-n)*(1-n)},Jr=n=>Math.min(1,Math.max(0,n)),zs=n=>n*Math.PI/180,Vn=()=>({p:[0,0,0],q:fn.ident()}),xl=(n,t)=>Kt.add(fn.rotate(n.q,t),n.p),yl=(n,t)=>({q:fn.mul(n.q,t.q),p:Kt.add(fn.rotate(n.q,t.p),n.p)});function dv(n,t,e){return{p:Kt.lerp(n.p,t.p,e),q:fn.slerp(n.q,t.q,e)}}function _l(n,t=[0,0,0]){if(!n)return[0,0,0];if(Array.isArray(n))return n.slice(0,3);let e=[0,0,n.dz||0];if(n.outx!==void 0&&(e[0]=(t[0]>=0?1:-1)*n.outx),n.radial!==void 0){let i=Math.hypot(t[0],t[1]),s=i>1e-6?[t[0]/i,t[1]/i]:[1,0];e[0]+=s[0]*n.radial,e[1]+=s[1]*n.radial}return n.dx!==void 0&&(e[0]+=n.dx),n.dy!==void 0&&(e[1]+=n.dy),e}function Lh(n,t){let e=n.rot||null,i=n.dp;if(i===void 0&&((n.radial!==void 0||n.outx!==void 0)&&(i={radial:n.radial,outx:n.outx,dz:n.dz}),i))for(let s of Object.keys(i))i[s]===void 0&&delete i[s];return{t:n.t??0,dp:_l(i,t),deg:e?e.deg:0,axis:e?e.axis:null,pivot:e?e.pivot||[0,0,0]:null}}function gl(n){if(!n.axis||!n.deg)return{p:n.dp.slice(),q:fn.ident()};let t=fn.fromAxisAngle(n.axis,zs(n.deg)),e=n.pivot||[0,0,0];return{q:t,p:Kt.add(Kt.sub(e,fn.rotate(t,e)),n.dp)}}function fv(n,t,e){return{t:0,dp:Kt.lerp(n.dp,t.dp,e),deg:n.deg+(t.deg-n.deg)*e,axis:n.axis||t.axis,pivot:n.pivot||t.pivot}}function pv(n,t,e=Ki.inOut){if(t<=n[0].t)return gl(n[0]);let i=n[n.length-1];if(t>=i.t)return gl(i);for(let s=0;s<n.length-1;s++){let r=n[s],o=n[s+1];if(t>=r.t&&t<=o.t){let a=o.t>r.t?(t-r.t)/(o.t-r.t):1;return gl(fv(r,o,e(a)))}}return gl(i)}function Nh(n,t,e,i,s={}){let r=s[n],o=Vn();if(r?.fixed)o={p:r.fixed.p.slice(),q:r.fixed.q.slice()};else if(r?.samples)o=mv(r.samples,Uh(r,t,i)[Object.keys(r.vars)[0]]);else if(r){let c={...i,...Uh(r,t,i)};for(let l of r.chain||[]){let h;if(l.t)h={q:fn.ident(),p:Ji(l.t,c)};else if(l.rx!==void 0||l.ry!==void 0||l.rz!==void 0){let f=l.rx!==void 0?[1,0,0]:l.ry!==void 0?[0,1,0]:[0,0,1];h={q:fn.fromAxisAngle(f,zs(dn(l.rx??l.ry??l.rz,c))),p:[0,0,0]}}else if(l.rot){let f=fn.fromAxisAngle(Ji(l.rot.axis,c),zs(dn(l.rot.deg,c))),d=l.rot.pivot?Ji(l.rot.pivot,c):[0,0,0];h={q:f,p:Kt.sub(d,fn.rotate(f,d))}}else throw new Error(`pose ${n}: unknown chain entry ${JSON.stringify(l)}`);o=yl(h,o)}}let a=e?_l(e):[0,0,0];return{q:o.q,p:Kt.add(o.p,a)}}function mv(n,t){if(!(t>n[0][0]))return{p:n[0][1].slice(),q:n[0][2].slice()};let e=n[n.length-1];if(t>=e[0])return{p:e[1].slice(),q:e[2].slice()};let i=0,s=n.length-1;for(;s-i>1;){let o=i+s>>1;n[o][0]<=t?i=o:s=o}let r=(t-n[i][0])/(n[s][0]-n[i][0]);return{p:Kt.lerp(n[i][1],n[s][1],r),q:fn.slerp(n[i][2],n[s][2],r)}}function Uh(n,t,e){let i={};for(let[s,r]of Object.entries(n?.vars||{}))i[s]=t&&t[s]!=null?t[s]:dn(r,e);return i}function Dh(n,t,e,i){let s={};for(let r of Object.keys(t?.vars||{})){let o=n.vars?.[r]??n[r];s[r]=i&&i[r]!=null?i[r]:o!=null?dn(o,e):null}return Uh(t,s,e)}function gv(n,t,e,i,s){let r=a=>Nh(a.pose,Dh(a,i[a.pose],e,s),a.dp,e,i);if(t<=n[0].t)return r(n[0]);let o=n[n.length-1];if(t>=o.t)return r(o);for(let a=0;a<n.length-1;a++){let c=n[a],l=n[a+1];if(t>=c.t&&t<=l.t){let h=Ki.inOut(l.t>c.t?(t-c.t)/(l.t-c.t):1);if(c.pose===l.pose){let f=i[c.pose],d=Dh(c,f,e,s),u=Dh(l,f,e,s),m={};for(let g of Object.keys(d))m[g]=d[g]+(u[g]-d[g])*h;let _=c.dp?_l(c.dp):[0,0,0],p=l.dp?_l(l.dp):[0,0,0];return Nh(c.pose,m,Kt.lerp(_,p,h),e,i)}return dv(r(c),r(l),h)}}return r(o)}function _v(n,t){let e=n.groups[t]?.pose;return n.poses[e]?Nh(e,null,null,n.params,n.poses):Vn()}function xv(n,t){return n.initial?.group[t]||_v(n,t)}function yv(n,t){let e=[];for(let i of n||[]){let s=i.repeat?Object.entries(i.repeat)[0]:null;(s?s[1]:[null]).forEach((o,a)=>{let c=s?{...t,[s[0]]:o}:t,l={type:i.type,group:i.group||null,index:a,label:i.label?Ph(i.label,c):""},h=i.t?Ji(i.t,c):[0,1];if(l.t=[Math.max(0,Math.min(1,h[0])),Math.max(0,Math.min(1,h[1]))],l.at=Ji(i.at||[0,0,0],c),i.type==="drill"){let f=Ji(i.axis||[0,0,-1],c),d=Kt.len(f)||1;l.axis=Kt.scale(f,1/d),l.dia=dn(i.dia??3,c),l.depth=dn(i.depth??10,c),l.surface=dn(i.surface??0,c),l.approach=dn(i.approach??12,c)}else if(i.type==="callout")l.text=Ph(i.text||"",c);else throw new Error(`unknown op type ${i.type}`);e.push(l)})}return e}function Ff(n,t){return t<=.15?-n.approach*(1-Ki.inOut(t/.15)):t<=.75?n.depth*Ki.inOut((t-.15)/.6):n.depth-(n.depth+n.approach)*Ki.inOut((t-.75)/.25)}function Bf(n,t){let e=[];for(let i of n.ops){if(t<i.step.t0)break;let s=i.t1-i.t0,r=s>0?Jr((t-i.t0)/s):1,o=t<i.t0?"pending":t>=i.t1?"done":"active",a={op:i,phase:o,u:r};if(i.type==="drill"){a.tip=o==="active"?Ff(i,r):null;let c=o==="done"?i.depth:o==="active"?Math.max(...[.15,.75].map(l=>Ff(i,Math.min(r,l)))):0;a.hole=Math.max(0,c-i.surface)}e.push(a)}return e}function Fh(n,t={}){let e={};for(let i of n.options||[])e[i.id]=typeof t[i.id]=="boolean"?t[i.id]:!!i.default;return e}function vv(n,t){if(!n.option)return!0;let e=n.option.startsWith("!"),i=!!t[e?n.option.slice(1):n.option];return e?!i:i}function Bh(n,t={}){let e=t.optional||{},i=Fh(n,t.options),s=p=>!(p.optional&&e[p.id]===!1)&&vv(p,i),r=new Map;for(let p of t.steps||n.steps)for(let g of p.moves||[])for(let y of g.to)!y.startsWith("@")&&!r.has(y)&&r.set(y,p);let o=new Set([...r].filter(([,p])=>!s(p)).map(([p])=>p)),a=t.initial||null,c=new Map(n.instances.map(p=>[p.id,p])),l=[],h=new Map,f=new Map,d=[],u=0;for(let p of t.steps||n.steps){if(!s(p))continue;let g=p.dur??3,y={id:p.id,index:l.length,stage:p.stage,title:p.title,text:p.text||"",dur:g,t0:u,t1:u+g,raw:p,targets:new Set,groupTargets:new Set},T=[];for(let E of p.moves||[]){let A=E.to,v=A.length,[w,L]=E.t||[0,1],I=Math.min(E.stagger||0,v>1?.7/(v-1):0);for(let U=0;U<v;U++){let B=A[U];if(o.has(B)&&!a)continue;let X=w+U*I*(L-w),D=L-(v-1-U)*I*(L-w),G={step:y,t0:u+X*g,t1:u+D*g,hideAfter:!!E.hideAfter};if(B.startsWith("@")){let $=B.slice(1);G.keys=E.keys.map(V=>({...V,pose:V.pose||n.groups?.[$]?.pose})).sort((V,et)=>V.t-et.t),f.has($)||f.set($,[]),f.get($).push(G),T.push(f.get($)),y.groupTargets.add($)}else{if(a&&!a.inst[B]?.visible)continue;let $=c.get(B)?.center||[0,0,0],V;E.keys?V=E.keys.map(et=>Lh(et,$)):V=[Lh({t:0,...E.from},$),Lh({t:1},$)],V.sort((et,q)=>et.t-q.t),G.keys=V,h.has(B)||h.set(B,[]),h.get(B).push(G),y.targets.add(B)}}}let S=yv(p.ops,n.params||{});if(!((p.moves||[]).length&&!y.targets.size&&!y.groupTargets.size&&!S.length)){for(let E of S)d.push({...E,step:y,t0:u+E.t[0]*g,t1:u+E.t[1]*g}),y.ops=(y.ops||0)+1;l.push(y),u+=g}}for(let p of h.values())p.sort((g,y)=>g.step.t0-y.step.t0||g.t0-y.t0);for(let p of f.values())p.sort((g,y)=>g.step.t0-y.step.t0||g.t0-y.t0);let m=new Set,_=new Set;for(let p of n.instances)h.has(p.id)||(a&&a.inst[p.id]?.visible?m.add(p.id):_.add(p.id));return d.sort((p,g)=>p.step.t0-g.step.t0||p.t0-g.t0),{steps:l,total:u,tracks:h,groupTracks:f,absent:_,idle:m,initial:a,ops:d,params:n.params||{},poses:n.poses||{},groups:n.groups||{}}}function kf(n,t){let e=Hs(n,n.total,{vars:t}),i={};for(let[s,r]of Object.entries(e.inst))i[s]={visible:r.visible,pose:r.pose};return{inst:i,group:e.group}}function Qi(n,t){if(!n.steps.length)return-1;for(let e=n.steps.length-1;e>=0;e--)if(t>=n.steps[e].t0)return e;return 0}function Hs(n,t,e={}){let i={},s={},r=Qi(n,t),o=n.steps[r];for(let[a,c]of n.tracks){let l=n.initial?.inst[a],h=l?l.pose:Vn(),f=!!l,d=!1,u=l?"placed":"future";for(let m of c){if(t<m.step.t0)break;f=!0,u="placed";let _=m.t1-m.t0,p=_>0?Jr((t-m.t0)/_):t>=m.t1?1:0;h=pv(m.keys,p),t>m.t0&&t<m.t1&&(d=!0),m.hideAfter&&t>=m.t1&&(f=!1,u="gone")}i[a]={visible:f,absent:!1,phase:u,pose:h,active:d}}for(let a of n.absent)i[a]={visible:!1,absent:!0,phase:"absent",pose:Vn(),active:!1};for(let a of n.idle||[])i[a]={visible:!0,absent:!1,phase:"placed",pose:n.initial.inst[a].pose,active:!1};for(let a of Object.keys(n.initial?.group||{}))n.groupTracks.has(a)||(s[a]=n.initial.group[a]);for(let[a,c]of n.groupTracks){let l=xv(n,a);for(let h of c){if(t<h.step.t0)break;let f=h.t1-h.t0,d=f>0?Jr((t-h.t0)/f):t>=h.t1?1:0;l=gv(h.keys,d,n.params,n.poses,e.vars)}s[a]=l}return{T:t,stepIndex:r,step:o,inst:i,group:s}}var bv=(n,t)=>((t-n)%360+540)%360-180;function kh(n,t,e){return{target:Kt.lerp(n.target,t.target,e),az:n.az+bv(n.az,t.az)*e,el:n.el+(t.el-n.el)*e,dist:n.dist+(t.dist-n.dist)*e}}function Mv(n,t,e){if(!t.length)return null;let i=Qi(n,e),s=n.steps[i],r=t[i],o=t[Math.max(0,i-1)],a=Math.min(2.4,s.dur*.7),c=a>0?Ki.inOut(Jr((e-s.t0)/a)):1;return kh(o,r,i===0?1:c)}function zf(n){let t=zs(n.az),e=zs(n.el);return[n.target[0]+n.dist*Math.sin(t)*Math.cos(e),n.target[1]-n.dist*Math.cos(t)*Math.cos(e),n.target[2]+n.dist*Math.sin(e)]}function Oh(n,t,e,i=null,s=0){let r=[1e9,1e9,1e9],o=[-1e9,-1e9,-1e9],a=0;for(let h of e){let f=t.get(h),d=n.inst[h];if(!f||!d||!d.visible)continue;let u=n.group[f.group]||Vn(),m=s&&i?i.get(h):null,_=m?{p:Kt.add(d.pose.p,Kt.scale(m,s)),q:d.pose.q}:d.pose,p=yl(u,_),g=f.bbox;for(let y=0;y<8;y++){let T=xl(p,[y&1?g[3]:g[0],y&2?g[4]:g[1],y&4?g[5]:g[2]]);for(let S=0;S<3;S++)r[S]=Math.min(r[S],T[S]),o[S]=Math.max(o[S],T[S])}a++}let c=a?[(r[0]+o[0])/2,(r[1]+o[1])/2,(r[2]+o[2])/2]:[0,0,0],l=a?Kt.len(Kt.sub(o,r))/2:0;return{lo:r,hi:o,n:a,center:c,radius:l}}function Hf(n,t,e,{fov:i=38,aspect:s=1.5,opts:r={},allIds:o=null}={}){let a=t.raw.camera||{},l=[t.t0+1e-6,(t.t0+t.t1)/2,t.t1-1e-6].map(L=>Hs(n,L,r)),h=a.focus&&a.focus.length?a.focus:o||[...e.keys()],f=l.map(L=>Oh(L,e,h)).filter(L=>L.n);if(!f.length)return{target:[0,0,100],endTarget:[0,0,100],az:a.az??38,el:a.el??35,dist:1200,follow:!1,focus:h,travel:0,rOne:0};let d=[1e9,1e9,1e9],u=[-1e9,-1e9,-1e9];for(let L of f)for(let I=0;I<3;I++)d[I]=Math.min(d[I],L.lo[I]),u[I]=Math.max(u[I],L.hi[I]);let m=[(d[0]+u[0])/2,(d[1]+u[1])/2,(d[2]+u[2])/2],_=Math.tan(zs(i)/2),p=Math.min(_,_*(s||1)),g=2*Math.atan(p),y=L=>Math.max(220,Math.max(60,L)/Math.sin(g/2)*1.05/(a.zoom||1)),T=Kt.len(Kt.sub(u,d))/2,S=Math.max(...f.map(L=>L.radius)),E=0;for(let L=0;L<f.length;L++)for(let I=L+1;I<f.length;I++)E=Math.max(E,Kt.len(Kt.sub(f[L].center,f[I].center)));let A=a.follow!=null?!!a.follow:E>Math.max(120,S*.6),v=Oh(l[l.length-1],e,h),w=A&&v.n?v.center:m;return{target:m,endTarget:w,az:a.az??38,el:a.el??35,dist:y(A?S*1.15:T),follow:A,focus:h,travel:E,rOne:S}}function Vf(n,t,e,i,{state:s=null,opts:r={},explodeOff:o=null,explode:a=0}={}){let c=Mv(n,t,e);if(!c)return null;let l=Qi(n,e),h=t[l],f=l>0&&t[l-1].follow;if(h?.follow||f){let d=s||Hs(n,e,r),u=h.target;if(h.follow){let y=Oh(d,i,h.focus,o,a);y.n&&(u=y.center)}let m=n.steps[l],_=Math.min(2.4,m.dur*.7),p=Ki.inOut(_>0?Jr((e-m.t0)/_):1),g=l===0?u:t[l-1].endTarget||t[l-1].target;c.target=Kt.lerp(g,u,p)}return c}function Gf(n,t,e){let i=[],s=[],r=[...t.values()].filter(o=>o.part===e);if(!r.length)return{direct:i,group:s};for(let o=0;o<n.steps.length;o++){let a=n.steps[o];if([...a.targets].some(h=>t.get(h)?.part===e)){i.push(o);continue}if(!a.groupTargets.size)continue;let c=r.filter(h=>h.group&&a.groupTargets.has(h.group));if(!c.length)continue;let l=Hs(n,a.t0+1e-6);c.some(h=>l.inst[h.id]?.visible)&&s.push(o)}return{direct:i,group:s}}var zh=new Map;function _e(n,t){if(zh.has(n))return zh.get(n);let e=t;try{let i=getComputedStyle(document.documentElement).getPropertyValue("--3d-"+n).trim(),s=/^#([0-9a-f]{6})$/i.exec(i);s&&(e=parseInt(s[1],16))}catch{}return zh.set(n,e),e}var on=(n,t)=>"#"+_e(n,t).toString(16).padStart(6,"0");function Wf(n,t=""){try{return getComputedStyle(document.documentElement).getPropertyValue(n).trim()||t}catch{return t}}var ts=1,vl=new Map;function Ml(n){let t=vl.get(n.id);if(!t){let e=new Fe,i=new Je(n.positions,3);e.setAttribute("position",i),e.setIndex(new Je(n.indices,1));let s=new On(new F(...n.bbox.slice(0,3)),new F(...n.bbox.slice(3)));e.boundingBox=s,e.boundingSphere=s.getBoundingSphere(new ii);let r=new Fe;r.setAttribute("position",i),r.setIndex(new Je(n.edges,1)),r.boundingSphere=e.boundingSphere,t={geo:e,edges:r,bbox:n.bbox,nf:n.nf},vl.set(n.id,t)}return t}function Xf(){for(let n of vl.values())n.geo.dispose(),n.edges.dispose();vl.clear()}var Sv=.034,wv=5,bl=class{constructor(t){this.host=t,this.renderer=new dl({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.sharp=Math.min(window.devicePixelRatio||1,2),this.renderer.setPixelRatio(this.sharp),this.slow=0,this.heavy=!1,this.draft=!1,this.renderer.localClippingEnabled=!0,this.renderer.outputColorSpace=Ye,t.appendChild(this.renderer.domElement),this.scene=new xr,this.camera=new Ze(30,1,5,12e3),this.camera.up.set(0,0,1),this.camera.layers.enable(ts),this.camera.position.set(600,-900,700),this.controls=new jr(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.14,this.controls.maxDistance=6e4,this.controls.zoomToCursor=!0,this.controls.screenSpacePanning=!0,this.scene.add(new Lr(_e("sky",15265526),_e("ground",3159356),1.1));let e=new Wi(_e("sun",16777215),1.6);e.position.set(400,-600,900),this.scene.add(e);let i=new Wi(_e("fill",11848684),.6);i.position.set(-700,500,300),this.scene.add(i);let s=new Wi(_e("rim",16769728),.35);s.position.set(0,900,-300),this.scene.add(s),this.onFrame=null,this.onRender=null,this.onUserCamera=null,this.glide=null,this.frames=0,this.raf=0,this.last=0,this.controls.addEventListener("start",()=>{this.glide=null,this.onUserCamera&&this.onUserCamera(),this.request()}),this.controls.addEventListener("change",()=>this.request()),this.renderer.domElement.addEventListener("webglcontextrestored",()=>this.request()),new ResizeObserver(()=>this.resize()).observe(t),this.resize()}showcase(){let t=this.controls,e=()=>{t.autoRotate=!1};t.enableZoom=!1,t.enablePan=!1,!matchMedia("(prefers-reduced-motion: reduce)").matches&&(t.autoRotate=!0,t.autoRotateSpeed=4,t.addEventListener("start",e),setTimeout(e,15e3),this.request())}turn(t,e){this.controls.autoRotate=!1;let i=this.view();this.setView({...i,az:i.az+t,el:Math.max(-85,Math.min(85,i.el+e))})}request(){this.raf||(this.raf=requestAnimationFrame(t=>this.tick(t)))}tick(t){this.raf=0;let e=this.last?Math.min(.25,(t-this.last)/1e3):0;this.last=t;let i=!1;if(this.onFrame&&this.onFrame(e)&&(i=!0),this.glide){let s=this.glide;s.t=Math.min(1,s.t+e/s.dur);let r=s.t*s.t*(3-2*s.t);this.place(kh(s.from,s.to,r)),s.t>=1?this.glide=null:i=!0}this.controls.update()&&(i=!0),e>0&&(this.slow=e>Sv?this.slow+1:0,this.slow>=wv&&(this.heavy=!0)),this.draftMode(i&&this.heavy),this.fitDepth(),this.renderer.render(this.scene,this.camera),this.lens&&this.drawLens(),this.frames++,this.onRender&&this.onRender(),i?this.request():this.last=0}draftMode(t){if(clearTimeout(this.settle),t!==this.draft){if(!t){this.settle=setTimeout(()=>{this.applyDraft(!1),this.request()},120);return}this.applyDraft(!0)}}applyDraft(t){this.draft=t,this.renderer.setPixelRatio(t?Math.max(1,this.sharp/2):this.sharp),t?this.camera.layers.disable(ts):this.camera.layers.enable(ts)}resetSpeed(){this.slow=0,this.heavy=!1}fitDepth(){let t=this.camera,e=t.position.distanceTo(this.controls.target),i=Math.min(5,Math.max(.01,e/200)),s=Math.max(12e3,e*6);(Math.abs(i-t.near)>i*.1||s!==t.far)&&(t.near=i,t.far=s,t.updateProjectionMatrix())}resize(){let t=Math.max(1,this.host.clientWidth),e=Math.max(1,this.host.clientHeight);this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.request()}view(){let t=this.camera.position,e=this.controls.target,i=Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z)||1,s=Math.asin((t.z-e.z)/i)*180/Math.PI,r=Math.atan2(t.x-e.x,-(t.y-e.y))*180/Math.PI;return{target:[e.x,e.y,e.z],az:r,el:s,dist:i}}place(t){let e=zf(t);this.camera.position.set(e[0],e[1],e[2]),this.controls.target.set(t.target[0],t.target[1],t.target[2]),this.camera.lookAt(this.controls.target)}setView(t,e=0){e>0&&!matchMedia("(prefers-reduced-motion: reduce)").matches?this.glide={from:this.view(),to:t,t:0,dur:e}:(this.glide=null,this.place(t)),this.request()}setClip(t){this.renderer.clippingPlanes=t||[],this.request()}hit(t,e){let i=this.rc||(this.rc=new Ur);return i.setFromCamera(new At(e.x,e.y),this.camera),i.intersectObjects(t,!1).find(s=>[...this.renderer.clippingPlanes,...s.object.material.clippingPlanes||[]].every(r=>r.distanceToPoint(s.point)>=-1e-6))||null}ray(t,e){let i=new F(t/this.host.clientWidth*2-1,1-e/this.host.clientHeight*2,.5).unproject(this.camera),s=this.camera.position;return{origin:s.toArray(),dir:i.sub(s).normalize().toArray()}}drawLens(){let{x:t,y:e,left:i,top:s,size:r,zoom:o}=this.lens,a=this.renderer,c=this.camera,l=this.host.clientWidth,h=this.host.clientHeight,f=r/o;c.setViewOffset(l,h,t-f/2,e-f/2,f,f),a.setViewport(i,h-s-r,r,r),a.setScissor(i,h-s-r,r,r),a.setScissorTest(!0),a.render(this.scene,c),a.setScissorTest(!1),a.setViewport(0,0,l,h),c.clearViewOffset()}project(t){let e=new F(t[0],t[1],t[2]).project(this.camera);return e.z>1?null:[(e.x*.5+.5)*this.host.clientWidth,(-e.y*.5+.5)*this.host.clientHeight]}snapshot(t=null){this.applyDraft(!1),this.renderer.render(this.scene,this.camera);let e=this.renderer.domElement;if(!t)return e.toDataURL("image/png");let i=document.createElement("canvas"),s=i.getContext("2d");return i.width=e.width,i.height=e.height,s.drawImage(e,0,0),t(s,e.width/this.host.clientWidth),i.toDataURL("image/png")}};var Ev=["show","fade","hide"];function Tv(n,t){let e=n.find(i=>i.id===t);return e?n.filter(i=>i.part===e.part).map(i=>i.id):[]}var Sl=class{constructor(t=50){this.cap=t,this.map=new Map,this.past=[],this.future=[],this.rev=0,this.scopeAll=!1,this.scopePart=null}selectPart(t){let e=t||null;return e!==this.scopePart&&(this.scopePart=e,this.scopeAll=!1),this.scopeAll}setScope(t){return this.scopeAll=!!t,this.scopeAll}targetIds(t,e){if(!e)return[];let i=Tv(t,e);return this.scopeAll&&i.length>1?i:[e]}get(t){return this.map.get(t)||"show"}get size(){return this.map.size}counts(){let t=0,e=0;for(let i of this.map.values())i==="hide"?t++:e++;return{hidden:t,faded:e}}get any(){return this.map.size>0}snap(){return[...this.map]}load(t){this.map=new Map(t),this.rev++}set(t,e){if(!Ev.includes(e))return!1;let i=new Map(this.map);for(let s of t)e==="show"?i.delete(s):i.set(s,e);return this.commit(i)}isolate(t,e){let i=new Set(e);if(t.every(c=>i.has(c)?this.get(c)==="show":this.get(c)==="hide")&&this.isoBefore){let c=this.isoBefore;return this.isoBefore=null,this.commit(new Map(c))}let r=this.snap(),o=new Map;for(let c of t)i.has(c)||o.set(c,"hide");let a=this.commit(o);return a&&(this.isoBefore=r),a}reset(){return this.commit(new Map)}commit(t){return Av(t,this.map)?!1:(this.past.push(this.snap()),this.past.length>this.cap&&this.past.shift(),this.future=[],this.map=t,this.rev++,this.isoBefore=null,!0)}get canUndo(){return this.past.length>0}get canRedo(){return this.future.length>0}undo(){return this.past.length?(this.future.push(this.snap()),this.load(this.past.pop()),!0):!1}redo(){return this.future.length?(this.past.push(this.snap()),this.load(this.future.pop()),!0):!1}serialize(){let t={hide:[],fade:[]};for(let[i,s]of this.map)t[s].push(i);let e=[];for(let i of["hide","fade"])t[i].length&&e.push(`${i}=${t[i].sort().join(",")}`);return e.join("&")}restore(t,e){let i=typeof t=="string"?new URLSearchParams(t):t,s=e?new Set(e):null,r=new Map;for(let o of["fade","hide"])for(let a of(i.get(o)||"").split(","))a&&/^[\w.-]{1,64}$/.test(a)&&(!s||s.has(a))&&r.set(a,o);this.map=r,this.rev++,this.past=[],this.future=[],this.isoBefore=null}};function Av(n,t){if(n.size!==t.size)return!1;for(let[e,i]of n)if(t.get(e)!==i)return!1;return!0}function $f({added:n,user:t="show",xray:e=!1,focus:i=!1,partGhost:s=!1,nextPreview:r=!1}){return!n&&!r?{draw:!1,opacity:0,pickable:!1,outline:0,tier:"absent"}:t==="hide"?{draw:!1,opacity:0,pickable:!1,outline:0,tier:"hide"}:t==="fade"?{draw:!0,opacity:.16,pickable:!1,outline:.35,tier:"fade"}:!n&&r?{draw:!0,opacity:.14,pickable:!1,outline:0,tier:"preview"}:e&&!i?{draw:!0,opacity:.18,pickable:!0,outline:.5,tier:"xray"}:s?{draw:!0,opacity:.42,pickable:!0,outline:1,tier:"ghost"}:{draw:!0,opacity:1,pickable:!0,outline:1,tier:"normal"}}function qf(n,t,e){if(!n)return"show";let i=t.filter(o=>o.group===n).map(o=>o.id);if(!i.length)return"show";let s=i.map(e);if(s.every(o=>o==="hide"))return"hide";let r=s.filter(o=>o!=="hide");return r.length&&r.every(o=>o==="fade")?"fade":"show"}function Yf(n,t){return[...n].filter(e=>t(e)==="hide")}function Zf(n,t){return n==="hide"?`${t} hidden`:n==="fade"?`${t} faded`:`${t} shown`}var Cv=new Ut(_e("highlight",3900150)),Rv=new bi({color:_e("hole",461068),polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Iv=new oi({color:_e("steel",12174028),metalness:.85,roughness:.28}),Pv=new oi({color:_e("chuck",2962235),metalness:.5,roughness:.5}),jf=new F(0,1,0),Lv=new Ut(_e("edge",658446)),Dv=new Ut(_e("edge-faded",6258608)),Nv=.12,wl=class{constructor(t,e,i){this.stage=t,this.m=e,this.base=i,this.root=new je,this.root.visible=!1,t.scene.add(this.root),this.seq="assembly",this.opts={xray:!1,ghost:!1,explode:0,edges:!0,section:{on:!1,axis:"x",pos:0},optional:{},options:{},vars:{}},this.objs=new Map,this.groups=new Map,this.T=0,this.autoCam=!0,this.clipPlane=new ze(new F(-1,0,0),0),this.instById=new Map(e.instances.map(s=>[s.id,s])),this.labels=[],this.opObjs=new Map,this.loaded=0,this.vis=new Sl,this.hover=null,this.opState=new Map,this.opRev=-1,this.onVis=null,this.groupInsts=new Map;for(let s of e.instances)this.groupInsts.has(s.group)||this.groupInsts.set(s.group,[]),this.groupInsts.get(s.group).push({id:s.id,group:s.group})}load(t){let e=new Or(1600,32,_e("grid-major",4936541),_e("grid",3159613));e.rotation.x=Math.PI/2,e.position.set(0,300,-.2),e.material.transparent=!0,e.material.opacity=.5,this.root.add(e);for(let l of Object.keys(this.m.groups)){let h=new je;this.groups.set(l,h),this.root.add(h)}for(let l of this.m.instances){let h=this.m.parts[l.part]||{color:on("part",13421772),kind:"printed"},f=new oi({color:h.color,roughness:h.kind==="hardware"?.35:.62,metalness:h.kind==="hardware"?.6:.03,flatShading:!0,side:nn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});f.emissive=Cv.clone(),f.emissiveIntensity=0;let d=new Cn({color:_e("edge",658446),transparent:!0,opacity:.45}),u=new je;u.name=l.id,u.visible=!1,(this.groups.get(l.group)||this.root).add(u),this.objs.set(l.id,{inst:l,holder:u,mesh:null,lines:null,mat:f,lmat:d,part:h})}this.recompile();let i=this.m.instances.length,s=l=>Qs(l.mesh).then(h=>{let f=this.objs.get(l.id),{geo:d,edges:u}=Ml(h);if(f.mesh=new Ae(d,f.mat),f.mesh.userData.instance=l.id,f.lines=new si(u,f.lmat),f.lines.layers.set(ts),l.m)for(let m of[f.mesh,f.lines]){let _=l.m;m.matrixAutoUpdate=!1,m.matrix.set(_[0],_[3],_[6],_[9],_[1],_[4],_[7],_[10],_[2],_[5],_[8],_[11],0,0,0,1)}f.holder.add(f.mesh,f.lines),this.loaded++,t&&t(this.loaded,i),this.applyObj(l.id),this.stage.request()}),r=Promise.all(this.m.instances.map(s)),o=this.tl.steps[0]?[...this.tl.steps[0].targets]:[],a=Promise.all(o.map(l=>Qs(this.instById.get(l).mesh))),c=this.m.instances.every(l=>wu(l.mesh))?Promise.resolve():fo(this.base+"/"+(this.m.pack||"assembly.vpk.gz"));return{first:Promise.race([a,c.then(()=>a)]),all:Promise.all([r,c])}}dispose(){for(let t of this.objs.values())t.mat.dispose(),t.lmat.dispose();this.root.children.find(t=>t.type==="GridHelper")?.dispose(),this.clearOps(),this.stage.scene.remove(this.root)}setActive(t){this.root.visible=t,t?(this.applyClip(),this.stage.request()):(this.stage.setClip([]),this.labels=[])}recompile(){let t=this.tl&&this.tl.steps[Qi(this.tl,this.T)]?.id,e=Bh(this.m,{optional:this.opts.optional,options:this.opts.options});this.asmTl=e,this.explodeOff=new Map;for(let[s,r]of e.tracks){let a=r[0].keys[0].dp.slice();if(Kt.len(a)<1){let c=this.instById.get(s).center,l=Math.hypot(c[0],c[1]);a=l>30?[c[0]/l*60,c[1]/l*60,0]:[0,0,60]}this.explodeOff.set(s,a)}if(this.tl=this.seq==="disassembly"&&this.m.disassembly?Bh(this.m,{optional:this.opts.optional,options:this.opts.options,steps:this.m.disassembly.steps,initial:kf(e)}):e,this.tl!==e){let s={t0:-2,t1:-1,id:""},r=e.ops.filter(o=>o.type==="drill").map(o=>({...o,step:s,t0:-2,t1:-1}));this.tl.ops=[...r,...this.tl.ops]}this.cams=this.tl.steps.map(s=>this.stepCamera(s)),this.buildOps();let i=t?this.tl.steps.findIndex(s=>s.id===t):-1;this.T=Math.min(this.T,this.tl.total),i>=0&&(this.T=Math.min(Math.max(this.T,this.tl.steps[i].t0),this.tl.steps[i].t1-1e-6)),this.apply()}setSequence(t){t==="disassembly"&&!this.m.disassembly&&(t="assembly"),!(t===this.seq&&this.tl)&&(this.seq=t,this.tl=null,this.T=0,this.selected=null,this.recompile())}refreshCams(){this.cams=this.tl.steps.map(t=>this.stepCamera(t))}get total(){return this.tl.total}stepCamera(t){let e=this.stage.camera;return Hf(this.tl,t,this.instById,{fov:e.fov,aspect:e.aspect||1,opts:this.opts})}get stepIndex(){return Qi(this.tl,this.T)}get step(){return this.tl.steps[this.stepIndex]}setT(t,{camera:e=!0}={}){this.T=Math.min(this.tl.total,Math.max(0,t)),this.apply(),e&&this.autoCam&&this.applyCamera()}applyCamera(t=0){if(this.m.model){this.frame(this.shownIds(),1.18,{az:38,el:34},t);return}let e=Vf(this.tl,this.cams,this.T,this.instById,{state:this.state,opts:this.opts,explodeOff:this.explodeOff,explode:this.opts.explode});e&&this.stage.setView(e,t)}seekStep(t,e="start"){let i=this.tl.steps[Math.max(0,Math.min(this.tl.steps.length-1,t))];this.autoCam=!0,this.setT(e==="end"?i.t1-1e-6:i.t0+1e-6,{camera:!1}),this.applyCamera(.45)}setOption(t,e){this.opts[t]=e,t==="optional"||t==="options"?this.recompile():(this.apply(),this.applyClip())}setVar(t,e){this.opts.vars={...this.opts.vars,[t]:e},this.apply()}applyClip(){let t=this.opts.section;if(this.root.visible&&t.on){let e={x:[-1,0,0],y:[0,-1,0],z:[0,0,-1]}[t.axis];this.clipPlane.normal.set(e[0],e[1],e[2]),this.clipPlane.constant=t.pos,this.stage.setClip([this.clipPlane])}else this.stage.setClip([])}apply(){this.state=Hs(this.tl,this.T,this.opts);let t=this.state;for(let[i,s]of this.groups){let r=t.group[i]||Vn();s.position.set(...r.p),s.quaternion.set(...r.q)}let e=this.tl.steps[t.stepIndex+1];this.nextTargets=e?e.targets:new Set;for(let i of this.objs.keys())this.applyObj(i);this.applyOps(),this.stage.request()}applyObj(t){let e=this.state,i=this.objs.get(t);if(!e||!i)return;let s=e.inst[t],r=e.step,o=!s.visible&&s.phase==="future"&&this.opts.ghost&&!s.absent&&this.nextTargets.has(t),a=this.vis.get(t),c=!!(r&&r.targets.has(t)),l=$f({added:s.visible,user:a,xray:this.opts.xray,focus:c,partGhost:!!i.part.ghost,nextPreview:o});i.lk=l,i.pickable=l.pickable;let h=l.draw?l.opacity:0;i.opT=h,i.op===void 0||i.user===void 0?(i.op=h,i.ramp=!1):i.user!==a&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(i.ramp=!0),i.user=a,i.ramp||(i.op=h),this.paint(i,t,s,o?Vn():s.pose)}paint(t,e,i,s){let r=t.lk;if(t.holder.visible=!!t.mesh&&(r.draw||t.op>.004),!t.holder.visible)return;if(s){let l=this.opts.explode?this.explodeOff.get(e):null,h=l?Kt.add(s.p,Kt.scale(l,this.opts.explode)):s.p;t.holder.position.set(...h),t.holder.quaternion.set(...s.q)}let o=t.op;t.mat.transparent=o<1,t.mat.opacity=o,t.mat.depthWrite=o>=.5;let a=e===this.selected||e===this.hover;t.mat.emissiveIntensity=r.tier==="preview"?.55:a?.35:r.tier==="fade"?0:this.m.model?.14:this.state.step?.targets.has(e)?.35:0;let c=this.opts.edges&&r.outline>0&&o>.004;t.lines.visible=c,c&&(t.lmat.color.copy(r.tier==="fade"?Dv:Lv),t.lmat.opacity=r.tier==="fade"?.5*Math.min(1,o/.16):.18+.3*o)}tick(t){let e=!1,i=t/Nv;for(let[s,r]of this.objs){if(!r.ramp)continue;let o=r.opT-r.op;Math.abs(o)<=i?(r.op=r.opT,r.ramp=!1):(r.op+=Math.sign(o)*i,e=!0),this.paint(r,s,null,null)}return e}userState(t){return this.vis.get(t)}setVis(t,e){let i=this.vis.set(t,e);return i&&this.visChanged(),i}isolate(t){let e=Array.isArray(t)?t:[t],i=this.vis.isolate(this.m.instances.map(s=>s.id),e);return i&&this.visChanged(),i}resetVis(){let t=this.vis.reset();return t&&this.visChanged(),t}undoVis(){let t=this.vis.undo();return t&&this.visChanged(),t}redoVis(){let t=this.vis.redo();return t&&this.visChanged(),t}restoreVis(t){this.vis.restore(t,this.m.instances.map(e=>e.id)),this.visChanged()}visChanged(){this.apply(),this.onVis&&this.onVis()}copies(t){let e=this.instById.get(t);return e?this.m.instances.filter(i=>i.part===e.part).map(i=>i.id):[]}setHover(t){if(t===this.hover)return;let e=this.hover;this.hover=t,this.state&&(e&&this.applyObj(e),t&&this.applyObj(t),this.stage.request())}boundsOf(t){let e=[1e9,1e9,1e9],i=[-1e9,-1e9,-1e9];for(let s of t){let r=this.instById.get(s),o=this.state?.inst[s];if(!r||!o)continue;let a=this.state.group[r.group]||Vn(),c=yl(a,o.visible?o.pose:Vn()),l=r.bbox;for(let h=0;h<8;h++){let f=xl(c,[h&1?l[3]:l[0],h&2?l[4]:l[1],h&4?l[5]:l[2]]);for(let d=0;d<3;d++)e[d]=Math.min(e[d],f[d]),i[d]=Math.max(i[d],f[d])}}return e[0]>i[0]?null:{lo:e,hi:i}}shownIds(){return[...this.objs].filter(([,t])=>t.lk?.draw&&t.pickable).map(([t])=>t)}fit(t={},e=.45){return this.autoCam=!1,this.frame(this.shownIds(),1.18,t,e)}focus(t){return this.autoCam=!1,this.frame([t],1.5)}frame(t,e,i={},s=.45){let r=this.boundsOf(t);if(!r)return!1;let{lo:o,hi:a}=r,c=this.stage.camera,l={...this.stage.view(),...i},h=l.az*Math.PI/180,f=l.el*Math.PI/180,d=Math.tan(c.fov*Math.PI/360),u=d*(c.aspect||1),m=Kt.scale(Kt.sub(a,o),.5),_=[Math.cos(h),Math.sin(h),0],p=[Math.sin(h)*Math.cos(f),-Math.cos(h)*Math.cos(f),Math.sin(f)],g=[-Math.sin(h)*Math.sin(f),Math.cos(h)*Math.sin(f),Math.cos(f)],y=this.m.model?1:60;for(let T=0;T<8;T++){let S=[T&1?m[0]:-m[0],T&2?m[1]:-m[1],T&4?m[2]:-m[2]],E=A=>A[0]*S[0]+A[1]*S[1]+A[2]*S[2];y=Math.max(y,E(p)+e*Math.max(Math.abs(E(_))/u,Math.abs(E(g))/d))}return this.stage.setView({...l,target:[(o[0]+a[0])/2,(o[1]+a[1])/2,(o[2]+a[2])/2],dist:y},s),!0}select(t){this.selected=t,this.apply()}clearOps(){for(let t of this.opObjs.values())t.bit?.removeFromParent(),t.hole?.removeFromParent(),t.hole?.geometry.dispose(),t.bit?.traverse(e=>e.geometry?.dispose()),t.mats?.forEach(e=>e.dispose());this.opObjs.clear()}buildOps(){this.clearOps(),this.tl.ops.forEach((t,e)=>{if(t.type!=="drill")return;let i=t.group&&this.groups.get(t.group)||this.root,s=t.dia/2,r=t.depth+t.approach+25,o=new je,a=Iv.clone(),c=Pv.clone(),l=Rv.clone(),h=new Ae(new Si(s,s*.92,r,18).translate(0,r/2,0),a),f=new Ae(new Rr(s,s*1.2,18).rotateX(Math.PI).translate(0,s*.6,0),a);h.position.y=s*1.2;let d=Math.max(7,s*3),u=new Ae(new Si(d,d*.8,34,24).translate(0,17+r+s*1.2,0),c);o.add(h,f,u),o.quaternion.setFromUnitVectors(jf,new F(-t.axis[0],-t.axis[1],-t.axis[2])),o.visible=!1,i.add(o);let m=new Ae(new Si(s*1.04,s*1.04,1,20).translate(0,-.5,0),l);m.quaternion.copy(o.quaternion),m.visible=!1,i.add(m),this.opObjs.set(e,{bit:o,hole:m,op:t,mats:[a,c,l]})})}applyOps(){let t=Bf(this.tl,this.T),e=this.state.step,i=[],s=new Map(t.map(r=>[r.op,r]));this.opRev!==this.vis.rev&&(this.opRev=this.vis.rev,this.opState.clear()),this.tl.ops.forEach((r,o)=>{let a=s.get(r),c=this.opObjs.get(o),l=e&&r.step===e,h=this.opState.get(o);if(h===void 0&&(h=qf(r.group,this.groupInsts.get(r.group)||[],d=>this.vis.get(d)),this.opState.set(o,h)),h==="hide"){c&&(c.bit.visible=!1,c.hole.visible=!1);return}let f=h==="fade";if(c)for(let d of c.mats)d.transparent=f,d.opacity=f?.16:1,d.depthWrite=!f;if(r.type==="drill"&&c){if(c.bit.visible=!!a&&a.phase==="active",c.bit.visible){let u=Kt.add(r.at,Kt.scale(r.axis,a.tip));c.bit.position.set(...u),c.bit.rotateOnAxis(jf,.9)}let d=a?a.hole:0;if(c.hole.visible=d>.05,c.hole.visible){let u=Kt.add(r.at,Kt.scale(r.axis,r.surface-.3));c.hole.position.set(...u),c.hole.scale.set(1,d+.3,1)}l&&a&&r.label&&(a.phase==="active"||a.phase==="done"&&r.index===0)&&i.push({group:r.group,at:Kt.add(r.at,Kt.scale(r.axis,r.surface)),text:r.label,kind:"drill",active:a.phase==="active",faded:f})}else r.type==="callout"&&l&&a&&a.phase!=="pending"&&i.push({group:r.group,at:r.at,text:r.text,kind:"callout",active:!0,faded:f})}),this.labels=i}screenLabels(){return this.root.visible?this.labels.map(t=>{let e=t.group&&this.state.group[t.group],i=e?xl(e,t.at):t.at,s=this.stage.project(i);return s?{...t,x:s[0],y:s[1]}:null}).filter(Boolean):[]}pick(t,e){return this.hit(t,e)?.object.userData.instance??null}hit(t,{through:e=!1}={}){let i=[];for(let s of this.objs.values())s.holder.visible&&s.mesh&&(s.pickable||e&&s.lk?.tier==="fade")&&i.push(s.mesh);return this.root.updateMatrixWorld(!0),this.stage.hit(i,t)}pickPoint(t){let e=this.hit(t);return e&&{positions:e.object.geometry.attributes.position.array,index:e.object.geometry.index.array,matrix:e.object.matrixWorld.elements.slice(),triangle:e.faceIndex,point:e.point.toArray(),distance:e.distance}}get poseKey(){return`${this.T.toFixed(4)}|${this.opts.explode}|${JSON.stringify(this.opts.vars)}|${this.seq}`}stepOfPart(t){for(let e of this.tl.steps)for(let i of e.targets)if(this.instById.get(i)?.part===t)return e.index;return-1}};var Uv=new Ut(_e("highlight",3900150));function Ov(n,t=26){let e=document.createElement("canvas");e.width=256,e.height=64;let i=e.getContext("2d");i.font=`500 ${t*1.6}px ${Wf("--font-outlier","ui-monospace, monospace")}`,i.fillStyle=on("label",14410474),i.textAlign="left",i.textBaseline="middle",i.fillText(n,6,32);let s=new Tr(e),r=new Mr(new Is({map:s,transparent:!0,depthTest:!1}));return r.scale.set(70,17.5,1),r.center.set(0,.5),r}var El=class{constructor(t,e,i,s){this.stage=t,this.doc=e,this.m=i,this.base=s,this.bed=e.bed,this.root=new je,this.root.visible=!1,t.scene.add(this.root),this.items=[],this.clip=new ze(new F(0,0,-1),1e6),this.layerMM=null,this.selected=null,this.hovered=null}setActive(t){this.root.visible=t,t?this.applyClip():this.stage.setClip([]),this.stage.request()}dispose(){this.clear(),this.stage.scene.remove(this.root)}clear(){for(;this.root.children.length;){let t=this.root.children[0];this.root.remove(t),t.traverse(e=>{e.material&&!e.userData.shared&&((e.material.map||null)?.dispose?.(),e.material.dispose?.())})}this.items=[]}loadMeshes(t){return fo(this.base+"/"+(this.doc.pack||"plates.vpk.gz"),(e,i,s)=>t&&t(i+1,s))}async show(t,e){let i=this.token=(this.token||0)+1,s=this.doc.packages.find(h=>h.id===t);this.pkg=s,this.plateSel=e,this.clear();let[r,o]=this.bed,a=e==="all"?s.plates:[s.plates[e-1]],c=e==="all"?Math.ceil(Math.sqrt(s.plates.length)):1;this.plateOrigins=[],this.maxZ=0;let l=[];a.forEach((h,f)=>{let d=e==="all"?f%c*1.2*r:0,u=e==="all"?-Math.floor(f/c)*1.2*o:0;this.plateOrigins.push([d,u]),r&&this.root.add(this.bedObject(d,u,h,e==="all")),h.items.forEach((m,_)=>{l.push(Qs(m.mesh).then(p=>{if(i!==this.token)return;let{geo:g,edges:y}=Ml(p),T=this.m.parts[m.part]||{title:m.part,color:on("part",12303291),kind:"printed",role:""},S=new oi({color:T.color,roughness:.6,metalness:.04,flatShading:!0,side:nn,clippingPlanes:[this.clip],emissive:Uv.clone(),emissiveIntensity:0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),E=new Ae(g,S),A=m.m;E.matrixAutoUpdate=!1,E.matrix.set(A[0],A[3],A[6],A[9]+m.at[0]+d,A[1],A[4],A[7],A[10]+m.at[1]+u,A[2],A[5],A[8],A[11],0,0,0,1),E.matrixWorldNeedsUpdate=!0;let v=new si(y,new Cn({color:_e("edge",658446),transparent:!0,opacity:.4,clippingPlanes:[this.clip]}));v.layers.set(ts),v.matrixAutoUpdate=!1,v.matrix.copy(E.matrix),E.userData={plate:h.n,idx:_,item:m,part:m.part},this.root.add(E,v),this.items.push({mesh:E,lines:v,mat:S,it:m,plate:h.n,part:T}),this.maxZ=Math.max(this.maxZ,m.bbox[5]),this.stage.request()}))})});for(let h of a)for(let f of h.items)this.maxZ=Math.max(this.maxZ,f.bbox[5]);return this.ready=Promise.all(l).then(()=>{this.root.updateMatrixWorld(!0),this.stage.request()}),this.root.updateMatrixWorld(!0),this.applyClip(),this.stage.request(),this.view()}bedObject(t,e,i,s){let[r,o]=this.bed,a=new je,c=new Ae(new Gi(r,o),new bi({color:_e("bed",2369839),transparent:!0,opacity:.95,depthWrite:!1}));c.position.set(t+r/2,e+o/2,-.3),c.userData.shared=!1,a.add(c);let l=[];for(let u=0;u<=r;u+=10)l.push(t+u,e,-.2,t+u,e+o,-.2);for(let u=0;u<=o;u+=10)l.push(t,e+u,-.2,t+r,e+u,-.2);let h=new Fe;h.setAttribute("position",new be(l,3)),a.add(new si(h,new Cn({color:_e("bed-grid",4015180),transparent:!0,opacity:.5})));let f=i.margin!=null&&i.margin<3,d=new Fe;if(d.setAttribute("position",new be([t,e,0,t+r,e,0,t+r,e+o,0,t,e+o,0],3)),a.add(new wr(d,new Cn({color:f?_e("tight",15774761):_e("bed-edge",9279653)}))),s){let u=Ov(`Plate ${i.n}${i.hours!=null?"  "+i.hours+" h":""}`);u.position.set(t+2,e+o+12,0),a.add(u)}return a}view(t=90){let[e,i]=this.bed;if(!e){let _=[1/0,1/0,-1/0,-1/0];for(let p of this.pkg.plates)for(let g of p.items)_[0]=Math.min(_[0],g.bbox[0]),_[1]=Math.min(_[1],g.bbox[1]),_[2]=Math.max(_[2],g.bbox[3]),_[3]=Math.max(_[3],g.bbox[4]);return{target:[(_[0]+_[2])/2,(_[1]+_[3])/2,0],az:0,el:t,dist:Math.hypot(_[2]-_[0],_[3]-_[1])/2/Math.sin(this.stage.camera.fov*Math.PI/360)/Math.min(1,this.stage.camera.aspect||1)*1.1+this.maxZ}}let s=this.plateOrigins.map(_=>_[0]),r=this.plateOrigins.map(_=>_[1]),o=Math.min(...s),a=Math.max(...s)+e,c=Math.min(...r),l=Math.max(...r)+i,h=a-o,f=l-c,d=this.stage.camera.aspect||1.5,u=this.stage.camera.fov*Math.PI/180,m=Math.max(f/2/Math.tan(u/2),h/2/Math.tan(u/2)/d)*1.12;return{target:[(o+a)/2,(c+l)/2,0],az:0,el:t,dist:m}}setLayerMM(t){this.layerMM=t,this.applyClip()}applyClip(){this.layerMM==null?this.clip.constant=1e6:this.clip.constant=this.layerMM,this.root.visible&&this.stage.setClip([]),this.stage.request()}pick(t){let e=this.stage.hit(this.items.map(i=>i.mesh),t);return e?this.items.find(i=>i.mesh===e.object):null}pickPoint(t){let e=this.stage.hit(this.items.map(i=>i.mesh),t);return e&&{positions:e.object.geometry.attributes.position.array,index:e.object.geometry.index.array,matrix:e.object.matrixWorld.elements.slice(),triangle:e.faceIndex,point:e.point.toArray(),distance:e.distance,plate:e.object.userData.plate}}get poseKey(){return`${this.pkg?.id}|${this.plateSel}`}highlight(t,e=!1){for(let i of this.items)i.mat.emissiveIntensity=i===this.selected?.5:i===t?.28:0;this.stage.request()}highlightMany(t){let e=new Set(t);for(let i of this.items)i.mat.emissiveIntensity=i===this.selected?.5:e.has(i)?.3:0;this.stage.request()}select(t){this.selected=t,this.highlight(t)}byKey(t,e){return this.items.find(i=>i.plate===t&&i.mesh.userData.idx===e)}};var Fv=250,Bv=400,kv=8,zv=400,Hv=1800,Gs=null,Gn=null,Hh=0,Kr=0,Vh=0,hi=null,Vs=null,Jf=0,ve=(n,t,e)=>({"aria-label":n,"data-tip":n,"data-key":t||null,"data-what":e||null});function Vv(){return Gs||(Gs=x("div",{id:"tt",role:"tooltip",hidden:!0}),document.body.append(Gs)),Gs}function Qr(){clearTimeout(Hh),clearTimeout(Jf),!(!Gs||!Gn)&&(Gn.removeAttribute("aria-describedby"),Gn=null,Gs.hidden=!0,Vh=performance.now())}function Tl(n){if(!n||!n.isConnected)return;let t=Vv();Gn&&Gn!==n&&Gn.removeAttribute("aria-describedby"),Gn=n,t.replaceChildren(...[x("span",{class:"tt-n"},n.dataset.tip),n.dataset.key?x("kbd",{},n.dataset.key):null,n.dataset.what&&!n.closest(".labelled")?x("span",{class:"tt-w"},n.dataset.what):null].filter(Boolean)),t.hidden=!1,n.setAttribute("aria-describedby","tt");let e=n.getBoundingClientRect(),i=t.getBoundingClientRect(),s=n.closest("#toolbar"),r=!!s&&getComputedStyle(s).flexDirection==="column",o,a;r?(o=e.right+8,a=e.top+(e.height-i.height)/2,o+i.width>innerWidth-8&&(o=e.left-8-i.width)):(o=e.left+(e.width-i.width)/2,a=e.top-i.height-8,a<8&&(a=e.bottom+8)),t.style.left=Math.round(Math.min(Math.max(8,o),innerWidth-i.width-8))+"px",t.style.top=Math.round(Math.min(Math.max(8,a),innerHeight-i.height-8))+"px",Vh=performance.now()}function Al(){if(Al.done)return;Al.done=!0;let n=e=>e instanceof Element?e.closest("[data-tip]"):null;document.addEventListener("pointerover",e=>{if(e.pointerType!=="mouse")return;let i=n(e.target);!i||i===Gn||(clearTimeout(Hh),Gn||performance.now()-Vh<zv?Tl(i):Hh=setTimeout(()=>Tl(i),Fv))}),document.addEventListener("pointerout",e=>{let i=n(e.target);i&&!i.contains(e.relatedTarget)&&e.pointerType==="mouse"&&Qr()}),document.addEventListener("focusin",e=>{let i=n(e.target);i&&i.matches(":focus-visible")&&Tl(i)}),document.addEventListener("focusout",()=>Qr()),document.addEventListener("keydown",e=>{e.key==="Escape"&&Gn&&Qr()},!0),document.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"){Qr();return}let i=n(e.target);clearTimeout(Kr),hi=i?{b:i,x:e.clientX,y:e.clientY}:null,i&&(Kr=setTimeout(()=>{hi&&(Tl(i),Vs=i,Jf=setTimeout(Qr,Hv))},Bv))}),document.addEventListener("pointermove",e=>{hi&&Math.hypot(e.clientX-hi.x,e.clientY-hi.y)>kv&&(clearTimeout(Kr),hi=null)});let t=()=>{clearTimeout(Kr),hi=null,setTimeout(()=>{Vs=null},350)};document.addEventListener("pointerup",t),document.addEventListener("pointercancel",()=>{clearTimeout(Kr),hi=null,Vs=null}),document.addEventListener("click",e=>{Vs&&Vs.contains(e.target)&&(e.preventDefault(),e.stopPropagation(),Vs=null)},!0),document.addEventListener("contextmenu",e=>{hi&&n(e.target)&&e.preventDefault()})}var Cl={auto:"Moves the camera to each step for you. Turning the model yourself switches it off.",fit:"Brings the whole model back into view.",views:"Look straight from the front, back, top or a side.",vis:"Hide parts, or make them see-through, to reach what is behind.",xray:"Makes the parts see-through so you can look inside.",ghost:"Shows the parts of the next step as faint shapes.",edges:"Draws a line along the sharp edges.",explode:"Pulls the parts away from each other.",section:"Cuts the model open with a flat plane you can move.",measure:"Tap two points for the distance, or a round hole for its size.",shot:"Saves what you see now as an image.",link:"Copies a link to this view. A file of your own is not in it, only on this device.",printer:"Pick your printer to see whether the model fits it.",about:"What was read from the file, and any warnings.",files:"Files you opened before, kept in this browser.",help:"Gestures and shortcuts for the viewer.",top:"Look straight down on the print plate.",iso:"Look at the print plate from a corner."};function Li(n,{error:t=!1,retry:e=null}={}){let i=ft("#loading");if(n==null){i.hidden=!0;return}i.hidden=!1,i.classList.toggle("error",t),i.replaceChildren(t?Dt("warn"):x("div",{class:"spin"}),x("div",{class:"msg"},n),e?x("button",{class:"btn primary",onclick:e},Dt("refresh"),"Try again"):null)}function no(n,t=""){let e=ft("#loadbar");if(n==null||n>=1){e.classList.remove("on"),e.title="";return}e.classList.add("on"),e.firstElementChild.style.width=Math.max(3,n*100).toFixed(1)+"%",e.title=t}function fe(n,{kind:t="info",action:e=null,ms:i=4500}={}){let s=x("div",{class:"toast "+t,role:t==="error"?"alert":"status"},Dt(t==="error"?"warn":"info"),x("span",{},n),e?x("button",{class:"btn small",onclick:()=>{s.remove(),e.run()}},e.label):null,x("button",{class:"x","aria-label":"Dismiss",onclick:()=>s.remove()},Dt("close")));ft("#toasts").append(s);let r=e?t==="error"?0:Math.max(i,6e3):i;return r&&setTimeout(()=>s.remove(),r),s}var Rl={get(n){try{return localStorage.getItem(n)}catch{return null}},set(n,t){try{localStorage.setItem(n,t)}catch{}}};function Ws(n){let t=ft("#toolbar");t.replaceChildren(),t.classList.toggle("labelled",Rl.get("viewer.railLabels")==="1");let e=[],i=[],s=t;for(let a of n){if(a==="sep"){t.append(x("span",{class:"sep",role:"separator"})),s=t;continue}if(a.group){s=x("div",{class:"tgroup",role:"group","aria-label":a.group},x("span",{class:"gn","aria-hidden":"true"},a.group)),t.append(s);continue}if(a.more){i.push([null,a]);continue}let c=x("button",{class:"tool"+(a.phone?" ph":""),"data-tool":a.id,...ve(a.label,a.key,Cl[a.id])},Dt(a.icon),x("span",{class:"tl","aria-hidden":"true"},a.label,x("small",{class:"tw"},Cl[a.id])));a.pressed&&c.setAttribute("aria-pressed",String(a.pressed())),c.addEventListener("click",l=>{if(a.popover){to(c,a.popover);return}a.onClick(l),o()}),s.append(c),e.push([c,a])}let r=[...e.filter(([,a])=>!a.phone),...i];if(r.length){let a=x("button",{class:"tool ph tmore","data-tool":"more",...ve("Tools")},Dt("more"),x("span",{class:"tl","aria-hidden":"true"},"Tools")),c=()=>{let l=x("div",{class:"tools"+(Rl.get("viewer.toolHelp")==="1"?" explained":"")}),h=x("button",{type:"button",class:"task","aria-expanded":String(l.classList.contains("explained")),onclick:()=>{let f=l.classList.toggle("explained");h.setAttribute("aria-expanded",String(f)),Rl.set("viewer.toolHelp",f?"1":"0")}},x("span",{},"What do these do?"),Dt("down"));return l.append(h,x("div",{class:"tgrid tiles"},r.map(([,f])=>{let d=x("button",{type:"button",class:"btn","aria-pressed":f.pressed?String(f.pressed()):null,onclick:u=>{if(f.popover){ui(),to(a,f.popover);return}f.onClick(u),o(),f.pressed&&!f.closes?d.setAttribute("aria-pressed",String(f.pressed())):ui()}},Dt(f.icon),x("span",{class:"tn"},f.label),x("small",{class:"tw"},Cl[f.id]));return d}))),l};a.addEventListener("click",()=>to(a,c)),t.append(a)}if(n.length){let a=x("button",{class:"tool","data-tool":"labels",...ve("Explain the tools",null,"Shows the name of every tool and what it does."),"aria-pressed":String(t.classList.contains("labelled"))},Dt("labels"),x("span",{class:"tl","aria-hidden":"true"},"Explain the tools"));a.addEventListener("click",()=>{let c=t.classList.toggle("labelled");a.setAttribute("aria-pressed",String(c)),Rl.set("viewer.railLabels",c?"1":"0")}),t.append(x("div",{class:"tgroup",role:"group","aria-label":"Rail"},a))}function o(){for(let[a,c]of e)c.pressed&&a.setAttribute("aria-pressed",String(c.pressed()))}return{sync:o}}var Wn=null;function ui(){Wn&&(Wn.el.remove(),Wn.btn.setAttribute("aria-expanded","false"),Wn=null)}function to(n,t){let e=Wn&&Wn.btn===n;if(ui(),e)return;let i=x("div",{class:"popover",role:"dialog"},t());ft("#stageWrap").append(i);let s=n.getBoundingClientRect(),r=ft("#stageWrap").getBoundingClientRect();i.style.left=s.right-r.left+8+"px",i.style.top=Math.max(8,s.top-r.top-4)+"px",n.setAttribute("aria-expanded","true"),Wn={el:i,btn:n}}document.addEventListener("pointerdown",n=>{Wn&&!Wn.el.contains(n.target)&&!Wn.btn.contains(n.target)&&ui()});function Il({label:n,min:t,max:e,step:i=1,value:s,unit:r="",digits:o=0,oninput:a,id:c}){let l=x("output",{class:"val"},Number(s).toFixed(o)+r),h=x("input",{type:"range",min:t,max:e,step:i,value:s,id:c,"aria-label":n,oninput:f=>{l.textContent=Number(f.target.value).toFixed(o)+r,a(+f.target.value)}});return x("label",{class:"slider"},x("span",{class:"lbl"},n),h,l)}function Xn(n){document.body.classList.toggle("drawer-open",n),ft("#btnSteps")?.setAttribute("aria-expanded",String(n))}function eo(n){document.body.classList.toggle("sheet-open",n),ft("#sheetBtn")?.setAttribute("aria-expanded",String(n))}function Pl(n,t=""){ft("#sheetBtn .sm").textContent=n,ft("#sheetBtn .ss").textContent=t}function Kf(){let n=ft("#sheetBtn"),t=null,e=!1;n.addEventListener("pointerdown",i=>{t=i.clientY,e=!1,n.setPointerCapture(i.pointerId)}),n.addEventListener("pointermove",i=>{t!=null&&Math.abs(i.clientY-t)>24&&(e=!0,eo(i.clientY<t),t=i.clientY)});for(let i of["pointerup","pointercancel"])n.addEventListener(i,()=>{t=null});n.addEventListener("click",()=>{e||eo(!document.body.classList.contains("sheet-open")),e=!1})}var Ll=n=>[{id:"about",icon:"info",label:"About this file",more:!0,onClick:()=>n("checks")},{id:"files",icon:"files",label:"My files",more:!0,onClick:()=>ft("#btnFiles").click()},{id:"help",icon:"help",label:"Help",more:!0,onClick:()=>ft("#btnHelp").click()}];function es(...n){ft("#dock").replaceChildren(...n),ft("#dock").hidden=!n.length}function Dl(n,t){return x("button",{class:"tbtn play",id:n,...ve("Play","Space"),onclick:t},Dt("play"))}function di(n,t){let e=document.getElementById(n);e&&(e.replaceChildren(Dt(t?"pause":"play")),e.setAttribute("aria-label",t?"Pause":"Play"),e.dataset.tip=t?"Pause":"Play")}function Nl(n,t){return x("select",{class:"speed",...ve("Playback speed"),onchange:e=>t(parseFloat(e.target.value))},...[.5,1,2,4].map(e=>x("option",{value:e,selected:e===n},e+"\xD7")))}var tp=[["iso","Angled","iso",38,34],["front","Front","front",0,0],["back","Back","front",180,0],["left","Left","side",-90,0],["right","Right","side",90,0],["top","Top","top",0,89.9],["bottom","Bottom","top",0,-89.9]],Gv=(n,t)=>`rotateX(${(-t).toFixed(1)}deg) rotateY(${(-n).toFixed(1)}deg)`,io=null,Qf="";function ep(n){io||(io=x("div",{class:"cube-in"},tp.slice(1).map(([t,e,,i,s])=>x("button",{type:"button",tabindex:"-1",class:"cf cf-"+t,onclick:()=>n(i,s)},e))),ft("#stageWrap").append(x("div",{id:"cube","aria-hidden":"true"},io)))}function np(n){let t=Gv(n.az,n.el);io&&t!==Qf&&(io.style.transform=t,Qf=t)}function ip(n){return x("div",{},x("h3",{},"Look from"),x("div",{class:"tgrid"},tp.map(([,t,,e,i])=>x("button",{type:"button",class:"btn",onclick:()=>n(e,i)},t))))}var sp={show:"eye",fade:"eyefade",hide:"eyeoff"},Wv={show:"Shown",fade:"Faded",hide:"Hidden"},Xv={show:"fade",fade:"hide",hide:"show"},Ul=class{constructor(t,e,i){this.ctx=t,this.a=e,this.ui=i,this.menu=null}get S(){return this.ctx.S}get man(){return this.ui.man}get all(){return this.a.vis.scopeAll}name(t){let e=this.a.instById.get(t),i=this.man.parts[e?.part];return e?.label||i?.title||e?.part||t}partName(t){return this.man.parts[t]?.title||t}sel(){return this.S.selInst&&this.a.instById.has(this.S.selInst)?this.S.selInst:null}copies(t){return this.a.copies(t)}scope(t){return this.a.vis.targetIds(this.a.m.instances,t)}setSel(t){let e=this.sel();if(!e)return;let i=this.scope(e),s=i.every(r=>this.a.userState(r)===t)?"show":t;this.run(i,s)}run(t,e){if(!this.a.setVis(t,e))return;let i=t.length,s=i>1?`${i} copies of ${this.partName(this.a.instById.get(t[0]).part)}`:this.name(t[0]);this.say(Zf(e,s))}toggleKey(t){this.setSel(t)}isolate(){let t=this.sel();if(!t)return;let e=this.scope(t);if(!this.a.isolate(e))return;let i=this.a.vis.counts(),s=e.length>1?`all ${e.length} copies of ${this.partName(this.a.instById.get(t).part)}`:this.name(t);this.say(i.hidden||i.faded?`Showing only ${s}`:"All parts shown again")}focus(){let t=this.sel();t&&this.a.focus(t),this.sync()}showAll(){this.a.resetVis()&&this.say("All parts shown")}undo(){this.a.undoVis()&&this.say("Undone")}redo(){this.a.redoVis()&&this.say("Redone")}setScope(t){this.a.vis.setScope(t),this.sync(),this.refreshMenu();let e=this.sel(),i=e?this.copies(e).length:0;this.live&&(this.live.textContent=t&&i>1?`Scope changed: fade and hide now apply to all ${i} copies.`:"Scope changed: fade and hide now apply to this piece only.")}say(t){let e=ft("#tip");e&&(e.hidden=!0),this.toastEl?.remove(),this.toastEl=fe(t,{action:{label:"Undo",run:()=>{this.a.undoVis()}},ms:6e3})}mount(){let t=ft("#vishud");t||(t=x("div",{id:"vishud"}),ft("#stageWrap").append(t)),this.hud=t,this.chip=x("div",{class:"vchip",role:"group","aria-label":"Hidden parts",hidden:!0}),this.bar=x("div",{id:"selbar",role:"toolbar","aria-label":"Selected part",hidden:!0}),this.live=x("div",{class:"sr-only",role:"status","aria-live":"polite"}),t.replaceChildren(this.chip,this.bar,this.live),this.sync()}unmount(){this.hud?.replaceChildren(),this.menu?.remove()}btn(t,e,i,s={}){return x("button",{class:"vb"+(s.icon?" ionly":""),type:"button",...ve(t,s.key),"aria-pressed":s.pressed==null?null:String(s.pressed),disabled:s.disabled||null,onclick:i},e?Dt(e):null,x("span",{class:"vt"},s.text||t))}seg(t){let e=this.a.userState(t),i=this.scope(t),r=i.length>1?`all ${i.length} copies`:"this piece";return x("div",{class:"vseg",role:"group","aria-label":"On screen"},...["show","fade","hide"].map(o=>x("button",{type:"button","aria-pressed":String(e===o),class:"vsb","data-vs":o,...o==="show"?ve(`Show ${r}`):ve(o==="fade"?`Fade ${r}`:`Hide ${r}`,o==="fade"?"T":"H"),onclick:()=>o==="show"?this.run(this.scope(t),"show"):this.setSel(o)},Dt(sp[o]),x("span",{},o==="show"?"Show":o==="fade"?"Fade":"Hide"))))}scopeSeg(t){return x("div",{class:"vseg vscope",role:"group","aria-label":"Fade or hide applies to"},x("button",{type:"button",class:"vsb","aria-pressed":String(!this.all),...ve("Fade or hide only the selected piece"),onclick:()=>this.setScope(!1)},x("span",{},"This piece")),x("button",{type:"button",class:"vsb","aria-pressed":String(this.all),...ve(`Fade or hide all ${t} copies of this part together`),onclick:()=>this.setScope(!0)},x("span",{},`All ${t}`)))}extras(t){let e=this.a,i=this.copies(t).length;return[i>1?this.scopeSeg(i):null,this.btn("Show only this part","isolate",()=>this.isolate(),{key:"I",text:"Isolate",icon:!0}),this.btn("Focus on this part","focus",()=>this.focus(),{key:"Z",text:"Focus",icon:!0}),this.btn("Undo","undo",()=>this.undo(),{key:"Ctrl Z",disabled:!e.vis.canUndo,text:"Undo",icon:!0}),this.btn("Redo","redo",()=>this.redo(),{key:"Ctrl Shift Z",disabled:!e.vis.canRedo,text:"Redo",icon:!0})]}sync(){if(!this.bar)return;let t=this.a,e=this.sel(),i=t.vis.counts(),s=e?t.instById.get(e)?.part:null;t.vis.selectPart(s);let r=[i.hidden?`${i.hidden} hidden`:null,i.faded?`${i.faded} faded`:null].filter(Boolean);if(this.chip.hidden=!r.length,this.chip.replaceChildren(x("span",{class:"vc",role:"status","aria-label":r.join(", ")},Dt("eyeoff"),x("span",{class:"vn"},r.join(", ")),x("span",{class:"vtotal","aria-hidden":"true"},String(i.hidden+i.faded))),this.btn("Show all parts","eye",()=>this.showAll(),{key:"Shift H",text:"Show all"}),this.btn("Undo","undo",()=>this.undo(),{key:"Ctrl Z",disabled:!t.vis.canUndo,text:"Undo"}),this.btn("Redo","redo",()=>this.redo(),{key:"Ctrl Shift Z",disabled:!t.vis.canRedo,text:"Redo"})),this.bar.hidden=!e,e){let o=this.btn("More actions",null,a=>to(a.currentTarget,()=>this.moreSheet()),{text:"More"});o.classList.add("vmore"),o.setAttribute("aria-haspopup","dialog"),this.bar.replaceChildren(x("span",{class:"vname",title:this.name(e)},this.name(e)),this.seg(e),x("span",{class:"vx"},...this.extras(e)),o,this.btn("Clear selection","close",()=>this.deselect(),{key:"Esc",text:"Clear selection",icon:!0})),this.bar.lastChild.classList.add("vclear")}this.railSync?.()}moreSheet(){let t=this.sel();return t?x("div",{class:"vsheet"},x("h3",{},this.name(t)),this.seg(t),x("div",{class:"vlist-b"},...this.extras(t)),this.chipSummary()):x("div",{},x("p",{class:"muted small"},"Select a part first."))}chipSummary(){let t=this.a.vis.counts();return x("p",{class:"muted small"},t.hidden||t.faded?[t.hidden?`${t.hidden} hidden`:null,t.faded?`${t.faded} faded`:null].filter(Boolean).join(", "):"Nothing is hidden or faded.")}refreshMenu(){}deselect(){this.S.selInst=null,this.a.select(null),this.ui.update(!0)}railPanel(){let t=this.sel(),e=this.a.vis.counts();return x("div",{class:"vsheet"},x("h3",{},"Hide and fade"),t?[x("p",{class:"small"},this.name(t)),this.seg(t),x("div",{class:"vlist-b"},...this.extras(t))]:x("p",{class:"muted small"},"Click a part in the 3D view, or use the list of parts in the details panel."),x("div",{class:"vlist-b"},this.btn("Show all parts","eye",()=>this.showAll(),{key:"Shift H",text:"Show all",disabled:!(e.hidden||e.faded)}),this.btn("Redo","redo",()=>this.redo(),{key:"Ctrl Shift Z",disabled:!this.a.vis.canRedo,text:"Redo"})))}partsCard(){let t=this.a,e=t.state;if(!e)return null;let i=new Map;for(let r of t.m.instances){let o=e.inst[r.id],a=t.userState(r.id);if(!o?.visible&&a==="show")continue;let c=i.get(r.part)||{ids:[],states:new Set};c.ids.push(r.id),c.states.add(a),i.set(r.part,c)}if(!i.size)return null;let s=x("ul",{class:"vlist","aria-label":"Parts on screen"});for(let[r,o]of i){let a=this.man.parts[r]||{title:r,color:"var(--color-muted)"},c=o.states.size>1,l=c?"mixed":[...o.states][0],h=c?"Mixed":Wv[l],f=c?"show":Xv[l],d=x("li",{class:"vrow"+(l==="show"?"":" changed")},x("span",{class:"sw"+(a.kind==="hardware"?" hw":""),style:{background:a.color}}),x("span",{class:"pn"},(o.ids.length>1?o.ids.length+" \xD7 ":"")+a.title),l!=="show"?x("span",{class:"chip"},h):null,x("button",{type:"button",class:"eye","data-state":l,"aria-pressed":String(l!=="show"),"aria-label":`${a.title}: ${h.toLowerCase()}. ${f==="show"?"Show":f==="fade"?"Fade":"Hide"} it`,onclick:()=>{this.run(o.ids,f)}},Dt(c?"eyefade":sp[l])));d.addEventListener("pointerenter",()=>{this.a.setHover(o.ids[0])}),d.addEventListener("pointerleave",()=>{this.a.setHover(null)}),d.querySelector(".eye").addEventListener("focus",()=>this.a.setHover(o.ids[0])),d.querySelector(".eye").addEventListener("blur",()=>this.a.setHover(null)),s.append(d)}return x("section",{class:"card vparts"},x("h3",{},"On screen"),s,x("p",{class:"muted small"},"The eye goes from shown to faded to hidden."+(this.man.model?"":" It changes only what you see: the steps, the timeline and the camera stay as they are.")))}notice(){let t=this.a,e=t.step;if(!e)return null;let i=Yf(e.targets,r=>t.userState(r));if(!i.length)return null;let s=i.every(r=>t.userState(r)==="fade")?"faded":"hidden";return x("section",{class:"card note vnote",role:"status"},x("h3",{},Dt("eyeoff"),"Hidden in this step"),x("p",{},`${i.length} part${i.length>1?"s":""} this step is about ${i.length>1?"are":"is"} ${s}.`),x("button",{class:"btn small",onclick:()=>this.run(i,"show")},i.length>1?"Show them":"Show it"))}openMenu(t,e,i){if(this.closeMenu(),!t)return;this.S.selInst=t,this.a.select(t),this.ui.update(!0);let s=this.a.userState(t),r=ft("#stageWrap").getBoundingClientRect(),o=this.copies(t).length,a=this.all&&o>1,c=a?` (all ${o})`:"",l=(f,d,u)=>x("button",{role:"menuitem",type:"button",class:"mi",onclick:()=>{this.closeMenu(),d()}},x("span",{},f),u?x("kbd",{},u):null),h=x("div",{class:"popover ctxmenu",role:"menu","aria-label":this.name(t)},x("div",{class:"mh"},this.name(t)),l((s==="hide"?"Show":"Hide")+c,()=>this.setSel("hide"),"H"),l((s==="fade"?"Show":"Fade")+c,()=>this.setSel("fade"),"T"),l(a?`Show only all ${o} copies`:"Show only this part",()=>this.isolate(),"I"),l("Focus on this part",()=>this.focus(),"Z"),o>1?l(this.all?"Scope: switch to this piece only":`Scope: switch to all ${o} copies`,()=>this.setScope(!this.all)):null,l("Show all parts",()=>this.showAll(),"Shift H"));h.style.left=Math.min(e-r.left,r.width-230)+"px",h.style.top=Math.min(i-r.top,r.height-240)+"px",ft("#stageWrap").append(h),this.menu=h,this.menuFrom=document.activeElement,h.querySelector("button")?.focus(),h.addEventListener("keydown",f=>{let d=xn("[role=menuitem]",h),u=d.indexOf(document.activeElement);f.key==="ArrowDown"?(d[(u+1)%d.length].focus(),f.preventDefault()):f.key==="ArrowUp"?(d[(u-1+d.length)%d.length].focus(),f.preventDefault()):f.key==="Escape"&&(this.closeMenu(!0),f.stopPropagation())}),this.outside=f=>{h.contains(f.target)||this.closeMenu()},setTimeout(()=>document.addEventListener("pointerdown",this.outside),0)}closeMenu(t){this.menu&&(this.menu.remove(),this.menu=null,document.removeEventListener("pointerdown",this.outside),t&&this.menuFrom?.focus?.())}};var rp=(n,t)=>{let e=n[t];return e==null?t:typeof e=="string"?e:e.title||t},Gh=(n,t)=>{let e=n[t];return e&&typeof e=="object"&&e.kind||null},Ol=class{constructor(t,e,i){this.ctx=t,this.a=e,this.man=i,this.dis=e.seq==="disassembly"&&!!i.disassembly,this.steps=this.dis?i.disassembly.steps:i.steps,this.stages=this.dis?i.disassembly.stages:i.stages,this.single=!!i.model&&this.steps.length<2,this.key="",this.vis=new Ul(t,e,this)}mount(){document.body.classList.toggle("single",this.single),this.buildLeft(),this.buildDock(),this.vis.mount(),this.buildToolbar(),this.update(!0)}visChanged(){this.vis.sync(),this.syncTools(),this.update(!0)}buildLeft(){let t=this.a,e=this.man,i=ft("#left"),s=new Map(t.tl.steps.map(h=>[h.id,h.index])),r=x("div",{class:"panel-head"},x("div",{class:"row"},x("h2",{},this.dis?e.disassembly.title||"Disassembly":e.model?"Model":"Assembly"),x("span",{class:"muted",id:"stepCount"},"")),x("div",{class:"prog"},x("i",{id:"stepProg"})),this.optionsBlock()),o=x("ol",{class:"steps","aria-label":(this.dis?"Disassembly":e.model?"Model":"Assembly")+" steps"}),a=null,c=null,l=0;for(let h of this.steps){if(h.stage!==a){a=h.stage;let p=Gh(this.stages,h.stage),g=this.steps.filter(y=>y.stage===h.stage).length;c=x("ol",{class:"stage-steps"}),o.append(x("li",{class:"stage"+(p?" k-"+p:"")},x("div",{class:"stage-h"},p==="post_print"?Dt("drill"):null,x("span",{},rp(this.stages,h.stage)),p==="post_print"?x("span",{class:"chip post"},"after printing"):null,x("span",{class:"cnt"},g)),c))}let f=s.has(h.id);f&&l++;let d=[];h.optional&&d.push(x("span",{class:"chip opt"},"optional"));let u=this.optionLabel(h);u&&d.push(x("span",{class:"chip opt"},u)),h.warn&&d.push(x("span",{class:"chip warn"},"design finding")),(h.ops||[]).some(p=>p.type==="drill")&&d.push(x("span",{class:"chip post"},"drill")),!f&&this.dis&&h.undo&&!h.optional&&d.push(x("span",{class:"chip"},"not needed"));let m=!f&&h.option?`Turn ${h.option.startsWith("!")?"off":"on"} "${this.optionLabel(h,!0)}" above to include this step`:!f&&this.dis?"Skipped: nothing to take out here with the options you chose":"",_=x("li",{class:"step"+(f?"":" off"),"data-step":h.id,title:m},x("button",{class:"step-b",disabled:!f,onclick:()=>this.go(s.get(h.id))},x("span",{class:"n"},f?l:"\u2013"),x("span",{class:"t"},x("span",{class:"tt"},h.title),d.length?x("span",{class:"tags"},d):null)));if(h.optional){let p=x("input",{type:"checkbox",class:"switch",title:f?"Skip this optional step":"Include this optional step","aria-label":"Include "+h.title,onchange:g=>{t.setOption("optional",{...t.opts.optional,[h.id]:g.target.checked}),this.buildLeft(),this.buildDock(),this.update(!0)}});p.checked=f,_.append(p)}c.append(_)}i.replaceChildren(r,o)}optionsBlock(){let t=this.man.options||[];if(!t.length)return null;let e=Fh(this.man,this.ctx.S.options),i=t.map(r=>`${r.label} ${e[r.id]?"on":"off"}`).join(", ");return x("details",{class:"opts",open:this.optsOpen||null,ontoggle:r=>{this.optsOpen=r.target.open}},x("summary",{},x("span",{class:"opts-h"},"Build options"),x("span",{class:"os"},i)),...t.map(r=>{let o=x("input",{type:"checkbox",class:"switch",id:"opt-"+r.id,"aria-describedby":r.help?"opth-"+r.id:null,onchange:a=>this.setBuildOption(r.id,a.target.checked)});return o.checked=e[r.id],x("label",{class:"opt",for:"opt-"+r.id,title:r.help||""},o,x("span",{class:"ol"},r.label),x("span",{class:"onoff"+(e[r.id]?" on":"")},e[r.id]?"On":"Off"),r.hardware?x("span",{class:"oh",id:"opth-"+r.id},r.hardware):null)}))}optionLabel(t,e=!1){if(!t.option)return null;let i=t.option.replace(/^!/,""),s=(this.man.options||[]).find(r=>r.id===i)?.label||i;return e||!t.option.startsWith("!")?s:"without "+s.toLowerCase()}setBuildOption(t,e){let i=this.ctx.S;i.options={...i.options,[t]:e},i.playing=!1,this.a.setOption("options",i.options),this.buildLeft(),this.buildDock(),this.update(!0),ft("#opt-"+t)?.focus()}usedIn(t){return Gf(this.a.tl,this.a.instById,t)}stepButtons(t,e=-1){let i=this.a,s=this.dis?"disassembly step":"step";return t.filter(r=>r!==e).map(r=>x("button",{type:"button",class:"chip link",...ve(`Go to ${s} ${r+1}: ${i.tl.steps[r].title}`),onclick:()=>this.go(r)},String(r+1)))}stepJumps(t,e=-1){return this.stepButtons(this.usedIn(t).direct,e)}go(t,e){let i=this.ctx.S;i.playing=!1,this.a.seekStep(t,e),Xn(!1),this.syncTools(),this.update(!0)}buildDock(){if(this.single){es();return}let t=this.a,e=this.ctx.S,i=x("div",{class:"track",role:"slider",tabindex:0,"aria-label":"Timeline","aria-valuemin":0,"aria-valuemax":Math.round(t.total)});for(let o of t.tl.steps){let a=Gh(this.stages,o.stage);i.append(x("button",{class:"seg"+(o.raw.optional?" opt":"")+(a?" k-"+a:""),tabindex:-1,"data-i":o.index,...ve(`${o.index+1}. ${o.title}`),style:{flexGrow:o.dur}},x("i")))}let s=!1,r=o=>{let a=i.getBoundingClientRect();return Math.min(1,Math.max(0,(o.clientX-a.left)/a.width))*t.total};i.addEventListener("pointerdown",o=>{s=!0,i.setPointerCapture(o.pointerId),e.playing=!1,t.autoCam=!0,t.setT(r(o)),this.update(!1)}),i.addEventListener("pointermove",o=>{s&&(t.setT(r(o)),this.update(!1))}),i.addEventListener("pointerup",()=>{s=!1,this.update(!0)}),i.addEventListener("keydown",o=>{o.key==="Home"?this.go(0):o.key==="End"&&this.go(t.tl.steps.length-1,"end")}),es(x("button",{class:"tbtn",...ve("Previous step","\u2190"),onclick:()=>this.stepBy(-1)},Dt("prev")),Dl("play",()=>this.ctx.togglePlay()),x("button",{class:"tbtn",...ve("Next step","\u2192"),onclick:()=>this.stepBy(1)},Dt("next")),i,x("span",{class:"time",id:"time"}),Nl(e.speed,o=>{e.speed=o})),di("play",e.playing)}stepBy(t){let e=this.a,i=e.stepIndex,s=t<0&&e.T-e.step.t0>.3?i:i+t;this.go(Math.max(0,Math.min(e.tl.steps.length-1,s)))}buildToolbar(){let t=this.a,e=this.single&&this.man.instances.length<2;this.tools=Ws([{group:"View"},...this.single?[]:[{id:"auto",icon:"auto",label:"Auto camera",pressed:()=>t.autoCam,onClick:()=>{t.autoCam=!t.autoCam,t.autoCam&&t.applyCamera(.5)}}],{id:"fit",icon:"focus",label:"Fit",key:"F",phone:!0,onClick:()=>t.fit()},{id:"views",icon:"iso",label:"Views",popover:()=>ip(this.ctx.lookFrom)},{group:"Show"},...e?[]:[{id:"vis",icon:"eye",label:"Hide and fade",key:"H",pressed:()=>t.vis.any,popover:()=>this.vis.railPanel()},{id:"xray",icon:"xray",label:"X-ray",key:"X",pressed:()=>t.opts.xray,onClick:()=>t.setOption("xray",!t.opts.xray)}],...this.single?[]:[{id:"ghost",icon:"nextstep",label:"Next step",key:"G",pressed:()=>t.opts.ghost,onClick:()=>t.setOption("ghost",!t.opts.ghost)}],{id:"edges",icon:"edges",label:"Outlines",pressed:()=>t.opts.edges,onClick:()=>t.setOption("edges",!t.opts.edges)},{group:"Section"},{id:"measure",icon:"measure",label:"Measure",key:"M",closes:!0,pressed:()=>this.ctx.measure.on,onClick:()=>this.ctx.measure.toggle()},...e?[]:[{id:"explode",icon:"explode",label:"Explode",key:"E",pressed:()=>t.opts.explode>0,popover:()=>x("div",{},x("h3",{},"Explode"),Il({label:"Spread",min:0,max:1.5,step:.05,value:t.opts.explode,digits:2,oninput:i=>{t.setOption("explode",i),this.syncTools()}}))}],{id:"section",icon:"section",label:"Section",pressed:()=>t.opts.section.on,popover:()=>this.sectionPop()},{group:"Capture"},{id:"shot",icon:"shot",label:"Picture",key:"S",onClick:()=>this.ctx.screenshot()},{id:"link",icon:"link",label:"Copy link",onClick:()=>this.ctx.copyLink()},...this.man.model?[{id:"printer",icon:"printer",label:"Printer",more:!0,onClick:()=>this.ctx.pickPrinter()}]:[],...Ll(this.ctx.setView)])}sectionPop(){let t=this.a,e=t.opts.section,i=c=>{let l=t.boundsOf(t.m.instances.map(f=>f.id)),h="xyz".indexOf(c);return l?[Math.floor(l.lo[h]-1),Math.ceil(l.hi[h]+1)]:[-400,700]},[s,r]=i(e.axis),o=e.on&&e.pos>=s&&e.pos<=r?e.pos:(s+r)/2,a=c=>{t.setOption("section",{...t.opts.section,...c}),this.syncTools()};return x("div",{},x("h3",{},"Section"),x("label",{class:"row-l"},x("input",{type:"checkbox",checked:e.on,onchange:c=>a({on:c.target.checked,pos:o})}),"Cut the model"),x("div",{class:"seg-ctl"},...["x","y","z"].map(c=>x("button",{"aria-pressed":String(e.axis===c),onclick:l=>{let[h,f]=i(c);a({axis:c,on:!0,pos:(h+f)/2}),l.target.closest(".popover").replaceChildren(this.sectionPop())}},c.toUpperCase()))),Il({label:"Position",min:s,max:r,step:(r-s)/200,digits:1,value:o,unit:" mm",oninput:c=>a({pos:c,on:!0})}))}syncTools(){this.tools?.sync()}update(t){let e=this.a,i=this.ctx.S,s=e.step;if(!s)return;let r=e.tl.steps.length,o=ft("#time");o&&(o.textContent=`${s.index+1} / ${r}`);let a=ft("#dock .track");if(a){a.setAttribute("aria-valuenow",Math.round(e.T)),a.setAttribute("aria-valuetext",`Step ${s.index+1} of ${r}: ${s.title}`);for(let l of a.children){let h=+l.dataset.i,f=e.tl.steps[h];l.classList.toggle("past",h<s.index),l.classList.toggle("cur",h===s.index),l.firstChild.style.width=h<s.index?"100%":h>s.index?"0%":(Math.min(1,(e.T-f.t0)/f.dur)*100).toFixed(1)+"%"}}let c=s.id+"|"+(i.selInst||"")+"|"+e.vis.rev;if(!(!t&&c===this.key)){this.key=c,ft("#stepCount").textContent=`step ${s.index+1} of ${r}`,ft("#stepProg").style.width=((s.index+1)/r*100).toFixed(1)+"%";for(let l of xn("#left .step")){let h=e.tl.steps.findIndex(u=>u.id===l.dataset.step),f=h===s.index;l.classList.toggle("cur",f),l.classList.toggle("past",h>=0&&h<s.index);let d=l.firstChild;f?(d.setAttribute("aria-current","step"),l.scrollIntoView({block:"nearest"})):d.removeAttribute("aria-current")}this.vis.sync(),this.buildCard(),this.ctx.writeHash()}}buildCard(){let t=this.a,e=this.man,i=t.step,s=i.raw,r=this.ctx.S,o=Gh(this.stages,i.stage),a=[...i.targets].map(g=>t.instById.get(g)),c=new Map;for(let g of a)c.set(g.part,(c.get(g.part)||0)+1);let h=[this.vis.notice(),x("div",{class:"card-top"},x("span",{class:"pill"+(o?" k-"+o:"")},o==="post_print"?Dt("drill"):null,rp(this.stages,i.stage)),x("span",{class:"muted"},`Step ${i.index+1} of ${t.tl.steps.length}`),s.optional?x("span",{class:"chip opt"},"optional"):null,this.optionLabel(s)?x("span",{class:"chip opt"},this.optionLabel(s)):null),x("h1",{class:"step-title"},i.title),x("p",{class:"step-text"},i.text)],f=[i.title,`step ${i.index+1} of ${t.tl.steps.length}`];if(e.model){let g=t.boundsOf(i.targets),y=g?g.hi.map((S,E)=>Jt(S-g.lo[E])).join(" \xD7 ")+" mm":"";f=[g?g.hi.map((S,E)=>{let A=S-g.lo[E];return Jt(A,A<10?1:0)}).join(" \xD7 ")+" mm":"",a.length>1?`${a.length} objects`:""],this.single&&h.splice(1,1),h.push(x("dl",{class:"kv"},x("dt",{},"Size"),x("dd",{},y),x("dt",{},"Volume"),x("dd",{},Jt(a.reduce((S,E)=>S+E.vol,0)/1e3)+" cm\xB3"),x("dt",{},"Triangles"),x("dd",{},a.reduce((S,E)=>S+E.tris,0).toLocaleString("en"))))}let d=r.mem?.card.fit;e.model&&(d&&!d.easy&&(f[1]=d.ok?"Check fit":"Does not fit"),h.push(x("div",{class:"card fit"},x("h3",{},d?"Printer":"Does it fit your printer?"),d?x("p",{class:d.easy?"okc":"warnc"},Dt(d.easy?"check":"warn"),x("span",{},d.text)):null,d?.lines.length?x("ul",{class:"small"},d.lines.map(g=>x("li",{},g))):null,x("button",{class:"btn",type:"button",onclick:()=>this.ctx.pickPrinter()},d?"Change printer":"Pick a printer"))));let u=r.selInst&&t.instById.get(r.selInst);u&&(f=[u.label||e.parts[u.part]?.title||u.part,u.bbox.slice(3).map((g,y)=>Jt(g-u.bbox[y])).join(" \xD7 ")+" mm"]),Pl(...f);for(let g of e.controls||[]){if(g.show_in&&!g.show_in.includes(i.id))continue;let y=(S,E)=>S==null?E:dn(S,e.params),T=t.opts.vars[g.var]??y(g.default,0);h.push(x("section",{class:"card ctl"},x("h3",{},g.label),Il({label:g.short||g.label,min:y(g.min,0),max:y(g.max,100),step:g.step||1,value:T,unit:g.unit||"",digits:g.digits||0,id:"ctl-"+g.id,oninput:S=>this.setControl(g,S)}),g.help?x("p",{class:"muted small"},g.help):null))}let m=t.tl.ops.filter(g=>g.step===i),_=m.filter(g=>g.type==="drill");if(_.length){let g=new Map;for(let y of _){let T=`${Jt(y.dia,1)}|${Jt(y.depth-y.surface,1)}|${y.label}`;g.set(T,[...g.get(T)||[],y])}h.push(x("section",{class:"card op"},x("h3",{},Dt("drill"),"Drilling"),...[...g.values()].map(y=>x("div",{class:"op-row"},x("span",{class:"big"},y.length+" \xD7"),x("div",{},x("div",{},y[0].label||`\xD8${Jt(y[0].dia)} mm`),x("div",{class:"muted small"},`\xD8${Jt(y[0].dia)} mm bit, ${Jt(y[0].depth-y[0].surface)} mm into the part`)))),x("p",{class:"muted small"},"Drill straight, with the part supported underneath. Clear the chips between holes.")))}for(let g of m.filter(y=>y.type==="callout"))h.push(x("section",{class:"card op"},x("h3",{},Dt("info"),"Note"),g.text));if(!e.model&&(c.size||i.groupTargets.size)){let g=x("ul",{class:"parts"});for(let[y,T]of c){let S=e.parts[y]||{title:y,color:"var(--color-muted)",kind:"printed"};g.append(x("li",{},x("span",{class:"sw"+(S.kind==="hardware"?" hw":""),style:{background:S.color}}),x("span",{class:"pn"},(T>1?T+" \xD7 ":"")+S.title),S.kind==="hardware"?x("span",{class:"chip"},"buy"):null,...(()=>{let E=this.stepJumps(y,i.index);return E.length?[x("span",{class:"also-wrap"},x("span",{class:"also muted small"},this.dis?"also in disassembly step":"also in step"),...E)]:[]})()))}i.groupTargets.size&&g.append(x("li",{class:"muted"},"The assembled "+[...i.groupTargets].map(y=>e.groups[y]?.title||y).join(", ")+" moves as one piece")),h.push(x("section",{class:"card"},x("h3",{},o==="post_print"?"Parts and tools":"Parts in this step"),g))}if(t.opts.ghost&&t.nextTargets?.size){let g=[...new Set([...t.nextTargets].map(y=>e.parts[t.instById.get(y)?.part]?.title).filter(Boolean))];g.length&&h.push(x("p",{class:"muted small vpreview"},`Faint in the 3D view: what the next step adds (${g.join(", ")}). It is not placed yet. Turn it off with the Next step tool (G).`))}a.some(g=>g.pose==="DERIVED")&&h.push(x("section",{class:"card note dv"},x("h3",{},"Illustrative position"),"The CAD does not place this part itself: its position is worked out from the pocket it goes into and checked on the Checks page.")),s.verified&&h.push(x("section",{class:"card note ok"},x("h3",{},Dt("check"),"Verified in CAD"),s.verified)),s.warn&&h.push(x("section",{class:"card note warn"},x("h3",{},Dt("warn"),"Design finding"),s.warn)),s.notVerified&&h.push(x("section",{class:"card note warn"},x("h3",{},"Not verified"),s.notVerified));let p=this.vis.partsCard();if(p&&h.push(p),r.selInst&&t.instById.has(r.selInst)){let g=t.instById.get(r.selInst),y=e.parts[g.part]||{},T=t.copies(g.id).length,S=t.tl.steps.findIndex(E=>E.targets.has(g.id))+1;h.push(x("section",{class:"card sel","aria-label":"Selected part"},x("h3",{},g.label||y.title||g.part),y.role?x("p",{},y.role):null,x("dl",{class:"kv"},x("dt",{},"Kind"),x("dd",{},y.kind==="hardware"?"bought hardware":"printed part"),x("dt",{},"Volume"),x("dd",{},Jt(g.vol/1e3)+" cm\xB3"),x("dt",{},this.dis?"Taken out in":"Placed in"),x("dd",{},S?`step ${S}`:"not in this sequence"),...(()=>{let{direct:E,group:A}=this.usedIn(g.part),v=this.stepButtons(E),w=this.stepButtons(A),L=[];return v.length&&L.push(x("dt",{},this.dis?"In disassembly step":"Used in step"),x("dd",{class:"jumps"},...v)),w.length&&L.push(x("dt",{},this.dis?"Moves with group (dis.)":"Moves with group"),x("dd",{class:"jumps"},...w)),L})(),x("dt",{},"Copies"),x("dd",{},String(T)),x("dt",{},"On screen"),x("dd",{},{show:"Shown",fade:"Faded",hide:"Hidden"}[t.userState(g.id)]))))}e.model||h.push(x("p",{class:"foot muted small"},s.src?["From ",x("code",{},s.src),". "]:null,"CAD only: nothing here has been printed or fit-tested.")),ft("#right").replaceChildren(...h.filter(Boolean))}setControl(t,e){let i=this.a,s=this.ctx.S;s.playing=!1,di("play",!1);let r=t.live_in||[];if(r.length&&!r.includes(i.step.id)&&t.seek){let o=i.tl.steps.find(a=>a.id===t.seek);o&&i.setT(o.t1-1e-6,{camera:!1})}i.setVar(t.var,e),i.autoCam&&i.applyCamera(.3),this.update(!1)}};var Fl=class{constructor(t,e,i,s){this.ctx=t,this.p=e,this.doc=i,this.man=s}parts(){return this.man?.parts||{}}mount(){this.buildLeft(),this.buildDock();let t=this.ctx.stage;this.tools=Ws([{id:"top",icon:"top",label:"Top",onClick:()=>t.setView({...this.p.view(90),az:0},.5)},{id:"iso",icon:"iso",label:"Angled",phone:!0,onClick:()=>t.setView({...this.p.view(45),az:20},.5)},{id:"measure",icon:"measure",label:"Measure",key:"M",closes:!0,pressed:()=>this.ctx.measure.on,onClick:()=>this.ctx.measure.toggle()},"sep",{id:"shot",icon:"shot",label:"Save a picture",key:"S",onClick:()=>this.ctx.screenshot()},...Ll(this.ctx.setView)])}buildLeft(){let t=this.ctx.S,e=this.doc,i=x("ul",{class:"pkgs"});for(let s of e.packages){let r=s.id===t.pkg,o=s.plates.reduce((c,l)=>c+l.items.length,0),a=x("li",{class:"pkg"+(r?" cur":"")},x("button",{class:"pkg-b","aria-current":r?"true":null,onclick:()=>{r||(t.pkg=s.id,t.plate="all",this.ctx.showPlates(),Xn(!1))}},x("span",{class:"pt"},s.title),s.hours!=null?x("span",{class:"ph"},Jt(s.hours)+" h"):null,x("span",{class:"muted small"},`${s.plates.length} plate${s.plates.length>1?"s":""}, ${o} objects`)));if(r){let c=x("div",{class:"plate-chips",role:"group","aria-label":"Plates"});s.plates.length>1&&c.append(x("button",{"aria-pressed":String(t.plate==="all"),onclick:()=>{t.plate="all",this.ctx.showPlates()}},"All"));for(let l of s.plates){let h=l.margin!=null&&l.margin<(this.ctx.index.min_margin||0);c.append(x("button",{"aria-pressed":String(t.plate===l.n),title:l.name,class:h?"tight":"",onclick:()=>{t.plate=l.n,this.ctx.showPlates(),Xn(!1)}},x("b",{},l.n),l.hours!=null?x("span",{},l.hours+" h"):null))}a.append(c)}i.append(a)}ft("#left").replaceChildren(x("div",{class:"panel-head"},x("div",{class:"row"},x("h2",{},"Print plates"),x("span",{class:"muted"},e.bed[0]?"bed "+e.bed.join(" \xD7 ")+" mm":"bed not known"))),i)}buildDock(){let t=this.ctx.S,e=x("input",{type:"range",class:"layer",id:"layer",min:0,max:100,step:.2,value:100,"aria-label":"Print height",oninput:i=>{t.printing=!1,this.p.setLayerMM(+i.target.value>=this.p.maxZ?null:+i.target.value),this.sync()}});es(Dl("play",()=>this.ctx.togglePlay()),x("span",{class:"dock-l"},Dt("layers"),"Print"),e,x("span",{class:"time",id:"time"}),x("button",{class:"btn small",onclick:()=>{t.printing=!1,this.p.setLayerMM(null),this.sync()}},"Finished"),Nl(t.speed,i=>{t.speed=i})),this.sync()}sync(){let t=this.p,e=this.ctx.S,i=ft("#layer"),s=ft("#time");i&&(i.max=Math.ceil(t.maxZ||1),document.activeElement!==i&&(i.value=t.layerMM??t.maxZ)),s&&(s.textContent=t.layerMM==null?`${Jt(t.maxZ)} mm tall`:`layer ${Math.round(t.layerMM/.2)} at ${Jt(t.layerMM)} mm`),di("play",e.printing)}buildRight(t){let e=this.p,i=this.ctx.S,s=this.doc,r=this.parts(),o=s.packages.find(y=>y.id===i.pkg),a=i.plate==="all"?o.plates:[o.plates[i.plate-1]],c=a.flatMap(y=>y.items.map((T,S)=>({pl:y,it:T,idx:S}))),l=a.reduce((y,T)=>y+(T.hours||0),0),h=a.some(y=>y.hours!=null),f=a.map(y=>y.margin).filter(y=>y!=null),d=f.length?Math.min(...f):null,u=Math.max(...c.map(y=>y.it.bbox[5])),m=this.ctx.index.min_margin||0,_=[x("div",{class:"card-top"},x("span",{class:"pill"},Dt("layers"),o.title),i.plate!=="all"?x("span",{class:"muted"},`plate ${i.plate} of ${o.plates.length}`):null),x("h1",{class:"step-title"},i.plate==="all"?`${o.plates.length} plate${o.plates.length>1?"s":""}`:a[0].name||`Plate ${i.plate}`),x("div",{class:"stats"},h?x("div",{},x("b",{},Jt(l)+" h"),x("span",{},"print time")):null,x("div",{},x("b",{},c.length),x("span",{},"objects")),d!=null?x("div",{class:d<m?"bad":""},x("b",{},Jt(d)+" mm"),x("span",{},"edge margin")):null,x("div",{},x("b",{},Jt(u)+" mm"),x("span",{},"tallest"))),x("p",{class:"muted small"},(h?"Times are the slicer-model estimate (\xB110 %). ":"")+"Layouts are read from the 3MF files, so this is exactly what the printer gets.")];Pl(t?t.it.name:i.plate==="all"&&a.length>1?`${a.length} plates`:a[0].name||`Plate ${a[0].n}`,`${c.length} object${c.length>1?"s":""}`);let p=new Map;for(let y of c)p.set(y.it.part,[...p.get(y.it.part)||[],y]);let g=x("ul",{class:"legend"});for(let[y,T]of p){let S=r[y]||{title:y,color:"var(--color-muted)"};g.append(x("li",{tabindex:0,onpointerenter:()=>e.highlightMany(T.map(E=>e.byKey(E.pl.n,E.idx))),onpointerleave:()=>e.highlight(null),onclick:()=>this.select(e.byKey(T[0].pl.n,T[0].idx)),onkeydown:E=>{E.key==="Enter"&&E.currentTarget.click()}},x("span",{class:"sw",style:{background:S.color}}),x("span",{class:"pn"},S.title),x("span",{class:"cnt"},"\xD7 "+T.length)))}if(_.push(x("section",{class:"card"},x("h3",{},"On this plate"),g)),t){let y=t.it,T=r[y.part]||{title:y.part,role:""},S=[y.bbox[3]-y.bbox[0],y.bbox[4]-y.bbox[1],y.bbox[5]-y.bbox[2]],E=this.ctx.stepOfPart(y.part);_.push(x("section",{class:"card sel"},x("h3",{},T.title),T.role?x("p",{},T.role):null,x("dl",{class:"kv"},x("dt",{},"Object"),x("dd",{},y.name),x("dt",{},"Size"),x("dd",{},S.map(A=>Jt(A)).join(" \xD7 ")+" mm"),x("dt",{},"Volume"),x("dd",{},Jt(y.vol/1e3)+" cm\xB3"),x("dt",{},"Walls / top"),x("dd",{},`${y.walls??"\u2013"} / ${y.top??"\u2013"} layers`),x("dt",{},"Infill"),x("dd",{},y.infill??"\u2013")),E>=0?x("button",{class:"btn primary",onclick:()=>this.ctx.gotoAssemblyPart(y.part,E)},"Show where it goes",Dt("next")):x("p",{class:"muted small"},"Not used in the assembly steps (fit kit or spare).")))}ft("#right").replaceChildren(..._)}select(t){this.p.select(t),this.buildRight(t)}};function ap(n,t,e){let i=ft("#checksView");if(!n){i.replaceChildren(x("div",{class:"wrap"},x("h1",{},"Checks"),x("p",{class:"muted"},"This project has no assembly spec yet, so only the plate checks below exist."),op(t,e)));return}let s=n.checks.filter(h=>h.pass&&!h.known).length,r=n.checks.filter(h=>h.known).length,o=n.checks.filter(h=>!h.pass).length,a=n.steps.filter(h=>h.warn||h.notVerified),c=n.instances.reduce((h,f)=>h+f.tris,0),l=h=>{let f=h.known&&h.pass;return x("tr",{},x("td",{},x("span",{class:"badge "+(h.pass?f?"known":"pass":"fail")},f?"Known":h.pass?"Pass":"Fail")),x("td",{},h.text,f?x("div",{class:"muted small"},h.known):null),x("td",{class:"muted small mono"},h.detail))};i.replaceChildren(x("div",{class:"wrap"},x("h1",{},"What was checked"),x("p",{class:"lead"},`${n.label}. Every check is a number computed on the CAD geometry (OpenSCAD boolean volumes). Nothing has been printed, test-fitted or load-tested.`),x("div",{class:"sum"},x("div",{class:"ok"},Dt("check"),x("b",{},s),x("span",{},"checks pass")),x("div",{class:r?"kn":""},Dt("warn"),x("b",{},r),x("span",{},"known, accepted")),x("div",{class:o?"bad":""},Dt("close"),x("b",{},o),x("span",{},"fail")),x("div",{},Dt("box"),x("b",{},n.instances.length),x("span",{},`parts, ${(c/1e3).toFixed(0)}k triangles`))),x("h2",{},"Build gates"),x("div",{class:"tablewrap"},x("table",{},x("thead",{},x("tr",{},x("th",{},"Result"),x("th",{},"Check"),x("th",{},"Numbers"))),x("tbody",{},n.checks.map(l)))),x("p",{class:"muted small"},"CAD poses are proved to sit inside the design\u2019s own assembly module. Derived poses (parts the design never places, such as wedges, pins and keys) are checked against the pockets they go into, each with a positive control: the part nudged 2\u20133 mm must then collide, or the check proves nothing."),op(t,e),a.length?[x("h2",{},"Findings and open points"),x("ul",{class:"findings"},a.map(h=>x("li",{},x("b",{},h.title),h.warn?x("div",{class:"warnc"},h.warn):null,h.notVerified?x("div",{class:"muted"},"Not verified: "+h.notVerified):null)))]:null,x("h2",{},"Notes"),x("ul",{},(n.notes||[]).map(h=>x("li",{},h))),x("p",{class:"muted small"},`Mode ${n.fastener_mode}, design file ${n.sources?.scad_sha1||"unknown"}, data build ${e.build||"unknown"}`)))}function op(n,t){if(!n)return null;let e=t.min_margin||0,i=n.packages.flatMap(r=>r.plates.map(o=>({pk:r,pl:o}))),s=i.filter(r=>r.pl.margin!=null&&r.pl.margin<e);return[x("h2",{},"Plates"),x("p",{},`${i.length} plates in ${n.packages.length} print packages fit the ${n.bed.join(" \xD7 ")} mm bed`+(s.length?`; ${s.length} have less than the ${Jt(e)} mm edge margin: ${s.map(r=>`${r.pk.title} ${r.pl.n} (${Jt(r.pl.margin)} mm)`).join(", ")}.`:`, each with at least ${Jt(e)} mm to the edge.`))]}var so=class extends Error{constructor(t,e){super(e),this.code=t}};function $v(n,t){let e=new URL(n).searchParams.get("v");return new URL("dist/import.worker.js"+(e?`?v=${encodeURIComponent(e)}`:""),t).href}function lp(n={}){let t=n.workerUrl||$v(import.meta.url,document.baseURI),e=n.idleMs??Sn.workerIdleMs,i=n.ceilingMs??Sn.workerCeilingMs,s=null,r=null,o=0,a=()=>{s&&(s.terminate(),s=null)},c=(u,m)=>{if(!r)return;clearTimeout(r.idle),clearTimeout(r.ceiling);let _=r;r=null,u==="ok"?_.resolve(m):_.reject(m)},l=(u,m)=>{a(),c("err",new so(u,m))},h=()=>l("TIMEOUT",r?.long?"This CAD file took too long and was stopped. Try it on a computer, or export an STL or 3MF from your CAD program.":"This file took too long and was stopped. Try a smaller file, or split it."),f=(u=1)=>{clearTimeout(r.idle),r.idle=setTimeout(h,e*u)},d=()=>{s=new Worker(t,{type:"module",name:"import"}),s.onmessage=u=>{let m=u.data;!r||!m||m.id!==r.id||(m.type==="progress"?((m.stage==="engine"||m.stage==="cad")&&!r.long&&(r.long=!0,clearTimeout(r.ceiling),r.ceiling=setTimeout(h,n.longCeilingMs??Sn.longCeilingMs)),m.stage==="cad"?clearTimeout(r.idle):f(r.long?3:1),r.onProgress?.(m)):m.type==="result"?(a(),c("ok",m.result)):m.type==="failed"&&l("READ",`The file could not be read (${m.message}). Pick it again, or save it on this device first.`))},s.onerror=u=>{u.preventDefault?.(),l("WORKER","The reader stopped unexpectedly. Nothing was opened.")},s.onmessageerror=()=>l("WORKER","The reader sent something unreadable. Nothing was opened.")};return{async open(u,m){if(r)throw new so("BUSY","Another file is still opening.");if((u.size??u.bytes?.byteLength??u.bytes?.size??0)>Sn.compressedInput)throw new so("ZIP_TOO_BIG",`The file is over ${Sn.compressedInput/1048576} MB.`);let _=u instanceof Blob?u:u.bytes,p=_ instanceof ArrayBuffer||_ instanceof Blob?_:_.buffer.slice(_.byteOffset,_.byteOffset+_.byteLength);return s||d(),new Promise((g,y)=>{r={id:++o,resolve:g,reject:y,onProgress:m},f(),r.ceiling=setTimeout(h,i),s.postMessage({type:"open",id:r.id,name:String(u.name||""),bytes:p},p instanceof ArrayBuffer?[p]:[])})},cancel(){r&&l("CANCELLED","Stopped. Nothing was opened.")},get busy(){return!!r},dispose(){this.cancel(),a()}}}function cp(n,t,e){let i=n.length/3,s=new Float64Array(i),r=new Float64Array(i),o=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],a=o.map(()=>-1/0),c=o.map(()=>0);for(let u=0;u<i;u++){let m=n[3*u],_=n[3*u+1],p=n[3*u+2],g=s[u]=t[0]*m+t[1]*_+t[2]*p,y=r[u]=e[0]*m+e[1]*_+e[2]*p;for(let T=0;T<8;T++){let S=o[T][0]*g+o[T][1]*y;S>a[T]&&(a[T]=S,c[T]=u)}}let l=c.map(u=>[s[u],r[u]]),h=[];for(let u=0;u<i;u++){let m=!0;for(let _=0;_<8&&m;_++){let p=l[_],g=l[(_+1)%8];(p[0]!==g[0]||p[1]!==g[1])&&(g[0]-p[0])*(r[u]-p[1])-(g[1]-p[1])*(s[u]-p[0])<=1e-9&&(m=!1)}m||h.push([s[u],r[u]])}h.sort((u,m)=>u[0]-m[0]||u[1]-m[1]);let f=u=>{let m=[];for(let _ of u){for(;m.length>1&&(m.at(-1)[0]-m.at(-2)[0])*(_[1]-m.at(-2)[1])-(m.at(-1)[1]-m.at(-2)[1])*(_[0]-m.at(-2)[0])<=0;)m.pop();m.push(_)}return m.pop(),m},d=[...f(h),...f(h.reverse())];return d.length?d:[[s[0]||0,r[0]||0]]}var qv=(n,t)=>{let e=Math.cos(t*Math.PI/180),i=Math.sin(t*Math.PI/180),s=1/0,r=-1/0,o=1/0,a=-1/0;for(let[c,l]of n){let h=e*c-i*l,f=i*c+e*l;h<s&&(s=h),h>r&&(r=h),f<o&&(o=f),f>a&&(a=f)}return[r-s,a-o]};function hp(n){let t=(r,o)=>[(r[0]+o[0])/2,(r[1]+o[1])/2,Math.hypot(r[0]-o[0],r[1]-o[1])/2],e=(r,o,a)=>{let c=2*(r[0]*(o[1]-a[1])+o[0]*(a[1]-r[1])+a[0]*(r[1]-o[1]));if(Math.abs(c)<1e-12)return[t(r,o),t(o,a),t(r,a)].sort((m,_)=>_[2]-m[2])[0];let l=r[0]**2+r[1]**2,h=o[0]**2+o[1]**2,f=a[0]**2+a[1]**2,d=(l*(o[1]-a[1])+h*(a[1]-r[1])+f*(r[1]-o[1]))/c,u=(l*(a[0]-o[0])+h*(r[0]-a[0])+f*(o[0]-r[0]))/c;return[d,u,Math.hypot(r[0]-d,r[1]-u)]},i=(r,o)=>Math.hypot(o[0]-r[0],o[1]-r[1])>r[2]+1e-9,s=[n[0][0],n[0][1],0];for(let r=1;r<n.length;r++)if(i(s,n[r])){s=[n[r][0],n[r][1],0];for(let o=0;o<r;o++)if(i(s,n[o])){s=t(n[r],n[o]);for(let a=0;a<o;a++)i(s,n[a])&&(s=e(n[r],n[o],n[a]))}}return s[2]}var Xs=1e-4,Bl=n=>(Math.round(n*10)/10).toFixed(1);function Yv(n,t,e,i=!1){let s=t||[1,0,0,0,1,0,0,0,1,0,0,0],r=_=>[s[_],s[3+_],s[6+_]],o=[r(0),r(1),r(2)],[a,c]=e,l=e[2]||1/0,h=_=>{let p=1/0,g=-1/0;for(let y=0;y<n.length;y+=3){let T=_[0]*n[y]+_[1]*n[y+1]+_[2]*n[y+2];T<p&&(p=T),T>g&&(g=T)}return g-p},f=o.map(h),d=[],u=null;if(i){u=cp(n,o[0],o[1]);let _=hp(u);if(2*_>a+Xs&&d.push(`${Bl(2*_-a)} mm too wide for the round bed`),f[2]>l+Xs&&d.push(`${Bl(f[2]-l)} mm too tall`),!d.length)return{how:"placed",angle:0,over:d,scale:1,spare:Math.min(a/2-_,l-f[2])}}else if([[a,"wide"],[c,"deep"],[l,"tall"]].forEach(([_,p],g)=>{f[g]>_+Xs&&d.push(`${Bl(f[g]-_)} mm too ${p}`)}),!d.length)return{how:"placed",angle:0,over:d,scale:1,spare:Math.min((a-f[0])/2,(c-f[1])/2,l-f[2])};let m={scale:0};for(let[_,p,g]of[[0,1,2],[0,2,1],[1,2,0]]){let y=g===2&&u?u:cp(n,o[_],o[p]),T=l/f[g],S={s:0,angle:0};if(i)S.s=a/(2*hp(y));else{let A=w=>{let[L,I]=qv(y,w),U=Math.min(a/L,c/I);U>S.s+1e-9&&(S={s:U,angle:w})};for(let w=0;w<180;w++)A(w);let v=S.angle;for(let w=-9;w<10;w++)A(v+w/10)}let E=Math.min(S.s,T);if(E>=1-1e-6)return{how:g===2?"turned":"side",angle:(S.angle%180+180)%180,over:d,scale:1,spare:0};E>m.scale&&(m={scale:E})}return{how:"no",angle:0,over:d,scale:m.scale}}var kl=n=>n.length>1?n.slice(0,-1).join(", ")+" and "+n.at(-1):n[0],Zv=n=>{let t=Math.round(n>90?180-n:n);return t<1?"a little":`about ${t}\xB0`};function up(n,t){return n.how==="placed"?`Fits the ${t}${Number.isFinite(n.spare)?`, with ${Bl(n.spare)} mm to spare on the tightest side`:""}.`:n.how==="turned"?`Fits the ${t} if you turn it ${Zv(n.angle)} on the bed. As placed it is ${kl(n.over)}.`:n.how==="side"?`Fits the ${t} only lying on another side, which may need supports. As placed it is ${kl(n.over)}.`:`Does not fit the ${t}: ${kl(n.over)}. Turning it does not help. It would fit at ${Math.floor(n.scale*100)}% of its size, or cut into parts.`}function dp(n,t,e){let i=new Map,s=[],r=[],o=e.bed_shape==="round",a=e.name;for(let u of n){let m=u.mesh+"|"+u.matrix.slice(0,9).map(_=>_.toFixed(5)).join();i.has(m)||i.set(m,{f:Yv(t.get(u.mesh).positions,u.matrix,e.bed,o),name:u.name})}let c=[...i.values()];if(c.length===1){let{f:u}=c[0];if(n.length===1)return{ok:u.how!=="no",easy:u.how==="placed",printer:a,text:up(u,a),lines:[]}}for(let u of c)(u.f.how==="no"?s:u.f.how==="placed"?[]:r).push(u);let l=[...s,...r].slice(0,6).map(u=>`${u.name}: ${up(u.f,a)}`),h=u=>u===1?"One part does":`${u} parts do`;if(s.length)return{ok:!1,easy:!1,printer:a,text:`${h(s.length)} not fit the ${a}.`,lines:l};if(r.length)return{ok:!0,easy:!1,printer:a,text:`Every part fits the ${a}, but ${r.length===1?"one has":`${r.length} have`} to be turned.`,lines:l};let f=new Map;for(let u of n){let m=f.get(u.plate)||[1/0,1/0,-1/0,-1/0];f.set(u.plate,[Math.min(m[0],u.bbox[0]),Math.min(m[1],u.bbox[1]),Math.max(m[2],u.bbox[3]),Math.max(m[3],u.bbox[4])])}let d=[...f].filter(([,u])=>o?Math.hypot(u[2]-u[0],u[3]-u[1])>e.bed[0]+Xs:u[2]-u[0]>e.bed[0]+Xs||u[3]-u[1]>e.bed[1]+Xs);return d.length?{ok:!0,easy:!1,printer:a,text:`Every part fits the ${a}, but not in this arrangement: ${f.size>1?`plate ${kl(d.map(([u])=>String(u)))} is`:"together they are"} larger than the bed.`,lines:["Arrange the parts again in your slicer, over more plates if needed."]}:{ok:!0,easy:!0,printer:a,text:`Every part fits the ${a}.`,lines:[]}}var wE=Math.cos(30*Math.PI/180);function fp(n,t){let e=0;for(let i=0;i<t.length;i+=3){let s=t[i]*3,r=t[i+1]*3,o=t[i+2]*3;e+=n[s]*(n[r+1]*n[o+2]-n[r+2]*n[o+1])-n[s+1]*(n[r]*n[o+2]-n[r+2]*n[o])+n[s+2]*(n[r]*n[o+1]-n[r+1]*n[o])}return Math.abs(e/6)}function pp(n,t=null){let e=1/0,i=1/0,s=1/0,r=-1/0,o=-1/0,a=-1/0;for(let c=0;c<n.length;c+=3){let l=n[c],h=n[c+1],f=n[c+2];if(t){let d=l*t[0]+h*t[3]+f*t[6]+t[9],u=l*t[1]+h*t[4]+f*t[7]+t[10];f=l*t[2]+h*t[5]+f*t[8]+t[11],l=d,h=u}l<e&&(e=l),l>r&&(r=l),h<i&&(i=h),h>o&&(o=h),f<s&&(s=f),f>a&&(a=f)}return[e,i,s,r,o,a]}var TE=Array.from({length:23},(n,t)=>10**t);var DE=new TextDecoder("utf-8",{fatal:!0});var jv=new Uint32Array(256);for(let n=0;n<256;n++){let t=n;for(let e=0;e<8;e++)t=t&1?3988292384^t>>>1:t>>>1;jv[n]=t>>>0}var VE=new TextDecoder("utf-8",{fatal:!0});var KE=new TextDecoder("utf-8",{fatal:!0});var QE=Array.from({length:23},(n,t)=>10**t);var hT=Object.freeze([1,0,0,0,1,0,0,0,1,0,0,0]),zl=Object.freeze({mm:1,cm:10,in:25.4,ft:304.8,m:1e3,um:.001});function Xh(n,t=""){if(typeof n=="string")return t==="full"?n:Au(n,4e3);if(Array.isArray(n))return n.map(e=>Xh(e));if(n&&typeof n=="object"){let e={};for(let i of Object.keys(n))e[i]=Xh(n[i],i);return e}return n}var mp=[()=>on("pal-1",14210248),()=>on("pal-2",9417942),()=>on("pal-3",14729280),()=>on("pal-4",13214330),()=>on("pal-5",10473648),()=>on("pal-6",14065588),()=>on("pal-7",11839456),()=>on("pal-8",15116651)],gp=n=>mp[n%mp.length](),_p=n=>typeof n=="string"&&/^#[0-9a-fA-F]{6}$/.test(n)?n:null,tb={designed:"CAD",measured:"CAD",derived:"DERIVED",illustrative:"DERIVED",hardware:"HARDWARE"},xp=/^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$/;function eb(n){let t=n.edges||new Uint32Array(0);return{id:n.id,positions:n.positions,indices:n.index,edges:t,bbox:n.bbox,volume:n.volume??fp(n.positions,n.index),nv:n.positions.length/3,nf:n.index.length/3,ne:t.length/2}}var yp=n=>Math.abs(n[0]*(n[4]*n[8]-n[5]*n[7])-n[1]*(n[3]*n[8]-n[5]*n[6])+n[2]*(n[3]*n[7]-n[4]*n[6])),vp=n=>[(n[0]+n[3])/2,(n[1]+n[4])/2,(n[2]+n[5])/2],bp=(n,t)=>{let e=String(n||"").replace(/\s+\d+$/,"").toLowerCase().replace(/[^a-z0-9_.-]+/g,"_").replace(/^[^a-z0-9]+/,"").slice(0,60);return xp.test(e)?e:`part_${t}`},Wh=(n,t)=>{let[e,i,s,r]=n,o=2*(i*t[2]-s*t[1]),a=2*(s*t[0]-e*t[2]),c=2*(e*t[1]-i*t[0]);return[t[0]+r*o+(i*c-s*a),t[1]+r*a+(s*o-e*c),t[2]+r*c+(e*a-i*o)]};function nb(n){let t=Wh(n.quaternion,[1,0,0]),e=Wh(n.quaternion,[0,1,0]),i=Wh(n.quaternion,[0,0,1]);return[...t,...e,...i,...n.position]}var ib=n=>!["3mf","package","zip"].includes(n.kind),Mp=n=>n.reduce((t,e)=>[Math.min(t[0],e.bbox[0]),Math.min(t[1],e.bbox[1]),Math.min(t[2],e.bbox[2]),Math.max(t[3],e.bbox[3]),Math.max(t[4],e.bbox[4]),Math.max(t[5],e.bbox[5])],[1/0,1/0,1/0,-1/0,-1/0,-1/0]);function sb(n,t){return zl[t]?{...n,items:n.items.map(e=>{if(!e.unit||e.unit===t)return e;let i=zl[t]/zl[e.unit];return{...e,unit:t,matrix:e.matrix.map(s=>s*i),bbox:e.bbox.map(s=>s*i)}})}:n}function rb(n,t,e,i,s){let r=n.plates.map(o=>{let a=n.items.filter(m=>m.plate===o.index),c=0,l=0,h=0;if(e&&!n.printer&&ib(n)){let m=Mp(a);c=(e[0]-m[0]-m[3])/2,l=(e[1]-m[1]-m[4])/2,h=-m[2]}else e&&!n.printer&&s.origin==="centre"&&(c=e[0]/2,l=e[1]/2);let f=a.map(m=>{let _={...m,matrix:m.matrix.slice(),bbox:[m.bbox[0]+c,m.bbox[1]+l,m.bbox[2]+h,m.bbox[3]+c,m.bbox[4]+l,m.bbox[5]+h]};_.matrix[9]+=c,_.matrix[10]+=l,_.matrix[11]+=h;let p=i.get(_.mesh);return{part:_.part||bp(_.name,0),name:_.name,mesh:_.mesh,m:_.matrix,at:[0,0],bbox:_.bbox.map(g=>Math.round(g*100)/100),vol:Math.round(p.volume*yp(_.matrix)*10)/10}}),d=null,u=0;for(let m of f){if(e){let _=Math.min(m.bbox[0],m.bbox[1],e[0]-m.bbox[3],e[1]-m.bbox[4]);d=d==null?_:Math.min(d,_)}u=Math.max(u,m.bbox[5])}return{n:o.index,name:o.title,hours:o.hours??null,margin:d==null?null:Math.round(d*10)/10,height:Math.round(u*10)/10,items:f}});return{bed:e||[0,0],packages:[{id:"file",title:t,file:t,plates:r,hours:null}],default:"file"}}function ob(n,t){let e=[];if(t)for(let i of n.items){let s=i.bbox;(s[0]<-.01||s[1]<-.01||s[3]>t[0]+.01||s[4]>t[1]+.01)&&e.push(`${i.name} (plate ${i.plate}) is outside the ${t[0]} x ${t[1]} mm bed.`),s[2]<-.01&&e.push(`${i.name} (plate ${i.plate}) goes below the bed.`)}for(let i of n.meshes)i.open&&e.push(`${i.name||i.id}: ${i.open} open edge${i.open>1?"s":""}: the mesh is not closed (may slice badly).`);for(let i of n.meshes)i.over&&e.push(`${i.name||i.id}: ${i.over} edge${i.over>1?"s":""} shared by more than two faces: shapes touch or overlap there (a slicer may call it non-manifold).`);return e}function ab(n,t,e,i,s){let r=[],o=[],a=e?e[0]*1.15:0,c=new Map;n.items.forEach((l,h)=>{let f=l.part&&xp.test(l.part)?l.part:bp(l.name,c.size);s[f]||(s[f]={title:l.part?l.part.replace(/_/g," "):String(l.name).replace(/\s+\d+$/,""),kind:"printed",color:_p(l.color)||gp(Object.keys(s).length)}),c.set(l.name,f);let d=(l.plate-1)*a,u=l.matrix.slice(),m=i.get(l.mesh);u[9]+=d;let _=[l.bbox[0]+d,l.bbox[1],l.bbox[2],l.bbox[3]+d,l.bbox[4],l.bbox[5]];r.push({id:`i${h}`,part:f,label:l.name,group:null,pose:"CAD",mesh:m.id,m:u,vol:m.volume*yp(u),bbox:_,center:vp(_),tris:m.nf,plate:l.plate})});for(let l of n.plates){let h=r.filter(f=>f.plate===l.index).map(f=>f.id);h.length&&o.push({id:`plate${l.index}`,stage:"model",title:n.plates.length>1?`Plate ${l.index}: ${String(l.title).replace(new RegExp(`^${l.index}\\s+`),"")}`:t,dur:2,text:h.length>1?`${h.length} objects, placed as in the file.`:"One object, placed as in the file.",moves:[{to:h,from:{dp:[0,0,0]},t:[0,1]}]})}return{schema:2,model:!0,project:"imported",mode:"A",label:t,short:t,params:{},parts:s,stages:{model:"Model"},groups:{},poses:{},controls:[],options:[],cameras:{iso:{az:38,el:34}},instances:r,steps:o,checks:[],notes:[],bed:e||null}}function lb(n,t,e,i){let s=n.assembly,r=(s.controls||[]).map(u=>({id:u.id,label:u.label,var:u.id,unit:u.unit||"",min:u.min,max:u.max,default:u.default,step:u.step||1,show_in:u.steps,hint:u.help})),o={};for(let u of s.poses||[])if(u.control){let m=r.find(_=>_.id===u.control);o[u.id]={title:u.title||u.id,vars:{[u.control]:m?m.default:u.samples[0][0]},samples:u.samples}}else o[u.id]={title:u.title||u.id,fixed:{p:u.position,q:u.quaternion}};let a={};for(let u of s.groups||[])a[u.id]={title:u.title,pose:u.rest||"world"};let c=s.instances.map(u=>{let m=u.mesh&&e.get("parts:"+u.mesh)||null,_=m&&u.rest?nb(u.rest):null,p=u.bbox||(m?_?pp(m.positions,_):m.bbox:[0,0,0,0,0,0]);return{id:u.id,part:u.part,label:u.label||null,group:u.group||null,pose:tb[u.provenance]||"CAD",mesh:m?m.id:null,m:_,vol:u.volume??(m?m.volume:0),bbox:p,center:vp(p),tris:m?m.nf:0}}).filter(u=>u.mesh),l=new Set(c.map(u=>u.id)),h=u=>{let m=(u.motions||[]).filter(p=>p.target.startsWith("@")||l.has(p.target)).map(p=>{let g={to:[p.target],t:p.window,hideAfter:!!p.hide_after};return p.target.startsWith("@")?g.keys=p.keys.map(y=>({t:y.u,pose:y.pose,...y.value!=null?{vars:{[((s.poses||[]).find(T=>T.id===y.pose)||{}).control]:y.value}}:{},...y.offset?{dp:y.offset}:{}})):g.keys=p.keys.map(y=>({t:y.u,dp:y.offset,...p.axis&&y.degrees?{rot:{axis:p.axis,deg:y.degrees,pivot:p.pivot||[0,0,0]}}:{}})),g}),_=u.evidence||{};return{id:u.id,stage:u.stage,title:u.title,text:u.text||"",dur:u.duration,optional:!!u.optional,option:u.when?(u.when.is?"":"!")+u.when.option:void 0,camera:u.camera,warn:u.warning,verified:_.verified,notVerified:_.not_verified,derived:_.derived,src:u.source,moves:m,ops:(u.operations||[]).filter(p=>p.type==="drill"||p.type==="callout").map(p=>({type:p.type,t:p.window||[0,1],group:p.group,label:p.label,at:p.at,axis:p.axis,dia:p.diameter,depth:p.depth,surface:p.surface,approach:p.approach,text:p.type==="callout"?p.text||p.label||"":void 0})),unknownOps:(u.operations||[]).filter(p=>p.type!=="drill"&&p.type!=="callout").map(p=>`${p.type}: ${p.label||p.text||""}`),undo:u.undo}},f=u=>Object.fromEntries((u||[]).map(m=>[m.id,m.phase==="post_print"?{title:m.title,kind:"post_print"}:m.title])),d={schema:2,project:"imported",mode:"A",label:n.manifest.title,short:n.manifest.title,params:{},parts:i,stages:f(s.stages),groups:a,poses:o,controls:r,options:(s.options||[]).map(u=>({id:u.id,label:u.label,default:u.default,help:u.help,hardware:u.hardware})),cameras:s.cameras||{iso:{az:38,el:34}},instances:c,steps:s.steps.map(h),checks:[],notes:n.manifest.notes||[],bed:n.manifest.printer?.bed||null};return s.disassembly&&(d.disassembly={title:s.disassembly.title||"Taking it apart",stages:f(s.disassembly.stages),steps:s.disassembly.steps.map(h)}),d}function Sp(n,t={}){n=sb(n,t.unit);let e=n.package?Xh(n.package):null,i=n.printer||t.printer||null,s=i?.bed?i.bed.slice(0,2):null,r=e?e.manifest.title:n.name,o=new Map(n.meshes.map(p=>[p.id,eb(p)])),a={};(e?.model?.parts||[]).forEach((p,g)=>{a[p.id]={title:p.title,kind:p.kind,color:_p(p.color)||gp(g),role:p.description||(p.hardware?p.hardware.spec:void 0)}});let c=n.items.length||!e?n:{...n,plates:[{index:1,title:r}],items:n.meshes.filter(p=>p.id.startsWith("parts:")).map((p,g)=>({mesh:p.id,name:p.name,part:(e.model?.meshes.objects.find(y=>"parts:"+y.object===p.id)||{}).part||null,object:String(g),plate:1,matrix:[1,0,0,0,1,0,0,0,1,0,0,0],bbox:p.bbox}))},l=e?.assembly?lb(e,n,o,a):c.items.length?ab(c,r,null,o,a):null,h=n.items.length?rb(n,r,s,o,i):{bed:s||[0,0],packages:[],default:null},f={format:2,project:"imported",title:r,imported:!0,modes:{A:{label:r,short:r,dir:"mem",manifest:l?"manifest":null,plates:"plates"}},bed:s||[0,0],min_margin:i?.margin_mm??0,printer:i?.name||null,notes:e?.manifest.notes||[],build:null},d={kind:n.kind,name:n.name,size:n.size,title:r,read:[n.kind==="package"?`Build package, format ${e.manifest.version}: ${e.manifest.capabilities.join(", ")}`:Iu(n.kind),`${n.meshes.length} mesh${n.meshes.length===1?"":"es"}, ${n.items.length} placed object${n.items.length===1?"":"s"} on ${n.plates.length} plate${n.plates.length===1?"":"s"}`],assumed:[],ignored:n.ignored||[],warnings:[...(n.warnings||[]).map(p=>p.message),...ob(n,n.printer?s:null)],notes:n.notes||[],printer:i,package:e?{title:e.manifest.title,version:e.manifest.version,generator:e.manifest.generator,created:e.manifest.created,licence:e.manifest.licence,capabilities:e.manifest.capabilities,claims:e.manifest.claims,fingerprint:e.fingerprint,notes:e.manifest.notes||[]}:null},u=n.items.find(p=>p.unit),m=u?Mp(n.items):null;d.unit=u?{now:u.unit,size:[m[3]-m[0],m[4]-m[1],m[5]-m[2]]}:null;let _=t.printer||n.printer;if(d.fit=_?.bed&&n.items.length?dp(n.items,o,_):null,i?i.source==="chosen"&&!n.printer&&d.assumed.push(`Printer chosen by you: ${i.name}.`):d.assumed.push("No printer named in the file: pick one to check the bed fit."),e?.assembly||d.assumed.push(l?"No assembly steps in this file: the Model view shows each plate as it is laid out.":"Nothing to place."),e)for(let p of[...e.assembly?.steps||[],...e.assembly?.disassembly?.steps||[]])for(let g of p.operations||[])g.type!=="drill"&&g.type!=="callout"&&d.warnings.push(`Step "${p.title}": unknown operation "${g.type}" is shown as text only.`);return{index:f,man:l,plates:h,meshes:[...o.values()],card:d}}var cb=n=>n>=1048576?(n/1048576).toFixed(1)+" MB":Math.max(1,Math.round(n/1024))+" KB",wp=n=>n>=1e3?(n/1e3).toFixed(1)+" s":Math.round(n)+" ms";function Ep(n,t){let e=n.res?.kind||Ru(n.name||"")||"unknown",i=n.res?.ok?n.res.meshes.reduce((s,r)=>s+r.triangles,0):0;return[`vywr ${t.build||"development"}`,`File: ${e}, ${cb(n.size||0)}`,n.res?.ok?`Inside: ${i.toLocaleString("en")} triangles, ${n.res.meshes.length} meshes, ${n.res.items.length} objects`:null,n.readMs!=null?`Reading: ${wp(n.readMs)}`:null,n.showMs!=null?`First picture: ${wp(n.showMs)} after that`:null,n.res?.ok?`Turning: ${t.slow?"slow, drawn simpler while it moves":"smooth so far"}`:null,n.errors?.length?`Problem: ${[...new Set(n.errors.map(s=>s.code))].slice(0,6).join(", ")}`:null,`Screen: ${t.screen}`,`Device: ${[t.cores&&`${t.cores} cores`,t.memory&&`${t.memory} GB memory or more`,t.gpu].filter(Boolean).join(", ")||"not known"}`,`Browser: ${t.agent}`].filter(Boolean).join(`
`)}var hb="viewer-files";var $h=null;function ub(){return $h||($h=new Promise((n,t)=>{if(typeof indexedDB>"u"){t(new Error("This browser keeps no files for this page (private mode or storage turned off)."));return}let e=indexedDB.open(hb,1);e.onupgradeneeded=()=>{let i=e.result;i.createObjectStore("meta",{keyPath:"id"}),i.createObjectStore("bytes")},e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error||new Error("The file store could not be opened."))})),$h}var Di=async(n,t,e)=>{let i=await ub();return new Promise((s,r)=>{let o=i.transaction(n,t),a;Promise.resolve(e(o)).then(c=>{a=c}),o.oncomplete=()=>s(a),o.onabort=o.onerror=()=>{let c=o.error;r(c&&c.name==="QuotaExceededError"?new Error("This browser has no room left for this site. Remove a file in My files, then try again."):c||new Error("The file store failed."))}})},$s=n=>new Promise((t,e)=>{n.onsuccess=()=>t(n.result),n.onerror=()=>e(n.error)});async function Tp(n,t){let e=globalThis.crypto?.randomUUID?.()||String(Date.now())+Math.random().toString(16).slice(2);return await Di(["meta","bytes"],"readwrite",i=>{i.objectStore("meta").put({id:e,name:String(n.name||"file").slice(0,200),size:n.size|0,kind:n.kind||"",title:String(n.title||"").slice(0,200),capabilities:(n.capabilities||[]).slice(0,8),added:Date.now()}),i.objectStore("bytes").put(t instanceof Blob?t:new Blob([t]),e)}),e}async function Hl(){return(await Di(["meta"],"readonly",t=>$s(t.objectStore("meta").getAll()))||[]).sort((t,e)=>e.added-t.added)}async function Vl(n){let t=await Di(["bytes"],"readonly",e=>$s(e.objectStore("bytes").get(n)));if(!t)throw new Error("That file is no longer stored in this browser.");return t}async function Ap(n,{kind:t,title:e,capabilities:i}){await Di(["meta"],"readwrite",async s=>{let r=s.objectStore("meta"),o=await $s(r.get(n));o&&r.put({...o,kind:t,title:String(e||"").slice(0,200),capabilities:(i||[]).slice(0,8)})})}async function Cp(n,t){await Di(["meta"],"readwrite",async e=>{let i=e.objectStore("meta"),s=await $s(i.get(n));s&&i.put({...s,unit:t})})}async function Rp(n){return(await Di(["meta"],"readonly",t=>$s(t.objectStore("meta").get(n))))?.unit||null}async function Ip(n,t){await Di(["meta"],"readwrite",async e=>{let i=e.objectStore("meta"),s=await $s(i.get(n));s&&(s.name=String(t).slice(0,200),i.put(s))})}async function qh(n){await Di(["meta","bytes"],"readwrite",t=>{t.objectStore("meta").delete(n),t.objectStore("bytes").delete(n)})}async function Pp(){try{let n=await navigator.storage.estimate();return{used:n.usage||0,quota:n.quota||0}}catch{return null}}async function Lp(){try{return await navigator.storage.persisted()||await navigator.storage.persist()}catch{return!1}}var Gl="Files you open stay on this device: nothing is uploaded, and this page sends them nowhere.",Wl=n=>n>=1048576?Jt(n/1048576,1)+" MB":Jt(n/1024,0)+" KB",Yh={get(n){try{return JSON.parse(localStorage.getItem(n))}catch{return null}},set(n,t){try{localStorage.setItem(n,JSON.stringify(t))}catch{}}},Xl=class{constructor(t){this.ctx=t,this.importer=lp(),this.current=null,this.printers=null}mount(){this.input=x("input",{type:"file",accept:Pu(),hidden:!0,"aria-hidden":"true",tabindex:"-1",onchange:()=>{let i=this.input.files[0];this.input.value="",i&&this.open(i)}}),document.body.append(this.input),ft("#btnOpen")?.addEventListener("click",()=>this.input.click()),ft("#btnFiles")?.addEventListener("click",()=>this.showFiles()),this.drop=x("div",{id:"drop",hidden:!0,"aria-hidden":"true"},x("div",{class:"dropin"},Dt("open"),x("b",{},"Drop the file to open it"),x("span",{},"3MF, STL, STEP, OBJ, GLB and more, or a zip"),x("span",{class:"muted small"},Gl))),document.body.append(this.drop);let t=0,e=i=>[...i.dataTransfer?.types||[]].includes("Files");window.addEventListener("dragenter",i=>{e(i)&&(t++,this.drop.hidden=!1,i.preventDefault())}),window.addEventListener("dragover",i=>{e(i)&&i.preventDefault()}),window.addEventListener("dragleave",()=>{t=Math.max(0,t-1),t||(this.drop.hidden=!0)}),window.addEventListener("drop",i=>{if(!e(i))return;i.preventDefault(),t=0,this.drop.hidden=!0;let s=i.dataTransfer.files[0];i.dataTransfer.files.length>1&&fe("One file at a time: the first one is opened."),s&&this.open(s)})}async open(t,{fileId:e=null,keep:i=!0,link:s="",fresh:r=!1}={}){if(this.importer.busy){fe("Another file is still opening.");return}let o=String(t.name||"file"),a={start:"Starting",reading:"Reading",meshes:"Building meshes",cad:"Turning curves into a shape for"},c=f=>{let d=ft("#loading");d.hidden=!1,d.classList.remove("error"),d.replaceChildren(x("div",{class:"spin"}),x("div",{class:"msg"},f),x("p",{class:"muted small"},Gl),x("button",{class:"btn",type:"button",onclick:()=>this.importer.cancel()},Dt("close"),"Cancel"))};c(`Opening ${o}\u2026`);let l=this.run={name:o,size:t.size??t.bytes?.size??t.bytes?.byteLength??0},h=performance.now();try{let f=await this.importer.open(t,u=>c(u.stage==="engine"?`Getting the CAD reader, once: ${u.done}%`:u.stage==="cad"?`${a.cad} ${o}. A large one can take a minute or more.`:`${a[u.stage]||"Reading"} ${o}${u.total>1?`: ${Math.round(100*u.done/u.total)}%`:"\u2026"}`));if(l.res=f,l.readMs=performance.now()-h,!f.ok){r&&await qh(e).catch(()=>{}),this.failed(o,f.errors);return}r&&Ap(e,{kind:f.kind,title:f.package?.manifest.title,capabilities:f.package?.manifest.capabilities}).catch(()=>{});let d=this.current={res:f,fileId:e,name:o,unit:e?await Rp(e).catch(()=>null):null};if(await this.show(),requestAnimationFrame(()=>requestAnimationFrame(()=>{l.showMs=performance.now()-h-l.readMs})),this.sayFit(),this.sayUnit(),this.ctx.opened(e?"file="+encodeURIComponent(e):s),!e&&i)try{d.fileId=await Tp({name:o,size:f.size,kind:f.kind,title:f.package?.manifest.title||"",capabilities:f.package?.manifest.capabilities||[]},t instanceof Blob?t:t.bytes),this.current===d&&this.ctx.opened("file="+encodeURIComponent(d.fileId))}catch(u){fe(`Opened, but not kept in My files: ${u.message}`,{kind:"error"})}}catch(f){f.code==="CANCELLED"||f.code==="TIMEOUT"||f.code==="WORKER"||f.code==="ZIP_TOO_BIG"||f.code==="BUSY"||f.code==="READ"?this.failed(o,[{code:f.code,message:f.message}]):(console.error(f),this.failed(o,[{code:"READ",message:`The file could not be read (${String(f.message||f).slice(0,120)}).`}]))}}failed(t,e){let i=ft("#loading");i.hidden=!1,i.classList.add("error");let s=e[0]?.code==="CANCELLED";this.run&&(this.run.errors=e),i.replaceChildren(Dt(s?"info":"warn"),x("div",{class:"msg"},s?"Stopped. Nothing was opened.":`${t} was not opened`),s?null:x("ul",{class:"errs"},e.slice(0,6).map(r=>x("li",{},/^FORMAT_/.test(r.code)?null:x("code",{},r.code)," ",r.message,r.where?x("span",{class:"muted small"},` (${r.where})`):null))),s?null:x("p",{class:"muted small"},e.length>6?`and ${e.length-6} more. `:"",/^(FORMAT|CAD)_/.test(e[0]?.code)?"Nothing from the file was shown or kept.":"Nothing from the file was shown or kept. If it is a build package, run its author's validator; a slicer file may open after you save it again from the slicer."),x("button",{class:"btn primary",type:"button",onclick:()=>{i.hidden=!0,i.classList.remove("error"),this.ctx.hasView()||this.ctx.showEmpty()}},"Close"),s||/^FORMAT_/.test(e[0]?.code)?null:this.reportButton())}reportButton(){return x("button",{class:"btn small",type:"button",onclick:()=>this.showReport()},Dt("copy"),"Copy details")}showReport(){let t=this.ctx.stage()?.renderer.getContext(),e=t?.getExtension("WEBGL_debug_renderer_info"),i=Ep(this.run||{},{build:new URL(import.meta.url).searchParams.get("v"),agent:navigator.userAgent,screen:`${innerWidth} \xD7 ${innerHeight}, density ${+devicePixelRatio.toFixed(2)}`,memory:navigator.deviceMemory,cores:navigator.hardwareConcurrency,gpu:e?String(t.getParameter(e.UNMASKED_RENDERER_WEBGL)).slice(0,120):"",slow:this.ctx.stage()?.heavy}),s=this.dialog("reportDlg","Details to copy");s.append(x("div",{class:"dbody"},x("p",{},"Send this when a file is slow or does not open. The name of the file and what is in it are left out. Nothing is sent from here: you paste it yourself."),x("pre",{class:"report",tabindex:"0"},i),x("div",{class:"dfoot"},x("button",{class:"btn primary",type:"button",onclick:async()=>{try{await navigator.clipboard.writeText(i),s.close(),fe("Details copied.")}catch{let r=document.createRange();r.selectNodeContents(s.querySelector(".report")),getSelection().removeAllRanges(),getSelection().addRange(r),fe("Copying was not allowed: the text is selected, copy it from there.")}}},Dt("copy"),"Copy")))),s.open||s.showModal()}printer(){let t=Yh.get("viewer.printer");return t&&t.bed?{...t,source:"chosen"}:null}sayFit(t=!1){let e=this.card?.fit;e&&(t||!e.easy)&&fe(e.text,{ms:e.easy?4500:9e3})}sayUnit(){let t=this.card?.unit,e=t&&Math.max(...t.size);!t||this.current.unit||e>=3&&e<=3e3||fe(`This model is ${e<3?"only ":""}${Jt(e,e<3?2:0)} mm across. If that looks wrong, change its unit.`,{ms:9e3,action:{label:"Change",run:()=>this.ctx.about()}})}async useUnit(t){this.current.unit=t,this.current.fileId&&Cp(this.current.fileId,t).catch(()=>{}),await this.show(),this.ctx.about(),this.sayFit()}async show(){let t=Sp(this.current.res,{printer:this.printer(),unit:this.current.unit});this.card=t.card,await this.ctx.install(t,this.current)}dialog(t,e){let i=document.getElementById(t);return i||(i=x("dialog",{id:t,class:"panel","aria-labelledby":t+"T"}),document.body.append(i)),i.replaceChildren(x("div",{class:"dhead"},x("h2",{id:t+"T"},e),x("button",{class:"icon-b",type:"button",...ve("Close"),onclick:()=>i.close()},Dt("close")))),i}async showFiles(){let t=this.dialog("filesDlg","My files");t.open||t.showModal();let e=x("div",{class:"dbody"},x("p",{class:"muted"},"Loading\u2026"));t.append(e);let i=[];try{i=await Hl()}catch(o){e.replaceChildren(x("p",{class:"warnc"},o.message));return}let s=await Pp(),r=i.map(o=>{let a=x("li",{class:"frow"}),c=()=>a.replaceChildren(x("div",{class:"fmeta"},x("b",{},o.name),x("span",{class:"muted small"},`${Wl(o.size)} \xB7 ${new Date(o.added).toLocaleString()} \xB7 ${o.kind==="package"?"build package":o.kind}${o.capabilities.length?" ("+o.capabilities.join(", ")+")":""}`)),x("div",{class:"facts"},x("button",{class:"btn small primary",type:"button",onclick:async()=>{t.close();try{await this.open({name:o.name,bytes:await Vl(o.id)},{fileId:o.id})}catch(f){fe(f.message,{kind:"error"})}}},"Open"),x("button",{class:"btn small",type:"button",onclick:()=>l()},"Rename"),x("button",{class:"btn small",type:"button",onclick:()=>h()},"Remove"))),l=()=>{let f=x("input",{type:"text",value:o.name,maxlength:"200","aria-label":"New name"});a.replaceChildren(x("form",{class:"frename",onsubmit:async d=>{d.preventDefault();let u=f.value.trim();u&&(await Ip(o.id,u),o.name=u),c()}},f,x("button",{class:"btn small primary",type:"submit"},"Save"),x("button",{class:"btn small",type:"button",onclick:c},"Keep the name"))),f.focus(),f.select()},h=()=>a.replaceChildren(x("span",{},`Remove ${o.name} from this browser?`),x("div",{class:"facts"},x("button",{class:"btn small primary",type:"button",onclick:async()=>{await qh(o.id),this.showFiles()}},"Remove"),x("button",{class:"btn small",type:"button",onclick:c},"Keep it")));return c(),a});e.replaceChildren(i.length?x("ul",{class:"flist"},r):x("div",{class:"empty"},x("p",{},"No files yet."),x("p",{class:"muted"},"Open a 3D file and it is kept here for next time.")),x("div",{class:"dfoot"},x("button",{class:"btn primary",type:"button",onclick:()=>{t.close(),this.input.click()}},Dt("open"),"Open a file"),this.ctx.builtIn?x("button",{class:"btn",type:"button",onclick:()=>location.reload()},`Back to ${this.ctx.builtIn.title}`):null,x("button",{class:"btn",type:"button",onclick:async()=>fe(await Lp()?"The browser will try to keep these files when space runs low.":"The browser did not promise to keep them: it may clear stored files when space runs low.")},"Keep files when space is low")),x("p",{class:"muted small"},Gl,s?` This site uses ${Wl(s.used)} of the ${Wl(s.quota)} the browser allows it.`:""," The browser may still clear stored files, so keep your originals."))}async pickPrinter(){if(!this.printers)try{this.printers=(await(await fetch("printers.json",{cache:"no-cache"})).json()).printers||[]}catch{this.printers=[]}let t=this.dialog("printerDlg","Which printer?"),e=this.printer(),i=this.current?.res,s=async d=>{Yh.set("viewer.printer",d),t.close(),await this.show(),this.sayFit(!0)},r=x("input",{type:"number",min:"10",max:"2000",step:"1",value:e?.bed?.[0]||"","aria-label":"Bed width in mm"}),o=x("input",{type:"number",min:"10",max:"2000",step:"1",value:e?.bed?.[1]||"","aria-label":"Bed depth in mm"}),a=x("input",{type:"number",min:"10",max:"2000",step:"1",value:e?.bed?.[2]||"","aria-label":"Build height in mm"}),c=x("select",{"aria-label":"Where 0, 0 is"},x("option",{value:"corner"},"Front-left corner"),x("option",{value:"centre"},"Centre of the bed")),l=x("div",{class:"pgroups"}),h=(d,u)=>x("ul",{class:"plist"},d.map(m=>x("li",{},x("button",{class:"btn"+(e?.name===m.name?" primary":""),type:"button",onclick:()=>s(m)},x("span",{},u&&m.name.startsWith(u+" ")?m.name.slice(u.length+1):m.name),x("span",{class:"muted small"},(m.bed_shape==="round"?`${Jt(m.bed[0],0)} round \xD7 ${Jt(m.bed[2],0)}`:m.bed.map(_=>Jt(_,0)).join(" \xD7 "))+" mm"))))),f=d=>{let u=d.toLowerCase().split(/\s+/).filter(Boolean);if(u.length){let _=this.printers.filter(p=>u.every(g=>p.name.toLowerCase().includes(g)));l.replaceChildren(_.length?h(_.slice(0,40)):x("p",{class:"muted"},"Not in the list. Give its size under Another size."));return}let m=new Map;for(let _ of this.printers)m.set(_.brand,[...m.get(_.brand)||[],_]);l.replaceChildren(...[...m].map(([_,p])=>x("details",{open:e&&p.some(g=>g.name===e.name)?"":null},x("summary",{},x("span",{},_),x("span",{class:"muted small"},String(p.length))),h(p,_))))};f(""),t.append(x("div",{class:"dbody"},i?.printer?x("p",{class:"note"},`The file names its printer: ${i.printer.name}. The plates stay laid out for it; the size check uses the printer you pick.`):null,x("input",{type:"search",class:"pfind",placeholder:"Search printers","aria-label":"Search printers",autocomplete:"off",oninput:d=>f(d.target.value)}),x("form",{class:"pcustom",onsubmit:d=>{d.preventDefault();let u=[+r.value,+o.value].concat(a.value?[+a.value]:[]);if(!(u[0]>=10&&u[1]>=10)){fe("Give the bed width and depth in millimetres.",{kind:"error"});return}s({name:`Custom ${u.map(m=>Jt(m,0)).join(" \xD7 ")} mm`,bed:u,bed_shape:"rectangular",origin:c.value})}},x("details",{},x("summary",{},"Another size"),x("div",{class:"prow"},x("label",{},"Width",r),x("label",{},"Depth",o),x("label",{},"Height",a),x("label",{},"Origin",c)),x("button",{class:"btn",type:"submit"},"Use this size"))),x("div",{class:"dfoot"},x("button",{class:"btn",type:"button",onclick:()=>{Yh.set("viewer.printer",null),t.close(),this.show()}},"No printer")),l)),t.open||t.showModal()}renderCard(){let t=this.card,e=ft("#checksView");if(!t)return;let i=(o,a,c="")=>a&&a.length?[x("h2",{},o),x("ul",{class:c},a.map(l=>x("li",{},l)))]:null,s=t.package,r=s?.claims.records.some(o=>o.method==="physical_print_test"&&o.status==="pass");e.replaceChildren(x("div",{class:"wrap"},x("h1",{},"Imported file"),x("p",{class:"lead"},`${t.name}, ${Wl(t.size)}. ${Gl}`),x("div",{class:"card ctl"},x("h3",{},"Printer"),x("p",{},t.printer?`${t.printer.name}: ${t.printer.bed.map(o=>Jt(o,0)).join(" \xD7 ")} mm (${t.printer.source==="slicer-file"?"named in the file":t.printer.source==="chosen"?"chosen":"from the package"})`:"Not known: pick one to see whether the model fits."),t.fit?x("p",{class:t.fit.easy?"okc":"warnc"},t.fit.text):null,t.fit?.lines.length?x("ul",{},t.fit.lines.map(o=>x("li",{},o))):null,x("button",{class:"btn small",type:"button",onclick:()=>this.pickPrinter()},Dt("printer"),t.printer?"Change printer":"Pick a printer")),t.unit?x("div",{class:"card ctl",id:"unitCard"},x("h3",{},"Unit"),x("p",{},`Now ${t.unit.size.map(o=>Jt(o,o<10?2:1)).join(" \xD7 ")} mm. This kind of file does not reliably say its unit, so pick another if the size is wrong.`),x("select",{"aria-label":"Unit of the file",onchange:o=>this.useUnit(o.target.value)},[["mm","Millimetres"],["cm","Centimetres"],["in","Inches"],["m","Metres"]].map(([o,a])=>x("option",{value:o,selected:o===t.unit.now?"":null},a)))):null,i("What was read",t.read),i("What was assumed",t.assumed),i("Warnings",t.warnings,"warnl"),i("Notes",t.notes),t.ignored.length?[x("h2",{},"Ignored (never opened)"),x("p",{class:"muted small"},t.ignored.slice(0,40).join(", ")+(t.ignored.length>40?` and ${t.ignored.length-40} more`:""))]:null,s?[x("h2",{},"Package"),x("dl",{class:"kv"},x("dt",{},"Title"),x("dd",{},s.title),x("dt",{},"Format"),x("dd",{},s.version),x("dt",{},"Made by"),x("dd",{},[s.generator.name,s.generator.version].filter(Boolean).join(" ")),x("dt",{},"Created"),x("dd",{},s.created),x("dt",{},"Licence"),x("dd",{},s.licence||"not stated"),x("dt",{},"Contains"),x("dd",{},s.capabilities.join(", "))),x("div",{class:"card"},x("h3",{},"Integrity fingerprint (not a signature)"),x("p",{class:"mono big"},s.fingerprint.short),x("p",{class:"muted small"},"Compare it with the one the author published beside the download. It shows the file was not damaged; it does not prove who made it."),x("button",{class:"btn small",type:"button",onclick:()=>navigator.clipboard?.writeText(s.fingerprint.full).then(()=>fe("Full SHA-256 copied."),()=>fe("Copying was not allowed by the browser.",{kind:"error"}))},Dt("copy"),"Copy full SHA-256")),x("h2",{},"What the author says was checked"),x("p",{class:"muted small"},"Self-reported by the package author. Not checked by this viewer."),s.claims.records.length?x("div",{class:"tablewrap"},x("table",{},x("thead",{},x("tr",{},x("th",{},"Status"),x("th",{},"Check"),x("th",{},"Summary"))),x("tbody",{},s.claims.records.slice(0,200).map(o=>x("tr",{},x("td",{},x("span",{class:"badge "+(o.status==="pass"?"pass":o.status==="fail"?"fail":"known")},o.status==="not_run"?"not run":o.status)),x("td",{},o.scope,x("div",{class:"muted small"},o.method.replace(/_/g," "))),x("td",{class:"muted small"},o.summary)))))):x("p",{},"No checks recorded."),i("Not verified (says the author)",s.claims.not_verified),r?null:x("p",{class:"note"},"CAD only: no physical print test recorded.")]:null,x("h2",{},"Not checked by this viewer"),x("p",{},"Fit, strength, printability, and whether parts overlap. CAD only: nothing here was printed."),x("h2",{},"Slow, or something wrong?"),x("p",{},this.reportButton())))}};var se=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],ns=(n,t,e=1)=>[n[0]+t[0]*e,n[1]+t[1]*e,n[2]+t[2]*e],ue=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],$n=n=>Math.hypot(n[0],n[1],n[2]),qs=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],bn=n=>{let t=$n(n)||1;return[n[0]/t,n[1]/t,n[2]/t]},$l=n=>Math.cos(n*Math.PI/180),Dp=n=>Math.acos(Math.max(-1,Math.min(1,n)))*180/Math.PI,db=$l(30),oo=$l(.5),fb=$l(1),pb=$l(30),mb=24,gb=12,_b=4e3,Up=2e5,Op=4e3,Zh=.01,xb=8,Np=new WeakMap;function yb(n,t){let e=Np.get(t);if(e)return e;let i=n.length/3,s=new Uint32Array(i+1),r=new Uint32Array(t.length);for(let a=0;a<t.length;a++)s[t[a]+1]++;for(let a=0;a<i;a++)s[a+1]+=s[a];let o=s.slice(0,i);for(let a=0;a<t.length;a++)r[o[t[a]]++]=a/3|0;return e={start:s,list:r},Np.set(t,e),e}var jh=class{constructor(t,e,i){this.pos=t,this.idx=e,this.m=i,this.t=yb(t,e),this.pts=new Map,this.nrm=new Map}point(t){let e=this.pts.get(t);if(!e){let i=this.pos[t*3],s=this.pos[t*3+1],r=this.pos[t*3+2],o=this.m;e=[o[0]*i+o[4]*s+o[8]*r+o[12],o[1]*i+o[5]*s+o[9]*r+o[13],o[2]*i+o[6]*s+o[10]*r+o[14]],this.pts.set(t,e)}return e}tri(t){return[this.idx[t*3],this.idx[t*3+1],this.idx[t*3+2]]}normal(t){let e=this.nrm.get(t);if(!e){let[i,s,r]=this.tri(t).map(o=>this.point(o));e=bn(qs(se(s,i),se(r,i))),this.nrm.set(t,e)}return e}has(t,e){let i=t*3;return this.idx[i]===e||this.idx[i+1]===e||this.idx[i+2]===e}across(t,e,i){let{start:s,list:r}=this.t;for(let o=s[e];o<s[e+1];o++)if(r[o]!==t&&this.has(r[o],i))return r[o];return-1}sharp(t,e){return e<0||ue(this.normal(t),this.normal(e))<db}sharpFrom(t){let{start:e,list:i}=this.t,s=new Set;for(let r=e[t];r<e[t+1];r++)for(let o of this.tri(i[r]))o!==t&&!s.has(o)&&this.sharp(i[r],this.across(i[r],t,o))&&s.add(o);return[...s]}},vb=(n,t,e)=>{let i=e[0]-t[0],s=e[1]-t[1],r=i*i+s*s,o=r?Math.max(0,Math.min(1,((n[0]-t[0])*i+(n[1]-t[1])*s)/r)):0;return Math.hypot(n[0]-t[0]-o*i,n[1]-t[1]-o*s)},bb=(n,t,e)=>(t[0]-n[0])*(e[1]-n[1])-(t[1]-n[1])*(e[0]-n[0]);function Fp(n,t,e){let i=[t,e],s=new Set(i);for(let r=t,o=e;i.length<Op;){let a=bn(se(n.point(o),n.point(r))),c=-1,l=-.5;for(let h of n.sharpFrom(o))if(h!==r){let f=ue(a,bn(se(n.point(h),n.point(o))));f>l&&(l=f,c=h)}if(c<0)return null;if(c===t)return i;if(s.has(c))return null;i.push(c),s.add(c),r=o,o=c}return null}function Bp(n){if(n.length<xb)return null;let t=[0,0,0],e=[0,0,0];for(let L of n)for(let I=0;I<3;I++)t[I]+=L[I]/n.length;for(let L=0;L<n.length;L++){let I=qs(se(n[L],t),se(n[(L+1)%n.length],t));for(let U=0;U<3;U++)e[U]+=I[U]}let i=bn(e),s=bn(qs(Math.abs(i[0])<.9?[1,0,0]:[0,1,0],i)),r=qs(i,s),o=0,a=0,c=0,l=0,h=0,f=0,d=0,u=0,m=n.map(L=>{let I=se(L,t);return[ue(I,s),ue(I,r),ue(I,i)]}),_=m.length;for(let[L,I]of m){let U=L*L+I*I;o+=L*L,a+=L*I,c+=I*I,l+=L,h+=I,f+=U,d+=L*U,u+=I*U}let p=o-l*l/_,g=a-l*h/_,y=c-h*h/_,T=(d-l*f/_)/2,S=(u-h*f/_)/2,E=p*y-g*g;if(!(Math.abs(E)>1e-12*(p+y)**2))return null;let A=(T*y-S*g)/E,v=(p*S-g*T)/E,w=Math.sqrt(Math.max(0,(f-2*A*l-2*v*h)/_+A*A+v*v));return!(w>0)||m.some(([L,I,U])=>Math.abs(Math.hypot(L-A,I-v)-w)>Zh*w||Math.abs(U)>Zh*w)?null:{center:ns(ns(t,s,A),r,v),normal:i,r:w}}function Mb(n,t,e,i){let s=[],r=new Set,o=new Set(t),a=new Set,{start:c,list:l}=n.t;for(let d=0;d<t.length;d++)for(let u=c[t[d]];u<c[t[d]+1];u++){let m=l[u];n.has(m,t[(d+1)%t.length])&&Math.abs(ue(n.normal(m),e.normal))<.7&&!r.has(m)&&(r.add(m),s.push(m))}let h=null,f=$n(se(e.center,i))-.005;for(let d=0;d<s.length&&d<Up/10;d++){let u=n.tri(s[d]);for(let m=0;m<3;m++){let _=u[m],p=u[(m+1)%3],g=n.across(s[d],_,p);if(!n.sharp(s[d],g)){r.has(g)||(r.add(g),s.push(g));continue}if(o.has(_)&&o.has(p)||a.has(_))continue;let y=Fp(n,_,p),T=y&&Bp(y.map(S=>n.point(S)));for(let S of y||[_])a.add(S);T&&Math.abs(ue(T.normal,e.normal))>oo&&Math.abs(T.r-e.r)<Zh*e.r&&$n(se(T.center,i))<f&&(f=$n(se(T.center,i)),h={ring:y,circle:T})}}return h}function Sb(n,t){let e=n.normal(t),i=new Set([t]),s=[t],r=[];for(let l=0;l<s.length;l++){let h=s[l],f=n.tri(h);for(let d=0;d<3;d++){let u=f[d],m=f[(d+1)%3],_=n.across(h,u,m);if(!(_>=0&&i.has(_)))if(_>=0&&ue(e,n.normal(_))>=oo){if(i.size>=Up)return null;i.add(_),s.push(_)}else r.push([u,m,h,_])}}let o=0,a=0,c=r.map(([l])=>n.point(l));for(let[l,h,f,d]of r){let u=n.point(l),m=se(n.point(h),u),_=$n(m);if(o+=_,n.sharp(f,d)){a+=_;continue}let p=bn(qs(e,m)),g=n.tri(d).find(S=>S!==l&&S!==h),y=1/0,T=-1/0;for(let S of c){let E=ue(se(S,u),p);E<y&&(y=E),E>T&&(T=E)}$n(qs(m,se(n.point(g),u)))/(_||1)<.5*(T-y)&&(a+=_)}return a>=.8*o?{normal:e}:null}function wb(n,t,e){let i=(s,r)=>{let o=bn(se(n.point(r),n.point(s)));for(let a=0,c=s;a<Op;a++){let l=n.sharpFrom(r).find(h=>h!==c&&ue(o,bn(se(n.point(h),n.point(r))))>fb);if(l===void 0)break;c=r,r=l}return r};return[n.point(i(e,t)),n.point(i(t,e))]}function Eb(n,t,e){let i=se(t,n),s=se(n,e.origin),r=ue(i,i),o=ue(i,e.dir),a=r-o*o,c=a>1e-12*r?(o*ue(s,e.dir)-ue(s,i))/a:0;return ns(n,i,Math.max(0,Math.min(1,c)))}function kp(n,t){let e=new jh(n.positions,n.index,n.matrix),i=t.reach??mb,s=t.tap,r=new Map,o=_=>{let p=r.get(_);return p===void 0&&(p=t.project(e.point(_)),r.set(_,p)),p},a=_=>{let[p,g,y]=e.tri(_).map(o);return p&&g&&y?Math.sign(bb(p,g,y)):0},c=a(n.triangle),l=new Set([n.triangle]),h=[n.triangle],f=null,d=1/0,u=new Map;for(let _=0;_<h.length&&_<_b;_++){let p=h[_],g=e.tri(p);for(let y=0;y<3;y++){let T=g[y],S=g[(y+1)%3],E=o(T),A=o(S);if(!E||!A)continue;let v=vb(s,E,A);if(v>i)continue;let w=e.across(p,T,S);if(e.sharp(p,w)){v<d&&(d=v,f=[T,S]);for(let[L,I]of[[T,E],[S,A]]){let U=Math.hypot(s[0]-I[0],s[1]-I[1]);U<=i&&u.set(L,U)}}w>=0&&!l.has(w)&&a(w)===c&&(l.add(w),h.push(w))}}if(f){let _=Fp(e,f[0],f[1]),p=_&&Bp(_.map(E=>e.point(E)));if(p){let E=0;for(let w=0;w<_.length;w++){let L=_[w],I=_[(w+1)%_.length],{start:U,list:B}=e.t,X=bn(se(e.point(L),p.center));for(let D=U[L];D<U[L+1];D++)if(e.has(B[D],I)){let G=e.normal(B[D]);Math.abs(ue(G,p.normal))<.7&&(E+=ue(G,X))}}let A=Math.abs(E)<_.length*.2?"circle":E<0?"hole":"round",v=A==="hole"&&Mb(e,_,p,t.ray.origin);return v&&(_=v.ring,p=v.circle),{kind:"circle",form:A,point:p.center,normal:p.normal,r:p.r,sides:_.length,ring:_.map(w=>e.point(w))}}let g=null,y=1/0;for(let[E,A]of u)if(A<y){let v=e.sharpFrom(E);(v.length!==2||ue(bn(se(e.point(E),e.point(v[0]))),bn(se(e.point(v[1]),e.point(E))))<pb)&&(y=A,g=E)}if(g!=null)return{kind:"corner",point:e.point(g)};let[T,S]=d<=Math.min(i,gb)?wb(e,f[0],f[1]):[];if(T)return{kind:"edge",point:Eb(e.point(f[0]),e.point(f[1]),t.ray),a:T,b:S,dir:bn(se(S,T)),length:$n(se(S,T))}}let m=Sb(e,n.triangle);return m?{kind:"face",point:n.point,normal:m.normal}:{kind:"point",point:n.point}}var ao=n=>`${Math.abs(n)<.005?"0.00":n.toFixed(2)}\xA0mm`,Tb={hole:"Hole",round:"Round edge",circle:"Circle"},Ab={corner:"corner",edge:"edge",face:"face",point:"point"},ro=n=>n.kind==="circle"?n.form==="hole"?"hole centre":"centre of the circle":Ab[n.kind];function Jh(n){if(n.kind==="circle"){let t=2*n.r*Math.cos(Math.PI/n.sides);return{text:`${Tb[n.form]}, ${ao(2*n.r)} across`,note:n.sides<24&&n.sides%2===0?`Drawn with ${n.sides} straight sides: ${ao(t)} between flats.`:""}}return n.kind==="edge"?{text:`Edge, ${ao(n.length)} long`,note:""}:{text:{corner:"Corner",face:"Flat face"}[n.kind]||"Point",note:""}}function Kh(n,t){let e=r=>({value:$n(se(t.point,n.point)),from:n.point,to:t.point,what:r}),i=null;if(n.kind==="face"&&t.kind==="face"){if(Math.abs(ue(n.normal,t.normal))<oo)return{angle:Dp(ue(n.normal,t.normal)),text:`${(180-Dp(ue(n.normal,t.normal))).toFixed(1)}\xB0`,note:"Angle between the two faces.",from:n.point,to:t.point};let o=ue(se(t.point,n.point),n.normal);Math.abs(o)>.005&&(i={value:Math.abs(o),from:n.point,to:ns(n.point,n.normal,o),what:"Between the two faces, straight across."})}else if(n.kind==="face"||t.kind==="face"){let[r,o]=n.kind==="face"?[n,t]:[t,n],a=ue(se(o.point,r.point),r.normal);Math.abs(a)>.005&&(i={value:Math.abs(a),from:o.point,to:ns(o.point,r.normal,-a),what:`From the ${ro(o)} straight to the face.`})}else if(n.kind==="edge"||t.kind==="edge"){let[r,o]=n.kind==="edge"?[n,t]:[t,n];if(o.kind!=="edge"||Math.abs(ue(r.dir,o.dir))>=oo){let a=ue(se(o.point,r.a),r.dir),c=ns(r.a,r.dir,a),l=$n(se(o.point,c));l>.005&&a>=-1e-6&&a<=r.length+1e-6&&(i={value:l,from:o.point,to:c,what:o.kind==="edge"?"Between the two edges, straight across.":`From the ${ro(o)} straight to the edge.`})}}if(!i&&n.kind==="circle"&&t.kind==="circle"&&Math.abs(ue(n.normal,t.normal))>oo){let r=ue(se(t.point,n.point),n.normal),o=ns(t.point,n.normal,-r),a=$n(se(o,n.point));Math.abs(r)>.005&&a>.005&&(i={value:a,from:n.point,to:o,what:`Between the two centres, seen along the holes. They end ${ao(Math.abs(r))} apart in depth.`})}i||(i=e(n.kind==="circle"&&t.kind==="circle"?"Between the two centres.":n.kind===t.kind?`Between the two ${ro(n)}s.`:`From the ${ro(n)} to the ${ro(t)}.`));let s=se(i.to,i.from).map(r=>Math.abs(r));return{...i,text:ao(i.value),note:i.what,axes:["X","Y","Z"].map((r,o)=>`${r} ${s[o].toFixed(2)}`)}}var Cb=5,zp=112,Rb="http://www.w3.org/2000/svg",Ys=(n,t)=>{let e=document.createElementNS(Rb,n);for(let[i,s]of Object.entries(t))e.setAttribute(i,s);return e},Qh=ss()?"Tap":"Click",ql=class{constructor(t){this.ctx=t,this.on=!1,this.list=[],this.first=null,this.layer=x("div",{id:"measure",hidden:!0}),this.lines=Ys("svg",{"aria-hidden":"true"}),this.layer.append(this.lines),this.panel=x("div",{id:"mpanel",role:"region","aria-label":"Measure",hidden:!0}),ft("#stageWrap").append(this.layer,this.panel)}toggle(t=!this.on){t!==this.on&&(this.on=t,t?this.ctx.before():this.reset(),document.body.classList.toggle("measuring",t),this.layer.hidden=this.panel.hidden=!t,this.show(),this.ctx.changed())}reset(){this.list=[],this.first=null,this.ctx.stage.lens=null,this.lensEl?.remove(),this.lensEl=null,this.rebuild()}clear(){this.reset(),this.show()}back(){this.first?(this.first=null,this.rebuild(),this.show()):this.list.length?this.clear():this.toggle(!1)}at(t,e,i=!0){let s=this.ctx.stage,r=s.host.getBoundingClientRect(),o=this.ctx.view(),a=(f,d)=>{let u=o?.pickPoint({x:f/r.width*2-1,y:1-d/r.height*2});return u&&{hit:u,s:kp(u,{project:m=>s.project(m),tap:[t-r.left,e-r.top],ray:s.ray(t-r.left,e-r.top)})}},c=performance.now(),l=a(t-r.left,e-r.top),h=Math.min(8,Math.floor(150/(performance.now()-c+.1)));if(i&&(!l||l.s.kind==="point"||l.s.kind==="face"))for(let f=0;f<h;f++){let d=[0,4,2,6,1,5,3,7][f]*Math.PI/4,u=a(t-r.left+16*Math.cos(d),e-r.top+16*Math.sin(d));if(u&&(!l||u.hit.distance<l.hit.distance-.5)&&u.s.kind==="circle"){l=u;break}}return l&&{...l.s,plate:l.hit.plate}}tap(t,e){let i=this.at(t,e);if(!i){this.show(`Nothing there: ${Qh.toLowerCase()} on the model.`);return}if(this.key=this.ctx.view().poseKey,!this.first)this.first=i;else{if(Math.hypot(...i.point.map((s,r)=>s-this.first.point[r]))<1e-6)return;if(i.plate!==this.first.plate){this.first=i,this.rebuild(),this.show("Those are on two plates: measure on one plate.");return}this.list.push({a:this.first,b:i,res:Kh(this.first,i)}),this.list=this.list.slice(-Cb),this.first=null}this.rebuild(),this.show()}hover(t,e){let i=this.at(t,e,!1);return i&&i.kind!=="point"?Jh(i).text:null}show(t=""){if(!this.on){this.panel.replaceChildren();return}let e=this.list[this.list.length-1],i=this.first&&Jh(this.first),s=i?i.text:e?e.res.text:`${Qh} two points`,r=t||(i?[i.note,`${Qh} a second point.`].filter(Boolean).join(" "):e?e.res.note:"Corners, edges and round holes are found for you."),o=x("div",{class:"msay",role:"status"},x("b",{},s),x("span",{class:t?"warnc":"muted"},r),!i&&!t&&e?.res.axes?x("span",{class:"maxes"},e.res.axes.map(a=>x("span",{},a))):null);this.panel.replaceChildren(o,x("div",{class:"mbtns"},this.first||this.list.length?x("button",{class:"btn small",type:"button",onclick:()=>this.clear()},"Clear"):null,x("button",{class:"icon-b",type:"button",...ve("Stop measuring","Esc"),onclick:()=>this.toggle(!1)},Dt("close"))))}rebuild(){for(let e of[...this.layer.children])e!==this.lines&&e!==this.lensEl&&e.remove();this.lines.replaceChildren(),this.marks=[];let t=[...this.list.flatMap(e=>[[e,"a"],[e,"b"]]),...this.first?[[this,"first"]]:[]];for(let[e,i]of t){let s=x("div",{class:"mpoint","data-kind":e[i].kind});this.layer.append(s),this.bindDrag(s,e,i);let r=e[i].ring?Ys("path",{class:"mring"}):e[i].kind==="edge"?Ys("path",{class:"mring"}):null;r&&this.lines.append(r),this.marks.push({e:s,m:e,k:i,ring:r})}for(let e of this.list)e.line=Ys("path",{class:"mline"}),this.lines.append(e.line),e.label=x("div",{class:"mlabel"},e.res.text),this.layer.append(e.label);this.ctx.stage.request()}draw(){if(!this.on)return;if((this.first||this.list.length)&&this.key!==this.ctx.view()?.poseKey){this.clear();return}let t=this.ctx.stage,e=a=>t.project(a),i=(a,c)=>{a.style.visibility=c?"":"hidden",c&&(a.style.transform=`translate(${c[0].toFixed(1)}px, ${c[1].toFixed(1)}px)`)},s=(a,c)=>{let l=a.map(e);return l.every(Boolean)?"M"+l.map(h=>`${h[0].toFixed(1)} ${h[1].toFixed(1)}`).join("L")+(c?"Z":""):""};for(let{e:a,m:c,k:l,ring:h}of this.marks||[])i(a,e(c[l].point)),h&&h.setAttribute("d",c[l].ring?s(c[l].ring,!0):s([c[l].a,c[l].b]));let r=t.host.clientWidth,o=t.host.clientHeight;for(let a of this.list){let c=e(a.res.from),l=e(a.res.to),h=e(a.a.point),f=e(a.b.point),d=(_,p)=>_&&p&&Math.hypot(_[0]-p[0],_[1]-p[1])>2?`M${_[0].toFixed(1)} ${_[1].toFixed(1)}L${p[0].toFixed(1)} ${p[1].toFixed(1)}`:"";a.line.setAttribute("d",c&&l?`M${c[0].toFixed(1)} ${c[1].toFixed(1)}L${l[0].toFixed(1)} ${l[1].toFixed(1)}`:""),a.tail||(a.tail=Ys("path",{class:"mtail"})),a.tail.isConnected||this.lines.append(a.tail);let u=[h,f].filter(Boolean),m=u.filter(_=>c&&l&&Math.min(Math.hypot(_[0]-c[0],_[1]-c[1]),Math.hypot(_[0]-l[0],_[1]-l[1]))>2);a.tail.setAttribute("d",m.map(_=>d(_,l)).join("")),i(a.label,c&&l?[Math.max(40,Math.min(r-40,(c[0]+l[0])/2)),Math.max(16,Math.min(o-16,(c[1]+l[1])/2))]:null)}}bindDrag(t,e,i){let s=null,r=null,o=0,a=!1,c=0,l=0,h=()=>{if(o=0,!r)return;let d=this.at(...r);if(d&&d.plate===e[i].plate){e[i]=d,e!==this&&(e.res=Kh(e.a,e.b),e.label.textContent=e.res.text);let u=this.marks.find(_=>_.e===t),m=d.ring||d.kind==="edge";m&&!u.ring?(u.ring=Ys("path",{class:"mring"}),this.lines.append(u.ring)):!m&&u.ring&&(u.ring.remove(),u.ring=null),this.show()}this.ctx.stage.request()};t.addEventListener("pointerdown",d=>{d.preventDefault(),d.stopPropagation(),s=d.pointerId,t.setPointerCapture(s),a=!1,c=d.clientX,l=d.clientY}),t.addEventListener("pointermove",d=>{d.pointerId!==s||!a&&Math.hypot(d.clientX-c,d.clientY-l)<5||(a=!0,r=[d.clientX,d.clientY],d.pointerType!=="mouse"&&this.lens(d.clientX,d.clientY),o||(o=requestAnimationFrame(h)))});let f=d=>{d.pointerId===s&&(s=null,this.lens(null),!a&&d.type==="pointerup"&&this.tap(d.clientX,d.clientY))};t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f)}lens(t,e){let i=this.ctx.stage;if(t==null){i.lens=null,this.lensEl?.remove(),this.lensEl=null,i.request();return}let s=i.host.getBoundingClientRect(),r=t-s.left>s.width/2?8:s.width-zp-8;this.lensEl||(this.lensEl=x("div",{class:"mlens","aria-hidden":"true"}),this.layer.append(this.lensEl)),this.lensEl.style.transform=`translate(${r}px, 8px)`,i.lens={x:t-s.left,y:e-s.top,left:r,top:8,size:zp,zoom:3}}paint(t,e){if(!this.on)return;let i=getComputedStyle(this.panel),s=i.color,r=i.backgroundColor,o=a=>this.ctx.stage.project(a)?.map(c=>c*e);t.strokeStyle=s,t.lineWidth=2*e,t.font=`500 ${13*e}px ${i.fontFamily}`,t.textAlign="center",t.textBaseline="middle";for(let a of this.list){let c=o(a.res.from),l=o(a.res.to);if(!c||!l)continue;t.beginPath(),t.moveTo(...c),t.lineTo(...l),t.stroke();let h=(c[0]+l[0])/2,f=(c[1]+l[1])/2,d=t.measureText(a.res.text).width+12*e;t.fillStyle=r,t.fillRect(h-d/2,f-11*e,d,22*e),t.fillStyle=s,t.fillText(a.res.text,h,f)}}};var R={stage:null,index:null,base:"",mode:null,view:null,data:{},asmUI:null,plUI:null,playing:!1,printing:!1,speed:1,selInst:null,pkg:null,plate:"all",options:{},mem:null,builtIn:null,impUI:null,t0:performance.now(),marks:{}},$t=n=>n==="assembly"||n==="disassembly",nu=n=>{n in R.marks||(R.marks[n]=Math.round(performance.now()-R.t0))},Zl=new URLSearchParams(location.search).has("embed");async function Ib(){document.body.classList.toggle("embed",Zl),R.stage=new bl(ft("#stage")),R.impUI=new Xl({install:Nb,opened:Pb,hasView:()=>!!R.view,showEmpty:tu,about:()=>Ni("checks"),stage:()=>R.stage,get builtIn(){return R.builtIn}}),R.impUI.mount(),Al(),Li("Loading\u2026");let n=new URLSearchParams(location.search),t=n.get("file"),e=n.get("sample");if(e){Yl();let s=(await $p()).find(r=>r.id===e);s?await iu(s):tu(),Zl&&R.mem&&(R.stage.showcase(),window.parent!==window&&Lb());return}if(t){Yl();try{let r=(await Hl()).find(a=>a.id===t);if(!r)throw new Error("Saved file not found in this browser.");let o=await Vl(t);await R.impUI.open({name:r.name,bytes:o},{fileId:t,fresh:n.has("new")});return}catch(s){Li(`Could not open saved file: ${s.message}`,{error:!0,retry:()=>{location.href=ft("#btnHome").href}});return}}let i=await Eu();if(!i){tu(),Yl();return}R.builtIn={title:i.idx.title},R.base=i.base,R.index=i.idx,xu(i.idx.build),document.title=i.idx.title+": assembly viewer",ft("#title").textContent=i.idx.title,ft("#subtitle").textContent=i.idx.printer?`for ${i.idx.printer.replace(/_/g," ").toUpperCase()}`:"",nu("index"),Zp(i.idx),Yl(),qp(),window.addEventListener("hashchange",()=>{!R.mem&&location.hash.slice(1)!==R.lastHash&&Gp()}),await Gp(!0)}function Pb(n){!R.builtIn&&!Zl&&history.replaceState(null,"",location.pathname+(n?"?"+n:"")+location.hash)}function Lb(){let n=R.stage,t=[...ne().asm.objs.values()].map(o=>o.mesh),e=t[0].position.clone(),i=Math.max(1,Math.ceil(t.reduce((o,a)=>o+a.geometry.attributes.position.count,0)/3e3)),s=[];n.scene.traverse(o=>{o.type==="GridHelper"&&s.push(o)});let r=o=>{let a=1,c=1,l=0,h=0;n.camera.updateMatrixWorld();for(let f of t){let d=f.geometry.attributes.position;for(let u=0;u<d.count;u+=i){e.fromBufferAttribute(d,u).applyMatrix4(f.matrixWorld).project(n.camera);let m=(e.x+1)/2,_=(1-e.y)/2;a=Math.min(a,m),l=Math.max(l,m),c=Math.min(c,_),h=Math.max(h,_)}}window.parent.postMessage({vywr:o?"ready":"at",at:[a,c,l,h]},location.origin)};window.addEventListener("message",o=>{if(o.source!==window.parent||o.origin!==location.origin||!Array.isArray(o.data?.turn))return;let[a,c]=o.data.turn.map(Number);if(!(!Number.isFinite(a)||!Number.isFinite(c))){n.turn(a,c);for(let l of s)l.visible=n.view().el>0;r()}}),new ResizeObserver(()=>requestAnimationFrame(()=>r())).observe(ft("#stage")),requestAnimationFrame(()=>r(!0))}async function $p(){try{let n=await fetch("samples/samples.json",{cache:"no-cache"});return n.ok?(await n.json()).samples:[]}catch{return[]}}async function iu(n){try{let t=await fetch(`samples/${n.id}.3mf`);if(!t.ok)throw new Error(`HTTP ${t.status}`);await R.impUI.open({name:n.title,bytes:await t.blob()},{keep:!1,link:"sample="+n.id})}catch(t){Li(`${n.title} did not load: ${t.message}`,{error:!0,retry:()=>iu(n)})}}function tu(){document.body.dataset.view="empty",ft("#title").textContent="Viewer";let n=ft("#loading");n.hidden=!1,n.classList.remove("error");let t=x("div",{class:"tries",hidden:!0},x("p",{class:"muted small"},"No file at hand? Try one of these."));$p().then(e=>{e.length&&(t.append(x("div",{class:"shapes"},e.map(i=>x("button",{class:"btn",type:"button",onclick:()=>iu(i)},x("img",{src:`samples/${i.id}.webp`,alt:"",width:"640",height:"480"}),x("span",{},i.title))))),t.hidden=!1)}),n.replaceChildren(x("div",{class:"empty dropzone"},x("h1",{},ss()?"Open a 3D file":"Drop a 3D file here"),x("p",{},"3MF, STL, STEP, IGES, OBJ, PLY, GLB, AMF, FreeCAD and more, or a zip of them"),x("button",{class:"btn primary",type:"button",onclick:()=>ft("#btnOpen").click()},"Choose a file"),x("p",{class:"muted small"},"The file is read on this device. Nothing is uploaded."),t))}var Hp=!1;function qp(){if(Hp)return;Hp=!0,R.stage.onFrame=Bb,R.measure=new ql({stage:R.stage,view:()=>$t(R.view)?ne()?.asm:R.view==="plates"?ne()?.plv:null,before:()=>{R.playing=R.printing=!1,di("play",!1),ui(),eo(!1);let t=ne()?.asm;$t(R.view)&&t&&(t.select(R.selInst=null),t.opts.explode>0&&(t.setOption("explode",0),fe("Explode is off while you measure.")),R.asmUI.update(!0))},changed:()=>$t(R.view)?R.asmUI?.syncTools():R.plUI?.tools?.sync()}),R.stage.onRender=()=>{kb(),R.measure.draw(),np(R.stage.view())},ep(Yp),Kf(),R.stage.onUserCamera=()=>{let t=ne()?.asm;t&&t.autoCam&&$t(R.view)&&(t.autoCam=!1,R.asmUI?.syncTools())},Zl||(zb(),ss()&&Db());let n=0;new ResizeObserver(()=>{clearTimeout(n),n=setTimeout(()=>{let t=ne()?.asm;t?.tl&&(t.refreshCams(),$t(R.view)&&t.autoCam&&t.applyCamera())},120)}).observe(ft("#stage")),window.addEventListener("keydown",Hb)}function Yp(n,t){let e=ne()?.asm;$t(R.view)&&e&&(e.autoCam=!1,R.asmUI?.syncTools(),R.mem&&e.fit({az:n,el:t}))||R.stage.setView({...R.stage.view(),az:n,el:t},.45)}function Db(){try{if(localStorage.getItem("viewer.hinted"))return;localStorage.setItem("viewer.hinted","1")}catch{return}fe("Drag to turn, pinch to zoom.",{ms:4e3})}function Zp(n){let t=Object.keys(n.modes);ft("#modeSeg").replaceChildren(...t.map(i=>x("button",{"data-mode":i,role:"radio","aria-checked":"false",title:n.modes[i].label,onclick:()=>Zs(i,R.view)},n.modes[i].short||n.modes[i].label))),ft("#variant").hidden=t.length<2}var Vp=!1;function Yl(){if(!Vp){Vp=!0;for(let n of xn("button[data-view]"))n.addEventListener("click",()=>Ni(n.dataset.view));ft("#btnHelp").addEventListener("click",()=>ft("#help").showModal()),ft("#btnSteps").addEventListener("click",()=>Xn(!document.body.classList.contains("drawer-open"))),ft("#scrim").addEventListener("click",()=>Xn(!1))}}async function Nb(n,t){R.measure?.toggle(!1);for(let s of Object.values(R.data))s.asm?.setActive(!1),s.plv?.setActive(!1),s.asm?.dispose(),s.plv?.dispose();Mu(),Xf(),R.stage.resetSpeed(),R.asmUI=null,qp(),R.data={},R.mode=null,R.view=null,R.selInst=null,R.options={},R.pkg=null,R.plate="all",R.mem=n,R.index=n.index,R.base="mem",Su(n.meshes,"mem/mem/plates.vpk.gz"),document.title=`${n.index.title}: opened file`,ft("#title").textContent=n.index.title;let e=R.impUI.printer()||n.card.printer;ft("#subtitle").replaceChildren(x("button",{class:"linkb",type:"button",...ve(e?"Change the printer":"Pick a printer to check the bed fit"),onclick:()=>R.impUI.pickPrinter()},e?`for ${e.name}`:"printer not known: pick one")),Zp(n.index);let i=(s,r)=>xn(`button[data-view=${s}]`).forEach(o=>{let a=o.querySelector("span");(a||o).textContent=r});i("assembly",n.man?.model?"Model":"Assembly"),i("checks","File"),xn("button[data-view=plates]").forEach(s=>{s.hidden=!n.plates.packages.length||!n.plates.bed[0]&&n.plates.packages[0].plates.length<2}),document.body.classList.toggle("model",!!n.man?.model),document.body.classList.toggle("lone",!!n.man?.model&&(n.plates.packages[0]?.plates.length??0)<2&&(!e||e.source==="chosen")),ft("#loading").hidden=!0,await Zs("A",n.man?"assembly":"checks",{first:!1}),n.card.warnings.length&&fe(`${n.card.warnings.length} warning${n.card.warnings.length>1?"s":""} about this file: see the File tab.`,{action:{label:"Show",run:()=>Ni("checks")}})}var ne=()=>R.data[R.mode];async function Gp(n){let t=new URLSearchParams(location.hash.slice(1)),e=Object.keys(R.index.modes),i=e.includes(t.get("m"))?t.get("m"):R.mode||e[0],s=["assembly","disassembly","plates","checks"].includes(t.get("v"))?t.get("v"):R.view||"assembly";R.pkg=t.get("pk")||R.pkg;let r={};for(let a of(t.get("o")||"").split(",")){let c=/^([a-z][a-z0-9_]*)\.([01])$/.exec(a);c&&(r[c[1]]=c[2]==="1")}let o=JSON.stringify(r)!==JSON.stringify(R.options);R.options=r,o&&ne()?.asm?.tl&&ne().asm.setOption("options",R.options),R.plate=t.get("pl")?t.get("pl")==="all"?"all":+t.get("pl")||"all":R.plate,await Zs(i,s,{step:t.get("s"),first:n}),Ub(t)}function Ub(n){let t=ne()?.asm;if(!t||!$t(R.view))return;(n.has("hide")||n.has("fade"))&&t.restoreVis(n);for(let[i,s]of[["xr","xray"],["gh","ghost"],["ed","edges"]])n.has(i)&&t.setOption(s,n.get(i)==="1");let e=(n.get("cam")||"").split(",").map(Number);e.length===6&&e.every(Number.isFinite)&&(t.autoCam=!1,R.stage.setView({az:e[0],el:e[1],dist:e[2],target:e.slice(3)},0),R.asmUI?.syncTools())}var eu=n=>`viewer.vis.${R.index.project}.${n}`;function jp(n,t){try{let e=t.vis.serialize();e?sessionStorage.setItem(eu(n),e):sessionStorage.removeItem(eu(n))}catch{}}async function Jp(n){if(R.data[n]?.ready)return R.data[n];R.data[n]||(R.data[n]={});let t=R.data[n];t.ready=t.ready||(async()=>{let e=R.base+"/"+R.index.modes[n].dir,i=R.index.modes[n],[s,r]=R.mem?[R.mem.man,R.mem.plates]:await Promise.all([i.manifest?Js(R.base+"/"+i.manifest):null,Js(R.base+"/"+i.plates)]);if(!r||i.manifest&&!s)throw new Error(`the data for ${i.label} is missing (run tools/build_viewer.py)`);if(t.man=s,t.plates=r,t.dir=e,s){t.asm=new wl(R.stage,s,e),t.asm.opts.options=R.options;try{let a=sessionStorage.getItem(eu(n));a&&t.asm.vis.restore(a,s.instances.map(c=>c.id))}catch{}t.asm.onVis=()=>{jp(n,t.asm),R.mode===n&&ne()?.asm===t.asm&&$t(R.view)&&R.asmUI?.visChanged()};let o=t.asm.load((a,c)=>{R.mode===n&&no(a/c,`Loading parts ${a} / ${c}`)});t.first=o.first,t.all=o.all,t.all.then(()=>{R.mode===n&&no(null),nu("all_"+n)}).catch(a=>Ob(a,n))}return t.plv=new El(R.stage,r,s,e),t})();try{return await t.ready}catch(e){throw delete R.data[n],e}}function Ob(n,t){console.error(n),fe(`Some parts did not load: ${n.message}`,{kind:"error",action:{label:"Try again",run:()=>{delete R.data[t],R.mode=null,Zs(t,R.view)}}})}async function Zs(n,t=R.view||"assembly",{step:e=null,first:i=!1}={}){if(R.mode!==n){R.playing=R.printing=!1,!R.data[n]?.man&&!R.data[n]?.plates&&Li(`Loading ${R.index.modes[n].label}\u2026`);let r;try{r=await Jp(n)}catch(c){Li(`Could not load ${R.index.modes[n].label}: ${c.message}`,{error:!0,retry:()=>Zs(n,t,{step:e})});return}let o=ne();o?.asm?.vis.any&&(o.asm.vis.reset(),jp(R.mode,o.asm),fe(`Hidden and faded parts were reset for ${R.index.modes[n].label}.`));let a=o?.asm&&$t(R.view)?o.asm.step?.id:null;o&&(o.asm?.setActive(!1),o.plv?.setActive(!1)),R.mode=n,xn("#modeSeg button").forEach(c=>c.setAttribute("aria-checked",String(c.dataset.mode===n))),R.view=null,xn("button[data-view=disassembly]").forEach(c=>{c.hidden=!r.man?.disassembly}),e=e||a,r.asm&&(r.asm.opts={...r.asm.opts,...o?.asm?{xray:o.asm.opts.xray,ghost:o.asm.opts.ghost,edges:o.asm.opts.edges,vars:o.asm.opts.vars}:{}},r.asm.opts.options!==R.options&&r.asm.tl?r.asm.setOption("options",R.options):r.asm.opts.options=R.options,await(r.first||Promise.resolve()),nu("first_step")),Li(null),i&&setTimeout(Fb,1500)}if(t==="disassembly"&&!ne().man?.disassembly&&(t="assembly"),!ne().man&&t!=="plates"&&t!=="checks"&&(t="plates"),t==="plates"&&!ne().plates.packages.length&&(t=ne().man?"assembly":"checks"),await Ni(t,!0),e&&$t(R.view)){let r=ne().asm,o=r.tl.steps.findIndex(a=>a.id===e);o>=0&&(r.seekStep(o),r.applyCamera(),R.asmUI.update(!0))}}function Fb(){for(let n of Object.keys(R.index.modes))n!==R.mode&&Jp(n).catch(()=>{})}async function Ni(n,t){if(!t&&R.view===n)return;let e=ne();R.measure?.toggle(!1),R.view=n,R.playing=R.printing=!1,ui(),Xn(!1),eo(!1),document.body.dataset.view=n,xn("button[data-view]").forEach(i=>i.setAttribute("aria-selected",String(i.dataset.view===n))),$t(n)&&e.asm&&(e.asm.seq!==n&&(R.selInst=null),e.asm.setSequence(n)),e.asm?.setActive($t(n)),e.plv.setActive(n==="plates"),ft("#checksView").hidden=n!=="checks",ft("#labels").replaceChildren(),$t(n)||ft("#vishud")?.replaceChildren(),$t(n)?(R.asmUI=new Ol(Wp(),e.asm,e.man),R.asmUI.mount(),e.asm.apply(),e.asm.applyCamera()):n==="plates"?(R.plUI=new Fl(Wp(),e.plv,e.plates,e.man),e.plates.packages.some(i=>i.id===R.pkg)||(R.pkg=(e.plates.packages.find(i=>i.id===e.plates.default)||e.plates.packages[0]).id),R.plUI.mount(),e.platesLoad=e.platesLoad||e.plv.loadMeshes((i,s)=>{R.view==="plates"&&no(i/s,`Loading plates ${i} / ${s}`)}),e.platesLoad.then(()=>no(null)).catch(i=>fe("Plates did not load: "+i.message,{kind:"error",action:{label:"Try again",run:()=>{e.platesLoad=null,Ni("plates",!0)}}})),await Kp()):(R.mem?R.impUI.renderCard():ap(e.man,e.plates,R.index),ft("#left").replaceChildren(),ft("#right").replaceChildren(),es(),Ws([])),jl()}async function Kp(){let n=ne();R.plate!=="all"&&!n.plates.packages.find(e=>e.id===R.pkg)?.plates[R.plate-1]&&(R.plate="all"),R.plUI.buildLeft(),n.plv.setLayerMM(null);let t=await n.plv.show(R.pkg,R.plate);R.stage.setView(t,R.platesShown?.4:0),R.platesShown=!0,R.plUI.buildRight(),R.plUI.sync(),jl()}function Wp(){return{S:R,lookFrom:Yp,setView:Ni,pickPrinter:()=>R.impUI.pickPrinter(),stage:R.stage,index:R.index,writeHash:jl,togglePlay:Qp,screenshot:tm,measure:R.measure,showPlates:Kp,copyLink:Vb,stepOfPart:n=>ne().asm?.stepOfPart(n)??-1,gotoAssemblyPart:async(n,t)=>{await Ni("assembly");let e=ne().asm;e.seekStep(t,"end"),R.selInst=[...e.tl.steps[t].targets].find(i=>e.instById.get(i).part===n)||null,e.select(R.selInst),R.asmUI.update(!0)}}}function jl(){let n=new URLSearchParams({v:R.view,m:R.mode}),t=ne()?.asm;$t(R.view)&&t?.step&&n.set("s",t.step.id),R.view==="plates"&&(n.set("pk",R.pkg),n.set("pl",R.plate));let e=ne()?.man;if(e?.options?.length){let i=e.options.filter(s=>typeof R.options[s.id]=="boolean"&&R.options[s.id]!==!!s.default);i.length&&n.set("o",i.map(s=>`${s.id}.${R.options[s.id]?1:0}`).join(","))}R.lastHash=n.toString(),location.hash.slice(1)!==R.lastHash&&history.replaceState(null,"","#"+R.lastHash)}function Bb(n){let t=ne();if(!t)return!1;let e=$t(R.view)&&t.asm?t.asm.tick(n):!1;if($t(R.view)&&R.playing&&t.asm){let i=t.asm;return i.setT(i.T+n*R.speed),i.T>=i.total-1e-6&&(R.playing=!1,di("play",!1)),R.asmUI.update(!1),R.playing||e}if(e)return!0;if(R.view==="plates"&&R.printing){let i=t.plv,s=(i.layerMM??0)+n*Math.max(2,i.maxZ/14)*R.speed;return s>=i.maxZ&&(s=i.maxZ,R.printing=!1),i.setLayerMM(s),R.plUI.sync(),R.printing}return!1}function Qp(){let n=ne();if(R.view==="plates")R.printing=!R.printing,R.printing&&(n.plv.layerMM==null||n.plv.layerMM>=n.plv.maxZ)&&n.plv.setLayerMM(0),R.plUI.sync();else if($t(R.view)){let t=n.asm;!R.playing&&t.T>=t.total-.001&&t.seekStep(0),R.playing=!R.playing,R.playing&&(t.autoCam=!0,R.asmUI.syncTools()),di("play",R.playing)}R.stage.request()}function kb(){let n=ft("#labels"),t=ne()?.asm,e=$t(R.view)&&t?t.screenLabels():[];for(;n.children.length>e.length;)n.lastChild.remove();e.forEach((i,s)=>{let r=n.children[s];r||(r=x("div",{class:"callout"},x("span")),n.append(r)),r.className="callout "+i.kind+(i.active?" active":""),r.firstChild.textContent!==i.text&&(r.firstChild.textContent=i.text),r.style.transform=`translate(${i.x.toFixed(1)}px, ${i.y.toFixed(1)}px)`})}function zb(){let n=ft("#stage"),t=null,e=!1,i=null,s=o=>{let a=n.getBoundingClientRect();return{x:(o.clientX-a.left)/a.width*2-1,y:-((o.clientY-a.top)/a.height*2-1)}},r=null;n.addEventListener("pointerdown",o=>{t={x:o.clientX,y:o.clientY,button:o.button},ui(),R.asmUI?.vis.closeMenu()}),n.addEventListener("pointerup",o=>{if(!t||Math.hypot(o.clientX-t.x,o.clientY-t.y)>5){t=null;return}let a=t.button;t=null;let c=ne();if(a===2){if($t(R.view)&&o.pointerType==="mouse"){let l=c.asm.pick(s(o),{through:!0});l&&R.asmUI.vis.openMenu(l,o.clientX,o.clientY)}return}if(a===0){if(R.measure.on){R.measure.tap(o.clientX,o.clientY);return}if($t(R.view)){let l=c.asm.pick(s(o),{through:o.altKey}),h=performance.now();if(l&&r&&r.id===l&&h-r.t<380&&Math.hypot(o.clientX-r.x,o.clientY-r.y)<14){r=null,R.selInst=l,c.asm.select(l),R.asmUI.update(!0),c.asm.focus(l),R.asmUI.syncTools();return}if(!l&&!R.selInst&&r&&!r.id&&h-r.t<380&&Math.hypot(o.clientX-r.x,o.clientY-r.y)<24){r=null,c.asm.fit(),R.asmUI.syncTools();return}r={id:l,t:h,x:o.clientX,y:o.clientY},R.selInst=l,c.asm.select(R.selInst),R.asmUI.update(!0)}else if(R.view==="plates"){let l=c.plv.pick(s(o));l?R.plUI.select(l):(c.plv.select(null),R.plUI.buildRight())}}}),n.addEventListener("contextmenu",o=>o.preventDefault()),n.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(i=o,!(e||t)&&(e=!0,requestAnimationFrame(()=>{e=!1;let a=ft("#tip"),c=ne(),l=null;if(R.measure.on)l=R.measure.hover(i.clientX,i.clientY);else if($t(R.view)&&c?.asm){let h=c.asm.pick(s(i));if(h){let f=c.asm.instById.get(h),d=c.man.parts[f.part],u=f.label||d?.title||f.part;l=u+(d?.kind==="hardware"&&!/\bbought\b/i.test(u)?" (bought part)":"")}}else if(R.view==="plates"&&c?.plv){let h=c.plv.pick(s(i));c.plv.highlight(h),h&&(l=`${h.part.title||h.it.part}, ${h.it.name}`)}if(l){let h=n.getBoundingClientRect();a.hidden=!1,a.textContent=l,a.style.left=Math.min(h.width-240,i.clientX-h.left+14)+"px",a.style.top=i.clientY-h.top+16+"px"}else a.hidden=!0})))}),n.addEventListener("pointerleave",()=>{ft("#tip").hidden=!0})}var Xp=n=>n instanceof Element&&n.matches("input[type=text], input[type=search], textarea, [contenteditable=true]");function Hb(n){if((n.metaKey||n.ctrlKey)&&!n.altKey&&!n.shiftKey&&n.key.toLowerCase()==="o"){n.preventDefault(),ft("#btnOpen").click();return}if((n.metaKey||n.ctrlKey)&&!n.altKey&&!Xp(n.target)&&!ft("#help").open&&$t(R.view)&&R.asmUI){let s=n.key.toLowerCase();if(s==="z"||s==="y"&&n.ctrlKey){n.preventDefault(),s==="y"||n.shiftKey?R.asmUI.vis.redo():R.asmUI.vis.undo();return}}if(Xp(n.target)||n.metaKey||n.ctrlKey||n.altKey||ft("#help").open)return;let t=n.key.toLowerCase(),e=ne();if(!e)return;let i=n.target instanceof Element&&n.target.matches("button, select, input, [role=slider]");if(t===" "&&!i)n.preventDefault(),Qp();else if(t==="arrowright"&&$t(R.view)&&!n.target.matches("input, select"))R.asmUI.stepBy(1);else if(t==="arrowleft"&&$t(R.view)&&!n.target.matches("input, select"))R.asmUI.stepBy(-1);else if(/^[1-4]$/.test(t)){let s=xn("nav.tabs [data-view]").filter(r=>!r.hidden)[+t-1];s&&(e.man||s.dataset.view!=="assembly")&&Ni(s.dataset.view)}else/^[a-d]$/.test(t)&&R.index.modes[t.toUpperCase()]?Zs(t.toUpperCase(),R.view):t==="x"&&$t(R.view)?(e.asm.setOption("xray",!e.asm.opts.xray),R.asmUI.syncTools()):t==="g"&&$t(R.view)?(e.asm.setOption("ghost",!e.asm.opts.ghost),R.asmUI.syncTools()):t==="e"&&$t(R.view)?(e.asm.setOption("explode",e.asm.opts.explode>0?0:1),R.asmUI.syncTools()):t==="h"&&$t(R.view)?n.shiftKey?R.asmUI.vis.showAll():R.asmUI.vis.toggleKey("hide"):t==="t"&&$t(R.view)?R.asmUI.vis.toggleKey("fade"):t==="i"&&$t(R.view)?R.asmUI.vis.isolate():t==="z"&&$t(R.view)?R.asmUI.vis.focus():t==="f"&&$t(R.view)?(e.asm.fit(),R.asmUI.syncTools()):t==="s"?tm():t==="m"&&($t(R.view)||R.view==="plates")?R.measure.toggle():t==="escape"?(ft(".popover")?ui():R.measure.on?R.measure.back():$t(R.view)&&R.selInst&&R.asmUI.vis.deselect(),Xn(!1)):n.key==="?"&&ft("#help").showModal()}async function Vb(){let n=ne()?.asm;if(!n||!$t(R.view))jl();else{let i=new URLSearchParams(R.lastHash||"");for(let r of["hide","fade"])i.delete(r);for(let[r,o]of new URLSearchParams(n.vis.serialize()))i.set(r,o);i.set("xr",n.opts.xray?"1":"0"),i.set("gh",n.opts.ghost?"1":"0"),i.set("ed",n.opts.edges?"1":"0");let s=R.stage.view();i.set("cam",[s.az,s.el,s.dist,...s.target].map(r=>+r.toFixed(1)).join(",")),R.lastHash=R.lastHash||"",history.replaceState(null,"","#"+i.toString()),R.lastHash=i.toString()}let t=location.href,e=new URLSearchParams(location.search).has("file");try{await navigator.clipboard.writeText(t),fe(e?"Link copied. It opens only in this browser: your file was never uploaded.":"Link copied")}catch{fe("The link is in the address bar: copy it from there.")}}function tm(){let n=R.stage.snapshot(R.measure.on?(i,s)=>R.measure.paint(i,s):null),t=ne()?.asm,e=x("a",{href:n,download:`${R.index.project}-${R.mode}-${R.view}${$t(R.view)&&t?.step?"-"+t.step.id:""}.png`});document.body.append(e),e.click(),e.remove(),fe("Picture saved")}window.__viewer=R;Ib().catch(n=>{console.error(n),Li("Something went wrong: "+n.message,{error:!0,retry:()=>location.reload()})});
