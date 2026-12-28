'use strict';
/* Los juegos de imágenes, memoria y pensar */
const emo=(x,p)=>`<span class="emo"${p?` data-p="${p}"`:''}>${pic(x.e)}</span>`;

/* ¿Qué es? */
// La silueta: el fondo blanco se quita desde los bordes. Devuelve el dibujo en azul oscuro y qué parte de la foto ocupa la cosa
function silueta(im){const n=im.naturalWidth,c=el('canvas');c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,n,n);const d=x.getImageData(0,0,n,n),p=d.data,f=new Uint8Array(n*n),q=[];
  const mete=i=>{if(f[i])return;const j=i*4,a=Math.min(p[j],p[j+1],p[j+2]),b=Math.max(p[j],p[j+1],p[j+2]);if(a<224||b-a>14)return;f[i]=1;q.push(i);};
  for(let i=0;i<n;i++){mete(i);mete((n-1)*n+i);mete(i*n);mete(i*n+n-1);}while(q.length){const i=q.pop(),X=i%n;if(X)mete(i-1);if(X<n-1)mete(i+1);if(i>=n)mete(i-n);if(i<n*(n-1))mete(i+n);}
  let k=0;for(let i=0;i<n*n;i++){const j=i*4;if(f[i])p[j]=p[j+1]=p[j+2]=255;else{p[j]=28;p[j+1]=42;p[j+2]=82;k++;}}x.putImageData(d,0,0);
  const lleno=(x0,y0,w)=>{let s=0,t=0;for(let a=0;a<12;a++)for(let b=0;b<12;b++){const X=Math.min(n-1,(x0+(a+.5)/12*w)*n|0),Y=Math.min(n-1,(y0+(b+.5)/12*w)*n|0);t++;if(!f[Y*n+X])s++;}return s/t;};
  return{c,parte:k/(n*n),lleno};}
// Siluetas que se confunden de verdad (todas redondas o casi): ahí la sombra sería adivinar a ciegas
const SIN_SOMBRA=new Set([...FRUTA,...VERDURA,...GRUPOS.flat().filter(x=>['Vaso','Plato','Radio','Cazuela','Casa','Camisa','Abrigo','Salero','Zapato'].includes(x.n))].map(x=>x.e));
let turnoQue=rnd(3);
JUEGOS.quees={titulo:'¿Qué es?',async ronda(){
  const n=movil()?4:E([3,3,4,4,4,4,4,6,6,6],[6]),obj=elige('quees',GRUPOS.flat()),g=GRUPOS.find(x=>x.includes(obj)),g0=gen; // las respuestas, siempre del mismo grupo
  preguntar('¿Qué es esto?','');const im=await foto(obj.e);if(g0!==gen||K!=='quees')return;if(!im){sinFoto();return;}
  const sil=silueta(im);let tipo=['trozo','tapada','sombra'][turnoQue++%3];if(tipo==='sombra'&&(SIN_SOMBRA.has(obj.e)||sil.parte<.08||sil.parte>.85))tipo=rnd(2)?'trozo':'tapada';
  const t={trozo:'Se ve solo un trozo. ¿Qué es?',tapada:'Está medio tapado. ¿Qué es?',sombra:'¿De qué es esta sombra?'}[tipo];preguntar(t);
  const H=stage.clientHeight,W=stage.clientWidth,horiz=horizontal(),filas=2,ops=horiz?0:filas*(movil()?58:86)+(filas-1)*(movil()?11:18)+10;
  const T=Math.floor(horiz?Math.min(H-8,W*.52):Math.min(W-8,H-ops-(movil()?14:26)));if(horiz)stage.classList.add('lado');
  const caja=el('div','que pop'),foto1=caja.appendChild(el('div','dentro',pic(obj.e))),img=foto1.firstChild;caja.style.width=caja.style.height=T+'px';stage.appendChild(caja);
  let ensena,entera;
  if(tipo==='trozo'){let z=E([1.7,1.7,1.8,1.8,1.9,1.9,2,2,2.1,2.1],[2.2,2.3,2.4,2.5]),mejor=[0,0,-1];const w=1/z;
    for(let i=0;i<40;i++){const x=Math.random()*(1-w),y=Math.random()*(1-w),q=Math.min(.8,sil.lleno(x,y,w))+Math.random()*.1;if(q>mejor[2])mejor=[x,y,q];}
    const ox=mejor[0]/(1-w)*100,oy=mejor[1]/(1-w)*100;img.style.transformOrigin=`${ox}% ${oy}%`;const pon=()=>img.style.transform=`scale(${z})`;img.style.transition='none';pon();void img.offsetWidth;img.style.transition='';
    ensena=()=>{z=Math.max(1,z-.45);pon();};entera=()=>{z=1;pon();};}
  else if(tipo==='tapada'){const c=E([3,3,4,4,4],[5,5,6]),v=el('div','tapas');v.style.gridTemplateColumns=`repeat(${c},1fr)`;const ts=[...Array(c*c)].map((_,i)=>{const e=el('div','tapa');e._q=sil.lleno(i%c/c,(i/c|0)/c,1/c);v.appendChild(e);return e;});foto1.appendChild(v);
    const quita=()=>{const l=ts.filter(e=>!e.classList.contains('fuera')&&e._q>.3),e=l[rnd(l.length)];if(e)e.classList.add('fuera');};const vistas=E([3,3,4,4,3],[4,4,5]);for(let i=0;i<vistas;i++)quita();
    ensena=()=>{for(let i=0;i<(c>4?3:2);i++)quita();};entera=()=>ts.forEach(e=>e.classList.add('fuera'));}
  else{sil.c.className='sombra';foto1.appendChild(sil.c);let o=1;ensena=()=>{o-=.3;sil.c.style.opacity=Math.max(0,o);};entera=()=>{sil.c.style.opacity=0;};}
  // quien quiera ver un poco más lo pide: cuenta como media equivocación, no como fallo
  let veces=0;const mas=el('button','opt vermas',movil()?'Ver más':'Ver un poco más');mas.onclick=()=>{if(ocupado)return;err+=.4;ensena();if(++veces>=3)mas.remove();};caja.appendChild(mas);
  respuestas(shuffle([obj,...pick(g.filter(x=>x!==obj),n-1)]).map(o=>({h:o.n,ok:o===obj})),{tope:movil()?80:120,max:movil()?34:44,bien:'¡Sí! Es '+obj.a+'.',mal:'Casi. Ahora se ve un poco más.',al:o=>{if(o.ok){entera();mas.remove();}else ensena();}});
  armarPista();
}};

