// Datos de contacto: pon aquí el WhatsApp con lada de país, solo números (ej. 5214771234567).
// Mientras esté vacío, los botones de pedido llevan a su Facebook.
const CONFIG = {
  whatsapp: '524774171633',
  facebook: 'https://www.facebook.com/profile.php?id=61564477132744',
  tiktok: 'https://www.tiktok.com/@elabueloboots985',
};

// La página en inglés vive en /en/ y usa este mismo archivo
const EN = document.documentElement.lang === 'en';
const RAIZ = EN ? '../' : '';

// En inglés, los mensajes llevan una nota en español para quien contesta en el taller
const PIELES_EN = {
  piton: { nombre: 'Python',
    texto: 'Large, bold scales. We make it in natural, brown, black, honey, red and more colors, in genuine exotic or embossed leather.' },
  cocodrilo: { nombre: 'Crocodile',
    texto: 'Belly, tail or pieced. In bone, honey, brown, black, green and white.' },
  avestruz: { nombre: 'Ostrich',
    texto: 'With its signature quill bumps, or ostrich leg. In bone, gray, brown, black and yellow.' },
  pirarucu: { nombre: 'Pirarucu (arapaima)',
    texto: 'Fish leather with large scales. Brown, black, honey, or white with black. Made to order.' },
  mantarraya: { nombre: 'Stingray',
    texto: 'Pearled and very tough. Smooth, or Versace style with the diamond on the front.' },
  'pelo-de-vaca': { nombre: 'Hair-on cowhide',
    texto: 'No two pairs look the same because every hide is different. A favorite for women, men and kids.' },
  clasicas: { nombre: 'Crazy horse and woven',
    texto: 'Crazy horse leather, woven petatillo, bull shoulder and hand-tooled leather. For every day and for work.' },
};

const PIELES = [
  { id: 'piton', nombre: 'Pitón', fotos: 8,
    texto: 'Escama grande y marcada. La trabajamos en natural, café, negro, miel, rojo y más colores, en exótico original o grabado.' },
  { id: 'cocodrilo', nombre: 'Cocodrilo', fotos: 8,
    texto: 'Panza, cola o apiezado. En hueso, miel, café, negro, verde y blanco.' },
  { id: 'avestruz', nombre: 'Avestruz', fotos: 8,
    texto: 'Con su punteado característico, o pata de avestruz. En hueso, gris, café, negro y amarillo.' },
  { id: 'pirarucu', nombre: 'Pirarucú', fotos: 6,
    texto: 'Piel de pescado con escama grande. Café, negro, miel o blanco con negro. Se hace sobre pedido.' },
  { id: 'mantarraya', nombre: 'Mantarraya', fotos: 3,
    texto: 'Piel de perla, muy resistente. Lisa o estilo Versace con el diamante al frente.' },
  { id: 'pelo-de-vaca', nombre: 'Pelo de vaca', fotos: 5,
    texto: 'Ningún par sale igual porque cada piel es distinta. De las más pedidas para dama, caballero y niño.' },
  { id: 'clasicas', nombre: 'Crazy y petatillo', fotos: 8,
    texto: 'Piel crazy, petatillo, cuello de toro y cincelado. Para el diario y para el trabajo.' },
];

const T = EN ? {
  boton: n => `Get ${n.toLowerCase()} boots`,
  pedir: p => `Hi, I'm interested in ${p.nombre.toLowerCase()} boots. Can you send me prices and styles?\n(Página en inglés: botas de ${p.es.toLowerCase()})`,
  modelo: (p, url) => `Hi, I'm interested in this ${p.nombre.toLowerCase()} style: ${url}\n(Página en inglés: botas de ${p.es.toLowerCase()})`,
  ampliar: (n, i) => `Enlarge ${n.toLowerCase()} boot ${i}`,
  alt: n => `${n} boot made in our workshop`,
  pausar: 'Pause music', reproducir: 'Play music',
} : {
  boton: n => `Quiero botas de ${n.toLowerCase()}`,
  pedir: p => `Hola, me interesan unas botas de ${p.nombre.toLowerCase()}. ¿Me pasan precios y modelos?`,
  modelo: (p, url) => `Hola, me interesa este modelo de ${p.nombre.toLowerCase()}: ${url}`,
  ampliar: (n, i) => `Ampliar bota de ${n.toLowerCase()} ${i}`,
  alt: n => `Bota de ${n.toLowerCase()} hecha en el taller`,
  pausar: 'Pausar música', reproducir: 'Reproducir música',
};
PIELES.forEach(p => { p.es = p.nombre; if (EN) Object.assign(p, PIELES_EN[p.id]); });

function waLink(msg) {
  return CONFIG.whatsapp
    ? 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(msg)
    : CONFIG.facebook;
}

function conectarEnlaces(root) {
  root.querySelectorAll('[data-wa]').forEach(a => {
    a.href = waLink(a.dataset.wa);
    a.target = '_blank';
    a.rel = 'noopener';
  });
  root.querySelectorAll('[data-red]').forEach(a => {
    a.href = CONFIG[a.dataset.red];
    a.target = '_blank';
    a.rel = 'noopener';
  });
}

const tabs = document.getElementById('tabs');
const panel = document.getElementById('panel');

function foto(piel, n) { return `${RAIZ}img/botas/${piel.id}-${n}.jpg?v=1`; }

PIELES.forEach((p, i) => {
  const b = document.createElement('button');
  b.className = 'piel';
  b.type = 'button';
  b.role = 'tab';
  b.id = 'tab-' + p.id;
  b.setAttribute('aria-controls', 'panel');
  b.innerHTML = `<span class="muestra" style="background-image:url('${foto(p, 1)}')"></span>${p.nombre}`;
  b.addEventListener('click', () => mostrar(i));
  tabs.appendChild(b);
});

