// ================= Utilidades y datos =================
const LS={get(k){try{return localStorage.getItem(k)}catch(_){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(_){}}};
const $=id=>document.getElementById(id),azar=n=>Math.floor(Math.random()*n),ahora=()=>Date.now()/1000;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// n nombre, t segundos, v precio de venta, c semilla, x experiencia, l nivel
const CUL={trigo:{n:'Trigo',t:20,v:4,c:0,x:1,l:1},zanahoria:{n:'Zanahoria',t:45,v:9,c:3,x:2,l:1},tomate:{n:'Tomate',t:90,v:15,c:5,x:3,l:2},fresa:{n:'Fresa',t:150,v:22,c:7,x:4,l:3},maiz:{n:'Maíz',t:240,v:32,c:10,x:6,l:4},calabaza:{n:'Calabaza',t:360,v:48,c:15,x:8,l:5},girasol:{n:'Girasol',t:480,v:62,c:20,x:10,l:6},lavanda:{n:'Lavanda',t:600,v:78,c:25,x:12,l:7}};
const ANI={gallina:{n:'Gallina',d:'huevo',t:60,p:80,l:1,max:5},vaca:{n:'Vaca',d:'leche',t:180,p:280,l:3,max:2},oveja:{n:'Oveja',d:'lana',t:300,p:420,l:5,max:2}};
const PRO={huevo:{n:'Huevos',v:14,x:2,l:1},leche:{n:'Leche',v:34,x:4,l:3},lana:{n:'Lana',v:52,x:6,l:5}};
const COC={pan:{n:'Pan',q:{trigo:3},t:20,v:20,x:4,l:1},zumo:{n:'Zumo',q:{zanahoria:3},t:30,v:40,x:5,l:1},tortilla:{n:'Tortilla',q:{huevo:2,tomate:1},t:40,v:64,x:7,l:2},mermelada:{n:'Mermelada',q:{fresa:3},t:60,v:92,x:9,l:3},bizcocho:{n:'Bizcocho',q:{trigo:3,huevo:1,leche:1},t:90,v:95,x:11,l:4},crema:{n:'Crema',q:{calabaza:1,leche:1},t:100,v:118,x:12,l:5},bufanda:{n:'Bufanda',q:{lana:2},t:150,v:148,x:14,l:6},ramo:{n:'Ramo',q:{girasol:1,lavanda:2},t:60,v:300,x:16,l:7}};
const IT={...CUL,...PRO,...COC};
const VEC=[['Pura','Es para la merienda de esta tarde.'],['Nico','He invitado a mis primos y no tengo nada.'],['Olmo','Quiero dar una sorpresa en casa.'],['Vega','Lo tuyo sabe mejor que lo de nadie.']];
const FRA=['Sin prisa, cuando puedas.','¡Me acordé de ti!','Hoy apetece algo rico.','Te guardo un sitio en la mesa.'];
const METAS=[['Planta 3 bancales','plantar',3,20],['Recoge 3 cosechas','coger',3,20],['Acaricia a tu mascota','mimo',1,15],['Hornea un pan','cocina',1,30],['Entrega un pedido','pedido',1,40],['Coloca una decoración','deco',1,40],['Riega 10 plantas','regar',10,40],['Recoge 5 huevos','huevo',5,50],['Entrega 5 pedidos','pedido',5,90],['Amplía el huerto','huerto',1,80],['Recoge 80 cosechas','coger',80,120],['Cocina 12 recetas','cocina',12,150],['Coloca 10 decoraciones','deco',10,200],['Recoge 10 botellas de leche','leche',10,200],['Entrega 25 pedidos','pedido',25,350],['Recoge 400 cosechas','coger',400,500],['Coloca 30 decoraciones','deco',30,800]];
const NC=6,NF=5,HW=36,HH=18,F0=[-18,338];
const casilla=i=>[F0[0]+(i%NC-Math.floor(i/NC))*HW,F0[1]+(i%NC+Math.floor(i/NC)+1)*HH];
const falta=l=>14+l*l*14,PH=[0,0,0,90,180,320]; // precio de ampliar a la fila n
// ================= Estado =================
function nuevo(){return{v:1,din:40,xp:0,niv:1,inv:{},filas:2,pl:Array(30).fill(null),ani:[{k:'gallina',t:ahora()-40},{k:'gallina',t:ahora()-10}],coc:null,ped:[],deco:[{k:'cerezo',x:-236,y:300},{k:'flores',x:-60,y:318},{k:'banco',x:-216,y:478},{k:'farol',x:226,y:460}],alm:{},c:{},meta:0,sel:'trigo',mas:null,luz:'auto',est:'prim',van:0};}
let E;try{E=JSON.parse(LS.get('granjitaSave')||'null')}catch(_){}
E=E&&E.v===1?{...nuevo(),...E}:nuevo();
// Si el reloj del móvil se ha movido hacia atrás, nada se queda esperando de más
{const h=ahora();for(const p of E.pl)if(p&&p.t>h)p.t=h;for(const a of E.ani)if(a.t>h)a.t=h;if(E.coc&&E.coc.t>h)E.coc.t=h;}
let gT=0;const guarda=()=>{clearTimeout(gT);gT=setTimeout(guardaYa,250)};function guardaYa(){LS.set('granjitaSave',JSON.stringify(E));LS.set('bsGranjita',E.niv);}
const cuenta=(k,n=1)=>{E.c[k]=(E.c[k]||0)+n;pintaMeta();};
const nPl=()=>E.filas*NC,lista=p=>p&&ahora()-p.t>=CUL[p.k].t,frac=p=>Math.min(1,(ahora()-p.t)/CUL[p.k].t);
const aLista=a=>ahora()-a.t>=ANI[a.k].t;
function xp(n){E.xp+=n;while(E.xp>=falta(E.niv)){E.xp-=falta(E.niv);E.niv++;const r=20+E.niv*15;E.din+=r;const nv=[...Object.values(CUL),...Object.values(COC),...Object.values(ANI),...Object.values(DECO)].filter(o=>o.l===E.niv).map(o=>o.n);SON.toca('sube');fiesta();pop('¡Nivel '+E.niv+'! +'+r+' monedas'+(nv.length?'. Nuevo: '+nv.join(', '):''));}ui();}
function gana(n){E.din+=n;SON.toca('moneda');ui();}
function pop(t){document.querySelectorAll('.pop').forEach(e=>e.remove());const d=document.createElement('div');d.className='pop';d.textContent=t;$('wrap').append(d);setTimeout(()=>d.remove(),2800);}
function nuevoPedido(){const h=Object.keys(IT).filter(k=>IT[k].l<=E.niv&&(!PRO[k]||E.ani.some(a=>ANI[a.k].d===k))&&(!COC[k]||Object.keys(COC[k].q).every(q=>!PRO[q]||E.ani.some(a=>ANI[a.k].d===q))));const q={},m=1+azar(2);for(let i=0;i<m;i++){const k=h[azar(h.length)];q[k]=COC[k]?1+azar(2):2+azar(3);}
 const val=Object.entries(q).reduce((s,[k,n])=>s+IT[k].v*n,0),w=azar(4);return{q,w,f:Math.random()<.5?VEC[w][1]:FRA[azar(4)],pago:Math.round(val*1.5/5)*5+5,x:Object.entries(q).reduce((s,[k,n])=>s+IT[k].x*n,3)};}
if(!E.ped.length)E.ped=[{q:{trigo:3},w:0,f:'¡Hola! Me hace falta un poquito de trigo.',pago:25,x:6},{q:{zanahoria:2},w:1,f:'Son para la burra del abuelo.',pago:35,x:7},{q:{pan:1},w:2,f:VEC[2][1],pago:40,x:8}];
const puede=p=>Object.entries(p.q).every(([k,n])=>(E.inv[k]||0)>=n);
// ================= Sonido: cajita de música, pájaros de día y grillos de noche =================
const SON=(()=>{let ac,ef,mu,on=LS.get('granjitaSon')!=='0',sig=0,paso=0,par=false,racha=0,rt=0;const f=n=>440*2**((n-69)/12);
 const nota=(n,t,d,v,tipo='sine',dst=ef)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=tipo;o.frequency.value=f(n);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0006,t+d);o.connect(g);g.connect(dst);o.start(t);o.stop(t+d+.05);};
 const AC=[[53,60,64,69,72],[52,59,62,67,71],[50,57,60,65,69],[48,55,60,64,71],[53,60,64,69,72],[55,59,62,65,71],[48,55,59,64,67],[48,55,60,64,67]],PEN=[72,74,76,79,81,84];
 function musica(){if(!ac||!on||par||ac.state!=='running')return;if(sig<ac.currentTime)sig=ac.currentTime+.1;const nk=noche()>.5;while(sig<ac.currentTime+1.5){const a=AC[(paso>>3)%8],b=paso%8,s=nk?.42:.36;if(!b){nota(a[0]-12,sig,3.6,.12,'sine',mu);a.slice(1).forEach((n,i)=>nota(n,sig+i*.05,3,.035,'triangle',mu));}
   if([0,3,4,6].includes(b)?Math.random()<.72:Math.random()<.2){const n=Math.random()<.6?a[1+azar(4)]+12:PEN[azar(6)];nota(n,sig,1.7,.075,'sine',mu);nota(n+12,sig,.6,.018,'sine',mu);}
   if(Math.random()<.035){const z=sig+Math.random();if(nk)for(let i=0;i<5;i++)nota(104,z+i*.07,.05,.012,'sine',mu);else for(let i=0;i<3+azar(3);i++)nota(94+azar(8),z+i*.11,.09,.018,'sine',mu);}sig+=s;paso++;}}
 const ruido=(d,v,fr,t=ac.currentTime)=>{const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length)**2;const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();q.type='bandpass';q.frequency.value=fr;g.gain.value=v;s.buffer=b;s.connect(q);q.connect(g);g.connect(ef);s.start(t);};
 const EF={plantar(){ruido(.13,.6,420)},regar(){ruido(.35,.3,2300)},coger(t){racha=t-rt<1.2?Math.min(12,racha+1):0;rt=t;nota(72+[0,2,4,7,9,12,14,16,19,21,24,26,28][racha],t,.35,.2,'triangle');},moneda(t){nota(84,t,.3,.12);nota(88,t+.07,.4,.12);nota(91,t+.14,.5,.1);},sube(t){[72,76,79,84,88].forEach((n,i)=>nota(n,t+i*.1,.9,.16,'triangle'));},toque(t){nota(79,t,.09,.1)},mimo(t){nota(76,t,.3,.14);nota(83,t+.1,.4,.14);},pon(t){ruido(.08,.5,300);nota(67,t,.2,.16,'triangle');},motor(t){for(let i=0;i<9;i++)ruido(.08,.35,170,t+i*.09);}};
 const abre=()=>{if(!on||par)return;if(!ac){const K=window.AudioContext||window.webkitAudioContext;if(!K)return;try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(_){}ac=new K();ef=ac.createGain();mu=ac.createGain();ef.gain.value=.5;mu.gain.value=.55;ef.connect(ac.destination);mu.connect(ac.destination);setInterval(musica,300);}if(ac.state!=='running')ac.resume().catch(()=>{});};
 return{abre,toca(k){if(ac&&on&&!par&&ac.state==='running')EF[k](ac.currentTime)},get on(){return on},cambia(){on=!on;LS.set('granjitaSon',on?'1':'0');on?abre():ac&&ac.suspend();},para(){par=true;ac&&ac.suspend()},sigue(){par=false}};})();