/* Parejas */
JUEGOS.parejas={titulo:'Parejas',rondas:3,ronda(){
  const pares=Math.min(movil()?(dif()>1?10:8):15,E([2,3,3,4,5,6,7,8,9,10],[10,11,12,12,14,15]));
  const g=[ANIMALES,FRUTA,COCINA,COSAS,ROPA].filter(l=>l.length>=pares),sel=pick(g.length?g[rnd(g.length)]:TODO,pares),cartas=shuffle([...sel,...sel]);
  preguntar('Mira bien dónde está cada uno');
  const grid=el('div','rej');stage.appendChild(grid);
  let abierta=null,hechas=0,bloq=true;
  const els=cartas.map(c=>{const d=el('button','card up',emo(c)+'<span class="q">?</span>');d._c=c;grid.appendChild(d);return d;});
  const m=rejilla(grid,cartas.length);els.forEach(d=>d.querySelector('.q').style.fontSize=m.alto*.6+'px');
  const g1=gen; // el tiempo de mirar empieza cuando ya se ven las fotos
  Promise.all(sel.map(c=>foto(c.e))).then(()=>{if(g1!==gen)return;luego(()=>{els.forEach(d=>d.classList.remove('up'));bloq=false;preguntar('Busca las dos iguales');armarPista();},2500+E([800,750,700,600,500],[450,400,330,260])*pares);});
  pistaFn=()=>{if(bloq)return null;if(abierta)return els.find(d=>d!==abierta&&d._c===abierta._c);return els.find(d=>!d.classList.contains('par'));};
  els.forEach(d=>d.onclick=()=>{
    if(bloq||ocupado||d.classList.contains('up'))return;
    d.classList.add('up');tono([[520,.08]]);
    if(!abierta){abierta=d;return;}
    const a=abierta;abierta=null;
    if(a._c===d._c){a.classList.add('par');d.classList.add('par','pop');hechas++;
      if(hechas===pares)rondaHecha('¡Muy bien! Las has encontrado todas.');else{sBien();msg('¡Sí! Son iguales.',true);decir('¡Sí! Son iguales.',false);}}
    else{bloq=true;tono([[300,.25,'triangle']]);msg('No son iguales. Prueba otra vez.');decir('No son iguales. Prueba otra vez.',false);
      luego(()=>{a.classList.remove('up');d.classList.remove('up');bloq=false;msg('');},1700);}
  });
}};

