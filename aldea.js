// Aldea · el juego: isla, vecinos, oficios, estaciones e historia
const $=id=>document.getElementById(id),LS={get(k){try{return localStorage.getItem(k)}catch(_){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(_){}}};
const DIAS=60,PORE=4,CENTRO=[14,15],DX=[1,-1,0,0,1,1,-1,-1],DY=[0,0,1,-1,1,-1,1,-1]; // segundos por día, días por estación
const COMER=['bay','pez','pan'],RN={mad:'Madera',pie:'Piedra',bay:'Moras',pez:'Pescado',tri:'Trigo',pan:'Pan'};
let E=null,vel=1,T=0,occ=new Int32Array(N*N),arbM=new Map(),mov=0;
const K=(x,y)=>y*N+x,dentro=(x,y)=>x>=0&&y>=0&&x<N&&y<N,al=n=>Math.floor(Math.random()*n);
function pop(t){document.querySelectorAll('.pop').forEach(e=>e.remove());const d=document.createElement('div');d.className='pop';d.textContent=t;$('wrap').append(d);setTimeout(()=>d.remove(),3200);}
// ---------- La isla: 0 agua · 1 arena · 2 hierba · 4 puente ----------
const TER=new Uint8Array(N*N),RIOX=y=>23.5+Math.sin(y*.34)*1.900;
{for(let y=0;y<N;y++)for(let x=0;x<N;x++){const a=Math.atan2(y-17.5,x-17.5),r=Math.hypot((x-17.5)*.98,y-17.5)-(15.200+Math.sin(a*3+1)*1.1+Math.sin(a*5)*.7);TER[K(x,y)]=r>0||Math.abs(x-RIOX(y))<1.35?0:r>-1.300?1:2;}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(TER[K(x,y)]===2&&DX.some((d,i)=>dentro(x+d,y+DY[i])&&TER[K(x+d,y+DY[i])]===0))TER[K(x,y)]=1;
 for(const y of[17,18])for(let x=19;x<29;x++)if(!TER[K(x,y)])TER[K(x,y)]=4;}
let MUE=[14,N-1];while(!TER[K(...MUE)])MUE[1]--;
const lado=k=>OBRA[k]?OBRA[k].t:k==='centro'?3:1;
function mapa(){occ.fill(0);arbM.clear();E.ed.forEach(b=>{const t=lado(b.k);if(b.k!=='huerto')for(let j=0;j<t;j++)for(let i=0;i<t;i++)occ[K(b.x+i,b.y+j)]=b.id;else for(let j=0;j<3;j++)for(let i=0;i<3;i++)occ[K(b.x+i,b.y+j)]=-b.id;});E.roca.forEach(r=>{if(r.n>0)occ[K(r.x,r.y)]=99999;});E.arb.forEach(a=>arbM.set(K(a.x,a.y),a));camS=new Set(E.cam);mov++;}
let camS=new Set();
const pasa=(x,y)=>dentro(x,y)&&TER[K(x,y)]>0&&occ[K(x,y)]<=0;
// ---------- Partida ----------
function nueva(m,d=1){const r=semilla(20261),e={v:1,m,d,mu:[],t:.12,res:{mad:40,pie:0,bay:30,pez:0,tri:0,pan:0},arb:[],roca:[],mata:[],ed:[{id:1,k:'centro',x:CENTRO[0],y:CENTRO[1],ob:1,w:0}],cam:[],gen:[],nid:2,ani:60,cap:0,c:{},vis:0,fin:0,nom:0};
 if(m==='lib')Object.assign(e.res,{mad:90,pie:45,bay:70});else if(d===3)Object.assign(e.res,{mad:32,bay:24});
 const libre=(x,y,d)=>TER[K(x,y)]===2&&Math.hypot(x-15.5,y-16.5)>d;
 for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){if(!libre(x,y,4.4))continue;const f=Math.sin(x*.55+1)*Math.cos(y*.47)+Math.sin((x+y)*.3)*.5,q=r();if(x>25?q<.5:f>.25?q<.52:q<.08)e.arb.push({x,y,k:r()<.36?1:0,g:1,v:Math.floor(r()*40)});else if(q>.965&&e.mata.length<18)e.mata.push({x,y,n:3});}
 for(const[x,y]of[[8,10],[9,10],[7,24],[20,7],[28,12],[29,13],[30,20],[28,24]])for(const[i,j]of[[0,0],[1,0]])if(TER[K(x+i,y+j)]===2){e.arb=e.arb.filter(a=>a.x!==x+i||a.y!==y+j);e.mata=e.mata.filter(a=>a.x!==x+i||a.y!==y+j);e.roca.push({x:x+i,y:y+j,n:36});}
 ['Brígida','Tomé','Anselma','Lía','Fermín'].forEach((n,i)=>e.gen.push({id:e.nid++,n,c:[1,3,4,2,0][i],x:15+i*.6,y:19.4,o:0,casa:0}));return e;}
const clave=m=>m==='lib'?'aldeaLib':'aldeaCap';
let sinG=0;
const serie=()=>JSON.stringify({...E,gen:E.gen.map(p=>({id:p.id,n:p.n,c:p.c,x:+p.x.toFixed(2),y:+p.y.toFixed(2),o:p.o,casa:p.casa,s:Math.round(p.s??100),fr:p.fr?1:0}))});
// Copias al empezar cada estación, para poder volver atrás si la aldea se pierde
const copias=()=>{try{return JSON.parse(LS.get('aldeaCopias')||'[]')}catch(_){return[]}};
function copia(){if(E.m!=='cap'||sinG)return;const l=copias().filter(c=>c.t<E.t-.5);l.push({t:E.t,g:E.gen.length,s:serie()});LS.set('aldeaCopias',JSON.stringify(l.slice(-3)));}
function guarda(){if(!E||sinG)return;LS.set(clave(E.m),serie());LS.set('bsAldea',Math.max(+LS.get('bsAldea')||0,E.gen.length));}
function carga(m){try{const e=JSON.parse(LS.get(clave(m))||'null');if(e&&e.v===1&&(e.gen.length||e.ext)){e.d=e.d??1;e.mu=e.mu||[];[e.arb,e.mata,e.roca].forEach(l=>l.forEach(a=>{delete a.res;}));e.ed.forEach(b=>{delete b.re;});return e;}}catch(_){}return null;}
function entra(m,d){const g=carga(m);E=g||nueva(m,d);if(!g&&m==='cap')LS.set('aldeaCopias','[]');vel=1;LS.set('aldeaModo',m);SEL=null;FX_=[];mapa();casas();sueloE=-1;const c=pr(CENTRO[0]+1.5,CENTRO[1]+2);cx=c[0];cy=c[1];zo=Math.max(zMin,Math.min(1.25,W/330));lim();ui();guarda();if(E.ext)return perdida();if(m==='cap'&&!E.vis){charla(CAPS[E.cap].i);E.vis=1;}}
// ---------- Cuentas ----------
const dif=()=>E.m==='lib'?DIFI[0]:DIFI[E.d],debil=p=>(p.s??100)<50;
const est=()=>Math.floor(E.t/PORE)%4,hora=()=>E.t%1,noche=()=>hora()>.8,bien=b=>b.ob>=1;
const comida=()=>COMER.reduce((a,k)=>a+E.res[k],0),cabe=()=>80+80*E.ed.filter(b=>b.k==='almacen'&&bien(b)).length,camas=()=>E.ed.filter(b=>b.k==='cabana'&&bien(b)).length*4;
const cuantos=k=>E.ed.filter(b=>b.k===k&&bien(b)).length,plantilla=b=>E.gen.filter(p=>p.o===b.id),libres=()=>E.gen.filter(p=>!p.o);
const coste=k=>(k==='tala'||k==='recol')&&!E.ed.some(b=>b.k===k)?{}:OBRA[k].q,puede=q=>Object.keys(q).every(k=>E.res[k]>=q[k]);
const abierto=k=>E.m==='lib'||E.fin||OBRA[k].cap<=E.cap;
function suma(k,n){const v=Math.min(cabe(),E.res[k]+n);const d=v-E.res[k];E.res[k]=Math.max(E.res[k],v);if(d>0)E.c['pr_'+k]=(E.c['pr_'+k]||0)+d;return d;}
function mide(k){if(k==='gen')return E.gen.length;if(k==='com')return comida();if(k==='inv')return E.c.inv||0;if(k.startsWith('ed_'))return cuantos(k.slice(3));if(k.startsWith('pr_'))return E.c[k]||0;return E.res[k];}
// Lo que ya se ha conseguido en un capítulo no se pierde aunque luego se gaste
function hecha(i){const c=CAPS[E.cap].m[i],h=E.hec=E.hec||{};if(mide(c[1])>=c[2])h[i]=1;return!!h[i];}
function casas(){const l=E.ed.filter(b=>b.k==='cabana'&&bien(b));E.gen.forEach(p=>{if(!l.some(b=>b.id===p.casa))p.casa=0;});E.gen.forEach(p=>{if(!p.casa){const b=l.find(b=>E.gen.filter(q=>q.casa===b.id).length<4);if(b)p.casa=b.id;}});}
// ---------- Caminos: A* en ocho direcciones ----------
const G_=new Float32Array(N*N),DE=new Int32Array(N*N);
function ruta(x0,y0,fin,destinos){x0=Math.round(x0);y0=Math.round(y0);G_.fill(1e9);DE.fill(-1);const s=K(x0,y0),mon=[[0,s]];G_[s]=0;const meta=new Set(destinos);
 const hx=fin[0],hy=fin[1],h=(x,y)=>.5*Math.max(Math.abs(x-hx),Math.abs(y-hy));
 while(mon.length){const top_=mon[0],u=mon.pop();if(mon.length){mon[0]=u;let i=0;for(;;){let m=i,l=2*i+1;if(l<mon.length&&mon[l][0]<mon[m][0])m=l;if(l+1<mon.length&&mon[l+1][0]<mon[m][0])m=l+1;if(m===i)break;[mon[i],mon[m]]=[mon[m],mon[i]];i=m;}}
  const c=top_[1],x=c%N,y=(c-x)/N;if(meta.has(c)){const r=[];for(let q=c;q!==s;q=DE[q])r.push([q%N,Math.floor(q/N)]);return r.reverse();}if(top_[0]>G_[c]+h(x,y)+.01)continue;
  for(let d=0;d<8;d++){const a=x+DX[d],b=y+DY[d];if(!pasa(a,b)||d>3&&(!pasa(a,y)||!pasa(x,b)))continue;const k=K(a,b),g=G_[c]+(d>3?1.41:1)*(camS.has(k)||TER[k]===4?.55:arbM.has(k)?1.700:1);if(g<G_[k]-.001){G_[k]=g;DE[k]=c;mon.push([g+h(a,b),k]);let i=mon.length-1;while(i){const m=(i-1)>>1;if(mon[m][0]<=mon[i][0])break;[mon[i],mon[m]]=[mon[m],mon[i]];i=m;}}}}
 return null;}
