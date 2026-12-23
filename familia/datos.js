'use strict';
/* Contenido de los juegos: fotos, nombres, refranes, canciones… Para añadir cosas, casi siempre basta con tocar este archivo. */
const I=(e,n,a)=>({e,n,a}); // foto (img/e.webp), nombre, nombre con artículo
const ANIMALES=[I('perro','Perro','un perro'),I('gato','Gato','un gato'),I('vaca','Vaca','una vaca'),I('caballo','Caballo','un caballo'),I('gallo','Gallo','un gallo'),I('cerdo','Cerdo','un cerdo'),I('oveja','Oveja','una oveja'),I('conejo','Conejo','un conejo'),I('pez','Pez','un pez'),I('pato','Pato','un pato'),I('cabra','Cabra','una cabra'),I('pajaro','Pájaro','un pájaro')];
const COCINA=[I('sarten','Sartén','una sartén'),I('cuchara','Cuchara','una cuchara'),I('cuchillo','Cuchillo','un cuchillo'),I('taza','Taza','una taza'),I('tetera','Tetera','una tetera'),I('plato','Plato','un plato'),I('vaso','Vaso','un vaso'),I('salero','Salero','un salero'),I('cazuela','Cazuela','una cazuela')];
const FRUTA=[I('manzana','Manzana','una manzana'),I('platano','Plátano','un plátano'),I('uvas','Uvas','unas uvas'),I('naranja','Naranja','una naranja'),I('limon','Limón','un limón'),I('fresa','Fresa','una fresa'),I('sandia','Sandía','una sandía'),I('pera','Pera','una pera'),I('melocoton','Melocotón','un melocotón'),I('cerezas','Cerezas','unas cerezas')];
const VERDURA=[I('tomate','Tomate','un tomate'),I('zanahoria','Zanahoria','una zanahoria'),I('maiz','Maíz','una mazorca de maíz'),I('patata','Patata','una patata'),I('cebolla','Cebolla','una cebolla'),I('brocoli','Brócoli','un brócoli'),I('pepino','Pepino','un pepino'),I('pimiento','Pimiento','un pimiento')];
const COMIDA=[I('pan','Pan','una barra de pan'),I('queso','Queso','un queso'),I('huevo','Huevo','un huevo')];
const ROPA=[I('camiseta','Camiseta','una camiseta'),I('pantalon','Pantalón','un pantalón'),I('calcetines','Calcetines','unos calcetines'),I('zapato','Zapato','un zapato'),I('abrigo','Abrigo','un abrigo'),I('gorra','Gorra','una gorra'),I('guantes','Guantes','unos guantes'),I('bufanda','Bufanda','una bufanda'),I('camisa','Camisa','una camisa')];
const HERRAM=[I('martillo','Martillo','un martillo'),I('destornillador','Destornillador','un destornillador'),I('llave','Llave','una llave'),I('tijeras','Tijeras','unas tijeras'),I('escoba','Escoba','una escoba'),I('serrucho','Serrucho','un serrucho')];
const COSAS=[I('coche','Coche','un coche'),I('bicicleta','Bicicleta','una bicicleta'),I('casa','Casa','una casa'),I('reloj','Reloj','un reloj'),I('radio','Radio','una radio'),I('paraguas','Paraguas','un paraguas'),I('arbol','Árbol','un árbol'),I('girasol','Girasol','un girasol'),I('rosa','Rosa','una rosa'),I('autobus','Autobús','un autobús'),I('telefono','Teléfono','un teléfono'),I('gafas','Gafas','unas gafas')];
const GRUPOS=[ANIMALES,COCINA,FRUTA,VERDURA,ROPA,HERRAM,COSAS];
const TODO=[...ANIMALES,...COCINA,...FRUTA,...VERDURA,...COMIDA,...ROPA,...HERRAM,...COSAS];
const deId=t=>t.split(' ').map(k=>TODO.find(x=>x.e===k));

