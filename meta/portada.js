// Progresión · portada: el botón, la pantalla de Perfil y el aviso de lo ganado. A los juegos solo los oye, por el puente.
// Si algo de aquí falla, el botón no aparece y la portada sigue como siempre.
(function(){
'use strict';
const X=window.MetaJuegos||{},R=X.reglas,A=X.almacen,caja=document.getElementById('perfil'),boton=document.getElementById('verPerfil');
if(!R||!A||!X.motor||!X.catalogo||!X.dibujos||!X.vitrina||!caja||!boton)return;
const motor=X.motor.crea({almacen:A.crea(()=>window.localStorage)});

const{AVATAR,MONEDA,dibujo,retrato}=X.dibujos;

// ---------- Pantalla ----------
caja.innerHTML='<button id="pf-volver" type="button">← Menú</button><div class="pf" id="pf-activo"></div>'
+'<div class="pf-pest" role="tablist" aria-label="Perfil"><button type="button" role="tab" id="pt-perfil" data-t="perfil" aria-controls="pf-t-perfil">Perfil</button><button type="button" role="tab" id="pt-logros" data-t="logros" aria-controls="pf-t-logros">Logros</button><button type="button" role="tab" id="pt-tienda" data-t="tienda" aria-controls="pf-t-tienda">Tienda</button></div>'
+'<div id="pf-t-logros" role="tabpanel" aria-labelledby="pt-logros" hidden></div><div id="pf-t-tienda" role="tabpanel" aria-labelledby="pt-tienda" hidden></div><div id="pf-t-perfil" role="tabpanel" aria-labelledby="pt-perfil">'
+'<div class="pf" id="pf-perfiles"><h2>Perfiles</h2><div class="pf-lista"></div><button type="button" id="pf-otro">Crear perfil</button></div>'
+'<form class="pf" id="pf-form" autocomplete="off" hidden><h2>Crear perfil</h2><label class="t" for="pf-alias">Nombre o mote</label><input id="pf-alias" maxlength="40" enterkeyhint="done" autocapitalize="words" spellcheck="false"><fieldset class="pf-avs"><legend>Dibujo</legend>'
+X.catalogo.LIBRES.map((a,i)=>'<label><input type="radio" name="av" value="'+a+'" aria-label="'+AVATAR[a][0]+'"'+(i?'':' checked')+'>'+dibujo(a)+'</label>').join('')
+'</fieldset><div class="pf-bot"><button type="submit">Crear</button><button type="button" class="b2" id="pf-no">Cancelar</button></div></form>'
+'<section class="pf" id="pf-postales" aria-label="Postales de Granjita"></section>'
+'<div class="pf" id="pf-copias"><h2>Copia de seguridad</h2><p>Guarda en un archivo los perfiles con su nivel y sus monedas. No incluye las partidas de los juegos.</p><div class="pf-bot"><button type="button" id="pf-guardar">Guardar copia</button><button type="button" class="b2" id="pf-abrir">Abrir una copia</button></div><input type="file" id="pf-archivo" accept=".json,application/json" hidden><div id="pf-vista"></div></div></div>'
+'<div id="pf-aviso" role="status"></div>';
const $=s=>caja.querySelector(s),nf=n=>n.toLocaleString('es-ES');
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const bot=(x,f,c)=>{const b=el('button',c,x);b.type='button';b.onclick=f;return b;};
const cuanto=(n,uno,varios)=>nf(n)+' '+(n===1?uno:varios);
const resumen=p=>'Nivel '+R.nivelDeXp(p.xp)+', '+cuanto(p.monedas,'moneda','monedas');
let reloj=0,ocupado=false,vista=null,pestana='perfil';
function di(t){clearTimeout(reloj);$('#pf-aviso').textContent=t;if(t)reloj=setTimeout(()=>{$('#pf-aviso').textContent='';},7000);}
const ERR={alias:'Escribe un nombre de 1 a 20 letras.',muchos:'Ya hay 8 perfiles, que es el máximo.',lleno:'No queda sitio en el navegador. No se ha guardado nada, y lo que tenías sigue igual.',bloqueado:'Este navegador no deja guardar datos. Puedes jugar igual.',cambiado:'Ese perfil ha cambiado mientras tanto. Míralo de nuevo antes de decidir.',grande:'Ese archivo es demasiado grande para ser una copia.','no-es-copia':'Ese archivo no es una copia de Minijuegos.',version:'Está hecho con otra versión de Minijuegos y aquí no se puede abrir.',danada:'La copia está dañada. No se ha guardado nada.',nada:'Todavía no hay ningún perfil que guardar.',existe:'Ese perfil ya existe.','sin-saldo':'No te llegan las monedas. No se ha cobrado nada.','no-es-tuyo':'Eso todavía no es de este perfil.'};
const error=r=>di(ERR[r.error]||(/bloqueado/.test(r.error)?ERR.bloqueado:/version/.test(r.error)?ERR.version:'No se ha podido guardar. Lo que tenías sigue igual.'));
// Un toque cada vez, y ningún fallo llega a la portada
async function haz(f){if(ocupado)return;ocupado=true;try{await f();}catch(_){di('No se ha podido hacer. Lo que tenías sigue igual.');}ocupado=false;}

function pinta(){
 const e=motor.estado(),activo=e.perfiles.find(p=>p.id===e.activo),d=activo&&activo.datos,a=$('#pf-activo');
 boton.innerHTML=d?retrato(d.avatar,d.puesto&&{fondo:d.puesto.fondo}):dibujo('gato')+'<span>Perfil</span>';boton.setAttribute('aria-label',d?'Perfil de '+d.alias:'Perfil');boton.hidden=false;
 const sub=document.querySelector('.sub');
 if(sub)sub.textContent=d?resumen(d):'Para desconectar un rato';
 if(caja.hidden)return;
 a.textContent='';const con=(...n)=>n.forEach(x=>a.append(x)),lista=e.lista;
 if(d){const v=R.avance(d.xp),q=el('div','pf-quien');q.innerHTML=retrato(d.avatar,d.puesto)+'<div><h2></h2><div class="pf-linea"><span></span><span class="pf-mon">'+MONEDA+'<span></span></span></div><div class="pf-barra" role="progressbar" aria-label="Experiencia" aria-valuemin="0" aria-valuemax="100"><i></i></div><small></small></div>';
  q.querySelector('h2').textContent=d.alias;q.querySelector('.pf-linea span').textContent='Nivel '+v.nivel;q.querySelector('.pf-mon span').textContent=cuanto(d.monedas,'moneda','monedas');const pc=Math.floor(v.parte*100);q.querySelector('.pf-barra').setAttribute('aria-valuenow',pc);q.querySelector('.pf-barra i').style.width=pc+'%';
  q.querySelector('small').textContent=v.pide?nf(v.lleva)+' de '+nf(v.pide)+' para el nivel '+(v.nivel+1):'Nivel máximo';
  const t=el('div','pf-datos'),n=Object.values(d.est.partidas);[[n.reduce((s,x)=>s+x,0),'Partidas'],[d.est.records,'Récords'],[n.length,'Juegos']].forEach(([x,y])=>{const c=el('div');c.append(el('b','',nf(x)),el('span','',y));t.append(c);});
  const pj=Object.keys(R.JUEGOS).filter(j=>d.est.partidas[j]).map(j=>R.JUEGOS[j].nombre+': '+cuanto(d.est.partidas[j],...(R.JUEGOS[j].tipo==='nivel'?['nivel','niveles']:['partida','partidas'])));
  con(q,t,el('p','',pj.length?pj.join(' · '):'De momento dan experiencia y monedas '+Object.values(R.JUEGOS).map(j=>j.nombre).join(' y ')+'.'));if(pestana==='perfil'){
   if(form.hidden)con(bot('Editar nombre y dibujo',()=>abreForm(true,d),'b2'));
   if(e.perfiles.length>1)con(el('p','','Las partidas y los récords son compartidos. El perfil activo al terminar recibe el progreso.'));
  }}
 else if(lista==='vacio'||lista==='ok'&&!activo)con(el('h2','','Crea tu perfil'),el('p','','Elige un nombre y un dibujo para guardar tus logros en este móvil. También puedes jugar sin perfil.'));
 else if(lista==='bloqueado')con(el('h2','','Aquí no se puede guardar'),el('p','',ERR.bloqueado));
 else if(lista==='version'||activo&&activo.estado==='version')con(el('h2','','Hace falta la última versión'),el('p','','Estos perfiles son de una versión más nueva. Cierra Minijuegos y vuelve a abrirlo con internet. No se ha tocado nada.'));
 else{const t=lista==='ilegible'?e.texto:activo.texto,b=el('div','pf-bot');con(el('h2','',lista==='ilegible'?'La lista de perfiles está dañada':'Este perfil está dañado'),el('p','','No se ha borrado nada y puedes seguir jugando. '+(lista==='ilegible'?'Puedes recuperar los perfiles que siguen guardados.':'Elige otro perfil o abre una copia de seguridad.')),b);
  if(lista==='ilegible')b.append(bot('Recuperar perfiles',()=>haz(async()=>{const r=await motor.repara(t);pinta();r.ok?di(r.cuantos?'Recuperados: '+cuanto(r.cuantos,'perfil','perfiles')+'.':'No quedaba ningún perfil que recuperar.'):error(r);})));
  b.append(bot('Guardar lo dañado en un archivo',()=>baja(t||'','minijuegos-datos-danados.txt','text/plain'),'b2'));}
 if(d&&e.global.estado==='ilegible'){const b=el('div','pf-bot');con(el('h2','','El registro de récords está dañado'),el('p','','Las partidas siguen premiando, pero los récords no, hasta repararlo. Se rehace con tus perfiles y el récord del juego.'),b);
  b.append(bot('Reparar',()=>haz(async()=>{const r=await motor.reparaGlobal(e.global.texto);pinta();r.ok?di('Registro reparado.'):error(r);})),bot('Guardar lo dañado en un archivo',()=>baja(e.global.texto||'','minijuegos-records-danados.txt','text/plain'),'b2'));}
 const l=$('.pf-lista'),foco=l.contains(document.activeElement);l.textContent='';
 e.perfiles.forEach(p=>{const b=bot('',()=>haz(async()=>{const r=await motor.elige(p.id);pinta();if(!r.ok)error(r);else di(p.datos?'Perfil: '+p.datos.alias:'');}),'b2');b.innerHTML=p.datos?retrato(p.datos.avatar,p.datos.puesto):dibujo('gato');const s=el('span','',p.datos?p.datos.alias:'Perfil dañado');b.append(s);if(p.datos)b.append(el('small','','Nivel '+R.nivelDeXp(p.datos.xp)));b.setAttribute('aria-pressed',p.id===e.activo);l.append(b);if(foco&&p.id===e.activo)b.focus();});
 const puede=lista==='vacio'||lista==='ok';if(!puede)$('#pf-form').hidden=true;$('#pf-perfiles').hidden=!puede;$('#pf-perfiles h2').hidden=l.hidden=e.perfiles.length<2;
 $('#pf-perfiles h2').textContent='Cambiar de perfil';
 $('#pf-otro').textContent=e.perfiles.length?'Añadir otro perfil':'Elegir nombre y dibujo';
 $('#pf-otro').className=e.perfiles.length?'b2':'';
 $('#pf-otro').hidden=!$('#pf-form').hidden||e.perfiles.length>=A.MAX.perfiles;$('#pf-copias').hidden=!puede;$('#pf-guardar').hidden=!e.perfiles.some(p=>p.datos);
 pintaTabs(d);
}

// ---------- Pestañas ----------
const TABS=['perfil','logros','tienda'],vitrina=X.vitrina.crea({motor,el,bot,nf,cuanto,di,error,haz,pinta:()=>pinta(),logros:$('#pf-t-logros'),tienda:$('#pf-t-tienda')});
function pintaTabs(d){if(!d)pestana='perfil';$('.pf-pest').hidden=!d;TABS.forEach(t=>{const b=$('#pt-'+t),si=t===pestana;b.setAttribute('aria-selected',si);b.tabIndex=si?0:-1;$('#pf-t-'+t).hidden=!si;});if(d)vitrina.pinta(pestana,d);}
const ve=t=>{pestana=t;vitrina.limpia();di('');pinta();};
TABS.forEach((t,i)=>{const b=$('#pt-'+t);b.onclick=()=>ve(t);b.onkeydown=e=>{const s={ArrowRight:1,ArrowLeft:-1}[e.key];if(!s)return;e.preventDefault();const q=TABS[(i+s+TABS.length)%TABS.length];ve(q);$('#pt-'+q).focus();};});

// ---------- Crear ----------
const form=$('#pf-form');
let edicion=null;
function abreForm(si,d=null){
 edicion=si?d:null;
 form.hidden=!si;
 if(si){
  form.reset();
  $('#pf-form h2').textContent=d?'Editar perfil':'Crear perfil';
  $('#pf-form button[type=submit]').textContent=d?'Guardar cambios':'Crear';
  if(d){
   $('#pf-alias').value=d.alias;
   // Un avatar de tienda se conserva aunque no esté entre los gratuitos.
   for(const radio of form.elements.av)radio.checked=radio.value===d.avatar;
  }
 }
 di('');pinta();
 if(si)$('#pf-alias').focus();else if(!$('#pf-otro').hidden)$('#pf-otro').focus();
}
$('#pf-otro').onclick=()=>abreForm(true);$('#pf-no').onclick=()=>abreForm(false);
form.onsubmit=ev=>{ev.preventDefault();haz(async()=>{
 const d=edicion,nombre=$('#pf-alias').value,av=form.elements.av.value;
 const r=d?await motor.edita(d.id,nombre,av||d.avatar,d):await motor.creaPerfil(nombre,av);
 if(!r.ok){error(r);if(r.error==='alias')$('#pf-alias').focus();return;}
 abreForm(false);scrollTo(0,0);di(d?'Perfil actualizado.':'Perfil creado.');
});};

// ---------- Copias ----------
function baja(t,nombre,tipo){const u=URL.createObjectURL(new Blob([t],{type:tipo})),a=el('a');a.href=u;a.download=nombre;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);}
$('#pf-guardar').onclick=()=>haz(async()=>{const r=motor.exporta();if(!r.ok)return error(r);const nombre='minijuegos-perfiles-'+X.motor.fecha(Date.now())+'.json',fuera=r.fuera?' Fuera de la copia: '+cuanto(r.fuera,'perfil dañado','perfiles dañados')+'.':'';
 // En el móvil, el menú de compartir deja elegir dónde guardarlo
 if(matchMedia('(pointer:coarse)').matches&&navigator.canShare){const f=new File([r.texto],nombre,{type:'application/json'});if(navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});di('Copia compartida.'+fuera);return;}catch(e){if(e.name==='AbortError')return;}}}
 baja(r.texto,nombre,'application/json');di('Copia preparada: '+cuanto(r.cuantos,'perfil','perfiles')+'.'+fuera);});