const orilla=(x,y,t)=>{const r=[];for(let i=-1;i<=t;i++)for(const[a,b]of[[x+i,y-1],[x+i,y+t],[x-1,y+i],[x+t,y+i]])if(pasa(a,b))r.push(K(a,b));return r;};
function va(p,x,y,t,luego){p.r=null;const d=t?orilla(x,y,t):[K(x,y)],r=d.length?ruta(p.x,p.y,[x+t/2,y+t/2],d):null;if(!r){p.r=[];p.esp=1.5;p.sig=null;return false;}p.r=r;p.sig=luego;return true;}
const vaA=(p,b,f)=>b.k==='huerto'?va(p,b.x+1,b.y+1,0,f):va(p,b.x,b.y,lado(b.k),f);
// ---------- Qué hace cada vecino ----------
const trabaja=(p,s,f)=>{p.act=s;p.tot=s;p.fin=f;};
function deja(p){let m=null,q=1e9;for(const b of E.ed)if((b.k==='centro'||b.k==='almacen')&&bien(b)){const d=Math.hypot(b.x-p.x,b.y-p.y);if(d<q){q=d;m=b;}}return vaA(p,m,()=>{const n=suma(p.ll[0],p.ll[1]);if(n>0)flota(p.x,p.y,'+'+n,p.ll[0]);p.ll=null;p.esp=.2;});}
const cerca=(l,b,r,f)=>{let m=null,q=r;for(const a of l){if(!f(a))continue;const d=Math.hypot(a.x-b.x-1,a.y-b.y-1);if(d<q&&!a.res){q=d;m=a;}}return m;};
function pasea(p){for(let i=0;i<8;i++){const c=p.o?E.ed.find(b=>b.id===p.o):E.ed[0],x=c.x+al(9)-3,y=c.y+al(9)-3;if(pasa(x,y)){va(p,x,y,0,()=>{p.esp=1+Math.random()*3;});return;}}p.esp=2;}
const avisa=(b,t)=>{b.av=t;};
function decide(p){p.dentro=0;p.res&&(p.res.res=0,p.res=null);
 if(p.ll)return deja(p);
 if(noche()){const c=E.ed.find(b=>b.id===p.casa)||E.ed[0];return vaA(p,c,()=>{p.dentro=1;p.zz=1;});}
 let b=E.ed.find(b=>b.id===p.o);if(p.o&&!b)p.o=0;
 if(!b){b=E.ed.filter(b=>!bien(b)).sort((a,c)=>c.ob-a.ob)[0];if(!b)return pasea(p);}
 if(!bien(b))return vaA(p,b,()=>trabaja(p,2,()=>{if(bien(b))return;b.ob=Math.min(1,b.ob+2/OBRA[b.k].tr/1.500);if(bien(b))acaba(b);}));
 avisa(b,'');const inv=est()===3,lleno=k=>{if(E.res[k]>=cabe()){avisa(b,'No cabe más '+RN[k].toLowerCase()+'. Haz un almacén.');return true;}return false;};
 const coge=(o,s,f)=>{o.res=1;p.res=o;va(p,o.x,o.y,o.n!==undefined||o.g?1:0,()=>trabaja(p,s,()=>{o.res=0;p.res=null;f();}));};
 if(b.k==='tala'){if(lleno('mad'))return pasea(p);let a=cerca(E.arb,b,10,a=>a.g>=1);if(!a){a=cerca(E.arb,b,99,a=>a.g>=1);avisa(b,a?'Los árboles grandes ya quedan lejos: tarda más.':'No queda ni un árbol grande en la isla.');if(!a)return pasea(p);}return coge(a,3.6,()=>{const i=E.arb.indexOf(a);if(i>=0){E.arb.splice(i,1);arbM.delete(K(a.x,a.y));FX_.push({t:'cae',x:a.x,y:a.y,a,v:0});}p.ll=['mad',3];});}
 if(b.k==='recol'){if(inv){avisa(b,'En invierno no hay moras.');return pasea(p);}if(lleno('bay'))return pasea(p);const a=cerca(E.mata,b,13,a=>a.n>0);if(!a){avisa(b,'Las matas de cerca están vacías hasta mañana.');return pasea(p);}return coge(a,2.6,()=>{if(a.n>0){a.n--;p.ll=['bay',2];}});}
 if(b.k==='cantera'){if(lleno('pie'))return pasea(p);let a=cerca(E.roca,b,11,a=>a.n>0);if(!a){a=cerca(E.roca,b,99,a=>a.n>0);avisa(b,a?'Las rocas ya quedan lejos: tarda más.':'No quedan rocas en la isla.');if(!a)return pasea(p);}return coge(a,4.500,()=>{a.n-=2;p.ll=['pie',2];if(a.n<=0)mapa();});}
 if(b.k==='pesca'){if(lleno('pez'))return pasea(p);const l=[];for(let y=b.y-3;y<b.y+5;y++)for(let x=b.x-3;x<b.x+5;x++)if(pasa(x,y)&&TER[K(x,y)]!==4&&agua(x,y))l.push([x,y]);if(!l.length)return pasea(p);const[x,y]=l[al(l.length)];return va(p,x,y,0,()=>{p.cana=1;trabaja(p,inv?7.500:5.600,()=>{p.cana=0;p.ll=['pez',2];});});}
 if(b.k==='vivero'){if(E.arb.length>420)return pasea(p);for(let i=0;i<30;i++){const x=b.x+al(13)-5,y=b.y+al(13)-5;if(dentro(x,y)&&TER[K(x,y)]===2&&!occ[K(x,y)]&&!arbM.has(K(x,y))&&!camS.has(K(x,y))&&!E.mata.some(m=>m.x===x&&m.y===y))return va(p,x,y,0,()=>trabaja(p,2.500,()=>{const k=K(x,y);if(arbM.has(k)||occ[k]||camS.has(k))return;const a={x,y,k:al(3)?0:1,g:.12,v:al(40)};E.arb.push(a);arbM.set(k,a);E.c.pr_arb=(E.c.pr_arb||0)+1;}));}avisa(b,'No queda sitio para plantar cerca.');return pasea(p);}
 if(b.k==='huerto'){b.c=b.c||Array(9).fill(0);let i=b.c.findIndex((v,j)=>v>=1&&!(b.re||{})[j]);const sg=i>=0;if(!sg&&!inv)i=b.c.findIndex((v,j)=>v===0&&!(b.re||{})[j]);if(sg&&lleno('tri'))return pasea(p);if(i<0||inv&&!sg){avisa(b,inv?'La tierra descansa en invierno.':'El trigo está creciendo.');return pasea(p);}b.re=b.re||{};b.re[i]=1;p.sur=[b,i];return va(p,b.x+i%3,b.y+Math.floor(i/3),0,()=>trabaja(p,1.8,()=>{delete b.re[i];p.sur=null;if(sg){b.c[i]=0;p.ll=['tri',3];}else b.c[i]=.01;}));}
 if(b.k==='horno'){if(lleno('pan'))return pasea(p);if(E.res.tri<2){avisa(b,'Falta trigo.');return pasea(p);}return vaA(p,E.ed[0],()=>{if(E.res.tri<2)return;E.res.tri-=2;p.ma='tri';vaA(p,b,()=>{p.ma='';p.dentro=1;trabaja(p,4,()=>{p.dentro=0;p.ll=['pan',4];});});});}
 if(b.k==='taberna')return vaA(p,b,()=>{p.dentro=1;trabaja(p,9,()=>{p.dentro=0;});});
 pasea(p);}
