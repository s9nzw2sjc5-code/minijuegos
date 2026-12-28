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

/* Las diferencias: dos dibujos (dibujos.js) o dos fotos de verdad (fotos.js), una vez de cada; uno encima de otro. Se toca en el de abajo; si toca en el de arriba, también vale */
let turnoDifer=rnd(2);
// Una foto y sus cambios, con la misma forma que un dibujo: pinta(i => 0 como es, 1 cambiada)
function armaFoto(k){const F=FOTOS[k],id='img/r-'+k,c=F.c;
  return{n:F.n,foto:true,d:c.map(x=>x.a),falta:c.map(x=>!!x.f),m:c.map(x=>x.m),z:c.map(x=>x.z||x.m),
    pinta:f=>`<svg viewBox="0 0 ${EW} ${EH}" aria-hidden="true"><image href="${id}.webp" width="${EW}" height="${EH}"/>`+c.map((x,i)=>{const q=x.p;return f(i)?`<svg x="${q[0]}" y="${q[1]}" width="${q[4]}" height="${q[5]}" viewBox="${q[2]} ${q[3]} ${q[4]} ${q[5]}"><image href="${id}-a.webp" width="${F.t[0]}" height="${F.t[1]}"/></svg>`:'';}).join('')+'</svg>'};}