addEventListener('pointerdown',()=>{SON.sigue();SON.abre()},true);
addEventListener('message',e=>{if(e.data==='pause'){SON.para();guardaYa();}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){SON.para();guardaYa();}});addEventListener('pagehide',guardaYa);
// ================= Luz: sigue la hora real, o la que se elija =================
const LUZ={auto:'La hora real',dia:'De día',tarde:'Atardecer',noche:'De noche'},EST={prim:'Primavera',ver:'Verano',oto:'Otoño',inv:'Invierno'};
const hora=()=>{if(E.luz==='dia')return 12;if(E.luz==='tarde')return 19.6;if(E.luz==='noche')return 23;const d=new Date();return d.getHours()+d.getMinutes()/60;};
const lim=(a,b,x)=>Math.max(0,Math.min(1,(x-a)/(b-a)));
const noche=()=>{const h=hora();return h<12?1-lim(6.3,7.8,h):lim(19.8,21.3,h);};
const ocaso=()=>{const h=hora();return h<12?lim(6,7,h)*(1-lim(7.4,9,h)):lim(18,19.3,h)*(1-lim(20,21.2,h));};
// ================= Lienzo, cámara y dibujos guardados =================
const cv=$('cv'),g=cv.getContext('2d');let W=0,H=0,dpr=1,Z=1,cx=0,cy=430,zMin=.5,res=2;const SPR=new Map();
function medir(){const r=cv.getBoundingClientRect();if(!r.width||!r.height)return;const pri=!W;W=r.width;H=r.height;dpr=Math.min(3,devicePixelRatio||1);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);zMin=Math.min(W/640,H/920);const n=Math.min(3.2,dpr*1.35);if(n!==res){res=n;SPR.clear();suelo=null;}if(pri){Z=Math.max(zMin,Math.min(1.25,Math.max(W/455,zMin*1.25)));cy=410;}cam();}
function cam(){Z=Math.max(zMin,Math.min(2.2,Z));const mx=Math.max(0,330-W/2/Z),a=H/2/Z,t=-40,b=960;cx=Math.max(-mx,Math.min(mx,cx));cy=b-t<a*2?(t+b)/2:Math.max(t+a,Math.min(b-a,cy));}
new ResizeObserver(medir).observe(cv);
function spr(k,w,h,ox,oy,fn){let s=SPR.get(k);if(!s){const c=document.createElement('canvas');c.width=Math.ceil(w*res);c.height=Math.ceil(h*res);const x=c.getContext('2d');x.scale(res,res);x.translate(ox,oy);fn(x);s={c,w,h,ox,oy};SPR.set(k,s);}return s;}
function pon(s,x,y,sx=1,sy=1){if(sx===1&&sy===1)return g.drawImage(s.c,x-s.ox,y-s.oy,s.w,s.h);g.save();g.translate(x,y);g.scale(sx,sy);g.drawImage(s.c,-s.ox,-s.oy,s.w,s.h);g.restore();}
const sIco=k=>spr('i'+k,56,72,28,46,c=>ICO[k](c));
const SRC={};function ico(k,t=40){if(!SRC[k]){const c=document.createElement('canvas');c.width=c.height=132;const x=c.getContext('2d');x.scale(2.2,2.2);
  if(DECO[k]){const m=/cerezo|frutal|globo/.test(k)?.62:/farol|arco|casita|columpio|espanta/.test(k)?.72:.85;x.translate(30,54);x.scale(m,m);DECO[k].f(x,E.est);}else if(BI[k]){x.translate(k==='vaca'?27:30,52);const m=k==='vaca'?.84:1.1;x.scale(m,m);BI[k](x,0,0);}else if(k[0]==='@'){x.translate(30,30);x.scale(1.15,1.15);carita(x,+k[1]);}else{x.translate(30,/trigo|lavanda/.test(k)?39:30);const m=/trigo|lavanda/.test(k)?.9:1.08;x.scale(m,m);ICO[k](x);}SRC[k]=c.toDataURL();}
 return`<img src="${SRC[k]}" width="${t}" height="${t}" alt="">`;}
