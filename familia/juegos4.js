'use strict';
/* En movimiento: cosas que se mueven despacio. Tres maneras de jugar, por turnos:
   tocar solo las que se piden, contar las que pasan y no perder de vista a una. Sin tiempo: nadie se va si no se toca. */
let RITMO=1; // las pruebas lo suben para ir deprisa
const TINTA={rojo:'#E03A2F',amarillo:'#FFCB2E',azul:'#2A63D6',blanco:'#FFFFFF',verde:'#2FA04E'};
const DM=(()=>{const{K,R,E,C,P,LN,G,flor,nube,sol,arbol}=DB.h;
const caja=(v,i)=>`<svg viewBox="${v}" aria-hidden="true">${i}</svg>`;
// miran a la derecha; con=1 lleva rayas o lunares
const raya=c=>c==='#FFFFFF'||c==='#FFCB2E'?'#2B2140':'#fff';
const pez=(c,con)=>caja('-60 -42 120 84','<g class="cola">'+P('M-26 0L-54 -24Q-46 0 -54 24Z',c)+'</g>'+P('M-8 -24Q6 -40 22 -22Z',c)+P('M-32 0C-18 -32 28 -34 50 0C28 34 -18 32 -32 0Z',c)+(con?LN('M-10 -21Q-18 0 -10 21M8 -24Q0 0 8 24',raya(c),7):'')+C(32,-6,6.5,'#fff',3)+C(33.5,-6,2.6,K,0)+LN('M38 10Q34 13 30 12',K,3));
const mariposa=(c,con)=>{const ala='<g class="ala">'+P('M4 -4C10 -46 58 -46 52 -14C50 2 26 6 4 2Z',c)+P('M4 2C28 2 44 14 38 30C30 46 8 34 4 6Z',c)+(con?C(33,-20,6.5,raya(c),0)+C(18,-10,4.5,raya(c),0)+C(25,18,5.5,raya(c),0):'')+'</g>';return caja('-62 -48 124 96',ala+'<g transform="scale(-1 1)">'+ala+'</g>'+E(0,0,6,22,'#5B3A29',3)+LN('M-2 -21Q-6 -36 -16 -38M2 -21Q6 -36 16 -38',K,3));};
const globo=(c,con)=>caja('-46 -56 92 132',LN('M0 42Q-9 56 0 72',K,3)+P('M-7 44L0 34L7 44Z',c,3)+E(0,-6,37,43,c)+(con?LN('M-33 -20Q0 -8 33 -20M-35 4Q0 16 35 4',raya(c),7):'')+'<ellipse cx="-15" cy="-26" rx="6" ry="10" fill="#fff" opacity=".55" transform="rotate(24 -15 -26)"/>');
const pato=c=>caja('-62 -56 124 96',P('M-50 6L-58 -18Q-36 -14 -24 -8C-10 -14 10 -8 22 -6Q46 -4 44 12C42 34 -36 38 -50 6Z',c)+C(28,-26,19,c)+P('M44 -28Q62 -28 58 -18Q50 -14 43 -18Z','#FF8C2B',3)+C(33,-31,3.2,K,0)+P('M-26 4Q0 -8 14 8Q-4 24 -26 4Z',c,3));
const coche=c=>caja('-66 -52 132 84',P('M-34 -14L-22 -42H20L40 -14Z','#CFEFFF')+LN('M0 -41V-14',K,4)+R(-58,-16,116,32,c,12)+C(-32,16,14,'#3A3A46')+C(34,16,14,'#3A3A46')+C(-32,16,5,'#fff',0)+C(34,16,5,'#fff',0)+C(53,-4,4,'#FFE36E',3));
const fondo=i=>`<svg class="fdo" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${i}</svg>`;
const hoja=(x,y,s,f)=>G(x,y,P('M0 0L52 -20A56 36 0 1 0 54 16Z','#5DB25B',3)+(f?G(-10,-6,flor('#FFB3CF')):''),s);
const F={
 estanque:()=>fondo('<rect width="1200" height="800" fill="#8AD3DC"/>'+[[250,180],[820,120],[1010,430],[480,420],[210,640],[760,690]].map((p,i)=>`<g class="onda" style="animation-delay:${-i*1.3}s"><ellipse cx="${p[0]}" cy="${p[1]}" rx="92" ry="26" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/></g>`).join('')+hoja(90,90,1.5,1)+hoja(1090,110,1.7)+hoja(1120,700,1.6,1)+hoja(110,730,1.3)),
 prado:()=>fondo('<rect width="1200" height="800" fill="#CBEBFA"/><path d="M0 330Q300 240 620 310T1200 270V800H0Z" fill="#B5DE95"/><path d="M0 560Q400 470 800 550T1200 520V800H0Z" fill="#9BD07A"/>'+G(1080,110,sol(),.8)+[[90,700],[260,620],[420,740],[610,660],[790,750],[950,640],[1110,730],[180,480],[1040,440]].map((p,i)=>LN(`M${p[0]} ${p[1]}v46`,'#3E8E41',7)+G(p[0],p[1],flor(['#FFB3CF','#fff','#D9B8FF'][i%3]),1.5)).join('')),
 cielo:()=>fondo('<rect width="1200" height="800" fill="#BFE4FA"/>'+[[180,150,1.3],[900,110,1.5],[560,400,1.2],[1040,560,1.3],[200,640,1.4]].map((p,i)=>`<g class="deriva" style="animation-delay:${-i*4}s">${G(p[0],p[1],nube(),p[2])}</g>`).join('')),
 rio:n=>fondo('<rect width="1200" height="800" fill="#8AD3DC"/>'+[...Array(10).keys()].map(i=>`<g class="onda" style="animation-delay:${-i*.9}s">${LN(`M${(i*337)%1050+40} ${130+i*60}q30 -14 60 0t60 0`,'#fff',6)}</g>`).join('')+'<path d="M0 0H1200V56Q900 92 600 62T0 74Z" fill="#9BD07A"/><path d="M0 800H1200V738Q820 704 520 742T0 728Z" fill="#9BD07A"/>'),
 carretera:n=>fondo('<rect width="1200" height="800" fill="#AEB8C2"/><rect width="1200" height="62" fill="#9BD07A"/><rect y="738" width="1200" height="62" fill="#9BD07A"/><path d="M0 66H1200M0 734H1200" stroke="#fff" stroke-width="8"/>'+(n>1?`<path d="M20 400H1200" stroke="#fff" stroke-width="10" stroke-dasharray="70 50"/>`:'')),
};
return{pez,mariposa,globo,pato,coche,F};})();
const SERES={
 pez:{s:'pez',p:'peces',g:'o',con:'con rayas',f:'estanque',r:1.43},
 mariposa:{s:'mariposa',p:'mariposas',g:'a',con:'con lunares',f:'prado',r:1.29},
 globo:{s:'globo',p:'globos',g:'o',con:'con rayas',f:'cielo',r:.7},
 pato:{s:'pato',p:'patos',g:'o',f:'rio',r:1.29},
 coche:{s:'coche',p:'coches',g:'o',f:'carretera',r:1.57},
};
const tinte=(c,g,n)=>{const t=/o$/.test(c)?c.slice(0,-1)+g:c;return n===1?t:t+(/[oa]$|e$/.test(t)?'s':'es');}; // rojo → rojas, azul → azules
const uno=(c,g)=>(g==='a'?'una ':'uno ')+tinte(c,g,1);
let turnoMueve=rnd(3);
JUEGOS.mueve={titulo:'En movimiento',rondas:3,partida:{facil:3,medio:3,dificil:4,experto:5},ronda(){[tocarMov,contarMov,seguirMov][turnoMueve++%3]();}};
// La escena y lo que se mueve en ella. paso(dt) se llama en cada fotograma mientras dure la ronda
function escenaMov(f,alto){const c=el('div','mov',f);c.style.height=alto+'px';stage.appendChild(c);return c;}
function anima(c,paso){const g=gen;let t0=0;const f=t=>{if(g!==gen||!c.isConnected)return;const dt=Math.min(.05,t0?(t-t0)/1000:0)*RITMO;t0=t;if(paso(dt)!==false)requestAnimationFrame(f);};requestAnimationFrame(f);}
function ser(c,k,color,con,s){const r=SERES[k].r,w=r>=1?s:s*r*1.15,h=w/r,b=el('button','ser',`<span>${DM[k](TINTA[color],con)}</span>`);b.style.width=w+'px';b.style.height=h+'px';b.setAttribute('aria-label',SERES[k].s+' '+tinte(color,SERES[k].g,1));c.appendChild(b);
  const o={b,k,color,con,w,h,x:0,y:0,vx:1,vy:0,d:1};b._o=o;o.pon=()=>{b.style.transform=`translate(${(o.x-w/2).toFixed(1)}px,${(o.y-h/2).toFixed(1)}px)`;if(k!=='globo'&&k!=='mariposa'){const d=o.vx<-1?-1:o.vx>1?1:o.d;if(d!==o.d||!o.ya){o.d=d;o.ya=1;b.firstChild.style.transform=d<0?'scaleX(-1)':'';}}};return o;}
