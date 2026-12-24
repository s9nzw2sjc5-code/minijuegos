// Aldea · vecinos con nombre, capítulos y edificios
const QUIEN={brigida:'Brígida',tome:'Tomé',anselma:'Anselma',lia:'Lía',fermin:'Fermín'};
// q: coste · n: puestos de trabajo · cap: capítulo en que aparece (modo historia) · t: casillas de lado
const OBRA={
 cabana:{n:'Cabaña',d:'Casa para cuatro vecinos.',q:{mad:12},cap:0,t:2,p:0,tr:7},
 tala:{n:'Puesto de leñador',d:'Una caseta para una persona. Solo llega a los árboles de al lado.',q:{mad:8},cap:0,t:1,p:1,tr:4},
 recol:{n:'Puesto de recolector',d:'Una caseta para una persona. Solo llega a las matas de al lado, y en invierno no hay moras.',q:{mad:8},cap:0,t:1,p:1,tr:4},
 tala3:{n:'Caseta de leñadores',d:'El paso intermedio: para dos personas, llega el doble de lejos que el puesto y no pide piedra.',q:{mad:10},cap:1,t:2,l:[2,1],p:2,tr:6},
 recol3:{n:'Caseta de recolectores',d:'El paso intermedio: para dos personas y llega el doble de lejos que el puesto. En invierno no hay moras.',q:{mad:10},cap:1,t:2,l:[2,1],p:2,tr:6},
 tala2:{n:'Cabaña de leñadores',d:'Llega mucho más lejos y caben tres.',q:{mad:24,pie:8},cap:3,t:2,p:3,tr:11},
 recol2:{n:'Casa de recolectores',d:'Llega mucho más lejos y caben tres.',q:{mad:28},cap:2,t:2,p:3,tr:11},
 pesca:{n:'Puesto de pesca',d:'Una caseta para una persona, junto al agua. Pesca todo el año.',q:{mad:6},cap:1,t:1,p:1,tr:4},
 pesca2:{n:'Casa de pescadores',d:'Junto al agua, para tres personas.',q:{mad:22,pie:8},cap:3,t:2,p:3,tr:10},
 huerto3:{l:[2,2],n:'Huertecito',d:'Pequeño y barato: 4 parcelas para una persona. Cabe en cualquier hueco.',q:{mad:3},cap:2,t:3,p:1,tr:3},
 huerto2:{l:[6,3],n:'Campo grande',d:'18 parcelas para cuatro personas. Es el que más da, pero pide mucho terreno despejado.',req:['huerto'],q:{mad:18,pie:4},cap:3,t:3,p:4,tr:13},
 huerto4:{l:[4,2],n:'Huerta de regadío',d:'Con acequias: crece bastante más deprisa y cada parcela da 1 más. Necesita un pozo.',req:['pozo','huerto'],q:{mad:12,pie:12},cap:4,t:3,p:2,tr:10},
 huerto:{l:[4,2],n:'Campo de cultivo',d:'8 parcelas para dos personas. Tú eliges qué se siembra: trigo, patatas, remolacha o coles, que aguantan el invierno.',q:{mad:8},cap:2,t:3,p:2,tr:7},
 almacen:{l:[3,1],n:'Almacén',d:'Caben 80 más de cada cosa, y ahorra paseos.',q:{mad:18},cap:2,t:2,p:0,tr:8},
 cantera:{n:'Cantera',d:'Un puesto para una persona. Pica las rocas que tenga al lado.',q:{mad:8},cap:3,t:1,p:1,tr:4},
 horno:{n:'Horno de pan',d:'Con 2 de harina salen 5 panes.',req:['molino'],q:{mad:16,pie:12},cap:4,t:2,p:2,tr:10},
 vivero:{n:'Vivero de árboles',d:'Planta árboles nuevos alrededor.',q:{mad:10,pie:4},cap:3,t:1,p:1,tr:5},
 taberna:{n:'Bar',d:'Sirve zumo y alegra a doce vecinos. Sin zumo, la mitad de la mitad.',req:['serreria','lagar'],q:{mad:10,pie:14,tab:8},cap:5,t:2,p:1,tr:12},
 campana:{n:'Campanario',d:'Para la campana del pueblo viejo.',q:{mad:80,pie:80},cap:6,t:2,p:0,tr:90,uno:1},
 choza:{n:'Choza',d:'Techo para dos por muy poca madera. Se vive apretado, no caben niños y gasta tanta leña como una cabaña.',q:{mad:5},cap:0,t:1,p:0,tr:3},
 taller:{n:'Caseta de obras',d:'Quien trabaja aquí solo se dedica a construir, más deprisa que nadie, y a reparar lo que se estropea (1 de madera por arreglo).',q:{mad:6},cap:0,t:1,p:1,tr:4},
 cabana2:{n:'Casa grande',d:'Seis camas y buena chimenea: se vive mejor y gasta la misma leña que una cabaña.',req:['serreria'],q:{mad:10,pie:14,tab:10},cap:3,t:2,p:0,tr:13},
 gallinero:{l:[2,1],n:'Gallinero',d:'Con 1 de trigo, 3 huevos. También en invierno.',req:['huerto'],q:{mad:14},cap:2,t:2,p:1,tr:7},
 molino:{n:'Molino',d:'Muele el trigo: de 2 salen 3 de harina.',req:['huerto'],q:{mad:18,pie:8},cap:4,t:2,p:1,tr:12},
 cocina:{n:'Cocina común',d:'Con alguien en los fogones, la comida cunde una quinta parte más.',req:['horno'],q:{mad:18,pie:10},cap:3,t:2,p:1,tr:10},
 carbonera:{l:[2,1],n:'Carbonera',d:'Con alguien al cargo, las casas gastan un 40 % menos de leña.',q:{mad:14,pie:10},cap:3,t:2,p:1,tr:9},
 curas:{n:'Casa de curas',d:'Con alguien atendiendo, la gente se recupera el doble de rápido y la fiebre pega menos.',req:['serreria'],q:{mad:8,pie:8,tab:6},cap:4,t:2,p:1,tr:10},
 escuela:{l:[3,2],n:'Escuela',d:'Con alguien enseñando, los oficios se aprenden el doble de rápido y los peques están más contentos.',req:['serreria'],q:{mad:8,pie:10,tab:9},cap:4,t:2,p:1,tr:11},
 mercado:{l:[3,1],n:'Mercado',d:'Con alguien en el puesto, puedes hacer un trueque al día.',req:['serreria','almacen'],q:{mad:8,tab:8},cap:4,t:2,p:1,tr:9},
 serreria:{l:[3,2],n:'Serrería',d:'Con 3 de madera saca 2 tablas. Hacen falta para los edificios buenos.',req:['tala'],q:{mad:14,pie:6},cap:3,t:2,p:1,tr:8},
 lagar:{n:'Lagar',d:'Con 3 de moras hace 3 de zumo para los bares.',req:['recol'],q:{mad:12,pie:4},cap:4,t:2,p:1,tr:7},
 inver:{l:[4,2],n:'Invernadero',d:'Cualquier cultivo, todo el año y más deprisa. Ni la plaga entra.',req:['huerto','serreria'],q:{mad:10,pie:12,tab:14},cap:5,t:3,p:2,tr:14},
 azucarera:{n:'Fábrica de azúcar',d:'Con 3 de remolacha saca 3 de azúcar.',req:['huerto','serreria'],q:{mad:10,pie:12,tab:6},cap:5,t:2,p:1,tr:11},
 dulces:{n:'Tienda de caramelos',d:'Con 2 de azúcar y 1 de harina, 5 caramelos. A los peques les encantan, y sus familias lo notan.',req:['azucarera','molino'],q:{mad:6,pie:6,tab:10},cap:5,t:2,p:1,tr:10},
 pozo:{n:'Pozo',d:'Quien vive cerca está más contento y enferma menos.',q:{pie:10},cap:3,t:1,p:0,tr:5},
 espanta:{n:'Espantapájaros',d:'La plaga hace la mitad de daño al trigo.',q:{mad:5},cap:2,t:1,p:0,tr:2},
 gatera:{n:'Caseta del gato',d:'Los ratones se llevan mucho menos.',q:{mad:8},cap:3,t:1,p:0,tr:3},
 fuente:{n:'Fuente',d:'Un sitio donde pararse. Alegra a todo el pueblo.',req:['cantera'],q:{pie:26},cap:5,t:2,p:0,tr:12},
 flores:{n:'Flores',d:'Un poco de ánimo.',q:{mad:1},cap:2,t:1,p:0,tr:1.5,deco:1},
 banco:{n:'Banco',d:'Para sentarse a mirar el río.',q:{mad:3},cap:2,t:1,p:0,tr:2,deco:1},
 farol:{n:'Farol',d:'Alumbra de noche.',q:{mad:3,pie:1},cap:3,t:1,p:0,tr:2,deco:1}};
