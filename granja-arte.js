// Dibujos de la Granja: todo se pinta con píxeles, sin imágenes externas
const mk=(w,h,f,borde)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
 const q={R:(x,y,a,b,col)=>{g.fillStyle=col;g.fillRect(x,y,a,b);},O:(x,y,r,col)=>{g.fillStyle=col;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+r*.6)g.fillRect(x+i,y+j,1,1);},g};f(q);
 if(borde){const d=g.getImageData(0,0,w,h),a=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d.data[(y*w+x)*4+3]>40,o=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!a(x,y)&&(a(x-1,y)||a(x+1,y)||a(x,y-1)||a(x,y+1)))o.push([x,y]);g.fillStyle=borde;o.forEach(([x,y])=>g.fillRect(x,y,1,1));}return c;};
const BR='#3B2A2A',V='#4FA646',V2='#2F7F39',V3='#7CCB5A';
const ICO={
 zanahoria:q=>{q.R(7,1,1,4,V);q.R(9,2,1,3,V3);q.R(5,2,1,3,V3);q.R(5,5,6,3,'#FF8A2B');q.R(6,8,4,3,'#FF8A2B');q.R(7,11,2,3,'#F0741A');q.R(5,5,2,2,'#FFB066');q.R(8,8,2,1,'#D9620F');},
 lechuga:q=>{q.O(8,8,5,V);q.O(7,7,3,V3);q.R(7,6,2,6,'#CFF0A0');q.R(4,10,2,1,V2);q.R(10,9,2,1,V2);q.R(6,13,4,1,'#CFF0A0');},
 fresa:q=>{q.R(4,5,8,4,'#E8364A');q.R(5,9,6,2,'#E8364A');q.R(6,11,4,2,'#C9243A');q.R(5,3,6,2,V);q.R(7,1,2,2,V2);for(const[a,b]of[[5,6],[8,7],[10,6],[6,9],[9,10]])q.R(a,b,1,1,'#FFE58A');},
 tomate:q=>{q.O(8,9,4,'#E8402F');q.R(5,7,2,2,'#FF8A75');q.R(6,4,5,1,V);q.R(7,3,2,3,V2);},
 maiz:q=>{q.R(6,2,4,11,'#FFD23F');for(let y=3;y<12;y+=2)q.R(7,y,1,1,'#E0A51E'),q.R(9,y+1,1,1,'#E0A51E');q.R(4,7,2,7,V);q.R(10,6,2,8,V);q.R(6,12,4,2,V2);},
 sandia:q=>{q.O(8,8,5,'#3E9B45');for(const x of[4,8,11])q.R(x,4,1,9,'#256B31');q.R(7,2,2,2,V2);q.R(5,5,2,1,'#8FDB7D');},
 calabaza:q=>{q.O(5,9,4,'#F0801E');q.O(11,9,4,'#F0801E');q.O(8,9,4,'#FF9A3C');q.R(7,2,2,3,V2);q.R(6,6,1,6,'#D9680F');q.R(10,6,1,6,'#D9680F');},
 uva:q=>{for(const[a,b]of[[5,6],[8,6],[11,6],[6,9],[10,9],[8,12]])q.O(a,b,1,'#8E4FC9'),q.R(a-1,b-1,1,1,'#C99AF0');q.R(7,2,2,3,'#8A5A30');q.R(9,2,3,2,V);},
 patata:q=>{q.O(7,9,4,'#C99A5B');q.O(10,7,3,'#C99A5B');q.R(6,8,1,1,'#8A6334');q.R(10,6,1,1,'#8A6334');q.R(8,11,1,1,'#8A6334');q.R(5,6,2,1,'#E8C48C');},
 col:q=>{q.O(8,8,5,'#6FBF8F');q.O(8,8,3,'#A8E0B4');q.R(8,4,1,8,'#E3F7DC');q.R(5,8,3,1,'#E3F7DC');q.R(9,7,3,1,'#E3F7DC');},
 ajo:q=>{q.O(8,9,4,'#F6EFE6');q.R(7,2,2,4,'#E3D3BF');q.R(6,7,1,6,'#D8C4DC');q.R(10,7,1,6,'#D8C4DC');q.R(6,13,4,1,'#C9B29A');},
 puerro:q=>{q.R(7,6,3,6,'#F3F7DF');q.R(7,4,3,3,'#A8D978');q.R(4,1,2,4,V);q.R(6,2,2,3,V2);q.R(9,1,2,4,V);q.R(11,2,2,2,V2);q.R(6,12,5,2,'#E3D3BF');},
 huevo:q=>{q.O(8,9,4,'#FFF1DC');q.R(6,4,5,2,'#FFF1DC');q.R(6,6,2,2,'#fff');q.R(9,11,3,1,'#E8CFAE');},
 flor:q=>{q.R(7,9,2,5,V2);q.R(9,11,2,1,V);for(const[a,b]of[[8,3],[5,5],[11,5],[6,8],[10,8]])q.O(a,b,1,'#FF8AC2');q.O(8,6,1,'#FFD23F');},
 seta:q=>{q.R(6,8,4,5,'#F3E6D0');q.O(8,6,4,'#C9533A');q.R(4,8,9,3,'rgba(0,0,0,0)');q.R(6,4,2,2,'#FFE9D6');q.R(10,6,2,1,'#FFE9D6');q.R(6,9,4,4,'#F3E6D0');},
 pina:q=>{q.O(8,8,4,'#9A6A3C');for(let y=5;y<12;y+=2)for(let x=5+(y%4>1?1:0);x<12;x+=2)q.R(x,y,1,1,'#5F3D1F');q.R(7,2,2,2,'#5F3D1F');}};