/* Paso a paso: con fotos (hacer algo) o por orden (tamaños, días, meses, números) */
JUEGOS.pasos={titulo:'Paso a paso',ronda(){
  const n=Math.min(movil()?6:8,E([3,3,3,4,4,4,5,5,5,6],[6,6,7,7,8])),conFotos=n<=4&&Math.random()<(dif()<.3?.8:.55);
  let titulo,icono=null,pasos,primera='¿Qué va primero?';
  if(conFotos){const s=elige('sec',SECUENCIAS,x=>x.t);titulo=s.t;icono=s.e;pasos=n===3?s.f.map(i=>s.p[i]):s.p.slice();primera='¿Qué se hace primero?';}
  else{
    const o=elige('ord',ORDENES.filter(x=>dif()>1||!x.exp).filter(x=>x.num||x.abc||x.p.length>=n),x=>x.t+(x.p?x.p[0].t:''));titulo=o.t;
    if(o.abc){const v={};shuffle(COSAS_TXT).forEach(x=>v[inicial(x)]=v[inicial(x)]||x);pasos=pick(Object.keys(v),n).sort().map(k=>({t:v[k]}));}
    else if(o.num){const top=E([10,10,20,20,50,50,100,100,100,100],[200,300,500,999]);pasos=pick([...Array(top).keys()],n).map(x=>x+1).sort((a,b)=>o.baja?b-a:a-b).map(x=>({t:String(x)}));}
    else if(o.p[0].e||o.p.length<7)pasos=pick([...o.p.keys()],n).sort((a,b)=>a-b).map(i=>o.p[i]);
    else{const i=rnd(o.p.length-n+1);pasos=o.p.slice(i,i+n);}
  }
  $('#ask').innerHTML=(icono?`<span class="emo">${pic(icono)}</span> `:'')+titulo+'<br>'+primera;ultimaFrase=titulo+'. '+primera;decir(ultimaFrase);
  const carta=p=>(p.e?emo(p):'')+`<small>${p.t}</small>`,soloTxt=!pasos[0].e,estrecho=movil()&&!horizontal();
  const fila=estrecho&&!soloTxt&&n<=4;
  const dos=estrecho&&(n>4||(soloTxt&&n>3)); // huecos en dos filas
  const slots=el('div','slots pasosS');stage.appendChild(slots);
  slots.style.display='grid';slots.style.gridTemplateColumns=`repeat(${dos?(n>4?3:2):n},minmax(0,1fr))`;
  const hs=Math.floor(stage.clientHeight*(dos?.17:soloTxt?.24:fila?.19:.34));
  const ss=pasos.map((_,i)=>{const s=el('div','slot',`<span class="n">${i+1}º</span>`);s.style.cssText=`height:${hs}px;max-width:none;padding:2px;overflow:hidden;min-width:0`;slots.appendChild(s);return s;});
  const row=el('div','rej');stage.appendChild(row);
  const btns=shuffle(pasos).map(p=>{const b=el('button','opt step',carta(p));b._p=p;if(fila)b.style.cssText='flex-direction:row;justify-content:flex-start;gap:14px;padding:0 12px;text-align:left';row.appendChild(b);return b;});
  const viste=(e,h,w)=>{const i=e.querySelector('.emo');if(i)i.style.fontSize=Math.floor(fila&&e.tagName==='BUTTON'?h-16:Math.min(h*.6,w*.8))+'px';};
  const m=rejilla(row,n,fila?4.6:soloTxt?1.9:1.15,fila?90:soloTxt?130:230);
  btns.forEach(b=>viste(b,m.alto,m.ancho));
  const letra=(e,max)=>{const s=e.querySelector('small');let t=max;do{s.style.fontSize=t+'px';t--;}while(t>10&&(e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1));};
  btns.forEach(b=>letra(b,soloTxt?42:24));
  let toca=0;
  pistaFn=()=>btns.find(b=>b._p===pasos[toca]);
  btns.forEach(b=>b.onclick=()=>{
    if(ocupado)return;
    const j=pasos.indexOf(b._p);if(j>toca&&b._p.l&&pasos[toca].l)[pasos[toca],pasos[j]]=[pasos[j],pasos[toca]]; // pantalón o calcetines primero: las dos valen
    if(b._p===pasos[toca]){
      const s=ss[toca];s.classList.add('full','pop');s.innerHTML=estrecho&&b._p.e?emo(b._p):carta(b._p);viste(s,estrecho&&b._p.e?hs*.85:hs,s.clientWidth);if(s.querySelector('small'))letra(s,soloTxt?34:20);
      b.classList.add('gone');toca++;quitarPista();
      if(toca===pasos.length)rondaHecha('¡Muy bien! '+pasos.map(p=>p.t).join(', ')+'.');
      else{tono([[660,.15]]);const t=toca===pasos.length-1?'¿Y al final?':'Muy bien. ¿Y después?';msg(t,true);decir(t,false);armarPista();}
    }else fallo(b,toca===0?'Ese va después. ¿Cuál va primero?':'Ese va más tarde. Prueba otro.');
  });
}};

