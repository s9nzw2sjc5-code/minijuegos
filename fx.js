// Sonidos suaves, vibración y chispas que comparten los juegos. Se callan desde el botón del menú (clave "sonidoJuegos").
window.FX=(()=>{
 const P=CanvasRenderingContext2D.prototype; // iPhone antiguos: no tienen esquinas redondeadas en el lienzo
 if(!P.roundRect)P.roundRect=function(x,y,w,h,r=0){const[a,b,c,d]=Array.isArray(r)?(r.length<4?[r[0],r[1]??r[0],r[2]??r[0],r[1]??r[0]]:r):[r,r,r,r],m=v=>Math.max(0,Math.min(v||0,Math.abs(w)/2,Math.abs(h)/2));this.moveTo(x+m(a),y);this.arcTo(x+w,y,x+w,y+h,m(b));this.arcTo(x+w,y+h,x,y+h,m(c));this.arcTo(x,y+h,x,y,m(d));this.arcTo(x,y,x+w,y,m(a));this.closePath();};
 let ac=null,vol=null;const lee=()=>{try{return localStorage.getItem('sonidoJuegos')!=='0'}catch(_){return true}};let on=lee();
 addEventListener('storage',e=>{if(e.key==='sonidoJuegos')on=lee();});
 const abre=()=>{if(!on)return;try{if(!ac){const K=window.AudioContext||window.webkitAudioContext;if(!K)return;if(navigator.audioSession)navigator.audioSession.type='ambient';ac=new K();vol=ac.createGain();vol.gain.value=.5;vol.connect(ac.destination);}if(ac.state!=='running')ac.resume().catch(()=>{});}catch(_){}};
 addEventListener('pointerdown',abre,true);addEventListener('keydown',abre,true);
 const calla=()=>{if(ac&&ac.state==='running')ac.suspend().catch(()=>{});};
 addEventListener('message',e=>{if(e.data==='pause')calla();});document.addEventListener('visibilitychange',()=>{if(document.hidden)calla();});
 const nota=(f,t=0,d=.14,v=.16,tipo='sine',f2)=>{const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+t;o.type=tipo;o.frequency.setValueAtTime(f,a);if(f2)o.frequency.exponentialRampToValueAtTime(f2,a+d);g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(v,a+.008);g.gain.exponentialRampToValueAtTime(.0008,a+d);o.connect(g).connect(vol);o.start(a);o.stop(a+d+.02);};
 const ESC=[523,587,659,784,880,1047,1175,1319,1568,1760];
 const S={toca:()=>nota(520,0,.06,.07,'triangle'),pon:()=>{nota(240,0,.09,.16,'triangle',170);nota(480,0,.05,.05);},gira:()=>nota(420,0,.07,.07,'triangle',560),no:()=>nota(210,0,.14,.09,'triangle',160),
  sube:n=>{nota(ESC[Math.min(9,n)],0,.16,.13);nota(ESC[Math.min(9,n)]*2,.01,.1,.04);},linea:n=>{for(let i=0;i<3;i++)nota(ESC[Math.min(9,n+i*2)],i*.055,.24,.13);},
  vierte:()=>{for(let i=0;i<6;i++)nota(300+i*55+Math.random()*40,i*.055,.07,.05,'sine',380+i*60);},gana:()=>[523,659,784,1047,1319].forEach((f,i)=>nota(f,i*.09,.34,.13)),fin:()=>[440,370,294].forEach((f,i)=>nota(f,i*.15,.3,.1,'triangle'))};
 let ult=0;const s=(k,n=0)=>{if(!on||!ac||ac.state!=='running')return;const t=performance.now();if(t-ult<22&&k==='toca')return;ult=t;try{S[k](n)}catch(_){}};
 const vibra=ms=>{try{if(on&&navigator.vibrate&&navigator.userActivation&&navigator.userActivation.hasBeenActive)navigator.vibrate(ms)}catch(_){}};
 // Chispas por encima de todo; el lienzo solo existe mientras hay alguna
 let cv=null,c,L=[],u=0;
 const paso=t=>{const k=Math.min(3,(t-u)/16.7||1);u=t;c.clearRect(0,0,innerWidth,innerHeight);L=L.filter(p=>(p.v-=.026*k)>0);for(const p of L){p.x+=p.a*k;p.y+=p.b*k;p.b+=.22*k;p.g+=.12*k;c.save();c.globalAlpha=Math.min(1,p.v*1.6);c.translate(p.x,p.y);c.rotate(p.g);c.fillStyle=p.c;const r=p.r*(.5+p.v*.5);c.beginPath();c.roundRect(-r,-r,r*2,r*2,r*.5);c.fill();c.restore();}if(L.length)requestAnimationFrame(paso);else{cv.remove();cv=null;}};
 const chispas=(x,y,col,n=8,f=1)=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let i=0;i<n&&L.length<260;i++){const a=Math.random()*6.3,v=(1+Math.random()*3.4)*f;L.push({x,y,a:Math.cos(a)*v,b:Math.sin(a)*v-1.6,g:a,v:.7+Math.random()*.3,r:2+Math.random()*3.4,c:col});}
  if(!cv&&L.length){cv=document.createElement('canvas');cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:30';const d=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*d;cv.height=innerHeight*d;c=cv.getContext('2d');c.scale(d,d);document.body.appendChild(cv);u=performance.now();requestAnimationFrame(paso);}};
 // Un solo dedo manda: el segundo no roba el trazo
 const unDedo=e=>['pointerdown','pointermove','pointerup','pointercancel'].forEach(t=>e.addEventListener(t,v=>{if(!v.isPrimary)v.stopImmediatePropagation();},true));
 return{s,vibra,chispas,unDedo};})();