// Pasean sin salirse ni amontonarse
function pasea(l,W,H,v,dt,junta=1.05){
  l.forEach(o=>{if(o.a===undefined)o.a=Math.random()*6.283;o.a+=(Math.random()-.5)*1.6*dt;const f=o.k==='pez'?.45:.8;o.vx=Math.cos(o.a)*v;o.vy=Math.sin(o.a)*v*f;o.x+=o.vx*dt;o.y+=o.vy*dt;});
  for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++){const a=l[i],b=l[j],dx=b.x-a.x,dy=b.y-a.y,mx=(a.w+b.w)/2*junta,my=(a.h+b.h)/2*junta,q=Math.hypot(dx/mx,dy/my);if(q<1){const e=(1-q)*Math.min(1,dt*5)*.5,n=q||1,ux=dx/n||.5,uy=dy/n||.5;a.x-=ux*e;a.y-=uy*e;b.x+=ux*e;b.y+=uy*e;}}
  l.forEach(o=>{const mx=o.w/2+4,my=o.h/2+4;if(o.x<mx){o.x=mx;if(Math.cos(o.a)<0)o.a=Math.PI-o.a;}if(o.x>W-mx){o.x=W-mx;if(Math.cos(o.a)>0)o.a=Math.PI-o.a;}if(o.y<my){o.y=my;if(Math.sin(o.a)<0)o.a=-o.a;}if(o.y>H-my){o.y=H-my;if(Math.sin(o.a)>0)o.a=-o.a;}o.pon();});
}
function reparteMov(l,W,H){l.forEach(o=>{o.x=o.w/2+Math.random()*(W-o.w);o.y=o.h/2+Math.random()*(H-o.h);});for(let i=0;i<150;i++)pasea(l,W,H,0,.05);}
const tamMov=(W,H,n)=>Math.max(movil()?62:84,Math.min(movil()?92:150,Math.sqrt(W*H/(n*2.2))));
const cabenMov=(W,H)=>Math.floor(W*H/((movil()?62*62:84*84)*2.1));
// Se mueven, así que cuenta en cuanto se pone el dedo, y vale tocar un poco al lado
function alTocar(c,l,f){
  const cerca=ev=>{const r=c.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top;let m=null,d=1;l().forEach(o=>{const q=Math.hypot(x-o.x,y-o.y)/Math.max(o.w,o.h,movil()?56:70)*1.4;if(q<d){d=q;m=o;}});return m;};
  c.addEventListener('pointerdown',ev=>{if(ocupado||ev.button>0)return;const o=cerca(ev);if(o){ev.preventDefault();f(o);}});
  c.addEventListener('click',ev=>{if(ev.detail||ocupado)return;const b=ev.target.closest('.ser');if(b)f(b._o);}); // teclado
}
const listaColores=()=>dif()>1.2?['rojo','amarillo','azul','blanco','verde']:['rojo','amarillo','azul','blanco'];

