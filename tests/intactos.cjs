// Comprueba con git que solo cambian los juegos conectados (Tuberías y Tetris): node tests/intactos.cjs [versión de partida]
'use strict';
const{execFileSync}=require('node:child_process'),path=require('node:path'),base=process.argv[2]||'a314bfd',git=(...a)=>execFileSync('git',a,{cwd:path.join(__dirname,'..'),encoding:'utf8'});
const DEJA=/^(docs\/|meta\/|tests\/|tuberias\.html$|tetris\.html$|index\.html$|sw\.js$|README\.md$)/,cambios=[...new Set([...git('diff','--name-only',base).split('\n'),...git('ls-files','--others','--exclude-standard').split('\n')])].filter(Boolean),mal=cambios.filter(f=>!DEJA.test(f));
for(const[n,r]of[['Aldea',/^aldea/],['Granjita',/^granj/],['Familia',/^familia\//],['Los otros siete juegos',/^(bloques|2048|colores|lineas|caminos|hilos|atasco)\.html$/],['Piezas comunes',/^(fx|comun)\.(js|css)$/],['Conectados',/^(tuberias|tetris)\.html$/]]){const t=git('ls-tree','-r','--name-only',base).split('\n').filter(f=>r.test(f)).length;console.log(n+': '+t+' archivos, '+cambios.filter(f=>r.test(f)).length+' cambiados');}
console.log('Cambian: '+cambios.join(', '));if(mal.length){console.error('No deberían cambiar: '+mal.join(', '));process.exit(1);}
