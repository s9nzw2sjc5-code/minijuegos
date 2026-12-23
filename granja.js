// ================= Sonido: efectos y una melodía tranquila según la estación =================
const SON=(()=>{let ac=null,ef=null,mu=null,on=LS.get('sonidoGranja')!=='0',tm=null,sig=0,paso=0,pausa=false;
 const f=n=>440*Math.pow(2,(n-69)/12);
 const nota=(n,t,d,v,tipo,dest)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=tipo;o.frequency.value=f(n);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(dest);o.start(t);o.stop(t+d+.05);};
 const AC=[[[60,64,67],[57,60,64],[65,69,72],[67,71,74]],[[62,66,69],[67,71,74],[64,67,71],[69,73,76]],[[57,60,64],[65,69,72],[60,64,67],[64,67,71]],[[65,69,72],[60,64,67],[62,65,69],[60,64,67]]];
 function musica(){if(!ac||!on||pausa||ac.state!=='running')return;if(sig<ac.currentTime)sig=ac.currentTime+.1;while(sig<ac.currentTime+1.2){const a=AC[nEst()][(paso>>3)%4],b=paso%8,nk=noche();if(b===0){nota(a[0]-12,sig,2.6,.09,'sine',mu);nota(a[1]-12,sig,2.4,.04,'sine',mu);}
   if(b%2===0?Math.random()<(nk?.55:.85):Math.random()<(nk?.1:.3))nota(a[azar(3)]+(Math.random()<.35?12:0),sig,1.3,.07,'triangle',mu);sig+=nk?.44:.34;paso++;}}
 const ruido=(d,v,fr)=>{const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length);const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();q.type='bandpass';q.frequency.value=fr;g.gain.value=v;s.buffer=b;s.connect(q);q.connect(g);g.connect(ef);s.start();};
 let racha=0,rt=0;
 const E2={plantar:t=>ruido(.12,.5,500),regar:t=>ruido(.3,.35,2400),golpe:t=>{ruido(.09,.9,900);nota(43,t,.12,.25,'triangle',ef);},coger:t=>{racha=t-rt<1.2?Math.min(12,racha+1):0;rt=t;nota(72+[0,2,4,7,9,12,14,16,19,21,24,26,28][racha],t,.22,.22,'triangle',ef);},moneda:t=>{nota(83,t,.1,.14,'square',ef);nota(88,t+.07,.3,.14,'square',ef);},pica:t=>{nota(79,t,.12,.3,'triangle',ef);nota(79,t+.16,.12,.3,'triangle',ef);},bien:t=>[72,76,79,84].forEach((n,i)=>nota(n,t+i*.09,.4,.2,'triangle',ef)),mal:t=>{nota(60,t,.2,.18,'triangle',ef);nota(55,t+.14,.35,.18,'triangle',ef);},toque:t=>nota(76,t,.07,.12,'triangle',ef),obra:t=>[60,64,67,72,76,79,84].forEach((n,i)=>nota(n,t+i*.11,.8,.2,'triangle',ef)),noche:t=>[76,72,67,64].forEach((n,i)=>nota(n,t+i*.16,.6,.13,'sine',ef))};
 function abre(){if(!on||pausa)return;if(!ac){const K=window.AudioContext||window.webkitAudioContext;if(!K)return;try{if(navigator.audioSession)navigator.audioSession.type='ambient';}catch(_){}ac=new K();ef=ac.createGain();mu=ac.createGain();ef.gain.value=.5;mu.gain.value=.45;ef.connect(ac.destination);mu.connect(ac.destination);tm=setInterval(musica,300);}if(ac.state!=='running')ac.resume().catch(()=>{});}
 return{abre,toca(k){if(ac&&on&&!pausa&&ac.state==='running')E2[k](ac.currentTime);},get on(){return on},cambia(){on=!on;LS.set('sonidoGranja',on?'1':'0');if(on)abre();else if(ac)ac.suspend();},para(){pausa=true;if(ac)ac.suspend();},sigue(){pausa=false;}};})();
// ================= Mapa: cuatro lugares de 10 x 15 casillas =================
const C=10,R=15,HX=2,HY=4,HC=6,HR=5;
const LUG={granja:'Granja',pueblo:'Pueblo',bosque:'Bosque',playa:'Playa'};
const ARB=[[0,5],[9,5],[0,8],[9,8]];
const SAL={ // casilla de salida, destino y dónde apareces
 granja:[{x:9,y:9,a:'pueblo',p:[1,4]},{x:0,y:9,a:'bosque',p:[8,8]}],
 pueblo:[{x:0,y:4,a:'granja',p:[8,9]},{x:4,y:14,a:'playa',p:[4,1]},{x:5,y:14,a:'playa',p:[5,1]}],
 bosque:[{x:9,y:8,a:'granja',p:[1,9]}],
 playa:[{x:4,y:0,a:'pueblo',p:[4,13]},{x:5,y:0,a:'pueblo',p:[5,13]}],
 cueva:[{x:4,y:14,a:'bosque',p:[6,2]},{x:5,y:14,a:'bosque',p:[7,2]}]};
const nomLug=()=>E.z==='cueva'?'Cueva · '+E.cue.n:LUG[E.z];
const LLEGA={granja:[1,3],pueblo:[4,8],bosque:[7,8],playa:[4,3],cueva:[4,12]};
const PINOS=[[2,3],[5,2],[8,4],[2,7],[5,6],[7,11]],ROCAS=[[4,10],[2,11],[5,12],[8,12],[3,12]];
const PALM=[[1,4],[9,8]];
const en=(x,y,a,b,w,h)=>x>=a&&x<a+w&&y>=b&&y<b+h;
const esAgua=(x,y,z=E.z)=>z==='granja'?x>=5&&y>=11&&y<=14&&!(y===12&&x<=6)&&!(x===5&&(y===14||y===11)):z==='playa'?y>=10&&!(x>=4&&x<=5&&y<=11):z==='pueblo'&&y===14&&!((x===4||x===5)&&hecha('puente'));
function solida(x,y,z=E.z){if(x<0||y<0||x>=C||y>=R||esAgua(x,y,z))return true;
 if(z==='granja'){if(en(x,y,0,0,4,3)||en(x,y,6,0,3,3)||x===4&&y===2||ARB.some(a=>a[0]===x&&a[1]===y))return true;if(E.mej.colmena&&x===9&&y===3)return true;if(E.mej.vaca&&en(x,y,3,13,2,1))return true;return !!E.mej.gallinas&&x<=2&&(y===10||y===11);}
 if(z==='pueblo')return en(x,y,0,0,4,3)||en(x,y,6,0,4,3)||en(x,y,4,5,2,2)||en(x,y,0,10,3,3)||en(x,y,7,10,3,3)||(x===0||x===9)&&y===7||x===7&&y===8||esFeria()&&en(x,y,5,11,2,1);
 if(z==='cueva')return x===0||x===9||y<2||y===14&&x!==4&&x!==5||E.cue.p.some(r=>r.x===x&&r.y===y);
 if(z==='bosque')return y===0||en(x,y,6,1,2,1)||PINOS.some((a,i)=>a[0]===x&&a[1]===y)||ROCAS.some((a,i)=>E.roc[i]&&a[0]===x&&a[1]===y)||x===0&&y%3!==1||y===14&&x%2===0;
 return en(x,y,7,3,3,3)||PALM.some(a=>a[0]===x&&a[1]===y)||x===1&&y===9||y===0&&x!==4&&x!==5;}
// ================= Estado =================
let rastro=[],E,pj={x:4,y:9,dir:0,anda:false},ruta=[],cola=[],obraI=-1,obra=0,obraD=1,obraF=null,obraT='',perro={x:3,y:9},gato=null,gall=[],gente=[],fx=[],gotas=[],boya=null,reloj=0,ocupado=false,sacude=null,tiembla=0;
const nEst=()=>Math.floor((E.dia-1)/DIAS)%4,noche=()=>E.hora>=20;
const nPl=()=>12+6*(E.mej.huerto||0);
const hecha=id=>!!(E.obr[id]&&E.obr[id].ok);
const cora=k=>Math.min(5,Math.floor((E.ami[k]||0)/6));
const amigo=k=>cora(k)>=5;
const sabe=k=>!COC[k].q||cora(COC[k].q[0])>=COC[k].q[1];
const precio=k=>Math.round(ITEM[k].v*(CUL[k]&&hecha('molino')?1.15:1)*(COC[k]&&amigo('rosa')?1.15:1));
function nuevo(){return{v:1,z:'granja',dia:1,hora:7,din:60,sem:{zanahoria:6},inv:{},alb:{},sel:'zanahoria',pl:Array(30).fill(null),mej:{},ped:null,campo:[],llu:false,perro:'',guia:0,enc:0,metas:[],hue:0,lec:0,mie:0,fru:[0,0,0,0],arb:[1,1,1,1,1,1],roc:[1,1,1,1,1],ami:{},hab:{},reg:{},obr:{},gan:0,cap:0,mis:[],pag:[],ele:{},cin:[],hor:0,nh:0,nr:0,sel10:0,hoy:null,cue:{max:0,n:1,p:[],esc:null,g:0,d:0,baj:0}};}
function guardar(){LS.set('saveGranja',JSON.stringify(E));LS.set('bsGranja',E.dia);}
function dar(k,n=1,callado){E.inv[k]=(E.inv[k]||0)+n;const nu=!E.alb[k];E.alb[k]=(E.alb[k]||0)+n;if(nu&&!callado)pop('Nuevo en tu álbum: '+ITEM[k].n);return nu;}
function cobra(n){E.din+=n;E.gan=(E.gan||0)+n;SON.toca('moneda');const d=$('din');d.classList.remove('bota');void d.offsetWidth;d.classList.add('bota');}
function campo(){const e=nEst(),o=[];for(const z of['granja','bosque','playa']){const ks=Object.keys(OTR).filter(k=>OTR[k].z===z&&(!OTR[k].e||OTR[k].e.includes(e))),lib=[];if(!ks.length)continue;
  for(let y=1;y<R-1;y++)for(let x=0;x<C;x++)if(!solida(x,y,z)&&!SAL[z].some(s=>Math.abs(s.x-x)+Math.abs(s.y-y)<2)&&(z!=='granja'||!en(x,y,HX,HY,HC,HR)&&y!==3&&!(y===12&&x>=4))&&(z!=='playa'||y>2))lib.push([x,y]);
  mezclar(lib).slice(0,(z==='granja'?2:3)+azar(2)+(amigo('lola')?1:0)).forEach(([x,y])=>{let k=ks[azar(ks.length)];if(z==='playa')k=Math.random()<.08?'perla':Math.random()<.35?'caracola':'concha';o.push({x,y,k,z});});}E.campo=o;}
function pedido(){const e=nEst(),ks=Object.keys(CUL).filter(k=>CUL[k].e===e&&(E.dia-1)%DIAS+CUL[k].d<DIAS+1),pz=hecha('puente')?['carpa','perca','sardina','caballa']:['carpa','perca'];const k=Math.random()<.25||!ks.length?pz[azar(pz.length)]:ks[azar(ks.length)],n=k in PEZ?2:3+azar(3),v=['rosa','tomas','lola','ines'][azar(4)];
 E.ped={k,n,pago:Math.round(ITEM[k].v*n*1.9/5)*5,vec:v,q:VEC[v].n,fin:E.dia+(CUL[k]?CUL[k].d+2:3)};}