/* Cada cosa a su sitio */
const DUDOSO={cuchillo:C_HER,tomate:C_FRU,pepino:C_FRU,pimiento:C_FRU}; // no sale si está también esa caja
let cajaSet=null;
JUEGOS.sitio={titulo:'Cada cosa a su sitio',larga:1,ronda(){
  const nc=E([2,2,3,3,3,4,4,5,5,6]),nCosas=modo==='hoy'?E([3],[4]):E([1,1,1,2,2,2,3,3,3,3],[4,4,5,6,6]);
  if(rSeg===0||!cajaSet)cajaSet=nc>=3&&nc<=4&&Math.random()<.35?CAJAS_COLOR:CAJAS[rnd(CAJAS.length)];
  const cajas=cajaSet.slice(0,nc),color=!!cajas[0].c;
  const lista=pick(cajas.flatMap(c=>c.l.filter(x=>x.e!==c.e&&!cajas.includes(DUDOSO[x.e])).map(x=>({x,c}))),nCosas);
  preguntar(color?'¿De qué color es?':'¿Dónde lo guardamos?');
  const it=el('div','emo item',pic(lista[0].x.e));it.style.fontSize=movil()?'min(29vw,18vh)':'min(42vw,28vh)';stage.appendChild(it);
  const queda=nCosas>1?stage.appendChild(el('div','queda','1 de '+nCosas)):null;
  const bins=el('div','rej');stage.appendChild(bins);
  let i=0,act;
  const btns=cajas.map(c=>{const b=el('button','opt bin',(color?`<span class="emo" data-p=".5"><i style="display:block;width:1em;height:1em;border-radius:50%;background:${c.c};border:4px solid #14264A"></i></span>`:emo(c,.55))+`<b>${c.t}</b>`);b._c=c;bins.appendChild(b);return b;});
  const m=rejilla(bins,nc,1.15,220);btns.forEach(b=>{b.querySelector('.emo').style.fontSize=Math.min(m.alto*.52,m.ancho*.6)+'px';});
  {const bs=btns.map(b=>b.querySelector('b'));let z=30;const pon=()=>bs.forEach(b=>b.style.fontSize=z+'px');pon();while(z>11&&(btns.some(b=>b.scrollWidth>b.clientWidth+1||b.scrollHeight>b.clientHeight+1)||bs.some(b=>b.offsetWidth>m.ancho-12))){z--;pon();}}
  const saca=()=>{act=lista[i];it.innerHTML=pic(act.x.e);it.style.cssText=`font-size:${it.style.fontSize}`;it.classList.remove('pop');void it.offsetWidth;it.classList.add('pop');if(queda)queda.textContent=(i+1)+' de '+nCosas;btns.forEach(b=>b.classList.remove('no','bien'));};
  saca();
  btns.forEach(b=>b.onclick=()=>{if(ocupado)return;const c=b._c;
    if(c===act.c){b.classList.add('bien');it.style.transition='transform .5s,opacity .5s';it.style.transform='scale(.3)';it.style.opacity='0';
      const t=color?'¡Muy bien! Es de color '+c.t.toLowerCase()+'.':'¡Muy bien! Va con '+c.t.toLowerCase()+'.';i++;
      if(i===nCosas)rondaHecha(t);
      else{ocupado=true;quitarPista();sBien();msg(t,true);decir(t,false);luego(()=>{ocupado=false;msg('');saca();armarPista();},1500);}}
    else{b.classList.add('no');fallo(b,'Ahí no va. Prueba en otra caja.');}});
  pistaFn=()=>btns.find(b=>b._c===act.c);
}};

/* Busca */
const LADO=deId('perro gato vaca caballo gallo cerdo oveja conejo pez pato cabra pajaro coche bicicleta sarten taza tetera martillo');
JUEGOS.busca={titulo:'Busca',ronda(){
  const cuantas=Math.min(movil()?(dif()>1?20:16):35,E([4,6,6,9,9,12,12,16,20,20],[24,24,28,30,35])),iguales=E([1,1,2,2,2,3,3,4,4,5],[5,5,6,6,7]),d=dif(),espejo=d>1&&Math.random()<.5;
  const obj=elige('busca',espejo?LADO:GRUPOS.flat()),g=GRUPOS.find(x=>x.includes(obj)),otros=GRUPOS.filter(x=>x!==g).flat();
  const pool=d<.25?shuffle(otros):d<.6?shuffle([...g,...otros]):[...shuffle(g),...shuffle(otros)]; // en difícil, los más parecidos
  const girado={...obj,gira:1},ng=espejo?E([0],[3,4,4,5,5]):0; // en experto, algunos miran hacia el otro lado
  const fichas=shuffle([...Array(iguales).fill(obj),...Array(ng).fill(girado),...pool.filter(x=>x!==obj).slice(0,cuantas-iguales-ng)]);
  preguntar(espejo?'Toca los '+NUM[iguales]+' que miran hacia el mismo lado que este':iguales>1?'Toca los '+NUM[iguales]+' que son iguales a este':'Toca el que es igual a este');
  stage.appendChild(el('div','model',`<span>Busca:</span>${emo(obj)}`));if(baja())stage.classList.add('lado');
  const grid=el('div','rej');stage.appendChild(grid);
  let quedan=iguales;
  const btns=fichas.map(f=>{const b=el('button','opt find',emo(f));b._f=f;if(f.gira)b.querySelector('img').style.transform='scaleX(-1)';grid.appendChild(b);
    b.onclick=()=>{if(ocupado||b.classList.contains('bien'))return;
      if(f===obj){b.classList.add('bien','pop');quedan--;quitarPista();
        if(!quedan)rondaHecha('¡Muy bien! Es '+obj.a+'.');else{tono([[660,.15]]);const t=quedan===1?'¡Sí! Queda uno.':'¡Sí! Quedan '+quedan+'.';msg(t,true);decir(t,false);armarPista();}}
      else{b.classList.add('no');fallo(b,f.gira?'Ese mira hacia el otro lado. Busca otro.':'Ese no es igual. Busca otro.');}};return b;});
  rejilla(grid,cuantas);
  pistaFn=()=>btns.find(b=>b._f===obj&&!b.classList.contains('bien'));
}};