const agua=(x,y)=>DX.some((d,i)=>dentro(x+d,y+DY[i])&&!TER[K(x+d,y+DY[i])]);
function acaba(b){FX.s('sube',3);FX_.push({t:'pol',x:b.x+lado(b.k)/2,y:b.y+lado(b.k)/2,v:0});if(b.k==='cabana')casas();const o=OBRA[b.k];if(!o.deco)pop('¡Listo! '+o.n);
 if(o.p){const l=libres();if(l.length>1)asigna(b,1);else pop('¡Listo! '+o.n+'. Pero no queda nadie libre para trabajar ahí');}
ui();}
function para(p){if(p.res){p.res.res=0;p.res=null;}if(p.sur){delete p.sur[0].re[p.sur[1]];p.sur=null;}if(p.ma){E.res.tri+=2;p.ma='';}p.r=null;p.sig=null;p.act=0;p.cana=0;p.dentro=0;p.esp=.1;p.zz=0;}
function asigna(b,d){if(d>0){const l=libres().sort((p,q)=>Math.hypot(p.x-b.x,p.y-b.y)-Math.hypot(q.x-b.x,q.y-b.y));if(!l.length||plantilla(b).length>=OBRA[b.k].p)return false;para(l[0]);l[0].o=b.id;}else{const l=plantilla(b);if(!l.length)return false;const p=l[l.length-1];para(p);p.o=0;}return true;}
function llega(n){for(let i=0;i<n;i++){E.gen.push({id:E.nid++,n:NOMB[(E.nom||0)%NOMB.length],c:al(20),s:100,x:MUE[0],y:MUE[1],o:0,casa:0,esp:i*.8});E.nom=(E.nom||0)+1;}casas();barca=1;FX.s('sube',5);}
let barca=0;
function amanece(){const inv=est()===3,n=E.gen.length;E.mata.forEach(m=>{if(!inv)m.n=dif().mora;});for(const k of['bay','pez'])E.res[k]-=Math.floor(E.res[k]*dif().pasa);E.due=(E.due||0)*.6;if(E.arb.length<330)for(let i=0;i<6;i++){const x=al(N),y=al(N),k=K(x,y);if(TER[k]===2&&!occ[k]&&!arbM.has(k)&&!camS.has(k)&&!E.mata.some(m=>m.x===x&&m.y===y)&&Math.hypot(x-15,y-16)>5){const a={x,y,k:al(3)?0:1,g:.12,v:al(40)};E.arb.push(a);arbM.set(k,a);}}
 if(E.t%(PORE*4)<1&&E.t>PORE*4)E.c.inv=(E.c.inv||0)+1;
 E.frio=0;if(inv&&E.m==='cap'){const l=dif().l,cs=E.ed.filter(b=>b.k==='cabana'&&bien(b)),q=Math.ceil(cs.length*l),cal=new Set(cs.slice(0,Math.floor(E.res.mad/l)).map(b=>b.id));E.frio=E.res.mad<q?1:0;E.res.mad=Math.max(0,E.res.mad-q);
  for(const p of E.gen){p.fr=!cal.has(p.casa);if(p.fr)p.s=(p.s??100)-dif().f;}if(E.frio)pop('Falta leña: hace frío en las casas');else if(E.gen.some(p=>p.fr))pop('Hay vecinos pasando la noche al raso');if(despide('frío'))return;}else E.gen.forEach(p=>{p.fr=0;});
 const vivos=E.gen.length,sitio=camas()-vivos;if(sitio>0&&comida()>=vivos*2&&E.ani>=45&&n<60){const m=Math.min(sitio,1+(E.ani>74?1:0));llega(m);pop(m===1?'Ha llegado '+E.gen[E.gen.length-1].n+' en la barca':'Han llegado '+m+' vecinos en la barca');}
 else if(E.m==='cap'&&E.ani<18&&vivos>5){const i=E.gen.findIndex((p,i)=>i>4&&!p.casa),j=i>0?i:vivos-1,p=E.gen[j];para(p);E.gen.splice(j,1);pop(p.n+' se ha marchado: aquí no estaba a gusto');}
 const k=est();if(E.t%PORE<1&&E.t>1)pop('Empieza '+['la primavera','el verano','el otoño','el invierno'][k]);
 guarda();if(E.t%PORE<1)copia();}
// Come primero quien peor está; a quien se queda sin nada le baja la salud
function comen(){const orden=E.gen.slice().sort((a,b)=>(a.s??100)-(b.s??100)),total=orden.length;let q=total,h=0;while(q>0){const l=COMER.filter(k=>E.res[k]>0).sort((a,b)=>E.res[b]-E.res[a]);if(!l.length){h=q;break;}E.res[l[0]]--;q--;}E.ham=h/total;orden.forEach((p,i)=>{p.s=p.s??100;if(i>=total-h){p.s-=dif().h;p.sin=1;}else{p.sin=0;if(!p.fr)p.s=Math.min(100,p.s+14);}});if(h&&E.m==='cap'){pop(h===total?'No hay nada de comer':'No hay comida para todos: '+h+(h===1?' se queda':' se quedan')+' sin comer');}if(!despide('hambre')){const g=E.gen.filter(p=>p.s<=dif().h*1.5&&p.sin).length;if(dif().h&&g&&!E.avg){E.avg=1;vel=Math.min(vel,1);FX.s('no');pop(g===1?'¡Hay un vecino a punto de morir de hambre!':'¡Hay '+g+' vecinos a punto de morir de hambre!');}if(!g)E.avg=0;}}
// Muertes: devuelve true si no queda nadie
function huecoTumba(){for(let r=0;r<14;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const x=19+i,y=13+j;if(Math.max(Math.abs(i),Math.abs(j))!==r||!dentro(x,y)||TER[K(x,y)]!==2||occ[K(x,y)]||arbM.has(K(x,y))||camS.has(K(x,y))||(E.tum||[]).some(t=>t.x===x&&t.y===y)||E.mata.some(t=>t.x===x&&t.y===y))continue;return[x,y];}return null;}
const FUND=Object.values(QUIEN),lista_=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' y '+l[l.length-1];
function despide(de){if(!dif().h)return false;const l=E.gen.filter(p=>p.s<=0);if(!l.length)return false;E.tum=E.tum||[];
 for(const p of l){para(p);if(SEL===p)SEL=null;E.mu.push({n:p.n,d:Math.floor(E.t)+1,de});const h=huecoTumba();if(h&&E.tum.length<60)E.tum.push({x:h[0],y:h[1],n:p.n,d:Math.floor(E.t)+1,de});}
 E.gen=E.gen.filter(p=>p.s>0);E.due=Math.min(36,(E.due||0)+l.length*8);casas();vel=Math.min(vel,1);FX.s('fin');
 if(!E.gen.length){E.ext=1;guarda();perdida();return true;}
 const f=l.filter(p=>FUND.includes(p.n)).map(p=>p.n),q=Object.keys(QUIEN).find(k=>E.gen.some(p=>p.n===QUIEN[k])),t=lista_(l.map(p=>p.n));
 if(f.length&&q)charla([[q,(de==='hambre'?'No había nada que ponerles en el plato. ':'La noche ha sido demasiado fría. ')+'Hemos enterrado a '+t+' junto a la iglesia.'],[q,de==='hambre'?'Hacen falta más manos trayendo comida, y pronto.':'Hacen falta leña y techo para todos, y pronto.']]);else pop((l.length===1?'Ha muerto ':'Han muerto ')+(l.length>4?l.length+' vecinos':t)+' de '+de);
 guarda();return false;}
function perdida(){cierra();PON=null;document.body.classList.remove('pon');const h=E.mu.filter(m=>m.de==='hambre').length,f=E.mu.length-h,M=$('modos'),l=copias().filter(c=>c.t<E.t).reverse(),es=t=>['la primavera','el verano','el otoño','el invierno'][Math.floor(t/PORE)%4]+' del año '+(Math.floor(t/PORE/4)+1);sinPop();
 M.firstChild.innerHTML=`<h1>La aldea se ha quedado vacía</h1><p>Aguantó ${Math.floor(E.t)+1} días. ${h?h+(h===1?' murió':' murieron')+' de hambre':''}${h&&f?' y ':''}${f?f+(f===1?' murió':' murieron')+' de frío':''}.</p><p>${h>=f?'Consejo: cada vecino come '+dif().com+' al día. Antes de crecer, pon más gente a pescar, recoger o segar, y llega al invierno con la despensa llena.':'Consejo: antes del invierno, cama para todos y leña guardada para cuatro noches.'}</p>`+l.map((c,i)=>`<button class="op" data-c="${i}"><b>Volver a cuando empezó ${es(c.t)}</b><span>${c.g} vecinos</span></button>`).join('')+'<button class="sua" id="cero">Empezar de cero</button><button class="sua" id="otro">Ir a la Aldea libre</button>';M.classList.add('on');
 M.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const c=l[+b.dataset.c],d=E.d;E=null;LS.set('aldeaCap',c.s);M.classList.remove('on');entra('cap');E.d=d;guarda();pop('Reparte mejor esta vez: tienes '+libres().length+' vecinos libres');});
 $('cero').onclick=()=>{E=null;LS.set('aldeaCap','');dific();};$('otro').onclick=()=>{M.classList.remove('on');entra('lib');};}