// ================= Lienzo =================
const cv=$('cv');let W=0,H=0,esc=2,cw=160,ch=240,bx=0,by=0;const g=cv.getContext('2d');let fondo=null,fK='';
function medir(){const r=cv.getBoundingClientRect();if(!r.width||!r.height)return;W=r.width;H=r.height;esc=Math.min(W/160,H/250);cw=Math.ceil(W/esc);ch=Math.ceil(H/esc);cv.width=cw;cv.height=ch;g.imageSmoothingEnabled=false;bx=Math.floor((cw-160)/2);by=Math.floor((ch-240)/2)+3;fK='';}
new ResizeObserver(medir).observe(cv);
const SUELO=[['#8BD36B','#7CC55E','#A6E386'],['#7CC85A','#6DB94D','#97DB74'],['#D0B45C','#C0A24C','#E2CB7C'],['#E8F0F8','#D6E3F0','#fff']],BOSQ=[['#6DB95C','#5FA94F','#86CC72'],['#5FAE50','#529E44','#78C066'],['#B99A4C','#A9893E','#CDB067'],['#DCE8F2','#C9D8E6','#fff']];
let sm=7;const rs=()=>(sm=sm*16807%2147483647)/2147483647;
function pintaFondo(){const e=nEst(),z=E.z;sm=77+z.length*13;fondo=document.createElement('canvas');fondo.width=cw;fondo.height=ch;const f=fondo.getContext('2d'),S=(z==='bosque'?BOSQ:SUELO)[e],r=(x,y,w,h,c)=>{f.fillStyle=c;f.fillRect(x,y,w,h);};
 r(0,0,cw,ch,S[0]);for(let i=0;i<cw*ch/70;i++){const x=rs()*cw|0,y=rs()*ch|0;r(x,y,1+(rs()*2|0),1,rs()<.6?S[1]:S[2]);}
 for(let i=0;i<cw*ch/900;i++){const x=rs()*cw|0,y=rs()*ch|0;r(x,y,1,3,S[1]);r(x+2,y+1,1,2,S[1]);if(e<2&&rs()<.5)r(x+1,y-1,2,2,['#fff','#FFD23F','#FF9CC8'][rs()*3|0]);}
 f.save();f.translate(bx,by);const cam=e===3?['#D3C6B4','#C2B3A0','#E3D8C8']:['#DDBB82','#CDA86C','#EBD09E'],emp=['#C9BFB2','#B5AA9C','#DAD2C7'];
 const cas=(x,y,w=16,h=16,c=cam)=>{r(x*16,y*16,w,h,c[0]);for(let i=0;i<w*h/28;i++)r(x*16+(rs()*w|0),y*16+(rs()*h|0),2,1,rs()<.5?c[1]:c[2]);};
 const F=(x,y,rx,ry,c)=>{f.fillStyle=c;for(let j=-ry;j<=ry;j++){const w=Math.round(rx*Math.sqrt(1-(j/ry)**2));f.fillRect(x-w,y+j,w*2,1);}};
 const tabla=(x,y,n,h=12)=>{r(x,y+1,n*6,h,'#8A5A30');for(let i=0;i<n;i++)r(x+i*6,y,5,h-1,i%2?'#C08A54':'#B57F4A');r(x,y,n*6,1,'#D9A76C');};
 if(z==='granja'){cas(0,3,160,14);cas(4,3,16,16);cas(-3,9,256,13);cas(1,4,13,96);cas(8,4,14,96);cas(4,9,16,58);
  F(121,207,42,33,'#E3CD92');F(121,207,39,30,'#3F8FD9');F(121,209,36,26,'#4FA6EC');F(118,206,26,17,'#62B5F5');tabla(66,193,8);r(110,204,2,6,'#6E4424');r(82,204,2,5,'#6E4424');
  for(const[x,y]of[[138,190],[146,220],[108,228]]){F(x,y,5,3,V2);F(x,y-1,4,2,V3);r(x-1,y-2,2,2,e===3?'#fff':'#FF9CC8');}
  if(E.mej.vaca){for(let i=0;i<9;i++)r(34+i*6,232,2,7,'#A9713F');r(34,234,52,2,'#C98A52');}}
 if(z==='pueblo'){cas(-3,4,256,15);cas(4,4,32,160);cas(3,9,112,14);cas(1,12.9,58,12);cas(2.9,4.9,66,50,emp);cas(1,3,16,18);cas(7,3,16,18);cas(3,12,96,14);
  r(-bx,223,cw,ch,'#3F8FD9');r(-bx,221,cw,3,'#E3CD92');r(-bx,226,cw,5,'#4FA6EC');for(let i=0;i<14;i++)r(-bx+(rs()*cw|0),228+(rs()*12|0),6,1,'#9BD0F7');
  if(hecha('puente')){tabla(62,216,6,ch-by-216);r(61,214,2,ch-by-214,'#8A5A30');r(97,214,2,ch-by-214,'#8A5A30');}else{r(64,217,8,7,'#8A5A30');r(88,218,7,6,'#8A5A30');r(66,232,3,6,'#6E4424');r(90,233,3,5,'#6E4424');r(74,220,4,3,'#6E4424');}}
 if(z==='bosque'){cas(1,8,176,13);cas(3,4,13,70);cas(6,8.5,13,64);F(76,152,24,13,S[2]);for(let i=0;i<60;i++){const x=rs()*160|0,y=rs()*240|0;r(x,y,2,1,e===2?'#E88A2B':S[1]);r(x+4,y+2,1,2,V2);}}
 if(z==='playa'){const a=e===3?['#E8E0CC','#D9CFB8','#F5F0E0']:['#F2DDA6','#E3CA8C','#FFF0C7'];r(-bx,28,cw,ch,a[0]);for(let x=-bx;x<cw;x+=4)r(x,26+(Math.sin(x/7)*2|0),4,4,a[0]);for(let i=0;i<520;i++)r(-bx+(rs()*cw|0),30+(rs()*130|0),2,1,rs()<.5?a[1]:a[2]);cas(4,-1,32,48);
  r(-bx,158,cw,ch,'#CFE9F5');r(-bx,162,cw,ch,'#5FB4E8');r(-bx,172,cw,ch,'#4FA6EC');r(-bx,196,cw,ch,'#3F8FD9');for(let i=0;i<34;i++)r(-bx+(rs()*cw|0),166+(rs()*(ch-by-166)|0),5+rs()*5|0,1,'#8CCBF5');tabla(64,154,6,40);r(66,193,3,8,'#6E4424');r(94,193,3,8,'#6E4424');}
 if(z==='cueva'){r(-bx,-by,cw,ch,'#17131F');r(0,8,160,232,'#4B4460');for(let i=0;i<420;i++)r(rs()*160|0,30+rs()*208|0,2,1,rs()<.5?'#554D6C':'#423B56');for(let x=0;x<160;x+=10){r(x,8,10,20+(rs()*6|0),'#2B2539');r(x+1,9,7,4,'#3A334C');}for(let y=20;y<240;y+=9){r(0,y,11+(rs()*5|0),9,'#2B2539');r(149-(rs()*5|0),y,16,9,'#2B2539');}r(0,229,64,14,'#2B2539');r(96,229,64,14,'#2B2539');r(66,222,28,18,'#6A6180');for(let i=0;i<9;i++){const x=rs()<.5?3:151,y=30+rs()*180|0;r(x,y,2,5,'#7FE3F0');r(x+2,y+2,2,3,'#4FB4C8');}}
 f.restore();}