$('#pf-abrir').onclick=()=>$('#pf-archivo').click();
$('#pf-archivo').onchange=ev=>{const f=ev.target.files[0];if(!f)return;haz(async()=>{let t=null;if(f.size<=A.MAX.copia*4)t=await f.text();ev.target.value='';vista=t;di('');pintaVista(true);});};
function pintaVista(avisa){const z=$('#pf-vista');z.textContent='';if(vista===null){if(avisa)error({error:'grande'});return;}
 const q=motor.analiza(vista);if(!q.ok){vista=null;error(q);return;}
 q.perfiles.forEach(p=>{const c=el('div','pf-copia'),b=el('div','pf-bot'),mete=(modo,t)=>()=>haz(async()=>{const r=await motor.importa(p,modo);pinta();pintaVista();r.ok?di(t):error(r);});c.append(el('h3','',p.datos.alias));
  if(p.hay==='ok'&&p.igual&&p.enLista)c.append(el('p','',resumen(p.datos)+'. Ya lo tienes igual.'));
  else if(p.hay==='vacio'||p.igual){c.append(el('p','',resumen(p.datos)+'.'),b);b.append(bot('Añadir',mete(p.igual?'reemplazar':'anadir','Perfil añadido.')));}
  else{c.append(el('p','','En la copia: '+resumen(p.datos)+'. En este móvil: '+(p.actual?resumen(p.actual):p.hay==='version'?'uno de una versión más nueva':'está dañado')+'.'),b);
   const pide=()=>{di('');b.textContent='';b.append(bot('Sí, reemplazar',mete('reemplazar','Perfil reemplazado por el de la copia.'),'b3'),bot('No',normal,'b2'));b.previousSibling.textContent='Se perderá lo que tiene ahora este perfil en el móvil'+(p.actual?' ('+resumen(p.actual)+')':'')+'. ¿Lo reemplazas por el de la copia?';b.lastChild.focus();},normal=()=>pintaVista();
   b.append(bot('Guardar como otro perfil',mete('nuevo','Guardado como otro perfil.')));if(p.hay!=='version')b.append(bot('Reemplazar',pide,'b2'));}
  z.append(c);});
 z.append(el('p'));z.lastChild.append(bot('Cerrar la copia',()=>{vista=null;pintaVista();$('#pf-abrir').focus();},'b2'));}