/* Puzzle */
function imagenPuzzle(i){
  const c=document.createElement('canvas');c.width=c.height=760;const x=c.getContext('2d');x.fillStyle='#DCE8F8';x.fillRect(0,0,760,760);
  if(i)x.drawImage(i,0,0,760,760);
  return c;
}
// Dos trozos que se ven iguales (solo fondo) valen el uno por el otro: no es un error ponerlos cambiados
function piezasIguales(lz,cx,cy){
  const q=8,c=document.createElement('canvas');c.width=cx*q;c.height=cy*q;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(lz,0,0,cx*q,cy*q);
  const t=[...Array(cx*cy).keys()].map(i=>x.getImageData(i%cx*q,Math.floor(i/cx)*q,q,q).data);
  return(a,b)=>t[a].every((v,k)=>Math.abs(v-t[b][k])<(cx*cy>16?26:16));
}
// Columnas y filas de cada nivel (del 1 al 10) en cada modo, y cuánto se ve el dibujo de debajo
const PIEZAS={facil:[[3,3],[3,3],[3,4],[3,4],[3,4],[4,4],[4,4],[4,4],[4,5],[4,5]],medio:[[4,4],[4,5],[4,5],[4,5],[5,5],[5,5],[5,5],[5,6],[5,6],[5,6]],
  dificil:[[5,5],[5,6],[5,6],[5,6],[6,6],[6,6],[6,6],[6,7],[6,7],[6,7]],experto:[[6,6],[6,7],[6,7],[7,7],[7,7],[7,7],[7,8],[7,8],[8,8],[8,8]]};
