'use strict';
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } },
};
const root = document.documentElement;
root.classList.add('js');
root.dataset.theme = store.get('tema') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
$('.theme-btn').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  store.set('tema', root.dataset.theme);
});

const menuBtn = $('.menu-btn');
const menu = $('#menu');
const setMenu = (open) => { menu.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', String(open)); };
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

const base = 'https://cristianpala24.github.io/';
const proyectos = [
  ['Juego del Número Secreto', 'juegos', 'Niveles, pistas, historial y récords.', 'JavaScript', 'Juego-Numero-Secreto', 1],
  ['Game On', 'juegos', 'Comunidad geek y gamer con sala arcade jugable.', 'HTML CSS JavaScript', 'GAME-ON', 8],
  ['Fokus', 'apps', 'Temporizador Pomodoro con tareas y estadísticas.', 'JavaScript', 'Proyecto-Fokus', 3],
  ['Alura Play', 'apps', 'Galería de videos con búsqueda y filtros.', 'HTML CSS JavaScript', 'Proyecto-Alura-Play', 2],
  ['Carta de café', 'apps', 'Menú digital con pedido y total.', 'JavaScript', 'Carta-menu-cafe', 4],
  ['Formulario de registro', 'diseno', 'Validación accesible y medidor de contraseña.', 'HTML JavaScript', 'Formulario-de-registro', 5],
  ['Galería Flexbox', 'diseno', 'Galería interactiva con visor de imágenes.', 'CSS Flexbox', 'CSS-flexbox', 6],
  ['Etiqueta de nutrición', 'diseno', 'Etiqueta que se recalcula por porciones.', 'HTML CSS JavaScript', 'Etiqueta-de-nutricion', 7],
];
const lista = $('#lista');
const el = (tag, props = {}, ...hijos) => { const n = Object.assign(document.createElement(tag), props); n.append(...hijos); return n; };
const enlace = (texto, href) => el('a', { textContent: texto, href, target: '_blank', rel: 'noopener noreferrer' });
let filtro = 'todos';
function pintar() {
  const q = $('#buscar').value.trim().toLowerCase();
  const visibles = proyectos.filter(([n, c, d, t]) => (filtro === 'todos' || c === filtro) && `${n} ${d} ${t}`.toLowerCase().includes(q));
  lista.replaceChildren(...visibles.map(([n, , d, t, repo, img]) => el('article', { className: 'card project' },
    el('img', { src: `assets/proyecto-${img}.webp`, alt: '', loading: 'lazy' }),
    el('div', {}, el('h3', { textContent: n }), el('p', { className: 'muted', textContent: d }),
      el('p', { className: 'tags' }, ...t.split(' ').map((x) => el('span', { textContent: x }))),
      el('p', { className: 'links' }, enlace('Ver demo ↗', `${base}${repo}/`), enlace('Código ↗', `https://github.com/Cristianpala24/${repo}`))))));
  $('#resultado').textContent = visibles.length ? `${visibles.length} proyecto(s)` : 'No hay proyectos que coincidan.';
}
$$('[data-filter]').forEach((b) => b.addEventListener('click', () => {
  filtro = b.dataset.filter;
  $$('[data-filter]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  pintar();
}));
$('#buscar').addEventListener('input', pintar);
pintar();

$('[data-copy]').addEventListener('click', async (e) => {
  try { await navigator.clipboard.writeText(e.target.dataset.copy); $('#aviso').textContent = 'Correo copiado ✔'; }
  catch { $('#aviso').textContent = 'No se pudo copiar; selecciona el correo manualmente.'; }
});

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('visible'); io.unobserve(x.target); } }), { threshold: 0.05 });
  $$('.reveal').forEach((s) => io.observe(s));
  const spy = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) $$('#menu a').forEach((a) => a.toggleAttribute('aria-current', a.hash === `#${x.target.id}`)); }), { rootMargin: '-40% 0px -55% 0px' });
  $$('main section[id]').forEach((s) => spy.observe(s));
} else $$('.reveal').forEach((s) => s.classList.add('visible'));
addEventListener('scroll', () => { const max = root.scrollHeight - innerHeight; $('.progress').style.transform = `scaleX(${max ? scrollY / max : 0})`; }, { passive: true });
$('#anio').textContent = new Date().getFullYear();