// ---------- Entrar y salir (el gesto de volver también vale) ----------
function muestra(){caja.hidden=false;document.body.classList.add('en-perfil');pinta();scrollTo(0,0);$('#pf-volver').focus({preventScroll:true});}
function oculta(){edicion=null;caja.hidden=true;document.body.classList.remove('en-perfil');form.hidden=true;vista=null;pestana='perfil';vitrina.limpia();$('#pf-vista').textContent='';di('');pinta();scrollTo(0,0);boton.focus({preventScroll:true});}
const enPerfil=()=>!!(history.state&&history.state.perfil);
boton.onclick=()=>{if(!enPerfil())history.pushState({perfil:1},'');muestra();};
$('#pf-volver').onclick=()=>{if(enPerfil())history.back();else oculta();};
addEventListener('popstate',()=>{if(enPerfil())muestra();else if(!caja.hidden)oculta();});

// Otra pestaña ha guardado algo: se comprueba que no haya pisado lo nuestro y se repinta
addEventListener('storage',e=>{if(e.key===null||e.key===A.LISTA||e.key.startsWith(A.PERFIL))motor.revisa().catch(()=>{});});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)pinta();});
motor.alCambiar(pinta);
motor.prepara().catch(()=>{}); // antes de abrir ningún juego, anota el récord que ya hubiera

