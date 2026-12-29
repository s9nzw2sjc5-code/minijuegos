// Aldea · vecinos con nombre, capítulos y edificios
const QUIEN={brigida:'Brígida',tome:'Tomé',anselma:'Anselma',lia:'Lía',fermin:'Fermín'};
// q: coste · n: puestos de trabajo · cap: capítulo en que aparece (modo historia) · t: casillas de lado
const OBRA={
 cabana:{n:'Cabaña',d:'4 camas.',q:{mad:12},cap:0,t:2,p:0,tr:7},
 tala:{n:'Puesto de leñador',d:'Tala los árboles de al lado.',q:{mad:8},cap:0,t:1,p:2,tr:4},
 recol:{n:'Puesto de recolector',d:'Recoge las moras de al lado.',q:{mad:8},cap:0,t:1,p:2,tr:4},
 tala3:{n:'Caseta de leñadores',d:'Llega el doble de lejos.',q:{mad:10},cap:1,t:2,l:[2,1],p:3,tr:6},
 recol3:{n:'Caseta de recolectores',d:'Llega el doble de lejos.',q:{mad:10},cap:1,t:2,l:[2,1],p:3,tr:6},
 tala2:{n:'Cabaña de leñadores',d:'Llega mucho más lejos.',q:{mad:24,pie:8},cap:3,t:2,p:4,tr:11},
 recol2:{n:'Casa de recolectores',d:'Llega mucho más lejos.',q:{mad:28},cap:2,t:2,p:4,tr:11},
 pesca:{n:'Puesto de pesca',d:'Junto al agua. Todo el año.',q:{mad:6},cap:1,t:1,p:2,tr:4},
 pesca2:{n:'Casa de pescadores',d:'Junto al agua. Todo el año.',q:{mad:22,pie:8},cap:3,t:2,p:4,tr:10},
 huerto3:{l:[2,2],n:'Huertecito',d:'4 parcelas. Cabe en cualquier hueco.',q:{mad:3},cap:2,t:3,p:2,tr:3},
 huerto2:{l:[6,3],n:'Campo grande',d:'18 parcelas. El que más da.',req:['huerto'],q:{mad:18,pie:4},cap:3,t:3,p:4,tr:13},
 huerto4:{l:[4,2],n:'Huerta de regadío',d:'Crece más deprisa y da más.',req:['pozo','huerto'],q:{mad:12,pie:12},cap:4,t:3,p:2,tr:10},
 huerto5:{l:[3,3],n:'Frutales',d:'Manzanas. Rebrotan solas, sin sembrar.',req:['huerto'],q:{mad:14},cap:3,t:3,p:2,tr:9},
 huerto6:{l:[4,2],n:'Viñedo',d:'Uvas para comer o para zumo.',req:['huerto'],q:{mad:16},cap:5,t:3,p:2,tr:9},
 huerto7:{l:[4,3],n:'Arrozal',d:'Junto al agua. Aguanta la sequía.',req:['huerto'],q:{mad:12},cap:4,t:3,p:2,tr:10},
 huerto:{l:[4,2],n:'Campo de cultivo',d:'8 parcelas. Tú eliges el cultivo.',q:{mad:8},cap:2,t:3,p:2,tr:7},
 almacen:{l:[3,1],n:'Almacén',d:'Caben 80 más de cada cosa.',q:{mad:18},cap:2,t:2,p:0,tr:8},
 cantera:{n:'Cantera',d:'Pica las rocas de al lado.',q:{mad:8},cap:3,t:1,p:3,tr:4},
 horno:{n:'Horno de pan',d:'2 de harina: 5 panes.',req:['molino'],q:{mad:16,pie:12},cap:4,t:2,p:3,tr:10},
 vivero:{n:'Vivero de árboles',d:'Planta por toda la isla, el doble de rápido que a mano.',q:{mad:10,pie:4},cap:3,t:1,p:2,tr:5},
 taberna:{n:'Bar',d:'Con zumo, alegra a 12 vecinos.',req:['serreria','lagar'],q:{mad:10,pie:14,tab:8},cap:5,t:2,p:1,tr:12},
 campana:{n:'Campanario',d:'Para la campana del pueblo viejo.',q:{mad:80,pie:80},cap:6,t:2,p:0,tr:90,uno:1},
 choza:{n:'Choza',d:'2 camas, sin niños.',q:{mad:5},cap:0,t:1,p:0,tr:3},
 taller:{n:'Caseta de obras',d:'Construye más deprisa y repara.',q:{mad:6},cap:0,t:1,p:3,tr:4},
 cabana2:{n:'Casa grande',d:'6 camas y más ánimo.',req:['serreria'],q:{mad:10,pie:14,tab:10},cap:3,t:2,p:0,tr:13},
 gallinero:{l:[2,1],n:'Gallinero',d:'1 de trigo: 3 huevos.',req:['huerto'],q:{mad:14},cap:2,t:2,p:2,tr:7},
 molino:{n:'Molino',d:'2 de trigo: 3 de harina.',req:['huerto'],q:{mad:18,pie:8},cap:4,t:2,p:2,tr:12},
 cocina:{n:'Cocina común',d:'La comida cunde un 20 % más.',req:['horno'],q:{mad:18,pie:10},cap:3,t:2,p:1,tr:10},
 carbonera:{l:[2,1],n:'Carbonera',d:'Las casas gastan un 40 % menos de leña.',q:{mad:14,pie:10},cap:3,t:2,p:1,tr:9},
 curas:{n:'Casa de curas',d:'La gente se cura antes.',req:['serreria'],q:{mad:8,pie:8,tab:6},cap:4,t:2,p:1,tr:10},
 cabana3:{n:'Casona de piedra',d:'8 camas. No arde.',req:['cantera','serreria'],q:{mad:16,pie:40,tab:16},cap:4,t:2,p:0,tr:20},
 cabana4:{l:[3,3],n:'Corrala',d:'12 camas y patio.',req:['serreria'],q:{mad:40,pie:40,tab:30},cap:5,t:2,p:0,tr:30},
 taberna2:{l:[3,2],n:'Mesón',d:'Con zumo, alegra a 24 vecinos.',req:['taberna'],q:{mad:20,pie:26,tab:20},cap:5,t:2,p:2,tr:20},
 taberna3:{n:'Chiringuito',d:'Un bar que cabe en la playa.',req:['taberna'],q:{mad:18,tab:10},cap:5,t:2,p:1,tr:9},
 agua:{n:'Casa del agua',d:'El fuego cerca se apaga el doble de rápido.',q:{mad:12,pie:10},cap:2,t:1,p:0,tr:7},
 torre:{n:'Torre de vigía',d:'Echa a los lobos que se acercan.',q:{mad:26,pie:12},cap:3,t:2,p:0,tr:12},
 hoguera:{n:'Hoguera',d:'Los lobos no se acercan a ella.',q:{mad:10,pie:4},cap:2,t:1,p:0,tr:3},
 lonja:{l:[3,2],n:'Lonja del puerto',d:'El barco pide menos y espera un día más.',req:['serreria'],q:{mad:24,pie:16,tab:12},cap:4,t:2,p:0,tr:15},
 teatro:{l:[3,2],n:'Teatro',d:'Alegra a todo el pueblo.',q:{mad:30,pie:30,tab:24},cap:0,pl:1,t:2,p:0,tr:24,uno:1},
 noria:{n:'Noria',d:'Los campos cercanos crecen un 30 % más.',q:{mad:40,pie:20,tab:16},cap:0,pl:2,t:2,p:0,tr:18},
 reloj:{n:'Torre del reloj',d:'Todos trabajan un 8 % más rápido.',q:{mad:24,pie:60,tab:20},cap:0,pl:3,t:2,p:0,tr:28,uno:1},
 tiovivo:{n:'Tiovivo',d:'Los peques, encantados.',q:{mad:40,pie:12,tab:30},cap:0,pl:4,t:2,p:0,tr:20,uno:1},
 jardin:{n:'Jardín',d:'Un poco de ánimo.',q:{mad:8,pie:4},cap:3,t:2,p:0,tr:5,deco:1},
 estatua:{n:'Estatua',d:'Un poco de ánimo.',req:['cantera'],q:{pie:18},cap:4,t:1,p:0,tr:6,deco:1},
 escuela:{l:[3,2],n:'Escuela',d:'Se aprende el doble de rápido.',req:['serreria'],q:{mad:8,pie:10,tab:9},cap:4,t:2,p:1,tr:11},
 mercado:{l:[3,1],n:'Mercado',d:'Cambia con las aldeas de cerca.',req:['serreria','almacen'],q:{mad:8,tab:8},cap:4,t:2,p:1,tr:9},
 serreria:{l:[3,2],n:'Serrería',d:'3 de madera: 2 tablas.',req:['tala'],q:{mad:14,pie:6},cap:3,t:2,p:3,tr:8},
 lagar:{n:'Lagar',d:'3 de moras: 3 de zumo.',req:['recol'],q:{mad:12,pie:4},cap:4,t:2,p:2,tr:7},
 inver2:{l:[2,2],n:'Invernadero pequeño',d:'Lo mismo, en 4 parcelas.',req:['huerto','serreria'],q:{mad:5,pie:6,tab:7},cap:5,t:3,p:2,tr:8},
 inver3:{l:[4,3],n:'Arrozal cubierto',d:'Arroz todo el año. Junto al agua.',req:['huerto','serreria'],q:{mad:14,pie:16,tab:20},cap:5,t:3,p:2,tr:10},
 inver:{l:[4,2],n:'Invernadero',d:'Cultivos todo el año, sin plagas.',req:['huerto','serreria'],q:{mad:10,pie:12,tab:14},cap:5,t:3,p:2,tr:14},
 azucarera:{n:'Fábrica de azúcar',d:'3 de remolacha: 3 de azúcar.',req:['huerto','serreria'],q:{mad:10,pie:12,tab:6},cap:5,t:2,p:2,tr:11},
 dulces:{n:'Tienda de caramelos',d:'2 de azúcar y 1 de harina: 5 caramelos.',req:['azucarera','molino'],q:{mad:6,pie:6,tab:10},cap:5,t:2,p:2,tr:10},
 pozo:{n:'Pozo',d:'Más ánimo y menos enfermos cerca.',q:{pie:10},cap:3,t:1,p:0,tr:5},
 espanta:{n:'Espantapájaros',d:'La plaga hace la mitad de daño.',q:{mad:5},cap:2,t:1,p:0,tr:2},
 gatera:{n:'Caseta del gato',d:'Los ratones se llevan menos.',q:{mad:8},cap:3,t:1,p:0,tr:3},
 fuente:{n:'Fuente',d:'Alegra a todo el pueblo.',req:['cantera'],q:{pie:26},cap:5,t:2,p:0,tr:12},
 flores:{n:'Flores',d:'Un poco de ánimo.',q:{mad:1},cap:2,t:1,p:0,tr:1.5,deco:1},
 banco:{n:'Banco',d:'Un poco de ánimo.',q:{mad:3},cap:2,t:1,p:0,tr:2,deco:1},
 farol:{n:'Farol',d:'Alumbra de noche.',q:{mad:3,pie:1},cap:3,t:1,p:0,tr:2,deco:1}};
