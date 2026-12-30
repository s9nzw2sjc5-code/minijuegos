// Lo mínimo para manejar Chrome desde Node, sin instalar nada (Node 22 o más y un Chrome ya instalado)
'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),http=require('node:http'),{spawn}=require('node:child_process');
const RAIZ=path.join(__dirname,'..'),espera=ms=>new Promise(r=>setTimeout(r,ms));
const TIPOS={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.json':'application/json','.webmanifest':'application/manifest+json'};
function servidor(puerto=0){return new Promise(ok=>{const s=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p.endsWith('/'))p+='index.html';const f=path.join(RAIZ,p);
 if(!f.startsWith(RAIZ+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':TIPOS[path.extname(f)]||'application/octet-stream','cache-control':'no-store'});fs.createReadStream(f).pipe(r);});
 s.listen(puerto,'127.0.0.1',()=>ok({url:'http://localhost:'+s.address().port+'/',para:()=>new Promise(f=>{s.close(f);s.closeAllConnections();})}));});}
const CHROMES=[process.env.CHROME,'/opt/pw-browsers/chromium','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/chromium','C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'];
async function chrome(carpeta=fs.mkdtempSync(path.join(os.tmpdir(),'mj-'))){
 const exe=CHROMES.find(c=>c&&fs.existsSync(c));if(!exe)throw new Error('No encuentro Chrome. Indica dónde está con CHROME=/ruta/al/chrome');
 const marca=path.join(carpeta,'DevToolsActivePort');fs.rmSync(marca,{force:true});
 const pr=spawn(exe,['--headless=new','--no-sandbox','--no-first-run','--disable-gpu','--mute-audio','--remote-debugging-port=0','--user-data-dir='+carpeta,'about:blank'],{stdio:'ignore',detached:process.platform!=='win32'});
 let t='';for(let i=0;i<150&&!t.includes('\n');i++){await espera(100);try{t=fs.readFileSync(marca,'utf8');}catch(_){}}if(!t)throw new Error('Chrome no arranca');
 const[pu,ru]=t.trim().split('\n'),ws=new WebSocket('ws://127.0.0.1:'+pu+ru);await new Promise((a,b)=>{ws.onopen=a;ws.onerror=b;});
 let n=0;const pend=new Map(),oye=[];ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const p=pend.get(m.id);pend.delete(m.id);m.error?p.no(new Error(m.error.message)):p.si(m.result);}else oye.forEach(f=>f(m));};
 const manda=(method,params={},sessionId)=>new Promise((si,no)=>{const id=++n;const r=setTimeout(()=>{if(pend.delete(id))no(new Error('Sin respuesta: '+method));},20000);pend.set(id,{si:v=>{clearTimeout(r);si(v);},no:v=>{clearTimeout(r);no(v);}});ws.send(JSON.stringify({id,method,params,sessionId}));});
 async function pagina(url,{antes=''}={}){const{targetId}=await manda('Target.createTarget',{url:'about:blank'}),{sessionId}=await manda('Target.attachToTarget',{targetId,flatten:true}),m=(a,b)=>manda(a,b,sessionId);
  const p={errores:[],escrituras:[],manda:m};let carga=()=>{};
  oye.push(x=>{if(x.sessionId!==sessionId)return;if(x.method==='Runtime.exceptionThrown')p.errores.push((x.params.exceptionDetails.exception||{}).description||x.params.exceptionDetails.text);if(x.method==='Runtime.bindingCalled'&&x.params.name==='__escribe')p.escrituras.push(JSON.parse(x.params.payload));if(x.method==='Page.loadEventFired')carga();});
  await m('Page.enable');await m('Runtime.enable');await m('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true});await m('Runtime.addBinding',{name:'__escribe'});
  // Apunta cada escritura en localStorage, también las de los juegos (que van en marcos)
  await m('Page.addScriptToEvaluateOnNewDocument',{source:"for(const f of['setItem','removeItem','clear']){const o=Storage.prototype[f];Storage.prototype[f]=function(k){try{__escribe(JSON.stringify({f,k:k===undefined?null:String(k),d:location.pathname}))}catch(_){}return o.apply(this,arguments)}}"+antes});
  p.ve=async u=>{const c=new Promise(r=>carga=r);await m('Page.navigate',{url:u});await Promise.race([c,espera(15000).then(()=>{throw new Error('No carga '+u);})]);await espera(150);};
  p.recarga=async()=>{const c=new Promise(r=>carga=r);await m('Page.reload');await c;await espera(150);};
  p.js=async x=>{const r=await m('Runtime.evaluate',{expression:'(async()=>{'+(/\breturn\b/.test(x)?x:'return('+x+')')+'})()',awaitPromise:true,returnByValue:true,userGesture:true});if(r.exceptionDetails)throw new Error((r.exceptionDetails.exception||{}).description||r.exceptionDetails.text);return r.result.value;};
  p.hasta=async(x,q=x)=>{for(let i=0;i<80;i++){if(await p.js(x))return;await espera(50);}throw new Error('No llega a pasar: '+q+' · aviso: '+await p.js("(document.getElementById('pf-aviso')||{}).textContent"));};
  // Toque de verdad: en el centro de lo que se ve, y solo si no lo tapa otra cosa
  p.toca=async(sel,texto='')=>{const b="[...document.querySelectorAll("+JSON.stringify(sel)+")].find(e=>e.offsetParent&&e.textContent.includes("+JSON.stringify(texto)+"))";await p.hasta('!!'+b,sel+' '+texto);
   const c=await p.js("const e="+b+";e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,h=document.elementFromPoint(x,y);return{x,y,ok:!!h&&(e.contains(h)||h.contains(e))}");if(!c.ok)throw new Error('Tapado: '+sel+' '+texto);
   for(const type of['mousePressed','mouseReleased'])await m('Input.dispatchMouseEvent',{type,x:c.x,y:c.y,button:'left',clickCount:1});await espera(60);};
  p.escribe=t=>m('Input.insertText',{text:t});p.foto=async f=>{const r=await m('Page.captureScreenshot',{format:'png',captureBeyondViewport:true});fs.writeFileSync(f,Buffer.from(r.data,'base64'));};
  p.archivo=async(sel,f)=>{const{root}=await m('DOM.getDocument'),{nodeId}=await m('DOM.querySelector',{nodeId:root.nodeId,selector:sel});await m('DOM.setFileInputFiles',{files:[f],nodeId});};
  p.cierra=()=>manda('Target.closeTarget',{targetId});if(url)await p.ve(url);return p;}
 const fin=()=>new Promise(r=>{if(pr.exitCode!==null||pr.signalCode)return r();pr.once('exit',r);try{process.kill(process.platform==='win32'?pr.pid:-pr.pid,'SIGKILL');}catch(_){pr.kill('SIGKILL');}});
 return{pagina,manda,carpeta,mata:fin,cierra:async()=>{await fin();await espera(200);fs.rmSync(carpeta,{recursive:true,force:true,maxRetries:5,retryDelay:200});}};}
module.exports={servidor,chrome,espera,RAIZ};
