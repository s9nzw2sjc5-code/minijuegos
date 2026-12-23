// Datos de la Granja: todo lo que se cultiva, pesca, recoge, cocina y construye
const EST=['Primavera','Verano','Otoño','Invierno'],DIAS=7;
const CUL={ // e estación, d días, s precio semilla, v venta, r días para volver a dar
 zanahoria:{n:'Zanahoria',e:0,d:2,s:5,v:13},lechuga:{n:'Lechuga',e:0,d:3,s:9,v:24},fresa:{n:'Fresa',e:0,d:4,s:26,v:22,r:2},
 tomate:{n:'Tomate',e:1,d:3,s:22,v:19,r:2},maiz:{n:'Maíz',e:1,d:3,s:14,v:34},sandia:{n:'Sandía',e:1,d:5,s:30,v:82},
 calabaza:{n:'Calabaza',e:2,d:5,s:34,v:92},uva:{n:'Uva',e:2,d:4,s:32,v:27,r:2},patata:{n:'Patata',e:2,d:2,s:9,v:20},
 col:{n:'Col',e:3,d:3,s:14,v:36},ajo:{n:'Ajo',e:3,d:2,s:9,v:21},puerro:{n:'Puerro',e:3,d:4,s:18,v:54}};
const PEZ={ // p peso al salir, m dificultad, z estanque o mar
 perca:{n:'Perca',v:15,p:30,m:.6,c:'#A9B86B',z:'granja'},carpa:{n:'Carpa',v:20,p:26,m:.7,c:'#C99A4B',z:'granja'},trucha:{n:'Trucha',v:32,p:18,m:.9,c:'#7FA86B',z:'granja',e:[0,2]},
 salmon:{n:'Salmón',v:55,p:10,m:1.15,c:'#F08A6B',z:'granja',e:[2,3]},pezluna:{n:'Pez luna',v:80,p:6,m:1.3,c:'#C9B8F5',z:'granja',noche:1},dorado:{n:'Pez dorado',v:140,p:3,m:1.55,c:'#FFC93A',z:'granja'},
 sardina:{n:'Sardina',v:18,p:30,m:.65,c:'#9FB6CF',z:'playa'},caballa:{n:'Caballa',v:28,p:24,m:.8,c:'#4F9FA8',z:'playa'},lubina:{n:'Lubina',v:42,p:16,m:1,c:'#6F86A8',z:'playa',e:[1,3]},
 pulpo:{n:'Pulpo',v:75,p:9,m:1.2,z:'playa'},atun:{n:'Atún',v:150,p:4,m:1.5,c:'#3F5F9F',z:'playa'}};
const OTR={flor:{n:'Flor silvestre',v:12,e:[0,1],z:'granja'},seta:{n:'Seta',v:18,e:[0,2,3],z:'bosque'},mora:{n:'Moras',v:16,e:[1,2],z:'bosque'},pina:{n:'Piña de pino',v:12,e:[2,3],z:'granja'},
 concha:{n:'Concha',v:12,z:'playa'},caracola:{n:'Caracola',v:26,z:'playa'},perla:{n:'Perla',v:120,z:'playa'},
 huevo:{n:'Huevo',v:22},leche:{n:'Leche',v:34},miel:{n:'Miel',v:40},
 cereza:{n:'Cerezas',v:20,a:0},melocoton:{n:'Melocotón',v:22,a:1},manzana:{n:'Manzana',v:22,a:2},naranja:{n:'Naranja',v:24,a:3},
 madera:{n:'Madera',v:4,mat:1},piedra:{n:'Piedra',v:4,mat:1},cuarzo:{n:'Cuarzo',v:40,mat:1},amatista:{n:'Amatista',v:95,mat:1},
 topacio:{n:'Topacio',v:65},ambar:{n:'Ámbar',v:55},fosil:{n:'Fósil',v:80},esmeralda:{n:'Esmeralda',v:140},lente:{n:'Cristal del faro',v:0,mat:1,hist:1}};
const FRUTA=['cereza','melocoton','manzana','naranja'];
const COC={ // i ingredientes, q quién enseña la receta y con cuántos corazones
 ensalada:{n:'Ensalada',i:{lechuga:1,zanahoria:2},c:'#6FBF4F',c2:'#FF8A2B'},gazpacho:{n:'Gazpacho',i:{tomate:3},c:'#E8513F',b:'cuenco'},asado:{n:'Maíz asado',i:{maiz:2},c:'#FFD23F',c2:'#E0A51E'},revuelto:{n:'Revuelto de setas',i:{seta:3},c:'#C99A5B',c2:'#E8C48C'},
 mermelada:{n:'Mermelada de fresa',i:{fresa:3},c:'#D9263A',b:'bote',q:['rosa',1]},tarta:{n:'Tarta de calabaza',i:{calabaza:1,huevo:1},c:'#E8923A',c2:'#FBE3C0',q:['rosa',3]},
 tortilla:{n:'Tortilla de patata',i:{patata:2,huevo:2},c:'#F5C542',c2:'#D99A2B',q:['tomas',1]},queso:{n:'Queso',i:{leche:2},c:'#FFE07A',c2:'#FFF0B5',q:['tomas',3]},
 macedonia:{n:'Macedonia',i:{mora:2,sandia:1},c:'#F2698A',b:'cuenco',q:['lola',1]},mosto:{n:'Mosto',i:{uva:3},c:'#7E3FA8',b:'vaso',q:['lola',3]},
 brasa:{n:'Sardinas a la brasa',i:{sardina:3},c:'#8FA3B8',c2:'#B9C8D8',q:['andres',1]},caldereta:{n:'Caldereta',i:{pulpo:1,caballa:1},c:'#D9663A',b:'cuenco',q:['andres',3]},
 infusion:{n:'Infusión de flores',i:{flor:2,miel:1},c:'#F0B53C',b:'vaso',q:['ines',1]},sopa:{n:'Sopa de invierno',i:{col:1,puerro:1,ajo:1},c:'#BFD98A',b:'cuenco',q:['ines',3]}};
