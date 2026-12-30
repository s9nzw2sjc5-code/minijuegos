"""Desde la raíz, con Playwright para Python y Chromium del sistema."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from pathlib import Path
from playwright.sync_api import sync_playwright
from shutil import which
import json, re

class Local(SimpleHTTPRequestHandler):
    version = 0
    def log_message(self, *args): pass
    def do_GET(self):
        if self.path == '/sw.js':
            self.send_response(200)
            self.send_header('Content-Type','application/javascript')
            self.end_headers()
            self.wfile.write((re.sub(r'minijuegos-v(\d+)',lambda m:'minijuegos-v'+str(int(m[1])+Local.version),Path('sw.js').read_text())).encode())
        elif Local.version == 1 and self.path == '/meta/motor.js':
            self.send_error(503)
        else:
            try: super().do_GET()
            except (BrokenPipeError, ConnectionResetError): pass  # descarga cancelada durante el 503

server = ThreadingHTTPServer(('127.0.0.1',0),Local)
Thread(target=server.serve_forever,daemon=True).start()
url='http://127.0.0.1:'+str(server.server_port)+'/'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    ctx=browser.new_context(**pw.devices['iPhone 13'])
    p=ctx.new_page()
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.goto(url)
    p.evaluate("""async()=>{
      await caches.open('minijuegos-externa');
      await caches.open('minijuegos-v41');
      await navigator.serviceWorker.register('sw.js');
      await navigator.serviceWorker.ready;
    }""")
    p.reload()
    p.wait_for_function('!!navigator.serviceWorker.controller')
    assert len(p.evaluate("caches.keys()"))==2
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
    Local.version=1
    state=p.evaluate("""async()=>{
      const r=await navigator.serviceWorker.getRegistration();
      await r.update();
      const w=r.installing;
      if(!w)return 'redundant';
      return new Promise(ok=>w.onstatechange=()=>ok(w.state))
    }""")
    assert state=='redundant', state
    assert p.evaluate("fetch('meta/motor.js').then(r=>r.ok)")
    Local.version=2
    p.evaluate("""async()=>{
      const r=await navigator.serviceWorker.getRegistration();await r.update()
    }""")
    p.wait_for_function('async()=>!!(await navigator.serviceWorker.getRegistration()).waiting')
    p.close()
    p=ctx.new_page()
    p.on('pageerror',lambda e: errors.append(str(e)))
    ctx.set_offline(True)
    p.goto(url+'index.html')
    assert 'minijuegos-externa' in p.evaluate('caches.keys()')
    for card in p.locator('.card').all():
        j=card.get_attribute('data-g')
        card.click()
        p.frame_locator('#f-'+j).locator('body').wait_for()
        p.wait_for_function("id=>document.getElementById('f-'+id).contentWindow.memoriaJuego!==undefined",arg=j)
        if j=='aldea':
            aldea=p.frame_locator('#f-aldea')
            for selector in ['[data-m=cap]','[data-l=isla]','[data-d="1"]']:
                aldea.locator(selector).click()
            p.evaluate("document.getElementById('f-aldea').contentWindow.copia()")
        if j=='granjita':
            p.frame_locator('#f-granjita').locator('[data-m=valle]').click()
            p.evaluate("document.getElementById('f-granjita').contentWindow.guardaYa()")
        p.click('#back')
        p.wait_for_selector('#menu')
        print(j,flush=True)
    p.click('#favorito')
    p.select_option('#grupo','fav')
    assert p.locator('.card:visible').count()==1
    p.reload()
    p.click('#seguir')
    assert p.locator('#f-tetris.on').count()==1
    p.click('#back')
    p.wait_for_selector('#menu')
    p.click('summary')
    with p.expect_download(timeout=6000) as d:
        p.click('#exportarTodo')
    data=json.loads(d.value.path().read_text())
    assert data['datos']['mjUltimo']=='tetris'
    assert json.loads(data['datos']['aldeaCap'])['gen']
    assert json.loads(data['datos']['granjitaValle'])['modo']=='valle'
    p.reload()
    p.click('summary')
    p.evaluate("localStorage.setItem('mjUltimo','2048')")
    p.set_input_files('#archivoTodo',d.value.path())
    p.wait_for_selector('#aplicarTodo')
    assert p.evaluate("localStorage.mjUltimo")=='2048'
    p.once('dialog',lambda dialog:dialog.accept())
    p.click('#aplicarTodo')
    p.wait_for_function("localStorage.mjUltimo==='tetris'")
    p.evaluate("""()=>{
      const old=Storage.prototype.setItem;
      Storage.prototype.setItem=()=>{throw new DOMException('quota','QuotaExceededError')};
      memoriaJuego.set('bs2048',123);
      Storage.prototype.setItem=old
    }""")
    p.click('#fallo-memoria')
    assert p.evaluate("localStorage.bs2048")=='123'
    p.evaluate("""()=>{
      Object.defineProperty(window,'localStorage',{get(){throw new DOMException('no','SecurityError')}});
      memoriaJuego.set('save2048','test')
    }""")
    assert p.locator('#fallo-memoria').is_visible()
    assert p.evaluate("memoriaJuego.get('save2048')")=='test'
    assert not errors,errors
    browser.close()
server.shutdown()