const corazon=(x,y,c)=>{g.fillStyle=c;g.fillRect(x,y+1,7,2);g.fillRect(x+1,y,2,1);g.fillRect(x+4,y,2,1);g.fillRect(x+1,y+3,5,1);g.fillRect(x+2,y+4,3,1);g.fillRect(x+3,y+5,1,1);};
function dibuja(){if(!W)return;const e=nEst(),z=E.z,t=reloj,k0=z+e+hecha('puente')+!!E.mej.vaca;if(fK!==k0){fK=k0;pintaFondo();}g.drawImage(fondo,0,0);g.save();g.translate(bx+(tiembla>0?Math.round(Math.sin(t*70)):0),by);
 const S=[],pon=(y,f)=>S.push([y,f]),im=(c,x,y)=>g.drawImage(c,Math.round(x),Math.round(y)),nv=e===3?1:0,sac=(k,i)=>sacude&&sacude.k===k&&sacude.i===i?Math.round(Math.sin(sacude.t*55)*2):0,bot=(x,y)=>Math.sin(t*2+x)>.6?1:0;
 const burbuja=(k,x,y)=>{const o=Math.sin(t*4)>0?1:0;g.fillStyle='#6E4424';g.fillRect(x-1,y-1-o,18,16);g.fillStyle='#FFF3D6';g.fillRect(x,y-o,16,14);im(IC[k],x,y-1-o);};
 const aviso=(x,y)=>{const o=Math.sin(t*4)>0?0:1;g.fillStyle='#fff';g.fillRect(x-1,y-1+o,5,11);g.fillStyle='#E8402F';g.fillRect(x,y+o,3,5);g.fillRect(x,y+7+o,3,2);};
 g.fillStyle='rgba(255,255,255,.5)';
 if(z==='granja')for(let i=0;i<9;i++){const x=96+(i*37%56),y=186+(i*23%44),a=Math.sin(t*1.4+i*1.7);if(a>.2)g.fillRect(x+(a*3|0),y,4+(i%3),1);}
 if(z==='playa')for(let i=0;i<4;i++){const y=161+Math.sin(t*.8+i)*2+i*11;g.globalAlpha=.75-i*.17;for(let x=-bx;x<cw;x+=9)g.fillRect(x+i*3,Math.round(y+Math.sin(x/11+t)*1.5),6,1);g.globalAlpha=1;}
 if(z==='granja'){const n=nPl();
  for(let i=0;i<30;i++){const x=(HX+i%HC)*16,y=(HY+Math.floor(i/HC))*16,p=E.pl[i];if(i>=n){g.drawImage(HIERBA,x,y);continue;}
   const mo=p&&p.w||E.llu;g.fillStyle=mo?'#5F3E27':'#9A6A3C';g.fillRect(x,y,16,16);g.fillStyle=mo?'#6E4A30':'#B07F4C';g.fillRect(x+1,y+1,14,14);g.fillStyle=mo?'#573822':'#93623A';for(let k=0;k<3;k++)g.fillRect(x+2,y+4+k*4,12,1);}
  for(let i=0;i<n;i++){const p=E.pl[i];if(!p)continue;const x=(HX+i%HC)*16,y=(HY+Math.floor(i/HC))*16,D=CUL[p.k],q=p.g/D.d,v=Math.sin(t*1.6+i*.9)>.75?1:0;
   if(p.g===0)im(SEMILLA,x,y);else if(q<.5)pon(y+13,()=>im(BROTE,x,y));else if(q<1)pon(y+13,()=>im(MEDIA[p.k],x,y-5));else pon(y+13,()=>im(MADURA[p.k],x,y-6-v));}
  if(E.mej.aspersor)for(const c of[0,2,4])for(const f of[0,2,4]){const x=(HX+c+1)*16,y=(HY+f)*16+8;if(f*6<n)pon(y+20,()=>{g.fillStyle='#6A7A90';g.fillRect(x-1,y-2,2,6);g.fillStyle='#B8C6D8';g.fillRect(x-3,y-3,6,2);});}
  pon(46,()=>im(CASA[nv],0,-8));pon(46,()=>im(PUESTO,96,-1));pon(46,()=>{im(TABL,63,26);if(E.ped)aviso(78,20);});
  ARB.forEach(([x,y],i)=>pon(y*16+14,()=>{im(ARBOL[e],x*16-6,y*16-20);if(E.mej.frutales&&E.fru[i])for(const[a,b]of[[-3,-12],[7,-15],[2,-5]])g.drawImage(IC[FRUTA[e]],x*16+a,y*16+b,10,10);}));
  if(E.mej.colmena)pon(62,()=>{im(COLMENA,144,43);for(let i=0;i<3;i++){g.fillStyle='#4A2A1E';g.fillRect(150+Math.sin(t*3+i*2)*9|0,46+Math.cos(t*2.3+i*3)*7|0,1,1);}if(E.mie)burbuja('miel',143,29);});
  if(E.mej.vaca)pon(222,()=>{im(VACA[(t*.7|0)%2],50,203);if(E.lec)burbuja('leche',56,187);});
  if(E.mej.gallinas)pon(190,()=>{im(GALLI,0,157);if(E.hue)burbuja('huevo',17,143);});
  if(E.mej.farolillos)for(const[x,y]of[[34,52],[90,52],[150,68],[56,152],[104,152]])pon(y+8,()=>im(FAROL,x,y-6));
  gall.forEach((a,i)=>pon(a.y+12,()=>voltea(GALL[Math.sin(t*3+i*2)>.4?1:0],a.x,a.y,a.dir<0)));
  if(gato)pon(gato.y*16+12,()=>im(GATO,gato.x*16,gato.y*16+3));}
 if(z==='pueblo'){pon(46,()=>im(TALLER[nv],0,-8));pon(46,()=>im(HORNO[nv],96,-8));
  pon(111,()=>{im(FUENTE[+hecha('fuente')],63,78);if(hecha('fuente')){g.fillStyle='#CFEBFF';for(let i=0;i<6;i++){const a=(t*1.4+i/6)%1;g.fillRect(80+Math.cos(i*1.05)*a*12|0,81-Math.sin(a*3.1)*7+a*18|0,1,2);}if(E.des!==E.dia)burbuja('perla',72,60);}else aviso(79,68);});
  pon(207,()=>{im(MOLINO[+hecha('molino')],0,152);const o=hecha('molino');g.save();g.translate(24,169);g.rotate(o?t*.7:.5);for(let i=0;i<(o?4:3);i++){g.rotate(Math.PI/2);g.fillStyle='#6E4424';g.fillRect(-1,0,2,24);g.fillStyle=o?'#fff':'#A99B88';g.fillRect(1,6,6,17);g.fillStyle='#8A5A30';g.fillRect(1,11,6,1);g.fillRect(1,17,6,1);}g.fillStyle='#3B2A2A';g.fillRect(-2,-2,4,4);g.restore();if(!o)aviso(41,160);});
  pon(207,()=>{im(QUIOSCO[+hecha('quiosco')],112,156);if(!hecha('quiosco'))aviso(134,146);else if(Math.sin(t)>0)notas(136,150,t);});
  pon(127,()=>im(ARBOL[e],-6,92));pon(127,()=>im(ARBOL[e],138,92));pon(141,()=>im(BANCO,110,130));if(!hecha('puente'))pon(224,()=>aviso(79,205));}
 if(z==='bosque'){for(let x=0;x<10;x++)pon(14,()=>im(PINO[nv],x*16-6,-22+(x%2)*3));for(let y=2;y<14;y++)if(y%3!==1)pon(y*16+14,()=>im(PINO[nv],-9,y*16-23));for(let x=0;x<10;x+=2)pon(238,()=>im(PINO[nv],x*16-6,203));
  PINOS.forEach(([x,y],i)=>pon(y*16+14,()=>E.arb[i]?im(i%2?ARBOL[e]:PINO[nv],x*16-6+sac('arb',i),y*16-(i%2?20:22)):im(TOCON,x*16,y*16+3)));ROCAS.forEach(([x,y],i)=>{if(E.roc[i])pon(y*16+13,()=>im(ROCA,x*16-1+sac('roc',i),y*16));});}
 if(z==='playa'){pon(94,()=>{im(FARO[+hecha('faro')],116,12);if(!hecha('faro'))aviso(134,4);});PALM.forEach(([x,y])=>pon(y*16+14,()=>im(PALMERA,x*16-8,y*16-22)));pon(158,()=>im(BARCA,7,142));if(e<2)pon(118,()=>{g.fillStyle='#8A5A30';g.fillRect(45,84,2,30);for(let i=0;i<9;i++){g.fillStyle=(i>>1)%2?'#fff':'#FF7AB6';g.fillRect(45-i*2,78+i,2+i*4,1);}g.fillStyle='#5AA2FF';g.fillRect(50,108,18,6);g.fillStyle='#fff';g.fillRect(50,110,18,1);});}
 if(z==='bosque')pon(30,()=>{im(BOCA,93,-3);if(E.cap<2)im(REJA,93,-3);});
 if(z==='cueva'){for(const q of E.cue.p)pon(q.y*16+13,()=>{const X=q.x*16-1+sac('cue',q);im(ROCAC[(q.x+q.y)%2],X,q.y*16);if(q.k){g.fillStyle={cuarzo:'#DDF1FF',amatista:'#C79BFF',topacio:'#FFC95C',esmeralda:'#6FF0B0',ambar:'#FFA94D',fosil:'#E8DDC6',lente:'#D9F6FF'}[q.k];g.fillRect(X+6,q.y*16+6,2,2);g.fillRect(X+10,q.y*16+9,2,2);if(Math.sin(t*3+q.x*2+q.y)>.8){g.fillStyle='#fff';g.fillRect(X+6,q.y*16+4,1,5);g.fillRect(X+4,q.y*16+6,5,1);}}});if(E.cue.esc)im(ESCALERA,E.cue.esc[0]*16,E.cue.esc[1]*16);}
 const pg0=pagAqui();if(pg0>=0){const[x,y]=PAGS[pg0].p;pon(y*16+12,()=>{const o=Math.round(Math.sin(t*3)*2);g.fillStyle='rgba(255,233,140,.45)';g.fillRect(x*16-1,y*16+2+o,18,10);im(IC.pagina,x*16,y*16-2+o);g.fillStyle='#fff';for(let i=0;i<3;i++){const a=(t+i*.6)%1.8;if(a<.5)g.fillRect(x*16+1+i*6,y*16-3+(i*5%9)+o,2,2);}});}
 if(z==='pueblo'&&esFeria())pon(191,()=>im(MESAF,78,170));
 if(z==='pueblo'&&(esFeria()||!cap()))pon(300,()=>{for(const[a,b,y0]of[[36,124,60],[36,124,142]])for(let i=0;i<=10;i++){const x=a+(b-a)*i/10,y=y0+Math.sin(i/10*Math.PI)*9;g.fillStyle='#6E4424';g.fillRect(x|0,y|0,9,1);if(!cap()||noche()){g.fillStyle=Math.sin(t*2+i)>0?'#FFE58A':'#FFC23D';g.fillRect(x+2|0,y+1|0,4,5);}else{g.fillStyle=['#E8513F','#FFD23F','#5AA2FF','#5AC46A'][i%4];g.fillRect(x+1|0,y+1|0,6,2);g.fillRect(x+2|0,y+3|0,4,2);g.fillRect(x+3|0,y+5|0,2,1);}}});
 for(const c of E.campo)if((c.z||'granja')===z)pon(c.y*16+12,()=>im(IC[c.k],c.x*16,c.y*16-bot(c.x,c.y)));
 for(const n of gente)pon(n.y*16+14,()=>{const d=n.dir;g.fillStyle='rgba(0,0,0,.2)';g.fillRect(n.x*16+3,n.y*16+13,10,2);voltea(GENTE[n.id][d>1?2:d][n.anda?(t*6|0)%2:0],n.x*16-1,n.y*16-9-(hecha('quiosco')&&!n.anda&&Math.sin(t*5+n.x)>.5?1:0),d===3);if(!E.hab[n.id]){g.fillStyle='#3B2A2A';g.fillRect(n.x*16+2,n.y*16-20,13,9);g.fillStyle='#fff';g.fillRect(n.x*16+3,n.y*16-19,11,7);g.fillRect(n.x*16+7,n.y*16-12,2,2);g.fillStyle='#3B2A2A';for(let i=0;i<3;i++)g.fillRect(n.x*16+5+i*3,n.y*16-16,1,1);}});
 if(E.mej.perro)pon(perro.y*16+13,()=>voltea(PERRO[perro.anda?(t*8|0)%2:(t*3|0)%2],perro.x*16-1,perro.y*16+1,perro.dir<0));
 pon(pj.y*16+14,()=>{const d=pj.dir,oy=obra>0?Math.round(Math.sin(obra*20)):0;g.fillStyle='rgba(0,0,0,.2)';g.fillRect(pj.x*16+3,pj.y*16+13,10,2);voltea(PJ[d>1?2:d][pj.anda?(t*8|0)%2:0],pj.x*16-1,pj.y*16-9+oy,d===3);
  const m=d===3?-1:1,mx=pj.x*16+(d===3?-2:13);
  if(obra>0&&obraT==='regar'){g.fillStyle='#8FA3B8';g.fillRect(mx,pj.y*16+3,5,5);g.fillStyle='#7CC8FF';for(let k=0;k<3;k++)g.fillRect(mx+(m>0?4+k:-k),pj.y*16+7+k*2+(t*20|0)%3,1,2);}
  if(obra>0&&obraT==='golpe'){const a=1-obra/obraD,s=a*2.2-1.2;g.save();g.translate(pj.x*16+8+m*4,pj.y*16+6);g.scale(m,1);g.rotate(s);g.fillStyle='#8A5A30';g.fillRect(-1,-12,2,12);g.fillStyle='#D5DEEA';g.fillRect(-1,-14,7,4);g.fillStyle='#3B2A2A';g.fillRect(-1,-15,7,1);g.restore();}
  if(boya){const X=pj.x*16,Y=pj.y*16;g.strokeStyle='#6E4424';g.lineWidth=1.5;g.beginPath();g.moveTo(X+12,Y+6);g.lineTo(X+24,Y-6);g.stroke();g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=.7;g.beginPath();g.moveTo(X+24,Y-6);g.quadraticCurveTo(X+37,Y-2,X+40,Y+14);g.stroke();
   const b=Math.round(boya.pica?Math.sin(t*22)*2+2:Math.sin(t*3));g.fillStyle='#fff';g.fillRect(X+38,Y+14+b,4,2);g.fillStyle='#E8402F';g.fillRect(X+38,Y+11+b,4,3);if(boya.pica){g.fillStyle='#3B2A2A';g.fillRect(X+36,Y-9,8,17);g.fillStyle='#FFD23F';g.fillRect(X+38,Y-7,4,8);g.fillRect(X+38,Y+3,4,3);}}});
 S.sort((a,b)=>a[0]-b[0]).forEach(s=>s[1]());
 if(z==='granja'){const n=nPl(); // lo que tiene sed lleva una gotita; lo maduro, un destello
  for(let i=0;i<n;i++){const p=E.pl[i];if(!p)continue;const x=(HX+i%HC)*16,y=(HY+Math.floor(i/HC))*16;if(p.g>=CUL[p.k].d){const a=(t*1.3+i*.37)%2;if(a<.5){g.fillStyle='#fff';const X=x+4+i*5%8,Y=y-2+i*3%6;g.fillRect(X,Y-1,1,3);g.fillRect(X-1,Y,3,1);}}
   else if(!p.w&&!E.llu){const Y=y+9+(Math.sin(t*3+x)>0?1:0);g.fillStyle='#1F5FA8';g.fillRect(x+11,Y-1,3,6);g.fillRect(x+10,Y+1,5,3);g.fillStyle='#7CC8FF';g.fillRect(x+12,Y,1,1);g.fillRect(x+11,Y+1,3,3);}}
  g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=1;for(const c of cola)if(c.t==='pl')g.strokeRect((HX+c.i%HC)*16+1.5,(HY+Math.floor(c.i/HC))*16+1.5,13,13);}
 for(const s of SAL[z]){if(s.a==='playa'&&(!hecha('puente')||s.x===5)||s.x===5&&(s.y===0||z==='cueva'))continue;const o=Math.round(Math.sin(t*3)*1.5),v=s.y===14||s.y===0,X=v?s.x*16+12:s.x===0?3+o:151+o,Y=v?(s.y?229+o:4+o):s.y*16+4;g.fillStyle='#3B2A2A';flecha(X-1,Y-1,s,11);g.fillStyle='#fff';flecha(X,Y,s,9);}
 if(!ocupado){const d=destino();if(d){const X=Math.max(6,Math.min(154,d[0]*16+8)),Y=Math.max(4,d[1]*16-14)+Math.round(Math.abs(Math.sin(t*4))*-4);for(const[k,c]of[[1,'#5A3A10'],[0,'#FFD23F']]){g.fillStyle=c;g.fillRect(X-2-k,Y-k,4+k*2,6+k);for(let i=0;i<5+k;i++)g.fillRect(X-5-k+i,Y+5+i,(5+k-i)*2,1);}}}
 for(const f of fx){if(f.t<0)continue;g.globalAlpha=Math.max(0,Math.min(1,1.6-f.t*1.6));if(f.k){g.drawImage(IC[f.k],Math.round(f.x),Math.round(f.y-Math.sin(Math.min(1,f.t*1.6)*1.57)*20));if(f.n>1){g.font='bold 9px system-ui';g.lineWidth=2.5;g.strokeStyle='#3B2A2A';g.fillStyle='#fff';const y=Math.round(f.y-Math.sin(Math.min(1,f.t*1.6)*1.57)*20)+13;g.strokeText('×'+f.n,f.x+14,y);g.fillText('×'+f.n,f.x+14,y);}}else if(f.h)corazon(Math.round(f.x+Math.sin(f.t*7)*2),Math.round(f.y-f.t*16),'#FF5A7A');else{g.fillStyle=f.c;for(let k=0;k<7;k++)g.fillRect(f.x+8+Math.cos(k*.9+f.x)*f.t*11|0,f.y+8+Math.sin(k*.9+f.x)*f.t*9+f.t*f.t*6|0,2,2);}g.globalAlpha=1;}
 g.restore();
 if(z==='cueva'){const q=Math.max(0,1-E.cue.g/LUZ()),X=bx+pj.x*16+8,Y=by+pj.y*16+4,G=g.createRadialGradient(X,Y,14+q*14,X,Y,70+q*70+Math.sin(t*5)*1.5);G.addColorStop(0,'rgba(12,8,24,0)');G.addColorStop(1,'rgba(12,8,24,'+(.8-q*.24)+')');g.fillStyle=G;g.fillRect(0,0,cw,ch);return;}
 if(E.llu||e===3){g.fillStyle=e===3?'rgba(255,255,255,.9)':'rgba(190,225,255,.65)';for(const p of gotas)g.fillRect(p.x*cw|0,p.y*ch|0,e===3?2:1,e===3?2:5);}
 else if(z!=='playa'&&e!==1&&!noche()){const c=e?['#E88A2B','#C9651A']:['#FBC8DD','#F6A6C8'];for(let i=0;i<9;i++){const a=(t*.05*(1+i%3*.3)+i*.137)%1;g.fillStyle=c[i%2];g.fillRect((i*47+Math.sin(t+i)*14+a*50)%cw|0,a*ch|0,2,1+(Math.sin(t*4+i)>0?1:0));}}
 const h=E.hora;let a=0,col='20,26,80';if(h>=17){a=Math.min(.5,(h-17)*.1);if(h<20)col='200,90,40',a=Math.min(.18,(h-17)*.07);}else if(h<8){a=.14*(8-h);col='255,170,90';}if(a>0){g.fillStyle=`rgba(${col},${a})`;g.fillRect(0,0,cw,ch);}
 if(h>=19){const luz=(x,y,r)=>{const G=g.createRadialGradient(bx+x,by+y,1,bx+x,by+y,r);G.addColorStop(0,'rgba(255,225,130,.55)');G.addColorStop(1,'rgba(255,225,130,0)');g.fillStyle=G;g.fillRect(bx+x-r,by+y-r,r*2,r*2);};
  if(z==='granja'){luz(44,30,22);if(E.mej.farolillos)for(const[x,y]of[[38,50],[94,50],[154,66],[60,150],[108,150]])luz(x,y,24);}
  if(z==='pueblo'){luz(44,30,22);luz(140,30,22);if(hecha('molino'))luz(24,181,14);if(hecha('quiosco'))luz(136,190,30);}
  if(z==='playa'&&hecha('faro')){luz(136,30,34);g.save();g.translate(bx+136,by+30);g.rotate(t*.5);g.fillStyle='rgba(255,240,170,.13)';for(const s of[1,-1]){g.beginPath();g.moveTo(0,0);g.lineTo(s*330,-39);g.lineTo(s*330,39);g.fill();}g.restore();}
  if(z==='bosque')for(let i=0;i<14;i++){const l=Math.sin(t*2+i*1.9);if(l>0){g.fillStyle=`rgba(230,255,140,${l})`;g.fillRect(bx+(i*53%150)+Math.sin(t*.7+i)*9|0,by+20+(i*71%200)+Math.cos(t*.6+i)*8|0,2,2);}}}}