const BASE={...CUL,...PEZ,...OTR};
for(const k in COC)COC[k].v=Math.round(Object.entries(COC[k].i).reduce((s,[i,n])=>s+BASE[i].v*n,0)*1.5/5)*5;
const ITEM={...BASE,...COC};
const MEJ=[
 {id:'huerto',n:'Más huerto',i:'zanahoria',t:['Seis bancales más'],c:[120,350,800],max:3},
 {id:'regadera',n:'Regadera grande',i:'lechuga',t:['Riega tres bancales de una vez','Riega nueve bancales de una vez'],c:[180,600],max:2},
 {id:'herram',n:'Hacha y pico buenos',i:'madera',t:['Sacas más madera y piedra, y más deprisa'],c:[350],max:1},
 {id:'farol',n:'Farol de cueva',i:'FAROL',t:['Luz para picar 15 rocas más al día','Luz para otras 15 rocas más'],c:[250,600],max:2},
 {id:'cana',n:'Caña mejor',i:'carpa',t:['Barra más larga y más peces raros'],c:[200,650],max:2},
 {id:'gallinas',n:'Gallina',i:'huevo',t:['Trae el gallinero y su primera gallina. Cada noche pone un huevo','Otra gallina: un huevo más al día'],c:[400,220,260,300],max:4},
 {id:'vaca',n:'Vaca',i:'leche',t:['Da leche cada mañana'],c:[900],max:1},
 {id:'colmena',n:'Colmena',i:'miel',t:['Miel todos los días, menos en invierno'],c:[600],max:1},
 {id:'frutales',n:'Árboles frutales',i:'manzana',t:['Los cuatro árboles de la granja dan fruta'],c:[700],max:1},
 {id:'aspersor',n:'Aspersores',i:'pezluna',t:['La huerta amanece regada todos los días'],c:[2200],max:1},
 {id:'semillero',n:'Semillero',i:'fresa',t:['Semillas de las cuatro estaciones todo el año'],c:[1500],max:1},
 {id:'perro',n:'Perro',i:'PERRO',t:['Te acompaña a todas partes. El nombre lo pones tú'],c:[300],max:1},
 {id:'gato',n:'Gato',i:'GATO',t:['Duerme la siesta donde le apetece'],c:[300],max:1},
 {id:'farolillos',n:'Farolillos',i:'FAROL',t:['Luces de noche en la granja'],c:[250],max:1}];
// Las cinco obras del valle: el gran objetivo. Se puede ir aportando poco a poco.
const OBR=[
 {id:'puente',n:'El puente',pide:{madera:12,piedra:6},din:0,da:'Podrás cruzar a la playa: peces de mar, conchas y otro vecino.',z:'pueblo'},
 {id:'fuente',n:'La fuente',pide:{piedra:20,concha:3},din:300,da:'Un deseo al día: la fuente te devuelve algo cada mañana.',z:'pueblo'},
 {id:'molino',n:'El molino',pide:{madera:30,piedra:20,maiz:6},din:800,da:'Tus cultivos se venderán un 15 % más caros.',z:'pueblo'},
 {id:'faro',n:'El faro',pide:{piedra:40,caracola:5,lente:1},din:1500,da:'Los peces raros se acercarán el doble.',z:'playa'},
 {id:'quiosco',n:'El quiosco de música',pide:{madera:60,cuarzo:3,tarta:1},din:3000,da:'La gran fiesta del valle.',z:'pueblo'}];