// ================= La isla =================
const ISLA=[[0,14],[305,160],[305,720],[0,872],[-305,720],[-305,160]],PRA=[-165,600,122,61],EST_=[172,616,96,46];
const contorno=(dy=0,m=0)=>{const p=new Path2D(),q=ISLA.map(([x,y])=>[x-Math.sign(x)*m,y+dy+(y<100?m:y>800?-m:0)]);p.moveTo((q[5][0]+q[0][0])/2,(q[5][1]+q[0][1])/2);q.forEach((a,i)=>{const b=q[(i+1)%6];p.arcTo(a[0],a[1],b[0],b[1],90);});p.closePath();return p;};
const dentro=(x,y,m=26)=>Math.abs(x)<305-m&&y>14+m+Math.abs(x)*.48&&y<872-m-Math.abs(x)*.5;
const enCampo=(x,y,m=0)=>{const a=(x-F0[0])/HW,b=(y-F0[1])/HH,u=(a+b)/2,v=(b-a)/2;return u>-m&&u<NC+m&&v>-m&&v<NF+m;};
let suelo=null,sueloK='';
function pintaSuelo(){const s=Math.min(2.2,res),c=document.createElement('canvas');c.width=680*s;c.height=980*s;const x=c.getContext('2d');x.scale(s,s);x.translate(340,20);const[P,O,L]=PASTO[E.est];let sm=9;const r=()=>(sm=sm*16807%2147483647)/2147483647;
 x.fillStyle='#8E5D44';x.fill(contorno(52,6));x.fillStyle='#B9805A';x.fill(contorno(34,2));x.fillStyle='#D09A6E';x.fill(contorno(20));x.save();x.clip(contorno(50,6));for(let i=0;i<60;i++){const a=-300+i*10+r()*8,y=Math.min(872-Math.abs(a)*.5,740)+24+r()*22;el(x,a,y,3+r()*4,2+r()*2,i%2?'#A06E4C':'#E0B389',null);}x.restore();
 x.fillStyle=O;x.fill(contorno(8));x.fillStyle=P;x.fill(contorno());x.save();x.clip(contorno());
 for(let i=0;i<46;i++)el(x,-310+r()*620,20+r()*850,20+r()*46,9+r()*18,r()<.5?L+'66':O+'44',null);
 const cam=(p,w)=>{for(const[k,a]of[[OUT+'55',w+5],['#E3C48F',w+3],['#F5E2B4',w]]){x.beginPath();p.forEach((q,i)=>i?x.quadraticCurveTo(...q):x.moveTo(...q));x.strokeStyle=k;x.lineWidth=a;x.lineCap=x.lineJoin='round';x.stroke();}};
 // carretera
 x.save();for(const[k,a]of[[OUT,64],['#E9DFCF',60],[OUT+'66',49],['#8F8C98',47]]){x.beginPath();x.moveTo(-420,592);x.lineTo(120,862);x.strokeStyle=k;x.lineWidth=a;x.stroke();}x.setLineDash([16,14]);x.beginPath();x.moveTo(-420,592);x.lineTo(120,862);x.strokeStyle='#FFF6DC';x.lineWidth=3;x.stroke();x.restore();
 cam([[-95,276],[-60,310,-34,326],[0,322,6,232]],22);cam([[-34,326],[30,326,92,298]],20);cam([[92,298],[190,340,222,420],[242,490,120,524],[40,552,28,640],[24,700,30,752]],24);cam([[-34,326],[-190,372,-232,430],[-246,490,-168,528]],20);cam([[28,640],[-20,672,-100,632]],18);
 // bancales
 const a=casilla(0),q=[[F0[0],F0[1]-7],[F0[0]+NC*HW+12,F0[1]+NC*HH],[F0[0]+(NC-NF)*HW,F0[1]+(NC+NF)*HH+7],[F0[0]-NF*HW-12,F0[1]+NF*HH]];pt(x,q,O,null);
 // estanque
 const[ex,ey,ew,eh]=EST_;el(x,ex,ey,ew+7,eh+6,'#EAD7A8',OUT+'88',2);el(x,ex,ey+2,ew,eh,gr(x,ey-eh,ey+eh,'#6EC3E8','#9ADDF2'),'#4C9CC4',2);el(x,ex-10,ey-8,ew*.6,eh*.45,'rgba(255,255,255,.18)',null);for(const[i,j,s]of[[-46,12,1],[40,-16,.8],[54,16,1.1],[-20,-24,.7]]){x.beginPath();x.moveTo(ex+i,ey+j);x.ellipse(ex+i,ey+j,13*s,6.5*s,0,.4,5.9);x.closePath();x.fillStyle='#7CC95A';x.fill();x.strokeStyle=OUT;x.lineWidth=1.3;x.stroke();if(s>=1)flor(x,ex+i-3,ey+j-4,6,'#FFB3CC');}
 for(const[i,j]of[[-98,-12],[-90,18],[-64,38],[96,-10],[84,28],[30,50]]){for(const k of[-.35,0,.35]){x.save();x.translate(ex+i,ey+j);x.rotate(k);ln(x,[[0,3],[0,-15]],'#5DA444',2.2);rr(x,-1.800,-20,3.6,8,1.8,'#A9744C',null);x.restore();}el(x,ex+i+9,ey+j+4,6,4,'#D5CDC6',OUT,1.3);}
 // matitas y florecillas sueltas
 for(let i=0;i<230;i++){const X=-300+r()*600,Y=24+r()*840;if(enCampo(X,Y,.5)||((X-ex)/110)**2+((Y-ey)/60)**2<1||Math.abs(Y-(592+(X+420)/2))<42)continue;const k=x.getImageData((X+340)*s|0,(Y+20)*s|0,1,1).data;if(k[0]>235&&k[2]<200)continue;if(i%4||E.est==='inv'){ln(x,[[X-3,Y-4],[X,Y],[X+1,Y-6]],O,1.7);ln(x,[[X,Y],[X+4,Y-4]],O,1.7);}else flor(x,X,Y,3.6,E.est==='oto'?['#F0953F','#E8705F','#FFD55A'][i%3]:['#fff','#FFB3CC','#FFE27A','#D9C4F7'][(i>>2)%4]);}
 x.restore();x.strokeStyle=OUT;x.lineWidth=2;x.stroke(contorno(0));suelo=c;sueloK=E.est;}
const EDI={casa:{x:-148,y:286,r:[-245,-45,115,285]},granero:{x:150,y:302,r:[45,245,120,300]},molino:{x:6,y:222,r:[-34,46,100,232]},puesto:{x:30,y:776,r:[-26,86,676,780]},gallinero:{x:-206,y:606,r:[-250,-166,535,608]}};
const FIJOS=[['a',-190,146,1],['p',-262,196],['p',-226,176],['p',-92,96],['a',-52,84,0],['p',62,86],['a',92,104,1],['p',252,190],['a',276,232,0],['a',-276,408,1],['p',276,520],['a',-262,520,0],['a',272,694,1],['p',236,734],['p',116,796],['p',282,470]];
// ================= Vida: personaje, mascota, animales y efectos =================
const yo={x:-70,y:322,px:-70,py:322,dir:1,an:0,q:0},ma={x:-100,y:332,px:-100,py:332,dir:1,an:0,q:0};let mimoT=0,fx=[],conf=[],van={f:0,t:0},T=0,bich=[],arr=null,colo=null;
function sueltos(){bich=E.ani.map((a,i)=>bich[i]&&bich[i].a.k===a.k?Object.assign(bich[i],{a}):{a,x:PRA[0]+Math.random()*60,y:PRA[1]+4+Math.random()*24,px:0,py:0,dir:1,an:0,q:Math.random()*4,s:0}).map(b=>(b.px||(b.px=b.x,b.py=b.y),b));}
sueltos();
function anda(o,dt,v){const dx=o.px-o.x,dy=o.py-o.y,d=Math.hypot(dx,dy);if(d<2){o.an=0;return true;}const p=Math.min(d,v*dt);o.x+=dx/d*p;o.y+=dy/d*p;if(Math.abs(dx)>1)o.dir=dx>0?1:-1;o.an+=dt*7;return false;}
const enPra=(x,y,m=.78)=>Math.abs(x-PRA[0])/PRA[2]+Math.abs(y-PRA[1])/PRA[3]<m;
const libre=(x,y)=>dentro(x,y,40)&&!enCampo(x,y,.2)&&!enPra(x,y,1.2)&&((x-EST_[0])/118)**2+((y-EST_[1])/64)**2>1&&!Object.values(EDI).some(e=>x>e.r[0]&&x<e.r[1]&&y>e.r[2]-20&&y<e.r[3]+8);
function vive(dt){T+=dt;if(anda(yo,dt,yo.q>0?150:60)){yo.q-=dt;if(yo.q<-5){yo.q=-Math.random()*2;for(let i=0;i<12;i++){const x=yo.x+(Math.random()-.5)*190,y=yo.y+(Math.random()-.5)*100;if(libre(x,y)){yo.px=x;yo.py=y;break;}}}}
 if(E.mas){if(mimoT>0)mimoT-=dt;else if(anda(ma,dt,75)){ma.q-=dt;const l=Math.hypot(ma.x-yo.x,ma.y-yo.y);if(l>95||ma.q<0){ma.q=3+Math.random()*5;for(let i=0;i<12;i++){const x=yo.x+(Math.random()-.5)*110,y=yo.y+(Math.random()-.5)*60;if(libre(x,y)){ma.px=x;ma.py=y;break;}}}}}
 for(const b of bich){if(b.s>0){b.s-=dt;continue;}if(anda(b,dt,b.a.k==='gallina'?22:13)){b.q-=dt;if(b.q<0){b.q=2+Math.random()*6;for(let i=0;i<10;i++){const x=PRA[0]+(Math.random()*2-1)*PRA[2],y=PRA[1]+(Math.random()*2-1)*PRA[3];if(enPra(x,y,b.a.k==='gallina'?.8:.66)&&!(x<-160&&y<600)){b.px=x;b.py=y;break;}}}}}
 for(const f of fx)f.t+=dt;fx=fx.filter(f=>f.t<f.d);for(const c of conf){c.x+=c.vx*dt;c.y+=c.vy*dt;c.vy+=160*dt;c.t+=dt;}conf=conf.filter(c=>c.t<3);
 if(van.f){van.t+=dt;if(van.f===1&&van.t>2.6){van.f=2;van.t=0;}else if(van.f===2&&van.t>2.2){van.f=3;van.t=0;}else if(van.f===3&&van.t>2.6)van.f=0;}}