Object.assign(ICO,{cereza:q=>{q.R(6,3,1,6,V2);q.R(8,2,1,2,V2);q.R(9,4,1,6,V2);q.R(9,2,4,2,V);q.O(5,10,2,'#D9263A');q.O(10,11,2,'#D9263A');q.R(4,9,1,1,'#FF9AA5');q.R(9,10,1,1,'#FF9AA5');},
 melocoton:q=>{q.O(8,9,4,'#FFB07A');q.O(10,9,2,'#FF8A6B');q.R(8,5,1,7,'#F0825A');q.R(7,2,2,3,'#8A5A30');q.R(9,2,4,2,V);},
 manzana:q=>{q.O(6,9,3,'#E03A3A');q.O(10,9,3,'#E03A3A');q.R(6,12,5,1,'#B52A2A');q.R(7,2,2,4,'#8A5A30');q.R(9,3,3,2,V);q.R(5,7,2,2,'#FF9A8F');},
 naranja:q=>{q.O(8,9,4,'#FF9A1F');q.R(6,7,2,2,'#FFC97A');q.R(7,3,2,2,V2);q.R(9,3,3,1,V);q.R(9,11,1,1,'#E07A0A');q.R(11,9,1,1,'#E07A0A');}});
for(const k in PEZ)if(k!=='pulpo')ICO[k]=q=>{const c=PEZ[k].c;if(k==='pezluna'){q.O(8,8,5,c);q.R(7,1,2,3,c);q.R(7,13,2,2,c);q.R(5,6,1,1,'#222');q.R(9,6,2,2,'#fff');return;}q.O(6,8,3,c);q.O(8,8,3,c);q.R(11,7,1,3,c);q.R(12,5,2,3,c);q.R(12,9,2,3,c);q.R(5,9,6,2,'#FFF3E0');q.R(4,7,1,1,'#222');q.R(7,4,3,1,c);q.R(6,6,4,1,'rgba(255,255,255,.45)');};
Object.assign(ICO,{
 madera:q=>{q.R(2,5,11,4,'#A9713F');q.R(3,9,11,4,'#8A5A30');q.R(2,6,8,1,'#C98A52');q.R(4,10,7,1,'#A9713F');q.O(12,7,2,'#E8C48C');q.R(12,7,1,1,'#A9713F');q.O(13,11,1,'#D9B47A');},
 piedra:q=>{q.O(7,10,4,'#8E97A8');q.O(10,9,3,'#A7B0C0');q.R(5,7,4,2,'#C6CEDB');q.R(4,12,8,1,'#6F788A');},
 cuarzo:q=>{q.R(6,3,3,10,'#DDF1FF');q.R(4,7,3,6,'#B5DDF7');q.R(9,6,3,7,'#9CCBEE');q.R(7,2,1,2,'#fff');q.R(7,5,1,6,'#fff');},
 amatista:q=>{q.R(6,3,4,10,'#A06BE0');q.R(3,7,3,6,'#8449C4');q.R(10,6,3,7,'#7138B0');q.R(7,4,1,7,'#D3B3FF');q.R(4,8,1,3,'#C093F5');},
 mora:q=>{for(const[a,b]of[[6,7],[9,7],[5,10],[8,10],[10,10],[8,12]])q.O(a,b,1,'#5B2F86'),q.R(a-1,b-1,1,1,'#A98AD0');q.R(7,3,2,2,V2);q.R(5,4,6,1,V);},
 leche:q=>{q.R(5,6,6,8,'#fff');q.R(6,3,4,3,'#E3ECF7');q.R(6,2,4,1,'#5AA2FF');q.R(5,9,6,3,'#5AA2FF');q.R(7,10,2,1,'#fff');},
 miel:q=>{q.R(4,5,8,9,'#F5A81C');q.R(5,3,6,2,'#A9713F');q.R(5,8,6,3,'#FFF3D6');q.R(5,6,1,2,'#FFD97A');q.R(7,9,2,1,'#F5A81C');},
 concha:q=>{q.O(8,9,4,'#FFC9B0');q.R(4,9,9,4,'#FFC9B0');for(const x of[5,8,11])q.R(x,5,1,7,'#F0987A');q.R(6,13,5,1,'#F0987A');},
 caracola:q=>{q.O(9,8,4,'#F2D9B8');q.O(9,8,2,'#D9A97A');q.R(9,8,1,1,'#8A5A30');q.R(3,10,5,3,'#E8C09A');q.R(2,12,4,1,'#D9A97A');},
 perla:q=>{q.R(3,9,11,4,'#8FA3C8');q.R(4,8,9,1,'#B9C8E8');q.O(8,7,2,'#FFF5FA');q.R(7,6,1,1,'#fff');q.R(9,8,1,1,'#E3C9DA');}});
