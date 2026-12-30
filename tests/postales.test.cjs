const test=require('node:test'),assert=require('node:assert/strict');
const {album,descubre}=require('../meta/postales.js'),C=require('../meta/copias.js');
const A=require('../meta/almacen.js'),M=require('../meta/motor.js');
function memoria(){
 const mapa=new Map(),escritas=[];
 return {mapa,escritas,getItem:k=>mapa.get(k)??null,setItem(k,v){mapa.set(k,v);escritas.push(k)}};
}
const partida=(modo,c)=>({v:1,modo,hi:{c},pl:Array(30).fill(null),ani:[],din:60});
test('Dos capítulos de modos distintos dan dos postales y ningún cambio de economía',()=>{
 const s=memoria(),[rel,valle]=album;
 for(const p of [rel,valle]){
  const t=JSON.stringify(partida(p.modo,1));
  s.mapa.set(p.clave,t);
  for(let i=0;i<10;i++)assert.equal(descubre(s,p),true);
  assert.equal(s.getItem(p.clave),t);
 }
 assert.deepEqual(s.escritas,[rel.id,valle.id]);
 const copia=C.leer(s),dest=memoria();
 C.guardar(dest,C.preparar(copia,dest));
 assert.equal(C.preparar(copia,dest).length,0);
 // Una copia de antes del capítulo no quita los sellos ya descubiertos.
 const viejo=memoria();
 viejo.mapa.set(rel.clave,JSON.stringify(partida('rel',0)));
 C.guardar(dest,C.preparar(C.leer(viejo),dest));
 dest.escritas.length=0;
 for(const p of album)assert.equal(descubre(dest,p),true);
 assert.deepEqual(dest.escritas,[]);
});
test('Sin premio por repetir acciones, cruzar modos o leer datos rotos o futuros',()=>{
 const s=memoria(),p=album[0];
 for(const g of [null,partida('valle',1),{...partida('rel',1),v:2},{...partida('rel',0),c:{coger:900}},...[-1,1.5,8,'1'].map(c=>partida('rel',c))]){
  s.mapa.set(p.clave,JSON.stringify(g));assert.equal(descubre(s,p),false);
 }
 s.mapa.set(p.clave,'{');assert.equal(descubre(s,p),false);
 assert.deepEqual(s.escritas,[]);
});
test('Editar conserva el avance posterior a abrir el formulario y detecta cambio de perfil',async()=>{
 const s=memoria(),m=M.crea({almacen:A.crea(()=>s)});
 const {id}=await m.creaPerfil('Sol','gato'),antes=m.estado().perfiles[0].datos;
 await m.registra(id,{id:'tub:1',tipo:'nivel',nivel:1,juego:'tuberias'});
 const previo=m.estado().perfiles[0].datos;
 assert.ok(previo.xp>0);
 assert.ok((await m.edita(id,' Luna ','rana',antes)).ok);
 assert.deepEqual(m.estado().perfiles[0].datos,{...previo,alias:'Luna',avatar:'rana'});
 const actual=m.estado().perfiles[0].datos;
 assert.equal((await m.edita(id,' ','gato',actual)).error,'alias');
 assert.equal((await m.edita(id,'Otro','buho',actual)).error,'no-es-tuyo');
 await m.creaPerfil('Nube','oso');
 assert.equal((await m.edita(id,'Otro','gato',actual)).error,'cambiado');
 assert.deepEqual(m.estado().perfiles[0].datos,actual);
});