function fiesta(){for(let i=0;i<70;i++)conf.push({x:W*Math.random(),y:-10-Math.random()*H*.3,vx:Math.random()*60-30,vy:40+Math.random()*90,t:0,c:['#FF8FB1','#FFD55A','#A8DDF5','#A9E07A','#C4AAF2'][i%5],a:Math.random()*6});}
const vuela=(k,x,y,n)=>fx.push({k,x,y,n,t:0,d:1.1}),chispa=(x,y,c,n=6)=>{for(let i=0;i<n;i++){const a=Math.random()*TAU;fx.push({p:1,x,y,vx:Math.cos(a)*30,vy:Math.sin(a)*18-22,c,t:0,d:.6});}},ama=(x,y)=>{for(let i=0;i<3;i++)fx.push({h:1,x:x+i*11-11,y:y-i%2*6,t:-i*.12,d:1.3});};
const cora=(x,y,s,c='#F0687C')=>{g.save();g.translate(x,y);g.scale(s,s);sv(g,'M0 9C-12 1 -10 -8 -5 -8Q-1 -8 0 -4Q1 -8 5 -8C10 -8 12 1 0 9Z',c,'#fff',2);g.restore();};
function burbuja(k,x,y){const o=Math.sin(T*2.6+x)*2;g.save();g.translate(x,y+o);sombra(g,0,2,15,15,.12);el(g,0,0,15,15,'#FFFDF6','#E9CFA4',2);pt(g,[[-4,13],[4,13],[0,20]],'#FFFDF6',null);const s=sIco(k);g.scale(.46,.46);pon(s,0,k==='estrella'?0:/trigo/.test(k)?12:2);g.restore();}
// ================= Pintar =================
const CIEL=[['#A9DBF5','#E3F5FB'],['#F7B79B','#FCE3BE'],['#3D4C86','#7A83B8']];const mez=(a,b,t)=>'rgb('+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t))+')';
const hex=c=>'#'+c.match(/\d+/g).map(n=>(+n).toString(16).padStart(2,'0')).join('');
function nube(x,y,s,a){g.globalAlpha=a;pon(spr('nube',110,60,55,34,c=>{for(const[i,j,r]of[[-28,4,14],[-10,-6,22],[16,-2,18],[33,7,12]])el(c,i,j,r,r,'#fff',null);rr(c,-46,2,92,17,8.5,'#fff',null);}),x,y,s,s);g.globalAlpha=1;}
function dibuja(){if(!W)return;const nk=noche(),oc=ocaso(),e=E.est;if(!suelo||sueloK!==e)pintaSuelo();
 g.setTransform(dpr,0,0,dpr,0,0);const col=i=>mez(hex(mez(CIEL[0][i],CIEL[1][i],oc)),CIEL[2][i],nk);g.fillStyle=gr(g,0,H,col(0),col(1));g.fillRect(0,0,W,H);
 if(nk>.3)for(let i=0;i<60;i++){g.fillStyle=`rgba(255,250,220,${nk*(.4+.4*Math.sin(T*1.5+i*2))})`;g.beginPath();g.arc(i*97.3%W,i*61.7%H,i%3?1:1.8,0,TAU);g.fill();}
 for(let i=0;i<7;i++)nube(((i*173+T*(5+i%3*2)-cx*Z*.25)%(W+240)+W+240)%(W+240)-120,H*(.05+i*.15)-cy*Z*.08+20,.7+i%3*.35,.75-nk*.5);
 const ox=W/2-cx*Z,oy=H/2-cy*Z;g.setTransform(dpr*Z,0,0,dpr*Z,dpr*ox,dpr*oy);
 el(g,0,1010,230,30,'rgba(70,90,120,.12)',null);g.drawImage(suelo,-340,-20,680,980);
 for(let i=0;i<5;i++){const a=(T*.18+i*.21)%1;g.strokeStyle=`rgba(255,255,255,${.5*Math.sin(a*Math.PI)})`;g.lineWidth=1.6;g.beginPath();g.ellipse(EST_[0]-40+i*23,EST_[1]-18+i*17%36,6+a*12,2.4+a*4,0,0,TAU);g.stroke();}
 // bancales
 const n=nPl(),h=ahora();for(let i=0;i<30;i++){const[x,y]=casilla(i);if(i>=n){if(Math.floor(i/NC)===E.filas){g.save();g.globalAlpha=.55;pt(g,[[x,y-16],[x+32,y],[x,y+16],[x-32,y]],PASTO[e][2],null);g.setLineDash([5,5]);pt(g,[[x,y-15],[x+30,y],[x,y+15],[x-30,y]],null,'#fff',2);g.restore();}continue;}
  const p=E.pl[i],w=p&&p.r;pon(spr('b'+(w?1:0),76,46,38,20,c=>{pt(c,[[-35,0],[0,17.500],[35,0],[35,5],[0,22.500],[-35,5]],'#7A4B34',null);pt(c,[[0,-17.500],[35,0],[0,17.500],[-35,0]],w?'#8A583C':'#B57E54','#7A4B34',1.500);for(let k=-1;k<2;k++){ln(c,[[-20+k*11,4+k*5.500],[8+k*11,-10+k*5.500]],w?'#744630':'#9E6A44',2.6);ln(c,[[-19+k*11,1.500+k*5.500],[8+k*11,-12+k*5.500]],w?'#9C6748':'#CB9567',1.500);}}),x,y);}
 if(E.filas<NF){const[x,y]=casilla(E.filas*NC+2);burbuja('moneda',x+18,y+2);}
 const S=[],P=(y,f)=>S.push([y,f]);
 for(let i=0;i<n;i++){const p=E.pl[i];if(!p)continue;const[x,y]=casilla(i),q=frac(p),f=q>=1?3:q<.2?0:q<.55?1:2,s=spr('p'+p.k+f,100,100,50,76,c=>planta(c,p.k,f));P(y,()=>{const v=f===3?Math.sin(T*2.2+i*.8)*.03:0,b=Math.max(0,1-(T-(p.z||-9))*3);g.save();g.translate(x,y+1);g.transform(1,0,v,1+b*.25,0,0);pon(s,0,0);g.restore();
   if(f===3&&(T*1.1+i*.37)%2<.6){const a=(T*1.1+i*.37)%2/.6,X=x-14+i*11%28,Y=y-26-i*7%10,r=5*Math.sin(a*Math.PI);g.fillStyle='#fff';g.beginPath();for(let k=0;k<8;k++){const l=k%2?r*.28:r,o=k*TAU/8;g.lineTo(X+Math.cos(o)*l,Y+Math.sin(o)*l);}g.fill();}});}
 for(const[t,x,y,i]of FIJOS){const s=t==='a'?spr('a'+e+i,80,96,40,86,c=>arbol(c,e,i)):spr('n'+e,60,92,30,82,c=>pino(c,e));P(y,()=>{g.save();g.translate(x,y);g.transform(1,0,Math.sin(T*.9+x)*.012,1,0,0);pon(s,0,0);g.restore();});}
 for(const k in EDI){const o=EDI[k],s=spr('e'+k,280,230,140,196,c=>ED[k](c));P(o.y-(k==='casa'||k==='granero'?26:8),()=>{pon(s,o.x,o.y);if(k==='molino'){g.save();g.translate(o.x,o.y-88);g.rotate(T*.45);for(let i=0;i<4;i++){g.rotate(TAU/4);ln(g,[[0,0],[0,-54]],OUT,4.600);ln(g,[[0,0],[0,-54]],'#C48150',2);pt(g,[[2,-14],[15,-16],[15,-54],[2,-54]],'#FFFBF0',OUT,1.600);for(const y of[-26,-36,-46])ln(g,[[2,y],[15,y]],'#D9B98A',1.3);}el(g,0,0,5,5,'#FFD55A');g.restore();}
   if(k==='casa'){if(E.coc)for(let i=0;i<4;i++){const a=(T*.28+i/4)%1;el(g,o.x+56+Math.sin(a*5+i)*5,o.y-158-a*44,4+a*9,4+a*8,`rgba(255,255,255,${.75*(1-a)})`,null);}if(E.coc&&h-E.coc.t>=COC[E.coc.k].t)burbuja(E.coc.k,o.x-4,o.y-90);}
   if(k==='puesto'&&!van.f&&E.ped.some(puede))burbuja('estrella',o.x,o.y-124);});}
 for(const[a,b,d,m]of[[PRA[0],PRA[1]-PRA[3],1,0],[PRA[0],PRA[1]-PRA[3],-1,0],[PRA[0],PRA[1]+PRA[3],1,1],[PRA[0],PRA[1]+PRA[3],-1,1]])for(let i=0;i<5;i++){if(m&&d===1&&i===2)continue;const x=a+d*i*24.4,y=m?b-i*12.2:b+i*12.2,s=spr('v'+d+m,40,48,20-d*12,m?38:26,c=>{if(!m){c.scale(-1,1);c.translate(-d*24,12);valla(c,-d*-1);}else valla(c,d);});if(m)P(y-4,()=>pon(s,x,y));else P(y+2,()=>pon(spr('w'+d,44,48,d>0?8:36,26,c=>{c.translate(0,0);c.transform(1,0,0,1,0,0);valla2(c,d);}),x,y));}
 E.deco.forEach((o,i)=>{if(colo&&colo.i===i)return;const s=sDeco(o.k);P(o.k==='manta'?o.y-24:o.y,()=>pon(s,o.x,o.y,o.g?-1:1,1));});
 for(const b of bich){const i=E.ani.indexOf(b.a),l=aLista(b.a),mov=b.an>0&&b.s<=0,s=spr('z'+b.a.k+(mov?Math.floor(b.an)%2:0)+(b.a.k==='gallina'?i%2:0),80,64,38,56,c=>BI[b.a.k](c,mov?Math.floor(b.an)%2:0,i));P(b.y,()=>{const br=1+Math.sin(T*2.4+i)*.015;pon(s,b.x,b.y,b.dir,br);if(l)burbuja(ANI[b.a.k].d,b.x,b.y-(b.a.k==='gallina'?52:b.a.k==='vaca'?68:58));});}
 {const m=yo.an>0,p=m?Math.floor(yo.an)%2:2,s=spr('yo'+p,60,76,30,66,c=>BI.granjera(c,p));P(yo.y,()=>pon(s,yo.x,yo.y-(m?Math.abs(Math.sin(yo.an*Math.PI))*2:0),yo.dir,1+(m?0:Math.sin(T*2)*.012)));}
 if(E.mas){const m=ma.an>0&&mimoT<=0,p=m?Math.floor(ma.an)%2:Math.floor(T*3)%2&&mimoT>0?1:0,s=spr('m'+E.mas.k+p+(m?1:0),70,60,34,50,c=>BI[E.mas.k](c,m?p:p?1:0));P(ma.y,()=>{pon(s,ma.x,ma.y-(mimoT>0?Math.abs(Math.sin(T*9))*5:0),ma.dir,1);});}
 {let a=0,al=1;if(van.f===1){a=van.t/2.6;a=a*a;al=1-lim(.55,.95,a);}else if(van.f===2)al=0;else if(van.f===3){a=-((1-van.t/2.6)**2);al=1-lim(.55,.95,-a);}
  const x=-108-a*300,y=752-a*150,s=spr('van',150,120,60,84,c=>furgo(c));if(al>0)P(y+6,()=>{g.globalAlpha=al;pon(s,x,y-(van.f?Math.abs(Math.sin(T*16))*1.4:0));g.globalAlpha=1;});}
 S.sort((a,b)=>a[0]-b[0]).forEach(s=>s[1]());
 if(E.est==='prim'||E.est==='ver')for(let i=0;i<5;i++){if(nk>.5)break;const x=Math.sin(T*.23+i*2.1)*210+Math.sin(T*1.1+i)*24,y=430+Math.cos(T*.19+i*1.7)*260+Math.sin(T*1.7+i)*12,a=Math.abs(Math.sin(T*9+i));for(const s of[-1,1]){el(g,x+s*3*a,y-2,3.6*a+.6,4.4,['#FFB3CC','#FFE27A','#C4AAF2','#fff','#A8DDF5'][i],OUT,.9);}ln(g,[[x,y-4],[x,y+3]],OUT,1.5);}
 for(const f of fx){if(f.t<0)continue;const a=f.t/f.d;g.globalAlpha=Math.min(1,(1-a)*2.5);if(f.k){const s=.55+.25*Math.sin(Math.min(1,a*2)*Math.PI/2),y=f.y-20-46*(1-(1-a)**3);pon(sIco(f.k),f.x,y,s,s);if(f.n>1){g.font='800 15px ui-rounded,system-ui';g.lineWidth=4;g.strokeStyle='#fff';g.fillStyle=OUT;g.strokeText('+'+f.n,f.x+13,y+10);g.fillText('+'+f.n,f.x+13,y+10);}}else if(f.h)cora(f.x+Math.sin(f.t*5)*3,f.y-a*34,.75);else el(g,f.x+f.vx*f.t,f.y+f.vy*f.t+70*f.t*f.t,2.6,2.6,f.c,null);g.globalAlpha=1;}
 if(colo){const v=vale(colo.x,colo.y);g.save();el(g,colo.x,colo.y,DECO[colo.k].r+14,(DECO[colo.k].r+14)*.5,v?'rgba(124,201,90,.55)':'rgba(238,95,85,.55)','#fff',2.5);g.globalAlpha=.92;pon(sDeco(colo.k),colo.x,colo.y-3-Math.abs(Math.sin(T*3))*3,colo.g?-1:1,1);g.restore();}
 // luz del día
 g.setTransform(dpr,0,0,dpr,0,0);
 if(oc>0||nk>0){g.globalCompositeOperation='multiply';if(oc>0){g.fillStyle=mez('#ffffff','#FFC79A',oc*(e==='inv'?.4:.7));g.fillRect(0,0,W,H);}if(nk>0){g.fillStyle=mez('#ffffff','#98A3E2',nk);g.fillRect(0,0,W,H);}g.globalCompositeOperation='source-over';}
 const li=Math.max(nk,oc*.55);if(li>.05){g.setTransform(dpr*Z,0,0,dpr*Z,dpr*ox,dpr*oy);g.globalCompositeOperation='lighter';const u=(x,y,r,a=.55)=>{const q=g.createRadialGradient(x,y,1,x,y,r);q.addColorStop(0,`rgba(255,196,96,${a*li})`);q.addColorStop(1,'rgba(255,170,70,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);};
  u(EDI.casa.x-42,EDI.casa.y-58,40,.42);u(EDI.casa.x+68,EDI.casa.y-74,40,.42);u(EDI.granero.x+42,EDI.granero.y-54,34);u(EDI.molino.x,EDI.molino.y-44,24,.4);u(EDI.puesto.x,EDI.puesto.y-50,64,.4);u(EDI.gallinero.x+18,EDI.gallinero.y-32,24);if(!van.f)u(-122,738,30,.4);
  for(const o of E.deco){const l=DECO[o.k].luz;if(l){u(o.x+l[0],o.y+l[1],l[2],.75);u(o.x,o.y,l[2]*.9,.3);}}
  if(nk>.3&&e!=='inv')for(let i=0;i<22;i++){const x=Math.sin(i*7.3)*270+Math.sin(T*.5+i)*20,y=440+Math.cos(i*4.1)*330+Math.cos(T*.6+i*2)*14,a=Math.max(0,Math.sin(T*1.7+i*2.3));u(x,y,11,a*.9);el(g,x,y,1.6,1.6,`rgba(255,245,160,${a*nk})`,null);}
  g.globalCompositeOperation='source-over';g.setTransform(dpr,0,0,dpr,0,0);}
 if(e!=='ver'){const c={prim:['#FFC4D8','#FFDCE8'],oto:['#E8923F','#D9682E'],inv:['#fff','#fff']}[e],n=e==='inv'?60:14;for(let i=0;i<n;i++){const a=(T*(.035+i%4*.012)+i*.137)%1,x=((i*83.7+Math.sin(T*.8+i)*26+a*70)%(W+20)+W+20)%(W+20)-10,y=a*(H+20)-10;e==='inv'?el(g,x,y,1.4+i%3,1.4+i%3,'rgba(255,255,255,.85)',null):el(g,x,y,4.500,2.6,c[i%2],null,0,T+i);}}
 for(const c of conf){g.save();g.translate(c.x,c.y);g.rotate(c.a+c.t*4);g.globalAlpha=Math.min(1,3-c.t);g.fillStyle=c.c;g.fillRect(-5,-3,10,6);g.restore();}}
function valla2(c,d){for(const x of[0,1])ln(c,[[x*24*d,x*12],[x*24*d,x*12-17]],OUT,7);for(const k of[[OUT,5.4],['#FFF8EC',2.8]])for(const y of[-6,-13])ln(c,[[0,y],[24*d,y+12]],k[0],k[1]);for(const x of[0,1])ln(c,[[x*24*d,x*12],[x*24*d,x*12-17]],'#fff',4);}
const sDeco=k=>DECO[k].arb?spr('d'+k+E.est,100,110,50,90,c=>DECO[k].f(c,E.est)):spr('d'+k,100,110,50,90,c=>DECO[k].f(c));
// ================= Tocar la granja =================
const mundo=(x,y)=>[(x-W/2)/Z+cx,(y-H/2)/Z+cy];
function plDe(x,y){const a=(x-F0[0])/HW,b=(y-F0[1])/HH,u=Math.floor((a+b)/2),v=Math.floor((b-a)/2);return u<0||v<0||u>=NC||v>=NF?-1:v*NC+u;}
const PT=new Map();let modo='',mov=0,ini=null,piz=0;
function ve(x,y){if(Math.hypot(yo.x-x,yo.y-y)<30)return;yo.px=x-22;yo.py=y+2;yo.q=1.5;}
function labra(i,m){if(i<0||i>=nPl())return;const p=E.pl[i],[x,y]=casilla(i),D=p&&CUL[p.k];
 if(m==='coger'){if(!lista(p))return;const k=p.k;E.pl[i]=null;E.inv[k]=(E.inv[k]||0)+2;vuela(k,x,y-10,2);chispa(x,y-8,'#8FD46A');SON.toca('coger');ve(x,y);cuenta('coger');xp(D.x);}
 else if(m==='plantar'){if(p)return;const c=CUL[E.sel].c;if(E.din<c){if(!labra.a||T-labra.a>3){labra.a=T;pop('Te faltan monedas para esa semilla. El trigo es gratis.');}return;}E.din-=c;E.pl[i]={k:E.sel,t:ahora(),z:T};chispa(x,y,'#A8714A',5);SON.toca('plantar');ve(x,y);cuenta('plantar');ui();}
 else if(m==='regar'){if(!p||p.r||lista(p))return;p.r=1;p.t-=(D.t-(ahora()-p.t))*.3;p.z=T;chispa(x,y-10,'#7CCBEB',9);SON.toca('regar');ve(x,y);cuenta('regar');}
 guarda();}
cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;PT.set(e.pointerId,[x,y]);if(PT.size===2){modo='pinza';const[a,b]=[...PT.values()];piz=Math.hypot(a[0]-b[0],a[1]-b[1]);return;}if(PT.size>2)return;
 ini=[x,y];mov=0;const[u,v]=mundo(x,y);if(colo){modo=Math.hypot(u-colo.x,v-colo.y+18)<70?'llevar':'cam';return;}const i=plDe(u,v);modo='cam';if(i>=0&&i<nPl()&&!tocable(u,v)){const p=E.pl[i];modo=!p?'plantar':lista(p)?'coger':'regar';labra(i,modo);if(modo==='regar'&&p.r&&p.z!==T){const s=Math.ceil(CUL[p.k].t-(ahora()-p.t));pop(CUL[p.k].n+': '+(s>0?'lista en '+tiempo(s):'¡lista!'));}}});