ICO.pulpo=q=>{q.O(8,6,4,'#D9669A');q.R(5,5,2,2,'#fff');q.R(9,5,2,2,'#fff');q.R(6,6,1,1,'#222');q.R(10,6,1,1,'#222');for(const x of[4,6,9,11])q.R(x,10,1,4,'#D9669A');q.R(3,13,2,1,'#D9669A');q.R(11,13,2,1,'#D9669A');};
const IC={};for(const k in ICO)IC[k]=mk(16,16,ICO[k],BR);
for(const k in COC)IC[k]=mk(16,16,q=>{const c=COC[k];q.R(1,11,14,2,'#E3E8F2');q.R(3,13,10,1,'#B8C2D4');if(c.b==='cuenco'){q.R(2,8,12,4,'#4F7BE8');q.R(3,12,10,2,'#3A5FBF');q.R(3,7,10,2,c.c);q.R(5,7,2,1,'rgba(255,255,255,.6)');q.R(9,8,2,1,'rgba(255,255,255,.4)');}else if(c.b==='bote'){q.R(4,4,8,9,c.c);q.R(4,2,8,2,'#E8402F');q.R(5,7,6,3,'#FFF3D6');q.R(5,5,1,2,'rgba(255,255,255,.6)');}else if(c.b==='vaso'){q.R(5,3,6,10,'#DCEBFA');q.R(5,5,6,8,c.c);q.R(6,5,1,6,'rgba(255,255,255,.5)');}else{q.R(3,7,10,4,c.c);q.R(4,6,8,1,c.c2||c.c);q.R(3,10,10,1,'rgba(0,0,0,.2)');q.R(5,7,2,1,'rgba(255,255,255,.55)');q.R(9,8,2,1,'rgba(255,255,255,.35)');}},BR);
IC.sombra=mk(16,16,q=>{const c='#17345F';q.O(6,8,3,c);q.O(8,8,3,c);q.R(11,7,1,3,c);q.R(12,5,2,3,c);q.R(12,9,2,3,c);q.R(5,7,2,2,'#fff');});
const SEM={};for(const k in CUL)SEM[k]=mk(16,16,q=>{q.R(3,3,10,11,'#E8C48C');q.R(3,3,10,2,'#C99A5B');q.g.drawImage(IC[k],4,5,8,8);},BR);
// Cultivos en el bancal
const BROTE=mk(16,16,q=>{q.R(7,8,2,5,V);q.R(5,7,2,2,V3);q.R(9,6,2,2,V3);}),SEMILLA=mk(16,16,q=>{for(const[a,b]of[[4,7],[9,6],[7,10],[11,10]])q.R(a,b,2,1,'#E8C48C');});
const mata=(q,h)=>{q.O(8,12-h,3,V2);q.O(6,11-h/2,3,V);q.O(10,11-h/2|0,3,V);q.O(8,9-h,2,V3);q.R(7,12,2,2,V2);};
const MEDIA={},MADURA={};
for(const k in CUL){const alto=['maiz','puerro'].includes(k),raiz=['zanahoria','ajo','patata'].includes(k),bola=['lechuga','col','sandia','calabaza'].includes(k);
 MEDIA[k]=mk(16,20,q=>{if(alto){q.R(7,6,2,12,V2);q.R(4,9,3,1,V);q.R(9,7,3,1,V);q.R(4,13,3,1,V3);q.R(9,12,3,1,V3);}else if(raiz){q.R(7,10,2,8,V2);q.R(4,10,2,5,V);q.R(10,10,2,5,V);q.R(5,13,6,3,V3);}else if(bola){q.O(8,14,3,k==='col'?'#6FBF8F':V);q.O(7,13,1,V3);}else{q.O(8,13,4,V);q.O(7,12,2,V3);q.R(7,16,2,2,V2);}},'#25552B');
 MADURA[k]=mk(16,20,q=>{if(bola){q.R(1,15,14,2,V2);q.R(2,14,2,2,V);q.R(12,14,3,2,V);q.g.drawImage(IC[k],0,3);}
  else if(raiz){q.R(6,4,1,9,V2);q.R(9,3,1,9,V2);q.O(4,7,2,V);q.O(11,6,2,V);q.O(8,5,2,V3);const c={zanahoria:'#FF8A2B',ajo:'#F6EFE6',patata:'#C99A5B'}[k];q.R(5,12,6,4,c);q.R(5,12,2,1,'rgba(255,255,255,.5)');}
  else if(k==='maiz'){q.R(7,1,2,17,V2);q.R(3,6,4,1,V);q.R(9,4,4,1,V);q.R(3,13,4,1,V3);q.R(4,7,3,6,'#FFD23F');q.R(9,5,3,6,'#FFD23F');q.R(6,0,4,2,'#E8C48C');}
  else if(k==='puerro'){q.R(6,10,4,8,'#F3F7DF');q.R(6,8,4,3,'#A8D978');q.R(3,2,2,7,V);q.R(5,1,2,8,V2);q.R(9,1,2,8,V);q.R(11,3,2,6,V2);}
  else{q.O(8,11,5,V2);q.O(6,9,3,V);q.O(10,8,3,V);q.O(8,6,3,V3);q.R(7,16,2,3,'#6E4424');const c={fresa:'#E8364A',tomate:'#E8402F',uva:'#8E4FC9'}[k];for(const[a,b]of[[4,12],[8,9],[11,12],[10,6],[6,6]])q.O(a,b,1,c),q.R(a-1,b-1,1,1,'rgba(255,255,255,.6)');}},'#25442B');}