/* Paso a paso. f = los tres pasos que se usan cuando es más fácil */
const P=(e,t,l)=>({e,t,l}); // l: pasos que valen en cualquier orden entre ellos
const SECUENCIAS=[
  {t:'Vestirse',e:'camisa',p:[P('pantalon','Ponerse el pantalón',1),P('calcetines','Ponerse los calcetines',1),P('zapato','Ponerse los zapatos'),P('abrigo','Ponerse el abrigo')],f:[1,2,3]},
  {t:'Un huevo frito',e:'p-freir',p:[P('huevo','Coger un huevo'),P('p-freir','Freírlo en la sartén'),P('p-plato','Ponerlo en el plato'),P('p-comer','Comérselo con pan')],f:[0,1,2]},
  {t:'Plantar una flor',e:'girasol',p:[P('p-semilla','Plantar la semilla'),P('p-regar','Regarla'),P('p-brote','Sale un brote'),P('girasol','Sale la flor')],f:[0,1,3]},
  {t:'Mandar una carta',e:'p-sobre',p:[P('p-escribir','Escribir la carta'),P('p-sobre','Meterla en el sobre'),P('p-buzon','Echarla al buzón'),P('p-recibir','Llega a su casa')],f:[0,1,2]},
  {t:'Lavarse los dientes',e:'p-cepillo',p:[P('p-cepillo','Coger el cepillo'),P('p-pasta','Poner la pasta'),P('p-dientes','Cepillarse'),P('p-enjuagar','Enjuagarse')],f:[0,1,2]},
  {t:'Un bocadillo de queso',e:'pan',p:[P('pan','Coger el pan'),P('cuchillo','Abrirlo con el cuchillo'),P('queso','Ponerle el queso'),P('plato','Servirlo en el plato')],f:[0,1,2]},
  {t:'Salir un día de lluvia',e:'paraguas',p:[P('abrigo','Ponerse el abrigo'),P('paraguas','Abrir el paraguas'),P('autobus','Subir al autobús'),P('casa','Llegar a casa')],f:[0,1,2]},
  {t:'Empezar el día',e:'reloj',p:[P('reloj','Suena el despertador'),P('camisa','Vestirse'),P('llave','Cerrar la puerta con llave'),P('coche','Irse en el coche')],f:[0,1,3]},
];
const T=l=>l.split(',').map(t=>({t}));
const ORDENES=[
  {t:'De pequeño a grande',p:[P('cerezas','Cerezas'),P('manzana','Manzana'),P('sandia','Sandía'),P('bicicleta','Bicicleta'),P('coche','Coche'),P('autobus','Autobús')]},
  {t:'De pequeño a grande',p:[P('huevo','Huevo'),P('conejo','Conejo'),P('oveja','Oveja'),P('caballo','Caballo'),P('autobus','Autobús')]},
  {t:'Los días de la semana',p:T('Lunes,Martes,Miércoles,Jueves,Viernes,Sábado,Domingo')},
  {t:'Los meses del año',p:T('Enero,Febrero,Marzo,Abril,Mayo,Junio,Julio,Agosto,Septiembre,Octubre,Noviembre,Diciembre')},
  {t:'Las edades de la vida',p:T('Bebé,Niño,Joven,Adulto,Abuelo')},
  {t:'Un día entero',p:T('Amanecer,Mañana,Mediodía,Tarde,Noche')},
  {t:'De menor a mayor',num:true},
];

/* Cada cosa a su sitio */
const C_ANI={t:'Animales',e:'perro',l:ANIMALES},C_FRU={t:'Fruta',e:'manzana',l:FRUTA},C_ROP={t:'Ropa',e:'camisa',l:ROPA},
  C_HER={t:'Herramientas',e:'martillo',l:deId('martillo destornillador serrucho')},C_COC={t:'Cocina',e:'plato',l:COCINA},C_VER={t:'Verdura',e:'zanahoria',l:VERDURA};
