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
  // solo de difícil alto en adelante
  {t:'De mayor a menor',num:true,baja:true,exp:true},
  {t:'Por orden alfabético',abc:true,exp:true},
  {t:'Los meses, del último al primero',exp:true,p:T('Diciembre,Noviembre,Octubre,Septiembre,Agosto,Julio,Junio,Mayo,Abril,Marzo,Febrero,Enero')},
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
/* Puzzles: paisajes (img/pa-*.webp, cuadradas). Los autores están en CREDITOS.md */
const PUZZLES=Object.entries({alhambra:'la Alhambra, con Sierra Nevada detrás',comares:'la Alhambra, en Granada',mirador:'la Alhambra, vista desde San Nicolás',
  cascada:'una cascada en la montaña',montanas:'un río entre montañas',tranvias:'el tranvía de Lisboa',calle:'una calle empedrada',acantilado:'un pueblo sobre el mar',otono:'un parque en otoño',bosque:'un camino por el bosque',
  cala:'una playa entre montañas',cueva:'el mar visto desde una cueva',nieve:'una montaña nevada',sierra:'un sendero en la sierra',lago:'un lago tranquilo',ovejas:'un pastor con sus ovejas',embarcadero:'un embarcadero al atardecer',
  arroyo:'un arroyo en el bosque',canal:'un canal con barcas',pueblo:'un pueblo blanco con molinos',velero:'un barco de vela',fiordo:'un río entre acantilados',rocas:'un valle de rocas rojas',valle:'un valle entre montañas',
  tulipanes:'un campo de tulipanes',tren:'la vía del tren',pisa:'la torre de Pisa',salto:'un salto de agua'}).map(([k,a])=>['pa-'+k,a]);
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