// Dificultad (modo historia). h: salud que quita cada comida perdida · f: cada noche de invierno sin calor
// l: leña por cabaña y día en invierno · cre: ritmo de trigo y árboles · mora: moras por mata · pasa: parte de moras y pescado que se estropea al día
const DIFI=[
 {n:'Tranquila',d:'Nadie se muere.',h:0,f:0,l:0.4,cre:1,mora:3,pasa:0,com:2,cos:1,reb:6},
 {n:'Normal',d:'El hambre y el frío matan.',h:24,f:30,l:0.4,cre:1,mora:3,pasa:0,com:2,cos:1.25,reb:8,des:40},
 {n:'Difícil',d:'Plagas, tormentas y ratones, e inviernos cada vez más fríos. Los vecinos envejecen, comen más y la comida se estropea.',h:32,f:48,l:0.7,cre:.7,mora:3,pasa:.1,com:3,cos:1.45,reb:8,des:32,hum:-3,ev:1,vej:1,cad:4,anio:0.15},
 // meta: cuánto se piden de más los capítulos · cos: coste y tiempo de obra · reb: días que tarda en rebrotar un tocón · hum: ánimo de partida · des: días que aguanta un edificio sin mantenimiento · anio: cuánto empeora cada invierno · ev: hay sucesos · cad: días entre sucesos · vej: los vecinos envejecen · todo: edificios abiertos desde el principio
 {n:'Veterana',d:'Todo abierto desde el principio. Desgracias, inviernos cada vez peores y niveles más exigentes.',h:26,f:50,l:0.8,cre:0.85,mora:3,pasa:0.1,com:3,meta:1.3,anio:0.2,ev:1,vej:1,todo:1,hum:-6,cos:1.5,reb:9,des:26},
 // cab: lo que cabe por almacén · pan: parte de pan y trigo que se estropea · plazo: días para cada capítulo · seg: días de respiro entre sucesos
 {n:'Leyenda',d:'La más dura. Cada nivel tiene un plazo. En la isla, si pierdes cinco en un nivel, el pueblo se rinde.',h:29,f:57,l:1,cre:0.66,mora:2.2,pasa:0.12,com:3,meta:1.25,cos:1.5,reb:11,des:22,anio:0.3,ev:1,vej:1,todo:1,cab:75,pan:.08,plazo:[6,20,18,32,23,30,42,24,34,42,32,32],seg:3,hum:-8,tod:1.25,todh:10}];
