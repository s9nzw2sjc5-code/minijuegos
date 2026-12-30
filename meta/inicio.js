(()=>{
 const cards=[...document.querySelectorAll('.card')];
 const ids=cards.map(b=>b.dataset.g);
 const grupo=document.getElementById('grupo');
 const seguir=document.getElementById('seguir');
 const favorito=document.getElementById('favorito');
 const grupos={mundos:['aldea','granjita'],rutas:['caminos','lineas'],puzles:['hilos','atasco','colores','tuberias'],puntos:['2048','bloques','tetris']};
 const fav=new Set();
 let ultimo;
 try{
  ultimo=localStorage.getItem('mjUltimo');
  for(const id of JSON.parse(localStorage.getItem('mjFavoritos')||'[]'))if(ids.includes(id))fav.add(id);
 }catch{}
 function pintar(){
  const filtro=grupo.value;
  let n=0;
  for(const b of cards){
   const id=b.dataset.g;
   b.hidden=filtro==='fav'?!fav.has(id):!!filtro&&!grupos[filtro].includes(id);
   if(!b.hidden)n++;
   if(ultimo!==id)continue;
   const nombre=b.querySelector('.nm').textContent;
   seguir.hidden=favorito.hidden=false;
   seguir.textContent='Continuar · '+nombre;
   favorito.textContent=fav.has(id)?'★':'☆';
   favorito.setAttribute('aria-label',nombre+' en favoritos');
   favorito.setAttribute('aria-pressed',fav.has(id));
  }
  document.getElementById('sinFav').hidden=!!n;
 }
 grupo.onchange=pintar;
 seguir.onclick=()=>open(ultimo);
 favorito.onclick=()=>{
  if(fav.has(ultimo))fav.delete(ultimo);else fav.add(ultimo);
  memoriaJuego.set('mjFavoritos',JSON.stringify([...fav]));pintar();
 };
 for(const b of cards)b.addEventListener('click',()=>{
  ultimo=b.dataset.g;memoriaJuego.set('mjUltimo',ultimo);pintar();
 });
 pintar();
})();
