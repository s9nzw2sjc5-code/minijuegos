'use strict';
/* Los juegos de palabras, números y fijarse */
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const inicial=t=>t[0].normalize('NFD')[0].toUpperCase();
const NUM=['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce'];
const nOps=()=>E([2,2,2,3,3,3,3,4,4,4]);

/* Nombres: tocar todos los que son de mujer, de hombre, ciudades… */
const deCasa=t=>(t||'').split(',').map(x=>x.trim().slice(0,14)).filter(Boolean);
JUEGOS.nombres={titulo:'Nombres',ronda(){
  const d=dif(),k=elige('nombres',['mujer','hombre','mujer2','hombre2',...Object.keys(PALABRAS).filter(x=>x!=='mujer'&&x!=='hombre')]).replace('2','');
  const P1=PALABRAS[k],casa=k==='mujer'?deCasa(S.muj):k==='hombre'?deCasa(S.hom):[];
  const cuantas=E([4,4,6,6,6,8,8,9,12,12]);let nb=E([1,2,2,2,3,3,3,4,4,5]);
  let q=P1.q,buenas,malas;
  const letra=d>.62&&P1.l.length>20&&Math.random()<.5;
  if(letra){
    const por={};P1.l.forEach(x=>(por[inicial(x)]=por[inicial(x)]||[]).push(x));
    const ls=Object.keys(por).filter(x=>por[x].length>=2),L=elige('letra'+k,ls);
    buenas=pick(por[L],nb);malas=P1.l.filter(x=>inicial(x)!==L);q+=' que empiezan por '+L;
  }else{
    buenas=[...new Set([...pick(casa,Math.ceil(nb/2)),...shuffle(P1.l)])].slice(0,nb);
    const otros=c=>[...PALABRAS[c].l,...(c==='mujer'?deCasa(S.muj):c==='hombre'?deCasa(S.hom):[])];
    malas=d<.3&&k!=='mueble'?COSAS_TXT:P1.cerca.flatMap(otros);
    malas=malas.filter(x=>!P1.l.includes(x)&&!casa.includes(x));
  }
  nb=buenas.length;const lista=shuffle([...buenas,...pick(malas,cuantas-nb)]);
  preguntar(nb===1?'¿Cuál es '+({mujer:'un nombre de mujer',hombre:'un nombre de hombre',ciudad:'una ciudad de España',pueblo:'un pueblo de Granada',flor:'una flor',oficio:'un oficio',comida:'una comida',color:'un color',mueble:'un mueble'})[k]+'?':'Toca '+NUM[nb]+' '+q);
  const caja=el('div','rej');stage.appendChild(caja);let quedan=nb;
  const bs=lista.map(x=>{const b=el('button','opt txt',esc(x));b._ok=buenas.includes(x);caja.appendChild(b);
    b.onclick=()=>{if(ocupado||b.classList.contains('bien'))return;
      if(b._ok){b.classList.add('bien');quedan--;quitarPista();
        if(!quedan)rondaHecha('¡Muy bien! '+buenas.join(', ')+'.');
        else{tono([[660,.15]]);const t='¡Sí! '+x+'. '+(quedan===1?'Queda uno.':'Quedan '+quedan+'.');msg(t,true);decir(t,false);armarPista();}}
      else{b.classList.add('no');fallo(b,x+' no. Busca otro.');}};return b;});
  rejilla(caja,lista.length,2.6,130);ajusta(bs,42);
  pistaFn=()=>bs.find(b=>b._ok&&!b.classList.contains('bien'));
}};

/* Refranes y canciones */
JUEGOS.refranes={titulo:'Refranes',ronda(){
  const cancion=Math.random()<.25,l=cancion?CANCIONES:REFRANES,r=elige(cancion?'can':'ref',l,x=>x.a);
  const alReves=!cancion&&dif()>.7&&Math.random()<.45,ops=[r,...pick(l.filter(x=>x!==r),nOps()-1)];
  preguntar(cancion?'¿Cómo sigue la canción?':alReves?'¿Cómo empieza el refrán?':'¿Cómo termina el refrán?',(cancion?'¿Cómo sigue la canción? ':alReves?'¿Cómo empieza el refrán que termina así? ':'¿Cómo termina el refrán? ')+(alReves?r.b:r.a));
  stage.appendChild(el('div','cartel',alReves?'… '+r.b:r.a+' …'));
  respuestas(shuffle(ops).map(o=>({h:alReves?o.a.replace(/,$/,''):o.b,ok:o===r})),{prop:4.4,tope:120,max:36,bien:r.a+' '+r.b+'.',mal:'Ese es de otro. Prueba otra vez.'});
}};