function notas(x,y,t){g.fillStyle='#fff';for(let i=0;i<2;i++){const a=(t*.6+i*.5)%1;const X=x+i*10-6+Math.sin(a*6)*3|0,Y=y-a*16|0;g.fillRect(X,Y,1,6);g.fillRect(X-2,Y+5,3,2);g.fillRect(X,Y,3,1);}}
function flecha(x,y,s,n){const m=(n+1)/2;for(let i=0;i<m;i++){const w=n-i*2;if(s.x===0)g.fillRect(x+m-1-i,y+i,1,w);else if(s.x===9)g.fillRect(x+i,y+i,1,w);else if(s.y===0)g.fillRect(x+i,y+m-1-i,w,1);else g.fillRect(x+i,y+i,w,1);}}
function voltea(c,x,y,f){x=Math.round(x);y=Math.round(y);if(!f)return g.drawImage(c,x,y);g.save();g.translate(x+c.width,y);g.scale(-1,1);g.drawImage(c,0,0);g.restore();}
// ================= Movimiento y acciones =================
function camino(a,b){const k=(x,y)=>y*C+x,sx=Math.round(a[0]),sy=Math.round(a[1]),pr=new Map([[k(sx,sy),null]]),q=[[sx,sy]];while(q.length){const[x,y]=q.shift();if(x===b[0]&&y===b[1]){const o=[];let c=k(x,y);while(c!==null){o.unshift([c%C,Math.floor(c/C)]);c=pr.get(c);}o.shift();return o;}
  for(const[dx,dy]of[[0,1],[1,0],[-1,0],[0,-1]]){const u=x+dx,v=y+dy;if(!solida(u,v)&&!pr.has(k(u,v))){pr.set(k(u,v),k(x,y));q.push([u,v]);}}}return null;}
const junto=(x,y)=>{let m=null;for(const[a,b]of[[0,1],[1,0],[-1,0],[0,-1]]){if(solida(x+a,y+b))continue;const c=camino([pj.x,pj.y],[x+a,y+b]);if(c&&(!m||c.length<m.n))m={n:c.length,d:[x+a,y+b]};}return m&&m.d;};
const mira=(x,y)=>{const dx=x-pj.x,dy=y-pj.y;pj.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?2:3):dy>0?0:1;};
const EN=()=>Object.keys(CUL).filter(k=>E.sem[k]>0);
const cerca=i=>[HX+i%HC,HY+Math.floor(i/HC)];
const util=i=>{const p=E.pl[i];return p?(p.g>=CUL[p.k].d||!p.w):EN().length>0;};
function encola(c){if(cola.length>40)return;if(cola.some(o=>o.t===c.t&&o.i===c.i&&o.t==='pl'))return;cola.push(c);}
function manda(o){cola=[o];ruta=[];if(boya&&!boya.pica)boya=null;}
function sigue(){const c=cola[0];if(!c)return;if(c.r)c.d=junto(...c.r);const p=c.d||c.t==='pl'?camino([pj.x,pj.y],c.t==='pl'?cerca(c.i):c.d):null;if(!p){cola.shift();return;}ruta=p;c.va=true;}
function llega(){const c=cola.shift();if(!c)return;if(c.t==='pl')return bancal(c.i);if(c.f)c.f();}
function trabaja(t,s,f){obra=obraD=s;obraT=t;obraF=f;if(t!=='golpe'&&t!=='coger')SON.toca(t);}
function viaja(a,p){if(ocupado)return;ocupado=true;cola=[];ruta=[];boya=null;const v=$('velo');v.classList.add('show');setTimeout(()=>{E.z=a;const q=p||LLEGA[a];pj.x=q[0];pj.y=q[1];perro={x:q[0],y:q[1],dir:1};rastro=[];fx=[];vecinos();ui();guardar();v.classList.remove('show');ocupado=false;$('lugar').textContent=nomLug();},220);}
function bancal(i){obraI=i;const p=E.pl[i],[x,y]=cerca(i),fxp=c=>fx.push({x:x*16,y:y*16,t:0,c});
 if(i>=nPl())return pop('En la tienda puedes ampliar el huerto');
 if(!p){if(!(E.sem[E.sel]>0)){const o=EN();if(!o.length){cola=[];return pop('No te quedan semillas: pásate por el puesto');}E.sel=o[0];}
  return trabaja('plantar',.16,()=>{E.sem[E.sel]--;E.pl[i]={k:E.sel,g:0,w:E.llu};fxp('#B07F4C');if(!E.sem[E.sel]){const o=EN(),ant=E.sel;cola=cola.filter(c=>c.t!=='pl'||E.pl[c.i]);if(o.length)E.sel=o[0];pop('Se acabaron las semillas de '+CUL[ant].n.toLowerCase()+(o.length?'. Ahora: '+CUL[E.sel].n.toLowerCase():''));}ui();guardar();});}
 const D=CUL[p.k];if(p.g>=D.d)return trabaja('coger',.16,()=>{const n=amigo('ines')&&Math.random()<.2?2:1;SON.toca('coger');dar(p.k,n);fx.push({x:x*16,y:y*16-8,t:0,k:p.k,n});fxp('#7CCB5A');if(D.r)p.g=D.d-D.r,p.w=p.w||E.llu;else E.pl[i]=null;ui();guardar();});
 if(!p.w)return trabaja('regar',.24,()=>{const m=E.mej.regadera||0,cx=i%HC,cy=Math.floor(i/HC);for(let j=0;j<nPl();j++){const q=E.pl[j];if(q&&Math.abs(j%HC-cx)<=(m?1:0)&&Math.abs(Math.floor(j/HC)-cy)<=(m>1?1:0)&&!q.w){q.w=true;const[a,b]=cerca(j);fx.push({x:a*16,y:b*16,t:0,c:'#7CC8FF'});}}cola=cola.filter(c=>c.t!=='pl'||util(c.i));guardar();});
 if(cola.length===0){const f=D.d-p.g;pop(D.n+': '+(f===1?'lista mañana':'faltan '+f+' días')+' (ya está regada)');}}
// Talar y picar: varios golpes seguidos
function golpea(tipo,i,x,y){if(!E[tipo][i])return;mira(x,y);let n=E.mej.herram?2:3;const da=()=>trabaja('golpe',.3,()=>{SON.toca('golpe');sacude={k:tipo,i,t:.25};fx.push({x:x*16,y:y*16-4,t:0,c:tipo==='arb'?'#C98A52':'#B5BECD'});if(--n>0)return da();
  E[tipo][i]=0;tiembla=.18;const k=tipo==='arb'?'madera':'piedra',c=2+(E.mej.herram?2:0)+(amigo('tomas')?1:0);dar(k,c);fx.push({x:x*16,y:y*16-8,t:0,k,n:c});
  if(tipo==='roc'){const r=Math.random(),j=r<.05?'amatista':r<.2?'cuarzo':'';if(j){dar(j);fx.push({x:x*16+6,y:y*16-14,t:-.3,k:j});pop('¡'+ITEM[j].n+'!');SON.toca('bien');}}ui();guardar();});da();}
