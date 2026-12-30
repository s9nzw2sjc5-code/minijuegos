// Cada ventana conserva sus escrituras pendientes si falla el almacenamiento.
window.memoriaJuego=(()=>{
 const pendientes=new Map();
 function aviso(){
  if(document.getElementById('fallo-memoria'))return;
  const b=document.createElement('button');
  b.id='fallo-memoria';
  b.style.cssText='position:fixed;bottom:5%;left:5%;width:90%;z-index:99999;background:#fff2c9;color:#512718;padding:12px;border-radius:12px;font: bold 16px system-ui';
  b.setAttribute('role','alert');
  b.textContent='Sin guardar. No cierres el juego. Libera espacio o permite almacenamiento y toca para reintentar.';
  b.onclick=()=>{
   try{
    localStorage.getItem('sonidoJuegos');
    for(const [k,v] of pendientes){localStorage.setItem(k,v);pendientes.delete(k)}
    b.remove();
   }catch{b.textContent='Aún sin guardar. Mantén abierto y toca para reintentar.'}
  };
  document.body.append(b);
 }
 function get(k){
  if(pendientes.has(k))return pendientes.get(k);
  try{return localStorage.getItem(k)}catch{aviso();return null}
 }
 function set(k,v){
  try{localStorage.setItem(k,v);pendientes.delete(k)}
  catch{pendientes.set(k,String(v));aviso()}
 }
 return {get,set,json(k){try{return JSON.parse(get(k))}catch{return null}},pendiente:()=>pendientes.size>0};
})();