// Granjera: 3 direcciones, 2 pasos
const persona=(P,PE,PA,CA,gorro)=>[0,1,2].map(d=>[0,1].map(p=>mk(18,24,q=>{
 if(d<2){q.R(5,7,8,9,PE);if(d===0){q.R(6,8,6,5,P);q.R(7,10,1,2,'#33252B');q.R(10,10,1,2,'#33252B');q.R(8,12,2,1,'#D9826B');q.R(6,8,2,1,PE);}
  q.R(5,13,8,3,CA);q.R(4,14,2,4,CA);q.R(12,14,2,4,CA);q.R(4,17,2,1,P);q.R(12,17,2,1,P);q.R(6,15,6,5,PA);q.R(6,13,1,3,PA);q.R(11,13,1,3,PA);if(d===1)q.R(6,8,6,6,PE);
  q.R(6,19,2,3-p,PA);q.R(10,19,2,2+p,PA);q.R(6,21-p,2,1,'#5A3A22');q.R(10,20+p,2,1,'#5A3A22');}
 else{q.R(5,7,7,8,PE);q.R(8,8,5,5,P);q.R(11,10,1,2,'#33252B');q.R(6,13,6,3,CA);q.R(6,15,6,5,PA);q.R(8,14,2,4,CA);q.R(8+p,17,2,1,P);if(p){q.R(5,19,2,2,PA);q.R(10,19,2,2,PA);q.R(5,21,2,1,'#5A3A22');q.R(11,21,2,1,'#5A3A22');}else{q.R(8,19,3,2,PA);q.R(8,21,3,1,'#5A3A22');}}
 if(gorro==='paja'){q.R(3,6,12,2,'#F0C24B');q.R(5,2,8,4,'#FFDB70');q.R(5,5,8,1,'#D9503F');}else if(gorro==='chef'){q.R(5,1,8,4,'#fff');q.R(6,5,6,2,'#E3E8F2');}else if(gorro==='gorra'){q.R(5,4,8,3,'#2F5F8F');q.R(d===2?10:4,6,d===2?5:10,1,'#1F4468');}else if(gorro==='mono'){q.R(4,5,10,4,PE);q.O(9,3,2,PE);}else{q.R(4,5,10,3,PE);q.R(5,4,8,1,PE);if(d===0&&gorro!=='pelo'){q.R(4,8,1,6,PE);q.R(13,8,1,6,PE);}}},BR)));