function recoge(campoE,k,x,y,nada){return()=>{const n=E[campoE];if(!n)return pop(nada);E[campoE]=0;SON.toca('coger');dar(k,n);fx.push({x,y,t:0,k,n});ui();guardar();};}
function habla(n){n.quieto=6;n.anda=false;n.ruta=[];const d=Math.abs(pj.x-n.x)+Math.abs(pj.y-n.y);if(d>1.9){const q=junto(Math.round(n.x),Math.round(n.y));if(q)manda({t:'x',d:q,f:()=>charla(n)});return;}charla(n);}
function objeto(x,y){const z=E.z; // qué hay en la casilla: [destino, acción]
 const pi=pagAqui();if(pi>=0&&PAGS[pi].p[0]===x&&PAGS[pi].p[1]===y)return[[x,y],()=>lee(pi)];
 const c=E.campo.find(c=>(c.z||'granja')===z&&c.x===x&&c.y===y);if(c)return[[x,y],()=>{if(!E.campo.includes(c))return;E.campo=E.campo.filter(o=>o!==c);SON.toca('coger');dar(c.k);fx.push({x:x*16,y:y*16-6,t:0,k:c.k});guardar();}];
 if(E.mej.perro&&Math.abs(perro.x-x)<=.51&&Math.abs(perro.y-y)<=.51)return[null,()=>{fx.push({x:perro.x*16+4,y:perro.y*16-4,t:0,h:1});pop((E.perro||'Tu perro')+' mueve la cola');}];
 const n=gente.find(n=>Math.abs(n.x-x)<.8&&(Math.abs(n.y-y)<.8||Math.abs(n.y-1-y)<.6));if(n)return[junto(Math.round(n.x),Math.round(n.y))||[Math.round(pj.x),Math.round(pj.y)],()=>habla(n),n];
 if(z==='granja'){
  if(x<=3&&y<=2)return[[1,3],casaH];if(en(x,y,6,-1,3,4))return[[7,3],()=>tienda('sem')];if(x===4&&y<=2||x===4&&y===1)return[[4,3],tablon];
  if(E.mej.colmena&&x===9&&(y===2||y===3))return[[9,4],recoge('mie','miel',144,40,nEst()===3?'En invierno las abejas descansan':'La miel estará lista mañana')];
  const ar=ARB.findIndex(a=>a[0]===x&&(a[1]===y||a[1]===y+1));if(ar>=0)return[[ARB[ar][0]?8:1,ARB[ar][1]],()=>{if(!E.mej.frutales)return pop('Con la mejora «Árboles frutales» darán fruta');if(!E.fru[ar])return pop('Este árbol ya no tiene fruta. Mañana, quizá');E.fru[ar]=0;const k=FRUTA[nEst()];SON.toca('coger');dar(k);fx.push({x:x*16,y:ARB[ar][1]*16-8,t:0,k});ui();guardar();}];
  if(E.mej.gallinas&&x<=2&&y>=9&&y<=11&&!(y===9&&!E.hue))return[[3,11],recoge('hue','huevo',16,146,'Las gallinas ponen por la noche')];
  if(E.mej.vaca&&en(x,y,3,12,2,2))return[[2,13],recoge('lec','leche',56,196,'La vaca dará leche mañana')];
  if(gato&&gato.x===x&&gato.y===y)return[junto(x,y)||[x,y],()=>{fx.push({x:x*16+4,y:y*16-6,t:0,h:1});pop('Prrrrr…');}];
  if(esAgua(x,y)||y===12&&x>=5&&x<=6)return[[6,12],lanza];}
 if(z==='pueblo'){
  if(en(x,y,0,0,4,3))return[[1,3],()=>tienda('mej')];if(en(x,y,6,0,4,3))return[[7,3],horno];
  if(en(x,y,4,5,2,2))return[[4,7],()=>hecha('fuente')?deseo():obraH('fuente')];if(en(x,y,0,9,3,4))return[[2,13],()=>hecha('molino')?pop('El molino gira contento. Tus cultivos valen más'):obraH('molino')];
  if(en(x,y,7,9,3,4))return[[7,13],()=>hecha('quiosco')?fiesta():obraH('quiosco')];if(y>=14&&!hecha('puente'))return[[4,13],()=>obraH('puente')];if(en(x,y,7,8,1,1))return[[6,8],()=>pop('Se está bien aquí sentada')];}
 if(z==='bosque'){const a=PINOS.findIndex(a=>a[0]===x&&(a[1]===y||a[1]===y+1));if(a>=0)return[junto(...PINOS[a]),()=>E.arb[a]?golpea('arb',a,...PINOS[a]):pop('Está rebrotando. En un par de días lo tienes')];const r=ROCAS.findIndex(a=>a[0]===x&&a[1]===y);if(r>=0&&E.roc[r])return[junto(x,y),()=>golpea('roc',r,x,y)];}
 if(z==='bosque'&&en(x,y,6,0,2,2))return[[6,2],entraCueva];
 if(z==='pueblo'&&esFeria()&&en(x,y,5,10,2,2))return[[5,12],feria];
 if(z==='cueva'){const q=E.cue.esc;if(q&&q[0]===x&&q[1]===y)return[[x,y],baja];}
 if(z==='playa'){if(en(x,y,7,1,3,5))return[[8,6],()=>hecha('faro')?pop('El faro guía a los peces raros hasta tu caña'):obraH('faro')];if(esAgua(x,y)||en(x,y,4,10,2,2))return[[5,11],lanza];}
 return null;}
function lanza(){pj.dir=2;boya={t:1+Math.random()*2.2,pica:false};SON.toca('plantar');guia();}
const casilla=(px,py)=>[Math.floor((px/esc-bx)/16),Math.floor((py/esc-by)/16)];
function tocar(px,py){let[x,y]=casilla(px,py);x=Math.max(0,Math.min(C-1,x));y=Math.max(0,Math.min(R-1,y));
 if(boya){if(boya.pica){boya=null;pescar();return'';}boya=null;if(esAgua(x,y)){pop('Recoges el sedal');return'';}}
 if(obra>0&&obraT==='golpe'){obra=0;obraF=null;}
 if(E.z==='granja'&&en(x,y,HX,HY,HC,HR)&&!E.campo.some(c=>(c.z||'granja')==='granja'&&c.x===x&&c.y===y)){if(cola[0]&&cola[0].t!=='pl')cola=[];encola({t:'pl',i:(y-HY)*HC+x-HX});return'campo';}
 if(E.z==='cueva'){const q=rocaC(x,y);if(q){SON.toca('toque');const c={t:'x',r:[x,y],f:()=>picaC(q)};if(cola.length||obra>0){if(!cola.some(k=>k.r&&k.r[0]===x&&k.r[1]===y))encola(c);}else manda(c);return'cueva';}}
 const o=SAL[E.z].some(s=>s.x===x&&s.y===y&&(s.a!=='playa'||hecha('puente')))?null:objeto(x,y);if(o){SON.toca('toque');if(!o[0]){o[1]();return'';}if(o[2])o[2].quieto=5;manda({t:'x',d:o[0],f:o[1]});return'';}
 const s=SAL[E.z].find(s=>Math.abs(s.x-x)+Math.abs(s.y-y)<=(s.y===y||s.x===x?1:0)&&(s.a!=='playa'||hecha('puente')));if(s){manda({t:'x',d:[s.x,s.y],f:()=>viaja(s.a,s.p)});return'';}
 if(!solida(x,y))manda({t:'x',d:[x,y]});return'andar';}
let dedo=null;
const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top];};
cv.addEventListener('pointerdown',e=>{SON.abre();if(ocupado)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}const p=pos(e);dedo={x:p[0],y:p[1],m:tocar(...p),c:''};$('tira').classList.remove('show');});
// Arrastrar: por la huerta trabaja varios bancales; por el camino, te sigue el dedo
cv.addEventListener('pointermove',e=>{if(!dedo||ocupado)return;const p=pos(e);if(Math.hypot(p[0]-dedo.x,p[1]-dedo.y)<8)return;const[x,y]=casilla(...p),k=x+','+y;if(k===dedo.c)return;dedo.c=k;
 if(dedo.m==='campo'){if(en(x,y,HX,HY,HC,HR)){const i=(y-HY)*HC+x-HX;if(i<nPl()&&util(i)&&!(obra>0&&obraI===i))encola({t:'pl',i});}}else if(dedo.m==='cueva'){const q=rocaC(x,y);if(q&&!cola.some(k=>k.r&&k.r[0]===x&&k.r[1]===y))encola({t:'x',r:[x,y],f:()=>picaC(q)});}else if(dedo.m==='andar'&&!solida(x,y))manda({t:'x',d:[x,y]});});
['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,()=>{dedo=null;}));
// ================= Vecinos: pasean y se paran a charlar =================
const PASEO={pueblo:[[2,4],[6,4],[8,4],[3,6],[6,6],[3,8],[6,7],[2,9],[7,9],[4,9],[4,12],[1,5],[8,6]],playa:[[3,4],[5,6],[3,8],[6,8],[4,10]]};
const vive=k=>!(VEC[k].cap>E.cap);
function vecinos(){gente=E.hora>=22?[]:Object.keys(VEC).filter(k=>VEC[k].z===E.z&&vive(k)).map((id,i)=>{const s=PASEO[E.z][(E.dia*3+i*4)%PASEO[E.z].length];return{id,x:s[0],y:s[1],dir:0,ruta:[],t:2+i*2,quieto:0,anda:false};});}
function pasea(dt){for(const n of gente){n.anda=false;if(n.quieto>0){n.quieto-=dt;continue;}if(n.ruta.length){const[x,y]=n.ruta[0],dx=x-n.x,dy=y-n.y,d=Math.hypot(dx,dy),v=1.7*dt;n.anda=true;if(d>.01)n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?2:3):dy>0?0:1;if(d<=v){n.x=x;n.y=y;n.ruta.shift();}else{n.x+=dx/d*v;n.y+=dy/d*v;}continue;}
  n.t-=dt;if(n.t<0){n.t=3+Math.random()*6;n.dir=0;const s=PASEO[E.z][azar(PASEO[E.z].length)];if(!gente.some(o=>o!==n&&Math.hypot(o.x-s[0],o.y-s[1])<1.5))n.ruta=camino([n.x,n.y],s)||[];}}}
function paso(dt){reloj+=dt;if(!ocupado){const h0=E.hora;E.hora=Math.min(23.9,E.hora+dt/20);if(Math.floor(h0)!==Math.floor(E.hora)){ui();guardar();if(Math.floor(E.hora)===22){vecinos();pop('Es tarde. Cuando quieras, a dormir');}}}
 for(const f of fx)f.t+=dt*1.1;fx=fx.filter(f=>f.t<1);if(sacude&&(sacude.t-=dt)<=0)sacude=null;if(tiembla>0)tiembla-=dt;
 if(E.llu||nEst()===3){while(gotas.length<60)gotas.push({x:Math.random(),y:Math.random(),v:.8+Math.random()*.4});const nv=nEst()===3;for(const p of gotas){p.y+=dt*p.v*(nv?.12:1.5);p.x+=nv?Math.sin(reloj+p.v*20)*dt*.03:0;if(p.y>1){p.y=-.03;p.x=Math.random();}}}
 if(boya&&!ocupado){boya.t-=dt;if(!boya.pica&&boya.t<=0){boya.pica=true;boya.t=5;SON.toca('pica');pop('¡Pica! Toca donde sea');}else if(boya.pica&&boya.t<=0){boya=null;pop('Se fue. Prueba otra vez');}}
 pj.anda=false;if(obra>0){obra-=dt;if(obra<=0){obra=0;const f=obraF;obraF=null;f&&f();}}
 else if(!ocupado&&ruta.length){const[x,y]=ruta[0],dx=x-pj.x,dy=y-pj.y,d=Math.hypot(dx,dy),v=6.4*dt;pj.anda=true;if(d>.01)pj.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?2:3):dy>0?0:1;if(d<=v){pj.x=x;pj.y=y;ruta.shift();if(!ruta.length&&cola[0]&&cola[0].va)llega();}else{pj.x+=dx/d*v;pj.y+=dy/d*v;}}
 else if(cola.length&&!ocupado){sigue();if(cola[0]&&!ruta.length)llega();}
 if(E.mej.perro){const u=rastro[rastro.length-1];if(!u||Math.hypot(u[0]-pj.x,u[1]-pj.y)>.25)rastro.push([pj.x,pj.y]);perro.anda=false;let v=6*dt;while(rastro.length>5&&v>0){const[x,y]=rastro[0],dx=x-perro.x,dy=y-perro.y,d=Math.hypot(dx,dy);perro.anda=true;if(Math.abs(dx)>.02)perro.dir=dx>0?1:-1;if(d<=v){perro.x=x;perro.y=y;rastro.shift();v-=d;}else{perro.x+=dx/d*v;perro.y+=dy/d*v;v=0;}}}
 pasea(dt);
 gall.forEach(a=>{a.t-=dt;if(a.t<0){a.t=1.5+Math.random()*4;a.vx=Math.random()<.5?0:(Math.random()*2-1)*9;a.vy=a.vx?(Math.random()*2-1)*6:0;}a.x=Math.max(2,Math.min(30,a.x+a.vx*dt));a.y=Math.max(192,Math.min(222,a.y+a.vy*dt));if(a.vx)a.dir=a.vx;});}
