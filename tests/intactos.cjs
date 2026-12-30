// Comprueba con git que los demás juegos solo incorporan el adaptador de guardado: node tests/intactos.cjs [versión de partida]
'use strict';
const{execFileSync}=require('node:child_process'),path=require('node:path'),base=process.argv[2]||'318052b',git=(...a)=>execFileSync('git',a,{cwd:path.join(__dirname,'..'),encoding:'utf8'});
const DEJA=/^(memoria\.js$|tools\/precarga\.cjs$|docs\/|meta\/|tests\/|tuberias\.html$|tetris\.html$|index\.html$|sw\.js$|README\.md$)/,cambios=[...new Set([...git('diff','--name-only',base).split('\n'),...git('ls-files','--others','--exclude-standard').split('\n')])].filter(Boolean),mal=cambios.filter(f=>!DEJA.test(f)&&!soloMemoria(f));
function soloMemoria(f){
 if(!/^(?:(?:2048|aldea|granjita|atasco|bloques|caminos|colores|hilos|lineas)\.html|(?:aldea|granjita|comun)\.js)$/.test(f))return false;
 const anterior=git('show',base+':'+f);
 const esperado=anterior.replace('<body>','<body>\n<script src="memoria.js"></script>')
  .replace(/LS\s*=\s*\{\s*get\(k\)[\s\S]*?\};/,'LS=window.memoriaJuego;');
 return esperado===require('node:fs').readFileSync(path.join(__dirname,'..',f),'utf8');
}
for(const[n,r]of[['Aldea',/^aldea/],['Granjita',/^granj/],['Familia',/^familia\//],['Los otros siete juegos',/^(bloques|2048|colores|lineas|caminos|hilos|atasco)\.html$/],['Piezas comunes',/^(fx|comun)\.(js|css)$/],['Conectados',/^(tuberias|tetris)\.html$/]]){const t=git('ls-tree','-r','--name-only',base).split('\n').filter(f=>r.test(f)).length;console.log(n+': '+t+' archivos, '+cambios.filter(f=>r.test(f)).length+' cambiados');}
console.log('Cambian: '+cambios.join(', '));if(mal.length){console.error('No deberían cambiar: '+mal.join(', '));process.exit(1);}