// Dificultad (modo historia). h: salud que quita cada comida perdida · f: cada noche de invierno sin calor
// l: leña por cabaña y día en invierno · cre: ritmo de trigo y árboles · mora: moras por mata · pasa: parte de moras y pescado que se estropea al día
const DIFI=[
 {n:'Tranquila',d:'Nadie se muere. Si lo pasan mal, trabajan peor y alguno se marcha.',h:0,f:0,l:0.4,cre:1,mora:3,pasa:0,com:2,cos:1,reb:6},
 {n:'Normal',d:'El hambre y el frío matan. Con el trabajo bien repartido, sale adelante.',h:24,f:30,l:0.4,cre:1,mora:3,pasa:0,com:2,cos:1.25,reb:8,des:40},
 {n:'Difícil',d:'Comen tres veces al día, la leña dura menos y la comida fresca se estropea.',h:32,f:48,l:0.6,cre:.7,mora:3,pasa:.1,com:3,cos:1.45,reb:8,des:32,hum:-3},
 // meta: cuánto se piden de más los capítulos · cos: coste y tiempo de obra · reb: días que tarda en rebrotar un tocón · hum: ánimo de partida · des: días que aguanta un edificio sin mantenimiento · anio: cuánto empeora cada invierno · ev: hay sucesos · todo: edificios abiertos desde el principio
 {n:'Veterana',d:'Todo abierto desde el primer día y sin tutorial. El río se agota, el bosque tarda muchísimo en rebrotar, cada invierno es peor que el anterior y hay tormentas, plagas y gente que pide asilo. Los capítulos piden más.',h:26,f:50,l:0.8,cre:0.85,mora:3,pasa:0.1,com:3,meta:1.3,anio:0.2,ev:1,todo:1,hum:-6,cos:1.5,reb:9,des:26},
 // cab: lo que cabe por almacén · pan: parte de pan y trigo que se estropea · plazo: días para cada capítulo · seg: días de respiro entre sucesos
 {n:'Leyenda',d:'Para quien ya se ha pasado Veterana. Cada capítulo tiene un plazo y, si se cumple, se va gente. Cabe menos, se estropea hasta el pan, los inviernos son brutales y las desgracias llegan seguidas, fiebre incluida.',h:28,f:55,l:0.95,cre:0.8,mora:2.4,pasa:0.1,com:3,meta:1.25,cos:1.45,reb:11,des:24,anio:0.3,ev:1,todo:1,cab:75,pan:.08,plazo:[6,20,18,32,20,26,28,24,28,30,26,32],seg:3,hum:-8}];