/* Forma la palabra */
const CORTAS=TODO.filter(x=>x.n.length<=8&&!x.n.includes(' '));
JUEGOS.palabra={titulo:'Forma la palabra',ronda(){
  const max=E([5,5,6,6,7,5,6,6,7,8]),o=elige('palabra',CORTAS.filter(x=>x.n.length<=max)),w=[...o.n.toUpperCase()];
  const nh=Math.min(w.length,E([1,1,1,2,2,3,99,99,99,99])),extra=E([2,2,3,2,3,2,0,1,2,4]);
  const huecos=(nh===w.length?[...w.keys()]:pick([...w.keys()].slice(1),Math.min(nh,w.length-1))).sort((a,b)=>a-b);
  preguntar(nh===1?'¿Qué letra falta?':nh===w.length?'Escribe la palabra':'¿Qué letras faltan?');
  const big=el('div','emo big pop',pic(o.e));big.style.fontSize=movil()?'min(28vw,16vh)':'min(26vw,22vh)';stage.appendChild(big);
  const fila=el('div','letras');stage.appendChild(fila);
  const lado=Math.floor(Math.min(84,(stage.clientWidth-6*(w.length-1))/w.length));
  const cs=w.map((c,i)=>{const e=el('div','letra'+(huecos.includes(i)?' vacia':''),huecos.includes(i)?'':c);e.style.cssText=`width:${lado}px;height:${Math.floor(lado*1.12)}px;font-size:${Math.floor(lado*.62)}px`;fila.appendChild(e);return e;});
  const caja=el('div','rej');stage.appendChild(caja);
  const bs=shuffle([...huecos.map(i=>w[i]),...pick([...'AEIOULMNPRSTCDB'].filter(c=>!w.some(x=>x.normalize('NFD')[0]===c)),extra)]).map(c=>{const b=el('button','opt txt',c);b._l=c;caja.appendChild(b);return b;});
  const m=rejilla(caja,bs.length,1,100);bs.forEach(b=>b.style.fontSize=Math.floor(m.alto*.56)+'px');
  let i=0;const marca=()=>cs.forEach((c,k)=>c.classList.toggle('toca',k===huecos[i]));marca();
  bs.forEach(b=>b.onclick=()=>{if(ocupado||b.classList.contains('gone'))return;
    if(b._l===w[huecos[i]]){const c=cs[huecos[i]];c.classList.remove('vacia');c.classList.add('pop');c.textContent=b._l;b.classList.add('gone');b.style.visibility='hidden';i++;marca();quitarPista();
      if(i===huecos.length)rondaHecha('¡Muy bien! '+o.n+'.');else{tono([[660,.15]]);msg('¡Bien! ¿Y la siguiente?',true);armarPista();}}
    else fallo(b,'Esa no va ahí. Prueba otra letra.');});
  pistaFn=()=>bs.find(b=>!b.classList.contains('gone')&&b._l===w[huecos[i]]);
}};

/* Opciones numéricas cercanas a la buena */
function cercanos(v,n,pasos,min=1){const s=new Set([v]);let k=0;while(s.size<n&&k++<200){const x=v+pasos[rnd(pasos.length)]*(rnd(2)?1:-1);if(x>=min)s.add(x);}return[...s];}

