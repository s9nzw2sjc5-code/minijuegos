// Aldea · lugares a los que viajar: cada uno con su terreno, su clima, su gente y su historia
Object.assign(QUIEN,{nela:'Nela',gildo:'Gildo',sabela:'Sabela',cosme:'Cosme',jimena:'Jimena',marina:'Marina',quino:'Quino',ines:'Inés',fabian:'Fabián',gala:'Gala',aurora:'Aurora',benito:'Benito',nieves:'Nieves',leandro:'Leandro',mila:'Mila',salma:'Salma',omar:'Omar',zoe:'Zoe',ramiro:'Ramiro',duna:'Duna'});
Object.assign(CARAS,{nela:['#F2C9A5','#C98A3E','#7FA35A',4],gildo:['#D9A279','#5B3E31','#C27A3E',5],sabela:['#F6D7B8','#A8492F','#6FA58A',4],cosme:['#F2C9A5','#CFC6BC','#8A6A4E',2],jimena:['#A8714C','#3B302E','#B8455A',3],
 marina:['#D9A279','#3B302E','#3F6F94',1],quino:['#A8714C','#3B302E','#5FA3A0',5],ines:['#F6D7B8','#CFC6BC','#E0B050',3],fabian:['#F2C9A5','#C98A3E','#5B7FA8',2],gala:['#F2C9A5','#A8492F','#D9685C',4],
 aurora:['#F2C9A5','#3B302E','#7A5C9A',4],benito:['#D9A279','#5B3E31','#6B6F76',2],nieves:['#F6D7B8','#CFC6BC','#8FB6C6',3],leandro:['#F2C9A5','#A8492F','#A8906A',5],mila:['#A8714C','#5B3E31','#B8455A',1],
 salma:['#A8714C','#3B302E','#D98545',4],omar:['#8A5A3C','#3B302E','#4F9A94',2],zoe:['#D9A279','#C98A3E','#E3B84A',4],ramiro:['#D9A279','#CFC6BC','#A85A3E',5],duna:['#A8714C','#3B302E','#C98AB5',3]});
