// Aldea · vecinos con nombre, capítulos y edificios
const QUIEN={brigida:'Brígida',tome:'Tomé',anselma:'Anselma',lia:'Lía',fermin:'Fermín'};
// q: coste · n: puestos de trabajo · cap: capítulo en que aparece (modo historia) · t: casillas de lado
const OBRA={
 cabana:{n:'Cabaña',d:'Casa para cuatro vecinos.',q:{mad:12},cap:0,t:2,p:0,tr:7},
 tala:{n:'Puesto de leñador',d:'Pequeño: solo tala los árboles que tiene al lado. El primero es gratis.',q:{mad:8},cap:0,t:2,p:2,tr:6},
 recol:{n:'Puesto de recolector',d:'Pequeño: solo llega a las matas de al lado. En invierno no hay moras. El primero es gratis.',q:{mad:8},cap:0,t:2,p:2,tr:6},
 tala2:{n:'Cabaña de leñadores',d:'Llega casi el doble de lejos y caben tres.',q:{mad:24,pie:8},cap:3,t:2,p:3,tr:11},
 recol2:{n:'Casa de recolectores',d:'Llega el doble de lejos y caben tres.',q:{mad:28},cap:2,t:2,p:3,tr:11},
 pesca:{n:'Pescador',d:'Pesca todo el año. Tiene que estar junto al agua.',q:{mad:10},cap:1,t:2,p:2,tr:7},
 huerto:{n:'Campo de trigo',d:'Se siembra y se siega de primavera a otoño.',q:{mad:8},cap:2,t:3,p:2,tr:7},
 almacen:{n:'Almacén',d:'Caben 80 más de cada cosa, y ahorra paseos.',q:{mad:18},cap:2,t:2,p:0,tr:8},
 cantera:{n:'Cantera',d:'Pica las rocas que tenga al lado.',q:{mad:12},cap:3,t:2,p:2,tr:8},
 horno:{n:'Horno de pan',d:'Con 2 de trigo salen 4 panes.',q:{mad:16,pie:12},cap:4,t:2,p:2,tr:10},
 vivero:{n:'Vivero',d:'Planta árboles nuevos alrededor.',q:{mad:12,pie:4},cap:5,t:2,p:1,tr:7},
 taberna:{n:'Taberna',d:'Con alguien atendiendo, sube el ánimo de todos.',q:{mad:26,pie:16},cap:5,t:2,p:1,tr:12},
 campana:{n:'Campanario',d:'Para la campana del pueblo viejo.',q:{mad:80,pie:80},cap:6,t:2,p:0,tr:90,uno:1},
 flores:{n:'Flores',d:'Un poco de ánimo.',q:{mad:1},cap:2,t:1,p:0,tr:1.5,deco:1},
 banco:{n:'Banco',d:'Para sentarse a mirar el río.',q:{mad:3},cap:2,t:1,p:0,tr:2,deco:1},
 farol:{n:'Farol',d:'Alumbra de noche.',q:{mad:3,pie:1},cap:3,t:1,p:0,tr:2,deco:1}};
// Dificultad (modo historia). h: salud que quita cada comida perdida · f: cada noche de invierno sin calor
// l: leña por cabaña y día en invierno · cre: ritmo de trigo y árboles · mora: moras por mata · pasa: parte de moras y pescado que se estropea al día
const DIFI=[
 {n:'Tranquila',d:'Nadie se muere. Si lo pasan mal, trabajan peor y alguno se marcha.',h:0,f:0,l:.5,cre:1,mora:3,pasa:0,com:2},
 {n:'Normal',d:'El hambre y el frío matan. Con el trabajo bien repartido, sale adelante.',h:24,f:30,l:.5,cre:1,mora:3,pasa:0,com:2},
 {n:'Difícil',d:'Comen tres veces al día, la leña dura menos y la comida fresca se estropea.',h:32,f:48,l:1.25,cre:.7,mora:2,pasa:.16,com:3},
 // meta: cuánto se piden de más los capítulos · ret: árboles que brotan solos al día · anio: cuánto empeora cada invierno · ev: hay sucesos · todo: edificios abiertos desde el principio
 {n:'Veterana',d:'Todo abierto desde el primer día y sin tutorial. El río se agota, el bosque casi no rebrota, cada invierno es peor que el anterior y hay tormentas, plagas y gente que pide asilo. Los capítulos piden más.',h:34,f:50,l:1.5,cre:.7,mora:2,pasa:.15,com:3,meta:1.3,ret:2,anio:.3,ev:1,todo:1}];
