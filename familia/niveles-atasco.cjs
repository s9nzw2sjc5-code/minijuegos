// Genera los niveles de Atasco para datos.js: node familia/niveles-atasco.cjs
// Cada nivel: mínimo exacto de movimientos + tablero 6x6 (A = coche rojo, que sale por la derecha de su fila)
const rnd=n=>Math.floor(Math.random()*n),QUIERO={2:10,3:10,4:10,5:10,6:10,8:10,10:10,12:10},COCHES={2:[3,4],3:[4,5],4:[4,6],5:[5,7],6:[6,8],8:[7,10],10:[8,11],12:[9,12]};
function crea(k){const g=Array(36).fill(0),P=[{h:1,l:2,f:2,p:rnd(3)}];g[12+P[0].p]=g[13+P[0].p]=1;
  for(let t=0;t<90&&P.length<k;t++){const h=rnd(2),l=Math.random()<.7?2:3,f=rnd(6),p=rnd(7-l);if(h&&f===2)continue;const c=[...Array(l)].map((_,i)=>h?f*6+p+i:(p+i)*6+f);if(c.some(x=>g[x]))continue;c.forEach(x=>g[x]=1);P.push({h,l,f,p});}return P;}
function estados(P){const id=new Map(),S=[],E=[],pon=s=>{const k=s.join('');if(!id.has(k)){id.set(k,S.length);S.push(s);}return id.get(k);};pon(P.map(q=>q.p));
  for(let a=0;a<S.length;a++){if(S.length>40000)return null;const s=S[a],g=new Uint8Array(36);P.forEach((q,i)=>{for(let j=0;j<q.l;j++)g[q.h?q.f*6+s[i]+j:(s[i]+j)*6+q.f]=1;});E[a]=[];
    P.forEach((q,i)=>{for(const d of[-1,1])for(let p=s[i];;){const x=d<0?p-1:p+q.l;if(x<0||x>5||g[q.h?q.f*6+x:x*6+q.f])break;p+=d;const t=s.slice();t[i]=p;E[a].push(pon(t));}});}
  const D=S.map(s=>s[0]===4?0:-1),q=[];D.forEach((d,i)=>d||q.push(i));for(let a=0;a<q.length;a++)for(const b of E[q[a]])if(D[b]<0){D[b]=D[q[a]]+1;q.push(b);}return{S,D};}
const out=[],t0=Date.now();
for(const d of Object.keys(QUIERO).map(Number)){const v=new Set();while(v.size<QUIERO[d]&&Date.now()-t0<55000){const[a,b]=COCHES[d],P=crea(a+rnd(b-a+1)),r=estados(P);if(!r)continue;
  const c=r.S.filter((s,i)=>r.D[i]===d&&s[0]<=2);if(!c.length)continue;const s=c[rnd(c.length)],g=Array(36).fill('.');P.forEach((q,i)=>{for(let j=0;j<q.l;j++)g[q.h?q.f*6+s[i]+j:(s[i]+j)*6+q.f]='ABCDEFGHIJKLMNOP'[i];});v.add(g.join(''));}
  v.forEach(x=>out.push(d+' '+x));console.error(d,v.size,Date.now()-t0);}
console.log(out.join(','));
