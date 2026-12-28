'use strict';
/* Los juegos de palabras, números y fijarse */
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const inicial=t=>t[0].normalize('NFD')[0].toUpperCase();
const NUM=['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce'];
const nOps=()=>E([2,2,2,3,3,3,3,4,4,4]);

/* Nombres: tocar todos los que son de mujer, de hombre, ciudades… */
const deCasa=t=>(t||'').split(',').map(x=>x.trim().slice(0,14)).filter(Boolean);
JUEGOS.nombres={titulo:'Nombres',ronda(){
  const d=dif(),k=elige('nombres',['mujer','hombre','mujer2','hombre2','ciudad2',...Object.keys(PALABRAS).filter(x=>x!=='mujer'&&x!=='hombre')]).replace('2','');
  const P1=PALABRAS[k],casa=k==='mujer'?deCasa(S.muj):k==='hombre'?deCasa(S.hom):[];
  const cuantas=Math.min(movil()?12:16,E([4,4,6,6,6,8,8,9,12,12],[12,15,15,16,16])),todos=d>1;let nb=E([1,2,2,2,3,3,3,4,4,5],[5,5,6,6,7]);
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
  preguntar(nb===1?'¿Cuál es '+({mujer:'un nombre de mujer',hombre:'un nombre de hombre',ciudad:'una ciudad de España',flor:'una flor',oficio:'un oficio',comida:'una comida',color:'un color',mueble:'un mueble'})[k]+'?':'Toca '+(todos?(/^(flores|ciudades|comidas)/.test(q)?'todas las ':'todos los '):NUM[nb]+' ')+q);
  const caja=el('div','rej');stage.appendChild(caja);let quedan=nb;
  const bs=lista.map(x=>{const b=el('button','opt txt',esc(x));b._ok=buenas.includes(x);caja.appendChild(b);
    b.onclick=()=>{if(ocupado||b.classList.contains('bien'))return;
      if(b._ok){b.classList.add('bien');quedan--;quitarPista();
        if(!quedan)rondaHecha('¡Muy bien! '+buenas.join(', ')+'.');
        else{tono([[660,.15]]);const t='¡Sí! '+x+'. '+(todos?'Todavía hay más.':quedan===1?'Queda uno.':'Quedan '+quedan+'.');msg(t,true);decir(t,false);armarPista();}}
      else{b.classList.add('no');fallo(b,x+' no. Busca otro.');}};return b;});
  rejilla(caja,lista.length,2.6,130);ajusta(bs,42);
  pistaFn=()=>bs.find(b=>b._ok&&!b.classList.contains('bien'));
}};

/* Refranes y canciones */
JUEGOS.refranes={titulo:'Refranes',ronda(){
  const cancion=Math.random()<.25,l=cancion?CANCIONES:REFRANES,r=elige(cancion?'can':'ref',l,x=>x.a);
  const alReves=!cancion&&dif()>.7&&Math.random()<(dif()>1?.65:.45),ops=[r,...pick(l.filter(x=>x!==r),dif()>1?E([0],movil()?[3,4]:[3,4,4,5,5]):nOps()-1)];
  preguntar(cancion?'¿Cómo sigue la canción?':alReves?'¿Cómo empieza el refrán?':'¿Cómo termina el refrán?',(cancion?'¿Cómo sigue la canción? ':alReves?'¿Cómo empieza el refrán que termina así? ':'¿Cómo termina el refrán? ')+(alReves?r.b:r.a));
  stage.appendChild(el('div','cartel',alReves?'… '+r.b:r.a+' …'));
  respuestas(shuffle(ops).map(o=>({h:alReves?o.a.replace(/,$/,''):o.b,ok:o===r})),{prop:4.4,tope:120,max:36,bien:r.a+' '+r.b+'.',mal:'Ese es de otro. Prueba otra vez.'});
}};