const SUCESO={tormenta:'Mañana, tormenta: nadie podrá pescar',plaga:'Mañana, plaga: siega lo que puedas',ratones:'Mañana, ratones: irán a la comida que más abunde',fiebre:'Mañana, fiebre: caerán antes los que duermen al raso'};
// Bloques de la lista de Construir
const GRUPO=[['Casas',['choza','cabana','cabana2','almacen']],['Comida',['recol','recol3','recol2','pesca','pesca2','huerto3','huerto','huerto2','huerto4','huerto5','huerto6','huerto7','inver2','inver','inver3','gallinero','cocina']],['Pan: trigo → harina → pan',['molino','horno']],['Bares: moras → zumo → bar',['lagar','taberna']],['Dulces: remolacha → azúcar → caramelos',['azucarera','dulces']],['Materiales',['taller','tala','tala3','tala2','serreria','cantera','vivero','carbonera']],['Para la gente',['pozo','curas','escuela','mercado','gatera','espanta']],['Adornos',['flores','banco','farol','fuente','campana']]];
// Cada meta: [texto, clave que cuenta, cuántos]
const CAPS=[
 {t:'Tierra seca',m:[['Construye el puesto de leñador','ed_tala',1],['Levanta 2 cabañas','ed_cabana',2]],i:[['tome','El pantano se tragó el pueblo. Aquí hay árboles y agua: nos quedamos.'],['anselma','Pero bajo techo. Doña Remedios no duerme al raso.']]},
 {t:'Algo que llevarse a la boca',m:[['Construye un recolector','ed_recol',1],['Reúne 30 de comida','com',30],['Sed 8 vecinos','gen',8]],i:[['fermin','Tenemos casa. Ahora, mi barriga.'],['lia','¡He visto moras! ¡Y peces!']]},
 {t:'Doña Remedios tiene hambre',m:[['Prepara un campo de trigo','ed_huerto',1],['Siega 40 de trigo','pr_tri',40]],i:[['lia','Doña Remedios es su masa madre. Va en un tarro.'],['anselma','Y tiene hambre. Traedme trigo.']]},
 {t:'El primer invierno',m:[['Guarda 40 de madera','mad',40],['Guarda 50 de comida','com',50],['Pasad un invierno en la isla','inv',1]],i:[['brigida','Viene el invierno: sin moras ni trigo, y con mucha leña que quemar.'],['lia','Fermín se queja del frío en agosto.']]},
 {t:'El primer pan',m:[['Construye el molino','ed_molino',1],['Construye el horno','ed_horno',1],['Hornea 60 panes','pr_pan',60]],i:[['tome','He soñado con el pan de la plaza.'],['anselma','Pues coge piedra. Te dibujo el horno.']]},
 {t:'Lo que se tala, se planta',m:[['Construye un vivero','ed_vivero',1],['Planta 25 árboles','pr_arb',25],['Construye la serrería','ed_serreria',1],['Abre un bar','ed_taberna',1],['Sed 18 vecinos','gen',18]],i:[['lia','Donde antes dibujé bosque, ahora hay tocones.'],['tome','…Eso es cosa mía.']]},
 {t:'La campana',m:[['Construye el campanario','ed_campana',1],['Sed 26 vecinos','gen',26],['2 días seguidos con 65 % de ánimo','fe_65',2]],i:[['fermin','¡El pantano ha bajado! Se ve el campanario del pueblo viejo.'],['anselma','La campana aún suena. Falta dónde colgarla.']]},
 {t:'Tres barcas',m:[['Construye 2 casas grandes','ed_cabana2',2],['3 días sin nadie durmiendo al raso','te',3],['Sed 30 vecinos','gen',30]],i:[['brigida','Tres barcas. Han oído la campana.'],['anselma','Pues que alguien haga camas.']]},
 {t:'La calle de los bares',m:[['Ten 3 bares','ed_taberna',3],['Da una fiesta','pr_fie',1],['3 días seguidos con 80 % de ánimo','fe_80',3]],i:[['fermin','Una aldea con un solo bar es un campamento.'],['brigida','Por una vez, Fermín, tienes razón.']]},
 {t:'Los que vienen detrás',m:[['Abre la tienda de caramelos','ed_dulces',1],['Construye la escuela','ed_escuela',1],['Reparte 40 caramelos','pr_dul',40],['Que nazcan 5 peques','nac',5]],i:[['lia','Los peques se aburren. Uno le ha puesto nombre a un cubo.'],['anselma','Eso se arregla con caramelos.']]},
 {t:'Día de mercado',m:[['Monta el mercado','ed_mercado',1],['Haz 5 trueques','pr_tru',5],['Haz 120 de zumo en total','pr_zum',120],['Guarda 60 tablas','tab',60]],i:[['brigida','Río abajo dicen que aquí tenemos de todo.'],['tome','Pues habrá que tenerlo.']]},
 {t:'El pueblo nuevo',m:[['Construye la fuente','ed_fuente',1],['Pon 12 adornos','ado',12],['Sed 38 vecinos','gen',38],['4 días seguidos con 85 % de ánimo','fe_85',4]],i:[['lia','El mapa está. Solo falta el nombre.'],['fermin','Pues que esté bonito. Con flores. No me miréis así.']]}];