// ================= Pesca =================
const pc=$('pc'),pg=pc.getContext('2d');let ps=null,mant=false;
function queSale(){const e=nEst(),L=Object.keys(PEZ).filter(k=>PEZ[k].z===E.z&&(!PEZ[k].e||PEZ[k].e.includes(e))&&(!PEZ[k].noche||noche())),ra=(1+(E.mej.cana||0)*.6)*(hecha('faro')?2:1),pe=k=>PEZ[k].p*(PEZ[k].p<=10?ra:1);let r=Math.random()*L.reduce((a,k)=>a+pe(k),0);for(const k of L){r-=pe(k);if(r<=0)return k;}return L[0];}
function pescar(){const k=queSale(),z=88+30*(E.mej.cana||0)+(amigo('andres')?18:0);ocupado=true;mant=false;ps={k,z,b:320-z,vb:0,p:240,obj:200,t:0,av:.35,m:PEZ[k].m};$('pesca').classList.add('show');}
$('pesca').addEventListener('pointerdown',e=>{e.preventDefault();mant=true;});['pointerup','pointercancel','pointerleave'].forEach(t=>$('pesca').addEventListener(t,()=>{mant=false;}));
function pasoPesca(dt){const s=ps;s.t-=dt;if(s.t<=0){s.t=.6+Math.random()*1.3/s.m;s.obj=30+Math.random()*280;}s.p+=(s.obj-s.p)*dt*1.7*s.m;
 s.vb+=(mant?-620:520)*dt;s.vb*=.985;s.b+=s.vb*dt;if(s.b<6){s.b=6;s.vb*=-.2;}if(s.b>334-s.z){s.b=334-s.z;s.vb*=-.25;}
 const dn=s.p>s.b&&s.p<s.b+s.z;s.av+=dt*(dn?.32:-.14);
 pg.clearRect(0,0,150,340);const G=pg.createLinearGradient(0,0,0,340);G.addColorStop(0,'#5DB4FF');G.addColorStop(1,'#1F5FA8');pg.fillStyle=G;pg.fillRect(0,0,150,340);
 pg.fillStyle='rgba(255,255,255,.25)';for(let i=0;i<6;i++)pg.fillRect(8+(i*31)%130,340-((reloj*40+i*70)%340),4,4);
 pg.fillStyle='rgba(10,30,70,.35)';pg.fillRect(34,4,60,332);pg.fillStyle=dn?'#7CE07A':'#5AA84B';pg.beginPath();pg.roundRect(36,s.b,56,s.z,10);pg.fill();pg.fillStyle='rgba(255,255,255,.35)';pg.fillRect(42,s.b+6,8,s.z-12);
 pg.imageSmoothingEnabled=false;pg.drawImage(IC[E.alb[s.k]?s.k:'sombra'],40,s.p-24+Math.sin(reloj*9)*2,48,48);
 pg.fillStyle='rgba(10,30,70,.45)';pg.fillRect(112,4,20,332);const a=Math.max(0,Math.min(1,s.av));pg.fillStyle=`hsl(${a*120},75%,55%)`;pg.fillRect(114,334-328*a,16,328*a);
 if(s.av>=1||s.av<=0){const ok=s.av>=1;ps=null;ocupado=false;$('pesca').classList.remove('show');if(ok){SON.toca('bien');const nu=dar(s.k);fx.push({x:pj.x*16,y:pj.y*16-22,t:-.3,k:s.k});if(!nu)pop('¡'+PEZ[s.k].n+'! Vale '+PEZ[s.k].v+' monedas');guardar();}else{SON.toca('mal');pop('Se escapó. Habrá más');}}}
// ================= Hojas =================
const el=(t,c,x)=>{const d=document.createElement(t);if(c)d.className=c;if(x!==undefined)d.textContent=x;return d;};
const ico=(c,n=16)=>{const k=document.createElement('canvas');k.width=k.height=n;k.getContext('2d').drawImage(c,Math.max(0,(n-c.width)/2|0),Math.max(0,n-c.height));return k;};
function hoja(t,tabs,act){$('hT').textContent=t;const b=$('hTabs');b.innerHTML='';b.style.display=tabs?'':'none';(tabs||[]).forEach(([id,n,f])=>{const x=el('button',id===act?'on':'',n);x.onclick=f;b.appendChild(x);});const L=$('hL'),k=t.split(' ·')[0]+act,y=L.dataset.k===k?L.scrollTop:0;L.innerHTML='';L.dataset.k=k;requestAnimationFrame(()=>L.scrollTop=y);$('hoja').classList.add('show');$('tira').classList.remove('show');document.querySelectorAll('.pop').forEach(p=>p.remove());ocupado=true;return L;}
function cierra(){$('hoja').classList.remove('show');ocupado=false;ui();guardar();const f=alCerrar;alCerrar=null;if(f)f();}
$('hX').onclick=cierra;$('hoja').addEventListener('pointerdown',e=>{if(e.target===$('hoja'))cierra();});
function fila(L,c,n,s,...bs){const f=el('div','it');if(c)f.appendChild(ico(c));const d=el('div','',n);d.appendChild(el('small','',s));f.appendChild(d);bs.forEach(([t,fn,off,cl])=>{const b=el('button',cl||'',t);b.disabled=!!off;b.onclick=fn;f.appendChild(b);});L.appendChild(f);return f;}
const txt=(L,t)=>{const p=el('p','txt',t);L.appendChild(p);return p;};
const accion=(L,t,f,off)=>{const b=el('button','accion',t);b.disabled=!!off;b.onclick=f;L.appendChild(b);return b;};
const vende=()=>lleva().filter(k=>!ITEM[k].hist);
const lleva=()=>Object.keys(ITEM).filter(k=>E.inv[k]>0);
const TABS=()=>[['sem','Semillas',()=>tienda('sem')],['ven','Vender',()=>tienda('ven')],['mej','Mejoras',()=>tienda('mej')]];
const guardado=k=>{let n=E.ped&&E.ped.k===k?E.ped.n:0;for(const o of OBR)if(!hecha(o.id)&&o.pide[k])n+=Math.max(0,o.pide[k]-((E.obr[o.id]||{})[k]||0));return Math.min(E.inv[k]||0,n);};
function tienda(a){const L=hoja((E.z==='pueblo'?'Taller de Tomás':'Tienda')+' · '+E.din.toLocaleString('es-ES')+' monedas',TABS(),a),ot=()=>{ui();guardar();tienda(a);};
 if(a==='sem'){const q=DIAS-(E.dia-1)%DIAS;txt(L,(E.mej.semillero?'Semillas de todo el año. ':'Semillas de '+EST[nEst()].toLowerCase()+'. ')+(q===1?'Hoy es el último día de la estación.':'Quedan '+q+' días de estación.')+' Lo plantado no se pierde al cambiar.');
  for(const k in CUL){const D=CUL[k];if(D.e!==nEst()&&!E.mej.semillero)continue;const c=n=>()=>{SON.toca('moneda');E.din-=D.s*n;E.sem[k]=(E.sem[k]||0)+n;E.sel=k;ot();};fila(L,IC[k],D.n+' · '+D.s,D.d+' días, se vende a '+precio(k)+(D.r?' y vuelve a dar cada '+D.r:'')+'. Tienes '+(E.sem[k]||0),['+1',c(1),E.din<D.s],['+6',c(6),E.din<D.s*6]);}}
 if(a==='ven'){const ks=vende();if(!ks.length)txt(L,'No llevas nada que vender. Cosecha, pesca o recoge lo que veas por el campo.');
  else{const tot=ks.reduce((s,k)=>s+(ITEM[k].mat?0:(E.inv[k]-guardado(k))*precio(k)),0),ap=ks.some(k=>guardado(k)||ITEM[k].mat);const b=accion(L,'Vender todo por '+tot,()=>{ks.forEach(k=>{if(!ITEM[k].mat)E.inv[k]=guardado(k);});E.vend=1;cobra(tot);ot();},!tot);if(ap)txt(L,'Se queda en la mochila lo que piden en el tablón y en las obras, y los materiales.');
   ks.forEach(k=>fila(L,IC[k],ITEM[k].n+' × '+E.inv[k],precio(k)+' cada unidad'+(guardado(k)?' · te hace falta '+guardado(k):''),['1',()=>{E.inv[k]--;E.vend=1;cobra(precio(k));ot();}],['Todo',()=>{const n=E.inv[k];E.inv[k]=0;E.vend=1;cobra(n*precio(k));ot();}]));}}
 if(a==='mej')for(const m of MEJ){const n=E.mej[m.id]||0,fin=n>=m.max,p=m.c[Math.min(n,m.c.length-1)];fila(L,{PERRO:PERRO[0],GATO,FAROL}[m.i]||IC[m.i],m.n+(m.max>1?' '+n+'/'+m.max:''),fin?'Ya lo tienes':m.t[Math.min(n,m.t.length-1)],[fin?'✓':String(p),()=>{SON.toca('bien');E.din-=p;E.mej[m.id]=n+1;if(m.id==='gallinas')E.hue=Math.max(E.hue,1);if(m.id==='vaca')E.lec=1;if(m.id==='colmena'&&nEst()!==3)E.mie=1;if(m.id==='frutales')E.fru=[1,1,1,1];bichos();if(solida(Math.round(pj.x),Math.round(pj.y))){pj.x=4;pj.y=E.z==='granja'?9:8;}if(m.id==='perro')return bautizo();ot();},fin||E.din<p]);}}
function bautizo(){perro={x:pj.x,y:pj.y,dir:1};rastro=[];const L=hoja('Tu perro');txt(L,'¿Cómo se llama?');const i=el('input');i.maxLength=14;i.placeholder='Nombre';L.appendChild(i);accion(L,'Listo',()=>{E.perro=i.value.trim();i.blur();cierra();pop('¡Hola, '+(E.perro||'perro')+'!');});guardar();}
function mochila(a='cos'){const D=a==='obr'||a==='met',T=D?DTABS():[['cos','Llevo',()=>mochila('cos')],['alb','Álbum',()=>mochila('alb')]],L=hoja(D?'Diario':'Mochila',T,a);
 if(a==='cos'){const ks=lleva();if(!ks.length)txt(L,'Está vacía.');ks.forEach(k=>fila(L,IC[k],ITEM[k].n+' × '+E.inv[k],'Vale '+precio(k)+(guardado(k)?' · te hace falta '+guardado(k):'')));}
 if(a==='obr'){txt(L,'El valle está algo descuidado. Con cinco obras vuelve a la vida, y cada una te da algo a cambio.');OBR.forEach(o=>{const ok=hecha(o.id),cer=o.z==='playa'&&!hecha('puente');fila(L,null,(ok?'✓ ':'')+o.n,ok?o.da.replace('Podrás','Ya puedes'):faltan(o)+'. '+o.da,[ok?'Hecho':'Ver',()=>obraH(o.id),ok||cer]);});
  txt(L,'Vecinos');for(const k in VEC){if(!vive(k))continue;const v=VEC[k],f=fila(L,GENTE[k][0][0],v.n+', '+v.o,v.z==='playa'&&!hecha('puente')?'Vive en la playa':'♥'.repeat(cora(k))+'♡'.repeat(5-cora(k))+(amigo(k)?' · '+v.don:''));const c=ico(GENTE[k][0][0],24);f.replaceChild(c,f.firstChild);}}
 if(a==='alb'){const ks=Object.keys(ITEM),nt=txt(L,'Has descubierto '+ks.filter(k=>E.alb[k]).length+' de '+ks.length+'. Toca uno para ver dónde se consigue.');nt.className='txt fijo';const d=el('div','alb');ks.forEach(k=>{const x=el('button',E.alb[k]?'':'no');x.setAttribute('aria-label',E.alb[k]?ITEM[k].n:'Sin descubrir');x.appendChild(ico(IC[k]));const t=el('span','',E.alb[k]?ITEM[k].n+' '+E.alb[k]:'¿?');t.style.display='block';x.appendChild(t);x.onclick=()=>{nt.textContent=(E.alb[k]?ITEM[k].n:'Sin descubrir')+': '+donde(k);};d.appendChild(x);});L.appendChild(d);}
 if(a==='met')METAS.map((m,i)=>[m,i,E.metas.includes(i),Math.min(m[1](),m[2])]).sort((a,b)=>(a[2]-b[2])||((b[3]>=b[0][2])-(a[3]>=a[0][2]))).forEach(([m,i,ya,v])=>fila(L,null,m[0],ya?'Conseguida':v+' de '+m[2]+' · premio '+m[3],[ya?'✓':'Cobrar',()=>{E.metas.push(i);cobra(m[3]);ui();guardar();mochila('met');},ya||v<m[2]]));}