/* Forma la palabra */
const CORTAS=TODO.filter(x=>x.n.length<=8&&!x.n.includes(' '));
JUEGOS.palabra={titulo:'Forma la palabra',ronda(){
  const max=E([5,5,6,6,7,5,6,6,7,8],movil()?[8]:[8,9,10,14]),o=elige('palabra',(max>8?TODO:CORTAS).filter(x=>x.n.length<=max&&(dif()<=1||x.n.length>5))),w=[...o.n.toUpperCase()];
  const nh=Math.min(w.length,E([1,1,1,2,2,3,99,99,99,99])),extra=E([2,2,3,2,3,2,0,1,2,4],movil()?[4]:[5,5,6,7]);
  const huecos=(nh===w.length?[...w.keys()]:pick([...w.keys()].slice(1),Math.min(nh,w.length-1))).sort((a,b)=>a-b);
  preguntar(nh===1?'¿Qué letra falta?':nh===w.length?'Escribe la palabra':'¿Qué letras faltan?');
  const big=el('div','emo big pop',pic(o.e));big.style.fontSize=movil()?'min(30vw,17vh)':'min(42vw,28vh)';stage.appendChild(big);const tumbado=baja();if(tumbado){stage.classList.add('lado','palabra');big.style.fontSize='34vh';}
  const fila=el('div','letras');stage.appendChild(fila);
  const lado=Math.floor(Math.min(tumbado?58:84,((tumbado?stage.clientWidth*.6:stage.clientWidth)-6*(w.length-1))/w.length));
  const cs=w.map((c,i)=>{const e=el('div','letra'+(huecos.includes(i)?' vacia':''),huecos.includes(i)?'':c);e.style.cssText=`width:${lado}px;height:${Math.floor(lado*1.12)}px;font-size:${Math.floor(lado*.62)}px`;fila.appendChild(e);return e;});
  const caja=el('div','rej');stage.appendChild(caja);
  const bs=shuffle([...huecos.map(i=>w[i]),...pick([...'AEIOULMNPRSTCDB'].filter(c=>!w.some(x=>x.normalize('NFD')[0]===c)),extra)]).map(c=>{const b=el('button','opt txt',c);b._l=c;caja.appendChild(b);return b;});
  const m=rejilla(caja,bs.length,1,100);bs.forEach(b=>b.style.fontSize=Math.floor(m.alto*.56)+'px');
  // La A vale donde va la Á (y al revés): se escribe con su tilde y no cuenta como fallo
  const base=l=>({Á:'A',É:'E',Í:'I',Ó:'O',Ú:'U',Ü:'U'})[l]||l,vale=b=>base(b._l)===base(w[huecos[i]]);
  let i=0;const marca=()=>cs.forEach((c,k)=>c.classList.toggle('toca',k===huecos[i]));marca();
  bs.forEach(b=>b.onclick=()=>{if(ocupado||b.classList.contains('gone'))return;
    if(vale(b)){const c=cs[huecos[i]];c.classList.remove('vacia');c.classList.add('pop');c.textContent=w[huecos[i]];b.classList.add('gone');b.style.visibility='hidden';i++;marca();quitarPista();
      if(i===huecos.length)rondaHecha('¡Muy bien! '+o.n+'.');else{tono([[660,.15]]);msg('¡Bien! ¿Y la siguiente?',true);armarPista();}}
    else fallo(b,'Esa no va ahí. Prueba otra letra.');});
  pistaFn=()=>{const l=bs.filter(b=>!b.classList.contains('gone')&&vale(b));return l.find(b=>b._l===w[huecos[i]])||l[0];};
}};

/* Opciones numéricas cercanas a la buena */
function cercanos(v,n,pasos,min=1){const s=new Set([v]);let k=0;while(s.size<n&&k++<200){const x=v+pasos[rnd(pasos.length)]*(rnd(2)?1:-1);if(x>=min)s.add(x);}return[...s];}

