// main.js — routing and the interactive controls.
// Routes: #/ overview, #/people, #/economy, #/wellbeing, #/provinces,
// #/sources. window.__shotReady flips true once a view is on screen, so a
// screenshot script knows when to capture.

import { provinces } from './data.js';
import {
  compareResult, economyView, homeView, missingView, peopleView,
  provincesView, sourcesView, wellbeingView,
} from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('nav a')];

function setActive(route) {
  for (const link of navLinks) link.classList.toggle('active', link.getAttribute('href') === `#${route}`);
}

function wirePeopleControls() {
  const search = document.getElementById('prov-search');
  const island = document.getElementById('prov-island');
  const sortBtn = document.getElementById('prov-sort');
  const count = document.getElementById('prov-count');
  const tbody = document.querySelector('#prov-table tbody');
  if (!search || !tbody) return;
  let ascending = false;
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    const isl = island.value;
    const rows = [...tbody.querySelectorAll('tr')];
    const sorted = rows.sort((ra, rb) => {
      const pa = provinces.find((p) => p.name.toLowerCase() === ra.dataset.name);
      const pb = provinces.find((p) => p.name.toLowerCase() === rb.dataset.name);
      return ascending ? pa.pop - pb.pop : pb.pop - pa.pop;
    });
    let shown = 0;
    for (const row of sorted) {
      const hit = (!q || row.textContent.toLowerCase().includes(q)) && (!isl || row.dataset.island === isl);
      row.hidden = !hit; if (hit) shown += 1; tbody.appendChild(row);
    }
    count.textContent = `Showing ${shown} of ${rows.length} provinces (2020 Census)`;
    sortBtn.textContent = ascending ? 'Sort: smallest first' : 'Sort: largest first';
  };
  search.addEventListener('input', apply);
  island.addEventListener('change', apply);
  sortBtn.addEventListener('click', () => { ascending = !ascending; apply(); });
  apply();
}

function wireCompareControls() {
  const a = document.getElementById('cmp-a');
  const b = document.getElementById('cmp-b');
  const out = document.getElementById('cmp-out');
  if (!a || !b || !out) return;
  a.value = 'West Java'; b.value = 'Jakarta';
  const apply = () => { out.innerHTML = compareResult(a.value, b.value); };
  a.addEventListener('change', apply);
  b.addEventListener('change', apply);
  apply();
}

const routes = {
  '/': [homeView, 'Indonesia in Numbers \u2014 National Statistics'],
  '/people': [peopleView, 'People & Population | Indonesia in Numbers'],
  '/economy': [economyView, 'Economy | Indonesia in Numbers'],
  '/wellbeing': [wellbeingView, 'Wellbeing & Society | Indonesia in Numbers'],
  '/provinces': [provincesView, 'Compare Provinces | Indonesia in Numbers'],
  '/sources': [sourcesView, 'Sources & Method | Indonesia in Numbers'],
};

function render() {
  window.__shotReady = false;
  const route = location.hash.replace(/^#/, '') || '/';
  const entry = routes[route];
  document.title = entry ? entry[1] : 'Not found | Indonesia in Numbers';
  app.innerHTML = entry ? entry[0]() : missingView();
  setActive(entry ? route : '');
  if (route === '/people') wirePeopleControls();
  if (route === '/provinces') wireCompareControls();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