function donde(k){const es=e=>e.map(x=>EST[x].toLowerCase()).join(', ');if(CUL[k])return'se siembra. Semillas en '+EST[CUL[k].e].toLowerCase()+'.';if(PEZ[k]){const p=PEZ[k];return'se pesca en '+(p.z==='playa'?'el mar':'el estanque de la granja')+(p.noche?' a partir de las 20:00':p.e?' en '+es(p.e):' todo el año')+(p.p<8?'. Es muy raro.':'.');}
 if(COC[k])return'se cocina en casa'+(sabe(k)?'.':'. Te enseña la receta '+VEC[COC[k].q[0]].n+' con '+COC[k].q[1]+(COC[k].q[1]===1?' corazón.':' corazones.'));if(k==='huevo')return'lo ponen las gallinas.';if(k==='leche')return'la da la vaca.';if(k==='miel')return'sale de la colmena.';if(k==='madera')return'talando en el bosque.';if(k==='lente')return'está en el nivel 10 de la cueva.';if(['topacio','ambar','fosil','esmeralda'].includes(k))return'picando rocas en la cueva del bosque'+(k==='esmeralda'?', del nivel 7 para abajo.':'.');
 if(k==='piedra'||k==='cuarzo'||k==='amatista')return'picando rocas en el bosque y en la cueva'+(k==='piedra'?'.':', con suerte.');
 const o=OTR[k];if(o.a>=0)return'en los árboles frutales, en '+EST[o.a].toLowerCase()+'.';return'aparece en '+{granja:'la granja',bosque:'el bosque',playa:'la playa'}[o.z]+(o.e?', en '+es(o.e):'')+(k==='perla'?', muy de vez en cuando.':'.');}
function tablon(){E.tab=1;const L=hoja('Tablón'),p=E.ped;if(!p)return txt(L,'Hoy no hay encargos. Mañana saldrá otro.');const t=E.inv[p.k]||0;txt(L,p.q+' necesita '+p.n+' × '+ITEM[p.k].n.toLowerCase()+'. Paga '+p.pago+' monedas, casi el doble que la tienda.');
 fila(L,IC[p.k],'Llevas '+Math.min(t,p.n)+' de '+p.n,p.fin<=E.dia?'Hoy es el último día':'Hasta dentro de '+(p.fin-E.dia)+(p.fin-E.dia===1?' día':' días'));accion(L,'Entregar',()=>{E.inv[p.k]-=p.n;cobra(p.pago);if(p.vec)quiere(p.vec,3);E.ped=null;E.enc++;cierra();pop('¡Gracias! +'+p.pago+' monedas');},t<p.n);}
// ---------- Casa: dormir y cocinar ----------
function casaH(a){a=a==='coc'?'coc':'dor';const L=hoja('Casa',[['dor','Dormir',()=>casaH('dor')],['coc','Cocinar',()=>casaH('coc')]],a);
 if(a==='dor'){const s=E.pl.filter(p=>p&&!p.w&&p.g<CUL[p.k].d).length;txt(L,s&&!E.llu?(s===1?'Queda un cultivo sin regar: no crecerá esta noche, pero no se estropea.':'Quedan '+s+' cultivos sin regar: no crecerán esta noche, pero no se estropean.'):'Todo en orden. ¿Dormimos hasta mañana?');accion(L,'Dormir',()=>{cierra();dormir();});return;}
 const ks=Object.keys(COC),si=ks.filter(sabe),no=ks.length-si.length,pue=k=>Object.entries(COC[k].i).every(([i,n])=>(E.inv[i]||0)>=n);si.sort((a,b)=>pue(b)-pue(a)).forEach(k=>fila(L,IC[k],COC[k].n+(E.inv[k]?' × '+E.inv[k]:''),Object.entries(COC[k].i).map(([i,n])=>Math.min(E.inv[i]||0,n)+'/'+n+' '+ITEM[i].n.toLowerCase()).join(', ')+'. Vale '+precio(k),['Hacer',()=>{for(const i in COC[k].i)E.inv[i]-=COC[k].i[i];SON.toca('bien');const nu=dar(k,1,true);guardar();casaH('coc');pop(nu?'Nuevo en tu álbum: '+COC[k].n:COC[k].n+' en la mochila');},!pue(k)]));
 if(no)txt(L,'Te faltan '+no+' recetas. Te las enseñan los vecinos cuando os hacéis amigos.');}
function horno(){const L=hoja('Panadería de Rosa');txt(L,'Aquí los platos cocinados se pagan un 25 % más que en el puesto.');const ks=Object.keys(COC).filter(k=>E.inv[k]>0),p=k=>Math.round(precio(k)*1.25);if(!ks.length)txt(L,'No llevas ningún plato. Se cocinan en casa.');ks.forEach(k=>fila(L,IC[k],COC[k].n+' × '+E.inv[k],p(k)+' cada uno'+(guardado(k)?' · te hace falta para el quiosco':''),['Vender',()=>{E.inv[k]--;E.hor++;cobra(p(k));ui();guardar();horno();}]));}
// ---------- Obras ----------
const faltan=o=>{const h=E.obr[o.id]||{},L=Object.entries(o.pide).map(([k,n])=>(h[k]||0)+'/'+n+' '+ITEM[k].n.toLowerCase());if(o.din)L.push((h.din||0)+'/'+o.din+' monedas');return L.join(', ');};
function obraH(id){const o=OBR.find(o=>o.id===id),h=E.obr[id]=E.obr[id]||{},L=hoja(o.n);txt(L,o.da+' Puedes ir trayendo las cosas poco a poco.');let puede=false,lejos=E.z!==o.z;
 for(const k in o.pide){const n=o.pide[k],v=h[k]||0,t=Math.min(E.inv[k]||0,n-v);if(t)puede=true;fila(L,IC[k],ITEM[k].n+' '+v+'/'+n,v>=n?'Completo':t?'Llevas '+t+' para dar':'Dónde: '+donde(k),...(v>=n?[['✓',()=>{},true]]:[]));}
 if(o.din){const v=h.din||0,t=Math.min(E.din,o.din-v);if(t)puede=true;const f=fila(L,null,'Monedas '+v+'/'+o.din,v>=o.din?'Completo':'Tienes '+E.din);}
 if(lejos)return txt(L,'Está en '+(o.z==='playa'?'la playa':'el pueblo')+'. Acércate para entregar.');
 const pon=din=>{for(const k in o.pide){const t=Math.min(E.inv[k]||0,o.pide[k]-(h[k]||0));if(t){E.inv[k]-=t;h[k]=(h[k]||0)+t;}}if(din){const t=Math.min(E.din,o.din-(h.din||0));E.din-=t;h.din=(h.din||0)+t;}
  if(Object.keys(o.pide).every(k=>(h[k]||0)>=o.pide[k])&&(h.din||0)>=o.din){h.ok=1;cierra();SON.toca('obra');tiembla=.3;fK='';confeti();pop('¡'+o.n+' ya está! '+o.da);if(id==='quiosco')setTimeout(fiesta,1600);return;}SON.toca('plantar');guardar();ui();obraH(id);};
 const mat=Object.keys(o.pide).some(k=>Math.min(E.inv[k]||0,o.pide[k]-(h[k]||0))>0),fd=o.din-(h.din||0);
 accion(L,o.din?'Dar los materiales':'Entregar lo que llevo',()=>pon(false),!mat);if(fd>0)accion(L,'Dar '+Math.min(E.din,fd)+' monedas',()=>pon(true),!E.din);}
function deseo(){if(E.des===E.dia)return pop('Ya has pedido el deseo de hoy');E.des=E.dia;const r=Math.random();SON.toca('bien');if(r<.5){const n=20+azar(6)*10;cobra(n);pop('La fuente te devuelve '+n+' monedas');}else{const e=nEst(),ks=Object.keys(CUL).filter(k=>CUL[k].e===e),k=ks[azar(ks.length)];if(r<.85){E.sem[k]=(E.sem[k]||0)+4;pop('La fuente te regala 4 semillas de '+CUL[k].n.toLowerCase());}else{dar('cuarzo');pop('¡Un cuarzo en el fondo de la fuente!');}}ui();guardar();}
function fiesta(){confeti();SON.toca('obra');fx.push(...gente.map(n=>({x:n.x*16+4,y:n.y*16-14,t:0,h:1})));pop('¡Suena la música en el quiosco!');}
// ---------- Charlar y regalar ----------
function quiere(k,n){const a=cora(k);E.ami[k]=(E.ami[k]||0)+n;const b=cora(k),o=[];for(let c=a+1;c<=b;c++){const r=Object.keys(COC).find(x=>COC[x].q&&COC[x].q[0]===k&&COC[x].q[1]===c);if(r)o.push('Te enseña a cocinar '+COC[r].n.toLowerCase()+'.');if(REGALO[c]){E.din+=REGALO[c].din;o.push('Te regala '+REGALO[c].din+' monedas.');}if(c===5)o.push('A partir de ahora: '+VEC[k].don.toLowerCase()+'.');}if(b>a){SON.toca('bien');o.unshift(VEC[k].n+' y tú: '+b+(b===1?' corazón.':' corazones.'));}return o;}
function charla(n,men,extra){const k=n.id,v=VEC[k];n.quieto=6;mira(n.x,n.y);n.dir=pj.dir===0?1:pj.dir===1?0:pj.dir===2?3:2;let nov=extra||[];if(!men&&E.hab[k]&&escAmigo(n))return;
 if(!men){if(!E.hab[k]){E.hab[k]=1;E.nh++;nov=quiere(k,1);fx.push({x:n.x*16+4,y:n.y*16-14,t:0,h:1});const hi=(HILO[E.cap]||{})[k],hk=k+'h'+E.cap;if(hi&&!E.ele[hk]){E.ele[hk]=1;men=hi;}else men=Math.random()<.2?SALUDO[nEst()]:v.d[(E.dia+k.length)%v.d.length];}else men=v.d[azar(v.d.length)];}
 const L=hoja(v.n),c=el('div','cara'),m=document.createElement('canvas');m.width=18;m.height=15;m.getContext('2d').drawImage(GENTE[k][0][0],0,-1);c.appendChild(m);const d=el('div');d.appendChild(el('b','','«'+men+'»'));d.appendChild(el('small','','♥'.repeat(cora(k))+'♡'.repeat(5-cora(k))));c.appendChild(d);L.appendChild(c);nov.forEach(t=>L.appendChild(el('p','txt nov',t)));
 if([2,4].some(c=>cora(k)>=c&&!(k+c in E.ele)&&ESC[k+c]))accion(L,'¿Qué me cuentas?',()=>escAmigo(n));
 if(E.reg[k])txt(L,'Hoy ya le has hecho un regalo.');else accion(L,'Hacer un regalo',()=>regala(n),!vende().length);accion(L,'Hasta luego',cierra);guardar();}