/* Contar */
JUEGOS.contar={titulo:'Contar',ronda(){
  const top=Math.min(movil()?14:24,E([3,4,5,6,7,8,9,10,11,12],[14,16,18,21,24])),n=elige('contar',[...Array(Math.min(top-1,6)).keys()].map(i=>top-i),x=>x),x=elige('contarx',TODO);
  const sobra=dif()>.55?Math.min(movil()?8:14,E([0,0,0,0,0,2,3,4,5,6],[8,9,10,12,14])):0,resto=pick(TODO.filter(y=>y!==x),Math.min(dif()>1?5:3,sobra));
  preguntar(sobra?'¿Cuántos hay como este?':'¿Cuántos hay?');
  if(sobra)stage.appendChild(el('div','model',emo(x)));
  const caja=el('div','rej');stage.appendChild(caja);const ops=el('div');
  const fichas=shuffle([...Array(n).fill(x),...Array(sobra).fill(0).map((_,i)=>resto[i%resto.length])]);
  // al tocar cada uno se va numerando, como contar con el dedo
  let c=0;const es=fichas.map(f=>{const e=el('div','ficha cuenta',emo(f));caja.appendChild(e);e._f=f;e.onclick=()=>{if(ocupado||f!==x||e._n)return;e._n=++c;e.appendChild(el('i','',c));decir(String(c),false);tono([[520,.08]]);};return e;});
  const altoOps=movil()?90:120,tumbado=baja();caja.style.flex='none';if(tumbado){stage.classList.add('lado','cuentas');caja.style.height='100%';}else caja.style.height=(stage.clientHeight-altoOps-(movil()?20:32)-(sobra?stage.querySelector('.model').offsetHeight+16:0)-12)+'px';
  rejilla(caja,fichas.length,1,190);
  const ayuda=()=>{c=0;es.forEach(e=>{if(e._f!==x)return;const v=e.querySelector('i');if(v)v.remove();e._n=++c;e.appendChild(el('i','',c));});};
  respuestas(cercanos(n,nOps(),[1,2],1).sort((a,b)=>a-b).map(v=>({h:v,ok:v===n})),{prop:1.7,tope:altoOps-8,max:tumbado?44:60,bien:'¡Muy bien! Hay '+n+'.',mal:'Vamos a contarlos juntos.',al:o=>{if(!o.ok)ayuda();}});
}};