// Elegir dificultad: al empezar la historia o, desde el diario, a mitad de partida
const sinPop=()=>document.querySelectorAll('.pop').forEach(e=>e.remove());
function dific(){sinPop();const M=$('modos'),ya=E&&E.m==='cap'&&!E.ext&&carga('cap');M.firstChild.innerHTML='<h1>Dificultad</h1>'+DIFI.map((d,i)=>`<button class="op" data-d="${i}"><b>${d.n}${ya&&E.d===i?' (ahora)':''}</b><span>${d.d}</span></button>`).join('')+'<p style="font-size:13px">Puedes subirla o bajarla cuando quieras desde el Diario.</p><button class="sua" id="atras">Volver</button>';M.classList.add('on');
 M.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const d=+b.dataset.d;M.classList.remove('on');FX.s('sube',2);if(ya){E.d=d;guarda();ui();pop('Dificultad: '+DIFI[d].n);}else entra('cap',d);});$('atras').onclick=()=>ya?M.classList.remove('on'):modos();}
function anima(){let a=48+[0,2,12,22][COMER.filter(k=>E.res[k]>0).length];const sin=E.gen.filter(p=>!p.casa).length/E.gen.length;a-=sin*24;if(E.m==='cap')a-=(E.ham||0)*50+(E.frio?18:0);if(E.ed.some(b=>b.k==='taberna'&&bien(b)&&plantilla(b).length))a+=14;a+=Math.min(16,E.ed.filter(b=>OBRA[b.k]&&OBRA[b.k].deco&&bien(b)).length*1.600);if(E.fin)a+=6;a-=E.due||0;return Math.max(5,Math.min(100,a));}
function vive(dt){if(!E.gen.length)return;const t0=E.t;E.t+=dt/DIAS;const a=t0%1,b=E.t%1;if(b<a)amanece();if((dif().com===3?[.25,.5,.72]:[.3,.7]).some(h=>a<h&&b>=h))comen();if(!E.gen.length)return;E.ani+=(anima()-E.ani)*Math.min(1,dt*.05);
 const inv=est()===3;for(const x of E.arb)if(x.g<1)x.g=Math.min(1,x.g+dt/DIAS*dif().cre/(inv?12:4));for(const h of E.ed)if(h.k==='huerto'&&h.c&&!inv)for(let i=0;i<9;i++)if(h.c[i]>0&&h.c[i]<1)h.c[i]=Math.min(1,h.c[i]+dt/DIAS*dif().cre/1.800);
 for(const p of E.gen.slice()){if(p.zz){if(noche())continue;p.zz=0;p.dentro=0;p.esp=Math.random()*2;}
  if(p.act>0){p.act-=dt*(debil(p)?.65:1);if(p.act<=0){p.act=0;const f=p.fin;p.fin=null;f&&f();}continue;}
  if(p.r&&p.r.length){const[x,y]=p.r[0],d=Math.hypot(x-p.x,y-p.y),k=K(Math.round(p.x),Math.round(p.y)),s=dt*(camS.has(k)||TER[k]===4?3.500:2.200)*(p.ll?.88:1)*(debil(p)?.7:1);p.dir=(x-y)-(p.x-p.y)>=0?1:-1;p.pas=(p.pas||0)+dt*11;if(d<=s){p.x=x;p.y=y;p.r.shift();}else{p.x+=(x-p.x)/d*s;p.y+=(y-p.y)/d*s;}continue;}
  if(p.r){p.r=null;const f=p.sig;p.sig=null;if(f){f();continue;}}
  if(p.esp>0){p.esp-=dt;continue;}decide(p);}}
let revT=0;function revisa(){if(E.m!=='cap'||E.fin||E.ext||document.body.classList.contains('dia'))return;const c=CAPS[E.cap];if(c.m.map((_,i)=>hecha(i)).every(Boolean)){FX.s('gana');E.hec={};if(E.cap===CAPS.length-1){E.fin=1;charla(FINAL,()=>{llega(3);pop('Fin de la historia. La aldea es tuya: sigue cuanto quieras.');ui();});}else{E.cap++;charla(CAPS[E.cap].i,()=>pop('Hay edificios nuevos en Construir'));}guarda();ui();}}
// ---------- Lienzo ----------
const cv=$('cv'),ctx=cv.getContext('2d');let W=0,H=0,dpr=1,cx=0,cy=0,zo=1,zMin=.4,SUE=null,sueloE=-1,sueloM=-1,FX_=[],SEL=null;
const MX=N*TX+60,MY=70;
function mideC(){const r=cv.getBoundingClientRect();if(!r.width||!r.height)return;W=r.width;H=r.height;dpr=Math.min(2.500,devicePixelRatio||1);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);zMin=Math.max(.42,Math.min(W/900,H/560));lim();}
function lim(){zo=Math.max(zMin,Math.min(2.400,zo));cx=Math.max(-900,Math.min(900,cx));cy=Math.max(60,Math.min(N*TY*2-60,cy));}
const mundo=(x,y)=>[(x-W/2)/zo+cx,(y-H/2)/zo+cy],casilla=(u,v)=>[Math.floor((u/TX+v/TY)/2),Math.floor((v/TY-u/TX)/2)];
const pm=(x,y)=>pr(x+.5,y+.5);
function pintaSuelo(){const e=est(),S=1.5;if(!SUE){SUE=document.createElement('canvas');SUE.width=MX*2*S;SUE.height=(N*TY*2+MY*2)*S;}sueloE=e;sueloM=mov;const g=SUE.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,SUE.width,SUE.height);g.setTransform(S,0,0,S,MX*S,MY*S);
 const mancha=(f,r,c,dy=0,sm=1)=>{g.fillStyle=c;g.beginPath();for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(!f(x,y))continue;const a=semilla(K(x,y)*sm+7),[u,v]=pm(x,y);for(let i=0;i<9;i++){const t=i/9*6.283,q=r*(.88+a()*.24),X=u+Math.cos(t)*TX*q,Y=v+dy+Math.sin(t)*TY*q;i?g.lineTo(X,Y):g.moveTo(X,Y);}g.closePath();}g.fill('nonzero');};
 const ti=(x,y)=>{const t=TER[K(x,y)];return t===1||t===2;},hi=(x,y)=>TER[K(x,y)]===2;
 mancha(ti,2.150,'#A9C7D3',6);mancha(ti,1.700,'#BBD3DB',5,3);mancha(ti,1.200,tono(TIERRA,-.1),13);mancha(ti,1.200,TIERRA,8);mancha(ti,1.200,ARENA[e]);mancha(hi,1.150,tono(HIERBA[e],-.07),2);mancha(hi,1.120,HIERBA[e]);
 const a=semilla(5);for(let i=0;i<70;i++){const x=Math.floor(a()*N),y=Math.floor(a()*N);if(!hi(x,y)||!hi(x+1,y)||!hi(x,y+1))continue;const[u,v]=pm(x,y);elip(g,u,v,30+a()*40,12+a()*14,i%2?'rgba(255,255,230,.10)':'rgba(110,130,70,.09)');}
 for(let i=0;i<420;i++){const x=Math.floor(a()*N),y=Math.floor(a()*N);if(!hi(x,y))continue;const[u,v]=pr(x+a(),y+a());linea(g,[u,v],[u-2,v-4],e===3?'#CBD6DA':'rgba(125,135,75,.5)',1.300);linea(g,[u,v],[u+2.500,v-3.500],e===3?'#CBD6DA':'rgba(125,135,75,.5)',1.300);}
 if(E.cam.length){const f=(x,y)=>camS.has(K(x,y));mancha(f,.98,tono(CAMINO[e],-.16),1.500);mancha(f,.9,CAMINO[e],0,2);}
 {let x0=N,x1=0;for(let x=0;x<N;x++)if(TER[K(x,17)]===4){x0=Math.min(x0,x);x1=Math.max(x1,x);}caja(g,x0-.6,17.1,x1+1.600,18.9,1,6,'#A8764C');for(let x=x0-.4;x<x1+1.500;x+=.32)linea(g,pr(x,17.1,7),pr(x,18.9,7),'#8A5F3E',1.300);for(const y of[17.1,18.9]){for(let x=x0-.6;x<=x1+1.600;x+=.8)linea(g,pr(x,y,6),pr(x,y,18),'#7A5237',2.500);linea(g,pr(x0-.6,y,17),pr(x1+1.600,y,17),'#8A5F3E',2.500);}}
 {const[x,y]=MUE;caja(g,x-.1,y+.5,x+1.1,y+3.6,1,5,'#A8764C');for(let i=.7;i<3.500;i+=.35)linea(g,pr(x-.1,y+i,6),pr(x+1.1,y+i,6),'#8A5F3E',1.200);}}