const CAJAS=[
  [C_FRU,C_ROP,C_ANI,C_HER,C_COC,C_VER],
  [C_COC,C_ANI,C_FRU,C_ROP,C_VER,C_HER],
  [C_ANI,C_VER,C_ROP,C_COC,C_HER,C_FRU],
];
const CAJAS_COLOR=[
  {t:'Rojo',c:'#E53935',l:deId('manzana fresa tomate rosa cerezas bufanda')},
  {t:'Amarillo',c:'#FDD835',l:deId('platano limon girasol maiz')},
  {t:'Verde',c:'#43A047',l:deId('brocoli pepino pera arbol pimiento')},
  {t:'Azul',c:'#1E63D6',l:deId('camiseta gorra pantalon paraguas')},
];
const PUZZLES='casa vaca girasol sandia coche gallo taza manzana pez arbol perro bicicleta gato caballo radio autobus oveja pajaro telefono reloj'.split(' ').map((k,i)=>[k,['#BFE3FF','#CFEFC4','#FFE2B8','#E5E1FF'][i%4],TODO.find(x=>x.e===k).a]);
const ESCENAS=[
  {f:'linear-gradient(#BFE3FF 0 30%,#A8DB8F 30%)',l:ANIMALES},
  {f:'linear-gradient(#FFF1D6 0 55%,#E9C9A0 55%)',l:[...COCINA,...COMIDA]},
  {f:'linear-gradient(#FFE7C2,#FFD59A)',l:[...FRUTA,...VERDURA]},
  {f:'linear-gradient(#E8E2F5,#D3CAEB)',l:ROPA},
  {f:'linear-gradient(#CDEBFF 0 45%,#C9C9C9 45%)',l:COSAS},
];

/* El intruso. no = fotos que podrían ser discutibles con ese grupo */
const FAMILIAS=[
  {q:'animales',l:ANIMALES,no:'',cerca:[...FRUTA,...VERDURA,...COMIDA]},
  {q:'frutas',l:FRUTA,no:'tomate pepino pimiento',cerca:VERDURA},
  {q:'cosas de cocina',l:COCINA,no:'pan queso huevo tijeras escoba manzana',cerca:HERRAM},
  {q:'ropa',l:ROPA,no:'gafas paraguas reloj',cerca:[...COSAS,...HERRAM]},
  {q:'verduras',l:VERDURA,no:'',cerca:FRUTA},
  {q:'herramientas',l:C_HER.l,no:'cuchillo tijeras llave escoba',cerca:COCINA},
];

/* Palabras por grupos */
const W=t=>t.split(',');
const MUJER=W('María,Carmen,Josefa,Isabel,Ana,Dolores,Pilar,Teresa,Rosa,Francisca,Antonia,Mercedes,Encarnación,Concepción,Manuela,Lucía,Elena,Juana,Rosario,Ángeles,Inmaculada,Margarita,Luisa,Amparo,Remedios,Consuelo,Esperanza,Emilia,Catalina,Julia,Marta,Cristina,Paula,Laura,Beatriz,Raquel,Silvia,Gloria,Matilde,Adela');
const HOMBRE=W('José,Antonio,Manuel,Francisco,Juan,Pedro,Miguel,Rafael,Luis,Ángel,Carlos,Javier,Fernando,Ramón,Vicente,Enrique,Joaquín,Andrés,Diego,Emilio,Salvador,Alfonso,Jesús,Pablo,Tomás,Ricardo,Julián,Agustín,Felipe,Sebastián,Eduardo,Alberto,Gonzalo,Ignacio,Nicolás,Mariano');
const PALABRAS={
  mujer:{q:'nombres de mujer',l:MUJER,cerca:['hombre']},
  hombre:{q:'nombres de hombre',l:HOMBRE,cerca:['mujer']},
  ciudad:{q:'ciudades de España',l:W('Granada,Málaga,Sevilla,Córdoba,Jaén,Almería,Cádiz,Huelva,Madrid,Barcelona,Valencia,Bilbao,Zaragoza,Murcia,Toledo,Salamanca,Burgos,Oviedo,Santander,Segovia,Badajoz,Cáceres,Alicante'),cerca:['mujer','hombre']},
  pueblo:{q:'pueblos de Granada',l:W('Motril,Guadix,Baza,Loja,Peligros,Maracena,Armilla,Santa Fe,Almuñécar,Salobreña,Órgiva,Lanjarón,Atarfe,Albolote,Monachil,La Zubia,Montefrío,Íllora'),cerca:['mujer','hombre']},
  flor:{q:'flores',l:W('Rosa,Clavel,Margarita,Geranio,Jazmín,Azucena,Tulipán,Girasol,Amapola,Violeta,Lirio,Hortensia'),cerca:['mueble','comida']},
  oficio:{q:'oficios',l:W('Panadero,Albañil,Carpintero,Médico,Maestro,Pescador,Cartero,Zapatero,Peluquero,Fontanero,Electricista,Camarero,Agricultor,Pastor,Herrero,Sastre'),cerca:['hombre','mueble']},
  comida:{q:'comidas',l:W('Paella,Tortilla,Gazpacho,Croquetas,Lentejas,Cocido,Potaje,Migas,Salmorejo,Puchero,Ensalada,Sopa'),cerca:['flor','mueble']},
  color:{q:'colores',l:W('Rojo,Azul,Verde,Amarillo,Blanco,Negro,Marrón,Gris,Morado'),cerca:['oficio','comida']},
  mueble:{q:'muebles',l:W('Mesa,Silla,Cama,Armario,Sofá,Mesilla,Estantería,Sillón,Cómoda'),cerca:['oficio','comida']},
};
const COSAS_TXT=W('Coche,Puerta,Lámpara,Cuchara,Ventana,Zapato,Reloj,Pelota,Martillo,Sartén,Almohada,Paraguas,Escalera,Botella,Tijeras,Toalla,Bicicleta,Tejado,Cuaderno,Maleta');

