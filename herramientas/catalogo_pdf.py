"""Genera los PDF del catálogo a partir de js/catalogo-datos.js.
Uso, desde la carpeta del sitio:  python herramientas/catalogo_pdf.py
pdf/  = con WhatsApp.   pdf/revendedores/ = sin teléfono ni enlaces, para quien revende."""
import base64, concurrent.futures, io, itertools, json, pathlib, subprocess, tempfile, urllib.parse
from PIL import Image

RAIZ = pathlib.Path(__file__).resolve().parent.parent
CHROME = next(p for p in (r'C:\Program Files\Google\Chrome\Application\chrome.exe',
    r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
    r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe') if pathlib.Path(p).exists())
WA, TEL = '524774171633', '+52 477 417 1633'
datos = (RAIZ / 'js/catalogo-datos.js').read_text(encoding='utf-8')
GRUPOS = json.loads(datos.split('const CATALOGO =', 1)[1].strip().rstrip(';'))

def foto(nombre, recorte=None):
    """Foto entera. recorte=(ancho/alto) solo para la portada."""
    im = Image.open(RAIZ / f'img/enteras/{nombre}.jpg').convert('RGB')
    if recorte:
        w, h = im.size; n = int(w / recorte); y = int((h - n) * .75); im = im.crop((0, y, w, y + n))
    im.thumbnail((1000, 900), Image.LANCZOS)
    b = io.BytesIO(); im.save(b, 'JPEG', quality=80, optimize=True)
    return im.width / im.height, 'data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode()

ANCHO, ALTO, SEP = 7.5, 3.82, .22  # pulgadas
def renglones(ms):
    """Reparte las fotos en renglones de la misma altura, sin recortar ninguna.
    Usa las menos hojas posibles (dos renglones por hoja) sin que las fotos queden chicas."""
    P = [f(m['fotos'][0])[0] for m in ms]
    alto = lambda i, j: min(ALTO, (ANCHO - SEP * (j - i - 1)) / sum(P[i:j]))
    for n in range(2, len(ms) + 2, 2):
        def opciones():
            for c in itertools.combinations(range(1, len(ms)), min(n, len(ms)) - 1):
                k = [0, *c, len(ms)]; yield list(zip(k, k[1:]))
        mejor = max(opciones(), key=lambda o: (min(alto(*r) for r in o), sum(alto(*r) for r in o)))
        if min(alto(*r) for r in mejor) >= 2.7: break
    return [(alto(i, j), list(zip(ms[i:j], P[i:j]))) for i, j in mejor]

def placa():
    return 'data:image/jpeg;base64,' + base64.b64encode((RAIZ / 'img/placa-logo.jpg').read_bytes()).decode()

FOTOS = {}
def f(*a, **k):
    c = (a, tuple(k.items()))
    if c not in FOTOS: FOTOS[c] = foto(*a, **k)
    return FOTOS[c]

CSS = '''
@page { size: 8.5in 11in; margin: 0 }
* { box-sizing: border-box; -webkit-print-color-adjust: exact }
body { margin: 0; font: 15pt/1.4 Archivo, sans-serif; color: #2A1911 }
h1, h2 { font-family: "Alfa Slab One", serif; font-weight: 400; line-height: 1.05; margin: 0 }
.hoja { width: 8.5in; height: 11in; padding: .5in; background: #F2E7D3; break-after: page; overflow: hidden; position: relative }
.hoja:last-child { break-after: auto }
.tapa { background: #B8321A; color: #F2E7D3; padding: 0; display: grid; grid-template-rows: 6.4in 1fr }
.tapa .f { background-size: cover; background-position: center }
.tapa .t { padding: .45in .5in; display: grid; grid-template-columns: 1fr 2in; gap: .4in; align-items: center }
.tapa h1 { font-size: 58pt } .tapa p { margin: .15in 0 0; font-size: 17pt } .tapa img { width: 2in; border-radius: 4px }
.cab { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 4px solid #B8321A; padding-bottom: .1in; height: .62in }
.cab h2 { font-size: 27pt; color: #8C2311 } .cab span { font-size: 12pt }
.fila { display: flex; gap: .22in; margin-top: .2in }
.fila a { color: inherit; text-decoration: none }
.fila img { width: 100%; display: block; border-radius: 3px }
.fila b { display: block; margin-top: .06in; font-size: 14pt; font-weight: 800; line-height: 1.2 }
.fila span { display: block; font-size: 12pt; line-height: 1.15; min-height: .2in; color: #59402f }
.fin { background: #24140D; color: #F2E7D3 }
.fin h2 { font-size: 34pt; margin-bottom: .3in }
.fin ol { margin: 0; padding-left: .35in; font-size: 17pt } .fin li { margin-bottom: .16in }
.fin .tel { display: inline-block; margin-top: .25in; padding: .16in .28in; background: #E8B53C; color: #24140D; font-weight: 800; font-size: 20pt; border-radius: 4px; text-decoration: none }
.fin .fila { margin: .15in 0 .4in } .fin .fila span { color: #E3CDA6 }
'''

def html(en, contacto):
    L, t = ('en' if en else 'es'), (lambda es, e: e if en else es)
    link = lambda txt: f'https://wa.me/{WA}?text=' + urllib.parse.quote(txt)
    def ficha(m, g, w):
        w = f'style="width:{w:.3f}in;flex:none"'
        s = f'<img src="{f(m["fotos"][0])[1]}"><b>{m["clave"]}</b><span>{m[L]}</span>'
        if not contacto: return f'<div {w}>{s}</div>'
        msg = t(f'Hola, me interesa {m["clave"]} del catálogo ({g["es"]}: {m["es"]}). ¿Me pasan precio?',
                f'Hi, I\'m interested in {m["clave"]} from the catalog ({g["en"]}: {m["en"]}). Can you send me the price?\n(Catálogo en inglés: {g["es"]}, {m["es"]})')
        return f'<a {w} href="{link(msg)}">{s}</a>'
    p = [f'''<div class="hoja tapa"><div class="f" style="background-image:url({f('bordadas-2', recorte=1.33)[1]})"></div>
<div class="t"><div><h1>{t('Catálogo', 'Catalog')}</h1><p>{t('Botas de pieles originales, hechas a la medida en León, Guanajuato', 'Genuine skin boots, made to measure in León, Guanajuato, Mexico')}</p></div><img src="{placa()}"></div></div>''']
    for g in GRUPOS:
        if g.get('suelas'): suelas = g; continue
        filas = renglones(g['modelos'])
        for i in range(0, len(filas), 2):
            nota = t('Toca una foto para pedir precio', 'Tap a photo to ask for a price') if contacto else ''
            cuerpo = ''.join('<div class="fila">' + ''.join(ficha(m, g, h * q) for m, q in r) + '</div>' for h, r in filas[i:i + 2])
            p.append(f'<div class="hoja"><div class="cab"><h2>{g[L]}</h2><span>{nota}</span></div>{cuerpo}</div>')
    pasos = [t('Elige la clave del modelo y la suela.', 'Choose the style code and the sole.'),
             t('Dinos tu talla y la horma: rodeo, Dubái, oval o bulldog.', 'Tell us your size and toe shape: rodeo, Dubai, oval or bulldog.'),
             t('Si la quieres en otra piel o color, dinos cuál.', 'If you want another skin or color, tell us which one.'),
             t('Te damos precio y tiempo de entrega.', 'We give you the price and delivery time.')]
    pie = f'<a class="tel" href="{link(t("Hola, vi el catálogo y quiero pedir informes.", "Hi, I saw the catalog and I would like more information."))}">WhatsApp {TEL}</a>' if contacto else ''
    p.append(f'''<div class="hoja fin"><h2>{t('Elige tu suela', 'Choose your sole')}</h2><div class="fila">{"".join(ficha(m, suelas, 1.7) for m in suelas['modelos'])}</div>
<h2>{t('Cómo pedir', 'How to order')}</h2><ol>{"".join(f"<li>{x}</li>" for x in pasos)}</ol>{pie}</div>''')
    return f'<!doctype html><html lang="{L}"><meta charset="utf-8"><title>{t("Catálogo", "Catalog")} El Abuelo Boots</title><link href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Archivo:wght@400..800&display=block" rel="stylesheet"><style>{CSS}</style><body>{"".join(p)}</body></html>'

(RAIZ / 'pdf/revendedores').mkdir(parents=True, exist_ok=True)
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
    def generar(en, contacto, salida):
        h = pathlib.Path(tmp) / f'{en}{contacto}.html'
        subprocess.run([CHROME, '--headless=new', '--disable-gpu', f'--user-data-dir={tmp}/perfil{en}{contacto}', '--no-pdf-header-footer',
                        '--virtual-time-budget=8000', f'--print-to-pdf={RAIZ / salida}', h.as_uri()], check=True, capture_output=True, timeout=50)
        return f'{salida} {(RAIZ / salida).stat().st_size // 1024} KB'
    trabajos = ((0, 1, 'pdf/catalogo-el-abuelo-boots.pdf'), (1, 1, 'pdf/el-abuelo-boots-catalog.pdf'),
                (0, 0, 'pdf/revendedores/catalogo-sin-telefono.pdf'), (1, 0, 'pdf/revendedores/catalog-no-phone.pdf'))
    for en, contacto, _ in trabajos:
        (pathlib.Path(tmp) / f'{en}{contacto}.html').write_text(html(en, contacto), encoding='utf-8')
    with concurrent.futures.ThreadPoolExecutor(2) as e:
        for r in e.map(lambda t: generar(*t), trabajos): print(r)