const PJ=persona('#F2C29B','#7A4A2B','#3F6FD0','#F05A5A','paja');
const PERRO=[0,1].map(p=>mk(18,14,q=>{const c='#C98A4B',d='#8A5A30';q.R(3,5,9,4,c);q.R(11,2,5,5,c);q.R(15,4,2,2,'#F0D9BB');q.R(16,4,1,1,'#222');q.R(13,3,1,1,'#222');q.R(11,2,1,4,d);q.R(1,p?2:3,2,3,d);q.R(4+p,9,2,3,c);q.R(9-p,9,2,3,c);q.R(11,7,2,1,'#E8402F');q.R(5,8,6,1,'#F0D9BB');},BR));
const GATO=mk(16,12,q=>{const c='#8B8FA3';q.O(8,7,3,c);q.O(5,7,2,c);q.R(9,3,5,5,c);q.R(9,1,1,2,c);q.R(13,1,1,2,c);q.R(10,5,1,1,'#222');q.R(12,5,1,1,'#222');q.R(3,9,8,1,'#6A6E82');q.R(11,7,2,1,'#fff');},BR);
const GALL=[0,1].map(p=>mk(14,14,q=>{q.O(6,7,3,'#fff');q.R(8,3,3,4,'#fff');q.R(9,1,2,2,'#E8402F');q.R(11,p?6:4,2,1,'#FFA52B');q.R(10,4,1,1,'#222');q.R(1,4,2,3,'#E3E8F2');q.R(5,11,1,2,'#FFA52B');q.R(8,11,1,2,'#FFA52B');q.R(4,7,3,2,'#E3E8F2');},BR));
const FOL=[['#F6A6C8','#E884B0','#FBC8DD'],['#4FA646','#2F7F39','#7CCB5A'],['#E88A2B','#C9651A','#FFB65C'],['#E9F1FA','#C3D3E6','#fff']];
const ARBOL=FOL.map(([a,b,c])=>mk(28,36,q=>{q.R(12,24,4,11,'#7A4E2B');q.R(12,24,1,11,'#9A6A3C');q.O(14,16,9,b);q.O(9,14,6,a);q.O(18,14,6,a);q.O(14,9,7,a);q.O(11,8,3,c);q.O(18,12,2,c);q.O(8,15,2,c);},BR));
const casa=(nv,te,ts,pa)=>mk(64,56,q=>{q.R(4,24,56,30,pa);for(let y=28;y<54;y+=5)q.R(4,y,56,1,'#D9B87F');q.R(4,24,2,30,'#A9713F');q.R(58,24,2,30,'#A9713F');q.R(46,2,8,14,'#A5594B');q.R(45,1,10,3,'#C9786A');
 for(let i=0;i<22;i++){const x=22-i,w=20+i*2;q.R(x,4+i,w,1,nv?(i%5<3?'#fff':'#DCE7F5'):(i%5===4?ts:te));}if(nv)q.R(1,24,62,2,'#fff');
 q.R(14,34,14,20,'#8A5A30');q.R(15,35,12,19,'#A9713F');q.R(20,35,1,19,'#8A5A30');q.R(24,44,2,2,'#FFD23F');for(const x of[36]){q.R(x,32,16,13,'#8A5A30');q.R(x+1,33,14,11,'#9BDCF7');q.R(x+8,33,1,11,'#8A5A30');q.R(x+1,38,14,1,'#8A5A30');q.R(x+2,34,3,2,'#fff');q.R(x-1,45,18,3,'#A9713F');for(let i=0;i<5;i++)q.R(x+1+i*3,43+(i%2),2,2,i%2?'#FF8AC2':'#FFD23F');}},BR);
