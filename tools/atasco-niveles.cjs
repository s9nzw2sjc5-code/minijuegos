// genera el banco de niveles de Atasco: cada nivel con su mínimo exacto de movimientos
const N=6;const rnd=n=>Math.floor(Math.random()*n);
function mk(){const g=Array(36).fill(0),P=[{h:1,l:2,f:2,p:0}];g[12]=g[13]=1;P[0].p=rnd(3);g.fill(0);g[12+P[0].p]=g[13+P[0].p]=1;
 const k=6+rnd(7);for(let t=0;t<90&&P.length<k;t++){const h=rnd(2),l=Math.random()<.68?2:3,f=rnd(6),p=rnd(7-l);if(h&&f===2)continue;const c=[];for(let i=0;i<l;i++)c.push(h?f*6+p+i:(p+i)*6+f);if(c.some(x=>g[x]))continue;c.forEach(x=>g[x]=1);P.push({h,l,f,p});}return P;}
function comp(P,cap=60000){const st0=P.map(q=>q.p),key=s=>s.join(''),map=new Map([[key(st0),0]]),S=[st0],E=[];
 for(let a=0;a<S.length;a++){if(S.length>cap)return null;const s=S[a],g=new Uint8Array(36);P.forEach((q,i)=>{for(let j=0;j<q.l;j++)g[q.h?q.f*6+s[i]+j:(s[i]+j)*6+q.f]=1;});const e=[];
  P.forEach((q,i)=>{for(const d of [-1,1]){let p=s[i];while(true){const x=d<0?p-1:p+q.l;if(x<0||x>5||g[q.h?q.f*6+x:x*6+q.f])break;p+=d;const ns=s.slice();ns[i]=p;const k=key(ns);let id=map.get(k);if(id===undefined){id=S.length;map.set(k,id);S.push(ns);}e.push(id);}}});E.push(e);}
 const D=new Int16Array(S.length).fill(-1),q=[];S.forEach((s,i)=>{if(s[0]===4){D[i]=0;q.push(i);}});if(!q.length)return null;for(let a=0;a<q.length;a++)for(const b of E[q[a]])if(D[b]<0){D[b]=D[q[a]]+1;q.push(b);}
 return{S,D};}
const enc=(P,s)=>{const g=Array(36).fill('.');P.forEach((q,i)=>{for(let j=0;j<q.l;j++)g[q.h?q.f*6+s[i]+j:(s[i]+j)*6+q.f]='ABCDEFGHIJKLMNOP'[i];});return g.join('');};
const T=150,need=Array.from({length:T},(_,i)=>Math.round(3+23*Math.pow(i/(T-1),.9)));const cnt={};need.forEach(x=>cnt[x]=(cnt[x]||0)+1);const got={},seen=new Set();let left=T;const t0=Date.now();
while(left>0&&Date.now()-t0<500000){const P=mk(),r=comp(P);if(!r)continue;let mx=Math.max(...r.D.length<1e5?[r.D.reduce((a,b)=>Math.max(a,b),0)]:[0]);
 // de cada tablero, un solo nivel: el más difícil que falte y que no sea fácil "a medias"
 for(let d=mx;d>=Math.max(3,Math.ceil(mx*.75));d--)if((got[d]||[]).length<(cnt[d]||0)){const c=[];r.D.forEach((x,i)=>{if(x===d&&r.S[i][0]<=2)c.push(i);});if(!c.length)continue;const e=enc(P,r.S[c[rnd(c.length)]]);if(seen.has(e))break;seen.add(e);(got[d]=got[d]||[]).push(e);left--;break;}}
const out=Object.keys(got).map(Number).sort((a,b)=>a-b).flatMap(d=>got[d].map(e=>[e,d]));
console.error(out.length,'niveles; faltan',left,'; max',out[out.length-1][1],(Date.now()-t0)/1000+'s');
console.log(JSON.stringify(out.map(([e,d])=>d+e)));
