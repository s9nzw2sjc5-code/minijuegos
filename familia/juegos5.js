'use strict';
/* Sopa de letras. Se toca la primera letra de la palabra y después la última (o se pasa el dedo por encima). Letras grandes y sin tildes. */
const SOPAS=[
 ['frutas','Busca las frutas','PERA UVA HIGO LIMON FRESA MELON KIWI CEREZA PLATANO NARANJA SANDIA MANZANA CIRUELA GRANADA NISPERO PIÑA MANGO'],
 ['campo','Busca los animales del campo','VACA TORO CABRA OVEJA CERDO GALLO BURRO MULA CONEJO GALLINA CABALLO TERNERO PAVO PATO CORDERO LIEBRE'],
 ['salvajes','Busca los animales','LEON TIGRE LOBO ZORRO OSO JIRAFA MONO CIERVO CAMELLO ELEFANTE TORTUGA AGUILA BUHO SERPIENTE CEBRA JABALI'],
 ['huerta','Busca lo que da la huerta','AJO CEBOLLA TOMATE PATATA PEPINO COL HABAS LECHUGA PIMIENTO CALABAZA ESPINACA NABO GUISANTE ALCACHOFA APIO PUERRO'],
 ['cocina','Busca las cosas de la cocina','PLATO VASO TAZA OLLA SARTEN CUCHARA TENEDOR CUCHILLO HORNO NEVERA CAZO MANTEL JARRA COLADOR FUENTE BOTELLA'],
 ['casa','Busca las cosas de la casa','MESA SILLA CAMA SOFA PUERTA VENTANA LAMPARA ARMARIO ESPEJO CORTINA RADIO RELOJ ALFOMBRA ESCALERA MANTA SILLON'],
 ['ropa','Busca la ropa','CAMISA ABRIGO GORRO FALDA ZAPATO BUFANDA GUANTE CHAQUETA CORBATA PANTALON BOTAS JERSEY BATA PIJAMA CHALECO TRAJE'],
 ['ciudades','Busca las ciudades','MADRID SEVILLA GRANADA CORDOBA MALAGA CADIZ JAEN HUELVA ALMERIA TOLEDO BILBAO VALENCIA LEON BURGOS ZARAGOZA MURCIA'],
 ['taller','Busca las herramientas','MARTILLO SIERRA CLAVO LIMA PALA PICO ALICATE TALADRO TORNILLO TUERCA HACHA LLAVE BROCHA METRO CEPILLO RASTRILLO'],
 ['colores','Busca los colores','ROJO VERDE AZUL BLANCO NEGRO ROSA GRIS MARRON NARANJA MORADO DORADO CELESTE AMARILLO CREMA'],
 ['familia','Busca palabras de la familia','PADRE MADRE HIJO HERMANO ABUELA PRIMO TIO NIETO SOBRINA CUÑADO SUEGRA YERNO ESPOSA NUERA PADRINO'],
 ['cuerpo','Busca las partes del cuerpo','MANO PIE BRAZO PIERNA CABEZA NARIZ BOCA OREJA DEDO CUELLO ESPALDA RODILLA HOMBRO PELO DIENTE CODO'],
 ['comidas','Busca las comidas','PAELLA GAZPACHO TORTILLA SOPA COCIDO LENTEJAS PESCADO POLLO QUESO JAMON MIGAS CROQUETA ENSALADA CHORIZO CHURROS ARROZ'],
 ['mar','Busca las cosas del mar','PLAYA BARCO OLA ARENA PEZ PUERTO ISLA GAVIOTA CONCHA FARO REMO ANCLA PULPO SARDINA MAREA CANGREJO'],
 ['naturaleza','Busca las cosas de la naturaleza','SOL LUNA RIO MONTE NIEVE LLUVIA VIENTO BOSQUE NUBE FLOR PIEDRA ESTRELLA TORMENTA ARBOL VALLE HOJA'],
 ['oficios','Busca los oficios','MEDICO MAESTRA PANADERO PASTOR HERRERO SASTRE ALBAÑIL PINTOR CARTERO COCINERO ZAPATERO BARBERO MINERO POLICIA BOMBERO'],
 ['musica','Busca palabras de música','GUITARRA PIANO FLAUTA TAMBOR VIOLIN PALMAS COPLA BAILE CANTO TROMPETA BANDA RADIO VERSO ARPA CORO ORGANO'],
 ['calle','Busca las cosas de la calle','COCHE PLAZA BANCO FAROLA TIENDA IGLESIA MERCADO TREN AUTOBUS FUENTE PUENTE ACERA MOTO KIOSCO ESTACION BICICLETA'],
];
const DIRS=[[1,0],[0,1],[1,1],[1,-1],[-1,0],[0,-1],[-1,-1],[-1,1]],MARCA=['#FFD76B','#A9E3B4','#A8D4FF','#FFC0CE','#D9C4FF','#FFCB9A','#9FE6E0','#E3DF8E','#C9D3E6','#F3B8E8'];
// que el relleno no forme palabras feas
const FEAS='PUTA PUTO CULO COÑO TETA PEDO CACA PIS POLLA JODER MIERDA CABRON MUERTE MUERTO MORIR TONTO'.split(' ');
// Coloca las palabras buscando que se crucen (que compartan letras) y que vayan en diagonal. Devuelve las letras, los cruces y cuántas van en diagonal
function siembra(pal,C,R,dirs){
  const g=Array(C*R).fill('');let cruces=0,diag=0;for(const w of pal){const op=[],n=w.length-1;for(let d=0;d<dirs;d++){const[dx,dy]=DIRS[d];for(let y=0;y<R;y++)for(let x=0;x<C;x++){const fx=x+dx*n,fy=y+dy*n;if(fx<0||fy<0||fx>=C||fy>=R)continue;let ok=true,cruza=0;for(let i=0;i<=n&&ok;i++){const q=g[(y+dy*i)*C+x+dx*i];if(q&&q!==w[i])ok=false;else if(q)cruza++;}if(ok&&cruza<n)op.push([x,y,d,cruza]);}}
    if(!op.length)return null;let q=op.filter(o=>o[3]);if(!q.length||Math.random()<.1)q=op;const inc=q.filter(o=>DIRS[o[2]][0]&&DIRS[o[2]][1]);if(inc.length&&Math.random()<.65)q=inc;
    const ds=[...new Set(q.map(o=>o[2]))],d=ds[rnd(ds.length)];q=q.filter(o=>o[2]===d);const o=q[rnd(q.length)];cruces+=o[3];if(DIRS[d][0]&&DIRS[d][1])diag++;for(let i=0;i<=n;i++)g[(o[1]+DIRS[d][1]*i)*C+o[0]+DIRS[d][0]*i]=w[i];}
  return{g,cruces,diag};
}
function lineas(g,C,R){const l=[],lee=(x,y,dx,dy)=>{let s='';for(;x>=0&&y>=0&&x<C&&y<R;x+=dx,y+=dy)s+=g[y*C+x];l.push(s,[...s].reverse().join(''));};
  for(let y=0;y<R;y++){lee(0,y,1,0);lee(0,y,1,1);lee(0,y,1,-1);}for(let x=0;x<C;x++){lee(x,0,0,1);if(x){lee(x,0,1,1);lee(x,R-1,1,-1);}}return l;}