/* Tocar solo las que se piden */
function tocarMov(){
  const k=elige('mov-ser',['pez','mariposa','globo'],x=>x),Q=SERES[k],d=dif(),que=elige('mov-que',d<.5?['color','color2']:d<1?['color','menos']:d<1.45?['menos','detalle','turnos']:['detalle','turnos','sin'],x=>x);
  preguntar('Toca los que se piden','');const W=stage.clientWidth,H=stage.clientHeight-4,cab=cabenMov(W,H);
  const cs=shuffle(listaColores()),[a,b]=cs,g=Q.g,los=g==='a'?'las ':'los ',todos=g==='a'?'todas ':'todos ';
  const tot=Math.min(cab,E([7,8,9,10,11,12],[13,14,16,18])),n=Math.min(Math.ceil(tot*.55),E([3,4,4,5,5,6],[6,7,8,9]));
  let es,pide,frase,mal;const L=[],otro=x=>cs.slice(1)[rnd(cs.length-1)];
  if(que==='menos'){es=o=>o.color!==a;frase=`Toca ${todos}${los}${Q.p} menos ${los}${tinte(a,g,2)}`;for(let i=0;i<tot;i++)L.push(i<n?[otro(),0]:[a,0]);}
  else if(que==='detalle'||que==='sin'){const c=que==='detalle'?1:0,t=c?Q.con:Q.con.replace('con','sin');es=o=>o.color===a&&o.con===c;frase=`Toca ${los}${Q.p} ${tinte(a,g,2)} ${t}`;for(let i=0;i<tot;i++)L.push(i<n?[a,c]:i%2?[a,1-c]:[otro(),rnd(3)?c:1-c]);}
  else if(que==='turnos'){const m=Math.max(4,n-n%2);let va=0;es=o=>o.color===(va%2?b:a);pide=()=>uno(va%2?b:a,g);frase=`Toca por turnos: ${uno(a,g)}, ${uno(b,g)}, ${uno(a,g)}…`;for(let i=0;i<tot;i++)L.push(i<m?[i%2?b:a,0]:[cs.slice(2)[rnd(cs.length-2)],0]);L.sig=()=>va++;L.n=m;}
  else{es=o=>o.color===a;frase=`Toca ${los}${Q.p} ${tinte(a,g,2)}`;for(let i=0;i<tot;i++)L.push(i<n?[a,0]:[otro(),0]);}
  preguntar(frase,frase+'.');peso=.6;const alto=stage.clientHeight,c=escenaMov(DM.F[Q.f](),alto),s=tamMov(W,alto,tot);
  let quedan=L.n||n;const v=E([16,18,20,24,28,32],[36,42,48,54])*(movil()?.7:1),l=shuffle([...L]).map(x=>ser(c,k,x[0],x[1],s));reparteMov(l,W,alto);
  let vivos=l;anima(c,dt=>pasea(vivos,W,alto,v,dt));
  alTocar(c,()=>vivos.filter(o=>!o.ido),o=>{
    if(!es(o)){fallo(o.b.firstChild.firstChild,que==='turnos'?'Ahora toca '+pide()+'.':`${g==='a'?'Esa':'Ese'} no. ${frase}.`);return;}
    o.ido=1;o.b.classList.add('bien');quitarPista();quedan--;if(L.sig)L.sig();setTimeout(()=>{o.b.classList.add('fuera');},650);setTimeout(()=>{vivos=vivos.filter(x=>x!==o);o.b.remove();},1300);
    if(!quedan){rondaHecha('¡Muy bien! No te has dejado '+(g==='a'?'ninguna.':'ninguno.'));return;}
    sBien();const t=que==='turnos'?'¡Eso es! Ahora, '+pide()+'.':quedan===1?'¡Sí! Queda '+(g==='a'?'una.':'uno.'):'¡Sí! Quedan '+quedan+'.';msg(t,true);decir(t,false);armarPista();
  });
  pistaFn=()=>{const o=vivos.find(o=>!o.ido&&es(o));return o&&o.b;};
}