const GUIA={facil:[.32,.2],medio:[.18,.12],dificil:[.1,.06],experto:[.05,0]};
const BANDEJA=12; // las piezas salen poco a poco, para que se vean grandes
let pzMedio=null; // el puzzle a medias: al girar la tablet sigue el mismo, con sus piezas puestas
JUEGOS.puzzle={titulo:'Puzzle',rondas:3,partida:{facil:3,medio:2,dificil:2,experto:1},async ronda(){
  const sigue=girando?pzMedio:null,pz=sigue?sigue.pz:elige('puzzle',PUZZLES,p=>p[0]),g0=gen;preguntar('Toca una pieza y después su sitio');
  let [cx,cy]=PIEZAS[MODO][nv()-1];const horiz=horizontal(),disp=stage.clientHeight-(movil()?8:14),dw=stage.clientWidth-(movil()?4:16),peque=movil();msg('Toca una pieza y después su sitio.');
  // el cuadro, todo lo grande que se pueda: debajo (o al lado) solo queda sitio para unas pocas piezas, que se van reponiendo
  const mide=()=>Math.floor(horiz?Math.min(disp,dw-(peque?230:300)):Math.min(dw,(disp-(peque?26:36))/(1+1.04/cy),disp-(peque?106:120)));
  if(sigue&&sigue.hechas.length)[cx,cy]=sigue.t;
  else while(mide()/Math.max(cx,cy)<(peque?horiz?44:56:72)&&cx>3){if(cy>cx)cy--;else cx--;} // que ninguna casilla quede demasiado pequeña para el dedo
  const B=mide(),N=cx*cy,hechas=sigue?sigue.hechas:[];pzMedio={pz,t:[cx,cy],hechas};peso=Math.min(1,5/N);
  const im=await foto(pz[0]);if(g0!==gen||K!=='puzzle')return;if(!im){sinFoto();return;}
  const lz=imagenPuzzle(im),img=lz.toDataURL('image/jpeg',.9),igual=piezasIguales(lz,cx,cy);
  if(N>16)stage.classList.add('muchas');const hu=N>16?2:4;
  const wrap=el('div','pz');wrap.style.flexDirection=horiz?'row':'column';stage.appendChild(wrap);
  const board=el('div','board');board.style.width=board.style.height=B+'px';
  board.style.gridTemplateColumns=`repeat(${cx},1fr)`;board.style.gridTemplateRows=`repeat(${cy},1fr)`;
  const g=el('div','ghost');const [g1,g2]=GUIA[MODO];g.style.opacity=g1+(g2-g1)*(nv()-1)/9;g.style.backgroundImage=`url(${img})`;board.appendChild(g);wrap.appendChild(board);
  const cw=(B-8-hu*2-hu*(cx-1))/cx,ch=(B-8-hu*2-hu*(cy-1))/cy;
  const bg=(e,i,w,h)=>{e.style.backgroundImage=`url(${img})`;e.style.backgroundSize=`${w*cx}px ${h*cy}px`;e.style.backgroundPosition=`${-(i%cx)*w}px ${-Math.floor(i/cx)*h}px`;};
  const holes=[...Array(N).keys()].map(i=>{const h=el('div','hole');h._i=i;h.style.cursor='pointer';board.appendChild(h);return h;});
  // piezas: se elige el reparto en columnas que las deja más grandes
  const hp=peque?8:12,bot=peque?92:132,rw=horiz?dw-B-(peque?14:30):dw-bot-hp,rh=horiz?disp-(peque?48:104):ch+8;
  const fl=Math.max(1,Math.floor((rh+hp)/(ch+hp))),co=Math.max(1,Math.floor((rw+hp)/(cw+hp))),V=Math.min(N,fl*co,BANDEJA),mj={s:1,c:Math.min(co,V)};
  const pw=Math.floor(cw*mj.s),ph=Math.floor(ch*mj.s);
  const pieces=el('div','pieces');pieces.style.gridTemplateColumns=`repeat(${mj.c},${pw}px)`;pieces.style.gap=hp+'px';const lado=el('div','lado'+(horiz?'':' fila'));if(!horiz)pieces.style.width=rw+'px';lado.appendChild(pieces);wrap.appendChild(lado);
  // «Ver la foto»: como la tapa de la caja, se enseña unos segundos (también al empezar)
  const pie=lado.appendChild(el('div','pie')),verF=pie.appendChild(el('button','opt verfoto','Ver la foto')),cuenta=N>V?pie.appendChild(el('div','queda')):null,guia=g.style.opacity;let tF=0;
  const ensena=()=>{clearTimeout(tF);g.style.opacity='1';tF=setTimeout(()=>{if(!board.classList.contains('acabado'))g.style.opacity=guia;},3500);};verF.onclick=ensena;ensena();
  let sel=null,puestas=hechas.length;hechas.forEach(i=>{holes[i].classList.add('full');bg(holes[i],i,cw,ch);});
  const pcs=shuffle([...Array(N).keys()].filter(i=>!hechas.includes(i))).map(i=>{const b=el('button','pc');b._i=i;b.style.width=pw+'px';b.style.height=ph+'px';bg(b,i,pw-4,ph-4);return b;});
  const cola=pcs.slice(V);pcs.slice(0,V).forEach(b=>pieces.appendChild(b));
  const pintaCuenta=()=>{if(cuenta){const q=N-puestas;cuenta.textContent=q===1?'Queda 1':'Quedan '+q;}};pintaCuenta();
  pcs.forEach(b=>b.onclick=()=>{if(ocupado)return;pcs.forEach(x=>x.classList.remove('sel'));sel=b;b.classList.add('sel');tono([[520,.08]]);
    quitarPista();msg('Ahora toca su sitio en el cuadro');if(!puestas)decir('Ahora toca su sitio',false);armarPista();});
  holes.forEach(h=>h.onclick=()=>{
    if(ocupado||h.classList.contains('full'))return;
    if(!sel){msg('Primero toca una pieza');decir('Primero toca una pieza',false);return;}
    if(sel._i!==h._i&&igual(sel._i,h._i)){const o=pcs.find(b=>b._i===h._i);if(o){o._i=sel._i;sel._i=h._i;bg(o,o._i,pw-4,ph-4);}}
    if(sel._i===h._i){h.classList.add('full','pop');bg(h,h._i,cw,ch);sel.classList.remove('sel');sel.classList.add('gone');if(cola.length){sel.replaceWith(cola[0]);cola.shift().classList.add('pop');pintaCuenta();}sel=null;puestas++;hechas.push(h._i);pintaCuenta();quitarPista();
      if(puestas===N){board.classList.add('acabado');g.style.opacity='1';rondaHecha('¡Muy bien! Es '+pz[1]+'.');}
      else{tono([[660,.15]]);msg('¡Muy bien! Otra pieza',true);armarPista();}}
    else{err+=peso;sNo();sacudir(sel);msg('Ahí no va. Prueba en otro sitio.');decir('Ahí no va. Prueba en otro sitio.',false);}
  });
  pistaFn=()=>sel?holes[sel._i]:pcs.find(b=>b.isConnected&&!b.classList.contains('gone'));
  armarPista();
}};