cv.addEventListener('pointermove',e=>{const o=PT.get(e.pointerId);if(!o)return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;PT.set(e.pointerId,[x,y]);if(modo==='pinza'){if(PT.size<2)return;const[a,b]=[...PT.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);acerca(d/(piz||d),(a[0]+b[0])/2,(a[1]+b[1])/2);piz=d;cx-=(x-o[0])/Z/2;cy-=(y-o[1])/Z/2;cam();return;}
 mov=Math.max(mov,Math.hypot(x-ini[0],y-ini[1]));if(modo==='cam'){if(mov>6){cx-=(x-o[0])/Z;cy-=(y-o[1])/Z;cam();}}else if(modo==='llevar'){colo.x+=(x-o[0])/Z;colo.y+=(y-o[1])/Z;uiColo();}
 else{const n=Math.ceil(Math.hypot(x-o[0],y-o[1])/8);for(let i=1;i<=n;i++)labra(plDe(...mundo(o[0]+(x-o[0])*i/n,o[1]+(y-o[1])*i/n)),modo);}});
const fin=e=>{if(!PT.delete(e.pointerId))return;if(e.type==='pointerup'&&modo==='cam'&&mov<=6&&!PT.size)toque(...mundo(...ini));if(modo==='llevar'&&colo){colo.x=Math.round(colo.x/6)*6;colo.y=Math.round(colo.y/6)*6;uiColo();}modo=PT.size?'nada':'';};
cv.addEventListener('pointerup',fin);cv.addEventListener('pointercancel',fin);
function acerca(f,x,y){const a=mundo(x,y);Z*=f;cam();const b=mundo(x,y);cx+=a[0]-b[0];cy+=a[1]-b[1];cam();}
cv.addEventListener('wheel',e=>{e.preventDefault();const r=cv.getBoundingClientRect();acerca(Math.exp(-e.deltaY*.0015),e.clientX-r.left,e.clientY-r.top);},{passive:false});
// Un bicho o la mascota delante del huerto tiene prioridad
const tocable=(x,y)=>!!E.mas&&Math.abs(x-ma.x)<15&&y<ma.y+3&&y>ma.y-30;
function toque(x,y){if(colo){colo.x=Math.round(x/6)*6;colo.y=Math.round(y/6)*6;return uiColo();}
 if(tocable(x,y)){mimoT=1.6;ama(ma.x,ma.y-34);SON.toca('mimo');cuenta('mimo');guarda();return pop(E.mas.n+(E.mas.k==='perro'?' mueve la cola':' ronronea'));}
 const b=bich.filter(b=>{const G=b.a.k==='gallina',l=aLista(b.a);return Math.abs(x-b.x)<(G?18:30)&&y<b.y+4&&y>b.y-(G?34:50)-(l?34:0);}).sort((p,q)=>aLista(q.a)-aLista(p.a)||q.y-p.y)[0];
 if(b){b.s=1.2;const A=ANI[b.a.k];if(aLista(b.a)){b.a.t=ahora();E.inv[A.d]=(E.inv[A.d]||0)+1;vuela(A.d,b.x,b.y-24,1);SON.toca('coger');cuenta(A.d);xp(PRO[A.d].x);}else{SON.toca('mimo');pop(A.n+': '+PRO[A.d].n.toLowerCase()+' en '+tiempo(Math.ceil(A.t-(ahora()-b.a.t))));}ama(b.x,b.y-40);return guarda();}
 if(Math.abs(x-yo.x)<16&&y<yo.y&&y>yo.y-56){ama(yo.x,yo.y-58);return SON.toca('mimo');}
 let m=-1,my=-1;E.deco.forEach((o,i)=>{const D=DECO[o.k],al=D.arb?76:/farol|arco|globo|columpio|casita|espanta/.test(o.k)?62:30;if(Math.abs(x-o.x)<Math.max(D.r+3,15)&&y<o.y+9&&y>o.y-al&&o.y>my){m=i;my=o.y;}});
 const f=k=>{const r=EDI[k].r;return x>r[0]&&x<r[1]&&y>r[2]&&y<r[3];};
 if(m>=0&&!['casa','puesto'].some(f)){const o=E.deco[m];SON.toca('toque');return coloca({k:o.k,x:o.x,y:o.y,g:o.g,i:m});}
 if(f('casa'))return abre('cocina');if(f('granero'))return abre('almacen');if(f('puesto')||Math.hypot(x+108,y-735)<55)return abre('pedidos');if(f('gallinero'))return abre('tienda','ani');
 if(f('molino')){SON.toca('toque');return pop('El molino gira a su ritmo. Tú también puedes.');}
 const i=plDe(x,y);if(i>=nPl())return abre('tienda','ani');
 if(((x-EST_[0])/EST_[2])**2+((y-EST_[1])/EST_[3])**2<1){SON.toca('regar');return chispa(x,y,'#fff',10);}
 if($('hoja').classList.contains('on'))cierra();else if(libre(x,y)){yo.px=x;yo.py=y;yo.q=3;}}