/* Contar las que pasan */
function contarMov(){
  const k=elige('mov-pasa',['pato','coche'],x=>x),Q=SERES[k],d=dif(),cs=shuffle(k==='pato'?['amarillo','blanco','azul']:['rojo','azul','amarillo','blanco']),a=cs[0],memoria=d>1.3; // en lo más difícil no se avisa de qué color se va a preguntar
  const n=elige('mov-n',E([[3,4,5],[4,5,6],[4,5,6],[5,6,7]],[[5,6,7],[6,7,8],[7,8,9],[8,9,10]]),x=>x),m=E([0,2,3,4,4,5],[5,6,7,8]),que=m?Q.p+' '+tinte(a,Q.g,2):Q.p;
  const t1=memoria?`Fíjate bien en los ${Q.p} que pasan`:`Cuenta los ${que} que pasan`,t2=`¿Cuántos ${que} han pasado?`;preguntar(t1,t1+'.');
  const altoOps=baja()?66:movil()?96:130,H=stage.clientHeight-altoOps-(movil()?14:22),W=stage.clientWidth,car=d>.55&&H>190?2:1,c=escenaMov(DM.F[Q.f](car),H),s=Math.min(movil()?104:190,(H*.8/car)*Q.r*.8),h=s/Q.r;
  const pie=el('div','pie');pie.style.height=altoOps+'px';stage.appendChild(pie);
  const T=E([8.5,8,7.5,7,6.5,6],[5.6,5.2,4.8,4.4])*(movil()?.8:1),v=(W+s)/T,orden=shuffle([...Array(n).fill(a),...Array(m).fill(0).map(()=>cs[1+rnd(Math.min(cs.length-1,d>1?3:1))])]);
  let hay=false;const pasan=cuenta=>{ // cuenta = al repetirlo, cada uno lleva su número
    c.querySelectorAll('.ser,.otra').forEach(x=>x.remove());if(hay){hay.caja.style.display='none';pie.style.display='';quitarPista();pistaFn=null;$('#pbtn').disabled=true;msg('');}pie.textContent=cuenta?'Vamos a contarlos juntos…':memoria?'Mira cuántos hay de cada color…':'Cuéntalos según pasan…';let num=0;
    const libre=Array(car).fill(0);const l=orden.map((color,i)=>{const o=ser(c,k,color,0,s),q=car>1?libre.indexOf(Math.min(...libre)):0,iz=q===1&&d>.9;const t=Math.max(libre[q],i?Math.max(...libre)-T*.18:0);libre[q]=t+s*(1.18+Math.random()*.5)/v;
      o.y=H*(q+.5)/car+(car>1?(q?-1:1)*H*.03:0);o.t=-t;o.iz=iz;o.vx=iz?-v:v;o.x=-9999;if(cuenta&&color===a){const e=el('i','',++num);o.b.appendChild(e);}o.pon();return o;});
    let hecho=false;anima(c,dt=>{let fuera=0;l.forEach(o=>{o.t+=dt;const x=o.t*v-s/2;o.x=o.t<0?-9999:o.iz?W-x:x;if(x>W+s/2)fuera++;o.pon();});if(!hecho&&fuera===l.length){hecho=true;pregunta();return false;}});
  };
  const pregunta=()=>{
    const b=el('button','btn listo otra','Verlos otra vez');b.onclick=()=>{if(!ocupado)pasan(hay&&hay.mal);};c.appendChild(b);preguntar(t2);if(hay){pie.textContent='';pie.style.display='none';hay.caja.style.display='';pistaFn=hay.pista;armarPista();return;}
    pie.style.display='none';hay={};const bs=respuestas(cercanos(n,Math.max(3,nOps()),[1,2],1).sort((x,y)=>x-y).map(x=>({h:x,ok:x===n})),{prop:1.7,tope:altoOps-8,max:movil()?44:60,bien:`¡Muy bien! Han pasado ${n}.`,mal:'Casi. Si quieres, vuelve a verlos.',al:o=>{if(!o.ok)hay.mal=true;}});hay.pista=pistaFn;hay.caja=bs[0].parentNode;hay.caja.style.flex='none';hay.caja.style.height=altoOps+'px';armarPista();
  };
  pasan(false);
}

