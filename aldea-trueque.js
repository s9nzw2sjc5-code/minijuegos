// Aldea · mercado: trueques con cuatro aldeas de cerca. Cada una tiene lo suyo, pide lo que le falta y se hace amiga
// da: lo que ofrece · pide: lo que le falta · c: color del tejado
const ALD={molino:{n:'Valdemolino',d:'Campos y harina',da:['tri','har','pan','pat'],pide:['pie','pez','mad','zum','tab'],c:'#D9A24E'},
 puerto:{n:'Puerto Salado',d:'Barcas y redes',da:['pez','arr','uva'],pide:['mad','tab','pan','har','col'],c:'#5E8FA8'},
 pena:{n:'Peñalta',d:'Canteras y gallinas',da:['pie','hue'],pide:['bay','pan','mad','pez','zum','car'],c:'#8C8480'},
 roble:{n:'Robledal',d:'Bosque y leña',da:['mad','tab','bay'],pide:['pie','pez','pat','hue','azu','tri'],c:'#7F9A56'}};
// Lo que vale una unidad de cada cosa
const VALE={mad:1,pie:1.3,bay:.9,pez:1,tri:.9,pan:1.6,hue:1.2,har:1.5,tab:2,zum:1.6,rem:1,azu:2,car:2.4,pat:1,col:1,uva:1.1,crn:1.4,arr:1};
const merc=()=>E.merc=E.merc||{al:{},ca:[],reg:0},aldM=k=>merc().al[k]=merc().al[k]||{c:0,of:null,t:0},AMIGA=3,HERMANA=7;
// Cuánto dan por lo que piden: peor en lo difícil, mejor cuanto más amigas
const tasa=k=>(E.m==='lib'?1.1:[1.1,1,.85,.7,.55][E.d]||1)+(E.d>3?.025:.05)*Math.min(6,aldM(k).c);
function ofrece(k){const A=ALD[k],t=E.gen.length*dif().com,R=E.res,lle=r=>COMER.includes(r)?comida()/(t*6):R[r]/50;
 const da=al(5)<3?A.da.slice().sort((a,b)=>lle(a)-lle(b))[0]:A.da[al(A.da.length)],l=A.pide.filter(r=>r!==da&&R[r]>5).sort((a,b)=>R[b]*VALE[b]-R[a]*VALE[a]),pi=l.length?l[Math.min(al(2),l.length-1)]:A.pide.includes('mad')?'mad':A.pide[0];
 const v=Math.min(cabe()*.3,12+E.gen.length*.45)*(.8+Math.random()*.4);aldM(k).of={da,n:Math.max(2,Math.round(v*tasa(k)/VALE[da])),pi,m:Math.max(3,Math.round(v/VALE[pi])),fin:Math.floor(E.t)+3};}
// Cada amanecer: ofertas nuevas, y ayuda de las amigas si falta comida
function mercado_(){if(!cuantos('mercado'))return;const M=merc(),hoy=Math.floor(E.t+.01);for(const k in ALD){const a=aldM(k);if(a.of&&hoy>=a.of.fin){a.of=null;a.t=hoy;}if(!a.of&&hoy>=a.t)ofrece(k);}
 if(E.gen.length&&comida()<E.gen.length*dif().com&&hoy>=M.reg){const l=Object.keys(ALD).filter(k=>aldM(k).c>=AMIGA);if(l.length){const k=l[al(l.length)],n=Math.round(8+E.gen.length*.8);M.reg=hoy+14;M.ca.push({k,da:'pez',n,lle:E.t+.15,re:1});noti(ALD[k].n+' se ha enterado de que falta comida. Viene un carro.');}}}
