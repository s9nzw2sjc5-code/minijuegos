"""Servidor de prueba local. Desde la raíz, con Git, Python Playwright, Chromium y Node."""
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from pathlib import Path
from shutil import which
import json,subprocess,mimetypes
from playwright.sync_api import sync_playwright

def original(f):
    return subprocess.check_output(['git','show','f498aad:'+f])
def rutas(sw):
    return json.loads(sw.decode().split('const FIRMA=')[1].split(';')[0])
anterior=original('sw.js')
actual=Path('sw.js').read_bytes()
permitidas={('/' if r=='./' else '/'+r) for r in [*rutas(anterior),*rutas(actual),'sw.js','index.html']}
class Local(SimpleHTTPRequestHandler):
    vieja=True
    def log_message(self,*args):pass
    def do_GET(self):
        if self.path not in permitidas:return self.send_error(404)
        f=self.path[1:] or 'index.html'
        t=original(f) if Local.vieja else Path(f).read_bytes()
        self.send_response(200)
        self.send_header('Content-Type',mimetypes.guess_type(f)[0] or 'application/octet-stream')
        self.send_header('Cache-Control','no-store')
        self.end_headers()
        self.wfile.write(t)
server=ThreadingHTTPServer(('127.0.0.1',0),Local)
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
errores=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=which('chromium'))
    ctx=b.new_context(**pw.devices['iPhone 13'])
    def pagina():
        p=ctx.new_page()
        p.set_default_timeout(14000)
        p.on('pageerror',lambda e: errores.append(str(e)))
        return p
    p=pagina()
    p.goto(url+'aldea.html')
    print("Aldea cargada",flush=True)
    p.evaluate("""async()=>{
      await navigator.serviceWorker.register('sw.js');await Promise.race([navigator.serviceWorker.ready,new Promise((_,fail)=>setTimeout(()=>fail(Error('Sin worker')),20000))]);
      for(const l of LUGARES){
        ponLugar(l.k);E=nueva('cap',l.id%5);mapa();casas();
        E.vis=1;E.t=34.3;E.car='mar';E.cro=[[19,'Memoria']];E.tes={brujula:1};E.merc={al:{puerto:{c:4}},ca:[],reg:0};
        E.cap=l.caps.length-1;E.fin=1;E.capT=15;E.tar=2;
        E.ed.push({k:'choza',x:huecoC('choza',...CENTRO,0,15)[0],y:huecoC('choza',...CENTRO,0,15)[1],id:E.nid++,ob:1,w:0});
        localStorage.setItem(clave('cap'),serie());localStorage.setItem(kCop(),'[]');
        E=nueva('lib',0);E.vis=1;localStorage.setItem(clave('lib'),serie());
      }
      localStorage.setItem('aldeaModo','cap');ponLugar('isla');localStorage.setItem('bsAldea','87');
    }""")
    print('Datos v44',flush=True)
    antes=p.evaluate("Object.fromEntries(Object.entries(localStorage))")
    assert 'minijuegos-v44' in p.evaluate('caches.keys()')
    p.goto(url)
    Local.vieja=False
    assert p.evaluate("""async()=>{
        const r=await navigator.serviceWorker.getRegistration();await r.update();
        const w=r.installing;if(!w)return r.waiting?.state;
        return new Promise(ok=>w.onstatechange=()=>ok(w.state))
    }""")=='installed'
    print('Cerrando pestaña',flush=True)
    p.close()
    p=pagina();ctx.set_offline(True)
    p.goto(url)
    assert 'minijuegos-v45' in p.evaluate('caches.keys()')
    print('Portada v45',flush=True)
    p.click('[data-g=aldea]')
    f=p.frame_locator('#f-aldea')
    f.locator('#bar button').last.click()
    f.locator('[data-a=libro2]').click()
    assert not f.locator('[data-a=inicio]').count()
    assert p.evaluate("JSON.parse(localStorage.aldeaCap).fin===1&&!JSON.parse(localStorage.aldeaCap).segunda")
    with p.expect_download() as dl:f.locator('[data-a=copia]').click()
    copia=dl.value.path().read_bytes()
    subprocess.run(['node','-e',"""const c=require('./meta/copias.js'),s={getItem:()=>null};c.preparar(require('fs').readFileSync(0,'utf8'),s)"""],input=copia,check=True)
    assert 'segunda' not in json.loads(json.loads(copia)['datos']['aldeaCap'])
    f.locator('[data-a=inicio]').click()
    f.locator('[data-a=ruta]').first.click()
    f.locator('[data-a=busca]').first.click()
    f.locator('[data-a=trato]').first.click()
    f.locator('[data-a=sello][data-b=tri]').click()
    f.locator('[data-a=fiesta]').first.click()
    assert f.locator('[data-a=editar]').count()==3
    assert f.locator('#hl').evaluate('el=>el.scrollWidth<=el.clientWidth')
    assert p.evaluate("localStorage.bsAldea")=='87'
    print('v44 → v45, sin red, portada, Diario, descarga compatible y final móvil',flush=True)
    print('Cerrando pestaña',flush=True)
    p.close()
    p=pagina();p.goto(url+'aldea.html')
    print("Aldea cargada",flush=True)
    assert p.evaluate("E.segunda.pasos.join('')")=='000'
    for lugar in ['isla','rio','archi','sierra','costa']:
        # Restituir solo la partida sintética de este lugar, en el contexto de pruebas.
        clave='aldeaCap'+('' if lugar=='isla' else '_'+lugar)
        p.evaluate("""([l,k,s])=>{cierra();sinG=1;ponLugar(l);localStorage.setItem(k,s)}""",[lugar,clave,antes[clave]])
        p.reload()
        p.evaluate("""()=>{
          vel=0;diario();
          window.pulsa=(a,b)=>{const q=Array.from(document.querySelectorAll('#hl [data-a]')).find(x=>x.dataset.a===a&&(b===undefined||x.dataset.b===String(b)));
            if(!q)throw Error(a+' '+b+' '+$('hl').innerText);q.click()};
          pulsa('libro2');
        }""")
        with p.expect_download() as dl:p.evaluate("pulsa('copia')")
        p.evaluate("""()=>{
          const original=JSON.parse(serie()),check=()=>{
            const d=JSON.parse(serie());delete d.segunda;
            if(JSON.stringify(d)!==JSON.stringify(original)||quedan()!==null)throw Error('Se alteró el pueblo');
          };
          const set=Storage.prototype.setItem;
          Storage.prototype.setItem=()=>{throw new DOMException('quota','QuotaExceededError')};
          pulsa('inicio');Storage.prototype.setItem=set;
          if(E.segunda||!$('hl').querySelector('[role=alert]'))throw Error('cuota');
          pulsa('inicio');check();
          pulsa('ruta',0);pulsa('busca',1-LU.id%2);
          if(E.segunda.pasos.length)throw Error('pista');
          pulsa('busca',LU.id%2);check();
          if(carga('cap').segunda.pasos.length!==1)throw Error('recarga');
          pulsa('diario');pulsa('libro2');
          pulsa('trato',0);pulsa('sello',document.querySelectorAll('[data-a=sello]')[1].dataset.b);
          if(E.segunda.pasos.length!==1)throw Error('sello');
          pulsa('sello');pulsa('fiesta',0);check();
          const recuerdo=$('hl').innerText;
          pulsa('editar',0);pulsa('ruta',1);pulsa('busca',1-LU.id%2);
          pulsa('editar',1);pulsa('trato',1);pulsa('sello');pulsa('editar',2);pulsa('fiesta',1);
          check();dibuja();
          if(recuerdo===$('hl').innerText||carga('cap').segunda.pasos.join('')!=='111')throw Error('desenlace');
          cierra();E=carga('lib');if(VIAJES.enlace())throw Error('libre');
          E=carga('cap');delete E.segunda;E.fin=0;E.cap=0;
          if(VIAJES.enlace())throw Error('en curso');
        }""")
        assert p.evaluate("localStorage.getItem(clave('lib'))")==antes[clave.replace('Cap','Lib')]
        print(lugar,'dos rutas y fiestas, cuota, libre y en curso',flush=True)
    for tipo,cap,fin in [('lib',0,0),('cap',2,0),('cap',6,1)]:
        g=json.loads(antes['aldeaLib' if tipo=='lib' else 'aldeaCap'])
        g.update(cap=cap,fin=fin,d=4,capT=34,tar=0)
        p.evaluate("""([m,g])=>{
          sinG=1;ponLugar('isla');localStorage.setItem('aldeaModo',m);
          localStorage.setItem(clave(m),JSON.stringify(g))
        }""",[tipo,g])
        p.reload()
        p.evaluate('vel=0;diario()')
        assert p.evaluate('[E.m,E.cap,E.fin]')==[tipo,cap,fin]
        assert p.locator('[data-a=libro2]').count()==fin
    assert p.evaluate('quedan()') is None
    p.click('[data-a=libro2]')
    with p.expect_download():p.click('[data-a=copia]')
    assert p.evaluate('E.fin===1&&E.cap===6')
    p.click('[data-a=original]')
    assert p.evaluate('E.cap===7&&!E.fin&&quedan()===24')
    print('Libre, capítulo en curso y final clásico voluntario',flush=True)
    assert not errores,errores
    b.close()
server.shutdown()