JUEGOS.difer={titulo:'Las diferencias',rondas:3,partida:{facil:3,medio:3,dificil:4,experto:4},async ronda(){
  let D=null;const horiz=horizontal(),g0=gen;
  if(turnoDifer++%2===0){const k=elige('fotodif',Object.keys(FOTOS),x=>x);preguntar('Busca las diferencias','');const im=await Promise.all([foto('r-'+k),foto('r-'+k+'-a')]);if(g0!==gen||K!=='difer')return;if(im[0]&&im[1])D=armaFoto(k);}
  if(!D)D=DB.arma(elige('dibujo',Object.keys(DB.ESC),x=>x)); // sin la foto guardada y sin internet, un dibujo
  preguntar('Busca las diferencias',(D.foto?'Hay dos fotos de '+D.n+'. Toca en la de ':'Hay dos dibujos de '+D.n+'. Toca en el de ')+(horiz?'la derecha':'abajo')+' lo que sea distinto.');peso=.5;
  // cada cuadro ocupa todo lo que da la pantalla y enseña un trozo ampliado de la escena, no la escena entera en pequeño
  const W=stage.clientWidth-12,H=stage.clientHeight-10,FR=baja()?44:movil()?44:60;
  const ancho=Math.floor(horiz?(W-24)/2:W),alto=Math.floor(horiz?Math.min(H-FR-10,ancho*1.15):Math.min((H-FR-14)/2,ancho/1.2));
  const cuadro=()=>{const c=el('div','esc');c.style.width=ancho+'px';c.style.height=alto+'px';return c;},A=cuadro(),B=cuadro(),caja=el('div','dos'+(horiz?' alado':'')),cont=el('div','franja');B.classList.add('toca');
  if(horiz){caja.append(A,B);stage.append(cont,caja);}else{caja.append(A,cont,B);stage.append(caja);}
  // se dibujan enteras las dos versiones, a su tamaño, para medir dónde está cada cosa
  const Q=[];if(D.foto)D.d.forEach((_,i)=>Q[i]=D.z[i]);
  else{[A,B].forEach((c,v)=>{c.innerHTML=D.pinta(()=>v);const s=c.querySelector('svg');s.style.cssText=`position:absolute;left:0;top:0;width:${EW}px;height:${EH}px;max-width:none`;const o=s.getBoundingClientRect();
    D.d.forEach((_,i)=>c.querySelectorAll(`[data-d="${i}"]`).forEach(g=>{const z=g.querySelector('[data-z]')||g,b=z.getBoundingClientRect();if(!b.width||!b.height)return;const q=[b.left-o.left,b.top-o.top,b.right-o.left,b.bottom-o.top],p=Q[i];Q[i]=p?[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[2],q[2]),Math.max(p[3],q[3])]:q;}));});}
  // qué se vería en un trozo: x, y y lo que mide de ancho
  const min=movil()?46:60,Z={},O={},ve=movil()?24:38,pon=(vx,vy,vw)=>{const e=ancho/vw,vh=alto/e,r=[];Q.forEach((q,i)=>{if(!q)return;
    const c=[Math.max(q[0],vx),Math.max(q[1],vy),Math.min(q[2],vx+vw),Math.min(q[3],vy+vh)],w0=c[2]-c[0],h0=c[3]-c[1];if(w0<=0||h0<=0||w0*h0<(q[2]-q[0])*(q[3]-q[1])*.75)return;
    if(Math.max(w0,h0)*e<ve||Math.min(w0,h0)*e<ve*.3||w0>vw*.6)return;
    const m=[(c[0]-vx)*e,(c[1]-vy)*e,(c[2]-vx)*e,(c[3]-vy)*e],w=Math.max(min,m[2]-m[0]+6),h=Math.max(min,m[3]-m[1]+6),x=Math.max(0,Math.min(ancho-w,(m[0]+m[2]-w)/2)),y=Math.max(0,Math.min(alto-h,(m[1]+m[3]-h)/2));O[i]=m;Z[i]=[x,y,x+w,y+h];r.push(i);});return r;};
  // el trozo más ampliado en el que caben bastantes diferencias
  const entera=Math.min(EW,EH*ancho/alto),pide=E([4,4,4,5,5,5],[5,6,6,7]),tope0=E([4,4,5,5,6,6],[6,7,7,8]);let V=null,dis=[];
  for(const zoom of [1.8,1.6,1.45,1.3,1.15,1]){const vw=entera/zoom,vh=vw*alto/ancho;let ops=[];
    for(let a=0;a<=6;a++)for(let b=0;b<=6;b++){const v=[(EW-vw)*a/6,(EH-vh)*b/6,vw],r=pon(...v);if(r.length>=3)ops.push([r.length+Math.random(),v]);}
    ops.sort((a,b)=>b[0]-a[0]);for(const o of ops.slice(0,6)){const r=reparte(pon(...o[1]),tope0,i=>Z[i],4);if(r.length>dis.length){dis=r;V=o[1];}if(dis.length>=tope0)break;}
    if(dis.length>=pide)break;}
  if(!V){V=[(EW-entera)/2,(EH-entera*alto/ancho)/2,entera];dis=reparte(pon(...V),tope0,i=>Z[i],2);}
  pon(...V);const n=dis.length,esc=ancho/V[2],e1=D.d.map(()=>rnd(2)),e2=e1.map((v,i)=>dis.includes(i)?1-v:v);
  [[A,e1],[B,e2]].forEach(([c,q])=>{c.innerHTML=D.pinta(i=>q[i]);const s=c.querySelector('svg');s.setAttribute('viewBox',`${V[0]} ${V[1]} ${V[2]} ${alto/esc}`);s.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%';});
  cont.innerHTML=(horiz?`<span>Toca en ${D.foto?'la':'el'} de la derecha</span>`:`<i></i><span>${movil()?'Toca abajo':'Toca aquí abajo'}</span>`)+'<em>'+'<u></u>'.repeat(n)+'</em>';const us=cont.querySelectorAll('u');
  let quedan=n;const zs={},tope=movil()?56:100;
  dis.forEach(i=>{const m=O[i],z=Z[i],a=D.d[i];zs[i]=[A,B].map(c=>{const b=el('button','zona');b.style.cssText=`left:${z[0]}px;top:${z[1]}px;width:${z[2]-z[0]}px;height:${z[3]-z[1]}px;--mw:${Math.max(24,Math.min(tope,m[2]-m[0]+10))}px;--mh:${Math.max(24,Math.min(tope,m[3]-m[1]+10))}px;--mx:${(m[0]+m[2])/2-z[0]}px;--my:${(m[1]+m[3])/2-z[1]}px`;b.setAttribute('aria-label','sitio');c.appendChild(b);
    b._es=()=>!b.classList.contains('bien');b.onclick=ev=>{if(ev)ev.stopPropagation();if(ocupado||!b._es())return;zs[i].forEach(x=>x.classList.add('bien'));us[n-quedan].className='ok';quitarPista();quedan--;
      if(!quedan){rondaHecha('¡Muy bien! Has encontrado las '+n+' diferencias.');return;}
      sBien();const t='¡Sí! '+(D.falta[i]?(plural(a)?'Faltan ':'Falta ')+a+'.':mayus(a)+(plural(a)?' son distint':' es distint')+(fem(a)?'a':'o')+(plural(a)?'s.':'.'));msg(t,true);decir(t,false);armarPista();};return b;});});
  [A,B].forEach(c=>c.onclick=ev=>{if(ocupado)return;
    // en las fotos hay cambios muy grandes (una puerta, un coche): vale tocar en cualquier parte
    if(D.foto&&ev&&ev.clientX){const o=c.getBoundingClientRect(),x=V[0]+(ev.clientX-o.left)/esc,y=V[1]+(ev.clientY-o.top)/esc,g=dis.filter(i=>{const m=D.m[i];return zs[i][0]._es()&&x>=m[0]&&x<=m[2]&&y>=m[1]&&y<=m[3];}).sort((a,b)=>(D.m[a][2]-D.m[a][0])*(D.m[a][3]-D.m[a][1])-(D.m[b][2]-D.m[b][0])*(D.m[b][3]-D.m[b][1]))[0];if(g!==undefined){zs[g][0].onclick();return;}}
    err+=.25;tono([[300,.1]]);msg('Ahí es igual en los dos. Sigue mirando.');});
  pistaFn=()=>{const i=dis.find(d=>zs[d][1]._es());return i!==undefined&&zs[i][1];};armarPista();
}};
// Sin la foto no se puede jugar: ni cuenta como ronda hecha ni cambia el nivel. En Juegos de hoy se pasa al siguiente
function sinFoto(){
  const hoy=modo==='hoy'&&plan.length>1;msg(hoy?'Este juego necesita internet la primera vez. Vamos con otro.':'Este juego necesita internet la primera vez.');ocupado=true;
  luego(()=>{if(!hoy){volver();return;}plan.splice(seg,1);rSeg=0;err=0;siguiente();},3000);
}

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