/* Monedas y billetes (en céntimos) */
const euros=c=>c%100?`${Math.floor(c/100)},${String(c%100).padStart(2,'0')}\u00a0€`:`${c/100}\u00a0€`;
const eurosVoz=c=>{const e=Math.floor(c/100),r=c%100,E1=e?(e===1?'un euro':e+' euros'):'';return E1+(e&&r?' con ':'')+(r?r+' céntimos':'');};
// Imágenes del BCE (billetes con «SPECIMEN», como exige su norma). Tamaños reales en mm.
const MM={5000:140,2000:133,1000:127,500:120,200:25.75,100:23.25,50:24.25,20:22.25,10:19.75};
const NOMBRE_DIN={5000:'Billete de 50 euros',2000:'Billete de 20 euros',1000:'Billete de 10 euros',500:'Billete de 5 euros',200:'2 euros',100:'1 euro',50:'50 céntimos',20:'20 céntimos',10:'10 céntimos'};
// u = ancho del billete de 50. Las monedas van algo más grandes que en la realidad, para que se lean.
function dinero(c,u){const b=c>=500,i=el('img',b?'billete':'moneda');i.src=ruta('e-'+c);i.alt=NOMBRE_DIN[c];i.draggable=false;i._c=c;i.style.width=(b?u*MM[c]/140:u*MM[c]/25.75*.44)+'px';if(b)i.style.height=u*MM[c]/140*({500:62,1000:67,2000:72,5000:77}[c]/MM[c])+'px';else i.style.height=i.style.width;return i;}
// La mesa con el dinero: un recuadro aparte de las respuestas, con los billetes arriba y las monedas debajo
function mesa(l,antes){
  stage.classList.add('conMesa');const m=el('div','mesa');stage.appendChild(m);if(antes)m.appendChild(antes);
  const fb=el('div','dinero'),fm=el('div','dinero');m.append(fb,fm);const llena=u=>{fb.innerHTML=fm.innerHTML='';l.forEach(c=>(c>=500?fb:fm).appendChild(dinero(c,u)));fb.style.display=fb.firstChild?'':'none';fm.style.display=fm.firstChild?'':'none';};
  stage.appendChild(el('div','tuResp','Toca la respuesta'));
  return()=>{let u=movil()?190:330;llena(u);while(u>(innerHeight<481?56:90)&&(m.scrollHeight>m.clientHeight+1||m.scrollWidth>m.clientWidth+1)){u-=8;llena(u);}};
}
const cobro=(v,ls,bien,mal)=>respuestas(ls.sort((a,b)=>a-b).map(x=>({h:euros(x),ok:x===v})),{prop:2.2,tope:movil()?68:104,max:movil()?32:48,bien,mal});
// Experto: pagar algo y calcular la vuelta
function vueltas(){
  const cosa=elige('compra',[...COMIDA,...FRUTA,...ROPA]),ropa=ROPA.includes(cosa),paga=ropa?E([2000],[2000,5000]):E([500],[500,1000]),paso=ropa?E([100],[100,50,50,10]):E([50],[50,20,10,10]),cuesta=elige('vuelta',[...Array(Math.floor(paga*.8/paso)).keys()].map(i=>paga*.1+i*paso),x=>x),v=paga-cuesta;
  preguntar('¿Cuánto te devuelven?','Compras '+cosa.a+' por '+eurosVoz(cuesta)+' y pagas con '+eurosVoz(paga)+'. ¿Cuánto te devuelven?');
  const c=el('div','compra');c.append(el('div','emo',pic(cosa.e)),el('div','cartel','Cuesta '+euros(cuesta)),el('span','','Pagas con'));
  const cabe=mesa([paga],c);
  cobro(v,cercanos(v,4,[paso,100,ropa?1000:200].filter(x=>x<paga),10),'¡Muy bien! Te devuelven '+eurosVoz(v)+'.','Casi. Cuenta desde '+euros(cuesta)+' hasta '+euros(paga)+'.');cabe();
}
JUEGOS.monedas={titulo:'Dinero',ronda(){
  const tipos=E([[100,200],[100,200],[100,200,500],[100,200,500],[100,200,500,1000],[100,200,500,1000,2000],[50,100,200,500,1000],[50,100,200,500,1000,2000],[20,50,100,200,500,1000,2000],[10,20,50,100,200,500,1000,2000,5000]]);
  if(dif()>1&&Math.random()<.5)return vueltas();
  const n=E([2,2,2,3,3,3,4,4,5,6],movil()?[6]:[6,7,7,8]);let l;
  let intentos=0;do l=[...Array(n)].map(()=>tipos[rnd(tipos.length)]);while((VISTO.din||[]).includes(l.reduce((a,b)=>a+b))&&intentos++<20);
  const v=l.reduce((a,b)=>a+b);VISTO.din=[...(VISTO.din||[]).slice(-3),v];
  preguntar('¿Cuánto dinero hay?');
  const cabe=mesa(l.sort((a,b)=>b-a));
  const paso=v%100?[50,100,v%50?10:200]:v>2000?[100,500,1000]:[100,200,300];
  cobro(v,cercanos(v,nOps(),paso,10),'¡Muy bien! Hay '+eurosVoz(v)+'.','Casi. Cuéntalo otra vez, despacio.');cabe();
}};