const SPR={};function spr(k,w,h,ax,ay,f){let s=SPR[k];if(!s){const c=document.createElement('canvas');c.width=w*3;c.height=h*3;const g=c.getContext('2d');g.scale(3,3);g.translate(ax,ay);f(g);s=SPR[k]={c,w,h,ax,ay};}return s;}
const pon=(s,x,y,e=1)=>ctx.drawImage(s.c,x-s.ax*e,y-s.ay*e,s.w*e,s.h*e);
const edi=(k,s)=>spr('e'+k+(s?'n':''),220,190,110,115,g=>{EDI[k](g);if(!s)return;g.globalCompositeOperation='source-atop';const y=k==='centro'?-95:k==='campana'?-105:-32,q=g.createLinearGradient(0,y,0,y+(k==='centro'?85:58));q.addColorStop(0,'rgba(246,250,251,.95)');q.addColorStop(.55,'rgba(240,246,248,.55)');q.addColorStop(1,'rgba(240,246,248,0)');g.fillStyle=q;g.fillRect(-110,-115,220,190);});
const sArb=(a,s)=>spr('a'+a.k+s+(a.v%20),66,104,33,96,g=>arbol(g,a.k,s,a.v%20)),sRoca=n=>spr('r'+n,50,44,25,34,g=>roca(g,0,0,18,n)),sMata=(s,n)=>spr('m'+s+n,40,36,20,28,g=>mata(g,s,n));
function flota(x,y,t,k){FX_.push({t:'txt',x,y,s:t,k,v:0});}
let ico_={};function ico(k){return ico_[k]||(ico_[k]=(()=>{const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.scale(3,3);(ICO[k]||ICO.com)(g);return c.toDataURL();})());}
let edi_={};function icoE(k){return edi_[k]||(edi_[k]=(()=>{const c=document.createElement('canvas');c.width=240;c.height=216;const g=c.getContext('2d');const t=lado(k),z=t===1?3.2:t===3?1.350:k==='campana'?1.45:1.800;g.translate(120,t===1?150:k==='campana'?190-28*z*2+0:k==='huerto'?50:205-28*z*2);g.scale(z,z);EDI[k](g);return c.toDataURL();})());}
function trigo(b){const c=b.c||[];for(let i=0;i<9;i++){const v=c[i];if(!v)continue;const h=3+v*13,col=v>=1?'#E2BE55':v>.6?'#CDB95C':'#9DB36A';for(let j=0;j<9;j++){const[u,w]=pr(b.x+i%3+.18+(j%3)*.32,b.y+Math.floor(i/3)+.2+Math.floor(j/3)*.3),s=Math.sin(T*1.500+u*.05)*v*1.500;linea(ctx,[u,w],[u+s,w-h],col,2);if(v>.7)elip(ctx,u+s,w-h,1.900,3.200,v>=1?'#EBCB66':'#D3C265');}}}
function edificio(b){const o=lado(b.k),[u,v]=pr(b.x,b.y),s=edi(b.k,est()===3&&o>1&&b.k!=='huerto');if(bien(b)){if(b.k==='huerto'){pon(s,u,v);trigo(b);return;}pon(s,u,v);const f=b.id;
  if(b.k==='cabana'||b.k==='centro'||b.k==='horno'&&plantilla(b).some(p=>p.dentro)||b.k==='taberna')if(b.k!=='cabana'||noche()||est()===3)for(let i=0;i<4;i++){const t=(T*.25+i/4+f*.3)%1,[a,c]=b.k==='horno'?pr(b.x+1.6,b.y+1.450,34):b.k==='centro'?pr(b.x+1.700,b.y+.7,66):pr(b.x+.66,b.y+.66,50);elip(ctx,a+Math.sin(t*5+f)*4+t*7,c-t*30,3+t*5,2.500+t*4,`rgba(250,246,238,${(.5*(1-t)).toFixed(2)})`);}
  return;}
 // En obras: solar, andamio y el edificio que va subiendo
 const e=o/2;pol(ctx,[pr(b.x,b.y),pr(b.x+o,b.y),pr(b.x+o,b.y+o),pr(b.x,b.y+o)],'rgba(150,115,80,.55)','#8A5F3E',1.500);const alto=b.k==='campana'?112:o>1?70:46;if(b.ob>0){ctx.save();ctx.beginPath();const y1=v+o*28+8;ctx.rect(u-110,y1-(alto+o*20)*b.ob,220,300);ctx.clip();ctx.globalAlpha=.94;pon(s,u,v);ctx.restore();}
 if(b.k!=='huerto'&&o>1){const h=14+b.ob*(alto*.55);for(const[i,j]of[[.15,o-.15],[o-.15,o-.15],[o-.15,.15]])linea(ctx,pr(b.x+i,b.y+j),pr(b.x+i,b.y+j,h),'#8A5F3E',2.500);linea(ctx,pr(b.x+.15,b.y+o-.15,h*.8),pr(b.x+o-.15,b.y+o-.15,h*.8),'#A8764C',2);linea(ctx,pr(b.x+o-.15,b.y+o-.15,h*.8),pr(b.x+o-.15,b.y+.15,h*.8),'#A8764C',2);}
 const[a,c]=pr(b.x+e,b.y+e);ctx.fillStyle='rgba(74,59,52,.75)';ctx.beginPath();ctx.roundRect(a-18,c-6,36,8,4);ctx.fill();ctx.fillStyle='#F0CF5B';ctx.beginPath();ctx.roundRect(a-16.500,c-4.500,33*b.ob,5,2.500);ctx.fill();}