const SUCESO={tormenta:'Mañana, tormenta: nadie podrá pescar',plaga:'Mañana, plaga: siega lo que puedas',ratones:'Mañana, ratones: irán a la comida que más abunde',fiebre:'Mañana, fiebre: caerán antes los que duermen al raso'};
// Bloques de la lista de Construir
const GRUPO=[['Casas',['choza','cabana','cabana2','almacen']],['Comida',['recol','recol3','recol2','pesca','pesca2','huerto3','huerto','huerto2','huerto4','inver','gallinero','cocina']],['Pan: trigo → harina → pan',['molino','horno']],['Bares: moras → zumo → bar',['lagar','taberna']],['Dulces: remolacha → azúcar → caramelos',['azucarera','dulces']],['Materiales',['taller','tala','tala3','tala2','serreria','cantera','vivero','carbonera']],['Para la gente',['pozo','curas','escuela','mercado','gatera','espanta']],['Adornos',['flores','banco','farol','fuente','campana']]];
// Cada meta: [texto, clave que cuenta, cuántos]
const CAPS=[
 {t:'Tierra seca',m:[['Construye el puesto de leñador','ed_tala',1],['Levanta 2 cabañas','ed_cabana',2]],i:[['brigida','Fin del viaje. La barca no da para más, y nosotros tampoco.'],['tome','El pantano se tragó el pueblo entero, y aquí hay árboles, agua y nadie que mande. Yo digo que nos quedamos.'],['anselma','Quedarnos, sí. Pero bajo techo. Doña Remedios no ha cruzado medio río para dormir al raso.'],['lia','Doña Remedios es su masa madre. Va en un tarro. Le habla.']]},
 {t:'Algo que llevarse a la boca',m:[['Construye un recolector','ed_recol',1],['Reúne 30 de comida','com',30],['Sed 8 vecinos','gen',8]],i:[['fermin','Tenemos casa. Ahora fijaos en mi barriga: suena más que el río.'],['lia','He visto matas de moras detrás de esos árboles. Y peces. ¡Muchos peces!'],['brigida','Si hay cama y despensa, correrá la voz. No somos los únicos que perdieron el pueblo.']]},
 {t:'Doña Remedios tiene hambre',m:[['Prepara un campo de trigo','ed_huerto',1],['Siega 40 de trigo','pr_tri',40]],i:[['anselma','Noventa años tiene esta masa. La empezó mi abuela el día que discutió con mi abuelo, para no hablarle.'],['tome','¿Y qué necesita?'],['anselma','Harina cada semana. Y conversación, pero de eso me encargo yo.']]},
 {t:'El primer invierno',m:[['Guarda 40 de madera','mad',40],['Guarda 50 de comida','com',50],['Pasad un invierno en la isla','inv',1]],i:[['brigida','El viento ha cambiado. En invierno no hay moras ni trigo, solo coles, y cada casa quema leña a diario.'],['fermin','Yo antes picaba piedra. Si me montáis una cantera, me entretengo y no me quejo del frío.'],['lia','Fermín se queja del frío en agosto.']]},
 {t:'El primer pan',m:[['Construye el molino','ed_molino',1],['Construye el horno','ed_horno',1],['Hornea 60 panes','pr_pan',60]],i:[['anselma','Lo hemos pasado. Todos. Y Doña Remedios también, que la tuve bajo la manta.'],['tome','He soñado con el pan de la plaza. Tres noches seguidas.'],['anselma','Pues coge piedra y deja de soñar. Te dibujo el horno.']]},
 {t:'Lo que se tala, se planta',m:[['Construye un vivero','ed_vivero',1],['Planta 25 árboles','pr_arb',25],['Construye la serrería','ed_serreria',1],['Abre un bar','ed_taberna',1],['Sed 18 vecinos','gen',18]],i:[['lia','He dibujado el mapa otra vez, y donde antes puse bosque ahora hay tocones.'],['tome','…Eso es cosa mía.'],['brigida','Es cosa de todos. El valle también creía que tenía árboles para siempre. Aquí lo haremos mejor.']]},
 {t:'La campana',m:[['Construye el campanario','ed_campana',1],['Sed 26 vecinos','gen',26],['2 días seguidos con 65 % de ánimo','fe_65',2]],i:[['fermin','¡Venid! El pantano ha bajado con la sequía. Se ve el campanario del pueblo viejo asomando.'],['brigida','He ido en la barca. La campana sigue ahí, verde como una rana, pero suena.'],['anselma','Entonces ya sabemos qué falta aquí. Un sitio donde colgarla.']]},
 {t:'Tres barcas',m:[['Construye 2 casas grandes','ed_cabana2',2],['3 días sin nadie durmiendo al raso','te',3],['Sed 30 vecinos','gen',30]],i:[['lia','¡Suena! ¡Suena igual!'],['tome','No llores, Fermín.'],['fermin','Es el frío.'],['brigida','Mirad el río. Tres barcas. Han oído la campana y vienen hacia aquí.'],['anselma','Pues que alguien encienda el horno. Y que alguien haga camas, que esa gente no va a dormir en la orilla.']]},
 {t:'La calle de los bares',m:[['Ten 3 bares','ed_taberna',3],['Da una fiesta','pr_fie',1],['3 días seguidos con 80 % de ánimo','fe_80',3]],i:[['fermin','Una aldea con un solo bar es un campamento.'],['anselma','En el pueblo viejo había tres, y ninguno se hablaba con los otros dos.'],['fermin','¡Exacto! Había dónde elegir con quién enfadarse.'],['brigida','La gente está cansada. Quiero verla contenta de verdad, no un rato. Fermín, por una vez, tienes razón.']]},
 {t:'Los que vienen detrás',m:[['Abre la tienda de caramelos','ed_dulces',1],['Construye la escuela','ed_escuela',1],['Reparte 40 caramelos','pr_dul',40],['Que nazcan 5 peques','nac',5]],i:[['lia','He contado a los peques. Se aburren. Uno le ha puesto nombre a un cubo.'],['anselma','Con remolacha se saca azúcar. Con azúcar y harina, caramelos. Mi abuela los hacía de anís.'],['tome','¿Y para los mayores?'],['anselma','Para los mayores, trabajo.']]},
 {t:'Día de mercado',m:[['Monta el mercado','ed_mercado',1],['Haz 5 trueques','pr_tru',5],['Haz 120 de zumo en total','pr_zum',120],['Guarda 60 tablas','tab',60]],i:[['brigida','Ha pasado un barquero. Dice que río abajo se habla de nosotros.'],['tome','¿Bien o mal?'],['brigida','Dice que tenemos de todo. Vamos a hacer que sea verdad.']]},
 {t:'El pueblo nuevo',m:[['Construye la fuente','ed_fuente',1],['Pon 12 adornos','ado',12],['Sed 38 vecinos','gen',38],['4 días seguidos con 85 % de ánimo','fe_85',4]],i:[['lia','He terminado el mapa. Solo falta escribir el nombre arriba.'],['tome','Yo a esto ya no lo llamo isla.'],['fermin','Pues que esté bonito cuando le pongamos nombre. Con una fuente. Y flores. No me miréis así.']]}];