/* Contar */
JUEGOS.contar={titulo:'Contar',ronda(){
  const top=E([3,4,5,6,7,8,9,10,11,12]),n=elige('contar',[...Array(Math.min(top-1,6)).keys()].map(i=>top-i),x=>x),x=elige('contarx',TODO);
  const sobra=dif()>.55?E([0,0,0,0,0,2,3,4,5,6]):0,resto=pick(TODO.filter(y=>y!==x),Math.min(3,sobra));
  preguntar(sobra?'¿Cuántos hay como este?':'¿Cuántos hay?');
  if(sobra)stage.appendChild(el('div','model',emo(x)));
  const caja=el('div','rej');stage.appendChild(caja);const ops=el('div');
  const fichas=shuffle([...Array(n).fill(x),...Array(sobra).fill(0).map((_,i)=>resto[i%resto.length])]);
  // al tocar cada uno se va numerando, como contar con el dedo
  let c=0;const es=fichas.map(f=>{const e=el('div','ficha cuenta',emo(f));caja.appendChild(e);e._f=f;e.onclick=()=>{if(ocupado||f!==x||e._n)return;e._n=++c;e.appendChild(el('i','',c));decir(String(c),false);tono([[520,.08]]);};return e;});
  const altoOps=movil()?90:120;caja.style.flex='none';caja.style.height=(stage.clientHeight-altoOps-(movil()?20:32)-(sobra?stage.querySelector('.model').offsetHeight+16:0)-12)+'px';
  rejilla(caja,fichas.length,1,190);
  const ayuda=()=>{c=0;es.forEach(e=>{if(e._f!==x)return;const v=e.querySelector('i');if(v)v.remove();e._n=++c;e.appendChild(el('i','',c));});};
  respuestas(cercanos(n,nOps(),[1,2],1).sort((a,b)=>a-b).map(v=>({h:v,ok:v===n})),{prop:1.7,tope:altoOps-8,max:60,bien:'¡Muy bien! Hay '+n+'.',mal:'Vamos a contarlos juntos.',al:o=>{if(!o.ok)ayuda();}});
}};

/* Monedas y billetes (en céntimos) */
const euros=c=>c%100?`${Math.floor(c/100)},${String(c%100).padStart(2,'0')} €`:`${c/100} €`;
const eurosVoz=c=>{const e=Math.floor(c/100),r=c%100,E1=e?(e===1?'un euro':e+' euros'):'';return E1+(e&&r?' con ':'')+(r?r+' céntimos':'');};
function dinero(c,u){
  if(c>=500){const b=el('div','billete',c/100+' €');b.style.cssText=`width:${u*1.9}px;height:${u*1.02}px;font-size:${u*.42}px;background:${{500:'#C9CDC6',1000:'#F0A79A',2000:'#9DBCE8',5000:'#F5C08A'}[c]}`;return b;}
  const t={200:1,100:.9,50:.94,20:.86,10:.76}[c],oro='#E3BC55',pl='#D3D6DA',m=el('div','moneda',c>=100?c/100+' €':c+'<small style="font-size:max(.55em,14px)">&nbsp;cts</small>');
  m.style.cssText=`width:${u*t}px;height:${u*t}px;font-size:${u*(c>=100?.36:.3)}px;background:${c===200?`radial-gradient(${oro} 58%,${pl} 60%)`:c===100?`radial-gradient(${pl} 58%,${oro} 60%)`:oro}`;return m;
}
JUEGOS.monedas={titulo:'Dinero',ronda(){
  const tipos=E([[100,200],[100,200],[100,200,500],[100,200,500],[100,200,500,1000],[100,200,500,1000,2000],[50,100,200,500,1000],[50,100,200,500,1000,2000],[20,50,100,200,500,1000,2000],[10,20,50,100,200,500,1000,2000,5000]]);
  const n=E([2,2,2,3,3,3,4,4,5,6]);let l;
  let intentos=0;do l=[...Array(n)].map(()=>tipos[rnd(tipos.length)]);while((VISTO.din||[]).includes(l.reduce((a,b)=>a+b))&&intentos++<20);
  const v=l.reduce((a,b)=>a+b);VISTO.din=[...(VISTO.din||[]).slice(-3),v];
  preguntar('¿Cuánto dinero hay?');
  const caja=el('div','dinero');stage.appendChild(caja);const u=Math.floor(movil()?Math.min(92,innerHeight*.12):Math.min(150,innerHeight*.17));
  l.sort((a,b)=>b-a).forEach(c=>caja.appendChild(dinero(c,n>4?u*.85:u)));
  const paso=v%100?[50,100,v%50?10:200]:v>2000?[100,500,1000]:[100,200,300];
  respuestas(cercanos(v,nOps(),paso,10).sort((a,b)=>a-b).map(x=>({h:euros(x),ok:x===v})),{prop:2.2,tope:120,max:52,bien:'¡Muy bien! Hay '+eurosVoz(v)+'.',mal:'Casi. Cuéntalo otra vez, despacio.'});
}};

