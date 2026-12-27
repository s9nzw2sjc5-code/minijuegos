'use strict';
/* Dibujos propios (SVG) para «Las diferencias».
   Cada escena mezcla dibujo fijo y piezas con dos versiones: V('nombre',versión A,versión B). El juego elige cuáles cambian. */
const DB=(()=>{
const K='#2B2140';let reg=[],uid=0;
const V=(n,a,b,mini)=>{reg.push({n,a,b,mini});return'\u0001'+(reg.length-1)+'\u0002';};
const at=(f,w=4)=>`fill="${f}" stroke="${w?K:'none'}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const R=(x,y,w,h,f,r=4,s=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${at(f,s)}/>`;
const E=(x,y,a,b,f,s=4)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" ${at(f,s)}/>`;
const C=(x,y,r,f,s=4)=>E(x,y,r,r,f,s);
const P=(d,f='none',s=4)=>`<path d="${d}" ${at(f,s)}/>`;
const LN=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const L=(d,w,c)=>LN(d,K,w+8)+LN(d,c,w);
const G=(x,y,i,s=1,r=0,f=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${f?-s:s} ${s})">${i}</g>`;
const T=(x,y,t,z,c=K)=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="800" text-anchor="middle" fill="${c}" font-family="inherit">${t}</text>`;
const mini=i=>`<g data-z="1">${i}</g>`;
const clip=(d,i)=>{const n='dcl'+(++uid);return`<clipPath id="${n}"><path d="${d}"/></clipPath><g clip-path="url(#${n})">${i}</g>`;};
const estrella=(r,f,s=4)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;d+=(i?'L':'M')+(Math.cos(a)*q).toFixed(1)+' '+(Math.sin(a)*q).toFixed(1);}return P(d+'Z',f,s);};
const corazon=(f,s=4)=>P('M0 12C-34 -12 -18 -34 0 -18C18 -34 34 -12 0 12Z',f,s);
const flor=(c,m='#FFD23F',r=9)=>[0,72,144,216,288].map(a=>C(+(Math.cos(a/57.3)*r).toFixed(1),+(Math.sin(a/57.3)*r).toFixed(1),r*.78,c,3)).join('')+C(0,0,r*.6,m,3);

/* ---- Personas: los pies en (0,0) y unos 390 de alto ---- */
const SOMBREROS={
  '':()=>'',
  paja:c=>E(0,-374,72,14,c||'#F2CF7A')+P('M-40 -376C-38 -424 38 -424 40 -376Q0 -364 -40 -376Z',c||'#F2CF7A')+LN('M-39 -384Q0 -372 39 -384','#C0392B',9),
  gorra:c=>P('M-46 -366C-46 -418 46 -418 46 -366Q0 -378 -46 -366Z',c)+P('M20 -372Q70 -378 80 -360Q50 -358 22 -362Z',c)+C(0,-406,5,'#fff',3),
  boina:c=>P('M-56 -376C-60 -412 50 -420 54 -384C40 -368 -30 -366 -56 -376Z',c)+LN('M0 -406v-9',K,5),
  cocinero:()=>P('M-38 -370L-40 -400C-72 -408 -58 -448 -30 -440C-20 -462 22 -462 30 -440C60 -448 70 -408 40 -400L38 -370Q0 -360 -38 -370Z','#fff'),
  copa:c=>E(0,-376,62,11,c)+P('M-38 -378L-42 -440H42L38 -378Q0 -368 -38 -378Z',c)+LN('M-38 -390Q0 -380 38 -390','#D9A441',9),
  fiesta:c=>P('M-32 -376L4 -450L34 -378Q0 -366 -32 -376Z',c)+LN('M-20 -392L24 -396M-10 -414L16 -418','#fff',6)+C(4,-452,9,'#FFD23F'),
  lana:c=>P('M-46 -364C-48 -424 48 -424 46 -364Z',c)+R(-50,-378,100,20,'#fff',10)+C(0,-414,13,'#fff'),
  papanoel:()=>P('M-46 -368C-40 -430 30 -436 74 -388C50 -398 44 -388 46 -368Z','#D7263D')+R(-51,-380,102,20,'#fff',10)+C(76,-382,12,'#fff'),
  capitan:()=>P('M-50 -384C-56 -418 56 -418 50 -384Z','#fff')+P('M-46 -386H46L44 -368Q0 -376 -44 -368Z','#1F3C88')+C(0,-392,8,'#FFD23F',3),
};
const PELO={ // [detrás, delante]
  corto:c=>['',P('M-46 -334C-58 -398 -20 -402 4 -396C40 -402 58 -370 46 -334C44 -356 34 -366 22 -368C0 -360 -24 -362 -36 -366C-42 -356 -44 -346 -46 -334Z',c)],
  calvo:c=>['',P('M-45 -326C-56 -340 -52 -362 -42 -362C-40 -348 -40 -336 -45 -326Z',c)+P('M45 -326C56 -340 52 -362 42 -362C40 -348 40 -336 45 -326Z',c)+LN('M-16 -379Q-8 -372 -4 -373','#fff',5)],
  rizo:c=>[[[-46,-318],[46,-318],[-52,-342],[52,-342],[-46,-366],[46,-366],[-28,-384],[28,-384],[0,-390]].map(p=>C(p[0],p[1],20,c)).join(''),[[-32,-374],[-12,-380],[12,-380],[32,-374]].map(p=>C(p[0],p[1],14,c,3)).join('')],
  largo:c=>[P('M-48 -340C-60 -400 60 -400 48 -340C54 -300 66 -270 58 -244Q44 -234 30 -246Q36 -280 26 -300H-26Q-36 -280 -30 -246Q-44 -234 -58 -244C-66 -270 -54 -300 -48 -340Z',c),P('M-46 -334C-50 -392 50 -392 46 -334C40 -354 26 -364 6 -376C-10 -360 -36 -356 -46 -334Z',c)],
  mono:c=>[C(0,-398,23,c),P('M-46 -334C-54 -396 54 -396 46 -334C40 -362 20 -370 0 -370C-20 -370 -40 -362 -46 -334Z',c)],
  coletas:c=>[E(-60,-322,17,30,c)+E(60,-322,17,30,c),P('M-46 -334C-54 -396 54 -396 46 -334C40 -360 24 -368 0 -376C-24 -368 -40 -360 -46 -334Z',c)+C(-49,-344,6,'#E84C88',3)+C(49,-344,6,'#E84C88',3)],
};
const BOCAS={
  sonrisa:()=>P('M-16 -311Q0 -294 16 -311'),
  abierta:()=>P('M-18 -313Q0 -308 18 -313C16 -288 -16 -288 -18 -313Z','#8E2036')+P('M-9 -297Q0 -303 9 -297Q0 -290 -9 -297Z','#FF7E8A',0),
  seria:()=>P('M-12 -305H12'),
  labios:()=>P('M-14 -307Q-6 -315 0 -311Q6 -315 14 -307Q0 -295 -14 -307Z','#E0245E',3),
  oh:()=>E(0,-303,8,10,'#8E2036'),
  lengua:()=>P('M-16 -311Q0 -298 16 -311')+P('M0 -303H13C14 -286 0 -286 0 -303Z','#FF7E8A',3),
};
const GAFAS={'':()=>'',
  ver:()=>C(-18,-341,16,'rgba(200,235,255,.45)')+C(18,-341,16,'rgba(200,235,255,.45)')+LN('M-3 -343Q0 -346 3 -343M-34 -343L-44 -346M34 -343L44 -346',K,4),
  sol:c=>P('M-37 -353H-3Q-2 -326 -20 -326T-37 -353Z',c||'#26222E')+P('M37 -353H3Q2 -326 20 -326T37 -353Z',c||'#26222E')+LN('M-5 -350H5M-28 -346L-21 -337M12 -346L19 -337','#fff',3),
  corazon:()=>G(-19,-334,corazon('#FF4F7B',3),.62)+G(19,-334,corazon('#FF4F7B',3),.62)};
const BARBA={'':()=>'',
  bigote:c=>P('M0 -319C-10 -326 -28 -322 -34 -308C-20 -306 -8 -308 0 -313C8 -308 20 -306 34 -308C28 -322 10 -326 0 -319Z',c,3),
  barba:c=>P('M-44 -336C-46 -300 -34 -262 0 -260C34 -262 46 -300 44 -336C36 -316 24 -324 0 -321C-24 -324 -36 -316 -44 -336Z',c)+P('M-14 -306Q0 -296 14 -306')};
const ESTAMPADO={'':()=>'',
  rayas:c=>[-262,-236,-210,-184,-158].map(y=>`<rect x="-90" y="${y}" width="180" height="12" fill="${c}"/>`).join(''),
  lunares:c=>[-262,-234,-206,-178,-150].map((y,j)=>[-60,-30,0,30,60].map(x=>`<circle cx="${x+(j%2)*15}" cy="${y}" r="7" fill="${c}"/>`).join('')).join(''),
  cuadros:c=>[-66,-36,-6,24,54].map(x=>`<rect x="${x}" y="-290" width="11" height="170" fill="${c}" opacity=".65"/>`).join('')+[-262,-232,-202,-172].map(y=>`<rect x="-90" y="${y}" width="180" height="11" fill="${c}" opacity=".65"/>`).join(''),
  flores:c=>[[-34,-250],[4,-262],[32,-234],[-8,-222],[-40,-200],[26,-196],[-10,-174],[44,-166],[-44,-158]].map(p=>G(p[0],p[1],flor(c,'#FFD23F',7),.95)).join('')};
const med=(a,b,t)=>a+(b-a)*t;
const parte=(s,e,h,t)=>{const ax=med(s[0],e[0],t),ay=med(s[1],e[1],t),bx=med(e[0],h[0],t),by=med(e[1],h[1],t);return`M${s[0]} ${s[1]}Q${ax} ${ay} ${med(ax,bx,t)} ${med(ay,by,t)}`;};
/* En cualquier rasgo se puede poner X('nombre',a,b) para que tenga dos versiones */
const X=(n,a,b)=>({X:n,a,b});
function pers(x,y,o){
  const u=(v,f)=>v&&v.X?V(v.X,f(v.a),f(v.b)):f(v),dos=v=>Array.isArray(v)?v:[v];
  const piel=o.piel||'#FFD0A8',b=o.panza||0,hI=o.manoI||[-82,-150],hD=o.manoD||[82,-150],eI=o.codoI||[-88,-210],eD=o.codoD||[88,-210];
  const TR=`M-42 -272Q0 -286 42 -272C${52+b} -240 ${56+b} -190 ${48+b*.8} -145Q0 -130 ${-48-b*.8} -145C${-56-b} -190 ${-52-b} -240 -42 -272Z`;
  const pt=o.abajo||['largo','#34495E'];
  const pies=u(o.zapatos||'#5B3A29',c=>c==='descalzo'?E(-32,-8,24,11,piel)+E(32,-8,24,11,piel):P('M-62 0C-64 -22 -40 -28 -14 -24V0Z',c)+P('M62 0C64 -22 40 -28 14 -24V0Z',c));
  const abajo=u(pt,p=>{const[t,c]=p,pn=L('M-25 -140L-28 -24M25 -140L28 -24',22,piel);
    return t==='largo'?L('M-26 -140L-29 -28M26 -140L29 -28',38,c)+P(`M${-46-b*.7} -152H${46+b*.7}L46 -118H-46Z`,c,0)
      :t==='corto'?pn+L('M-28 -140L-31 -92M28 -140L31 -92',44,c)+P(`M${-46-b*.7} -152H${46+b*.7}L46 -112H-46Z`,c,0)
      :t==='banador'?pn+P(`M${-48-b*.8} -160H${48+b*.8}L48 -104Q26 -100 6 -118H-6Q-26 -100 -48 -104Z`,c)
      :pn+P(`M${-44-b*.8} -160H${44+b*.8}C60 -110 72 -80 ${t==='vestido'?78:66} ${t==='vestido'?-44:-72}Q0 ${t==='vestido'?-28:-56} ${t==='vestido'?-78:-66} ${t==='vestido'?-44:-72}C-72 -80 -60 -110 ${-44-b*.8} -160Z`,c)+(p[2]||'');});
  const torso=u(o.camisa||['#3E8EDE'],q=>{const[c,e='',ce='#fff',m='larga']=q;const brazo=(s,k,h)=>m==='sin'?L(parte(s,k,h,1),22,piel):m==='corta'?L(parte(s,k,h,1),21,piel)+L(parte(s,k,h,.42),29,c):L(parte(s,k,h,1),27,c);
    return mini(P(TR,c)+(e?clip(TR,ESTAMPADO[e](ce)):'')+P(TR,'none'))+(o.sinBrazoI?'':brazo([-40,-254],eI,hI))+(o.sinBrazoD?'':brazo([40,-254],eD,hD));});
  const pl=u(o.pelo||['corto','#5A3A22'],p=>PELO[p[0]](p[1])[0]),pd=p=>PELO[p[0]](p[1])[1];
  // el pelo va detrás y delante: si cambia, se dibuja como una sola pieza con la cabeza
  const cara=E(-45,-332,9,13,piel)+E(45,-332,9,13,piel)+P('M-45 -340C-46 -400 46 -400 45 -340C46 -300 28 -280 0 -280C-28 -280 -46 -300 -45 -340Z',piel);
  const cabeza=o.pelo&&o.pelo.X?(reg.pop(),V(o.pelo.X,...[o.pelo.a,o.pelo.b].map(p=>PELO[p[0]](p[1])[0]+cara+PELO[p[0]](p[1])[1]))):pl+cara+pd(o.pelo||['corto','#5A3A22']);
  const mi=o.mira===undefined?3:o.mira;
  const ojos=u(o.ojos||'abiertos',t=>t==='guino'?E(-18,-342,10,12,'#fff',3)+C(-18+mi,-341,5,K,0)+P('M9 -341Q18 -350 27 -341'):t==='cerrados'?P('M-27 -341Q-18 -331 -9 -341M9 -341Q18 -331 27 -341'):E(-18,-342,10,12,'#fff',3)+E(18,-342,10,12,'#fff',3)+C(-18+mi,-341,5,K,0)+C(18+mi,-341,5,K,0));
  const cejas=LN('M-28 -360Q-18 -367 -9 -361M28 -360Q18 -367 9 -361',o.cejas||K,5);
  const nariz=P('M-5 -326Q0 -318 8 -325Q8 -334 2 -338',piel,3);
  const mof=u(o.mofletes===undefined?'#FF9C8F':o.mofletes,c=>c?`<circle cx="-30" cy="-320" r="9" fill="${c}" opacity=".75"/><circle cx="30" cy="-320" r="9" fill="${c}" opacity=".75"/>`:'');
  const i=`<ellipse cx="0" cy="0" rx="84" ry="13" fill="${K}" opacity=".18"/>`+(o.detras||'')+(o.sinPiernas?'':abajo+pies)+R(-14,-298,28,32,piel,6)+torso+(o.sobre||'')+cabeza+mof+ojos+cejas+nariz+u(o.boca||'sonrisa',t=>BOCAS[t]())+u(o.barba||['',''],q=>BARBA[q[0]](q[1]))+(o.pendientes?u(o.pendientes,c=>c?C(-46,-314,6,c,3)+C(46,-314,6,c,3):''):'')+u(o.gafas||'',g=>GAFAS[dos(g)[0]](dos(g)[1]))+u(o.sombrero||'',g=>SOMBREROS[dos(g)[0]](dos(g)[1]))
    +(o.enI?G(hI[0],hI[1],o.enI):'')+(o.enD?G(hD[0],hD[1],o.enD):'')+(o.sinBrazoI?'':C(hI[0],hI[1],14,piel))+(o.sinBrazoD?'':C(hD[0],hD[1],14,piel))+(o.delante||'');
  return G(x,y,i,o.s||1.12,0,o.espejo);
}
/* ---- Prendas y cosas ---- */
const pajarita=c=>G(0,-268,P('M0 0L-22 -13V13ZM0 0L22 -13V13Z',c)+C(0,0,6,c)),corbata=c=>P('M-9 -274H9L6 -260L13 -196L0 -180L-13 -196L-6 -260Z',c),
 bufanda=(c,d)=>P('M-38 -280Q0 -262 38 -280L40 -260Q0 -240 -40 -260Z',c)+P('M14 -258L34 -262L42 -196L18 -192Z',c)+LN('M20 -210L38 -213',d||'#fff',6),
 delantal=c=>P('M-28 -250H28L30 -205H46L52 -100Q0 -86 -52 -100L-46 -205H-30Z',c)+P('M-20 -160H20V-128Q0 -118 -20 -128Z',c,3),
 collar=c=>[-24,-13,0,13,24].map((x,i)=>C(x,-268+[0,8,11,8,0][i],6,c,3)).join(''),
 bolso=(c,m)=>LN('M-18 0Q0 -56 18 0',K,12)+LN('M-18 0Q0 -56 18 0',c,5)+P('M-32 0H32L38 48Q0 58 -38 48Z',c)+(m||'');
const nube=(x,y,s=1)=>G(x,y,P('M-70 20C-100 20 -96 -18 -62 -16C-60 -50 -10 -58 4 -30C26 -50 66 -34 62 -6C94 -8 94 20 68 20Z','#fff'),s);
const sol=(cara)=>[0,45,90,135,180,225,270,315].map(a=>G(0,0,P('M-11 -54L0 -80L11 -54Z','#FFB627'),1,a)).join('')+C(0,0,46,'#FFD23F')+(cara?C(-15,-6,5,K,0)+C(15,-6,5,K,0)+P('M-18 10Q0 28 18 10'):'');
const arbol=(c,fr)=>P('M-16 0L-11 -120H11L16 0Z','#8A5A35')+P('M-80 -120C-110 -160 -80 -205 -48 -200C-46 -250 40 -256 48 -204C90 -206 104 -150 76 -122C50 -92 -50 -92 -80 -120Z',c)+(fr?[[-46,-150],[0,-190],[44,-158],[-4,-130],[30,-206]].map(p=>C(p[0],p[1],12,fr)).join(''):'');
const farola=l=>L('M0 0V-300',12,'#2F6170')+R(-24,-14,48,16,'#2F6170')+P('M-28 -360H28L18 -302H-18Z',l?'#FFE36E':'#AFC4CC')+P('M-34 -360L0 -386L34 -360Z','#2F6170');
const perro=(c,o={})=>{const oj=o.oreja||'#7A4B2A';return `<ellipse cx="8" cy="0" rx="78" ry="9" fill="${K}" opacity=".18"/>`+(o.cola||P('M70 -66C98 -76 100 -106 92 -112C88 -90 74 -86 62 -82Z',c))+L('M-34 -40V-8M-14 -36V-8M44 -40V-8M62 -40V-8',14,c)+P('M-50 -84C-20 -96 50 -96 72 -76C82 -46 60 -30 20 -32C-20 -30 -56 -36 -50 -84Z',c)+(o.mancha?mancha(o.mancha):'')+P('M-88 -106C-90 -146 -30 -152 -26 -112C-24 -80 -44 -72 -62 -76C-92 -70 -112 -84 -106 -98C-102 -108 -94 -106 -88 -106Z',c)+C(-104,-98,7,K,0)+C(-72,-116,5,K,0)+P('M-46 -138C-24 -146 -14 -110 -26 -92C-42 -92 -50 -116 -46 -138Z',oj)+(o.boca||P('M-98 -84Q-86 -76 -74 -84','none',3))+(o.collar?L('M-52 -76Q-38 -70 -28 -82',8,o.collar):'');};
const mancha=c=>`<path d="M10 -90C40 -92 52 -74 40 -60C22 -52 0 -64 10 -90Z" fill="${c}"/>`;
const gato=(c,o={})=>`<ellipse cx="0" cy="0" rx="50" ry="8" fill="${K}" opacity=".18"/>`+(o.cola||L('M34 -14C74 -14 70 -60 56 -74',11,c))+P('M-32 0C-44 -50 -20 -84 0 -84C22 -84 44 -50 34 0Z',c)+(o.raya?LN('M20 -50H34M22 -36H37M-20 -50H-34M-22 -36H-37',o.raya,5):'')+P('M-34 -104L-36 -142L-14 -126Q0 -130 14 -126L36 -142L34 -104C34 -72 -34 -72 -34 -104Z',c)+E(-13,-104,6,8,'#D9F27B',3)+E(13,-104,6,8,'#D9F27B',3)+C(-13,-104,3,K,0)+C(13,-104,3,K,0)+P('M-4 -93H4L0 -88Z','#FF7E8A',2)+LN('M0 -88Q-6 -80 -11 -85M0 -88Q6 -80 11 -85M-24 -94L-46 -98M-24 -89L-46 -86M24 -94L46 -98M24 -89L46 -86',K,2.5)+(o.lazo?G(0,-74,P('M0 0L-15 -10V10ZM0 0L15 -10V10Z',o.lazo,3)):'')+L('M-13 -6V-2M13 -6V-2',12,c);
const pajaro=(c)=>P('M-26 0C-26 -26 20 -30 26 -8L40 -14L34 6C24 20 -20 22 -26 0Z',c)+P('M-26 -6L-42 0L-25 6Z','#FFA51F')+C(-13,-6,4,K,0)+P('M0 -4Q16 -10 18 6Q6 10 0 -4Z','#fff',3);
const gallina=(c)=>`<ellipse cx="0" cy="0" rx="44" ry="7" fill="${K}" opacity=".18"/>`+LN('M-8 -22V-2M10 -22V-2','#E58A1F',6)+P('M-34 -70C-30 -30 30 -10 46 -44C54 -62 60 -82 54 -90C40 -84 28 -66 8 -66C-4 -66 -6 -96 -20 -98C-40 -98 -38 -80 -34 -70Z',c)+P('M-30 -96C-36 -112 -24 -114 -22 -106C-20 -118 -8 -114 -12 -98Z','#E02B3C',3)+P('M-36 -84L-52 -78L-35 -74Z','#FFA51F',3)+C(-24,-84,4,K,0);
const globo=(c,x,y,X0,Y0)=>LN(`M${x} ${y+44}Q${(x+X0)/2+16} ${(y+Y0)/2} ${X0} ${Y0}`,K,3)+E(x,y,34,42,c)+P(`M${x-7} ${y+50}L${x} ${y+40}L${x+7} ${y+50}Z`,c,3)+LN(`M${x-16} ${y-18}Q${x-10} ${y-28} ${x} ${y-28}`,'#fff',5);
const regalo=(w,h,c,l)=>R(-w/2,-h,w,h,c)+R(-9,-h,18,h,l,0)+P(`M0 ${-h}C-40 ${-h-34} -44 ${-h+2} 0 ${-h}C40 ${-h-34} 44 ${-h+2} 0 ${-h}Z`,l);
const planta=(t,c)=>P('M0 0C-10 -50 -50 -50 -52 -86C-20 -84 -4 -60 0 -40C-6 -80 6 -110 20 -122C34 -90 18 -50 6 -36C20 -66 44 -70 56 -66C50 -36 20 -20 0 0Z',c)+P('M-32 -6H32L24 46H-24Z',t);
const maceta=(t,f)=>LN('M-16 0V-34M0 0V-48M16 0V-34','#3E8E41',6)+G(-16,-38,flor(f))+G(0,-54,flor(f))+G(16,-38,flor(f))+P('M-30 -4H30L23 36H-23Z',t);
const reloj=(r,h,c='#fff')=>C(0,0,r,'#B5651D')+C(0,0,r*.8,c,3)+LN(h?`M0 0V${-r*.6}M0 0L${r*.4} ${r*.2}`:`M0 0V${-r*.6}M0 0L${-r*.4} ${-r*.05}`,K,5)+C(0,0,4,K,0);
const taza=c=>P('M20 -26C44 -28 40 0 18 -4','none',7)+P('M-22 -34H22L17 0H-17Z',c);
const FONDO=(a,b)=>{const n='dfo'+(++uid);return`<linearGradient id="${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><rect width="1200" height="800" fill="url(#${n})"/>`;};
const banderines=(y,cs)=>LN(`M0 ${y}Q300 ${y+70} 600 ${y+20}T1200 ${y}`,K,4)+Array.from({length:15},(_,i)=>{const x=40+i*80,t=x/600,yy=x<600?(1-t)*(1-t)*y+2*t*(1-t)*(y+70)+t*t*(y+20):(q=>(1-q)*(1-q)*(y+20)+2*q*(1-q)*(y-30)+q*q*y)((x-600)/600);return P(`M${x-24} ${yy.toFixed(0)}H${x+24}L${x} ${(yy+48).toFixed(0)}Z`,cs[i%cs.length]);}).join('');

const ESC={
 mercado:{n:'el mercado',f(){
  const cajon=(x,c,i)=>G(x,0,i+P('M-88 0H88L80 66H-80Z',c)+LN('M-76 34H76',K,3));
  const fr=(c,n=5,h=1)=>Array.from({length:n},(_,i)=>C(-64+i*32,-8,20,c)+(h?LN(`M${-64+i*32} -28l6 -8`,'#3E8E41',5):'')).join('')+Array.from({length:n-1},(_,i)=>C(-48+i*32,-34,20,c)).join('');
  return FONDO('#FCE8C3','#F7CF93')+R(0,600,1200,200,'#C9B79C',0)+LN('M0 690H1200M200 600L140 800M520 600L500 800M820 600L850 800M1080 600L1150 800','#A8967B',4)
  +R(60,150,150,190,'#fff',6)+V('el cartel de la pared',G(135,245,C(0,0,46,'#FF8C2B')+P('M0 -46Q20 -76 42 -64Q30 -42 0 -46Z','#3E8E41')),G(135,245,P('M-50 30C-30 60 50 40 54 -40C20 20 -20 20 -50 30Z','#FFD23F')))
  +pers(560,640,{piel:'#F7BE92',panza:14,pelo:['calvo','#777'],barba:X('el bigote del frutero',['bigote','#6B4A33'],['','']),camisa:['#fff','rayas','#7FB4EA'],sobre:V('el delantal',delantal('#2E9E4F'),delantal('#C0392B')),sombrero:X('el sombrero del frutero',['paja'],['boina','#34495E']),boca:'abierta',manoI:[-120,-280],codoI:[-120,-200],manoD:[96,-190],enI:V('lo que enseña el frutero',C(0,-26,24,'#E02B3C')+LN('M0 -48l6 -12','#3E8E41',6),P('M-34 -10C-20 14 30 6 34 -44C14 -14 -10 -14 -34 -10Z','#FFD23F'))})
  +R(270,560,600,170,'#B97B45',8)+LN('M290 616H850M290 672H850','#8A5A35',5)
  +G(0,520,cajon(368,'#D79A5B',V('la fruta de la izquierda',fr('#E02B3C'),fr('#6FBF3F')))+cajon(570,'#D79A5B',V('la fruta del centro',fr('#FF9A2B',5,0),fr('#8E44AD',5,0)))+cajon(772,'#D79A5B',V('la verdura de la derecha',[-56,-28,0,28,56].map(x=>G(x,0,P('M-12 -10H12L0 34Z','#FF8C2B')+P('M0 -10C-18 -40 -8 -50 0 -30C8 -50 18 -40 0 -10Z','#3E8E41',3))).join(''),[-50,0,50].map(x=>G(x,-10,C(0,0,28,'#8CCB5E')+LN('M0 24V-10M0 0L-12 -12M0 0L12 -12','#fff',4))).join(''))))
  +G(320,640,V('el precio',R(-34,-26,68,46,'#fff')+T(0,10,'2€',34),R(-34,-26,68,46,'#FFE36E')+T(0,10,'5€',34)))
  +V('la báscula',G(705,470,P('M-46 -76H46L34 -56H-34Z','#C8D3DA')+R(-10,-56,20,12,'#90A4AE')+R(-40,-46,80,60,'#E74C3C',8)+C(0,-16,21,'#fff')+LN('M0 -16L10 -28',K,4)),'')
  +[0,1,2,3,4,5,6,7,8].map(i=>P(`M${225+i*77} 60H${302+i*77}L${306+i*77} 130Q${268+i*77} 168 ${225+i*77} 130Z`,i%2?'#fff':'#E8483F')).join('')+L('M240 130V560M900 130V560',10,'#8A5A35')
  +V('la lámpara',G(420,150,LN('M0 0V40',K,5)+P('M-34 70Q0 14 34 70Z','#2F6170')+C(0,74,11,'#FFE36E')),'')
  +pers(1030,745,{s:1.16,espejo:1,pelo:X('el pelo de la señora',['mono','#D5D3DD'],['rizo','#C5632F']),gafas:X('las gafas',['ver'],''),camisa:['#8E5BC0','','','larga'],abajo:X('la falda',['falda','#E84C88'],['falda','#1F9E8F']),sobre:V('el collar',collar('#FFD23F'),''),manoI:[-100,-190],codoI:[-96,-230],manoD:[92,-160],enD:V('el bolso',bolso('#C0392B'),bolso('#2E6BE6',G(0,26,flor('#fff')))),pendientes:'#FFD23F',boca:'labios',zapatos:'#8E2036'})
  +G(150,750,V('el perro',perro('#E9C08A',{collar:'#E02B3C'}),perro('#E9C08A',{collar:'#E02B3C',mancha:'#8A5A35',oreja:'#fff'})),1.15,0,1)
  +V('el gato',G(640,790,gato('#8D99A6',{lazo:'#E02B3C'}),.95),'')
  +V('el pájaro',G(300,40,pajaro('#4AA3E0')),G(820,40,pajaro('#4AA3E0'),1,0,1));
 }},
 playa:{n:'la playa',f(){
  return FONDO('#8FD9FF','#DDF5FF')+R(0,330,1200,190,'#2F9FD8',0,0)+LN('M0 380Q50 366 100 380T200 380M340 410Q390 396 440 410T540 410M700 370Q750 356 800 370T900 370M930 440Q980 426 1030 440T1130 440','#A9E3FA',6)+P('M0 510Q300 470 600 505T1200 490V800H0Z','#F6DDA0')
  +V('el sol',G(130,110,sol(1)),G(130,110,sol(0)))+nube(480,90)+V('una nube',nube(860,120,1.1),'')
  +V('el barco',G(525,375,P('M0 -120L0 -14L-70 -14Z','#fff')+P('M8 -110V-14L62 -14Z','#E8483F')+P('M-80 -8H80L56 28H-56Z','#8A5A35')),G(525,375,P('M0 -120L0 -14L-70 -14Z','#FFD23F')+P('M8 -110V-14L62 -14Z','#2E9E4F')+P('M-80 -8H80L56 28H-56Z','#8A5A35')))
  +V('la gaviota',G(330,190,LN('M-44 -14Q-22 -36 0 0Q22 -36 44 -14',K,8)),'')
  +V('el delfín',G(95,430,P('M-60 10C-50 -50 30 -60 62 2C40 -14 24 -14 10 0C-10 -14 -40 -10 -60 10Z','#5E7FA8')),'')
  +G(960,640,L('M0 0V-330',11,'#C8D3DA')+V('la sombrilla',P('M-210 -300C-180 -440 180 -440 210 -300Q140 -326 70 -300Q0 -326 -70 -300Q-140 -326 -210 -300Z','#E8483F')+P('M-70 -300C-60 -380 -30 -400 0 -405C30 -400 60 -380 70 -300Q0 -326 -70 -300Z','#fff'),P('M-210 -300C-180 -440 180 -440 210 -300Q140 -326 70 -300Q0 -326 -70 -300Q-140 -326 -210 -300Z','#8E5BC0')+P('M-70 -300C-60 -380 -30 -400 0 -405C30 -400 60 -380 70 -300Q0 -326 -70 -300Z','#FFD23F')))
  +pers(330,740,{s:1.2,panza:22,piel:'#FFC59B',pelo:['calvo','#EDEDF2'],barba:X('la barba',['barba','#fff'],['bigote','#fff']),camisa:X('la camisa',['#FF9A2B','flores','#fff','corta'],['#2FB5A8','flores','#FF6F91','corta']),abajo:X('el bañador',['banador','#2E6BE6'],['banador','#C0392B']),gafas:X('las gafas del abuelo',['sol'],''),sombrero:X('el sombrero del abuelo',['paja'],['gorra','#E8483F']),zapatos:'descalzo',manoI:[-118,-250],codoI:[-120,-190],manoD:[92,-160],enI:V('el helado',P('M-14 -20H14L0 26Z','#E0A15A')+C(-9,-30,14,'#FF9EC4')+C(9,-30,14,'#FFF2C9')+C(0,-48,14,'#8A5A35'),P('M-14 -20H14L0 26Z','#E0A15A')+C(0,-32,17,'#8CE0C0')),delante:V('el flotador',E(0,-150,96,30,'#FFD23F')+LN('M-60 -132l-8 -34M0 -122V-160M60 -132l8 -34','#fff',14)+E(0,-150,96,30,'none'),'')})
  +pers(700,735,{s:1.16,espejo:1,pelo:X('el pelo de ella',['largo','#6B3F22'],['largo','#F0B63A']),sombrero:X('la pamela',['paja','#FFB3CC'],''),camisa:['#E84C88','lunares','#fff','sin'],abajo:['falda','#E84C88'],boca:'abierta',zapatos:'descalzo',manoI:[-116,-330],codoI:[-120,-230],manoD:[86,-150],enD:V('el cubo',LN('M-24 0Q0 -40 24 0',K,5)+P('M-28 0H28L20 50H-20Z','#2E9E4F'),LN('M-24 0Q0 -40 24 0',K,5)+P('M-28 0H28L20 50H-20Z','#FF7A2B')+G(0,24,estrella(15,'#FFD23F',3)))})
  +V('el castillo de arena',G(1010,770,P('M-90 0V-60H-60V-80H-40V-60H-24V-110H-10V-96H10V-110H24V-60H40V-80H60V-60H90V0Z','#E8BE6A')+P('M-16 0V-30Q0 -48 16 -30V0Z','#8A5A35')+LN('M0 -104V-146',K,4)+P('M0 -146L34 -134L0 -122Z','#E8483F')),G(1010,770,P('M-90 0V-60H-60V-80H-40V-60H-24V-110H-10V-96H10V-110H24V-60H40V-80H60V-60H90V0Z','#E8BE6A')+P('M-16 0V-30Q0 -48 16 -30V0Z','#8A5A35')))
  +V('el cangrejo',G(530,755,LN('M-34 -8L-50 6M34 -8L50 6M-26 -2L-36 12M26 -2L36 12M-30 -26L-46 -44M30 -26L46 -44',K,6)+C(-50,-50,13,'#E8483F')+C(50,-50,13,'#E8483F')+E(0,-20,40,25,'#E8483F')+C(-12,-44,8,'#fff',3)+C(12,-44,8,'#fff',3)+C(-11,-43,3,K,0)+C(13,-43,3,K,0)+P('M-12 -16Q0 -6 12 -16','none',3)),'')
  +V('la estrella de mar',G(120,740,estrella(34,'#FF8C5A'),1,14),G(120,740,P('M-34 10C-30 -40 30 -40 34 10Q0 26 -34 10Z','#FFD6E4')+LN('M-16 8L-10 -20M0 12V-24M16 8L10 -20',K,3)))
  +V('la pelota',G(850,740,C(0,0,42,'#fff')+P('M0 -42C-30 -20 -30 20 0 42C-50 44 -50 -44 0 -42Z','#E8483F',3)+P('M0 -42C30 -20 30 20 0 42C50 44 50 -44 0 -42Z','#2E6BE6',3)),G(850,740,C(0,0,42,'#FFD23F')+LN('M-40 -8Q0 14 40 -8M-6 -42Q14 0 -6 42',K,4)));
 }},
 cumple:{n:'la fiesta de cumpleaños',f(){
  return FONDO('#FFE9F0','#FFD3DE')+Array.from({length:12},(_,i)=>`<rect x="${i*100}" width="50" height="560" fill="#fff" opacity=".35"/>`).join('')+R(0,560,1200,240,'#B97B45',0)+LN('M0 640H1200M0 720H1200','#9A6234',4)
  +banderines(20,['#E8483F','#FFD23F','#2E9E4F','#2E6BE6'])
  +G(600,190,V('el cuadro',R(-80,-56,160,112,'#C98B3B')+R(-64,-40,128,80,'#A9E3FA')+P('M-64 40L-20 -16L10 20L34 -6L64 40Z','#5FAF52'),R(-80,-56,160,112,'#C98B3B')+R(-64,-40,128,80,'#FFF2C9')+G(0,2,flor('#E84C88','#FFD23F',17))))
  +V('el globo azul',globo('#2E6BE6',90,190,140,470),globo('#FF9A2B',90,190,140,470))+globo('#E8483F',170,150,140,470)+V('el globo de la derecha',globo('#8E5BC0',1110,210,1070,480),'')
  +pers(300,690,{s:1.16,panza:12,pelo:['calvo','#EDEDF2'],barba:['bigote','#EDEDF2'],gafas:X('las gafas del abuelo',['ver'],['sol']),camisa:['#2FA36B','','','larga'],sobre:V('la pajarita',pajarita('#E8483F'),corbata('#2E6BE6')),sombrero:X('el gorro del abuelo',['fiesta','#2E6BE6'],''),manoI:[-110,-310],codoI:[-118,-220],manoD:[86,-170]})
  +pers(600,640,{s:.98,pelo:X('el pelo del niño',['corto','#8A4B22'],['corto','#F2B632']),camisa:X('la camiseta',['#FFD23F','rayas','#E8483F','corta'],['#4AA3E0','rayas','#fff','corta']),sombrero:['fiesta','#E84C88'],boca:X('la boca del niño','abierta','sonrisa'),manoI:[-116,-320],codoI:[-104,-230],manoD:[116,-320],codoD:[104,-230]})
  +pers(890,690,{s:1.14,espejo:1,pelo:['rizo','#D8D6E0'],camisa:X('la blusa',['#8E5BC0','lunares','#fff'],['#E84C88','','']),sobre:V('el collar',collar('#fff'),''),pendientes:X('los pendientes','#FFD23F',''),boca:'labios',ojos:X('los ojos de la abuela','abiertos','guino'),manoI:[-96,-170],manoD:[104,-300],codoD:[116,-216],enD:V('el matasuegras',G(0,0,L('M0 0L34 -34',9,'#FFD23F')+P('M34 -34C60 -60 84 -30 62 -16','none',8)),'')})
  +P('M90 560H1110L1140 800H60Z','#fff')+V('el mantel',P('M90 560H1110V600Q1059 640 1008 600Q957 640 906 600Q855 640 804 600Q753 640 702 600Q651 640 600 600Q549 640 498 600Q447 640 396 600Q345 640 294 600Q243 640 192 600Q141 640 90 600Z','#E8483F'),P('M90 560H1110V600Q1059 640 1008 600Q957 640 906 600Q855 640 804 600Q753 640 702 600Q651 640 600 600Q549 640 498 600Q447 640 396 600Q345 640 294 600Q243 640 192 600Q141 640 90 600Z','#2E9E4F'))
  +G(600,574,E(0,0,150,20,'#C8D3DA')+R(-116,-84,232,84,'#8A5A35',12)+P('M-116 -84Q-116 -96 -100 -96H100Q116 -96 116 -84V-62Q97 -40 78 -62Q58 -36 39 -62Q20 -40 0 -62Q-20 -36 -39 -62Q-58 -40 -78 -62Q-97 -36 -116 -62Z','#FF9EC4')+V('las velas',[-60,-20,20,60].map(x=>R(x-6,-136,12,40,'#4AA3E0',3)+E(x,-148,7,12,'#FFB627',3)).join(''),[-40,40].map(x=>R(x-6,-136,12,40,'#4AA3E0',3)+E(x,-148,7,12,'#FFB627',3)).join(''))+V('las guindas',[-90,0,90].map(x=>C(x,-26,11,'#E02B3C',3)).join(''),''))
  +G(300,582,V('el plato',E(0,0,72,13,'#fff')+[-34,0,34].map(x=>C(x,-15,17,'#E0A15A')).join('')+C(-17,-37,17,'#E0A15A')+C(17,-37,17,'#E0A15A'),E(0,0,72,13,'#fff')+P('M-52 -4Q-46 -46 0 -46Q46 -46 52 -4Z','#FF8C5A')))
  +G(430,590,V('el vaso',P('M-22 -64H22L16 0H-16Z','#FFB04A')+LN('M6 -60L20 -96','#E8483F',7),P('M-22 -64H22L16 0H-16Z','#C7ECFF')))
  +G(820,590,V('la botella',P('M-22 0V-70Q-22 -84 -10 -90V-122H10V-90Q22 -84 22 -70V0Z','#3E9E52')+R(-22,-54,44,28,'#fff',0,3),P('M-22 0V-70Q-22 -84 -10 -90V-122H10V-90Q22 -84 22 -70V0Z','#7A3B1E')+R(-22,-54,44,28,'#FFD23F',0,3)))
  +G(960,590,taza('#fff'))
  +G(170,790,V('el regalo de la izquierda',regalo(130,100,'#2E6BE6','#FFD23F'),regalo(130,100,'#8E5BC0','#fff')))+V('el regalo de la derecha',G(1060,790,regalo(110,120,'#2FB5A8','#E8483F')),'')
  +G(620,795,V('el gato',gato('#F0A04B',{raya:'#B5651D'}),gato('#F0A04B',{raya:'#B5651D',lazo:'#2E6BE6'})),1.05);
 }},
 cocina:{n:'la cocina',f(){
  return FONDO('#FFF6DC','#FFE7B3')+R(0,640,1200,160,'#D98A54',0)+LN('M0 700H1200M150 640L90 800M400 640L370 800M650 640V800M900 640L930 800M1100 640L1160 800','#B96C3A',4)
  +G(165,215,R(-105,-95,210,190,'#A9E3FA',4)+C(50,-45,22,'#FFD23F',3)+P('M-105 60Q-40 10 20 50T105 40V95H-105Z','#8CCB5E',3)+LN('M0 -95V95',K,6)+V('las cortinas',P('M-120 -108H-10Q-30 -20 -112 40Z','#E8483F')+P('M120 -108H10Q30 -20 112 40Z','#E8483F'),P('M-120 -108H-10Q-30 -20 -112 40Z','#2E9E4F')+P('M120 -108H10Q30 -20 112 40Z','#2E9E4F'))+R(-128,-118,256,14,'#8A5A35',6))
  +V('la maceta de la ventana',G(165,282,maceta('#D9743A','#E84C88')),'')
  +R(690,150,220,14,'#8A5A35',3)+V('el tarro del estante',G(735,150,R(-26,-62,52,62,'#FFB04A',8)+R(-28,-76,56,16,'#E8483F',4)),G(735,150,R(-26,-62,52,62,'#8E5BC0',8)+R(-28,-76,56,16,'#FFD23F',4)))+V('la taza del estante',G(850,150,taza('#2E6BE6')),'')
  +V('la lámpara',G(520,0,LN('M0 0V54',K,5)+P('M-60 100Q0 14 60 100Z','#E8483F')+C(0,104,13,'#FFE36E')),G(520,0,LN('M0 0V54',K,5)+P('M-60 100Q0 14 60 100Z','#2FA36B')+C(0,104,13,'#FFE36E')))
  +R(990,190,180,470,'#BFE3EA',14)+LN('M990 370H1170',K,4)+LN('M1010 300V345M1010 395V450','#6B8790',9)+V('el imán de la nevera',G(1105,265,flor('#E84C88','#FFD23F',15)),G(1105,265,corazon('#E8483F'),1.3))+V('el dibujo de la nevera',G(1090,480,R(-48,-58,96,116,'#fff',2)+G(0,-6,sol(1),.45)+P('M-36 44H36','none',5)),'')
  +V('el reloj',G(960,95,reloj(46,1)),G(960,95,reloj(46,0)))
  +pers(400,740,{s:1.14,pelo:['mono','#D8D6E0'],gafas:X('las gafas de la abuela',['ver'],''),camisa:['#8E5BC0','lunares','#fff'],abajo:['falda','#34495E'],sobre:V('el delantal',delantal('#FFD23F'),delantal('#2FB5A8')),boca:'abierta',pendientes:X('los pendientes','#E8483F',''),manoI:[-112,-300],codoI:[-116,-220],manoD:[84,-190],enI:V('lo que lleva la abuela',L('M0 20L0 -62',9,'#C98B3B')+E(0,-78,17,23,'#C98B3B'),L('M0 20L0 -50',9,'#7A4B2A')+P('M-24 -50H24V-96H-24Z','#9FB1BC')+LN('M-10 -60V-86M10 -60V-86',K,4))})
  +pers(760,740,{s:1.06,pelo:X('el pelo del nieto',['corto','#6B3F22'],['corto','#F2B632']),camisa:X('la camiseta',['#4AA3E0','rayas','#fff','corta'],['#FF9A2B','rayas','#fff','corta']),sombrero:X('el gorro de cocinero',['cocinero'],''),boca:X('la boca del nieto','sonrisa','lengua'),manoI:[-90,-190],manoD:[112,-310],codoD:[110,-220]})
  +R(200,570,760,34,'#B97B45',6)+P('M230 604H262L256 780H236ZM898 604H930L924 780H904Z','#8A5A35')
  +V('la olla',G(580,570,R(-62,-78,124,78,'#E8483F',10)+R(-70,-92,140,16,'#C8D3DA',6)+C(0,-100,9,K,0)+LN('M-62 -56H-84M62 -56H84',K,9)+LN('M-24 -122q-12 -14 0 -28t0 -28M24 -122q-12 -14 0 -28t0 -28','#fff',6)),G(580,570,R(-62,-78,124,78,'#E8483F',10)+E(0,-78,62,12,'#FFB04A')+LN('M-62 -56H-84M62 -56H84',K,9)))
  +V('el pan',G(275,568,P('M-58 0Q-66 -48 0 -48Q66 -48 58 0Z','#E0A15A')+LN('M-26 -38l10 20M0 -42l10 20M26 -38l10 20','#8A5A35',5)),G(275,568,P('M-56 0L-40 -56L56 -14V0Z','#FFD23F')+C(-20,-20,8,'#F0B020',3)+C(16,-10,6,'#F0B020',3)))
  +V('la botella de aceite',G(890,570,P('M-20 0V-66Q-20 -80 -9 -86V-112H9V-86Q20 -80 20 -66V0Z','#B9C932')+R(-20,-50,40,26,'#fff',0,3)),'')
  +V('el gato',G(560,775,gato('#F0A04B',{raya:'#B5651D'})),'')+V('el cubo',G(100,770,LN('M-34 -50Q0 -100 34 -50',K,5)+P('M-40 -52H40L30 0H-30Z','#2E6BE6')),G(100,770,LN('M-34 -50Q0 -100 34 -50',K,5)+P('M-40 -52H40L30 0H-30Z','#FFD23F')))
  +V('la cesta',G(1070,775,LN('M-54 -50Q0 -130 54 -50',K,9)+[-30,0,30].map(x=>C(x,-58,19,'#E02B3C')).join('')+P('M-64 -52H64L52 0H-52Z','#D79A5B')),G(1070,775,LN('M-54 -50Q0 -130 54 -50',K,9)+[-30,0,30].map(x=>C(x,-58,19,'#FF9A2B')).join('')+P('M-64 -52H64L52 0H-52Z','#D79A5B')));
 }},
 navidad:{n:'la Navidad',f(){
  const cal=(x,c)=>G(x,0,P('M-14 0H14V34Q38 40 34 56H-4Q-14 54 -14 40Z',c,3)+R(-18,-8,36,14,'#fff',5,3));
  return FONDO('#CFE8DC','#B4DAC8')+Array.from({length:12},(_,i)=>`<rect x="${i*100+20}" width="14" height="600" fill="#fff" opacity=".4"/>`).join('')+R(0,600,1200,200,'#B97B45',0)+LN('M0 670H1200M0 740H1200','#9A6234',4)
  +G(560,170,R(-105,-95,210,190,'#26428B',4)+[[-70,-60],[-30,-20],[40,-66],[72,-10],[-80,10],[10,-40]].map(p=>C(p[0],p[1],5,'#fff',0)).join('')+P('M-105 60Q0 30 105 60V95H-105Z','#fff',3)+V('el muñeco de nieve',C(20,44,27,'#fff',3)+C(20,6,18,'#fff',3)+C(14,2,3,K,0)+C(27,2,3,K,0)+P('M20 8L34 13L20 14Z','#FF8C2B',2)+R(4,-22,32,10,K,2,0)+R(10,-38,20,18,K,2,0),'')+LN('M0 -95V95M-105 0H105',K,5)+R(-112,-102,224,204,'none',4,10))
  +G(190,700,R(-22,-60,44,60,'#8A5A35')+P('M-150 -50L-60 -190H-110L-40 -300H-78L0 -430L78 -300H40L110 -190H60L150 -50Z','#2E8B4A')+V('las bolas del árbol',[[-80,-86],[0,-110],[78,-80],[-46,-210],[44,-216],[0,-310]].map(p=>C(p[0],p[1],16,'#E8483F')).join(''),[[-80,-86],[0,-110],[78,-80],[-46,-210],[44,-216],[0,-310]].map(p=>C(p[0],p[1],16,'#FFD23F')).join(''))+V('la punta del árbol',G(0,-440,estrella(40,'#FFD23F')),G(0,-436,corazon('#E8483F'),1.5)))
  +G(990,640,R(-150,-330,300,330,'#C8553D',4)+LN('M-150 -270H150M-150 -210H150M-150 -150H-90M90 -150H150M-150 -90H-90M90 -90H150M-60 -330V-270M50 -330V-270M-100 -270V-210M0 -270V-210M100 -270V-210','#8E3526',4)+R(-170,-352,340,30,'#8A5A35',5)+P('M-90 0V-130Q0 -190 90 -130V0Z','#2B2030')+V('el fuego',P('M-54 0C-70 -50 -30 -60 -28 -104C0 -80 2 -70 10 -112C40 -80 70 -40 50 0Z','#FF8C2B')+P('M-26 0C-34 -30 -6 -36 0 -62C14 -40 34 -28 24 0Z','#FFE36E',3),'')+L('M-60 -8L60 -4',16,'#7A4B2A'))
  +G(990,330,V('los calcetines',cal(-90,'#2E9E4F')+cal(0,'#2E9E4F')+cal(90,'#2E9E4F'),cal(-90,'#2E9E4F')+cal(90,'#2E9E4F')))
  +V('la vela',G(1110,288,R(-13,-62,26,62,'#fff',3)+E(0,-78,9,16,'#FFB627',3)),'')+V('el reloj',G(890,235,reloj(44,1)),G(890,235,P('M-30 50H30L22 14Q34 -20 0 -44Q-34 -20 -22 14Z','#4AA3E0')+C(0,-4,9,'#fff',3)))
  +V('el cuadro',G(1000,130,R(-74,-54,148,108,'#C98B3B')+R(-58,-38,116,76,'#fff')+G(0,6,corazon('#E8483F'),1.4)),G(1000,130,R(-74,-54,148,108,'#C98B3B')+R(-58,-38,116,76,'#A9E3FA')+P('M-58 38L-20 -14L10 20L30 -4L58 38Z','#fff',3)))
  +pers(480,740,{s:1.14,panza:18,pelo:['calvo','#EDEDF2'],barba:X('la barba del abuelo',['barba','#fff'],['bigote','#fff']),sombrero:X('el gorro del abuelo',['papanoel'],''),camisa:X('el jersey del abuelo',['#D7263D','rayas','#fff'],['#2E6BE6','rayas','#fff']),abajo:['largo','#4B3A5A'],manoI:[-100,-170],manoD:[112,-310],codoD:[112,-220],enD:V('lo que lleva el abuelo',P('M-18 -50H18L8 -14V10H-8V-14Z','#FFF2A8')+R(-18,8,36,8,'#C8D3DA',3,3),G(0,-26,P('M-26 0H26L18 -34H-18Z','#FFD23F')+C(0,6,8,'#C98B3B',3)+C(0,-40,7,'#E8483F',3)))})
  +pers(750,740,{s:.98,pelo:X('el pelo de la niña',['coletas','#8A4B22'],['largo','#8A4B22']),camisa:X('el vestido de la niña',['#2E9E4F','lunares','#fff'],['#E84C88','lunares','#fff']),abajo:['falda','#C0392B'],boca:X('la boca de la niña','abierta','oh'),manoI:[-110,-300],codoI:[-108,-220],manoD:[86,-170]})
  +V('el perro',G(1010,765,perro('#fff',{collar:'#E8483F',mancha:'#8A5A35'})),G(1010,765,perro('#C98B4F',{collar:'#2E6BE6'})))
  +V('el regalo pequeño',G(110,785,regalo(100,80,'#8E5BC0','#FFD23F')),'')+V('el regalo grande',G(270,785,regalo(130,104,'#2E6BE6','#fff')),G(270,785,regalo(130,104,'#FFD23F','#E8483F')))
  +V('la pandereta',G(630,765,E(0,0,48,20,'#F2CF7A')+C(-40,2,8,'#C8D3DA',3)+C(40,2,8,'#C8D3DA',3)+C(0,17,8,'#C8D3DA',3)),'');
 }},
 boda:{n:'la boda',f(){
  const arco=(a,b)=>[[-190,-20],[-192,-110],[-184,-200],[-150,-285],[-80,-338],[0,-356],[80,-338],[150,-285],[184,-200],[192,-110],[190,-20]].map((p,i)=>G(p[0],p[1],flor(i%2?a:b,'#FFD23F',15))).join('');
  return FONDO('#A9E0FF','#EAF8FF')+P('M0 470Q300 400 600 450T1200 430V800H0Z','#8CCB5E')+P('M470 800L560 540H680L790 800Z','#F4B6C8')
  +V('el sol',G(1100,90,sol(1)),nube(1090,95,1.1))+nube(850,90,.9)
  +G(150,450,R(-80,-150,160,150,'#FFF6E3',2)+P('M-96 -146L0 -236L96 -146Z','#D9643A')+R(-34,-310,68,110,'#FFF6E3',2)+P('M-44 -306L0 -370L44 -306Z','#D9643A')+V('la campana',P('M-20 -226Q-18 -272 0 -272Q18 -272 20 -226Z','#FFD23F')+C(0,-222,6,K,0),'')+V('la puerta de la iglesia',P('M-28 0V-66Q0 -104 28 -66V0Z','#8A5A35'),P('M-28 0V-66Q0 -104 28 -66V0Z','#2E6BE6')))
  +G(620,640,LN('M-190 0V-160Q-190 -350 0 -350Q190 -350 190 -160V0','#3E8E41',20)+V('las flores del arco',arco('#fff','#E84C88'),arco('#fff','#8E5BC0')))
  +V('la paloma',G(350,150,pajaro('#fff'),1.25,0,1),'')+V('el corazón',G(620,170,corazon('#E8483F'),2),'')
  +pers(530,740,{s:1.14,pelo:X('el pelo de la novia',['largo','#6B3F22'],['mono','#6B3F22']),detras:P('M-52 -384Q0 -440 52 -384Q96 -200 116 -40H-116Q-96 -200 -52 -384Z','#fff'),camisa:['#fff','','','larga'],abajo:X('el vestido de la novia',['vestido','#fff'],['vestido','#FFD6E4']),pendientes:'#FFD23F',sobre:V('el collar',collar('#4AA3E0'),''),boca:'labios',manoI:[-88,-196],codoI:[-92,-226],manoD:[84,-160],enI:V('el ramo',P('M-9 0L0 46L9 0Z','#3E8E41')+[[-22,-12],[0,-26],[22,-12],[0,-4]].map(p=>G(p[0],p[1],flor('#E8483F','#FFD23F',10))).join(''),P('M-9 0L0 46L9 0Z','#3E8E41')+[[-22,-12],[0,-26],[22,-12],[0,-4]].map(p=>G(p[0],p[1],flor('#FFD23F','#8A5A35',10))).join('')),zapatos:'#EAEAF2'})
  +pers(745,740,{s:1.16,pelo:['corto','#3A2A20'],barba:X('el bigote del novio',['',''],['bigote','#3A2A20']),sombrero:X('el sombrero del novio',['copa','#34344A'],''),camisa:['#34344A'],abajo:['largo','#34344A'],sobre:P('M-20 -278H20L8 -190H-8Z','#fff',3)+V('la pajarita',pajarita('#E8483F'),corbata('#4AA3E0')),zapatos:'#1E1E2A',manoI:[-86,-160],manoD:[110,-320],codoD:[112,-226]})
  +pers(300,745,{s:1.02,pelo:['rizo','#D8D6E0'],camisa:X('la chaqueta de la madrina',['#2FB5A8','','','larga'],['#FF9A2B','','','larga']),abajo:X('la falda de la madrina',['falda','#2FB5A8'],['falda','#8E5BC0']),pendientes:'#FFD23F',gafas:X('las gafas de la madrina',['ver'],''),boca:'abierta',manoI:[-110,-290],codoI:[-108,-216],manoD:[80,-160],enI:V('el pañuelo',P('M0 0L-44 -30L-20 -60L10 -44L30 -58L26 -16Z','#fff'),'')})
  +G(1030,740,`<ellipse cx="0" cy="40" rx="130" ry="14" fill="${K}" opacity=".18"/>`+P('M-120 -110H120L104 40H-104Z','#fff')+V('el lazo de la mesa',P('M-120 -110H120L117 -84Q60 -52 0 -84Q-60 -52 -117 -84Z','#E84C88'),P('M-120 -110H120L117 -84Q60 -52 0 -84Q-60 -52 -117 -84Z','#4AA3E0'))+R(-78,-170,156,60,'#FFF2E0',8)+R(-54,-222,108,54,'#FFD6E4',8)+R(-32,-268,64,48,'#FFF2E0',8)+V('los muñecos de la tarta',C(-12,-306,9,'#FFD0A8',3)+P('M-24 -268L-12 -298L0 -268Z','#fff',3)+C(12,-306,9,'#FFD0A8',3)+R(4,-298,16,30,'#34344A',3,3),G(0,-290,corazon('#E8483F')))+V('las guindas de la tarta',[-50,-16,18,52].map(x=>C(x,-140,9,'#E02B3C',3)).join(''),''))
  +V('los globos',globo('#FF9EC4',1080,230,1110,440)+globo('#FFD23F',1150,270,1110,440),globo('#FF9EC4',1080,230,1110,440))
  +V('el perro',G(110,770,perro('#fff',{collar:'#E84C88',mancha:'#33303B',oreja:'#33303B'}),1,0,1),'')
  +V('el gatito',G(915,785,gato('#8D99A6',{lazo:'#E8483F'}),.7),'');
 }},
 pesca:{n:'el lago',f(){
  const pato=(c)=>P('M-40 0C-44 -26 -10 -22 2 -20C4 -50 40 -52 38 -28C36 -14 34 0 20 8H-26Q-38 8 -40 0Z',c)+P('M36 -34L58 -28L36 -22Z','#FF8C2B',3)+C(24,-34,4,K,0);
  return FONDO('#9BDCFF','#E3F6FF')+P('M0 330L170 170L330 330ZM250 330L460 130L700 330Z','#9DB4D8')+P('M418 170L460 130L506 170L482 178L460 164L440 180Z','#fff',3)+P('M0 330Q300 280 620 320T1200 300V420H0Z','#7CC05A')+R(-10,380,1220,430,'#4FB0E0',0,4)+LN('M60 450q30 -14 60 0t60 0M430 520q30 -14 60 0t60 0M930 460q30 -14 60 0t60 0M60 640q30 -14 60 0t60 0M760 430q30 -14 60 0t60 0','#C6ECFB',6)
  +V('el sol',G(1080,100,sol(1)),'')+nube(780,90,1)+V('el pájaro',G(180,90,pajaro('#E8483F')),'')
  +G(960,350,V('la casita',R(-60,-76,120,76,'#FFF2D9',2)+P('M-76 -72L0 -132L76 -72Z','#D8433A')+R(-14,-42,28,42,'#7A4B2A',2),R(-60,-76,120,76,'#FFF2D9',2)+P('M-76 -72L0 -132L76 -72Z','#2E6BE6')+R(-14,-42,28,42,'#7A4B2A',2)))+G(1120,360,arbol('#3E8E41'),.8)+V('el pino',G(90,360,P('M-10 0V-30H10V0ZM-60 -28L-30 -80H-46L0 -160L46 -80H30L60 -28Z','#2E7D4A')),'')
  +V('la barca',G(280,440,LN('M0 -10V-110',K,6)+P('M6 -108L62 -20H6Z','#fff')+P('M-80 -12H80L56 24H-56Z','#E8483F')),G(280,440,LN('M0 -10V-110',K,6)+P('M6 -108L62 -20H6Z','#FFD23F')+P('M-80 -12H80L56 24H-56Z','#E8483F')))
  +V('el pato',G(470,520,pato('#fff')),G(470,520,pato('#8A5A35')))
  +R(560,720,660,90,'#B97B45',4)+LN('M560 750H1200M660 720V800M780 720V800M900 720V800M1020 720V800M1130 720V800','#8A5A35',5)
  +V('lo que ha pescado',G(300,560,LN('M0 -330V-40',K,3)+P('M-28 0C-10 -44 36 -44 56 -4C36 34 -10 34 -28 0ZM-24 0L-58 -26V26Z','#FF8C2B')+C(34,-10,5,K,0)),G(300,560,LN('M0 -330V-40',K,3)+P('M-24 -46H16V8L60 16Q74 40 50 42H-24Z','#7A4B2A')+LN('M-24 -26H16',K,4)))+LN('M668 420L300 230',K,12)+LN('M668 420L300 230','#D9A86C',5)
  +pers(770,745,{s:1.16,panza:16,pelo:['calvo','#D8D6E0'],barba:X('el bigote del abuelo',['bigote','#D8D6E0'],['barba','#D8D6E0']),gafas:X('las gafas del abuelo',['ver'],['sol']),sombrero:X('el sombrero del abuelo',['paja'],['gorra','#2E6BE6']),camisa:X('la camisa',['#E8483F','cuadros','#fff'],['#2E9E4F','cuadros','#fff']),abajo:['largo','#6B7F4A'],sobre:'',zapatos:X('las botas','#FFD23F','#34344A'),manoI:[-92,-282],codoI:[-112,-214],manoD:[90,-160]})
  +pers(1030,745,{s:.94,pelo:X('el pelo de la niña',['coletas','#C5632F'],['rizo','#C5632F']),camisa:X('la camiseta de la niña',['#FFD23F','lunares','#E8483F','corta'],['#8E5BC0','lunares','#fff','corta']),abajo:['corto','#2E6BE6'],boca:'abierta',manoI:[-86,-160],manoD:[108,-310],codoD:[106,-220],enD:V('el cazamariposas',L('M0 40V-60',8,'#8A5A35')+P('M-32 -90Q-32 -60 0 -60Q32 -60 32 -90L16 -20Q0 10 -16 -40Z','#fff',3)+E(0,-90,34,14,'none'),'')})
  +V('el cubo',G(620,765,LN('M-30 -46Q0 -92 30 -46',K,5)+P('M-36 -48H36L28 0H-28Z','#2E9E4F')),G(620,765,LN('M-30 -46Q0 -92 30 -46',K,5)+P('M-36 -48H36L28 0H-28Z','#E8483F')))
  +V('la rana',G(130,740,E(0,14,74,18,'#3E9E52')+E(0,-14,34,24,'#8CCB5E')+C(-16,-38,11,'#fff',3)+C(16,-38,11,'#fff',3)+C(-15,-37,4,K,0)+C(17,-37,4,K,0)+P('M-16 -12Q0 2 16 -12')),G(130,740,E(0,14,74,18,'#3E9E52')+G(0,-8,flor('#FF9EC4','#FFD23F',18))))
  +V('el pez que salta',G(420,690,P('M-40 20C-34 -30 20 -44 44 -8C24 -10 10 4 6 22C-10 14 -26 12 -40 20ZM-38 14L-62 26L-44 40Z','#5E7FA8')+C(26,-16,4,K,0)+LN('M-60 50q30 -14 60 0t60 0','#C6ECFB',6)),'')
  +V('los juncos',G(60,620,LN('M-20 0V-90M6 0V-120M30 0V-80','#2E7D32',7)+R(-27,-116,14,40,'#8A5A35',7)+R(-1,-148,14,40,'#8A5A35',7)+R(23,-108,14,40,'#8A5A35',7)),'');
 }},
 terraza:{n:'la terraza del bar',f(){
  const vent=(x,c)=>G(x,150,R(-50,-60,100,120,'#A9E3FA',2)+LN('M0 -60V60M-50 0H50',K,4)+R(-84,-64,30,128,c,2)+R(54,-64,30,128,c,2));
  return FONDO('#FFF1D6','#FFE0B0')+R(0,610,1200,190,'#C9B79C',0)+LN('M0 700H1200M180 610L110 800M480 610L450 800M760 610L790 800M1040 610L1110 800','#A8967B',4)
  +V('la ventana de la izquierda',vent(150,'#2E9E4F'),vent(150,'#E8483F'))+vent(1050,'#2E9E4F')
  +V('la maceta de la ventana',G(1050,178,maceta('#D9743A','#E84C88')),'')
  +R(440,250,320,360,'#8A5A35',4)+R(462,290,130,320,'#BFE6FF',2)+R(608,290,130,320,'#6B4226',2)+C(626,460,8,'#FFD23F',3)
  +G(600,120,V('el letrero',R(-150,-46,300,92,'#B23A2A',12)+T(0,24,'BAR',70,'#fff'),R(-150,-46,300,92,'#2E6BE6',12)+T(0,24,'BAR',70,'#fff')))
  +[0,1,2,3,4,5].map(i=>P(`M${400+i*67} 210H${467+i*67}V270Q${433+i*67} 304 ${400+i*67} 270Z`,i%2?'#fff':'#2E9E4F')).join('')
  +V('el pájaro',G(330,60,pajaro('#4AA3E0'),1.1),'')+V('la farola',G(900,612,farola(1)),G(900,612,farola(0)))
  +V('el gato de la puerta',G(528,612,gato('#33303B'),.95),'')
  +pers(330,730,{s:1.14,pelo:['corto','#3A2A20'],barba:X('el bigote del camarero',['bigote','#3A2A20'],['','']),camisa:['#fff'],sobre:P('M-44 -272Q0 -240 44 -272L48 -150H-48Z','#34344A')+P('M-16 -278L0 -230L16 -278Z','#fff',3)+V('la pajarita del camarero',pajarita('#E8483F'),''),abajo:X('el pantalón del camarero',['largo','#34344A'],['largo','#8A5A35']),manoI:[-116,-300],codoI:[-116,-220],manoD:[84,-160],enI:R(-70,-24,140,12,'#C8D3DA',5)+V('la bandeja',G(-32,-26,taza('#fff'))+G(30,-24,P('M-17 -58H17L13 0H-13Z','#FFB04A')),G(-32,-26,taza('#fff')))})
  +pers(1000,735,{s:1.14,espejo:1,pelo:['rizo','#D8D6E0'],camisa:X('la blusa',['#E84C88','flores','#fff'],['#2FB5A8','flores','#fff']),abajo:['falda','#34495E'],gafas:X('las gafas',['ver'],['sol']),boca:X('la boca de la señora','abierta','labios'),pendientes:'#FFD23F',manoI:[-84,-150],manoD:[112,-270],codoD:[116,-206],enD:V('el abanico',P('M0 6L-46 -46Q0 -84 46 -46Z','#E8483F')+LN('M0 6L-22 -58M0 6V-64M0 6L22 -58',K,3),P('M0 6L-46 -46Q0 -84 46 -46Z','#FFD23F')+LN('M0 6L-22 -58M0 6V-64M0 6L22 -58',K,3))})
  +G(690,770,E(0,0,60,12,'#5E7FA8')+L('M0 0V-150',12,'#5E7FA8')+E(0,-154,120,20,'#fff')+V('la tapa',E(-54,-160,44,10,'#EAF1F5')+[-20,0,20].map(x=>C(-54+x,-174,11,'#8CA83A',3)).join(''),E(-54,-160,44,10,'#EAF1F5')+P('M-90 -164Q-54 -206 -18 -164Z','#FFD23F'))+V('la copa',G(46,-158,P('M-24 -84H24Q24 -40 0 -36Q-24 -40 -24 -84Z','#A3284B')+LN('M0 -36V-6M-16 -4H16',K,5)),G(46,-158,P('M-22 -66H22L17 0H-17Z','#FFD23F')+R(-24,-82,48,18,'#fff',8))))
  +V('la pizarra',G(110,740,P('M-60 0L-46 -150H46L60 0Z','#34344A')+T(0,-96,'HOY',32,'#fff')+T(0,-52,'5 €',38,'#FFD23F')),G(110,740,P('M-60 0L-46 -150H46L60 0Z','#34344A')+T(0,-96,'HOY',32,'#fff')+T(0,-52,'8 €',38,'#FFD23F')))
  +V('el perro',G(500,775,perro('#E9C08A',{collar:'#E8483F'})),G(500,775,perro('#E9C08A',{collar:'#E8483F',mancha:'#8A5A35',oreja:'#fff'})))
  +V('la pelota',G(850,765,C(0,0,26,'#E8483F')+LN('M-24 -6Q0 10 24 -6','#fff',5)),'')+V('la maceta grande',G(1140,720,planta('#D9743A','#3E8E41'),1.2),'');
 }},
 parque:{n:'el parque',f(){
  const bici=(c)=>C(-52,0,36,'none',7)+C(52,0,36,'none',7)+LN('M-52 0L-24 -52H34L0 0H-52M-24 -52L0 0M34 -52L52 0M30 -66L34 -52M18 -70H42',c,8)+LN('M-36 -62H-10',K,9);
  return FONDO('#9BDCFF','#EAF8FF')+P('M0 430Q300 380 640 420T1200 400V800H0Z','#8CCB5E')+P('M0 700Q300 640 620 690T1200 660V800H0Z','#EBD3A0')
  +V('una nube',nube(150,90),'')+nube(620,70,.8)+V('la cometa',G(380,120,P('M0 -56L42 0L0 62L-42 0Z','#E8483F')+LN('M0 -56V62M-42 0H42',K,4)+LN('M0 62Q30 110 0 150T-10 230','#E8483F',5)),G(380,120,P('M0 -56L42 0L0 62L-42 0Z','#8E5BC0')+LN('M0 -56V62M-42 0H42',K,4)+LN('M0 62Q30 110 0 150T-10 230','#E8483F',5)))
  +V('el sol',G(1090,100,sol(1)),G(1090,100,sol(0)))
  +V('el árbol',G(130,520,arbol('#3E8E41','#E02B3C'),1.35),G(130,520,arbol('#3E8E41','#FFD23F'),1.35))
  +G(790,540,V('el agua de la fuente',LN('M0 -140Q-60 -200 -90 -60M0 -140Q60 -200 90 -60M0 -140V-190','#4AA3E0',10),'')+P('M-14 -20L-10 -140H10L14 -20Z','#C8D3DA')+P('M-130 -50H130L104 10H-104Z','#C8D3DA')+E(0,-50,130,18,'#7CCBF0'))
  +V('la farola',G(970,560,farola(1),1.05),G(970,560,farola(0),1.05))
  +V('la mariposa',G(560,240,E(-14,-10,15,18,'#E84C88')+E(14,-10,15,18,'#E84C88')+E(-10,14,10,12,'#FFD23F')+E(10,14,10,12,'#FFD23F')+L('M0 -14V16',4,K)),'')
  +pers(330,735,{s:1.14,panza:14,pelo:['calvo','#EDEDF2'],barba:X('el bigote del abuelo',['bigote','#EDEDF2'],['','']),sombrero:X('la boina',['boina','#34495E'],['paja']),camisa:X('la rebeca',['#C98B3B','','','larga'],['#2E6BE6','','','larga']),sobre:V('la corbata',corbata('#E8483F'),pajarita('#2E9E4F')),abajo:['largo','#5B5B73'],manoI:[-94,-150],manoD:[104,-300],codoD:[110,-220],enI:V('el bastón',LN('M0 154V-6Q0 -34 -24 -30',K,14)+LN('M0 154V-6Q0 -34 -24 -30','#8A5A35',7),'')})
  +pers(580,745,{s:.94,pelo:X('el pelo del niño',['corto','#F2B632'],['rizo','#6B3F22']),gafas:X('las gafas del niño','',['ver']),camisa:X('la camiseta',['#2FB5A8','rayas','#fff','corta'],['#E8483F','rayas','#fff','corta']),abajo:['corto','#34495E'],boca:'abierta',manoI:[-90,-170],manoD:[110,-310],codoD:[106,-220],enD:V('el molinillo',L('M0 30V-50',6,'#8A5A35')+[0,90,180,270].map((a,i)=>G(0,-54,P('M0 0Q4 -36 34 -34Q26 -8 0 0Z',i%2?'#FFD23F':'#E84C88',3),1,a)).join('')+C(0,-54,5,'#fff',3),'')})
  +V('la bicicleta',G(1080,700,bici('#E8483F'),1.1),G(1080,700,bici('#2E6BE6'),1.1))
  +V('el perro',G(850,750,perro('#8A5A35',{collar:'#FFD23F',oreja:'#5B3A29'})),G(850,750,perro('#8A5A35',{collar:'#FFD23F',oreja:'#5B3A29',mancha:'#fff'})))
  +V('las flores',G(80,690,LN('M-30 0V-40M0 0V-56M30 0V-40','#2E7D32',6)+G(-30,-44,flor('#E84C88'))+G(0,-62,flor('#E84C88'))+G(30,-44,flor('#E84C88'))),'')
  +V('la paloma',G(700,770,pajaro('#AFC4CC'),1.1),'')+V('el balón',G(180,765,C(0,0,28,'#fff')+P('M0 -12L11 -4L7 10H-7L-11 -4Z',K,0)),G(180,765,C(0,0,28,'#FF8C2B')+LN('M-28 0H28M0 -28V28',K,3)));
 }},
 campo:{n:'la granja',f(){
  return FONDO('#9BDCFF','#E8F8FF')+P('M0 420Q200 330 420 400T820 380T1200 410V800H0Z','#8CCB5E',4)+P('M0 560Q300 520 620 556T1200 540V800H0Z','#6DB548',4)
  +V('el sol',G(1090,100,sol(1)),nube(1080,110,1.2))+nube(420,90,.9)
  +G(190,440,P('M-30 0L-22 -190H22L30 0Z','#fff')+P('M-34 -186L0 -232L34 -186Z','#C0392B')+V('las aspas del molino',G(0,-180,[0,90,180,270].map(a=>G(0,0,R(-11,-120,22,100,'#E0A15A',2)+LN('M0 0V-20',K,6),1,a+20)).join('')+C(0,0,9,'#8A5A35')),G(0,-180,[0,90,180,270].map(a=>G(0,0,R(-11,-120,22,100,'#fff',2)+LN('M0 0V-20',K,6),1,a+65)).join('')+C(0,0,9,'#8A5A35')))+P('M-12 0V-40Q0 -56 12 -40V0Z','#8A5A35'))
  +G(800,440,R(-130,-130,260,130,'#D8433A',2)+P('M-150 -124L0 -230L150 -124Z','#7A4B2A')+V('la puerta del granero',R(-44,-92,88,92,'#fff',2)+LN('M-44 -92L44 0M44 -92L-44 0','#D8433A',8)+R(-44,-92,88,92,'none',2),R(-44,-92,88,92,'#3A2A20',2))+V('la ventana del granero',C(0,-160,20,'#FFE36E'),''))
  +G(1080,560,V('el árbol',arbol('#3E8E41','#E02B3C'),arbol('#3E8E41')),1.25)
  +V('el pájaro',G(560,170,pajaro('#4AA3E0')),G(560,170,pajaro('#E8483F')))
  +[0,1,2,3,4,5,6].map(i=>R(-10+i*66,540,22,96,'#D9A86C',6)).join('')+R(-20,560,450,16,'#D9A86C',4)+R(-20,600,450,16,'#D9A86C',4)
  +pers(400,755,{s:1.2,panza:10,piel:'#F2B78A',pelo:['corto','#B9B6C2'],camisa:X('la camisa',['#E8483F','cuadros','#fff'],['#2E6BE6','cuadros','#fff']),abajo:['largo','#4B6FA5'],sobre:P('M-32 -210H32V-150H46V-120H-46V-150H-32Z','#4B6FA5')+LN('M-30 -208L-34 -270M30 -208L34 -270',K,14)+LN('M-30 -208L-34 -270M30 -208L34 -270','#4B6FA5',8)+V('el bolsillo del peto',G(0,-186,flor('#fff')),''),sombrero:X('el sombrero del granjero',['paja'],['gorra','#2E9E4F']),boca:X('la boca del granjero','sonrisa','oh'),barba:X('el bigote del granjero',['',''],['bigote','#B9B6C2']),zapatos:X('las botas','#5B3A29','#E8B10E'),manoI:[-104,-200],codoI:[-108,-240],manoD:[96,-170],enI:V('la horca',L('M0 200V-110',9,'#B97B45')+LN('M-26 -160V-124Q-26 -110 0 -110Q26 -110 26 -124V-160M0 -110V-166',K,8),L('M0 200V-110',9,'#B97B45')+P('M-24 -104H24V-150Q0 -176 -24 -150Z','#9FB1BC')),enD:LN('M-24 6Q0 -40 24 6',K,5)+P('M-32 6H32L22 48H-22Z','#D79A5B')+V('los huevos',[-16,0,16].map(x=>E(x,2,11,14,'#FFF6E3',3)).join(''),[-16,0,16].map(x=>LN(`M${x} 6l0 -10`,'#3E8E41',8)+C(x,4,10,'#E02B3C',3)).join(''))})
  +G(800,740,`<ellipse cx="0" cy="0" rx="150" ry="14" fill="${K}" opacity=".18"/>`+LN('M118 -150Q160 -120 146 -60',K,10)+C(146,-54,11,'#7A4B2A')+L('M-80 -60V-10M-44 -60V-10M56 -60V-10M94 -60V-10',22,'#fff')+P('M-110 -170Q0 -196 110 -170Q140 -110 104 -64Q0 -44 -104 -64Q-134 -120 -110 -170Z','#fff')+V('las manchas de la vaca','<path d="M-60 -172C-20 -184 10 -150 -20 -124C-60 -110 -90 -140 -60 -172ZM40 -120C80 -150 118 -120 100 -84C70 -66 30 -90 40 -120Z" fill="#33303B"/>','<path d="M-60 -172C-20 -184 10 -150 -20 -124C-60 -110 -90 -140 -60 -172ZM40 -120C80 -150 118 -120 100 -84C70 -66 30 -90 40 -120Z" fill="#B5702F"/>')+E(40,-58,24,14,'#FFB3B8')+P('M-172 -206L-196 -226L-168 -228ZM-94 -206L-70 -226L-98 -228Z','#FFF2C9')+E(-190,-190,20,10,'#fff')+E(-76,-190,20,10,'#fff')+P('M-172 -200C-172 -232 -94 -232 -94 -200L-104 -140H-162Z','#fff')+E(-133,-136,40,24,'#FFB3B8')+C(-146,-138,4,K,0)+C(-120,-138,4,K,0)+C(-150,-186,6,K,0)+C(-116,-186,6,K,0)+V('la flor de la vaca',G(-134,-122,LN('M0 0L-40 10','#3E8E41',5)+G(-44,10,flor('#E84C88'))),'')+V('el cencerro',L('M-104 -150Q-100 -126 -92 -122',7,'#E8483F')+P('M-104 -122H-78L-74 -92H-108Z','#FFD23F')+C(-91,-88,5,K,0),''),1.1)
  +G(610,765,V('la gallina',gallina('#fff'),gallina('#C46A2D')))+V('el pollito',G(520,780,C(0,-16,17,'#FFD23F')+C(-12,-36,12,'#FFD23F')+P('M-22 -36L-34 -32L-23 -28Z','#FF8C2B',3)+C(-14,-38,3,K,0)),'')
  +V('las flores',G(1080,740,LN('M-30 0V-40M0 0V-56M30 0V-40','#2E7D32',6)+G(-30,-44,flor('#fff'))+G(0,-62,flor('#fff'))+G(30,-44,flor('#fff'))),G(1080,740,LN('M-30 0V-40M0 0V-56M30 0V-40','#2E7D32',6)+G(-30,-44,flor('#E8483F'))+G(0,-62,flor('#E8483F'))+G(30,-44,flor('#E8483F'))))
  +V('la mariposa',G(200,520,E(-14,-10,15,18,'#FF9A2B')+E(14,-10,15,18,'#FF9A2B')+E(-10,14,10,12,'#FFD23F')+E(10,14,10,12,'#FFD23F')+L('M0 -14V16',4,K)),'');
 }},
};
return{ESC,V,X,pers,h:{K,R,E,C,P,LN,L,G,T,estrella,corazon,flor,nube,sol,arbol,farola,perro,gato,pajaro,gallina,globo,regalo,planta,maceta,reloj,taza,banderines,limpia:()=>{reg=[];}},arma(k){reg=[];const s=ESC[k].f(),r=reg;const pinta=el=>{let t=s;for(let i=0;i<4&&t.includes('\u0001');i++)t=t.replace(/\u0001(\d+)\u0002/g,(_,n)=>`<g data-d="${n}">${r[n][el(+n)?'b':'a']}</g>`);return`<svg viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">${t}</svg>`;};return{n:ESC[k].n,d:r.map(x=>x.n),falta:r.map(x=>!x.a||!x.b),pinta};}};
})();