const CASA=[0,1].map(n=>casa(n,'#D9544D','#A83A3A','#F1D9A8')),TALLER=[0,1].map(n=>casa(n,'#4F86C6','#35629A','#E9E0D0')),HORNO=[0,1].map(n=>casa(n,'#E8923A','#B5651C','#FBE9C6'));
const PUESTO=mk(48,48,q=>{q.R(4,16,3,30,'#8A5A30');q.R(41,16,3,30,'#8A5A30');q.R(3,30,42,14,'#A9713F');q.R(3,30,42,2,'#C98A52');q.R(3,37,42,1,'#8A5A30');for(let i=0;i<6;i++)q.R(1+i*8,4,8,13,i%2?'#fff':'#3FA08A'),q.R(2+i*8,17,6,2,i%2?'#fff':'#3FA08A');q.g.drawImage(IC.tomate,6,20,12,12);q.g.drawImage(IC.maiz,18,19,12,12);q.g.drawImage(IC.calabaza,30,20,12,12);},BR);
const TABL=mk(18,22,q=>{q.R(3,10,2,11,'#8A5A30');q.R(13,10,2,11,'#8A5A30');q.R(1,2,16,11,'#A9713F');q.R(2,3,14,9,'#C98A52');q.R(4,4,5,6,'#FFF3D6');q.R(10,5,4,5,'#FFE58A');q.R(5,6,3,1,'#8A6844');q.R(5,8,2,1,'#8A6844');},BR);
const GALLI=mk(48,36,q=>{q.R(6,16,36,16,'#C9533A');for(let x=10;x<42;x+=6)q.R(x,16,1,16,'#A03C28');for(let i=0;i<12;i++)q.R(12-i,4+i,24+i*2,1,i%4===3?'#6E4424':'#8A5A30');q.R(19,20,10,12,'#4A2A1E');q.R(18,30,12,4,'#E8C48C');q.R(6,32,3,3,'#6E4424');q.R(39,32,3,3,'#6E4424');},BR);
const FAROL=mk(8,18,q=>{q.R(3,6,2,11,'#4A3A44');q.R(1,1,6,6,'#FFE58A');q.R(2,0,4,1,'#4A3A44');q.R(1,7,6,1,'#4A3A44');},BR);
const HIERBA=mk(16,16,q=>{q.R(3,8,1,4,V2);q.R(5,6,1,6,V);q.R(7,9,1,3,V2);q.R(10,7,1,5,V);q.R(12,9,1,3,V2);q.R(5,5,1,1,V3);});