/* Refranes y canciones populares: principio | final */
const F=t=>t.trim().split('\n').map(l=>{const [a,b]=l.trim().split('|');return{a,b};});
const REFRANES=F(`
A quien madruga,|Dios le ayuda
Más vale pájaro en mano|que ciento volando
En casa del herrero,|cuchillo de palo
A caballo regalado|no le mires el diente
Perro ladrador,|poco mordedor
Dime con quién andas|y te diré quién eres
De tal palo,|tal astilla
Ojos que no ven,|corazón que no siente
Quien mucho abarca,|poco aprieta
No por mucho madrugar|amanece más temprano
Más vale tarde|que nunca
Cuando el río suena,|agua lleva
A buen entendedor,|pocas palabras bastan
Al mal tiempo,|buena cara
Quien a buen árbol se arrima,|buena sombra le cobija
Cría cuervos|y te sacarán los ojos
El que ríe el último,|ríe mejor
Camarón que se duerme|se lo lleva la corriente
No es oro|todo lo que reluce
Aunque la mona se vista de seda,|mona se queda
Barriga llena,|corazón contento
Agua que no has de beber,|déjala correr
Año de nieves,|año de bienes
En abril,|aguas mil
Hasta el cuarenta de mayo|no te quites el sayo
Cada oveja|con su pareja
Donde comen dos,|comen tres
El que no llora|no mama
Gato escaldado|del agua fría huye
Más sabe el diablo por viejo|que por diablo
Nunca es tarde|si la dicha es buena
Ande yo caliente|y ríase la gente
A lo hecho,|pecho
A falta de pan,|buenas son tortas
Contigo,|pan y cebolla
Del dicho al hecho|hay mucho trecho
Dios los cría|y ellos se juntan
El que avisa|no es traidor
La avaricia|rompe el saco
Quien tiene un amigo|tiene un tesoro
Quien canta,|sus males espanta
Zapatero,|a tus zapatos
Por la boca|muere el pez
No dejes para mañana|lo que puedas hacer hoy
Quien fue a Sevilla|perdió su silla
Una golondrina|no hace verano
A Dios rogando|y con el mazo dando
Haz bien|y no mires a quién`);
const CANCIONES=F(`
Campana sobre campana,|y sobre campana una
Pero mira cómo beben|los peces en el río
Hacia Belén va una burra,|rin, rin
Ya vienen los Reyes|por el arenal
Asturias,|patria querida
Ay, ay, ay, ay,|canta y no llores
Que llueva, que llueva,|la Virgen de la Cueva
Cinco lobitos|tiene la loba
El patio de mi casa|es particular
Al pasar la barca|me dijo el barquero
Estaba el señor don Gato|sentadito en su tejado
Tengo una muñeca|vestida de azul
Quisiera ser tan alta|como la luna
La Tarara, sí,|la Tarara, no
De los cuatro muleros|que van al campo
Un elefante se balanceaba|sobre la tela de una araña
Mambrú se fue a la guerra,|qué dolor, qué dolor, qué pena
Antón, Antón, Antón Pirulero,|cada cual que atienda su juego`);
const DIAS=W('lunes,martes,miércoles,jueves,viernes,sábado,domingo');
const MESES=W('enero,febrero,marzo,abril,mayo,junio,julio,agosto,septiembre,octubre,noviembre,diciembre');
const ESTACIONES=W('primavera,verano,otoño,invierno');