const tiempo=s=>s<60?s+' s':Math.floor(s/60)+' min'+(s%60&&s<600?' '+s%60+' s':'');
// ================= Decorar =================
const vale=(x,y)=>dentro(x,y,18)&&!enCampo(x,y,.3)&&!enPra(x,y,1.12)&&((x-EST_[0])/(EST_[2]+10))**2+((y-EST_[1])/(EST_[3]+8))**2>1&&Math.abs(y-(592+(x+420)/2))>38&&!Object.values(EDI).some(e=>x>e.r[0]+6&&x<e.r[1]-6&&y>e.r[3]-62&&y<e.r[3]+2)&&!E.deco.some((o,i)=>(!colo||i!==colo.i)&&Math.hypot(o.x-x,(o.y-y)*2)<17);
function coloca(o){cierra();colo=o;if(o.x===undefined){let d=1e9;for(let i=0;i<400;i++){const x=Math.round((cx+(Math.random()-.5)*W/Z*.8)/6)*6,y=Math.round((cy+(Math.random()-.5)*H/Z*.6)/6)*6,q=Math.hypot(x-cx,y-cy);if(vale(x,y)&&q<d){d=q;o.x=x;o.y=y;}}if(o.x===undefined){o.x=Math.round(cx);o.y=Math.round(cy);}}document.body.classList.add('colo');$('cFuera').style.display=o.i===undefined?'none':'';uiColo();}
function uiColo(){$('cSi').disabled=!vale(colo.x,colo.y);}
const finColo=()=>{colo=null;document.body.classList.remove('colo');guarda();ui();};
$('cNo').onclick=()=>{const n=colo.i===undefined;finColo();if(n)abre('tienda','deco');};
$('cGira').onclick=()=>{colo.g=!colo.g;SON.toca('toque')};
$('cFuera').onclick=()=>{const o=E.deco[colo.i];E.deco.splice(colo.i,1);E.alm[o.k]=(E.alm[o.k]||0)+1;SON.toca('toque');finColo();pop(DECO[o.k].n+': guardado en la tienda para cuando quieras');};
$('cSi').onclick=()=>{const{k,x,y,g:gi,i}=colo;if(!vale(x,y))return;if(i===undefined){if(E.alm[k]>0)E.alm[k]--;else if(E.din>=DECO[k].v){E.din-=DECO[k].v;xp(Math.ceil(DECO[k].v/12));}else return pop('Te faltan monedas');cuenta('deco');E.deco.push({k,x,y,g:gi});}else E.deco[i]={k,x,y,g:gi};SON.toca('pon');chispa(x,y-10,'#FFD55A',10);finColo();};
// ================= Paneles =================
let ab='',sb='';const moneda=n=>`<span class="pr">${ico('moneda',20)}${n}</span>`;
function abre(p,s){ab=p;sb=s||sb;SON.toca('toque');panel();$('hoja').classList.add('on');document.body.classList.add('hoj');$('con').scrollTop=0;}
function cierra(){ab='';$('hoja').classList.remove('on');document.body.classList.remove('hoj');}
$('x').onclick=()=>{SON.toca('toque');cierra();};
const B=(a,d,c,t,x='')=>`<button class="${c}" data-a="${a}" data-d="${d}" ${x}>${t}</button>`;
const cosas=q=>'<div class="cosas">'+Object.entries(q).map(([k,n])=>{const t=E.inv[k]||0;return`<span class="co ${t>=n?'si':''}">${ico(k,26)}${Math.min(t,n)}/${n} ${IT[k].n.toLowerCase()}</span>`;}).join('')+'</div>';
function panel(){let t='',s='',h='';
 if(ab==='semillas'){t='Elige semillas';s='Toca o desliza por los bancales para plantar, regar y recoger';h='<div class="fila">'+Object.entries(CUL).map(([k,o])=>o.l>E.niv?`<div class="car no">${ico(k,46)}${o.n}<small>Nivel ${o.l}</small></div>`:B('sem',k,'car'+(E.sel===k?' sel':''),`${ico(k,46)}${o.n}<small>${tiempo(o.t)}</small>${o.c?moneda(o.c):'<span class="pr">&nbsp;Gratis</span>'}`)).join('')+'</div>';}
 if(ab==='pedidos'){t='Pedidos de los vecinos';s='Sin fecha: esperan lo que haga falta';h=E.ped.map((p,i)=>`<div class="ped">${ico('@'+p.w,52)}<div><b>${VEC[p.w][0]}</b><p>${esc(p.f)}</p>${cosas(p.q)}</div><div class="acc">${moneda(p.pago)}<small>+${p.x} exp.</small>${B('otro',i,'sua','Otro')}${B('dar',i,'big','Entregar',puede(p)&&!van.f?'':'disabled')}</div></div>`).join('');if(van.f)s='La furgoneta está de reparto, vuelve enseguida';}
 if(ab==='cocina'){t='Cocina';s='Pon algo al fuego y sigue a lo tuyo';if(E.coc){const o=COC[E.coc.k],f=Math.ceil(o.t-(ahora()-E.coc.t));h=`<div class="ped">${ico(E.coc.k,52)}<div><b>${o.n}</b><p>${f>0?'Huele que alimenta… '+tiempo(f):'¡Listo!'}</p></div><div class="acc">${B('saca','','big','Recoger',f>0?'disabled':'')}</div></div>`;}
  h+=Object.entries(COC).map(([k,o])=>o.l>E.niv?`<div class="ped" style="opacity:.5">${ico(k,52)}<div><b>${o.n}</b><p>Llega en el nivel ${o.l}</p></div></div>`:`<div class="ped">${ico(k,52)}<div><b>${o.n}</b> <small>${tiempo(o.t)}, se vende a ${o.v}</small>${cosas(o.q)}</div><div class="acc">${B('coc',k,'big','Cocinar',!E.coc&&puede(o)?'':'disabled')}</div></div>`).join('');}
 if(ab==='almacen'){t='Almacén';s='Los pedidos pagan mejor, pero aquí vendes lo que quieras';const l=Object.keys(IT).filter(k=>E.inv[k]>0);h=l.length?l.map(k=>`<div class="ped">${ico(k,52)}<div><b>${IT[k].n}</b> <small>tienes ${E.inv[k]}</small></div><div class="acc">${moneda(IT[k].v)}${B('ven1',k,'sua','Vender 1')}${B('venT',k,'sua','Vender todo')}</div></div>`).join(''):'<p>Todavía está vacío. Lo que recojas aparecerá aquí.</p>';}
 if(ab==='tienda'){t='Tienda';s=sb==='ani'?'Más huerto y más compañía':'Todo se puede mover, girar y guardar';sb=sb||'deco';h=`<div class="tabs">${B('tab','deco','sua'+(sb==='deco'?' sel':''),'Decoración')}${B('tab','ani','sua'+(sb==='ani'?' sel':''),'Granja y animales')}</div><div class="gri">`;
  if(sb==='deco')h+=Object.entries(DECO).sort((a,b)=>a[1].l-b[1].l||a[1].v-b[1].v).map(([k,o])=>{const g=E.alm[k]>0;return o.l>E.niv&&!g?`<div class="car no">${ico(k,60)}${o.n}<small>Nivel ${o.l}</small></div>`:B('dec',k,'car'+(!g&&E.din<o.v?' no':''),`${ico(k,60)}${o.n}${g?`<span class="pr">&nbsp;Guardado: ${E.alm[k]}</span>`:moneda(o.v)}`);}).join('');
  else{h+=E.filas<NF?B('hue','','car'+(E.din<PH[E.filas+1]?' no':''),`${ico('huerto',60)}6 bancales más${moneda(PH[E.filas+1])}`):`<div class="car no">${ico('huerto',60)}Huerto<small>Completo</small></div>`;h+=Object.entries(ANI).map(([k,o])=>{const n=E.ani.filter(a=>a.k===k).length,p=Math.round(o.p*(1+(k==='gallina'?n-2:n)*.5));return o.l>E.niv?`<div class="car no">${ico(k,60)}${o.n}<small>Nivel ${o.l}</small></div>`:n>=o.max?`<div class="car no">${ico(k,60)}${o.n}<small>Ya tienes ${n}</small></div>`:B('ani',k,'car'+(E.din<p?' no':''),`${ico(k,60)}${o.n}${moneda(p)}`,`data-p="${p}"`);}).join('');}h+='</div>';}
 if(ab==='luz'){t='Ambiente';s='Pon la granja como más te relaje';h='<p style="margin:4px 6px 8px">Luz</p><div class="tabs">'+Object.entries(LUZ).map(([k,n])=>B('luz',k,'sua'+(E.luz===k?' sel':''),n)).join('')+'</div><p style="margin:4px 6px 8px">Estación</p><div class="tabs">'+Object.entries(EST).map(([k,n])=>B('est',k,'sua'+(E.est===k?' sel':''),n)).join('')+'</div>';}
 if($('ti').textContent!==t)$('ti').textContent=t;$('sub').textContent=s;if(panel.h!==h){panel.h=h;const f=document.querySelector('#con .fila'),sx=f?f.scrollLeft:0;$('con').innerHTML=h;const f2=document.querySelector('#con .fila');if(f2)f2.scrollLeft=sx;}}