const LUGARES=[
{k:'isla',id:2,n:'La isla del puente',d:'Bosque, río y un puente viejo.',cl:'Cuatro estaciones',es:[0,1,2,3],cre:1,gente:['brigida','tome','anselma','lia','fermin'],caps:CAPS,fin:FINAL},
{k:'rio',id:11,n:'Valle de los Dos Ríos',d:'Buena tierra para sembrar. También para las plagas.',cl:'Verano largo, invierno corto',es:[0,1,1,2,3],cre:1.25,ev:['plaga','plaga'],gente:['nela','gildo','sabela','cosme','jimena'],
 h:['#B5CB74','#C2C869','#D9BC62','#E9EEF0'],ti:'#7A5640',semi:71,arb:[.34,.05],pino:.12,matas:13,rocas:11,pl:[12,24,34,34,36,44],
 caps:[
 {t:'Entre dos ríos',m:[['Levanta 3 cabañas','ed_cabana',3],['Reúne 40 de comida','com',40]],i:[['nela','Aquí había dos pueblos, uno en cada orilla. Se llevaban regular.'],['jimena','Nosotros, en medio.']]},
 {t:'Tierra negra',m:[['Prepara 2 campos','ed_huerto',2],['Siega 60 de trigo','pr_tri',60]],i:[['gildo','Mirad qué tierra.'],['sabela','También la han visto los saltamontes.']]},
 {t:'Dos orillas, un molino',m:[['Construye el molino','ed_molino',1],['Construye el horno','ed_horno',1],['Hornea 120 panes','pr_pan',120]],i:[['nela','Las dos orillas traen trigo y mala cara.'],['jimena','Que muelan juntas.']]},
 {t:'El paso',m:[['Haz 25 tramos de camino','cam',25],['Ten 2 almacenes','ed_almacen',2],['Sed 20 vecinos','gen',20]],i:[['cosme','Un puente sin camino es un balcón.']]},
 {t:'La siega',m:[['Abre un bar','ed_taberna',1],['Hornea 260 panes en total','pr_pan',260],['Da una fiesta','pr_fie',1]],i:[['gildo','Antes, cada orilla hacía su fiesta el mismo día, para fastidiar.'],['jimena','Este año hay una.']]},
 {t:'La feria de los dos ríos',m:[['Monta el mercado','ed_mercado',1],['Haz 5 trueques','pr_tru',5],['Sed 32 vecinos','gen',32],['3 días seguidos con 80 % de ánimo','fe_80',3]],i:[['nela','Uno de levante ha llamado «vecina» a una de poniente.'],['jimena','Feria. Antes de que se arrepientan.']]}],
 fin:[['cosme','El puente está gastado por los dos lados igual.'],['jimena','Entonces ya no hay dos orillas.']]},
{k:'archi',id:12,n:'Las Siete Islas',d:'Sobra mar y falta sitio.',cl:'Suave, con muchas tormentas',es:[0,1,2,3],cre:1,pez:1,ev:['tormenta','tormenta'],gente:['marina','quino','ines','fabian','gala'],
 h:['#A9CF93','#B4CC85','#CDBF7E','#E6EFF0'],ar:['#F3DDA9','#F6E2B0','#EDD3A0','#EFEAE0'],ti:'#B08A62',ag:'#8CC3CF',semi:33,arb:[.6,.1],pino:.2,matas:12,rocas:9,ini:{mad:20,pez:20},pl:[12,26,36,36,38,46],
 caps:[
 {t:'La luz apagada',m:[['Levanta 2 cabañas','ed_cabana',2],['Monta 2 puestos de pesca','ed_pesca',2]],i:[['ines','El faro se apagó y nadie trajo aceite.'],['marina','Tenía que traerlo yo, Inés.']]},
 {t:'Redes',m:[['Pesca 120 en total','pr_pez',120],['Sed 10 vecinos','gen',10]],i:[['quino','Si pescas siempre en el mismo sitio, el mar se ofende.']]},
 {t:'Cada árbol cuenta',m:[['Construye un vivero','ed_vivero',1],['Planta 40 árboles','pr_arb',40],['Guarda 60 de madera','mad',60]],i:[['fabian','He contado los árboles. Dos veces.'],['marina','Pues primero, plantamos.']]},
 {t:'De isla en isla',m:[['Haz 30 tramos de camino','cam',30],['Construye la serrería','ed_serreria',1],['Sed 18 vecinos','gen',18]],i:[['gala','En la isla de arriba hay un señor que cree que es el último.'],['ines','¿No se lo has dicho?'],['gala','Me ha invitado a sopa.']]},
 {t:'Luces en el agua',m:[['Enciende 8 faroles','ed_farol',8],['Abre un bar','ed_taberna',1],['3 días sin nadie durmiendo al raso','te',3]],i:[['ines','El faro ya no tiene arreglo.'],['quino','Pues muchas luces pequeñas.']]},
 {t:'Las que contestan',m:[['Pon 14 adornos','ado',14],['Sed 30 vecinos','gen',30],['3 días seguidos con 80 % de ánimo','fe_80',3]],i:[['marina','Anoche vi luces en el horizonte. Estaban saludando.']]}],
 fin:[['marina','Nueve barcas esta semana. Se guiaron por los faroles.'],['quino','El de arriba pregunta si puede traer la sopa.']]},
{k:'sierra',id:13,n:'La Sierra Blanca',d:'Mucha piedra, pocas moras. Bajo el hielo se pesca mejor.',cl:'Verano largo e invierno doble',es:[0,1,1,2,3,3],cre:.95,pez:1,hielo:1,gente:['aurora','benito','nieves','leandro','mila'],
 h:['#A8BC8C','#B3BC85','#BFAE78','#F1F5F7'],ar:['#CFC7B4','#D3CBB6','#C9BEA6','#E8EAEA'],ti:'#7F7468',ag:'#8FB2C6',semi:57,arb:[.62,.14],pino:.93,matas:9,rocas:34,ini:{pie:10,bay:20},pl:[12,24,56,44,58,46],
 caps:[
 {t:'El puerto',m:[['Levanta 2 cabañas','ed_cabana',2],['Guarda 40 de madera','mad',40]],i:[['aurora','Por este puerto cruzan cuarenta en otoño. En primavera preguntamos por ellos.'],['leandro','Mi hermano cruzó hace dos inviernos.']]},
 {t:'Piedra hay',m:[['Abre 2 canteras','ed_cantera',2],['Guarda 50 de piedra','pie',50],['Reúne 50 de comida','com',50]],i:[['benito','Piedra hay. Dejad de buscar otra cosa.']]},
 {t:'Blanco',m:[['Pasad un invierno en la sierra','inv',1],['Guarda 60 de comida','com',60]],i:[['mila','El lago hace ruidos.'],['aurora','Se hiela. Serán dos semanas de nieve.']]},
 {t:'Verde bajo cristal',m:[['Construye la carbonera','ed_carbonera',1],['Construye el invernadero','ed_inver',1],['Sed 16 vecinos','gen',16]],i:[['mila','He soñado con un tomate.'],['benito','Traed tablas. Le hacemos una casa.']]},
 {t:'Los que llegan de noche',m:[['Construye la casa de curas','ed_curas',1],['Ten 3 casas grandes','ed_cabana2',3],['Pasad 2 inviernos en total','inv',2]],i:[['nieves','Anoche llamaron seis a la puerta. Ayer habrían sido cinco.']]},
 {t:'La campana de la niebla',m:[['Construye el campanario','ed_campana',1],['Sed 28 vecinos','gen',28],['3 días seguidos con 80 % de ánimo','fe_80',3]],i:[['leandro','Con niebla, la luz no sirve. Una campana, sí.']]}],
 fin:[['mila','¡Han contestado a la campana! Once personas y un burro.'],['leandro','Ese burro es de mi hermano.']]},
{k:'costa',id:14,n:'La Costa Dorada',d:'En verano solo crece lo que se riega.',cl:'Sin invierno, verano seco',es:[0,1,1,2],cre:.85,seco:.3,ev:['ratones'],gente:['salma','omar','zoe','ramiro','duna'],
 h:['#D3CC82','#DDC878','#DDBE74','#E9EEF0'],ar:['#F4D79B','#F8DEA2','#F0CE90','#F4E6CC'],ti:'#C2946A',ag:'#7FC6C9',semi:19,arb:[.3,.055],pino:0,palma:1,matas:12,rocas:16,ini:{pez:15},pl:[12,30,40,40,38,46],
 caps:[
 {t:'La sombra',m:[['Levanta 2 cabañas','ed_cabana',2],['Reúne 40 de comida','com',40]],i:[['salma','Mi abuela dibujó un mapa de este sitio.'],['omar','El mapa es una raya.']]},
 {t:'Agua dulce',m:[['Excava 2 pozos','ed_pozo',2],['Prepara 2 campos','ed_huerto',2]],i:[['duna','Aquí abajo suena agua.'],['omar','Pues hay huerta. En verano, sin riego, no crece nada.']]},
 {t:'La raíz dulce',m:[['Construye la fábrica de azúcar','ed_azucarera',1],['Abre la tienda de caramelos','ed_dulces',1],['Reparte 40 caramelos','pr_dul',40]],i:[['ramiro','Yo hacía dulces. Se derretían antes de venderlos.'],['zoe','¿Y si los vendes más deprisa?']]},
 {t:'Las que nacen aquí',m:[['Construye la escuela','ed_escuela',1],['Que nazcan 5 peques','nac',5],['Sed 20 vecinos','gen',20]],i:[['zoe','Los que nazcan aquí no sabrán qué es la nieve.'],['duna','Es como el silencio, pero en el suelo.']]},
 {t:'Noches largas',m:[['Ten 2 bares','ed_taberna',2],['Haz 120 de zumo en total','pr_zum',120],['Da una fiesta','pr_fie',1]],i:[['salma','De día hace demasiado calor. Lo haremos todo de noche.'],['ramiro','Eso decía mi mujer.']]},
 {t:'Siete palmeras',m:[['Construye la fuente','ed_fuente',1],['Pon 14 adornos','ado',14],['Sed 32 vecinos','gen',32],['4 días seguidos con 85 % de ánimo','fe_85',4]],i:[['salma','El mapa tiene algo escrito detrás: «Dejad sitio».']]}],
 fin:[['salma','Mi abuela nunca vino. Se lo inventó todo.'],['ramiro','Pues qué bien dibujaba.']]}];
let LU=LUGARES[0];