function regala(n){const k=n.id,v=VEC[k],L=hoja('¿Qué le das a '+v.n+'?');E.gus=E.gus||{};vende().forEach(i=>{const s=E.gus[k+i];fila(L,IC[i],ITEM[i].n+' × '+E.inv[i],s===2?'Le encanta':s===1?'Le gusta':s===0?'Ni fu ni fa':'¿Le gustará?',['Dar',()=>{E.inv[i]--;E.reg[k]=1;E.nr++;const g=v.am.includes(i)?2:v.gu.includes(i)?1:0;E.gus[k+i]=g;const nov=quiere(k,[1,3,5][g]);fx.push({x:n.x*16+4,y:n.y*16-14,t:0,h:1});SON.toca(g?'bien':'toque');charla(n,['Anda, gracias. Ya le encontraré un sitio.','¡Qué detalle! Me gusta mucho.','¡No me lo creo! ¡Es lo que más me gusta!'][g],nov);}]);});accion(L,'Volver',()=>charla(n));}
// ---------- Mapa ----------
function mapa(){const L=hoja('¿Adónde vamos?');const D={granja:'Tu casa, la huerta, el puesto y el estanque',pueblo:'Vecinos, taller, panadería y obras',bosque:'Madera, piedra, setas y moras',playa:'Pesca de mar, conchas y el faro'};
 for(const z in LUG){const ce=z==='playa'&&!hecha('puente'),aq=E.z===z;fila(L,{granja:IC.zanahoria,pueblo:TABL,bosque:IC.madera,playa:IC.caracola}[z],LUG[z],ce?'Antes hay que arreglar el puente del pueblo':D[z],[aq?'Aquí':'Ir',()=>{cierra();viaja(z);},ce||aq]);}}
// ================= Pasar el día =================
function amanece(){const e0=nEst();for(const p of E.pl)if(p){if(p.w&&p.g<CUL[p.k].d)p.g++;p.w=false;}
 E.dia++;E.hora=7;E.hab={};E.reg={};tareas();const e=nEst();E.llu=e!==3&&E.dia>2&&Math.random()<.2;if(E.llu||E.mej.aspersor)for(const p of E.pl)if(p)p.w=true;
 const h=E.mej.gallinas||0;if(h)E.hue=Math.min(12,E.hue+h);if(E.mej.vaca)E.lec=Math.min(3,E.lec+1);if(E.mej.colmena&&e!==3)E.mie=Math.min(3,E.mie+1);if(E.mej.frutales)E.fru=E.fru.map(f=>f||Math.random()<.6?1:0);E.arb=E.arb.map(a=>a||Math.random()<.7?1:0);E.roc=E.roc.map(a=>a||Math.random()<.7?1:0);if(!E.ped||E.ped.fin<E.dia)pedido();campo();bichos();
 const L=E.pl.filter(p=>p&&p.g>=CUL[p.k].d).length,o=[];if(esFeria())o.push('¡Hoy hay feria en la plaza del pueblo! Tema: '+FERIA[e][0]+'.');else if(E.dia%DIAS===DIAS-1)o.push('Mañana es la feria: '+FERIA[e][0]+'.');if(E.gan)o.push('Ayer ganaste '+E.gan.toLocaleString('es-ES')+' monedas.');E.gan=0;if(e!==e0){E.fru=E.mej.frutales?[1,1,1,1]:[0,0,0,0];o.push('Empieza '+(e?'el ':'la ')+EST[e].toLowerCase()+': hay semillas nuevas.');}if(L)o.push(L===1?'Una planta lista para cosechar.':L+' plantas listas para cosechar.');if(E.llu)o.push('Llueve: hoy no hace falta regar.');const r=[h&&'huevos',E.mej.vaca&&'leche',E.mie&&'miel'].filter(Boolean);if(r.length)o.push('Tienes '+r.join(', ').replace(/, ([^,]*)$/,' y $1')+' por recoger.');return o;}
function dormir(){if(ocupado)return;ocupado=true;cola=[];ruta=[];boya=null;obra=0;obraF=null;SON.toca('noche');const N=$('noche');N.innerHTML='';N.classList.add('show');setTimeout(()=>{const o=amanece();E.z='granja';pj.x=1;pj.y=3;pj.dir=0;perro={x:2,y:3,dir:1};rastro=[];vecinos();N.append('Día '+E.dia+' · '+EST[nEst()]);N.append(el('small','',o.join(' ')||'Un día tranquilo por delante.'));N.append(el('small','toca','Toca para seguir'));ui();guardar();let ya=false;const sal=()=>{if(ya)return;ya=true;N.onclick=null;N.classList.remove('show');ocupado=false;};N.onclick=sal;setTimeout(sal,4500);},450);}
function bichos(){E.campo=E.campo.filter(c=>!solida(c.x,c.y,c.z||'granja'));gall=Array.from({length:E.mej.gallinas||0},()=>({x:4+Math.random()*24,y:194+Math.random()*26,t:Math.random()*3,vx:0,vy:0,dir:1}));gato=E.mej.gato?[{x:5,y:3},{x:4,y:10},{x:5,y:10},{x:3,y:9},{x:7,y:10}][E.dia%5]:null;}
// ================= Guía y objetivo: siempre hay algo que hacer =================
const GUIA=[['Pasa el dedo por la tierra marrón para sembrar.',()=>E.pl.filter(p=>p).length>=3||E.dia>1],
 ['Tienen sed: pasa otra vez el dedo para regarlas.',()=>E.pl.some(p=>p)&&E.pl.every(p=>!p||p.w)||E.dia>1],
 ['Pulsa Dormir. Lo regado crece por la noche.',()=>E.dia>1],
 ['Riega y duerme otra vez. La zanahoria tarda dos días.',()=>E.pl.some(p=>p&&p.g>=CUL[p.k].d)||suma(CUL)>0],
 ['¡Listas! Pasa el dedo para cosecharlas.',()=>suma(CUL)>0],
 ['Toca el puesto de rayas: vende y compra semillas.',()=>E.vend],
 ['Toca el estanque para pescar. Cuando pique, toca otra vez.',()=>suma(PEZ)>0],
 ['Sal por la flecha izquierda: en el bosque hay madera.',()=>E.alb.madera||E.z==='bosque'],
 ['Toca un árbol para talarlo y una roca para picarla.',()=>E.alb.madera&&E.alb.piedra],
 ['Ve al pueblo por la flecha derecha y saluda a alguien.',()=>Object.keys(E.ami).length>0]];
function objetivo(){const a=actual();if(!a){if(cap())return'';if(hoyLista())return'✓ Tarea del día lista: toca Diario';return esFeria()&&E.fer!==E.dia?'Hoy hay feria en la plaza':'';}const[o]=a;return lista(o)?'✓ '+o.n+'. ¡Toca para cobrar!':o.n+(o.m>1?' · '+Math.min(o.v(),o.m)+'/'+o.m:'');}
function guia(){while(E.guia<GUIA.length&&GUIA[E.guia][1]())E.guia++;const v=E.guia<GUIA.length&&!ocupado;$('guia').classList.toggle('show',v);if(v)$('guia').firstChild.textContent=GUIA[E.guia][0];
 const t=!v&&!ocupado&&!boya&&!$('tira').classList.contains('show')?objetivo():'';$('meta').classList.toggle('show',!!t);const li=t.startsWith('✓');$('meta').classList.toggle('listo',li);if(t&&$('meta').dataset.t!==t){if(li)SON.toca('bien');$('meta').dataset.t=t;$('meta').textContent=t;}
 if(E.guia>=GUIA.length&&!ocupado&&cap()&&cap().o.every((_,i)=>cobrada(i)))finCap();}
$('guia').lastChild.onclick=()=>{E.guia=GUIA.length;guia();guardar();};$('meta').onclick=()=>{SON.abre();if(!ocupado){const a=actual();if(a&&lista(a[0]))cobraM(a[1]);else diario(a?'his':'hoy');}};$('bDia').onclick=()=>{SON.abre();if(!ocupado)diario('his');};
setInterval(guia,300);
// ---------- Semillas a un toque ----------
function tira(){const T=$('tira');if(T.classList.contains('show'))return T.classList.remove('show');T.innerHTML='';EN().forEach(k=>{const b=el('button',k===E.sel?'on':'');b.setAttribute('aria-label',CUL[k].n);b.appendChild(ico(SEM[k]));b.appendChild(el('span','',CUL[k].n+' '+E.sem[k]));b.onclick=()=>{E.sel=k;SON.toca('toque');T.classList.remove('show');ui();guardar();};T.appendChild(b);});
 const b=el('button','','Comprar');b.onclick=()=>{T.classList.remove('show');const f=()=>manda({t:'x',d:[7,3],f:()=>tienda('sem')});if(E.z==='granja')f();else{viaja('granja');setTimeout(f,260);}};T.appendChild(b);T.classList.add('show');}
function ui(){$('bDia').classList.toggle('aviso',cobrable()||!!hoyLista()||!!(cap()&&cap().o.some((o,i)=>!cobrada(i)&&lista(o))));$('lugar').textContent=nomLug();$('wrap').className=E.z;$('dia').textContent=E.z==='cueva'?'Luz para '+Math.max(0,LUZ()-(E.cue.g||0))+' rocas':EST[nEst()]+' '+((E.dia-1)%DIAS+1)+' · '+String(Math.floor(E.hora)).padStart(2,'0')+':00';$('din').textContent=E.din.toLocaleString('es-ES')+' 🪙';
 const b=$('bSem'),c=b.querySelector('canvas'),x=c.getContext('2d'),k=E.sem[E.sel]>0?E.sel:EN()[0];x.clearRect(0,0,16,16);c.style.display=k?'':'none';if(k)x.drawImage(SEM[k],0,0);b.querySelector('span').textContent=k?'× '+E.sem[k]:'Semillas';}
const son=()=>{$('bSon').textContent=SON.on?'♪':'♪̸';$('bSon').classList.toggle('no',!SON.on);$('bSon').setAttribute('aria-label',SON.on?'Quitar el sonido':'Poner el sonido');};
$('bSon').onclick=()=>{SON.cambia();son();};
$('bSem').onclick=()=>{SON.abre();if(!ocupado)tira();};$('bMoc').onclick=()=>{SON.abre();if(!ocupado)mochila('cos');};$('bMap').onclick=()=>{SON.abre();if(!ocupado)mapa();};$('bDor').onclick=()=>{SON.abre();if(!ocupado)casaH('dor');};
// ================= Arranque =================
{const s=LS.json('saveGranja');E=s&&s.v===1&&Array.isArray(s.pl)?{...nuevo(),...s}:nuevo();if(!s||!E.campo.some(c=>c.z))campo();if(!E.ped)pedido();if(E.ped&&!ITEM[E.ped.k])pedido();
if(s&&s.guia===undefined)E.guia=E.dia>2?7:0;if(E.z==='playa'){pj.x=4;pj.y=5;}if(E.z==='pueblo'){pj.x=4;pj.y=8;}if(E.z==='bosque'){pj.x=7;pj.y=8;}if(E.z==='cueva'){pj.x=4;pj.y=12;}perro={x:pj.x,y:pj.y,dir:1};}
tareas();bichos();vecinos();ui();son();guardar();
if(!E.intro)escena(INTRO,()=>{E.intro=1;guardar();if(E.guia>=GUIA.length)abreCap();},'Una carta');
let ult=0;function bucle(t){const dt=Math.min(.05,(t-ult)/1000||0);ult=t;if(!document.hidden&&W&&cv.clientWidth){paso(dt);if(ps)pasoPesca(dt);dibuja();}requestAnimationFrame(bucle);}
requestAnimationFrame(bucle);
addEventListener('message',e=>{if(e.data==='pause'){mant=false;SON.para();guardar();}});addEventListener('pointerdown',()=>SON.sigue(),true);addEventListener('pagehide',guardar);document.addEventListener('visibilitychange',()=>{if(document.hidden)SON.para();});