const gasta=n=>{if(E.din<n){pop('Aún te faltan '+(n-E.din)+' monedas');return false;}E.din-=n;return true;};
const quita=q=>{for(const k in q)E.inv[k]-=q[k];};
const HAZ={sem(k){E.sel=k;SON.toca('toque')},tab(k){sb=k;$('con').scrollTop=0;SON.toca('toque')},
 otro(i){E.ped[i]=nuevoPedido();SON.toca('toque')},
 dar(i){const p=E.ped[i];if(!puede(p)||van.f)return;quita(p.q);E.ped[i]=nuevoPedido();van={f:1,t:0};SON.toca('motor');cierra();cx=-60;cy=700;cam();gana(p.pago);cuenta('pedido');ama(-90,690);pop(VEC[p.w][0]+' te da las gracias: +'+p.pago+' monedas');xp(p.x);},
 coc(k){if(E.coc||!puede(COC[k]))return;quita(COC[k].q);E.coc={k,t:ahora()};SON.toca('pon');pop(COC[k].n+' al fuego')},
 saca(){const k=E.coc.k;if(ahora()-E.coc.t<COC[k].t)return;E.coc=null;E.inv[k]=(E.inv[k]||0)+1;SON.toca('sube');cuenta('cocina');xp(COC[k].x);pop(COC[k].n+' recién hecho, al almacén');},
 ven1(k){if(E.inv[k]>0){E.inv[k]--;gana(IT[k].v);}},venT(k){const n=E.inv[k];if(n>0){E.inv[k]=0;gana(IT[k].v*n);}},
 dec(k){if(!(E.alm[k]>0)&&E.din<DECO[k].v)return pop('Aún te faltan '+(DECO[k].v-E.din)+' monedas');coloca({k});},
 hue(){if(!gasta(PH[E.filas+1]))return;E.filas++;SON.toca('sube');cuenta('huerto');cierra();cx=0;cy=440;cam();pop('¡Seis bancales más!');},
 ani(k,b){if(!gasta(+b.dataset.p))return;E.ani.push({k,t:ahora()});sueltos();SON.toca('sube');xp(8);cierra();cx=PRA[0];cy=PRA[1];cam();pop('¡Te presento a tu nueva '+ANI[k].n.toLowerCase()+'!');},
 luz(k){E.luz=k;SON.toca('toque')},est(k){E.est=k;for(const d in DECO)delete SRC[d];SON.toca('toque')}};
