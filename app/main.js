// Nusantara dalam Angka — main.js
// Hash router for the publication's four chapters, plus the province table's live search and sort.
// No framework and no network: routes are sections of one document, swapped into <main>.

import { homeView, popView, econView, provView, geoView, provRows } from './views.js';
import { PROVINCES } from './data.js';

const ROUTES = {
  '/': { view: homeView, title: 'Beranda' },
  '/kependudukan': { view: popView, title: 'Kependudukan' },
  '/ekonomi': { view: econView, title: 'Ekonomi' },
  '/provinsi': { view: provView, title: 'Provinsi' },
  '/geografi': { view: geoView, title: 'Geografi' },
};

const app = document.getElementById('app');

function currentPath() {
  const h = location.hash.replace(/^#/, '');
  return ROUTES[h] ? h : '/';
}

function wireProvinceTools() {
  const q = document.getElementById('q');
  const sort = document.getElementById('sort');
  const body = document.getElementById('prov-body');
  const count = document.getElementById('count');
  if (!q || !body) return;
  const density = (p) => (p.pop * 1e6) / p.area;
  const apply = () => {
    const needle = q.value.trim().toLowerCase();
    let list = PROVINCES.filter((p) =>
      !needle || p.name.toLowerCase().includes(needle) || p.capital.toLowerCase().includes(needle));
    const mode = sort.value;
    if (mode === 'pop-desc') list = [...list].sort((a, b) => b.pop - a.pop);
    if (mode === 'pop-asc') list = [...list].sort((a, b) => a.pop - b.pop);
    if (mode === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'id'));
    if (mode === 'area-desc') list = [...list].sort((a, b) => b.area - a.area);
    if (mode === 'density-desc') list = [...list].sort((a, b) => density(b) - density(a));
    body.innerHTML = list.length
      ? provRows(list)
      : '<tr><td colspan="6" class="empty">Tidak ada provinsi yang cocok dengan pencarian itu.</td></tr>';
    count.textContent = `Menampilkan ${list.length} dari ${PROVINCES.length} provinsi`;
  };
  q.addEventListener('input', apply);
  sort.addEventListener('change', apply);
  apply();
}

function render() {
  const path = currentPath();
  app.innerHTML = ROUTES[path].view();
  document.title = `${ROUTES[path].title} · Nusantara dalam Angka`;
  document.querySelectorAll('nav.tabs a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${path}`);
  });
  if (path === '/provinsi') wireProvinceTools();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
