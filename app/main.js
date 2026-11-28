// Router + event wiring for Data Indonesia. Hash routes: #/ (beranda),
// #/penduduk, #/ekonomi, #/sosial, #/provinsi, #/bandingkan, #/sumber.
import { homeView, populationView, economyView, socialView, provincesView, compareView, sourcesView } from './views.js';

const state = { q: '', island: 'semua', indicator: 'penduduk' };
const app = document.getElementById('app');

const ROUTES = {
  '/': homeView,
  '/penduduk': populationView,
  '/ekonomi': economyView,
  '/sosial': socialView,
  '/provinsi': () => provincesView(state),
  '/bandingkan': () => compareView(state),
  '/sumber': sourcesView,
};

function route() {
  const path = (location.hash.replace(/^#/, '') || '/').split('?')[0];
  const view = ROUTES[path] || homeView;
  app.innerHTML = view();
  document.querySelectorAll('[data-nav]').forEach((a) => {
    const map = { home: '/', population: '/penduduk', economy: '/ekonomi', social: '/sosial', provinces: '/provinsi', compare: '/bandingkan', sources: '/sumber' };
    a.classList.toggle('active', map[a.getAttribute('data-nav')] === path);
  });
  window.scrollTo(0, 0);
}

app.addEventListener('change', (e) => {
  if (e.target.id === 'filterIsland') {
    state.island = e.target.value;
    route();
  } else if (e.target.id === 'compareSelect') {
    state.indicator = e.target.value;
    route();
  }
});

app.addEventListener('input', (e) => {
  if (e.target.id === 'filterQ') {
    state.q = e.target.value;
    route();
    const box = document.getElementById('filterQ');
    if (box) { box.focus(); box.setSelectionRange(box.value.length, box.value.length); }
  }
});

window.addEventListener('hashchange', route);
route();