/* ¿Dónde está? */
JUEGOS.donde={titulo:'¿Dónde está?',ronda(){
  const cuantas=Math.min(movil()?(dif()>1?18:14):28,E([4,5,6,7,9,10,12,14,16,18],[20,22,24,26,28])),nb=E([1,1,1,1,1,2,2,2,3,3],[4,4,5,5,6]);
  const esc=cuantas>12?{f:'linear-gradient(#EAF4FF,#CFE3F7)',l:TODO}:elige('esc',ESCENAS.filter(x=>x.l.length>=Math.min(cuantas,8)),x=>x.f);
  const cosas=pick(esc.l,Math.min(cuantas,esc.l.length)),buscar=pick(cosas,nb);let i=0;
  preguntar('Busca '+buscar[0].a);
  const mod=stage.appendChild(el('div','model')),conFoto=dif()<.45; // en los niveles altos, solo el nombre
  const pide=()=>{if(conFoto)mod.innerHTML=emo(buscar[i]);};if(conFoto)pide();else mod.remove();
  const sc=el('div','scene');sc.style.background=esc.f;stage.appendChild(sc);
  const W=sc.clientWidth,H=sc.clientHeight,n=cosas.length;
  let mejor=null;for(let c=1;c<=n;c++){const f=Math.ceil(n/c),t=Math.min(W/c,H/f);if(!mejor||t>mejor.t)mejor={c,f,t};}
  const cols=mejor.c,rows=mejor.f,cw=W/cols,ch=H/rows,caja=Math.min(cw,ch,230)-8,size=(caja-8)/1.1;
  const celdas=shuffle([...Array(cols*rows).keys()]);
  const btns=cosas.map((c,k)=>{const ci=celdas[k],x=(ci%cols+.5)*cw+(Math.random()-.5)*(cw-caja-6),y=(Math.floor(ci/cols)+.5)*ch+(Math.random()-.5)*(ch-caja-6);
    const b=el('button','thing',`<span class="emo" style="font-size:${size}px">${pic(c.e)}</span>`);b._x=c;b.style.left=x+'px';b.style.top=y+'px';sc.appendChild(b);
    b.onclick=()=>{if(ocupado||b.classList.contains('bien'))return;const o=buscar[i];
      if(c===o){b.classList.add('bien');i++;quitarPista();btns.forEach(z=>z.classList.remove('no'));
        if(i===nb)rondaHecha('¡Muy bien! Es '+o.a+'.');
        else{sBien();msg('¡Muy bien!',true);pide();preguntar('Ahora busca '+buscar[i].a);armarPista();}}
      else{b.classList.add('no');err++;sNo();const t='Eso es '+c.a+'. Busca '+o.a+'.';msg(t);decir(t,false);}};return b;});
  pistaFn=()=>btns.find(b=>b._x===buscar[i]);
}};