function guarda_(k,n){const v=Math.max(0,Math.min(cabe()-E.res[k],n));E.res[k]+=v;return v;}
function carros(){const M=E.merc;if(!M||!M.ca.length)return;for(const c of M.ca.slice())if(E.t>=c.lle){M.ca.splice(M.ca.indexOf(c),1);const n=guarda_(c.da,c.n),b=E.ed.find(b=>b.k==='mercado')||E.ed[0];flota(b.x+1,b.y+1,'+'+n,c.da);pop('Carro de '+ALD[c.k].n+': '+n+' de '+RN[c.da].toLowerCase()+(n<c.n?'. No cabía más':''));FX.s('pon');ui();}}
function cambiaM(k){const a=aldM(k),o=a.of;if(!o||!activo('mercado')||E.res[o.pi]<o.m)return false;E.res[o.pi]-=o.m;merc().ca.push({k,da:o.da,n:o.n,lle:E.t+.3});a.of=null;a.t=Math.floor(E.t)+[2,2,2,3,6][E.d];a.c++;E.c.pr_tru=(E.c.pr_tru||0)+1;FX.s('sube',3);FX.vibra(8);
 if(a.c===AMIGA)noti(ALD[k].n+' ya es aldea amiga. Si pasáis hambre, mandará comida.');
 if(a.c===HERMANA){const n=Math.max(0,Math.min(2,camas()-E.gen.length,MAXG-E.gen.length));if(n)llega(n);E.gen.forEach(p=>{p.h=Math.min(100,(p.h??58)+8);});noti(ALD[k].n+' ya es aldea hermana. '+(n?(n===1?'Una persona se muda':'Dos personas se mudan')+' aquí.':'El pueblo lo celebra.'));}
 guarda();ui();return true;}
const cuandoM=t=>t<.2?'Llega enseguida':t<.6?'Llega en medio día':'Llega mañana';
function mercHtml(){const on=activo('mercado'),M=merc();if(!Object.keys(M.al).length)mercado_();
 return(on?'':'<p class="nota"><b class="nad">Hace falta alguien en el puesto.</b></p>')+Object.keys(ALD).map(k=>{const A=ALD[k],a=aldM(k),o=a.of,c=M.ca.find(c=>c.k===k),n=a.c>=HERMANA?'Hermana':a.c>=AMIGA?'Amiga':a.c?'Conocida':A.d,f=a.c>=HERMANA?'':a.c>=AMIGA?HERMANA-a.c:AMIGA-a.c,x=(r,q,m)=>`<span class="${m?'mal':''}">${img(ico(r),RN[r])}${q}</span>`,hay=o&&E.res[o.pi]>=o.m;
  return`<div class="fila mer">${img(ico('a_'+k))}<span><b>${A.n}</b><p>${n}${a.c&&f?' · '+f+(f===1?' trueque':' trueques')+' para ser '+(a.c>=AMIGA?'hermana':'amiga'):''}</p></span>${c?`<p class="tra">${cuandoM(c.lle-E.t)}: ${c.n} de ${RN[c.da].toLowerCase()}</p>`:''}${o?`<button class="${on&&hay?'big':'sua'} tra" data-a="mer" data-b="${k}" ${on&&hay?'':'disabled'}><span class="cos">Das ${x(o.pi,o.m,!hay)} y recibes ${x(o.da,o.n)}</span></button>`:c?'':`<p class="tra">Otra oferta ${a.t-Math.floor(E.t)<2?'mañana':'en '+(a.t-Math.floor(E.t))+' días'}</p>`}</div>`;}).join('');}
for(const k in ALD)ICO['a_'+k]=g=>{const c=ALD[k].c;elip(g,16,27,14,4,'#C9AE80');for(const[x,y,s]of[[9,26,.8],[23,26,.8],[16,28,1.1]]){g.fillStyle='#F6EEDD';g.fillRect(x-6*s,y-9*s,12*s,9*s);pol(g,[[x-8*s,y-8*s],[x+8*s,y-8*s],[x,y-18*s]],c);g.fillStyle='#7A5237';g.fillRect(x-1.6*s,y-5*s,3.2*s,5*s);}};