// n palabras en C x R; dirs = en cuántas direcciones; engana = cuánto despista el relleno
function haceSopa(todas,n,C,R,dirs,engana){
  const veces=(l,w)=>l.reduce((s,x)=>{let i=-1,k=0;while((i=x.indexOf(w,i+1))>=0)k++;return s+k;},0);
  // de unas cuantas sopas válidas se queda la que tiene más cruces y más diagonales
  let mejor=null;for(let t=0,v=0;t<160&&v<14;t++){const lista=[];for(const w of shuffle([...todas]).filter(w=>w.length>3&&w.length<=Math.max(C,R)))if(lista.length<n&&!lista.some(x=>x.includes(w)||w.includes(x)))lista.push(w);
    if(lista.length<n)return mejor;const p=siembra([...lista].sort((a,b)=>b.length-a.length),C,R,dirs);if(!p)continue;const nota=p.cruces+p.diag*1.2;if(mejor&&nota<=mejor.nota){v++;continue;}
    // el relleno usa sobre todo letras de las propias palabras: hay muchos comienzos falsos
    const suyas=lista.join('');for(let r=0;r<8;r++){const h=p.g.map(x=>x||(Math.random()<engana?suyas[rnd(suyas.length)]:'AAAAEEEEOOOIIUSSRRNNLLTTDDCCMMPPBGVHFJZ'[rnd(39)])),l=lineas(h,C,R);if(FEAS.some(w=>l.some(x=>x.includes(w))))continue;if(lista.every(w=>veces(l,w)===1)){mejor={g:h,lista,nota,cruces:p.cruces,diag:p.diag};break;}}v++;}
  return mejor;
}
JUEGOS.sopa={titulo:'Sopa de letras',rondas:3,calma:3,partida:{facil:2,medio:2,dificil:3,experto:3},ronda(){
  const[,titulo,txt]=elige('sopa',SOPAS,x=>x[0]);preguntar(titulo,titulo+'. Toca la primera letra de la palabra y después la última.');peso=.4;
  const W=stage.clientWidth,H=stage.clientHeight,lado=horizontal(),col=lado?Math.max(150,Math.min(330,W*.3)):W,gw=lado?W-col-(movil()?14:28):W;
  let n=E([5,6,6,7,7,8],[9,9,10,11]);if(movil())n=Math.min(n,lado?6:8);
  const chico=movil()?lado?34:44:58,alta=lado?H:H-(movil()?Math.ceil(n/3)*38+16:Math.ceil(n/4)*52+24);
  const quiere=E([8,8,9,9,10,10],[11,11,12,12]);
  const C=Math.max(6,Math.min(lado?quiere+2:quiere,Math.floor(gw/chico))),R=Math.max(lado&&movil()?5:6,Math.min(quiere+(lado?0:1),Math.floor(alta/chico),Math.max(6,Math.round(C*alta/gw))));
  const dirs=dif()<.6?4:dif()<.95?6:8,engana=E([.3,.4,.5,.6,.7],[.8,.9]);
  let P=null;for(let k=n;!P&&k>1;k--)P=haceSopa(txt.split(' '),k,C,R,dirs,engana);
  JUEGOS.sopa.ult=P;
  const caja=el('div','sopa'+(lado?' alado':'')),t=el('div','letrero'),l=el('div','pals');caja.append(t,l);stage.appendChild(caja);
  const fichas=P.lista.map(w=>{const b=el('button','pal',w);b.onclick=()=>decir('Busca '+w.toLowerCase(),false);l.appendChild(b);return b;});
  if(lado)l.style.width=col+'px';let f=movil()?21:30;const cabe=()=>lado?l.scrollHeight<=H&&fichas.every(b=>b.scrollWidth<=col):l.offsetHeight<=H-alta-8;l.style.fontSize=f+'px';while(f>16&&!cabe())l.style.fontSize=--f+'px';
  const s=Math.floor(Math.min(gw/C,(lado?H-8:H-l.offsetHeight-(movil()?14:22))/R,100));t.style.cssText=`width:${s*C}px;height:${s*R}px;font-size:${Math.round(s*.68)}px`;
  const capa=el('div','capa');t.appendChild(capa);const raya=(a,b,color)=>{const ax=a%C,ay=a/C|0,bx=b%C,by=b/C|0;return`<line x1="${(ax+.5)*s}" y1="${(ay+.5)*s}" x2="${(bx+.5)*s+.01}" y2="${(by+.5)*s}" stroke="${color}" stroke-width="${s*.8}" stroke-linecap="round"/>`;};
  let hechas='',ini=-1,quedan=P.lista.length,viva='';const pinta=()=>capa.innerHTML=`<svg width="${s*C}" height="${s*R}">${hechas}${viva}</svg>`;
  const cs=P.g.map((x,i)=>{const b=el('button','let',x);b.style.cssText=`left:${i%C*s}px;top:${(i/C|0)*s}px;width:${s}px;height:${s}px;line-height:${s}px`;b._i=i;t.appendChild(b);return b;});
  const lee=(a,b)=>{const dx=b%C-a%C,dy=(b/C|0)-(a/C|0),k=Math.max(Math.abs(dx),Math.abs(dy));if(!k||(dx&&dy&&Math.abs(dx)!==Math.abs(dy)))return'';let r='';for(let i=0;i<=k;i++)r+=P.g[a+(dx/k)*i+(dy/k)*i*C];return r;};
  // dónde está cada palabra, para la pista y para perdonar un dedo que cae una casilla al lado
  const sitio={};P.lista.forEach(w=>{for(let a=0;a<P.g.length&&!sitio[w];a++)for(const[dx,dy]of DIRS){const x=a%C+dx*(w.length-1),y=(a/C|0)+dy*(w.length-1);if(x<0||y<0||x>=C||y>=R)continue;if(lee(a,y*C+x)===w){sitio[w]=[a,y*C+x];break;}}});
  const falta=w=>!fichas[P.lista.indexOf(w)].classList.contains('hecha'),lejos=(a,b)=>Math.max(Math.abs(a%C-b%C),Math.abs((a/C|0)-(b/C|0)));
  const limpia=()=>{ini=-1;viva='';cs.forEach(c=>c.classList.remove('ini'));pinta();};
  const prueba=(a,b)=>{const w=P.lista.find(w=>falta(w)&&(q=>Math.min(lejos(q[0],a)+lejos(q[1],b),lejos(q[1],a)+lejos(q[0],b))<=1)(sitio[w]));
    if(w){const i=P.lista.indexOf(w);hechas+=raya(...sitio[w],MARCA[i%MARCA.length]);limpia();fichas[i].classList.add('hecha');fichas[i].style.background=MARCA[i%MARCA.length];quitarPista();quedan--;const nom=w.charAt(0)+w.slice(1).toLowerCase();
      if(!quedan){rondaHecha('¡Muy bien! Las has encontrado todas.');return;}
      sBien();const m=`¡Sí! ${nom}. ${quedan===1?'Queda una.':'Quedan '+quedan+'.'}`;msg(m,true);decir(m,false);armarPista();return;}
    if(lee(a,b)){err+=.25;limpia();tono([[300,.1]]);msg('Esa no está en la lista. Sigue buscando.');}
    else empieza(b);}; // no están en línea: se entiende que empieza otra palabra
  const empieza=i=>{limpia();ini=i;cs[i].classList.add('ini');tono([[520,.08]]);msg('Ahora toca la última letra de la palabra.');};
  const toca=i=>{if(ocupado)return;if(ini<0)empieza(i);else if(ini===i){limpia();msg('');}else prueba(ini,i);};
  // con el dedo por encima
  let baja0=-1,mueve=false,ya=0;const en=ev=>{const r=t.getBoundingClientRect(),x=Math.floor((ev.clientX-r.left)/s),y=Math.floor((ev.clientY-r.top)/s);return x<0||y<0||x>=C||y>=R?-1:y*C+x;};
  t.addEventListener('pointerdown',ev=>{baja0=ocupado?-1:en(ev);mueve=false;});
  t.addEventListener('pointermove',ev=>{if(baja0<0||ocupado)return;const i=en(ev);if(i<0||(i===baja0&&!mueve))return;if(!mueve&&lejos(i,baja0)<2)return;mueve=true;viva=lee(baja0,i)?raya(baja0,i,'#FFE9A8'):viva;pinta();});
  const suelta=ev=>{const a=baja0;baja0=-1;if(!mueve||a<0||ocupado)return;mueve=false;ya=Date.now();const i=en(ev);limpia();if(i>=0&&i!==a&&lee(a,i))prueba(a,i);};
  t.addEventListener('pointerup',suelta);t.addEventListener('pointercancel',()=>{baja0=-1;if(mueve)limpia();mueve=false;});
  cs.forEach(c=>c.onclick=()=>{if(Date.now()-ya>300)toca(c._i);});
  pinta();msg('Toca la primera letra y después la última.');
  pistaFn=()=>{const p=P.lista.filter(falta),w=p.find(w=>sitio[w].includes(ini))||p[0];if(!w)return;const q=sitio[w];return cs[q[0]===ini?q[1]:q[1]===ini?q[0]:q[0]];};
}};
