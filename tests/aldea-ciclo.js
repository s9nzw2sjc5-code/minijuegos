// Pruebas sintéticas dentro de un contexto aislado del navegador.
()=>{
 const ok=(q,t)=>{if(!q)throw Error(t)};
 const inicia=(k,d)=>{
  cierra();$('dia').classList.remove('on');document.body.classList.remove('dia');
  ponLugar(k);E=nueva('cap',d);sinG=1;vel=0;mapa();casas();
 };
 const edifica=k=>{
  const [x,y,r]=huecoC(k,...CENTRO,0,24);
  ok(!vale(k,x,y,r),'sin solar');
  const b={id:E.nid++,k,x,y,r,ob:1,w:0};
  E.ed.push(b);mapa();aparta();casas();return b;
 };
 const informe=[];
 Math.random=semilla(413);
 inicia('isla',0);
 coloca('tala',CENTRO);$('psi').click();ok(E.ed.length===2,'confirmación de obra');
 todosA();
 for(let i=0;i<1200&&!bien(E.ed[1]);i++)vive(.1);
 ok(bien(E.ed[1]),'terminar obra con ayuda');
 informe.push(['tala terminada',E.t.toFixed(2)]);
 inicia('sierra',1);
 edifica('cabana');E.t=28.01;E.res.mad=0;amanece();
 ok(est()===3&&E.frio&&E.gen.some(p=>p.fr),'frío sin leña');
 E.t=35.01;E.res.mad=40;amanece();
 ok(est()===3&&E.res.mad<40&&!E.frio,'segundo invierno');
 inicia('isla',4);
 for(let i=0;i<5;i++){E.t+=quedan()+.01;plazos()}
 ok(E.ext&&E.ren,'rendición de Leyenda');
 
 for(const l of LUGARES){
  inicia(l.k,4);
  const inicial=quedan();
  E.t+=inicial+.01;plazos();
  ok(E.tar===1&&quedan()===7,'prórroga');
  E.cap=l.caps.length-1;E.fin=1;E.t+=90;plazos();
  ok(E.tar===1&&quedan()===null,'plazo tras el final');
  inicia(l.k,2);
  const periodos=l.es.map((_,i)=>{E.t=i*7+.1;return est()});
  ok(periodos.join()===l.es.join(),'clima');
  E.ev={k:'tormenta',d:Math.floor(E.t)};suceso();
  ok(E.torm===Math.floor(E.t),'tormenta');
  inicia(l.k,0);
  const n=E.gen.length;
  for(let i=0;i<3;i++)edifica('choza');
  ok(camas()===6&&E.gen.every(p=>p.casa),'vivienda');
  E.t=2.01;amanece();ok(E.gen.length===n+1,'llegada');
  const b=edifica('mercado');E.gen[0].o=b.id;
  const puestos=()=>E.gen.map(p=>p.o).join();
  const plantillaInicial=puestos();
  todosA();todosA();ok(puestos()===plantillaInicial,'ayuda');
  reparteOf();deshaceOf();ok(puestos()===plantillaInicial,'deshacer');
  const a=aldM('puerto');a.c=2;a.of={da:'pez',pi:'mad',m:3,n:5};
  const madera=E.res.mad,peces=E.res.pez;
  ok(cambiaM('puerto')&&a.c===3&&E.res.mad===madera-3,'trueque');
  E.t+=.31;carros();ok(E.res.pez===peces+5,'carro');
  llega(4);E.car='bos';const vecinos=E.gen.length;
  sale(listos().slice(0,3).map(p=>p.id));ok(E.gen.length===vecinos-3,'salida');
  E.exp.te='brujula';llegan();ok(Te('brujula')&&E.gen.length===vecinos,'vuelta');
  E.cap=l.caps.length-1;
  E.hec=Object.fromEntries(l.caps[E.cap].m.map((_,i)=>[i,1]));
  revisa();ok(E.fin&&E.cap===l.caps.length-1,'cierre');
  informe.push([l.k,inicial,periodos.join(''),vecinos]);
 }
 return informe;
}
