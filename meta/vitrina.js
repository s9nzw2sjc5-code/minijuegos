// Progresión · vitrina: las pestañas Logros y Tienda del Perfil. Pinta lo que hay y pide las cosas al motor; no guarda nada.
(function(){
'use strict';
const X=window.MetaJuegos=window.MetaJuegos||{};
X.vitrina={crea({motor,el,bot,nf,cuanto,di,error,haz,pinta,logros,tienda}){
const R=X.reglas,C=X.catalogo,D=X.dibujos,de=(o,k)=>!!o&&R.tiene(o,k);
const TIPOS=[['avatar','Dibujos'],['marco','Marcos'],['fondo','Fondos']];
const ESTRELLA='<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="FA"/><path d="M16 6.500l2.900 6 6.600.9-4.800 4.600 1.200 6.500-5.900-3.200-5.900 3.200 1.200-6.500-4.800-4.600 6.600-.9z" fill="FB"/></svg>';
const estrella=si=>ESTRELLA.replace('FA',si?'#4F9A3E':'#E6D6B4').replace('FB',si?'#FFE27A':'#FBF3DF');
let pide=null; // lo que se está a punto de comprar

function pintaLogros(d){logros.textContent='';const ks=Object.keys(C.LOGROS),hay=ks.filter(k=>de(d.logros,k)).length;
 const cab=el('div','pf');cab.append(el('h2','','Logros'),el('p','','Tienes '+hay+' de '+ks.length+'. Cada uno se consigue una vez, sin prisa y sin fecha.'));logros.append(cab);
 for(const g of new Set(ks.map(k=>C.LOGROS[k].grupo))){const c=el('div','pf');c.append(el('h2','',g));const l=el('ul','pf-logros');
  for(const k of ks.filter(k=>C.LOGROS[k].grupo===g)){const o=C.LOGROS[k],si=de(d.logros,k),li=el('li',si?'si':'');li.innerHTML=estrella(si);const t=el('div');t.append(el('b','',o.nombre),el('span','',o.texto));
   const va=Math.min(o.meta,o.cuanto(d,null)),pr='+'+nf(o.xp)+' XP'+(o.monedas?', +'+cuanto(o.monedas,'moneda','monedas'):'');
   t.append(el('small','',si?'Conseguido':(o.suelto||o.meta===1?'':nf(va)+' de '+nf(o.meta)+' · ')+pr));
   if(!si&&!o.suelto&&o.meta>1){const b=el('div','pf-barra'),i=el('i');b.setAttribute('aria-hidden','true');i.style.width=Math.floor(va/o.meta*100)+'%';b.append(i);t.append(b);}
   li.append(t);l.append(li);}
  c.append(l);logros.append(c);}}

const muestra=(tipo,k,d)=>k===''?D.vacio:tipo==='avatar'?D.dibujo(k):D.retrato(tipo==='marco'?d.avatar:'',{marco:tipo==='marco'?k:'',fondo:tipo==='fondo'?k:''});
const nombre=(tipo,k)=>k===''?(tipo==='marco'?'Sin marco':'Sin fondo'):C.LIBRES.includes(k)?D.AVATAR[k][0]:C.TIENDA[k].nombre;
const puesto=(tipo,d)=>tipo==='avatar'?d.avatar:d.puesto?d.puesto[tipo]:'';
function pintaTienda(d){const foco=tienda.contains(document.activeElement)&&document.activeElement.dataset.k;tienda.textContent='';
 for(const[tipo,titulo]of TIPOS){const c=el('div','pf');c.append(el('h2','',titulo));const g=el('div','pf-cosas');
  const ks=Object.keys(C.TIENDA).filter(k=>C.TIENDA[k].tipo===tipo),mias=ks.filter(k=>de(d.compras,k)),libres=tipo==='avatar'?C.LIBRES:mias.length?['']:[];
  for(const k of[...libres,...ks]){const mio=!C.TIENDA[k]||de(d.compras,k),es=puesto(tipo,d)===k,q=C.TIENDA[k];
   const b=bot('',()=>mio?ponte(d,tipo,k):(pide=k,di(''),pintaTienda(d)),'pf-cosa'+(mio?' mia':''));b.dataset.k=tipo+k;b.innerHTML=muestra(tipo,k,d);b.append(el('span','',nombre(tipo,k)));
   const s=el('small');if(mio)s.textContent=es?'Puesto':'Usar';else{s.innerHTML=D.MONEDA;s.append(nf(q.precio));s.setAttribute('aria-label',cuanto(q.precio,'moneda','monedas'));}b.append(s);if(mio)b.setAttribute('aria-pressed',es);g.append(b);
   if(foco===b.dataset.k&&!pide)setTimeout(()=>b.focus({preventScroll:true}));}
  c.append(g);if(tipo==='avatar')c.prepend(el('p','','Con las monedas que ganas jugando. Es solo adorno para tu Perfil: no cambia ningún juego.'));tienda.append(c);}
 if(pide&&!de(d.compras,pide))tienda.append(confirma(d,pide));else pide=null;}
function confirma(d,k){const q=C.TIENDA[k],c=el('div','pf-pide'),falta=q.precio-d.monedas,f=el('div'),b=el('div','pf-bot');c.setAttribute('role','group');c.setAttribute('aria-label','Comprar '+q.nombre);c.innerHTML=muestra(q.tipo,k,d);
 const no=()=>{pide=null;pinta();const v=tienda.querySelector('[data-k="'+q.tipo+k+'"]');if(v)v.focus({preventScroll:true});};
 f.append(el('b','',q.nombre+', '+cuanto(q.precio,'moneda','monedas')),el('span','',falta>0?'Te '+(falta===1?'falta 1 moneda':'faltan '+cuanto(falta,'moneda','monedas'))+'.':'Te '+(d.monedas-q.precio===1?'quedará 1 moneda':'quedarán '+cuanto(d.monedas-q.precio,'moneda','monedas'))+'. No se puede devolver.'),b);
 if(falta<=0)b.append(bot('Comprar',()=>haz(async()=>{const r=await motor.compra(d.id,k);pide=null;pinta();if(!r.ok)return error(r);
  const l=(r.logros||[]).map(x=>C.LOGROS[x].nombre);di('Ya es tuyo: '+q.nombre+'. Tócalo para usarlo.'+(l.length?' Logro: '+l.join(', ')+'.':''));const v=tienda.querySelector('[data-k="'+q.tipo+k+'"]');if(v)v.focus({preventScroll:true});})));
 b.append(bot(falta>0?'Cerrar':'Ahora no',no,'b2'));c.append(f);setTimeout(()=>{const x=b.querySelector('button');if(x)x.focus({preventScroll:true});});return c;}
const ponte=(d,tipo,k)=>haz(async()=>{pide=null;const r=await motor.pone(d.id,tipo,k);pinta();if(!r.ok)error(r);});
return{pinta:(t,d)=>{if(t==='logros')pintaLogros(d);else if(t==='tienda')pintaTienda(d);},limpia:()=>{pide=null;}};
}};
})();