let halo=null;function luz(x,y,r,a){if(!halo){halo=document.createElement('canvas');halo.width=halo.height=64;const g=halo.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,205,120,.9)');q.addColorStop(.4,'rgba(255,190,100,.35)');q.addColorStop(1,'rgba(255,180,90,0)');g.fillStyle=q;g.fillRect(0,0,64,64);}ctx.globalAlpha=a;ctx.drawImage(halo,x-r,y-r*.8,r*2,r*1.600);ctx.globalAlpha=1;}
function dibuja(){if(!W||!E)return;const e=est();if(!SUE||sueloE!==e||sueloM!==mov)pintaSuelo();
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle=AGUA;ctx.fillRect(0,0,W,H);ctx.setTransform(dpr*zo,0,0,dpr*zo,dpr*(W/2-cx*zo),dpr*(H/2-cy*zo));
 const[x0,y0]=mundo(0,0),[x1,y1]=mundo(W,H);
 ctx.strokeStyle='rgba(255,255,255,.28)';ctx.lineWidth=2;ctx.lineCap='round';for(let i=0;i<60;i++){const u=((i*397)%2300)-1150,v=(i*211)%1150-60,q=Math.sin(T*.7+i);if(q<0||u<x0||u>x1||v<y0||v>y1)continue;ctx.globalAlpha=q;ctx.beginPath();ctx.moveTo(u-9*q,v);ctx.quadraticCurveTo(u,v-3,u+9*q,v);ctx.stroke();}ctx.globalAlpha=1;
 ctx.drawImage(SUE,-MX,-MY,MX*2,N*TY*2+MY*2);
 // La barca espera en el muelle
 {const[u,v]=pr(MUE[0]+1.900,MUE[1]+2.600+Math.sin(T)*.02);ctx.save();ctx.translate(u,v+Math.sin(T*1.300)*1.200);pol(ctx,[[-26,-6],[24,-14],[31,-9],[15,5],[-15,8]],'#8A5F3E');pol(ctx,[[-26,-6],[24,-14],[15,-4],[-13,1]],'#C49A6B');linea(ctx,[1,-6],[1,-46],'#6B4A32',2.500);pol(ctx,[[3,-45],[3,-14],[24,-17]],'#F6EAD2');pol(ctx,[[3,-45],[3,-30],[13,-31]],'#D98A4E');ctx.restore();}
 const L=[],m=70,ve=(u,v)=>u>x0-m&&u<x1+m&&v>y0-30&&v<y1+110;
 for(const b of E.ed)if(b.k==='huerto')edificio(b);else{const t=lado(b.k),[u,v]=pr(b.x+t/2,b.y+t/2);if(u>x0-130&&u<x1+130&&v>y0-60&&v<y1+150)L.push([b.x+b.y+t-.05,()=>edificio(b)]);}
 for(const a of E.arb){const[u,v]=pm(a.x,a.y);if(ve(u,v))L.push([a.x+a.y+1,()=>pon(sArb(a,e),u+(a.v%7)-3,v+(a.v%5)-2,(.35+a.g*.65)*(.92+(a.v%9)*.02))]);}
 for(const a of E.roca)if(a.n>0){const[u,v]=pm(a.x,a.y);if(ve(u,v))L.push([a.x+a.y+1,()=>pon(sRoca(e===3?1:0),u,v+6,.75+a.n/110)]);}
 for(const a of E.mata){const[u,v]=pm(a.x,a.y);if(ve(u,v))L.push([a.x+a.y+1,()=>pon(sMata(e,e===3?0:a.n),u,v+4)]);}
 for(const a of E.tum||[]){const[u,v]=pm(a.x,a.y);if(ve(u,v))L.push([a.x+a.y+1,()=>{elip(ctx,u+2,v+2,11,5,'rgba(70,60,50,.22)');ctx.fillStyle='#8F8C88';ctx.beginPath();ctx.roundRect(u-6,v-15,14,17,[7,7,1,1]);ctx.fill();ctx.fillStyle='#BDB9B2';ctx.beginPath();ctx.roundRect(u-8,v-15,13,17,[7,7,1,1]);ctx.fill();linea(ctx,[u-1.500,v-11],[u-1.500,v-4],'#8F8C88',1.500);linea(ctx,[u-4,v-9],[u+1,v-9],'#8F8C88',1.500);elip(ctx,u-6,v+3,2.200,1.800,'#D98F9B');elip(ctx,u-2,v+4,2.200,1.800,'#F0CF5B');}]);}
 for(const p of E.gen){if(p.dentro)continue;const[u,v]=pm(p.x,p.y);if(!ve(u,v))continue;L.push([p.x+p.y+1.050,()=>{const j=p.o&&E.ed.find(b=>b.id===p.o),an=p.r&&p.r.length;ctx.save();ctx.translate(u,v);if(p===SEL)elip(ctx,0,0,11,5.500,'rgba(255,240,170,.8)');persona(ctx,{c:p.c,of:j?j.k:'libre'},an?p.pas:0,p.act>0&&!p.cana?T*9:0,p.ll?p.ll[0]:p.ma,p.dir||1);if(p.cana){linea(ctx,[3,-11],[14,-22],'#7A5237',1.500);linea(ctx,[14,-22],[17,-1+Math.sin(T*3)],'rgba(255,255,255,.8)',.8);}if(debil(p)&&dif().h){const v=Math.max(.08,p.s/100);ctx.fillStyle='#FBF4E6';ctx.fillRect(-9,-36,18,5);ctx.fillStyle=p.s<30?'#BF3F33':'#E08A3C';ctx.fillRect(-8,-35,16*v,3);}ctx.restore();}]);}
 L.sort((a,b)=>a[0]-b[0]);for(const l of L)l[1]();
 for(const f of FX_){const[u,v]=pm(f.x,f.y);if(f.t==='cae'){ctx.save();ctx.translate(u,v);ctx.rotate(Math.min(1.400,f.v*f.v*3));ctx.globalAlpha=Math.max(0,1-Math.max(0,f.v-.7)*2);const s=sArb(f.a,e);pon(s,0,0,1);ctx.restore();}else if(f.t==='pol')for(let i=0;i<10;i++){const a=i*.63,d=20+f.v*38;elip(ctx,u-TX*0+Math.cos(a)*d,v-10+Math.sin(a)*d*.5-f.v*12,7*(1-f.v),6*(1-f.v),'rgba(240,225,195,.8)');}else{ctx.globalAlpha=Math.min(1,2.400-f.v*2);ctx.font='800 13px ui-rounded,system-ui,sans-serif';ctx.textAlign='center';ctx.lineWidth=3.500;ctx.strokeStyle='#FBF4E6';ctx.strokeText(f.s,u,v-30-f.v*18);ctx.fillStyle='#7A4A2A';ctx.fillText(f.s,u,v-30-f.v*18);ctx.globalAlpha=1;}}
 if(PON)fantasma();
 // Luz del día y de la noche
 const h=hora(),nk=h<.07?1-h/.07:h>.76?Math.min(1,(h-.76)/.09):0,oc=h>.64&&h<.84?1-Math.abs(h-.74)/.1:0;ctx.setTransform(dpr,0,0,dpr,0,0);if(oc>0){ctx.fillStyle=`rgba(240,140,70,${(oc*.17).toFixed(3)})`;ctx.fillRect(0,0,W,H);}
 if(nk>0){ctx.globalCompositeOperation='multiply';ctx.fillStyle=`rgb(${255-nk*135|0},${255-nk*115|0},${255-nk*62|0})`;ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='lighter';ctx.setTransform(dpr*zo,0,0,dpr*zo,dpr*(W/2-cx*zo),dpr*(H/2-cy*zo));for(const b of E.ed){if(!bien(b)||b.k==='huerto'||b.k==='flores'||b.k==='banco')continue;const t=lado(b.k),q=b.k==='farol'?pr(b.x+.5,b.y+.5,44):pr(b.x+t*.75,b.y+t*.7,10);luz(q[0],q[1],b.k==='farol'?62:44,nk*(b.k==='farol'?.75:.5));}ctx.globalCompositeOperation='source-over';ctx.setTransform(dpr,0,0,dpr,0,0);}
 // Nieve en invierno, hojas en otoño, pétalos en primavera
 if(e!==1){const c=e===3?'rgba(255,255,255,.85)':e===2?'#C98A5B':'#EBC3BC',n=e===3?60:12;ctx.fillStyle=c;for(let i=0;i<n;i++){const s=.5+(i*7%10)/14,x=((i*137+Math.sin(T*.8+i)*26+T*14*s)%(W+30)+W+30)%(W+30)-15,y=(i*89+T*32*s)%(H+20)-10;ctx.beginPath();if(e===3)ctx.arc(x,y,1.100+s*1.300,0,7);else ctx.ellipse(x,y,3.600,2,T*s+i,0,7);ctx.fill();}}}
// ---------- Construir ----------
let PON=null;
function vale(k,x,y){const t=lado(k);for(let j=0;j<t;j++)for(let i=0;i<t;i++){const a=x+i,b=y+j;if(!dentro(a,b))return'Se sale de la isla';const z=K(a,b);if(TER[z]!==2&&!(TER[z]===1&&(k==='pesca'||t===1)))return TER[z]===1?'En la arena no se sostiene':'Ahí hay agua';if(occ[z]===99999)return'Hay rocas';if(occ[z])return'Está ocupado';if(a===MUE[0]&&b===MUE[1])return'Tapa el muelle';}
 if(E.gen.length&&t>1&&!orilla(x,y,t).length)return'No se podría entrar';if(k==='pesca'){let ok=0;for(let j=-2;j<4&&!ok;j++)for(let i=-2;i<4;i++)if(dentro(x+i,y+j)&&!TER[K(x+i,y+j)])ok=1;if(!ok)return'Tiene que estar junto al agua';}return'';}
const RAD={tala:10,recol:13,cantera:11,vivero:7};
function fantasma(){if(PON.k==='camino')return;const t=lado(PON.k),mal=vale(PON.k,PON.x,PON.y),r=RAD[PON.k];if(r){const[u,v]=pr(PON.x+1,PON.y+1);ctx.strokeStyle='rgba(255,250,225,.75)';ctx.lineWidth=2.500;ctx.setLineDash([8,7]);ctx.beginPath();ctx.ellipse(u,v,r*TX*1.414,r*TY*1.414,0,0,7);ctx.stroke();ctx.setLineDash([]);}
 pol(ctx,[pr(PON.x,PON.y),pr(PON.x+t,PON.y),pr(PON.x+t,PON.y+t),pr(PON.x,PON.y+t)],mal?'rgba(200,70,55,.5)':'rgba(140,190,95,.6)',mal?'#BF3F33':'#fff',2);ctx.globalAlpha=.8;const[u,v]=pr(PON.x,PON.y);pon(edi(PON.k),u,v);ctx.globalAlpha=1;pol(ctx,[pr(PON.x,PON.y),pr(PON.x+t,PON.y),pr(PON.x+t,PON.y+t),pr(PON.x,PON.y+t)],mal?'rgba(200,70,55,.28)':'rgba(140,190,95,.2)',mal?'#BF3F33':'#F6FBE4',2.500);}
function textoPon(){if(!PON)return;if(PON.k==='camino'){$('pt').textContent=PON.q?'Pasa el dedo para quitar caminos':'Pasa el dedo para hacer caminos (gratis)';$('psi').textContent=PON.q?'Poner':'Quitar';$('psi').disabled=false;$('pno').textContent='Listo';return;}const m=vale(PON.k,PON.x,PON.y);$('pt').textContent=m||'Toca o arrastra para elegir sitio';$('psi').textContent='Aquí';$('psi').disabled=!!m||!puede(coste(PON.k));$('pno').textContent='Dejar';}
function coloca(k){cierra();SEL=null;document.body.classList.add('pon');if(k==='camino'){PON={k};return textoPon();}const t=lado(k),[u,v]=casilla(cx,cy);let m=null;for(let r=0;r<14&&!m;r++)for(let j=-r;j<=r&&!m;j++)for(let i=-r;i<=r;i++)if(Math.max(Math.abs(i),Math.abs(j))===r&&!vale(k,u+i,v+j)){m=[u+i,v+j];break;}m=m||[u,v];PON={k,x:m[0],y:m[1]};if(m)centra(m[0]+t/2,m[1]+t/2);textoPon();}
function centra(x,y){const[u,v]=pr(x,y);if(Math.abs(u-cx)*zo>W*.32||Math.abs(v-cy)*zo>H*.25){cx=u;cy=v;lim();}}
$('pno').onclick=()=>{PON=null;document.body.classList.remove('pon');FX.s('toca');guarda();ui();};
$('psi').onclick=()=>{if(!PON)return;if(PON.k==='camino'){PON.q=!PON.q;return textoPon();}const{k,x,y}=PON,q=coste(k);if(vale(k,x,y)||!puede(q))return;for(const r in q)E.res[r]-=q[r];const t=lado(k);let ta=0;for(let j=0;j<t;j++)for(let i=0;i<t;i++){const z=K(x+i,y+j),a=arbM.get(z);if(a){E.arb.splice(E.arb.indexOf(a),1);if(a.g>=1)ta++;}const c=E.cam.indexOf(z);if(c>=0)E.cam.splice(c,1);E.mata=E.mata.filter(m=>K(m.x,m.y)!==z);if(E.tum)E.tum=E.tum.filter(m=>K(m.x,m.y)!==z);}
 if(ta)suma('mad',ta);E.ed.push({id:E.nid++,k,x,y,ob:0,w:0});mapa();aparta();FX.s('pon');FX.vibra(10);const o=OBRA[k];if(!libres().length)pop('No hay nadie libre para construir: quita a alguien de su oficio');
 if(o.deco&&puede(coste(k))){PON.x+=1;textoPon();return;}PON=null;document.body.classList.remove('pon');guarda();ui();};
// Quien se quede encajado bajo un edificio nuevo sale a la casilla libre más cercana, y se recalculan los caminos
function aparta(){for(const p of E.gen){if(!pasa(Math.round(p.x),Math.round(p.y))){let m=null,q=1e9;for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(pasa(x,y)){const d=Math.hypot(x-p.x,y-p.y);if(d<q){q=d;m=[x,y];}}if(m)[p.x,p.y]=m;}if(p.r&&p.r.some(([x,y])=>!pasa(x,y))){const l=p.ll;para(p);p.ll=l;}}}
function quita(b){const q=OBRA[b.k].q;for(const r in q)E.res[r]=Math.min(Math.max(E.res[r],cabe()),E.res[r]+Math.floor(q[r]*(bien(b)?.5:1)));plantilla(b).forEach(p=>{para(p);p.o=0;});E.gen.forEach(p=>{if(p.casa===b.id){p.casa=0;p.dentro=0;p.zz=0;}});E.ed=E.ed.filter(o=>o!==b);mapa();casas();guarda();ui();}
function brocha(x,y){if(!dentro(x,y))return;const k=K(x,y),i=E.cam.indexOf(k);if(PON.q){if(i<0)return;E.cam.splice(i,1);}else{if(i>=0||occ[k]||TER[k]===0||TER[k]===4)return;const a=arbM.get(k);if(a)E.arb.splice(E.arb.indexOf(a),1);E.mata=E.mata.filter(m=>K(m.x,m.y)!==k);if(E.tum)E.tum=E.tum.filter(m=>K(m.x,m.y)!==k);E.cam.push(k);}mapa();FX.s('toca');}
// ---------- Dedos ----------
const PT=new Map();let ini=null,pin=0,pinta=0;
const xy=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top];};
cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}PT.set(e.pointerId,xy(e));if(PT.size===2){const[a,b]=[...PT.values()];pin=Math.hypot(a[0]-b[0],a[1]-b[1]);ini=null;pinta=0;return;}if(PT.size>1)return;const[x,y]=xy(e);ini={x,y,m:0};const c=casilla(...mundo(x,y));if(PON&&PON.k==='camino'){pinta=1;brocha(...c);}else if(PON){const t=lado(PON.k);ini.ll=c[0]>=PON.x-1&&c[0]<=PON.x+t&&c[1]>=PON.y-1&&c[1]<=PON.y+t;ini.d=[c[0]-PON.x,c[1]-PON.y];}});
cv.addEventListener('pointermove',e=>{const o=PT.get(e.pointerId);if(!o)return;const p=xy(e);PT.set(e.pointerId,p);if(PT.size===2){const[a,b]=[...PT.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;acerca(d/(pin||d),mx,my);pin=d;cx-=(p[0]-o[0])/2/zo;cy-=(p[1]-o[1])/2/zo;lim();return;}if(!ini&&!pinta)return;
 if(pinta){const n=Math.ceil(Math.hypot(p[0]-o[0],p[1]-o[1])/8);for(let i=1;i<=n;i++)brocha(...casilla(...mundo(o[0]+(p[0]-o[0])*i/n,o[1]+(p[1]-o[1])*i/n)));return;}
 ini.m=Math.max(ini.m,Math.hypot(p[0]-ini.x,p[1]-ini.y));if(ini.m<7)return;if(ini.ll){const c=casilla(...mundo(...p)),x=c[0]-ini.d[0],y=c[1]-ini.d[1];if(x!==PON.x||y!==PON.y){PON.x=x;PON.y=y;textoPon();}return;}cx-=(p[0]-o[0])/zo;cy-=(p[1]-o[1])/zo;lim();});
const suelta=e=>{if(!PT.has(e.pointerId))return;PT.delete(e.pointerId);if(PT.size)return;if(ini&&ini.m<7&&e.type==='pointerup'&&!pinta)toque(ini.x,ini.y);ini=null;pinta=0;};
cv.addEventListener('pointerup',suelta);cv.addEventListener('pointercancel',suelta);
function acerca(f,x,y){const a=mundo(x,y);zo*=f;lim();const b=mundo(x,y);cx+=a[0]-b[0];cy+=a[1]-b[1];lim();}
cv.addEventListener('wheel',e=>{e.preventDefault();const[x,y]=xy(e);acerca(Math.exp(-e.deltaY*.0015),x,y);},{passive:false});
function toque(x,y){const[u,v]=mundo(x,y);if(PON){const c=casilla(u,v),t=lado(PON.k);PON.x=c[0]-Math.floor(t/2);PON.y=c[1]-Math.floor(t/2);textoPon();FX.s('toca');return;}
 let m=null,q=15;for(const p of E.gen)if(!p.dentro){const[a,b]=pm(p.x,p.y),d=Math.hypot(a-u,b-9-v);if(d<q){q=d;m=p;}}if(m){SEL=m;FX.s('toca');const o=E.ed.find(b=>b.id===m.o);return pop(m.n+(o?', '+({tala:'leña',recol:'moras',pesca:'pesca',cantera:'piedra',huerto:'trigo',horno:'pan',vivero:'árboles',taberna:'taberna'})[o.k]:'')+': «'+(E.m==='cap'&&(m.sin||E.ham>.3)?DICE.hambre:E.m==='cap'&&(m.fr||E.frio)?DICE.frio:!m.casa?DICE.casa:DICHOS[(m.id+Math.floor(E.t*3))%DICHOS.length])+'»'+(dif().h&&debil(m)?' (salud '+Math.max(1,Math.round(m.s))+' %)':''));}SEL=null;
 let b=null;for(const dy of[0,18,38]){const c=casilla(u,v+dy);if(dentro(...c)){const o=Math.abs(occ[K(...c)]);if(o&&o!==99999){b=E.ed.find(z=>z.id===o);if(b)break;}}}if(b){FX.s('toca');return ficha(b);}
 const c=casilla(u,v+4);if(dentro(...c)){const r=E.roca.find(r=>r.n>0&&r.x===c[0]&&r.y===c[1]);if(r)return pop('Rocas: quedan '+r.n+' de piedra');const t=(E.tum||[]).find(t=>t.x===c[0]&&t.y===c[1]);if(t)pop('Aquí descansa '+t.n+'. Murió de '+t.de+' el día '+t.d);}}
// ---------- Paneles ----------
const img=(s,t='')=>`<img src="${s}" alt="${t}">`,precio=q=>{const k=Object.keys(q);return`<span class="cos">${k.length?k.map(r=>`<span class="${E.res[r]<q[r]?'mal':''}">${img(ico(r),RN[r])}${q[r]}</span>`).join(''):'Gratis'}</span>`;};
let abierta=null;
function hoja(t,f){abierta=f;$('hh').firstChild.textContent=t;f();$('hl').scrollTop=0;$('hoja').classList.add('on');}
function cierra(){abierta=null;$('hoja').classList.remove('on');}
$('hx').onclick=()=>{FX.s('toca');cierra();};$('hoja').onclick=e=>{if(e.target===$('hoja'))cierra();};
function lista(h,act){const L=$('hl');if(L._h===h)return;L._h=h;const s=L.scrollTop;L.innerHTML=h;L.scrollTop=s;L.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{FX.s('toca');act(b.dataset.a,b.dataset.b);});}
function construir(){hoja('Construir',()=>lista(`<button class="fila" data-a="camino">${img(ico('cam'))}<span><b>Camino</b><p>Se anda mucho más deprisa.</p></span><span class="cos">Gratis</span></button>`+Object.keys(OBRA).filter(k=>abierto(k)&&!(OBRA[k].uno&&E.ed.some(b=>b.k===k))).map(k=>`<button class="fila" data-a="${k}" ${puede(coste(k))?'':'style="opacity:.62"'}>${img(icoE(k))}<span><b>${OBRA[k].n}</b><p>${OBRA[k].d}</p></span>${precio(coste(k))}</button>`).join(''),k=>{if(k!=='camino'&&!puede(coste(k)))return pop('Aún faltan materiales');coloca(k);}));}
const paso=b=>{const n=plantilla(b).length,m=OBRA[b.k].p;return`<span class="paso"><button data-a="menos" data-b="${b.id}" ${n?'':'disabled'} aria-label="Quitar">−</button><b>${n}/${m}</b><button data-a="mas" data-b="${b.id}" ${n<m&&libres().length?'':'disabled'} aria-label="Añadir">+</button></span>`;};
function turno(a,id){const b=E.ed.find(b=>b.id===+id);if(b)asigna(b,a==='mas'?1:-1);abierta&&abierta();ui();}
const dias=()=>{const d=comida()/(E.gen.length*dif().com||1),k=E.gen.filter(debil).length;return` <b>Hay comida para ${d<1?'menos de un día':d<1.500?'1 día':Math.round(d)+' días'}.</b>${dif().h&&k?` <b style="color:#BF3F33">${k} ${k===1?'está débil: trabaja':'están débiles: trabajan'} más despacio.</b>`:''}`;};
function vecinos(){hoja('Vecinos',()=>{const l=E.ed.filter(b=>OBRA[b.k]&&OBRA[b.k].p&&bien(b)),s=E.gen.filter(p=>!p.casa).length;lista(`<p class="nota">${E.gen.length} vecinos, ${libres().length} libres para construir. ${s?s+(s===1?' duerme':' duermen')+' al raso.':'Todos tienen casa.'} Con cama libre, comida y buen ánimo, al amanecer llega gente.${dias()}</p>`+(l.length?l.map(b=>`<div class="fila">${img(icoE(b.k))}<span><b>${OBRA[b.k].n}</b><p>${b.av||plantilla(b).map(p=>p.n).join(' y ')||'Sin nadie'}</p></span>${paso(b)}</div>`).join(''):'<p class="nota">Cuando haya oficios, aquí repartes el trabajo.</p>'),turno);});}
function ficha(b){if(b.k==='centro')return despensa();const o=OBRA[b.k];let seg=0;hoja(o.n,()=>{if(!E.ed.includes(b))return cierra();const ob=!bien(b);lista(`<div class="fila">${img(icoE(b.k))}<span><p>${ob?'En obras: '+Math.round(b.ob*100)+' %. '+(libres().length?'':'No hay nadie libre para construir.'):b.k==='cabana'?'Viven aquí: '+(E.gen.filter(p=>p.casa===b.id).map(p=>p.n).join(', ')||'nadie todavía')+'.':b.av||o.d}</p></span>${!ob&&o.p?paso(b):''}</div><button class="sua" data-a="quita">${seg?'¿Seguro? Toca otra vez para quitarlo':'Quitar'+(o.deco?'':ob?' (devuelve todo)':' (devuelve la mitad)')}</button>`,(a,id)=>{if(a!=='quita')return turno(a,id);if(!seg&&!o.deco){seg=1;return abierta();}quita(b);cierra();});});}
function despensa(){hoja('Despensa',()=>lista(`<p class="nota">Caben ${cabe()} de cada cosa. Cada vecino come ${dif().com===3?'tres':'dos'} veces al día.${dias()}${E.m==='cap'?(' En invierno, cada cabaña gasta '+(dif().l+'').replace('.',',')+' de madera al día.')+(dif().pasa?' Las moras y el pescado se estropean poco a poco; el pan no.':''):''}</p>`+Object.keys(RN).map(k=>`<div class="fila" style="grid-template-columns:34px 1fr auto">${img(ico(k==='bay'||k==='pez'||k==='pan'?'com':k)).replace('<img','<img style="width:34px;height:34px"')}<b>${RN[k]}</b><b>${E.res[k]}</b></div>`).join(''),()=>{}));}
function diario(){hoja('Diario',()=>lista((E.m==='lib'?'<p class="nota">Aldea libre: sin capítulos, y ni el hambre ni el frío echan a nadie.</p>':CAPS.map((c,i)=>i>E.cap?'':`<div class="fila" style="grid-template-columns:1fr"><span><b>${i+1}. ${c.t}</b><p>${i<E.cap||E.fin?'Conseguido':c.m.map((m,j)=>(hecha(j)?'✓ ':'· ')+m[0]+(hecha(j)?'':' ('+Math.min(mide(m[1]),m[2])+'/'+m[2]+')')).join('<br>')}</p></span></div>`).reverse().join(''))+(E.mu.length?`<p class="nota">Descansan junto a la iglesia: ${lista_(E.mu.slice(-12).map(m=>m.n))}${E.mu.length>12?', y '+(E.mu.length-12)+' más':''}.</p>`:'')+(E.m==='cap'?`<button class="sua" data-a="difi">Dificultad: ${DIFI[E.d].n}</button>`:'')+'<button class="sua" data-a="modo">Cambiar de modo</button>',a=>{cierra();a==='difi'?dific():modos();}));}
function modos(){guarda();const op=(m,t,d)=>{const e=carga(m);return`<button class="op" data-m="${m}"><b>${t}</b><span>${d}</span>${e?`<span style="color:#5E7A36;margin-top:4px">${e.ext?'La aldea quedó vacía':`Seguir: ${e.gen.length} vecinos, día ${Math.floor(e.t)+1}${m==='cap'?', '+DIFI[e.d].n.toLowerCase():''}`}</span>`:''}</button>`;};const M=$('modos');M.firstChild.innerHTML=`<h1>Aldea</h1><p>Una isla, cinco vecinos y una barca que ya no da para más.</p>${op('cap','Historia','Siete capítulos y cuatro dificultades. Si repartes mal el trabajo, la aldea puede morir.')}${op('lib','Aldea libre','Todo abierto desde el principio y sin agobios: solo construir.')}<p style="font-size:13px">Cada modo guarda su propia aldea.</p>${carga('cap')||carga('lib')?'<button class="sua" id="borra">Empezar una aldea de cero</button>':''}`;M.classList.add('on');M.querySelectorAll('.op').forEach(b=>b.onclick=()=>{if(b.dataset.m==='cap'&&!carga('cap'))return dific();M.classList.remove('on');FX.s('sube',2);entra(b.dataset.m);});
 const z=$('borra');let a=0;if(z)z.onclick=()=>{if(a===0){a=1;z.outerHTML='<span class="dosb" style="display:grid;gap:8px"></span>';const s=M.querySelector('.dosb');for(const m of['cap','lib'])if(carga(m)){const b=document.createElement('button');b.className='sua';b.textContent='Borrar la de '+(m==='cap'?'Historia':'Aldea libre');let c=0;b.onclick=()=>{if(!c){c=1;b.textContent='¿Seguro? Se pierde. Toca otra vez';return;}LS.set(clave(m),'');if(E&&E.m===m)E=null;modos();};s.append(b);}}};}