tabs.addEventListener('keydown', e => {
  const btns = [...tabs.children];
  const i = btns.indexOf(document.activeElement);
  if (i < 0) return;
  let j = null;
  if (e.key === 'ArrowRight') j = (i + 1) % btns.length;
  if (e.key === 'ArrowLeft') j = (i - 1 + btns.length) % btns.length;
  if (j !== null) { e.preventDefault(); mostrar(j); btns[j].focus(); }
});

function mostrar(i) {
  const p = PIELES[i];
  [...tabs.children].forEach((b, k) => {
    b.setAttribute('aria-selected', k === i);
    b.tabIndex = k === i ? 0 : -1;
  });
  panel.setAttribute('aria-labelledby', 'tab-' + p.id);
  let fotos = '';
  for (let n = 1; n <= p.fotos; n++) {
    fotos += `<button type="button" data-foto="${foto(p, n)}" data-piel="${i}" aria-label="${T.ampliar(p.nombre, n)}">
      <img src="${foto(p, n)}" alt="${T.alt(p.nombre)}" loading="${n <= 4 ? 'eager' : 'lazy'}" width="720" height="720"></button>`;
  }
  panel.innerHTML = `
    <div class="panel-cab">
      <div><h3>${p.nombre}</h3><p>${p.texto}</p></div>
      <a class="btn" data-wa="${T.pedir(p)}">
        <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#wa"/></svg>${T.boton(p.nombre)}</a>
    </div>
    <div class="galeria">${fotos}</div>`;
  conectarEnlaces(panel);
}

// Visor: al tocar una foto se amplía y se puede pedir ese modelo con la foto
const visor = document.getElementById('visor');
const visorImg = document.getElementById('visorImg');
const visorPedir = document.getElementById('visorPedir');

panel.addEventListener('click', e => {
  const b = e.target.closest('[data-foto]');
  if (!b) return;
  const p = PIELES[b.dataset.piel];
  const url = new URL(b.dataset.foto, location.href).href;
  visorImg.src = b.dataset.foto;
  visorImg.alt = T.alt(p.nombre);
  visorPedir.href = waLink(T.modelo(p, url));
  visor.showModal();
});
document.getElementById('visorCerrar').addEventListener('click', () => visor.close());
visor.addEventListener('click', e => { if (e.target === visor) visor.close(); });

// Respeta a quien pidió menos movimiento: el video de portada queda en pausa
const vp = document.getElementById('videoPortada');
if (matchMedia('(prefers-reduced-motion: reduce)').matches) { vp.removeAttribute('autoplay'); vp.pause(); }

// Solo un video de la sección a la vez
document.querySelectorAll('.clips video').forEach(v => v.addEventListener('play', () => {
  document.querySelectorAll('.clips video').forEach(o => { if (o !== v) o.pause(); });
}));

visorPedir.target = '_blank';
visorPedir.rel = 'noopener';
conectarEnlaces(document);
mostrar(0);

// Música. El navegador solo deja sonar el audio después de un clic, por eso la
// bienvenida se muestra siempre y startMusic() se llama dentro del mismo clic.
const cancion = document.getElementById('cancion');
const btnMusica = document.getElementById('musica');
let fallbackArmado = false;

function estadoMusica(sonando) {
  btnMusica.classList.toggle('sonando', sonando);
  btnMusica.setAttribute('aria-pressed', String(sonando));
  btnMusica.setAttribute('aria-label', sonando ? T.pausar : T.reproducir);
}

// Safari/iOS a veces rechaza el primer play(): se reintenta en el siguiente toque
function armarFallback() {
  if (fallbackArmado) return;
  fallbackArmado = true;
  const reintentar = () => {
    fallbackArmado = false;
    if (cancion.paused) cancion.play().catch(() => {});
  };
  document.addEventListener('pointerdown', reintentar, { once: true });
  document.addEventListener('touchend', reintentar, { once: true });
}

function startMusic() {
  const p = cancion.play();
  if (p && p.catch) p.catch(() => { estadoMusica(false); armarFallback(); });
}

cancion.volume = 0.8;
cancion.addEventListener('play', () => estadoMusica(true));
cancion.addEventListener('pause', () => estadoMusica(false));
btnMusica.addEventListener('click', () => { if (cancion.paused) startMusic(); else cancion.pause(); });
estadoMusica(false);

// Si el cliente cambia de pestaña se pausa, y vuelve a sonar al regresar
let pausadaPorPestana = false;
document.addEventListener('visibilitychange', () => {
  if (document.hidden && !cancion.paused) { pausadaPorPestana = true; cancion.pause(); }
  else if (!document.hidden && pausadaPorPestana) { pausadaPorPestana = false; startMusic(); }
});

const bienvenida = document.getElementById('bienvenida');
const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.body.style.overflow = 'hidden';

function entrar(conMusica) {
  if (conMusica) startMusic(); // en el mismo gesto, sin esperar nada
  bienvenida.classList.add('cerrando');
  document.body.style.overflow = '';
  setTimeout(() => { bienvenida.hidden = true; }, sinMovimiento ? 0 : 350);
}
document.getElementById('entrar').addEventListener('click', () => entrar(true));
document.getElementById('entrarSin').addEventListener('click', () => entrar(false));
bienvenida.addEventListener('keydown', e => { if (e.key === 'Escape') entrar(false); });
document.getElementById('entrar').focus();
