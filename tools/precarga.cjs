// Genera el inventario de integridad sin depender del contenido de otros proyectos.
const fs=require('node:fs'),crypto=require('node:crypto'),vm=require('node:vm');
const sw=fs.readFileSync('sw.js','utf8');
const rutas=vm.runInNewContext(sw.slice(0,sw.indexOf('const AMBITO'))+'LISTA');
for(const f of [...fs.readdirSync('meta').map(n=>'meta/'+n),...fs.readdirSync('.').filter(n=>/^aldea.*\.js$/.test(n))]){
 if(f.endsWith('.js')&&!rutas.includes(f))throw Error('Falta '+f);
}
const firma=Object.fromEntries(rutas.map(r=>[r,'sha256-'+crypto.createHash('sha256')
 .update(fs.readFileSync(r==='./'?'index.html':r)).digest('base64')]));
const nuevo=sw.replace(/const FIRMA=[\s\S]*?;\n/,'const FIRMA='+JSON.stringify(firma,null,1)+';\n');
if(process.argv.includes('--comprobar')){
 if(nuevo!==sw)throw Error('Actualiza las firmas con node tools/precarga.cjs');
}else fs.writeFileSync('sw.js',nuevo);