let cola=[],alFin=null;function charla(l,f){if(E.mu.length){const m=E.mu.map(m=>m.n).filter(n=>FUND.includes(n)),v=l.filter(([q,t])=>!m.includes(QUIEN[q])&&!m.some(n=>t.includes(n)&&!t.startsWith('No había')&&!t.startsWith('La noche')));l=v.length?v:[['diario','Falta quien lo cuente. En el diario de la aldea están apuntadas las próximas tareas.']];}cola=l.slice();alFin=f;cierra();PON=null;document.body.classList.remove('pon');document.body.classList.add('dia');$('dia').classList.add('on');sigue();}
function sigue(){const l=cola.shift(),D=$('dia');if(!l){D.classList.remove('on');document.body.classList.remove('dia');const f=alFin;alFin=null;f&&f();return;}const c=D.querySelector('canvas'),g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,168,168);g.scale(1.680,1.680);if(QUIEN[l[0]])retrato(g,l[0]);else{g.scale(3,3);ICO.libro(g);}D.querySelector('b').textContent=QUIEN[l[0]]||'El diario';D.querySelector('p').textContent=l[1];FX.s('toca');}
$('dia').onclick=sigue;
$('vel').onclick=()=>{vel=vel===1?2:vel===2?4:vel===4?0:1;FX.s('toca');ui();};
{const B=[['casa','Construir',construir],['cam','Caminos',()=>coloca('camino')],['gen','Vecinos',vecinos],['com','Despensa',despensa],['libro','Diario',diario]];for(const[i,t,f]of B){const b=document.createElement('button');b.className='pap';b.innerHTML=img(ico(i))+t;b.onclick=()=>{FX.s('toca');f();};$('bar').append(b);}}
let uiA='';
function pinta_(id,h){const e=$(id);if(e._h!==h){e._h=h;e.innerHTML=h;}}
function ui(){if(!E)return;pinta_('hora',`${ESTA[est()]}<br>Día ${Math.floor(E.t)%PORE+1} de ${PORE}<i><b style="width:${Math.round(hora()*25)*4}%"></b></i>`);const n=E.gen.length,c=comida();
 pinta_('res',[['com',c,c<n*2],['mad',E.res.mad,0],...(E.res.pie||abierto('cantera')?[['pie',E.res.pie,0]]:[]),...(abierto('huerto')?[['tri',E.res.tri,0]]:[]),['gen',n+'/'+camas(),n>camas()],['ani',Math.round(E.ani),E.ani<40]].map(([k,v,m])=>`<span class="${m?'mal':''}">${img(ico(k),{com:'Comida',gen:'Vecinos y camas',ani:'Ánimo'}[k]||RN[k])}${v}</span>`).join(''));
 pinta_('vel',vel?'x'+vel:'II');const M=$('meta');M.style.display=E.m==='cap'&&!E.fin?'':'none';if(E.m==='cap'&&!E.fin)pinta_('meta',`<b>${CAPS[E.cap].t}</b>`+CAPS[E.cap].m.map((m,i)=>hecha(i)?`<s>${m[0]}</s>`:`${m[0]} ${Math.min(mide(m[1]),m[2])}/${m[2]}`).join('<br>'));if(abierta)abierta();}
