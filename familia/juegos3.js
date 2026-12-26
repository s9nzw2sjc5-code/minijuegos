'use strict';
/* Juegos con escenarios: Las diferencias y Busca y coloca.
   Cada escenario (escenas.js) es una foto vacía (img/s-X.webp) y un atlas con sus cosas recortadas (img/s-X-a.webp):
   así se puede quitar, poner o cambiar cualquier cosa. m = dónde está, p = parche en su sitio, v = parche cambiado, i = recorte para la lista. */
const EW=1200,EH=800;
// Elige n cosas repartidas por toda la imagen: sus zonas de toque no se pisan y quedan lo más lejos posible. caja(id) = [x1,y1,x2,y2] en pantalla
function reparte(ids,n,caja,aire=8){
  const B={};ids.forEach(id=>B[id]=caja(id));
  const pisa=(a,b)=>a[0]<b[2]+aire&&b[0]<a[2]+aire&&a[1]<b[3]+aire&&b[1]<a[3]+aire,lejos=(a,b)=>Math.hypot((a[0]+a[2]-b[0]-b[2])/2,(a[1]+a[3]-b[1]-b[3])/2);
  let mejor=[],nota=-1;
  for(let t=0;t<40;t++){const s=[ids[rnd(ids.length)]];
    while(s.length<n){const o=ids.filter(i=>!s.includes(i)&&!s.some(j=>pisa(B[i],B[j]))).map(i=>({i,d:Math.min(...s.map(j=>lejos(B[i],B[j])))*(.7+Math.random()*.3)})).sort((a,b)=>b.d-a.d);if(!o.length)break;s.push(o[0].i);}
    let m=1e4;s.forEach((a,i)=>s.slice(i+1).forEach(b=>m=Math.min(m,lejos(B[a],B[b]))));const q=s.length*1e4+m*(.75+Math.random()*.25);if(q>nota){nota=q;mejor=s;}}
  return mejor;
}
const cargaEscena=k=>Promise.all([foto('s-'+k),foto('s-'+k+'-a')]);
const area=c=>(c.m[2]-c.m[0])*(c.m[3]-c.m[1]);
// Un cuadro con el escenario dentro. estado(id): 1 está, 0 no está, 2 cambiado
function cuadroEscena(k,im,w,estado){
  const D=ESCENARIOS[k],c=el('div','esc'),h=Math.round(w*EH/EW),q=Math.min(2,devicePixelRatio||1),cv=el('canvas');c.style.width=w+'px';c.style.height=h+'px';cv.width=Math.min(EW,w*q);cv.height=cv.width*EH/EW;c.appendChild(cv);
  const x=cv.getContext('2d'),s=cv.width/EW;x.imageSmoothingQuality='high';
  c.pinta=()=>{x.setTransform(s,0,0,s,0,0);x.drawImage(im[0],0,0,EW,EH);for(const id in D.c){const e=estado(id),p=e===2?D.c[id].v:e?D.c[id].p:null;if(p)x.drawImage(im[1],p[0],p[1],p[2],p[3],p[4],p[5],p[2],p[3]);}};
  // zona que se toca: la cosa con un margen, y nunca más pequeña que un dedo
  c.zona=(id,cls,arriba)=>{const o=D.c[id],m=o.m2?[Math.min(o.m[0],o.m2[0]),Math.min(o.m[1],o.m2[1]),Math.max(o.m[2],o.m2[2]),Math.max(o.m[3],o.m2[3])]:o.m,e=w/EW,min=movil()?46:56,W=Math.max(min,(m[2]-m[0])*e+10),H=Math.max(min,(m[3]-m[1])*e+10),b=el('button','zona '+(cls||''));
    let X=(m[0]+m[2])/2*e-W/2,Y=(m[1]+m[3])/2*e-H/2;X=Math.max(0,Math.min(w-W,X));Y=Math.max(0,Math.min(h-H,Y));
    b.style.cssText=`left:${X}px;top:${Y}px;width:${W}px;height:${H}px;z-index:${(arriba?1000:0)+Math.max(1,900-Math.round(Math.sqrt(area(o))))}`;b._id=id;b.setAttribute('aria-label','sitio');
    // el círculo de acierto: fino y ajustado a la cosa, sin taparla
    const tope=movil()?46:72,mw=Math.max(26,Math.min(tope,(m[2]-m[0])*e+10)),mh=Math.max(26,Math.min(tope,(m[3]-m[1])*e+10));b.style.setProperty('--mw',mw+'px');b.style.setProperty('--mh',mh+'px');b.style.setProperty('--mx',(m[0]+m[2])/2*e-X+'px');b.style.setProperty('--my',(m[1]+m[3])/2*e-Y+'px');c.appendChild(b);return b;};
  // si el dedo cae donde se juntan varias cosas, cuenta la que se está buscando
  c.addEventListener('click',ev=>{if(!ev.clientX&&!ev.clientY)return;const l=[...c.querySelectorAll('.zona')].filter(z=>{const q=z.getBoundingClientRect();return ev.clientX>=q.left&&ev.clientX<=q.right&&ev.clientY>=q.top&&ev.clientY<=q.bottom;}),z=l.find(z=>z._es&&z._es());
    if(z&&!z.contains(ev.target)){ev.stopPropagation();z.onclick();}},true);
  c.pinta();return c;
}
// Recorte de una cosa, para la lista
function recorte(k,im,id,t){const r=ESCENARIOS[k].c[id].i,q=2,c=el('canvas','rec'),e=Math.min(t*q/r[2],t*q/r[3]);c.width=c.height=t*q;c.style.width=c.style.height=t+'px';const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im[1],r[0],r[1],r[2],r[3],(t*q-r[2]*e)/2,(t*q-r[3]*e)/2,r[2]*e,r[3]*e);return c;}
const mayus=t=>t[0].toUpperCase()+t.slice(1);
const plural=t=>/^l[oa]s /.test(t),fem=t=>/^las? |hacha$/.test(t);
const escena=()=>elige('escena',Object.keys(ESCENARIOS),x=>x);