/* Colores (tubos) */
const COLS=['#E53935','#FDD835','#1E63D6','#43A047','#F8A5C8','#7A4A21','#8E24AA','#37474F','#4DD0E1'];
function mezcla(h,f,a){const n=parseInt(h.slice(1),16);return`rgb(${[n>>16,n>>8&255,n&255].map(v=>v+(a-v)*f|0)})`;}
const tubosResuelto=(t,cap)=>t.every(x=>!x.length||(x.length===cap&&x.every(c=>c===x[0])));
const cima=x=>x[x.length-1];
// cuántas capas pasan de a a b (todo el bloque del mismo color que quepa)
function pasan(a,b,cap){if(!a.length||b.length>=cap||(b.length&&cima(b)!==cima(a)))return 0;let n=0;while(n<a.length&&a[a.length-1-n]===cima(a))n++;return Math.min(n,cap-b.length);}
// Busca una solución y devuelve la lista de movimientos (o null si desde aquí no se puede)
function tubosResolver(t0,cap){
  const key=t=>t.map(x=>x.join('')).sort().join('|'),orden=t=>t.reduce((s,x)=>s+x.filter((c,i)=>i&&c!==x[i-1]).length,0);
  const cubos=[],mete=n=>{const h=orden(n.t)*3+n.d;(cubos[h]||(cubos[h]=[])).push(n);};
  const vis=new Set([key(t0)]);mete({t:t0,d:0,p:null});let c=0;
  for(let h=0;h<cubos.length;){if(!cubos[h]||!cubos[h].length){h++;continue;}
    const n=cubos[h].pop();if(tubosResuelto(n.t,cap)){const m=[];for(let x=n;x.p;x=x.p)m.unshift(x.m);return m;}
    if(++c>30000)return null;
    for(let a=0;a<n.t.length;a++)for(let b=0;b<n.t.length;b++){if(a===b)continue;const A=n.t[a],q=pasan(A,n.t[b],cap);if(!q)continue;
      if(!n.t[b].length&&A.every(x=>x===A[0]))continue;
      const t=n.t.slice();t[a]=A.slice(0,-q);t[b]=[...n.t[b],...A.slice(-q)];const k=key(t);if(vis.has(k))continue;vis.add(k);const s={t,d:n.d+1,p:n,m:[a,b]};mete(s);h=Math.min(h,orden(t)*3+s.d);}
  }return null;
}
JUEGOS.tubos={titulo:'Colores',rondas:2,ronda(){
  preguntar('Junta cada color en un tubo');
  const [nc,vac,cap]=E([[2,1,3],[2,1,4],[3,2,3],[3,2,4],[4,2,3],[4,2,4],[5,2,4],[6,2,4],[6,2,4],[7,2,4]],[[7,2,4],[7,2,5],[8,2,4],[8,2,5],[9,2,5]]);
  let t,sol;
  do{const b=shuffle([...Array(nc*cap).keys()].map(i=>i%nc));t=[...Array(nc+vac).keys()].map(i=>i<nc?b.slice(i*cap,i*cap+cap):[]);sol=tubosResuelto(t,cap)?null:tubosResolver(t,cap);}while(!sol);
  const n=t.length,W=Math.min(stage.clientWidth,1000),H=stage.clientHeight-10,filas=!horizontal()&&n>5?2:1,pf=Math.ceil(n/filas),hueco=movil()?10:Math.min(34,W/pf*.2);
  const AN=Math.floor(Math.min(130,(W-hueco*(pf-1))/pf)-1),LH=Math.max(14,Math.min(80,Math.floor((H/filas-70)/cap)));
  const box=el('div','tubes');box.style.cssText=`display:grid;grid-template-columns:repeat(${pf},${AN}px);gap:0 ${hueco}px;justify-content:center;justify-items:center`;stage.appendChild(box);
  let sel=null,nuevas=[-1,0];
  const els=t.map((_,i)=>{const d=el('button','tube');d.style.width=AN+'px';d.style.height=(cap*LH+17)+'px';d._i=i;box.appendChild(d);return d;});
  const lleno=x=>x.length===cap&&x.every(c=>c===x[0]);
  const pintar=()=>els.forEach((d,i)=>{d.innerHTML='';t[i].forEach((c,k)=>{const b=el('div','ly'+(k===t[i].length-1?' top':'')+(i===nuevas[0]&&k>=nuevas[1]?' nueva':''));b.style.height=LH+'px';
      b.style.setProperty('--c',COLS[c]);b.style.setProperty('--o',mezcla(COLS[c],.25,0));b.style.setProperty('--l',mezcla(COLS[c],.35,255));d.appendChild(b);});
    d.classList.toggle('lleno',lleno(t[i]));if(lleno(t[i]))d.appendChild(el('div','corcho'));});
  pintar();
  els.forEach(d=>d.onclick=()=>{if(ocupado)return;const i=d._i;
    if(sel===null){if(!t[i].length){msg('Ese tubo está vacío. Toca uno con color.');return;}if(lleno(t[i])){msg('Ese ya está terminado. Toca otro.');return;}sel=i;d.classList.add('sel');tono([[520,.08]]);msg('Ahora toca dónde quieres echarlo');return;}
    if(sel===i){d.classList.remove('sel');sel=null;msg('');return;}
    const a=sel,q=pasan(t[a],t[i],cap);sel=null;els[a].classList.remove('sel');
    if(!q){err++;sNo();sacudir(d);const m=t[i].length>=cap?'Ese tubo ya está lleno.':'Ahí hay otro color. Prueba en otro tubo.';msg(m);decir(m,false);return;}
    ocupado=true;els[a].style.setProperty('--rot',(i>a?18:-18)+'deg');els[a].classList.add('vierte');msg('');quitarPista();
    luego(()=>{
      els[a].classList.remove('vierte');const antes=t.map(x=>x.slice());nuevas=[i,t[i].length];
      t[i].push(...t[a].splice(t[a].length-q,q));pintar();nuevas=[-1,0];tono([[620,.1]]);ocupado=false;
      if(lleno(t[i]))tono([[660,.1],[880,.14]]);
      if(tubosResuelto(t,cap)){rondaHecha('¡Muy bien! Cada color en su tubo.');return;}
      const s=sol[0]&&sol[0][0]===a&&sol[0][1]===i?sol.slice(1):tubosResolver(t,cap);
      if(s)sol=s;
      else{ocupado=true;const m='Por ahí nos quedamos sin salida. Lo dejamos como estaba.';msg(m);decir(m,false);luego(()=>{t=antes;pintar();ocupado=false;armarPista();},1600);return;} // así nunca se queda atascado
      armarPista();},380);
  });
  pistaFn=()=>{const m=sol[0];if(!m)return null;
    if(sel!==null&&sel!==m[0]){els[sel].classList.remove('sel');sel=null;}
    return sel===null?els[m[0]]:els[m[1]];};
}};