/* Atasco: mínimo de movimientos y tablero 6x6 (A = coche rojo). Salen de niveles-atasco.cjs */
const ATASCOS=W('2 ...........CAA...C.....C......BBB...,2 ....D.BB..D.AA..D....C.....C........,2 .........BBBAA.C.....CDD............,2 .CC........B..AA.B..............DDD.,2 ............AA...BC....BC....BC.....,2 .BB.......D..AA.D..C..D..C..........,2 ...BB.....C...AAC.....C.............,2 .........B...AAB.....B............CC,2 ............AA..B..CC.B.....B.......,2 ....C...D.C.AAD.....D........B.....B,3 ........B.D.AAB.D.CC......EE........,3 EE......BBB..AA.CD....CD............,3 .....D.....D..AA.DC...EEC..BB.......,3 ....B.....B.C.AABEC....E.DDD........,3 .........EE..AA..B.....B.DD..B....CC,3 .........D.C.AAD.C.............BB...,3 ..........D.AA.CD....C.....B.....B..,3 .........C...AAC.EBB.C.E......DD....,3 ....DD.....BAA...B....CC............,3 ............AAC.D...C.D.........BBB.,4 ...BBB...C.E.AAC.E..F..D..F..D..F...,4 .E.....EDDD...AAC.....C.....B.....B.,4 .......CCD.BAA.DEB....E.....FF......,4 .E.....EC.F.AACBF.D..B..D..B........,4 ....C.....C...AAC.........DDD....BB.,4 BB...C....DC.AA.DC...EEE............,4 .......CC..E..AA.E..FF.E....BB....DD,4 .....D.EE..D..AA.D....BB....CC......,4 ....B.....B...AAB.....CC......EE..DD,4 ...B...DDB..AA.B.........C.....C.EEE,5 ..B.F.EEBDF.AABDFC.....C.....C......,5 ........DCC.AADFB.GG.FB....EE.......,5 ...BBC...D.CAA.DGC.E..G..E.F.....F..,5 ...FF...BE..AABEDCG..EDCG....C......,5 .....E..D..EAAD.BE....B.....CC.FFF..,5 .FFF.....D.E.AAD.EC..D.EC.....CBBB..,5 .GF....GF.B.AAFEB....EB....D...CCD..,5 ....C..FFFCG.AA.CG..DDEE..BB........,5 CC........E...AAE...F.E.D.F...DGG.BB,5 ........F.C.AAFEC...FE.D..BB.D......,6 .G.DD..G.EHH.AAEC.....C....BC....BFF,6 ...BB.........AA.F.DD..F.EHH.F.EGGCC,6 C...E.C...E..AA.E.FFD.....D.....DBB.,6 ......C.....CAA.EFCD..EF.D.GE..HHGBB,6 F....DF...EDB.AAEDB........GCC...G..,6 ....HH..B...AAB.C.F...C.FE..C..EDDGG,6 ......EEE.FFAA.BG....BG...C.DD..C...,6 EE..DC...FDC.AAFDC...FBB............,6 ..FDDDGGF.E.AA..EH....EH.....C..BBBC,6 EEE......C.FAADCGF..D.G...HH......BB,8 BB......EEEFAAG..FJ.GD..JIIDCH...DCH,8 ..DDE.....EBAA.HEB...HFF.......GG.CC,8 ..CCCF..D.GFAAD.GF.BB.....HHII....EE,8 .FEEEC.F..IC..AAIC...HDD...HBB..GGG.,8 ..C.....C..D.AA.GD.BHHGD.BIIFF...EEE,8 .CHHG..C..G.AA.I..JBBIDDJ.FE....FE..,8 ...IH....IHCAAEGHC..EGFF...BBB.DDD..,8 ..JDD.FFJ.H.EBAAH.EBCC.I.B..GI....G.,8 FF.......BGGAA.B.ED.IIIED....CDHHH.C,8 .GG.BB..EEID..AAID....I...CHH.FFC.JJ,10 ..EEF.CC.BF.AA.B..HHHB..IDDDGGI.....,10 ..BBH..EEEHG.AACHG...CII..FC....FDDD,10 .GGED...IED.AAIE.HB..KKHBJJJ.CB..FFC,10 .FF..CBB..ICK.AAICK..EEEH...DDHJJJGG,10 .EEEBF.DD.BF..AABI..C..I..CGHH..CG..,10 ..CIJJ.BCIH..BAAHG.E.FFG.E..DG....D.,10 ...EB...CEBGAACEDGH.JJDKH..FFKHIII.K,10 .F.....F..C...AACEBBB.CE..IGDDHHIG..,10 ....GGF...C.FAA.C.F.EEC...BDDH..B..H,10 ..GGF..II.FBAA.EHBK..EH.K.CEDDK.CJJ.,12 .BB...JJ.....DAAHE.D.FHE.IGFH..IGFCC,12 .DD.J..EEHJ.AACHJ..ICBBL.I.KKL.IFFGG,12 F...J.F.DDJ.AAG.H...G.HI..BC.IEEBC.I,12 F....HFKKK.HAA.E.CIIIEJC.GDDJ..G..BB,12 ...GGG.DHHBB.DAAKJ..LFKJI.LFKCI.LEEC,12 .KKEJJIIIEF.AAH.F.B.HCCCBGG..D.....D,12 JJDDDC....HCGAAIH.G.FIH...FIEE..BBB.,12 I..EEEICCDHHAA.D...B.DF..BJJFG.B...G,12 CC..HH.....BAAGJ.BEEGJ.KID.J.KID.FFF,12 ...F.H...F.H.AAIEG..CIEG.BCDD..B....').map(x=>{const [d,g]=x.split(' ');return{d:+d,g};});
ATASCOS.push(...W('13 .FFF..GGB...AABL..H.JLCCH.JEEIDDKKKI,13 .KKKI..GG.I...AAIJ..EFFJ..EBHH.DDBCC,13 .EFFKKIEDD.GIAA..G..BBBG..C.JJ..CHHH,13 BGD...BGD...AAD..F.CCCIF...HIFEEEH..,13 .HH......D..AA.DC.B..DCGBE.FFGBE...G,13 BC.II.BC..DE.CAADEFHHGD.F..GJJF.....,13 .FF.HH...KKIAA..EILLBBEICDDJJJC...GG,14 ...BGGK..B.EKAAB.ECIHHHFCID..FJJD...,14 ..EEE....CBBAA.C.F.JJJIF.HG.IF.HGDDD,14 .....H.III.HAAD..CFFD..CB.D.GGB.EEJJ,14 KKK.BDEEE.BDFAA.BDF.H...GJHII.GJ.CCC,14 JJH.....HCCF.DAA.F.D.I.F.D.IGGEEBB..,14 ...II......FAA..JFGGBBJF.D..CC.DHHEE,15 ..G.....GCDDAAGCFJH.EEFJH.....BB.II.,15 .JJ.F.....F.HBAAF.HB....H.DGIIEEDGCC,15 .BH....BHEECAAF..CKKF.D.I.LLDJIGG..J,15 .F.D..CF.DH.CFAAH.EEEBH...IB....IGG.,15 ...E.....E...AAEFH....FHGDBBF.GDCCC.,15 ..I.LLJ.I.FEJ.AAFEJKKDDE...BCCGG.BHH,15 .GG....E..F.KEAAF.KDJJF..DIBCCHHIB..,16 ....KKDD..CJAA..CJBBGGCEFLHHHEFL.III,16 IEJGGGIEJD..IAADFH...DFH....LBKKCCLB,16 EE....DDJ..FAAJ..FKBIIIFKB.GHHKCCG..,16 EE...G.....GJAA..LJFBBBL.FDHIICCDHKK,16 CCC.B..IIIB.AAJ.B...JDD.GEEF..GHHF..,16 ILLJB.I.FJBKAAF.DK.E..D..EHHDC.E.GGC,16 .HHGKK.E.G...EAAJF.E..JFI...JDICCBBD,17 ..IIKK..B.HHAAB..GF.BC.GFDDCJE....JE,17 .........BF.AA.BF.EE.BFH.CGG.H.CDDD.,17 .L.DDHFL.BBHFAAKGECC.KGEI..JG.I..J..,17 .JJDDDBBBGF.AACGFHKKCGFHL....IL.EEEI,17 ..BBB.KKK..IAAL.EIGGL.EJHHCFEJ..CFDD,17 BBHHHD..IEKDAAIEKFLL.EKFG.JJJFG..CCC,17 .....HBBDDDHK.AAGIK..JGI..CJFF..C.EE,18 .K..BB.KDDEHAAC.EHI.CGGHIFFJ..I..J..,18 ..FCCCDDF.LIHGAALIHGKBEEHGKB.J...B.J,18 KE.DD.KEJJCFKAAICF...IC...LBBBGGLHH.,18 .CCCFLEBB.FLEGAAF.JGDII.JKD.HH.K....,18 KK.G..EC.GH.ECAAH.DDI.H.B.I.JJB.FFF.,18 HLCEEEHLC...KGAADBKGJJDB.GIIIB...FFF,18 JCCKE.J.BKEFAABHEF..IH.D..I..D..IGG.,19 KKC...DBC.HHDBAAG..II.G.EE..J..FFFJ.,19 GGD.....DBBBAAIL...KIL.C.KJJHCEEFFH.,19 EEJBH.G.JBH.GAADH.G..D...CII...C.FFF,19 EGBBD.EG.LD.AAIL....IHHHFFI..KJJCCCK,19 IHH.DDI.G..JAAG.BJ.CKKB..CFFBE.LL..E,19 IFFGH.I.KGH.AAKEJDBBLEJD..LE....CC..,19 GG....KKKEH.AADEHICCD.BIF.JJBIF.....,20 GGLLD..FFFD.E.AADHE.IJJH..ICBBKKKC..,20 LLJE..H.JECCHAAE.GFFBB.G..II..DD..KK,20 FFFJGB...JGBAAD.GEI.D..EI.CCCEI.KKHH,21 ..DHFF..DH..JAAHG.J...G..ICCEB.I..EB,21 C..BFFCIIBGHCJAAGH.JLLGH..DKKKEED...,21 .EJJIL.EH.ILAAH.GFD...GFDCCBG.D..BKK,21 ..HBBBGGHFJ.IAAFJ.I.DF....DCC...EEE.,22 .....BE...HBE.AAHKECCCHK..DGFFJJDGII,23 ..GDDDBBG.J.HAAIJCHKEI.C.KELLC..FF..,24 ..JIII..JCFF.AACB..HEEBG.HDDBG......,24 ...IIKCCC..KAAH..LBEHDDLBE.FGGBJJF..,25 KKHHH.DDDIL.AA.IL.GCCI.JG.BEEJFFB...,26 ..EGGGJJE.L.AABKL..HBKCC.H.DDIFF...I,26 BBBLLK.HH..KAAF.....F.JJG.EEIDGCCCID,26 .EKJJ..EK...AAK..BDIII.BDGGF.BHH.FCC,26 ..JKKK..J....AABEIGG.BEI.FCCE..FHHDD').map(x=>{const [d,g]=x.split(' ');return{d:+d,g};})); // los más largos, para experto