/* Las diferencias */
JUEGOS.difer={titulo:'Las diferencias',rondas:3,async ronda(){
  const k=escena(),g0=gen,D=ESCENARIOS[k];preguntar('Busca las diferencias','Hay dos imágenes de '+D.n+'. Toca en la de '+(horizontal()?'la derecha':'abajo')+' lo que sea distinto.');
  const im=await cargaEscena(k);if(g0!==gen||K!=='difer')return;if(!im[0]||!im[1]){sinFoto();return;}
  const horiz=horizontal(),W=stage.clientWidth,H=stage.clientHeight,FR=movil()?48:68,ancho=Math.floor(horiz?Math.min((W-(movil()?28:44))/2,(H-FR-14)*1.5):Math.min(W-12,(H-FR-22)/2*1.5)),e=ancho/EW;
  // nada que se vea demasiado pequeño en esta pantalla; en los niveles bajos, solo cosas grandes
  const min=movil()?15:20,vale=id=>{const m=D.c[id].m;return Math.max(m[2]-m[0],m[3]-m[1])*e>=min*1.6&&Math.min(m[2]-m[0],m[3]-m[1])*e>=min*.6;};
  let l=Object.keys(D.c).filter(vale).sort((a,b)=>area(D.c[b])-area(D.c[a]));
  const pide=Math.min(l.length-1,E([2,2,3,3,4,4,5,5,6,6],[5,6,7,8,9])),que=dif()<.6?l.slice(0,Math.max(pide+2,Math.ceil(l.length*.7))):l;
  const dedo=movil()?46:56,dis=reparte(que,pide,id=>{const o=D.c[id],m=o.m2?[Math.min(o.m[0],o.m2[0]),Math.min(o.m[1],o.m2[1]),Math.max(o.m[2],o.m2[2]),Math.max(o.m[3],o.m2[3])]:o.m,a=Math.max(dedo,(m[2]-m[0])*e+10),b=Math.max(dedo,(m[3]-m[1])*e+10),x=Math.max(0,Math.min(ancho-a,(m[0]+m[2])/2*e-a/2)),y=Math.max(0,Math.min(ancho/1.5-b,(m[1]+m[3])/2*e-b/2));return[x,y,x+a,y+b];}),n=dis.length;
  const E1={},E2={};Object.keys(D.c).forEach(id=>{E1[id]=E2[id]=1;});
  dis.forEach(id=>{const o=Math.random()<.5?E1:E2;o[id]=D.c[id].v&&Math.random()<.6?2:0;});
  // de vez en cuando, algo falta en las dos: así la habitación no es siempre igual
  l.filter(id=>!dis.includes(id)).forEach(id=>{if(l.length-n>3&&Math.random()<.18)E1[id]=E2[id]=0;});
  const caja=el('div','dos'+(horiz?' alado':''));const A=cuadroEscena(k,im,ancho,id=>E1[id]),B=cuadroEscena(k,im,ancho,id=>E2[id]);B.classList.add('toca');
  // la franja separa las dos imágenes y dice dónde tocar (si toca en la otra, también vale)
  const cont=el('div','franja');if(horiz){caja.append(A,B);stage.append(cont,caja);}else{caja.append(A,cont,B);stage.append(caja);}let quedan=n;
  const pon=()=>{cont.innerHTML=(horiz?'<span>Toca en la derecha</span>':'<i></i><span>Toca aquí abajo</span>')+`<b>${quedan===1?'Queda 1':'Quedan '+quedan}</b>`;};pon();
  const zs={};Object.keys(D.c).forEach(id=>{const es=dis.includes(id);if(!es&&!E1[id])return;zs[id]=[A,B].map(c=>{const b=c.zona(id,'',es);b._es=()=>es&&!b.classList.contains('bien');b.onclick=()=>{
    if(ocupado||b.classList.contains('bien'))return;const a=D.c[id].a;
    if(!es){fallo(c,mayus(a)+(plural(a)?' son iguales':' es igual')+' en las dos.');return;}
    zs[id].forEach(z=>z.classList.add('bien'));quitarPista();quedan--;pon();const falta=!E1[id]||!E2[id];
    if(!quedan){cont.textContent='¡Las has encontrado todas!';rondaHecha('¡Muy bien! Has encontrado todas las diferencias.');return;}
    sBien();const t='¡Sí! '+(falta?(plural(a)?'Faltan ':'Falta ')+a+'.':mayus(a)+(plural(a)?' son distint':' es distint')+(fem(a)?'a':'o')+(plural(a)?'s.':'.'));msg(t,true);decir(t,false);armarPista();};return b;});});
  pistaFn=()=>{const id=dis.find(d=>!zs[d][0].classList.contains('bien'));return id&&zs[id][1];};armarPista();
}};
function sinFoto(){msg('Hace falta internet la primera vez.');ocupado=true;luego(()=>{rSeg++;ronda++;siguiente();},2500);}

