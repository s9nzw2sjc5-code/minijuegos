// El segundo libro. Los índices de esta tabla no son niveles de LU.caps.
// Todas las elecciones se pueden volver a representar desde el Diario.
const VIAJES=(()=>{
'use strict';
const libros={
 isla:{
  voz:'lia',titulos:['La miga del mapa','El correo de los hornos','Una mesa para Remedios'],
  inicio:'En el reverso de la receta de Remedios hay un mapa. ¿Quién seguía haciendo pan al otro lado del pantano?',
  rutas:[['El puente viejo','Busca la marca del horno.','Espiga','Ancla','Un sello de panadero con las iniciales de dos familias.'],
         ['La senda inundada','Sigue lo que flota.','Yunque','Corcho','Una botella con una receta escrita a dos manos.']],
  trato:'Dos pueblos recuerdan el pan. ¿Qué saber compartimos a cambio de su ayuda?',
  socios:[['molino','Enseñar a cuidar la masa madre','El molino manda harina tostada y su vieja artesa.'],
          ['roble','Enseñar a cocer con brasas','Del bosque llegan palas de horno con nombres tallados.']],
  fiesta:'La primera hornada está lista. ¿Cómo repartimos el pan?',
  finales:[['Merienda en el puente','Cada familia parte su hogaza por la mitad. Al otro lado del puente alguien trae la mitad que falta.'],
           ['Ronda de madrugada','Las cestas aparecen en todas las puertas. En la última hay una nota para Lía. «Mañana amasamos nosotras».']],
  color:'#C56243'
 },
 rio:{
  voz:'jimena',titulos:['Huellas en el barro','La escuela de la corriente','El día de las dos orillas'],
  inicio:'Cosme dice que el puente ya no separa a nadie. Pero cada crecida se lleva el camino de la escuela.',
  rutas:[['Remontar el cauce','Busca la señal de la última crecida.','Nido seco','Rama con algas','Una vara con las alturas del río grabadas por generaciones.'],
         ['Seguir el canal','Busca dónde se calma el agua.','Remanso','Cascada','Un embarcadero pequeño con bancos para toda una clase.']],
  trato:'Los niños dibujan la corriente. ¿Con quién intercambian sus planos?',
  socios:[['pena','Mandar un plano de los vados','Peñalta talla escalones con marcas para medir el agua.'],
          ['puerto','Mandar la carta de remolinos','Puerto Salado enseña a tender una barca de cuerda.']],
  fiesta:'Hoy el río baja tranquilo. ¿Dónde inauguramos la escuela?',
  finales:[['Teatro en la ribera','Una orilla pregunta, la otra responde. Cosme se olvida de su frase y se la soplan desde la otra punta.'],
           ['Escuela flotante','La clase atraca por turnos en las dos orillas. Jimena apunta al río como primer alumno.']],
  color:'#287E90'
 },
 archi:{
  voz:'marina',titulos:['La octava luz','Señales en la niebla','La noche de los faroles'],
  inicio:'Siete islas y ocho luces. Quino asegura que la última se mueve cuando nadie mira.',
  rutas:[['Bordear el arrecife','Sigue la luz que devuelve el cielo.','Charca de marea','Roca negra','Un espejo de mareas que refleja hasta el último farol.'],
         ['Cruzar la bruma','Escucha qué suena al cabecear.','Vela plegada','Campanilla','Una boya de señales olvidada con la primera ruta de pesca.']],
  trato:'La flota necesita una señal que también se entienda con niebla.',
  socios:[['puerto','Compartir la ruta de las boyas','Los marineros contestan con un código de campanadas.'],
          ['roble','Compartir el dibujo de las luces','Los carpinteros envían persianas para emitir destellos.']],
  fiesta:'La octava luz ya tiene nombre. ¿Quién abre la velada?',
  finales:[['Desfile de barcas','Ocho luces dibujan un pez enorme. En la última barca Quino reparte sopa.'],
           ['Cena en los muelles','Cada mesa se enciende cuando llega una barca. La octava espera a quien vuelva tarde.']],
  color:'#475BA2'
 },
 sierra:{
  voz:'mila',titulos:['El eco que falta','El paso del burro','La verbena de las cumbres'],
  inicio:'Desde el deshielo, la campana recibe dos respuestas. Una viene del valle. ¿Y la otra?',
  rutas:[['Subir al collado','Sigue la pista del burro.','Huella de ave','Herradura','Una alforja con cartas que la nieve llevó hasta el collado.'],
         ['Entrar en la gruta','Busca la pared que devuelve el sonido.','Piedra lisa','Musgo','Un tubo de piedra por el que se oye hablar al valle.']],
  trato:'Leandro quiere que los mensajes crucen la sierra incluso con nieve.',
  socios:[['pena','Compartir el sendero protegido','Los canteros levantan hitos con una ranura para cartas.'],
          ['molino','Compartir la ruta del correo','Los molineros cosen sacas rojas que se ven desde lejos.']],
  fiesta:'Llega una carta del hermano de Leandro. ¿Cómo respondemos?',
  finales:[['Concierto de ecos','Mila toca tres notas. El valle añade una cuarta y el burro, la quinta.'],
           ['Correo de estrellas','Cada ventana enciende una luz al recibir su carta. El dibujo cruza la sierra entera.']],
  color:'#805497'
 },
 costa:{
  voz:'salma',titulos:['El mapa inventado','La tinta de la abuela','El atlas de los sueños'],
  inicio:'Mi abuela nunca estuvo aquí. Entonces, ¿por qué aparece su firma en un rincón de la playa?',
  rutas:[['Seguir la bajamar','Busca lo que deja el mar al retirarse.','Concha','Piña','Una concha grabada con el mismo trazo que la firma.'],
         ['Cruzar las dunas','Sigue la pista del agua dulce.','Salitre','Juncos','Una fuente a la sombra con dibujos de viajeros.']],
  trato:'Ramiro reconoce la letra de un viajero. ¿A quién mandamos un calco?',
  socios:[['puerto','Intercambiar cartas de navegación','Vuelve una carta de la abuela que viajó de barco en barco.'],
          ['pena','Intercambiar dibujos de la costa','Peñalta devuelve una losa con un paisaje contado de memoria.']],
  fiesta:'La abuela dibujaba lo que otros le contaban. Ahora nos toca a nosotros.',
  finales:[['Galería en la arena','La marea borra los dibujos al alba. Salma sonríe. Mañana habrá sitio para otra costa.'],
           ['Atlas de voces','Cada vecino describe un lugar que nunca ha visto. Ramiro dibuja una isla con forma de abuela.']],
  color:'#B45D76'
 }
};
const disponible=()=>E.m==='cap'&&(E.fin===1||E.fin===true)&&!E.ext&&!!libros[LU.k];
const valido=s=>s?.v===1&&s.lugar===LU.k&&Array.isArray(s.pasos)&&s.pasos.length<=3&&s.pasos.every(i=>i===0||i===1);
const antiguo=()=>LU.k==='isla'&&E.cap===6;
const boton=(a,t,b='',tipo='big')=>`<button class="${tipo}" data-a="${a}" data-b="${b}">${t}</button>`;
const retratos=new Map();
function mensaje(k,autor,t){
 if(!retratos.has(k)){
  const c=document.createElement('canvas');c.width=c.height=120;
  const g=c.getContext('2d');g.scale(1.2,1.2);retrato(g,k);
  retratos.set(k,c.toDataURL());
 }
 return `<div style="display:flex;align-items:center;gap:10px"><img src="${retratos.get(k)}" width="54" height="54" alt="">${nota('<b>'+autor+'</b> · '+t)}</div>`;
}
const nota=t=>`<p class="nota">${t}</p>`;
function enlace(){
 if(!disponible())return '';
 if(E.segunda===undefined)return boton('libro2','Continuar historia');
 if(!valido(E.segunda))return nota('Este viaje necesita otra versión. Se conserva tu partida.');
 const n=E.segunda.pasos.length;
 return boton('libro2',n===3?'Recordar la fiesta':('Segunda parte · '+(n+1)+'/3'));
}
function copiaPrevia(){
 if(LS.pendiente())throw Error();
 const datos={aldeaLugar:LU.k,aldeaModo:'cap'};
 for(const k of [clave('cap'),kAnt(),kCop()]){
  const t=localStorage.getItem(k);
  if(t!==null)datos[k]=t;
 }
 const original=datos[clave('cap')],g=JSON.parse(original);
 if(!g.fin||g.cap!==E.cap||g.isla!==E.isla||original!==ultimoGuardado)throw Error();
 datos[clave('cap')]=serie();
 const t=JSON.stringify({app:'minijuegos',tipo:'integral',v:1,datos});
 const a=document.createElement('a');
 a.download='aldea-'+LU.k+'-antes-'+Date.now()+'.json';
 a.href=URL.createObjectURL(new Blob([t],{type:'application/json'}));
 document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),60000);
 return original;
}
// Cambio único de la misma clave. Si falta espacio, no cambia el estado en memoria.
function escribe(extra,antes){
 const k=clave('cap');
 if(!antes||LS.pendiente()||localStorage.getItem(k)!==antes)throw Error();
 const siguiente=JSON.stringify({...JSON.parse(serie()),...extra});
 localStorage.setItem(k,siguiente);
 ultimoGuardado=siguiente;
 Object.assign(E,extra);
}
function abre(){
 if(!disponible())return;
 const pueblo=E,l=libros[LU.k];
 // Conserva el último instante jugado incluso si se cierra durante la descarga.
 if(!LS.pendiente()&&LS.get(clave('cap'))===ultimoGuardado)guarda();
 let copia=null,via=null,fallo='',editar=null,aliado=null;
 pinta.viaje=true;
 const mostrar=()=>{
  $('hl')._h=null;hoja('Segunda parte',pinta);
  const titulo=$('hh').firstChild;
  titulo.tabIndex=-1;titulo.focus({preventScroll:true});
 };
 function pinta(){
  if(E!==pueblo||!disponible())return cierra();
  const s=E.segunda;
  let html=fallo?nota('<strong role="alert">'+fallo+'</strong>'):'';
  if(s===undefined){
   html+=nota('<b>'+l.titulos[0]+'</b> · Tres capítulos opcionales. El tiempo se detiene al leer. Tu final y tu dificultad se mantienen. Puedes cambiar las decisiones después.')
    +boton('copia','Descargar copia de esta aldea')
    +nota('Comprueba que tienes el archivo antes de seguir. Puedes recuperarlo en Copias de seguridad de la portada.');
   if(copia){
    html+=boton('inicio','Ya tengo la copia · Empezar');
    if(antiguo())html+=nota('También puedes retomar los niveles 8 a 12 originales en vez de empezar el viaje. Se reactivarán los objetivos'+(dif().plazo?' y los plazos':'')+'.')+boton('original','Retomar el nivel 8 original','','sua');
   }
  }else if(valido(s)){
   const [r,a,f]=s.pasos,n=editar??s.pasos.length;
   const ruta=l.rutas[r],socio=l.socios[a],final=l.finales[f];
   const voz=QUIEN[l.voz],autor=E.mu.some(m=>m.n===voz)?'Del cuaderno de '+voz:voz;
   html+=mapa(l,s.pasos);
   if(n<3)html+=nota('<b>'+ (n+1)+' de 3 · '+l.titulos[n]+'</b>');
   if(n===0){
    html+=mensaje(l.voz,autor,l.inicio);
    if(via===null){
     html+=nota('Elige una ruta para la excursión. Nadie dejará su puesto.');
     l.rutas.forEach(([t],i)=>html+=boton('ruta',t,i));
    }else{
     const q=l.rutas[via];
     if(Te('brujula')||Te('estrella'))html+=nota('Tu '+(Te('brujula')?'brújula':'mapa de estrellas')+' señala la pista de '+((LU.id+via)%2?'abajo.':'arriba.'));
     html+=nota(q[0]+'. '+q[1])+boton('busca',q[2],0)+boton('busca',q[3],1)+boton('rutas','Ver las dos rutas','','sua');
    }
   }else if(n===1){
    html+=nota('<b>'+ruta[0]+'</b> · '+ruta[4])+nota(l.trato);
    if(aliado===null)l.socios.forEach(([k,t],i)=>{
     const amiga=E.merc?.al?.[k]?.c>=AMIGA;
     html+=boton('trato',ALD[k].n+(amiga?' · amiga':'')+' — '+t,i);
    });
    else{
     const k=l.socios[aliado][0],p=ALD[k];
     html+=nota('<b>'+p.n+'</b> · '+p.d+'. Nos mandan un dibujo de lo que producen. Reconoce su sello para cerrar el trato.');
     const materiales=[p.da[0],p.pide[0]];
     if(aliado!==r)materiales.reverse();
     for(const m of materiales)html+=boton('sello',`<img width="30" height="30" style="vertical-align:middle" alt="" src="${ico(m)}"> ${RN[m]}`,m);
     html+=boton('socios','Consultar la otra oferta','','sua');
    }
    html+=nota('Un intercambio de saberes. Tu almacén queda igual.');
   }else if(n===2){
    html+=nota(socio[2])+nota(l.fiesta);
    if(E.car&&Object.hasOwn(CAR,E.car))html+=nota('En tu '+CAR[E.car].n.toLowerCase()+' '+({bos:'se trenzan ramas para la entrada.',mar:'se izan velas de colores.',fer:'ya suenan los músicos.'})[E.car]);
    l.finales.forEach(([t],i)=>html+=boton('fiesta',t,i));
    html+=nota('El pueblo se engalana sin gastar provisiones.');
   }else{
    html+=mensaje(l.voz,final[0],final[1])+nota(ruta[4]+' '+socio[2])
      +nota('Fin del viaje · Puedes cambiar una elección sin perder las demás.');
    [ruta[0],ALD[socio[0]].n,final[0]].forEach((t,i)=>html+=boton('editar','Cambiar · '+t,i,'sua'));
   }
   if(antiguo()&&editar===null&&n===3){
    html+=nota('Puedes volver a los niveles originales. El segundo libro se conserva hasta que vuelvas a completar la historia.');
    html+=copia?boton('original','Ya tengo la copia · Retomar nivel 8'+(dif().plazo?' con plazos':''),'','sua'):boton('copia','Descargar copia antes del nivel 8','','sua');
   }
   if(editar!==null)html+=boton('cancelar','Conservar mi elección','','sua');
  }
  lista(html+boton('diario','Volver al Diario','','sua'),accion);
 }
 function accion(a,b){
  if(E!==pueblo||!disponible())return;
  fallo='';
  try{
   if(a==='diario')return diario();
   if(a==='copia')copia=copiaPrevia();
   if(a==='inicio'&&copia&&E.segunda===undefined){escribe({segunda:{v:1,lugar:LU.k,pasos:[]}},copia);copia=null}
   if(a==='original'&&antiguo()&&copia){
    escribe({cap:7,fin:0,capT:E.t,tar:0,hec:{}},copia);
    cierra();ui();return charla(LU.caps[7].i);
   }
   if(a==='editar'){copia=null;editar=+b;via=null;aliado=null}
   if(a==='cancelar')editar=null;
   if(a==='ruta')via=+b;
   if(a==='rutas')via=null;
   if(a==='trato')aliado=+b;
   if(a==='socios')aliado=null;
   if(['busca','sello','fiesta'].includes(a)){
    if(a==='sello'&&!ALD[l.socios[aliado][0]].da.includes(b)){
     fallo='Eso es lo que necesitan. Elige lo que ofrecen.';return mostrar();
    }
    const pasos=E.segunda.pasos.slice(),n=editar??pasos.length;
    if(a==='busca'&&+b!==((LU.id+via)%2)){
     fallo='Ahí no hay rastro. Mira la otra pista.';return mostrar();
    }
    pasos[n]=n===0?via:n===1?aliado:+b;
    escribe({segunda:{...E.segunda,pasos}},ultimoGuardado);
    editar=null;via=null;
   }
  }catch{fallo='No se ha podido guardar. Comprueba el espacio, los permisos y si tienes otra ventana abierta.'}
  mostrar();
 }
 mostrar();
}
// La ruta, el tejado de la aldea aliada y el tipo de fiesta cambian el recuerdo.
function mapa(l,[r,a,f]){
 const socio=a===undefined?null:ALD[l.socios[a][0]],x=r?210:90;
 const cielo=f===1?'#45497D':'#B3DFE4';
 return `<svg viewBox="0 0 300 96" width="100%" aria-hidden="true">
 <rect width="300" height="96" rx="14" fill="${cielo}"/>
 <circle cx="255" cy="22" r="13" fill="#FFE593"/>
 <path d="M0 54Q55 -8 121 54Q204 8 300 54V82Q300 96 286 96H14Q0 96 0 82Z" fill="#82AE77"/>
 <path d="M0 78Q104 43 154 75T300 68" stroke="#56A9BA" stroke-width="16" fill="none"/>
 <path d="M150 89Q${x} 73 ${x} 38" stroke="#FFE2A0" fill="none" stroke-width="6" stroke-dasharray="5 3"/>
 <path d="M${x} 48v-28" stroke="#603D30" stroke-width="3"/><path d="M${x} 20l22 7-22 8Z" fill="${l.color}"/>
 ${socio?`<rect x="133" y="38" width="34" height="24" rx="3" fill="#FFEDB8"/><path d="M124 40L150 19 176 40Z" fill="${socio.c}"/><path d="M145 62V47H155V62Z" fill="#805544"/>`:''}
 ${f===undefined?'':Array.from({length:9},(_,i)=>f?`<circle cx="${30+i*30}" cy="${11+i%3*5}" r="4" fill="#FFE8A2"/>`:`<path d="M${26+i*30} 9l6 11 6-11Z" fill="${i%2?l.color:'#FFE4A0'}"/>`).join('')}
 </svg>`;
}
function adorno(x,y){
 if(!disponible()||!valido(E.segunda)||E.segunda.pasos.length!==3)return;
 const [r,a,f]=E.segunda.pasos,l=libros[LU.k],color=ALD[l.socios[a][0]].c;
 ctx.save();ctx.translate(x,y-60);
 linea(ctx,[-32,0],[32,0],'#61492D',2);
 for(let i=-3;i<=3;i++){
  const t=i*10,c=i%2?color:l.color;
  if(f){elip(ctx,t,5,4,6,c);elip(ctx,t,5,2,3,'#FFF0A8')}
  else pol(ctx,[[t-4,0],[t+4,0],[t,10]],c);
 }
 const lado=r?32:-32;
 linea(ctx,[lado,2],[lado,-18],'#61492D',2);
 pol(ctx,[[lado,-18],[lado+(r?-14:14),-13],[lado,-9]],l.color);
 ctx.restore();
}
return {abre,enlace,adorno};
})();