$('meta').onclick=()=>{FX.s('toca');diario();};
// ---------- Bucle ----------
let ult=0,ta=0,tg=0;
function tic(dt){const n=Math.max(1,Math.ceil(dt/.1));for(let i=0;i<n;i++)vive(dt/n);}
function bucle(t){requestAnimationFrame(bucle);const dt=Math.min(.06,(t-ult)/1000||0);ult=t;if(document.hidden||!W||!cv.clientWidth||!E)return;T+=dt;const quieto=$('modos').classList.contains('on')||$('dia').classList.contains('on')||$('hoja').classList.contains('on')||PON&&PON.k!=='camino';if(vel&&!quieto)tic(dt*vel);
 for(const f of FX_)f.v+=dt*(f.t==='txt'?.9:f.t==='pol'?1.500:1);FX_=FX_.filter(f=>f.v<(f.t==='pol'?1:1.200));dibuja();ta+=dt;tg+=dt;if(ta>.4){ta=0;ui();revisa();}if(tg>8){tg=0;guarda();}}
new ResizeObserver(mideC).observe(cv);mideC();
addEventListener('message',e=>{if(e.data==='pause')guarda();});addEventListener('pagehide',guarda);document.addEventListener('visibilitychange',()=>{if(document.hidden)guarda();});
{const m=LS.get('aldeaModo');if(m&&carga(m))entra(m);else{E=nueva('cap');sinG=1;mapa();const c=pr(16,17);cx=c[0];cy=c[1];zo=.9;ui();modos();}}
$('modos').addEventListener('click',()=>{if(sinG){sinG=0;E=null;}},true);
requestAnimationFrame(bucle);
