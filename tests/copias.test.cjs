const test=require('node:test'),assert=require('node:assert/strict');
const A=require('../meta/almacen.js'),C=require('../meta/copias.js');
function almacen(datos){
 return {getItem:k=>datos[k]??null,setItem:(k,v)=>datos[k]=v,removeItem:k=>delete datos[k]};
}
test('copia integral acotada y recuperación del perfil',()=>{
 const id='p123456789012',p=A.perfilNuevo(id,'Sol','rana',1);
 const datos={bsColores:'2',colStars1:'3',bsTetris:'220',aldeaCap_rio:'{"v":1,"gen":[],"arb":[]}',granjitaValle:'{"v":1,"pl":[],"ani":[]}',[A.LISTA]:JSON.stringify({v:1,ids:[id],activo:id}),[A.PERFIL+id]:JSON.stringify(p)};
 const c=C.leer(almacen({...datos,externo:'secreto'})),dest={},s=almacen(dest);
 assert(!c.includes('secreto'));C.guardar(s,C.preparar(c,s));assert.deepEqual(dest,datos);
 for(const d of [{externo:'a'},{save2048:'{}'},{saveTetris:'{"v":99}'},{bsTetris:'-1'}])
  assert.throws(()=>C.preparar(JSON.stringify({...JSON.parse(c),datos:d}),s));
 assert.throws(()=>C.preparar(c.replace('"v":1','"v":3'),s));
});
test('cuota a mitad de restauración revierte las escrituras',()=>{
 const datos={bsTetris:'10'},s=almacen(datos),set=s.setItem;
 s.setItem=(k,v)=>{if(k==='bs2048')throw Error('quota');set(k,v)};
 assert.throws(()=>C.guardar(s,C.preparar(C.leer(almacen({bsTetris:'8',bs2048:'45'})),s)));
 assert.deepEqual(datos,{bsTetris:'10'});
});