/* El intruso con palabras (experto): l van juntas, x son los que no */
const PARECIDOS=[
  {q:'ciudades de España',l:PALABRAS.ciudad.l,x:W('Lisboa,París,Roma,Londres,Berlín,Oporto')},
  {q:'ríos',l:W('Tajo,Ebro,Duero,Miño,Genil,Guadalquivir,Guadiana,Segura,Júcar,Darro,Turia,Tormes'),x:W('Mulhacén,Teide,Veleta,Aneto')},
  {q:'instrumentos de cuerda',l:W('Guitarra,Violín,Arpa,Laúd,Contrabajo,Bandurria,Mandolina,Violonchelo'),x:W('Flauta,Trompeta,Clarinete,Tambor')},
  {q:'árboles',l:W('Olivo,Pino,Encina,Almendro,Chopo,Ciprés,Roble,Castaño,Higuera,Nogal,Naranjo'),x:W('Clavel,Geranio,Tulipán,Margarita')},
  {q:'pescados',l:W('Merluza,Sardina,Atún,Bacalao,Salmón,Boquerón,Lenguado,Dorada,Lubina,Trucha,Rape'),x:W('Ternera,Cordero,Pollo,Conejo')},
  {q:'aves',l:W('Gorrión,Águila,Paloma,Cigüeña,Golondrina,Gallina,Perdiz,Canario,Búho,Pavo,Jilguero'),x:W('Ardilla,Lagarto,Zorro,Conejo')},
  {q:'postres',l:W('Flan,Natillas,Arroz con leche,Torrijas,Tarta,Helado,Buñuelos,Pestiños,Roscos'),x:W('Croquetas,Gazpacho,Albóndigas,Lentejas')},
  {q:'nombres de mujer',l:MUJER,x:W('Andrés,Tomás,Nicolás,Elías')},
  {q:'nombres de hombre',l:HOMBRE,x:W('Rocío,Consuelo,Pilar,Carmen')},
  {q:'partes del cuerpo',l:W('Rodilla,Codo,Hombro,Tobillo,Muñeca,Cuello,Espalda,Frente,Barbilla,Cadera,Talón'),x:W('Guante,Zapato,Bufanda,Cinturón')},
  {q:'monedas y dinero antiguo',l:W('Peseta,Duro,Real,Doblón,Maravedí'),x:W('Kilo,Litro,Metro,Arroba')},
  {q:'especias y hierbas',l:W('Azafrán,Pimentón,Orégano,Comino,Canela,Laurel,Tomillo,Romero,Perejil,Clavo'),x:W('Lenteja,Garbanzo,Macarrón,Jamón')},
];