// Lo ganado sale un momento en la barra de arriba, fuera del juego
const premio=document.getElementById('premio');let relojPremio=0;
if(X.puente&&premio)X.puente.escucha({ventana:window,motor,marco:j=>{const f=document.getElementById('f-'+j);return f&&f.contentWindow;},cuenta:r=>{
 // El premio de los logros se suma al de la partida
 if(r.ok&&r.logros)for(const k of r.logros){r.xp+=X.catalogo.LOGROS[k].xp;r.monedas+=X.catalogo.LOGROS[k].monedas;}
 const t=!r.ok?(r.error==='lleno'?'No queda sitio para guardar lo ganado':''):r.xp||r.monedas?'+'+nf(r.xp)+' XP, +'+cuanto(r.monedas,'moneda','monedas')+(r.sube?'. ¡Nivel '+r.nivel+'!':''):'';
 const g=r.ok&&r.logros&&r.logros.length?r.logros.map(k=>X.catalogo.LOGROS[k]):[],tt=[t,g.length?(g.length>1?g.length+' logros nuevos':'Logro: '+g[0].nombre):''].filter(Boolean).join('. ');
 if(!tt)return;clearTimeout(relojPremio);premio.textContent=tt;relojPremio=setTimeout(()=>{premio.textContent='';},g.length?9000:6000);}});
if(enPerfil())muestra();else pinta();
})();