/* La hora */
const HORAS=['','una','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce'];
const MIN={0:' en punto',5:' y cinco',10:' y diez',15:' y cuarto',20:' y veinte',25:' y veinticinco',30:' y media',35:' menos veinticinco',40:' menos veinte',45:' menos cuarto',50:' menos diez',55:' menos cinco'};
const horaTxt=(h,m)=>{const x=m>30?h%12+1:h;return(x===1?'La ':'Las ')+HORAS[x]+MIN[m];};
function relojSvg(h,m){let s='';
  for(let i=1;i<=60;i++){const a=i*Math.PI/30,r=i%5?92:89;s+=`<line x1="${100+95*Math.sin(a)}" y1="${100-95*Math.cos(a)}" x2="${100+r*Math.sin(a)}" y2="${100-r*Math.cos(a)}" stroke="#1E2B45" stroke-width="${i%5?1.2:3}"/>`;}
  for(let i=1;i<=12;i++){const a=i*Math.PI/6;s+=`<text x="${100+75*Math.sin(a)}" y="${100-75*Math.cos(a)+7}" text-anchor="middle" font-size="21" font-weight="800" fill="#1E2B45">${i}</text>`;}
  const mano=(g,l,w,c)=>`<line x1="100" y1="100" x2="${100+l*Math.sin(g*Math.PI/180)}" y2="${100-l*Math.cos(g*Math.PI/180)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  return`<svg class="reloj" viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#fff" stroke="#1E2B45" stroke-width="5"/>${s}${mano(h*30+m/2,42,10,'#1E2B45')}${mano(m*6,62,6,'#C62828')}<circle cx="100" cy="100" r="7" fill="#1E2B45"/></svg>`;}
JUEGOS.hora={titulo:'¿Qué hora es?',ronda(){
  const ms=E([[0],[0],[0],[0,30],[0,30],[0,30,15],[15,30,45],[15,45,10,20],[5,10,20,25,40,50],[5,10,20,25,35,40,50,55]]);
  const h=elige('hora',[...Array(12).keys()].map(i=>i+1),x=>x),m=ms[rnd(ms.length)],bien=horaTxt(h,m),s=new Set([bien]);
  while(s.size<nOps()){const mismo=ms.length>1&&Math.random()<dif();s.add(horaTxt(mismo?h:(h+rnd(11))%12+1,mismo?ms[rnd(ms.length)]:m));}
  preguntar('¿Qué hora marca el reloj?');
  const r=el('div','',relojSvg(h,m));const lado=Math.floor(Math.min(stage.clientWidth*.72,stage.clientHeight*(movil()?.5:.6)));r.firstChild.style.width=r.firstChild.style.height=lado+'px';stage.appendChild(r);
  respuestas(shuffle([...s]).map(x=>({h:x,ok:x===bien})),{prop:3.4,tope:110,max:38,bien:'¡Muy bien! '+(h===1&&m<=30||h===12&&m>30?'Es ':'Son ')+bien.toLowerCase()+'.',mal:'Casi. La aguja corta y negra marca la hora.'});
}};

/* ¿Qué va después? */
JUEGOS.despues={titulo:'¿Qué va después?',ronda(){
  const d=dif(),antes=d>.3&&Math.random()<.4,salto=d>.72&&Math.random()<.5?2:1;
  const tipo=elige('desp',d<.2?['dia','num','dia2','mes']:['dia','num','mes','serie','est','serie2'],x=>x);
  let q,v,ops;const mayus=x=>x[0].toUpperCase()+x.slice(1);
  if(tipo==='num'){const t=E([9,9,12,20,20,40,60,100,100,200]),x=3+rnd(t-2),y=antes?x-salto:x+salto;q=`¿Qué número va ${salto===2?'dos ':''}${antes?'antes':'después'} del ${x}?`;v=y;ops=cercanos(y,nOps()+1,[1,2,3],0).filter(z=>z!==x||z===y).slice(0,nOps());}
  else if(tipo.startsWith('serie')){const p=E([1,1,1,2,2,5,10,3,4,-3]),l=p<0?-p*(7+rnd(5)):p*(1+rnd(5)),s=[0,1,2,3].map(i=>l+i*p);v=l+4*p;q='¿Qué número sigue?';ops=cercanos(v,nOps(),[1,2,Math.abs(p)],0).filter(z=>!s.includes(z));
    let j=1;while(ops.length<nOps()){const z=v+Math.sign(p)*(j++);if(!ops.includes(z))ops.push(z);}
    q=[q,s.join(' , ')+' , …'];}
  else{const l=tipo.startsWith('dia')?DIAS:tipo==='mes'?MESES:ESTACIONES,sl=l.length<5?1:salto,i=rnd(l.length),j=(i+(antes?-sl:sl)+l.length)%l.length,art=l===DIAS?(antes?'antes del ':'después del '):l===MESES?(antes?'antes de ':'después de '):(antes?'antes ':'después ')+(l[i]==='primavera'?'de la ':'del ');
    const que=l===DIAS?(sl===2?'¿Qué día es dos días ':'¿Qué día va '):l===MESES?(sl===2?'¿Qué mes es dos meses ':'¿Qué mes va '):'¿Qué estación va ';
    q=que+art+l[i]+'?';v=mayus(l[j]);ops=[v,...pick(l.filter((_,k)=>k!==j&&k!==i),Math.min(nOps(),l.length-1)-1).map(mayus)];}
  const serie=Array.isArray(q);
  preguntar(serie?q[0]:q,serie?q.join(' '):q);if(serie)stage.appendChild(el('div','cartel',q[1]));
  const num=typeof v==='number';if(num)ops.sort((a,b)=>a-b);else ops=shuffle(ops);
  respuestas(ops.map(x=>({h:x,ok:x===v})),{prop:num?1.8:2.6,tope:150,max:num?64:44,bien:'¡Muy bien! '+v+'.',mal:'Casi. Piénsalo otra vez, sin prisa.'});
}};

/* El intruso */
JUEGOS.intruso={titulo:'El intruso',ronda(){
  const n=E([3,4,4,4,5,6,6,8,8,9]),d=dif(),f=elige('intr',FAMILIAS.filter(x=>x.l.length>=n-1),x=>x.q),no=f.no.split(' ');
  const vale=x=>!f.l.includes(x)&&!no.includes(x.e),lejos=FAMILIAS.filter(x=>x!==f&&!f.cerca.some(y=>x.l.includes(y))).flatMap(x=>x.l).filter(vale),cerca=f.cerca.filter(vale);
  const raro=elige('intrx',d<.45||!cerca.length?lejos:cerca);
  preguntar(d<.3?(f.q==='ropa'?'Todo es ropa menos uno. ¿Cuál?':'Todos son '+f.q+' menos uno. ¿Cuál?'):'Uno no va con los demás. ¿Cuál es?');
  respuestas(shuffle([raro,...pick(f.l,n-1)]).map(x=>({h:emo(x),ok:x===raro,x})),{prop:1,tope:260,bien:'¡Muy bien! Es '+raro.a+(f.q==='ropa'?'. Lo demás es ropa.':'. Lo demás son '+f.q+'.'),mal:o=>'Es '+o.x.a+', va con '+f.q+'. Busca otro.'});
}};

/* ¿Qué falta? */
JUEGOS.falta={titulo:'¿Qué falta?',ronda(){
  const n=E([2,3,3,4,4,5,5,6,7,8]),d=dif(),g=GRUPOS.filter(l=>l.length>=n+4),l=d<.5?TODO:g.length?g[rnd(g.length)]:TODO;
  const cosas=pick(l,n),falta=elige('falta',cosas),otras=pick(l.filter(x=>!cosas.includes(x)),nOps()-1);
  preguntar('Míralos bien, sin prisa');
  const caja=el('div','rej');stage.appendChild(caja);const es=cosas.map(x=>{const e=el('div','ficha',emo(x));e._x=x;caja.appendChild(e);return e;});
  const ya=el('button','opt bigbtn','Ya los he visto');ya.style.flex='none';ya.style.minHeight=movil()?'68px':'88px';stage.appendChild(ya);
  rejilla(caja,n,1,230);pistaFn=()=>ya;
  ya.onclick=()=>{if(ocupado)return;quitarPista();ya.remove();preguntar('Uno se ha ido. ¿Cuál falta?');
    const alto=movil()?110:150;caja.style.flex='none';caja.style.height=(stage.clientHeight-alto-40)+'px';
    const cambia=es.find(e=>e._x===falta);cambia.className='tapado';cambia.innerHTML='<span class="emo" style="font-family:inherit">?</span>';
    shuffle(es).forEach(e=>caja.appendChild(e));rejilla(caja,n,1,230);
    respuestas(shuffle([falta,...otras]).map(x=>({h:emo(x),ok:x===falta,x})),{prop:1,tope:alto,bien:'¡Muy bien! Faltaba '+falta.a+'.',mal:'Ese no estaba. Prueba otro.',al:o=>{if(o.ok){cambia.className='ficha pop';cambia.innerHTML=emo(falta);rejilla(caja,n,1,230);}}});
    armarPista();};
}};