// Vecinos: am lo que adoran, gu lo que les gusta, don lo que ganas con cinco corazones
const VEC={
 rosa:{n:'Rosa',o:'panadera',z:'pueblo',am:['fresa','huevo','tarta','miel'],gu:['calabaza','leche','manzana','mora'],don:'Tus platos se venden un 15 % más caros',
  d:['Huele a pan recién hecho, ¿verdad? Es mi despertador.','Si traes platos cocinados, te los pago mejor que en el puesto.','Con huevos y calabaza hago maravillas.','Hoy se me han quemado dos bollos. No se lo digas a Tomás.','Tu huerta se ve desde mi ventana. Me alegra el desayuno.']},
 tomas:{n:'Tomás',o:'carpintero',z:'pueblo',am:['seta','tortilla','cuarzo','queso'],gu:['madera','patata','ajo','revuelto'],don:'Sacas una madera o una piedra más cada vez',
  d:['Ese puente lo arreglo en una tarde si me traes la madera.','En el bosque los árboles rebrotan enseguida. Tala sin pena.','Una silla coja no es un problema, es una mecedora con timidez.','Si golpeas rocas, a veces sale cuarzo.','El molino lo levantó mi abuelo. Me gustaría verlo girar.']},
 lola:{n:'Lola',o:'maestra',z:'pueblo',am:['flor','caracola','mosto','macedonia','fosil'],gu:['manzana','cereza','melocoton','naranja','concha','lechuga'],don:'Cada día aparece una cosa más por el campo',
  d:['Hoy hemos contado gallinas en clase. Nos han salido todas distintas.','¿Sabes que las flores silvestres solo salen en primavera y verano?','Estoy preparando una canción para el quiosco, por si algún día lo arreglamos.','Apunto en una libreta cada bicho que veo. Voy por el 214.','Una caracola en la mesa y ya parece verano.']},
 andres:{n:'Andrés',o:'pescador',z:'playa',am:['maiz','caldereta','asado','atun'],gu:['patata','sopa','pulpo','col','gazpacho'],don:'Barra de pesca más larga',
  d:['La prisa espanta a los peces. Y a mí también.','Suelta y pulsa a toquecitos: la barra se queda casi quieta.','De noche, en tu estanque, sale el pez luna. Yo lo he visto dos veces.','El faro lleva apagado desde que yo era un crío.','El atún tira como una mula. Ten paciencia.']},
 ines:{n:'Inés',o:'médica',z:'pueblo',am:['miel','naranja','ensalada','infusion'],gu:['zanahoria','puerro','tomate','uva','flor'],don:'A veces una planta te da el doble',
  d:['Aire fresco y las manos en la tierra: no receto nada mejor.','¿Has bebido agua hoy? Tus lechugas sí.','Hoy la consulta está vacía. Buena señal.','Una infusión, un banco y ningún plan. Eso es salud.','Me encanta que aquí nadie corra.']},
 martina:{n:'Martina',o:'cristalera',z:'playa',cap:5,am:['topacio','esmeralda','brasa','zanahoria'],gu:['cuarzo','ambar','sardina','mermelada','flor'],don:'Con ella el valle está completo',
  d:['¿Sigue goteando el grifo de la cocina? Hay que hablarle con cariño.','Tallar cristal es como pescar: si aprietas, lo pierdes.','Le he enseñado a Andrés a decir «gracias». Vamos por la «c».','Echaba de menos este ruido. El del mar no, el de mi hermano quejándose.','¿Has bajado ya al fondo de la cueva? Allí se oye el mar.']}};
const SALUDO=['¡Qué bien huele la primavera!','Con este calor, a la sombra.','Ya caen las hojas. Me encanta.','¡Brrr! Abrígate bien.'];
// Lo que regala cada vecino al subir de corazón (además de las recetas)
const REGALO={2:{din:80},4:{din:250}};
// Metas: una pequeña recompensa cada una
const suma=o=>Object.keys(o).reduce((s,k)=>s+(E.alb[k]||0),0),tipos=o=>Object.keys(o).filter(k=>E.alb[k]).length;
const METAS=[['Cosecha 10 cultivos',()=>suma(CUL),10,25],['Pesca 3 peces',()=>suma(PEZ),3,30],['Entrega un encargo',()=>E.enc,1,40],['Ten una gallina',()=>E.mej.gallinas||0,1,60],['Recoge 10 cosas del campo',()=>['flor','seta','pina','mora','concha','caracola','perla'].reduce((s,k)=>s+(E.alb[k]||0),0),10,80],
 ['Cosecha 100 cultivos',()=>suma(CUL),100,150],['Amplía el huerto al máximo',()=>E.mej.huerto||0,3,200],['Entrega 10 encargos',()=>E.enc,10,250],['Vive un año entero',()=>E.dia-1,28,300],['Pesca los 11 tipos de pez',()=>tipos(PEZ),11,500],['Cosecha los 12 cultivos',()=>tipos(CUL),12,500],['Completa el álbum',()=>tipos(ITEM),Object.keys(ITEM).length,2000],
 ['Consigue 20 de madera',()=>E.alb.madera||0,20,40],['Arregla el puente',()=>hecha('puente')?1:0,1,60],['Cocina un plato',()=>suma(COC),1,40],['Haz un amigo (2 corazones)',()=>Object.keys(VEC).filter(k=>cora(k)>=2).length,1,80],['Cocina las 14 recetas',()=>tipos(COC),14,600],['Cinco corazones con todos',()=>Object.keys(VEC).filter(k=>cora(k)>=5).length,5,1000],['Termina las cinco obras',()=>OBR.filter(o=>hecha(o.id)).length,5,1500]];
const cobrable=()=>METAS.some((m,i)=>!E.metas.includes(i)&&m[1]()>=m[2]);
