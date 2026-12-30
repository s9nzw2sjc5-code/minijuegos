"""Ejecutar desde la raíz. Solo datos sintéticos en un contexto temporal."""
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
class Local(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),Local)
Thread(target=server.serve_forever,daemon=True).start()
from shutil import which
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=which('chromium'))
    p=b.new_page(viewport=dict(width=390,height=844))
    p.goto(f'http://127.0.0.1:{server.server_port}/aldea.html')
    print(p.evaluate("LUGARES.map(l=>[l.k,l.caps.length,l.pl])"))
    print('lugar dificultad ayuda día gente camas comida madera piedra ánimo plazo')
    for lugar in ['isla','rio','archi','sierra','costa']:
        for dif,auto in [(0,0),(0,1),(2,1),(4,1)]:
            p.reload()
            r=p.evaluate("""([k,d,a])=>{
              Math.random=semilla(413);
              ponLugar(k);E=nueva('cap',d);mapa();casas();vel=0;
              if(a)todosA();
              for(let i=0;i<1800&&!E.ext;i++)vive(.1);
              return [E.t.toFixed(2),E.gen.length,camas(),comida(),E.res.mad,E.res.pie,Math.round(E.ani),quedan()]
            }""",[lugar,dif,auto])
            print(lugar,dif,auto,*r,flush=True)
    print('Prueba de final antiguo',p.evaluate("""()=>{
        ponLugar('isla');E=nueva('cap',4); E.cap=6;E.fin=1;E.capT=2;E.t=50;
        localStorage.setItem(clave('cap'),serie());E=carga('cap');
        return [E.cap,E.fin,E.capT,quedan()]
    }"""))
    from pathlib import Path
    p.reload()
    print(p.evaluate(Path("tests/aldea-ciclo.js").read_text()))
    b.close()