const FINAL=[['lia','He escrito tres nombres y los he tachado todos.'],['anselma','Remedios. A secas.'],['lia','Ya está escrito.']];
const DICHOS=['Qué bien huele la madera recién cortada.','Ayer vi una garza en la orilla.','Con caminos se llega antes a todo.','De noche, el río parece que habla.','He puesto nombre a tres árboles.','En el pueblo viejo no había estas vistas.','Doña Remedios me cae bien.','Se duerme de maravilla aquí.','¿Has visto el puente al atardecer?','Hoy ceno dos veces.'];
const DICE={hambre:'Tengo un hambre que no veo.',frio:'¿Queda algo de leña? Estoy tiritando.',casa:'Me gustaría dormir bajo techo.'};
const NOMB=['Aitana','Bruno','Candela','Dario','Emilia','Fermín','Gala','Héctor','Iria','Jonás','Lola','Mauro','Noa','Óscar','Paz','Roque','Sira','Tadeo','Uxía','Víctor','Zoe','Abel','Berta','Curro','Dora','Elías','Flora','Gil','Irene','Joel','Lara','Milo','Marcial','Rufina','Teo','Olalla','Blas','Jacinta','Nuño','Elvira','Mateo','Casilda','Ciro','Remedios','Vito','Leonor','Isidro','Petra','Hugo','Amparo','Saúl','Tecla','Gaspar','Irene','Lino','Micaela','Bruno','Candela','Efrén','Noa','Matías','Rosaura','Simón','Violeta','Damián','Estrella','Félix','Abel','Begoña','Cosme','Dalia','Emilio','Fermín','Gala','Horacio','Inés','Julián','Lola','Marcelo','Nerea','Óscar','Paloma','Quique','Rocío','Santos','Trini','Ubaldo','Valeria','Yago','Zulema','Adela','Bernardo','Celia','Dimas','Eulalia','Fabián','Greta'];