const FINAL=[['fermin','Entonces, ¿cómo se llama?'],['lia','He escrito tres nombres y los he tachado todos.'],['tome','El pueblo viejo se llamaba como el río. Este podría llamarse como quien lo levantó.'],['anselma','No vamos a llamar al pueblo Doña Remedios.'],['brigida','…'],['anselma','Bueno. Remedios a secas.'],['lia','Ya está escrito.']];
const DICHOS=['Qué bien huele la madera recién cortada.','Ayer vi una garza en la orilla.','Con caminos se llega antes a todo.','De noche, el río parece que habla.','He puesto nombre a tres árboles.','En el pueblo viejo no había estas vistas.','Doña Remedios me cae bien.','Se duerme de maravilla aquí.','¿Has visto el puente al atardecer?','Hoy ceno dos veces.'];
const DICE={hambre:'Tengo un hambre que no veo.',frio:'¿Queda algo de leña? Estoy tiritando.',casa:'Me gustaría dormir bajo techo.'};
const NOMB=['Marcial','Rufina','Teo','Olalla','Blas','Jacinta','Nuño','Elvira','Mateo','Casilda','Ciro','Remedios','Vito','Leonor','Isidro','Petra','Hugo','Amparo','Saúl','Tecla','Gaspar','Irene','Lino','Micaela','Bruno','Candela','Efrén','Noa','Matías','Rosaura','Simón','Violeta','Damián','Estrella','Félix'];