const SUCESO={tormenta:'Mañana, tormenta: nadie podrá pescar',plaga:'Mañana, plaga: siega lo que puedas',ratones:'Mañana, ratones: irán a la comida que más abunde'};
// Cada meta: [texto, clave que cuenta, cuántos]
const CAPS=[
 {t:'Tierra seca',m:[['Construye el puesto de leñador','ed_tala',1],['Levanta 2 cabañas','ed_cabana',2]],i:[['brigida','Fin del viaje. La barca no da para más, y nosotros tampoco.'],['tome','El pantano se tragó el pueblo entero, y aquí hay árboles, agua y nadie que mande. Yo digo que nos quedamos.'],['anselma','Quedarnos, sí. Pero bajo techo. Doña Remedios no ha cruzado medio río para dormir al raso.'],['lia','Doña Remedios es su masa madre. Va en un tarro. Le habla.']]},
 {t:'Algo que llevarse a la boca',m:[['Construye un recolector','ed_recol',1],['Reúne 30 de comida','com',30],['Sed 8 vecinos','gen',8]],i:[['fermin','Tenemos casa. Ahora fijaos en mi barriga: suena más que el río.'],['lia','He visto matas de moras detrás de esos árboles. Y peces. ¡Muchos peces!'],['brigida','Si hay cama y despensa, correrá la voz. No somos los únicos que perdieron el pueblo.']]},
 {t:'Doña Remedios tiene hambre',m:[['Prepara un campo de trigo','ed_huerto',1],['Siega 40 de trigo','pr_tri',40]],i:[['anselma','Noventa años tiene esta masa. La empezó mi abuela el día que discutió con mi abuelo, para no hablarle.'],['tome','¿Y qué necesita?'],['anselma','Harina cada semana. Y conversación, pero de eso me encargo yo.']]},
 {t:'El primer invierno',m:[['Guarda 40 de madera','mad',40],['Guarda 50 de comida','com',50],['Pasad un invierno en la isla','inv',1]],i:[['brigida','El viento ha cambiado. En invierno no hay moras ni trigo, y cada casa quema leña a diario.'],['fermin','Yo antes picaba piedra. Si me montáis una cantera, me entretengo y no me quejo del frío.'],['lia','Fermín se queja del frío en agosto.']]},
 {t:'El primer pan',m:[['Construye el horno','ed_horno',1],['Hornea 60 panes','pr_pan',60]],i:[['anselma','Lo hemos pasado. Todos. Y Doña Remedios también, que la tuve bajo la manta.'],['tome','He soñado con el pan de la plaza. Tres noches seguidas.'],['anselma','Pues coge piedra y deja de soñar. Te dibujo el horno.']]},
 {t:'Lo que se tala, se planta',m:[['Construye un vivero','ed_vivero',1],['Planta 25 árboles','pr_arb',25],['Abre la taberna','ed_taberna',1],['Sed 20 vecinos','gen',20]],i:[['lia','He dibujado el mapa otra vez, y donde antes puse bosque ahora hay tocones.'],['tome','…Eso es cosa mía.'],['brigida','Es cosa de todos. El valle también creía que tenía árboles para siempre. Aquí lo haremos mejor.']]},
 {t:'La campana',m:[['Construye el campanario','ed_campana',1],['Sed 30 vecinos','gen',30]],i:[['fermin','¡Venid! El pantano ha bajado con la sequía. Se ve el campanario del pueblo viejo asomando.'],['brigida','He ido en la barca. La campana sigue ahí, verde como una rana, pero suena.'],['anselma','Entonces ya sabemos qué falta aquí. Un sitio donde colgarla.']]}];
const FINAL=[['lia','¡Suena! ¡Suena igual!'],['tome','No llores, Fermín.'],['fermin','Es el frío.'],['brigida','Mirad el río. Tres barcas. Han oído la campana y vienen hacia aquí.'],['anselma','Pues que alguien encienda el horno. Doña Remedios tiene visita.']];
const DICHOS=['Qué bien huele la madera recién cortada.','Ayer vi una garza en la orilla.','Con caminos se llega antes a todo.','De noche, el río parece que habla.','He puesto nombre a tres árboles.','En el pueblo viejo no había estas vistas.','Doña Remedios me cae bien.','Se duerme de maravilla aquí.','¿Has visto el puente al atardecer?','Hoy ceno dos veces.'];
const DICE={hambre:'Tengo un hambre que no veo.',frio:'¿Queda algo de leña? Estoy tiritando.',casa:'Me gustaría dormir bajo techo.'};
const NOMB=['Marcial','Rufina','Teo','Olalla','Blas','Jacinta','Nuño','Elvira','Mateo','Casilda','Ciro','Remedios','Vito','Leonor','Isidro','Petra','Hugo','Amparo','Saúl','Tecla','Gaspar','Irene','Lino','Micaela','Bruno','Candela','Efrén','Noa','Matías','Rosaura','Simón','Violeta','Damián','Estrella','Félix'];
