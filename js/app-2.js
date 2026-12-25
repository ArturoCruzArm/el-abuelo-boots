// Datos de contacto: pon aquí el WhatsApp con lada de país, solo números (ej. 5214771234567).
// Mientras esté vacío, los botones de pedido llevan a su Facebook.
const CONFIG = {
  whatsapp: '524774171633',
  facebook: 'https://www.facebook.com/profile.php?id=61564477132744',
  tiktok: 'https://www.tiktok.com/@elabueloboots985',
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

function foto(piel, n) { return `img/botas/${piel.id}-${n}.jpg?v=1`; }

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
    fotos += `<button type="button" data-foto="${foto(p, n)}" data-piel="${p.nombre}" aria-label="Ampliar bota de ${p.nombre.toLowerCase()} ${n}">
      <img src="${foto(p, n)}" alt="Bota de ${p.nombre.toLowerCase()} hecha en el taller" loading="${n <= 4 ? 'eager' : 'lazy'}" width="720" height="720"></button>`;
  }
  panel.innerHTML = `
    <div class="panel-cab">
      <div><h3>${p.nombre}</h3><p>${p.texto}</p></div>
      <a class="btn" data-wa="Hola, me interesan unas botas de ${p.nombre.toLowerCase()}. ¿Me pasan precios y modelos?">
        <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#wa"/></svg>Quiero botas de ${p.nombre.toLowerCase()}</a>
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
  const url = new URL(b.dataset.foto, location.href).href;
  visorImg.src = b.dataset.foto;
  visorImg.alt = 'Bota de ' + b.dataset.piel.toLowerCase();
  visorPedir.href = waLink(`Hola, me interesa este modelo de ${b.dataset.piel.toLowerCase()}: ${url}`);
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
  btnMusica.setAttribute('aria-label', sonando ? 'Pausar música' : 'Reproducir música');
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