/* No perder de vista a uno */
function seguirMov(){
  const k=elige('mov-sigue',['pez','mariposa','globo'],x=>x),Q=SERES[k],g=Q.g,color=listaColores()[rnd(3)],ese=g==='a'?'esta ':'este ';
  const t1='No pierdas de vista '+(k==='globo'?'':'a ')+ese+Q.s;preguntar(t1,'Fíjate en '+ese+Q.s+'. No '+(g==='a'?'la':'lo')+' pierdas de vista.');
  const W=stage.clientWidth,H=stage.clientHeight,n=Math.min(Math.max(3,Math.floor(cabenMov(W,H)*.6)),E([3,3,4,4,5,5],[6,6,7,8])),c=escenaMov(DM.F[Q.f](),H),s=Math.min(tamMov(W,H,n*1.7),movil()?84:140),v=E([34,40,46,54,60,66],[72,82,92,104])*(movil()?.62:1),dura=E([5,6,7,8,9],[10,11,12,13]);
  const l=[...Array(n)].map(()=>ser(c,k,color,0,s));reparteMov(l,W,H);const yo=l[0];yo.b.classList.add('este');let t=0,fase=0,fallos=0;
  anima(c,dt=>{t+=dt;if(fase===0&&t>3.2){fase=1;t=0;yo.b.classList.remove('este');msg('');}
    if(fase===1){pasea(l,W,H,v*Math.min(1,t,Math.max(.15,(dura-t)/1.5)),dt,1.25);if(t>dura){fase=2;const p='¿Cuál era?';preguntar(p,p+' Toca '+(g==='a'?'la':'el')+' '+Q.s+'.');pistaFn=()=>yo.b;armarPista();}}
    if(fase===2)return false;});
  msg('Es '+(g==='a'?'la':'el')+' del círculo amarillo.');
  alTocar(c,()=>fase===2?l:[],o=>{if(o===yo){yo.b.classList.add('bien');rondaHecha('¡Muy bien! '+(g==='a'?'La':'Lo')+' has seguido hasta el final.');return;}
    if(o.b.classList.contains('nada'))return;o.b.classList.add('nada');fallos++;fallo(o.b.firstChild.firstChild,(g==='a'?'Esa':'Ese')+' no era. Prueba con '+(g==='a'?'otra.':'otro.'));});
}