// ---------- Vecinos ----------
const GENTE={rosa:persona('#F2C29B','#8A3F24','#fff','#F5A3B8','chef'),tomas:persona('#D9A277','#3A2A22','#6E5A3A','#5AA84B','pelo'),lola:persona('#E8B48C','#D9A441','#7E4FA8','#B98AE0','mono'),andres:persona('#D9A277','#C9CED8','#2F4F7F','#F2F2F2','gorra'),ines:persona('#F2C29B','#33252B','#3FA08A','#fff','mono')};
// ---------- Obras del valle: [en ruinas, terminada] ----------
const FUENTE=[0,1].map(b=>mk(34,34,q=>{const a=b?'#C6CEDB':'#8F8A84',s=b?'#98A3B5':'#6E6963';q.R(2,18,30,12,a);q.R(4,30,26,2,s);q.R(4,20,26,6,b?'#4FA6EC':'#5E554C');q.R(2,26,30,1,s);q.R(14,6,6,18,a);q.R(14,6,2,18,s);q.R(10,8,14,4,a);if(b){q.R(12,4,10,4,'#7CC8FF');q.R(8,20,5,1,'#fff');q.R(20,22,6,1,'#CFEBFF');}else{q.R(6,18,4,3,'#5E554C');q.R(24,16,5,4,'#5E554C');q.R(5,15,3,4,V);q.R(27,21,3,5,V2);q.R(15,10,1,6,'#4A443E');}},BR));
const MOLINO=[0,1].map(b=>mk(48,56,q=>{for(let y=0;y<38;y++){const w=20+Math.round(y*.42);q.R(24-w/2|0,16+y,w,1,b?(y%8===7?'#D9CDB8':'#FBF3E4'):(y%8===7?'#8F8577':'#B5A998'));}for(let i=0;i<12;i++)q.R(23-i,5+i,2+i*2,1,b?(i%4===3?'#A83A3A':'#D9544D'):(i%4===3?'#5E4A3A':'#7A6450'));q.R(19,40,10,14,'#8A5A30');q.R(20,41,8,13,'#A9713F');q.R(21,26,6,6,b?'#9BDCF7':'#3B2A2A');if(!b){q.R(12,30,2,9,'#6E6355');q.R(33,22,2,12,'#6E6355');q.R(30,48,6,6,V);q.R(9,50,5,4,V2);}},BR));
const QUIOSCO=[0,1].map(b=>mk(48,52,q=>{const m=b?'#fff':'#8F8577';q.R(4,42,40,8,b?'#E8C48C':'#7A6450');q.R(4,42,40,2,b?'#FFE3B3':'#94806A');for(const x of[6,16,29,39])q.R(x,20,3,22,m);if(b){q.R(9,34,7,1,m);q.R(32,34,7,1,m);for(let x=9;x<39;x+=3)if(x<16||x>30)q.R(x,35,1,7,m);}for(let i=0;i<14;i++)q.R(23-i*1.6|0,6+i,2+i*3.2|0,1,b?((i>>1)%2?'#3FA08A':'#53BBA3'):(i%4===3?'#5E4A3A':'#7A6450'));q.R(23,2,2,5,b?'#FFD23F':'#5E4A3A');if(b)for(let i=0;i<7;i++)q.R(4+i*6,20,3,3,['#FF5A4E','#FFD23F','#5AA2FF'][i%3]);else{q.R(28,42,8,5,'#4A3A2C');q.R(2,46,5,4,V);q.R(18,12,6,4,'#3B2A2A');}},BR));
const FARO=[0,1].map(b=>mk(40,84,q=>{for(let y=0;y<54;y++){const w=16+Math.round(y*.24),r=(y/9|0)%2;q.R(20-w/2|0,26+y,w,1,b?(r?'#E8513F':'#fff'):(r?'#8F5A50':'#A9A39A'));}q.R(10,24,20,3,'#4A5568');q.R(13,12,14,12,b?'#FFF0A8':'#4A5568');q.R(19,12,2,12,'#4A5568');for(let i=0;i<6;i++)q.R(19-i*1.4|0,6+i,3+i*2.8|0,1,b?'#D9544D':'#6E5A50');q.R(16,66,8,14,'#6E4424');q.R(17,42,5,6,b?'#9BDCF7':'#3B2A2A');if(!b){q.R(25,50,2,12,'#6E6963');q.R(8,74,5,6,V);}},BR));
const PALMERA=mk(32,38,q=>{for(let y=0;y<24;y++)q.R(14+Math.round(Math.sin(y/9)*2),13+y,3,1,y%4===3?'#8A6334':'#B5864A');for(const[a,b,w]of[[2,10,12],[1,14,9],[17,10,12],[21,14,9],[8,5,8],[16,5,8]]){q.R(a,b,w,3,V);q.R(a+1,b,w-2,1,V3);}q.O(15,12,2,'#7A4E2B');},BR);
const PINO=[0,1].map(n=>mk(28,38,q=>{q.R(12,30,4,7,'#7A4E2B');for(const[y,w]of[[4,8],[11,14],[18,20]])for(let i=0;i<10;i++){const a=2+Math.round(w*i/10);q.R(14-a/2|0,y+i,a,1,i>7?'#1F5F3A':'#2F7F4F');if(n&&i<3)q.R(14-a/2|0,y+i,a,1,'#fff');}q.R(11,14,2,2,'#4FA66F');q.R(10,22,3,2,'#4FA66F');},BR));
const TOCON=mk(16,12,q=>{q.R(3,4,10,7,'#8A5A30');q.R(3,3,10,4,'#D9B47A');q.R(6,4,4,2,'#B5864A');},BR);
const ROCA=mk(18,16,q=>{q.O(8,9,6,'#8E97A8');q.O(11,10,4,'#7A8496');q.R(5,5,5,2,'#C6CEDB');q.R(4,7,2,3,'#B5BECD');q.R(10,9,3,1,'#5F687A');q.R(7,12,4,1,'#5F687A');},BR);
const VACA=[0,1].map(p=>mk(26,20,q=>{q.R(4,6,15,8,'#fff');q.R(6,6,5,4,'#4A3A3A');q.R(13,9,4,4,'#4A3A3A');q.R(18,3,6,7,'#fff');q.R(18,3,2,3,'#4A3A3A');q.R(20,8,5,3,'#FFB4C0');q.R(22,5,1,1,'#222');q.R(17,2,1,2,'#E3D3BF');q.R(23,2,1,1,'#E3D3BF');q.R(3,p?7:8,1,6,'#4A3A3A');for(const x of[5,8,14,17])q.R(x,14,2,4,'#fff'),q.R(x,17,2,1,'#4A3A3A');q.R(11,14,3,1,'#FFB4C0');},BR));
const COLMENA=mk(16,20,q=>{q.R(3,4,10,12,'#F0B53C');q.R(3,7,10,1,'#C98A1E');q.R(3,11,10,1,'#C98A1E');q.R(5,2,6,2,'#F0B53C');q.R(6,12,4,2,'#4A2A1E');q.R(4,16,2,3,'#8A5A30');q.R(10,16,2,3,'#8A5A30');},BR);
const BANCO=mk(20,12,q=>{q.R(2,2,16,3,'#B57F4A');q.R(2,6,16,2,'#A9713F');q.R(3,8,2,3,'#6E4424');q.R(15,8,2,3,'#6E4424');},BR);
const BARCA=mk(34,18,q=>{for(let i=0;i<8;i++)q.R(2+i,8+i,30-i*2,1,i<2?'#fff':'#D9544D');q.R(16,1,1,8,'#8A5A30');q.R(10,7,12,1,'#A9713F');},BR);
