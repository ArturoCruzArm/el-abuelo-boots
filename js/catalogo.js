const EN = document.documentElement.lang === 'en';
const RAIZ = EN ? '../../' : '../';
const WHATSAPP = '524774171633'; // el mismo de js/app-2.js
const T = EN ? {
  todas: 'All', agregar: 'Add', quitar: 'Added', otra: 'See another photo', ampliar: 'Enlarge',
  cuenta: n => n === 1 ? '1 item chosen' : `${n} items chosen`,
  hola: 'Hi, I\'m interested in these from the catalog:', nota: '(Catálogo en inglés)', cierre: 'Can you send me prices?',
} : {
  todas: 'Todas', agregar: 'Agregar', quitar: 'Agregada', otra: 'Ver otra foto', ampliar: 'Ampliar',
  cuenta: n => n === 1 ? '1 elegida' : `${n} elegidas`,
  hola: 'Hola, me interesan estos modelos del catálogo:', nota: '', cierre: '¿Me pasan precios?',
};
const L = EN ? 'en' : 'es';
const modelos = new Map();
CATALOGO.forEach(g => g.modelos.forEach(m => modelos.set(m.clave, { ...m, piel: g })));

// La selección se conserva si el cliente cierra la página o cambia de idioma
let elegidas = new Set();
try { elegidas = new Set(JSON.parse(localStorage.getItem('abuelo-catalogo') || '[]').filter(c => modelos.has(c))); } catch {}

const lista = document.getElementById('lista');
const filtros = document.getElementById('filtros');
const barra = document.getElementById('seleccion');
const src = f => `${RAIZ}img/enteras/${f}.jpg?v=1`;

lista.innerHTML = CATALOGO.map((g, i) => `
  <section class="grupo" data-grupo="${i}" aria-labelledby="g${i}">
    <h2 id="g${i}">${g[L]}</h2>
    <ul class="modelos">${g.modelos.map(m => `
      <li class="modelo" data-clave="${m.clave}">
        <div class="foto"><button type="button" class="ampliar" aria-label="${T.ampliar} ${m.clave}"><img src="${src(m.fotos[0])}" alt="${g[L]}: ${m[L]}" loading="lazy" width="720" height="960"></button>
          ${m.fotos.length > 1 ? `<button type="button" class="otra">${T.otra}</button>` : ''}</div>
        <p class="clave">${m.clave}</p>
        <p class="nombre">${m[L]}</p>
        <button type="button" class="elegir" aria-label="${T.agregar} ${m.clave}"></button>
      </li>`).join('')}</ul>
  </section>`).join('');

filtros.innerHTML = [T.todas, ...CATALOGO.map(g => g[L])]
  .map((n, i) => `<button type="button" data-ver="${i - 1}" aria-pressed="${i === 0}">${n}</button>`).join('');
filtros.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  filtros.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
  lista.querySelectorAll('.grupo').forEach(s => { s.hidden = b.dataset.ver !== '-1' && s.dataset.grupo !== b.dataset.ver; });
  if (lista.getBoundingClientRect().top < 0) lista.scrollIntoView();
});

function pintar() {
  lista.querySelectorAll('.modelo').forEach(li => {
    const si = elegidas.has(li.dataset.clave);
    li.classList.toggle('elegida', si);
    const b = li.querySelector('.elegir');
    b.textContent = si ? T.quitar : T.agregar;
    b.setAttribute('aria-pressed', si);
  });
  barra.hidden = elegidas.size === 0;
  document.body.classList.toggle('con-seleccion', elegidas.size > 0);
  document.getElementById('cuenta').textContent = T.cuenta(elegidas.size);
  const renglones = [...modelos.values()].filter(m => elegidas.has(m.clave))
    .map(m => `${m.clave} ${m.piel[L]}: ${m[L]}`);
  document.getElementById('pedir').href = `https://wa.me/${WHATSAPP}?text=` +
    encodeURIComponent([T.hola, ...renglones, T.cierre, T.nota].filter(Boolean).join('\n'));
  try { localStorage.setItem('abuelo-catalogo', JSON.stringify([...elegidas])); } catch {}
}

lista.addEventListener('click', e => {
  const li = e.target.closest('.modelo');
  if (!li) return;
  const m = modelos.get(li.dataset.clave);
  if (e.target.closest('.otra')) {
    const img = li.querySelector('img');
    const i = (Number(img.dataset.i || 0) + 1) % m.fotos.length;
    img.dataset.i = i;
    img.src = src(m.fotos[i]);
  } else if (e.target.closest('.ampliar')) {
    const img = li.querySelector('img');
    visorImg.src = img.src;
    visorImg.alt = img.alt;
    document.getElementById('visorTexto').textContent = `${m.clave} ${m[L]}`;
    visor.showModal();
  } else if (e.target.closest('.elegir')) {
    elegidas.has(m.clave) ? elegidas.delete(m.clave) : elegidas.add(m.clave);
    pintar();
  }
});
const visor = document.getElementById('visor');
const visorImg = document.getElementById('visorImg');
document.getElementById('visorCerrar').addEventListener('click', () => visor.close());
visor.addEventListener('click', e => { if (e.target === visor) visor.close(); });
document.getElementById('borrar').addEventListener('click', () => { elegidas.clear(); pintar(); });
pintar();