$('con').onclick=e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;HAZ[b.dataset.a](b.dataset.d,b);guarda();ui();if(ab)panel();};
function pintaMeta(){const m=METAS[E.meta],d=$('meta');if(!m){d.style.display='none';return;}const n=Math.min(m[2],E.c[m[1]]||0),ok=n>=m[2],h=ico(ok?'estrella':'pedidos',30)+`<span>${m[0]}<small>${ok?'¡Hecho! Toca: +'+m[3]+' monedas':n+' de '+m[2]}</small></span>`;d.className='pil'+(ok?' ok':'');if(d.h!==h){d.h=h;d.innerHTML=h;}}
$('meta').onclick=()=>{const m=METAS[E.meta];if((E.c[m[1]]||0)<m[2])return abre({plantar:'semillas',coger:'semillas',regar:'semillas',cocina:'cocina',pedido:'pedidos',deco:'tienda',huerto:'tienda',huevo:'tienda',leche:'tienda'}[m[1]]||'semillas',m[1]==='deco'?'deco':'ani');E.meta++;gana(m[3]);xp(5);pintaMeta();guarda();};
$('bar').innerHTML=[['semillas','Semillas'],['pedidos','Pedidos'],['cocina','Cocina'],['almacen','Almacén'],['tienda','Tienda']].map(([k,n])=>`<button class="pil" data-b="${k}">${ico(k==='semillas'?E.sel:k,38)}${n}<span class="n"></span></button>`).join('');
document.querySelectorAll('#bar button').forEach(b=>b.onclick=()=>abre(b.dataset.b,'deco'));
$('est').innerHTML=ico('estrella',36);$('im').innerHTML=ico('moneda',32);$('bLuz').innerHTML=ico('luz',34);const uSon=()=>$('bSon').innerHTML=ico(SON.on?'son':'mudo',30);uSon();
$('bSon').onclick=()=>{SON.cambia();uSon();};$('bLuz').onclick=()=>abre('luz');$('din').onclick=()=>abre('almacen');$('niv').onclick=()=>pop('Nivel '+E.niv+': te faltan '+(falta(E.niv)-E.xp)+' de experiencia para el siguiente');
let selI=E.sel;function ui(){$('dn').textContent=E.din.toLocaleString('es-ES');$('nn').textContent=E.niv;$('bx').firstChild.style.width=E.xp/falta(E.niv)*100+'%';const b=document.querySelectorAll('#bar button');b[1].lastChild.textContent=E.ped.filter(puede).length||'';b[2].lastChild.textContent=E.coc&&ahora()-E.coc.t>=COC[E.coc.k].t?'1':'';if(selI!==E.sel){selI=E.sel;b[0].firstChild.src=SRC[E.sel]||'';}pintaMeta();}
// ================= Bienvenida =================
let mk='perro';document.querySelectorAll('#ini [data-p]').forEach(b=>{b.innerHTML=ico(b.dataset.p,84)+(b.dataset.p==='perro'?'Perro':'Gato');b.onclick=()=>{mk=b.dataset.p;document.querySelectorAll('#ini [data-p]').forEach(o=>o.classList.toggle('sel',o===b));};});
$('fi').onsubmit=e=>{e.preventDefault();E.mas={k:mk,n:$('nom').value.trim()||(mk==='perro'?'Canela':'Miso')};$('nom').blur();$('ini').classList.remove('on');guardaYa();SON.toca('sube');abre('semillas');};
if(!E.mas)$('ini').classList.add('on');
// ================= Bucle =================
ui();setInterval(()=>{if(document.hidden||!W)return;ui();if(ab)panel();},1000);
let ult=0;(function bucle(t){requestAnimationFrame(bucle);if(document.hidden||!cv.offsetParent&&!cv.offsetWidth)return;const dt=Math.min(.05,(t-ult)/1000||0);if(t-ult<15)return;ult=t;vive(dt);dibuja();})(0);