/* La hora */
const HORAS=['','una','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce'];
const MIN={0:' en punto',5:' y cinco',10:' y diez',15:' y cuarto',20:' y veinte',25:' y veinticinco',30:' y media',35:' menos veinticinco',40:' menos veinte',45:' menos cuarto',50:' menos diez',55:' menos cinco'};
const horaTxt=(h,m)=>{const x=m>30?h%12+1:h;return(x===1?'La ':'Las ')+HORAS[x]+MIN[m];};
function relojSvg(h,m){let s='';
  for(let i=1;i<=60;i++){const a=i*Math.PI/30,r=i%5?92:89;s+=`<line x1="${100+95*Math.sin(a)}" y1="${100-95*Math.cos(a)}" x2="${100+r*Math.sin(a)}" y2="${100-r*Math.cos(a)}" stroke="#14264A" stroke-width="${i%5?1.2:3}"/>`;}
  for(let i=1;i<=12;i++){const a=i*Math.PI/6;s+=`<text x="${100+75*Math.sin(a)}" y="${100-75*Math.cos(a)+7}" text-anchor="middle" font-size="21" font-weight="800" fill="#14264A">${i}</text>`;}
  const mano=(g,l,w,c)=>`<line x1="100" y1="100" x2="${100+l*Math.sin(g*Math.PI/180)}" y2="${100-l*Math.cos(g*Math.PI/180)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  return`<svg class="reloj" viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#fff" stroke="#14264A" stroke-width="5"/>${s}${mano(h*30+m/2,42,10,'#14264A')}${mano(m*6,62,6,'#C62828')}<circle cx="100" cy="100" r="7" fill="#14264A"/></svg>`;}
JUEGOS.hora={titulo:'¿Qué hora es?',ronda(){
  const ms=E([[0],[0],[0],[0,30],[0,30],[0,30,15],[15,30,45],[15,45,10,20],[5,10,20,25,40,50],[5,10,20,25,35,40,50,55]]),mas=dif()>1&&Math.random()<.6?E([[30,'media hora']],[[[30,'media hora'],[60,'una hora']],[[15,'un cuarto de hora'],[30,'media hora'],[120,'dos horas']],[[20,'veinte minutos'],[45,'tres cuartos de hora'],[90,'una hora y media']]]):null;
  const h=elige('hora',[...Array(12).keys()].map(i=>i+1),x=>x),m=ms[rnd(ms.length)],q=mas&&mas[rnd(mas.length)],fin=h*60+m+(q?q[0]:0),h2=(Math.floor(fin/60)-1)%12+1,m2=fin%60,bien=horaTxt(h2,m2),s=new Set([bien]);if(q)s.add(horaTxt(h,m));
  while(s.size<nOps()){const mismo=ms.length>1&&Math.random()<dif();s.add(horaTxt(mismo?h2:(h2+rnd(11))%12+1,mismo?ms[rnd(ms.length)]:m2));}
  preguntar(q?'¿Qué hora será dentro de '+q[1]+'?':'¿Qué hora marca el reloj?');
  const r=el('div','',relojSvg(h,m));const lado=Math.floor(Math.min(stage.clientWidth*.72,stage.clientHeight*(movil()?.5:.6)));r.firstChild.style.width=r.firstChild.style.height=lado+'px';stage.appendChild(r);
  respuestas(shuffle([...s]).map(x=>({h:x,ok:x===bien})),{prop:3.4,tope:110,max:38,bien:'¡Muy bien! '+(bien.startsWith('La ')?'Es ':'Son ')+bien.toLowerCase()+'.',mal:'Casi. La aguja corta y negra marca la hora.'});
}};

/* ¿Qué va después? */
JUEGOS.despues={titulo:'¿Qué va después?',ronda(){
  const d=dif(),antes=d>.3&&Math.random()<.4,salto=d>1?2+rnd(E([1],[2,3,4])):d>.72&&Math.random()<.5?2:1;
  const tipo=elige('desp',d>1?['dia','num','num2','mes','serie','serie2']:['dia','num','mes','serie','est','serie2'],x=>x);
  let q,v,ops;const mayus=x=>x[0].toUpperCase()+x.slice(1);
  if(tipo.startsWith('num')){const t=E([9,9,12,20,20,40,60,100,100,200],[200,300,500]),x=(d>1?20:3)+rnd(t-2),sa=d>1?salto*3:salto,y=antes?x-sa:x+sa;q=salto>1?`¿Cuánto es ${x} ${antes?'menos':'más'} ${d>1?salto*3:salto}?`:`¿Qué número va ${antes?'antes':'después'} del ${x}?`;v=y;ops=cercanos(y,nOps()+1,[1,2,3],0).filter(z=>z!==x||z===y).slice(0,nOps());}
  else if(tipo.startsWith('serie')){const lp=E([1,1,1,2,2,5,10,3,4,-3],[[6,-4,3],[7,8,-6],[9,12,-7],[13,15,-9]]),p=Array.isArray(lp)?lp[rnd(lp.length)]:lp,doble=d>1&&Math.random()<.35,l=doble?2+rnd(5):p<0?-p*(7+rnd(5))+(d>1?rnd(9):0):d>1?1+rnd(20):p*(1+rnd(5)),s=[0,1,2,3].map(i=>doble?l*2**i:l+i*p);v=doble?l*16:l+4*p;q='¿Qué número sigue?';ops=cercanos(v,nOps(),[1,2,Math.abs(p)],0).filter(z=>!s.includes(z));
    let j=1;while(ops.length<nOps()){const z=v+Math.sign(p)*(j++);if(!ops.includes(z))ops.push(z);}
    q=[q,s.join(' , ')+' , …'];}
  else{const l=tipo.startsWith('dia')?DIAS:tipo==='mes'?MESES:ESTACIONES,sl=l.length<5?1:salto,i=rnd(l.length),j=(i+(antes?-sl:sl)+l.length)%l.length,art=l===DIAS?(antes?'antes del ':'después del '):l===MESES?(antes?'antes de ':'después de '):(antes?'antes ':'después ')+(l[i]==='primavera'?'de la ':'del ');
    const que=l===DIAS?(sl>1?'¿Qué día es '+NUM[sl]+' días ':'¿Qué día va '):l===MESES?(sl>1?'¿Qué mes es '+NUM[sl]+' meses ':'¿Qué mes va '):'¿Qué estación va ';
    q=que+art+l[i]+'?';v=mayus(l[j]);ops=[v,...pick(l.filter((_,k)=>k!==j&&k!==i),Math.min(nOps(),l.length-1)-1).map(mayus)];}
  const serie=Array.isArray(q);
  preguntar(serie?q[0]:q,serie?q.join(' '):q);if(serie)stage.appendChild(el('div','cartel',q[1]));
  const num=typeof v==='number';if(num)ops.sort((a,b)=>a-b);else ops=shuffle(ops);
  respuestas(ops.map(x=>({h:x,ok:x===v})),{prop:num?1.8:2.6,tope:150,max:num?64:44,bien:'¡Muy bien! '+v+'.',mal:'Casi. Piénsalo otra vez, sin prisa.'});
}};

/* El intruso */
JUEGOS.intruso={titulo:'El intruso',ronda(){
  if(dif()>1&&Math.random()<.65){ // experto: palabras muy parecidas
    const f=elige('intrT',PARECIDOS,x=>x.q),n=Math.min(movil()?8:12,E([8],[8,9,9,12,12]),f.l.length+1),raro=elige('intrR'+f.q,f.x,x=>x);
    preguntar('Uno no va con los demás. ¿Cuál es?');
    respuestas(shuffle([raro,...pick(f.l,n-1)]).map(x=>({h:x,ok:x===raro,x})),{prop:2.6,tope:130,max:40,bien:'¡Muy bien! '+raro+' no: los demás son '+f.q+'.',mal:o=>o.x+' va con los demás. Busca otro.'});return;}
  const n=E([3,4,4,4,5,6,6,8,8,9],[9]),d=dif(),f=elige('intr',FAMILIAS.filter(x=>x.l.length>=n-1),x=>x.q),no=f.no.split(' ');
  const vale=x=>!f.l.includes(x)&&!no.includes(x.e),lejos=FAMILIAS.filter(x=>x!==f&&!f.cerca.some(y=>x.l.includes(y))).flatMap(x=>x.l).filter(vale),cerca=f.cerca.filter(vale);
  const raro=elige('intrx',d<.45||!cerca.length?lejos:cerca);
  preguntar(d<.3?(f.q==='ropa'?'Todo es ropa menos uno. ¿Cuál?':'Todos son '+f.q+' menos uno. ¿Cuál?'):'Uno no va con los demás. ¿Cuál es?');
  respuestas(shuffle([raro,...pick(f.l,n-1)]).map(x=>({h:emo(x),ok:x===raro,x})),{prop:1,tope:260,bien:'¡Muy bien! Es '+raro.a+(f.q==='ropa'?'. Lo demás es ropa.':'. Lo demás son '+f.q+'.'),mal:o=>'Es '+o.x.a+', va con '+f.q+'. Busca otro.'});
}};

/* ¿Qué falta? */
JUEGOS.falta={titulo:'¿Qué falta?',ronda(){
  const n=Math.min(movil()?9:12,E([2,3,3,4,4,5,5,6,7,8],[8,9,10,11,12])),d=dif(),g=GRUPOS.filter(l=>l.length>=n+4),l=d<.5?TODO:g.length?g[rnd(g.length)]:TODO;
  const cosas=pick(l,n),falta=elige('falta',cosas),otras=pick(l.filter(x=>!cosas.includes(x)),movil()?nOps()-1:E([1,1,1,2,2,2,2,3,3,3],[4,5,5]));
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

/* Atasco: hacer sitio para que salga el coche rojo. Se toca un coche y luego adónde va (si solo hay un sitio, va directo) */
const CARROS=['#E53935','#3FA2FF','#FFC93A','#8E5BD9','#2FA56A','#F3EFE6','#20B2AA','#8D6E63','#90A4AE','#A6CE39','#3949AB','#F8A5C8'];
function cocheSvg(c,l,h){const L=l*100,vidrio='#BFE6FF',o=mezcla(c,.28,0);
  const s=`<rect x="${L*.17}" y="4" width="26" height="92" rx="5" fill="#20283F"/><rect x="${L*.7}" y="4" width="26" height="92" rx="5" fill="#20283F"/>`+(l===3
    ?`<rect x="6" y="9" width="196" height="82" rx="10" fill="${c}" stroke="${o}" stroke-width="4"/><path d="M55 14v72M104 14v72M153 14v72" stroke="${o}" stroke-width="3"/><rect x="212" y="9" width="82" height="82" rx="18" fill="${c}" stroke="${o}" stroke-width="4"/><rect x="246" y="20" width="20" height="60" rx="5" fill="${vidrio}"/>`
    :`<rect x="6" y="9" width="188" height="82" rx="26" fill="${c}" stroke="${o}" stroke-width="4"/><rect x="50" y="17" width="96" height="66" rx="14" fill="${o}"/><rect x="72" y="21" width="48" height="58" rx="8" fill="${c}"/><rect x="124" y="23" width="16" height="54" rx="5" fill="${vidrio}"/><rect x="54" y="25" width="12" height="50" rx="5" fill="${vidrio}"/>`)
    +`<path d="M${L-12} 22v14M${L-12} 64v14" stroke="#FFF6B8" stroke-width="8" stroke-linecap="round"/>`;
  return h?`<svg viewBox="0 0 ${L} 100">${s}</svg>`:`<svg viewBox="0 0 100 ${L}"><g transform="translate(100 0) rotate(90)">${s}</g></svg>`;}
function atascoMovs(C,s){const g=Array(36).fill(0),m=[];C.forEach((c,i)=>{for(let j=0;j<c.l;j++)g[c.h?c.f*6+s[i]+j:(s[i]+j)*6+c.f]=1;});
  C.forEach((c,i)=>{for(const d of[-1,1])for(let p=s[i];;){const x=d<0?p-1:p+c.l;if(x<0||x>5||g[c.h?c.f*6+x:x*6+c.f])break;p+=d;m.push([i,p]);}});return m;}
// primer paso del camino más corto
function atascoPaso(C,s0){const k0=s0.join(''),V=new Map([[k0,null]]),Q=[s0];
  for(const s of Q){let k=s.join('');if(s[0]===4){let r=null;while(V.get(k)){r=V.get(k);k=r.de;}return r&&r.m;}
    for(const m of atascoMovs(C,s)){const t=s.slice();t[m[0]]=m[1];const q=t.join('');if(!V.has(q)){V.set(q,{de:k,m});Q.push(t);}}}return null;}
JUEGOS.atasco={titulo:'Atasco',rondas:2,ronda(){
  const t=E([[2],[2],[3],[3],[4],[5],[6],[8],[10],[12]],[[12,13],[14,15],[16,17],[18,19],[20,21,22,23,24,25,26]]),niv=elige('atasco'+t[0],ATASCOS.filter(x=>t.includes(x.d)),x=>x.g),d=niv.d,o={};
  [...niv.g].forEach((c,i)=>{if(c!=='.')(o[c]=o[c]||[]).push(i);});
  const C=Object.keys(o).sort().map(k=>{const a=o[k],h=a[1]-a[0]===1;return{h,l:a.length,f:h?Math.floor(a[0]/6):a[0]%6,p:h?a[0]%6:Math.floor(a[0]/6)};}),s=C.map(c=>c.p);
  preguntar('Haz sitio para que salga el coche rojo');
  const cel=Math.floor(Math.min((stage.clientWidth-44)/6,(stage.clientHeight-26)/6,130)),B=cel*6;
  const box=el('div','atasco');box.style.cssText=`width:${B+16}px;height:${B+16}px;margin-right:28px`;stage.appendChild(box);
  const sal=el('div','salida','➜');sal.style.cssText=`top:${2*cel}px;height:${cel}px;width:36px;left:${B}px`;box.appendChild(sal);
  let sel=null,mov=0,metas=[];
  const pon=(b,i)=>{const c=C[i];b.style.left=(c.h?s[i]:c.f)*cel+'px';b.style.top=(c.h?c.f:s[i])*cel+'px';};
  const btns=C.map((c,i)=>{const b=el('button','carro',cocheSvg(CARROS[i%CARROS.length],c.l,c.h));b.setAttribute('aria-label',i?'Coche':'Coche rojo');b.style.width=(c.h?c.l:1)*cel+'px';b.style.height=(c.h?1:c.l)*cel+'px';pon(b,i);box.appendChild(b);return b;});
  const suelta=()=>{sel=null;metas.forEach(m=>m.remove());metas=[];btns.forEach(b=>b.classList.remove('sel'));};
  const mueve=(i,p)=>{suelta();quitarPista();s[i]=p;pon(btns[i],i);mov++;tono([[520,.1]]);msg('');
    if(!i&&p===4){ocupado=true;if(mov>d*4)err+=2;
      luego(()=>{btns[0].style.left=(6*cel+30)+'px';btns[0].style.opacity='0';luego(()=>rondaHecha('¡Muy bien! El coche rojo ya puede salir.'),500);},280);}
    else armarPista();};
  btns.forEach((b,i)=>b.onclick=()=>{if(ocupado)return;if(sel===i){suelta();msg('');return;}suelta();
    const ps=atascoMovs(C,s).filter(m=>m[0]===i).map(m=>m[1]);
    if(!ps.length){sacudir(b);const t=i?'Ese no se puede mover. Prueba otro.':'El rojo no puede salir todavía. Mueve otro.';msg(t);decir(t,false);return;}
    if(!i&&ps.includes(4)){mueve(0,4);return;}
    if(ps.length===1){mueve(i,ps[0]);return;}
    sel=i;b.classList.add('sel');msg('Ahora toca un círculo');const c=C[i];
    metas=ps.map(p=>{const x=p<s[i]?p:p+c.l-1,m=el('button','meta');m._p=p;m.setAttribute('aria-label','Llevarlo aquí');m.style.cssText=`width:${cel}px;height:${cel}px;left:${(c.h?x:c.f)*cel}px;top:${(c.h?c.f:x)*cel}px`;m.onclick=()=>{if(!ocupado)mueve(i,p);};box.appendChild(m);return m;});
    armarPista();});
  pistaFn=()=>{const m=atascoPaso(C,s);if(!m)return null;if(sel!==null&&sel!==m[0])suelta();return sel===null?btns[m[0]]:metas.find(x=>x._p===m[1]);};
}};