/* Busca y coloca: unas veces hay que encontrar lo de la lista y otras, poner cada cosa en su sitio */
let turnoCasa=0;
JUEGOS.casa={titulo:'Busca y coloca',rondas:4,async ronda(){
  const k=escena(),g0=gen,coloca=turnoCasa++%2===1;preguntar(coloca?'Pon cada cosa en su sitio':'Busca lo de la lista','Estás en '+ESCENARIOS[k].n+'. '+(coloca?'Pon cada cosa en su sitio.':'Busca lo que pone en la lista.'));
  const im=await cargaEscena(k);if(g0!==gen||K!=='casa')return;if(!im[0]||!im[1]){sinFoto();return;}
  (coloca?colocar:buscarLista)(k,im);
}};
function medidasEscena(){ // la lista va debajo; con la tablet o el móvil tumbados y poca altura, al lado
  const W=stage.clientWidth,H=stage.clientHeight,lado=baja(),pie=lado?0:movil()?Math.max(172,Math.min(250,H-W/1.5-14)):Math.max(160,H*.27);
  return{lado,w:Math.floor(lado?Math.min(W*.62,(H-14)*1.5):Math.min(W-8,(H-pie-12)*1.5)),pie};
}
function listaEscena(k,im,ids,conFoto,M,c){
  const l=el('div','lista'+(M.lado?' alado':''));ids.forEach(id=>{const b=el('button','cosa');b._id=id;if(conFoto)b.appendChild(recorte(k,im,id,movil()?44:62));b.appendChild(el('b','',mayus(ESCENARIOS[k].c[id].a.replace(/^(el|la|los|las) /,''))));l.appendChild(b);});
  const caja=el('div','conlista'+(M.lado?' alado':''));caja.append(c,l);stage.appendChild(caja);
  const t=[...l.querySelectorAll('b')];let f=movil()?22:30;const pon=()=>t.forEach(x=>x.style.fontSize=f+'px');pon();const cabe=()=>{const q=l.getBoundingClientRect(),c=[...l.children].map(x=>x.getBoundingClientRect());return c.every(x=>x.top>=q.top-1&&x.bottom<=q.bottom+1&&x.right<=q.right+1)&&t.every(x=>x.scrollWidth<=x.clientWidth+1);};
  [...l.children].forEach(x=>x.classList.add('hecha')); // se mide con el ✔ puesto, que ocupa más
  let g=movil()?44:62;while(f>15&&!cabe()){f--;pon();if(g>28){g-=4;l.querySelectorAll('.rec').forEach(x=>x.style.width=x.style.height=g+'px');}}
  [...l.children].forEach(x=>x.classList.remove('hecha'));return[...l.children];
}
function buscarLista(k,im){
  const D=ESCENARIOS[k],M=medidasEscena(),e=M.w/EW,l=Object.keys(D.c).filter(id=>Math.max(D.c[id].m[2]-D.c[id].m[0],D.c[id].m[3]-D.c[id].m[1])*e>=(movil()?20:26));
  const n=Math.min(l.length,movil()?8:10,E([3,3,4,4,5,5,6,6,7,7],[7,8,8,9,10])),ids=pick(l,n),orden=dif()>1.2; // en experto, en el orden de la lista
  const c=cuadroEscena(k,im,M.w,()=>1),fila=listaEscena(k,im,ids,dif()<.75,M,c);let quedan=n;
  const toca=()=>fila.find(f=>!f.classList.contains('hecha'));const marca=()=>{if(orden)fila.forEach(f=>f.classList.toggle('sel',f===toca()));};
  const zs=Object.keys(D.c).map(id=>{const b=c.zona(id,'',ids.includes(id));b._es=()=>ids.includes(id)&&!b.classList.contains('bien')&&(!orden||toca()._id===id);b.onclick=()=>{
    if(ocupado||b.classList.contains('bien'))return;const a=D.c[id].a,f=fila.find(x=>x._id===id),eso=(plural(a)?(fem(a)?'Esas son ':'Esos son '):'Eso es ')+a+'.';
    if(!f||(orden&&f!==toca())){fallo(c,eso+(orden?' Ahora busca '+D.c[toca()._id].a+'.':' No está en la lista.'));return;}
    b.classList.add('bien');f.classList.add('hecha');quitarPista();quedan--;marca();
    if(!quedan){rondaHecha('¡Muy bien! Lo has encontrado todo.');return;}
    sBien();const t='¡Sí! '+mayus(a)+'.'+(orden?' Ahora, '+D.c[toca()._id].a+'.':quedan===1?' Queda una cosa.':' Quedan '+quedan+'.');msg(t,true);decir(t,false);armarPista();};return b;});
  // tocar la lista dice el nombre
  fila.forEach(f=>f.onclick=()=>decir('Busca '+D.c[f._id].a,false));
  marca();if(orden)preguntar('Busca, por orden, lo de la lista','Busca '+D.c[ids[0]].a);
  pistaFn=()=>{const f=toca();return f&&zs.find(z=>z._id===f._id);};armarPista();
}
function colocar(k,im){
  const D=ESCENARIOS[k],M=medidasEscena(),e=M.w/EW,l=Object.keys(D.c).filter(id=>Math.max(D.c[id].m[2]-D.c[id].m[0],D.c[id].m[3]-D.c[id].m[1])*e>=(movil()?20:26));
  const n=Math.min(l.length,movil()?7:9,E([3,3,3,3,4,4,4,5,5,5],[5,6,7,8,9])),ids=pick(l,n),fuera=new Set(),memoria=dif()>.72;
  const c=cuadroEscena(k,im,M.w,id=>!fuera.has(id));
  const empieza=()=>{
    ids.forEach(id=>fuera.add(id));c.pinta();c.remove();stage.querySelector('.conlista')?.remove();
    preguntar('Pon cada cosa en su sitio','Toca una cosa de la lista y después su sitio.');
    const fila=listaEscena(k,im,shuffle(ids),true,M,c);let sel=null,quedan=n;const sil=!memoria;
    const zs=ids.map(id=>{const z=c.zona(id,sil?'hueco sil':'hueco');if(sil){const o=D.c[id],r=o.i,v=el('canvas'),x=v.getContext('2d');v.width=r[2];v.height=r[3];x.drawImage(im[1],r[0],r[1],r[2],r[3],0,0,r[2],r[3]);x.globalCompositeOperation='source-in';x.fillStyle='rgba(255,255,255,.82)';x.fillRect(0,0,r[2],r[3]);v.style.cssText=`left:${o.m[0]*e-parseFloat(z.style.left)}px;top:${o.m[1]*e-parseFloat(z.style.top)}px;width:${(o.m[2]-o.m[0])*e}px;height:${(o.m[3]-o.m[1])*e}px`;z.appendChild(v);}else z.appendChild(el('i','','?'));z._es=()=>sel&&sel._id===id;return z;});
    fila.forEach(f=>f.onclick=()=>{if(ocupado||f.classList.contains('hecha'))return;fila.forEach(x=>x.classList.remove('sel'));sel=f;f.classList.add('sel');tono([[520,.08]]);quitarPista();const t='¿Dónde va'+(plural(D.c[f._id].a)?'n ':' ')+D.c[f._id].a+'?';msg(t);decir(t,false);armarPista();});
    zs.forEach(z=>z.onclick=()=>{if(ocupado)return;if(!sel){msg('Primero toca una cosa de la lista');decir('Primero toca una cosa de la lista',false);return;}
      if(sel._id!==z._id){fallo(sel,'Ahí no estaba. Prueba en otro sitio.');return;}
      const a=D.c[z._id].a;fuera.delete(z._id);c.pinta();z.remove();sel.classList.remove('sel');sel.classList.add('hecha');sel=null;quedan--;quitarPista();
      if(!quedan){rondaHecha('¡Muy bien! Está todo en su sitio.');return;}
      sBien();const t='¡Muy bien! '+(quedan===1?'Queda una cosa.':'Quedan '+quedan+'.');msg(t,true);decir(t,false);armarPista();});
    pistaFn=()=>sel?zs.find(z=>z._id===sel._id):fila.find(f=>!f.classList.contains('hecha'));armarPista();
  };
  if(!memoria){empieza();return;}
  // en los niveles altos no hay siluetas: primero se mira bien la imagen
  preguntar(movil()?'Mira bien la imagen':'Mira bien dónde está cada cosa','Mira bien dónde está cada cosa. Cuando lo tengas, toca el botón.');
  const caja=el('div','conlista'+(M.lado?' alado':'')),b=el('button','btn listo','Ya lo he mirado');caja.append(c,b);stage.appendChild(caja);b.onclick=()=>{if(ocupado)return;quitarPista();empieza();};pistaFn=()=>b;armarPista();
}
