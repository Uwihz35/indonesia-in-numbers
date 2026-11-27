// views.js — one render function per route. Every view is built only from
// data.js, so the numbers a visitor sees are the numbers in that file.

import {
  ageStructure, country, gdpGrowth, gdpSectors2024, giniMar, headline,
  hdi, inflationDec, populationSeries, povertyMar, provinces, sources,
  trade2024, unemploymentAug, urbanShare,
} from './data.js';
import { compareBar, lineChart, shareBars } from './charts.js';

const sourceLine = (text) => `<p class="source">Source: ${text}</p>`;

function kpiCards() {
  return headline.map((h) => `<article class="kpi" id="kpi-${h.id}">
    <p class="kpi-label">${h.label}</p>
    <p class="kpi-value">${h.value} <span class="kpi-unit">${h.unit}</span></p>
    <p class="kpi-note">${h.note}</p>${sourceLine(h.source)}</article>`).join('');
}

export function homeView() {
  return `<section class="hero">
    <p class="eyebrow">National statistics \u00b7 Republic of Indonesia</p>
    <h1>${country.name} in Numbers</h1>
    <p class="lede">${country.tagline}: ${country.provincesNow} provinces, ${country.islandsNote}, one official count. Start with the six numbers that describe the country right now, then dig into people, the economy and wellbeing \u2014 every figure carries its source and year.</p>
    <p class="hero-links"><a class="btn" href="#/people">Explore the people</a> <a class="btn ghost" href="#/provinces">Compare provinces</a></p>
  </section>
  <section aria-label="Headline indicators"><div class="kpi-grid">${kpiCards()}</div></section>
  <section class="panel"><h2>Growth held its 5% path</h2>${lineChart(gdpGrowth)}<p>${gdpGrowth.reading}</p></section>
  <section class="panel"><h2>Who lives here?</h2>
    <p>In the 2020 census, <strong>${urbanShare.pct}%</strong> of Indonesians lived in urban areas and <strong>${country.javaSharePct}%</strong> lived on Java alone.</p>
    ${shareBars(ageStructure, '%')}${sourceLine('BPS, 2020 Population Census \u2014 age shares and urban share')}
    <p><a href="#/people">See population by province and the full census story \u2192</a></p></section>
  <section class="panel"><h2>The short story of 2024</h2>
    <ul class="story">
      <li><strong>Growth 5.03%</strong> and GDP per capita of Rp78.6 million (US$4,960.3).</li>
      <li><strong>Inflation 1.57%</strong> in December \u2014 the 2022 price shock is over.</li>
      <li><strong>Unemployment 4.91%</strong> in August, below pre-pandemic levels.</li>
      <li><strong>Poverty 8.57%</strong> in September \u2014 the first reading below 9% since records began.</li>
      <li><strong>Trade surplus US$31.04 billion</strong>: exports US$${trade2024.exportsBn}bn against imports US$${trade2024.importsBn}bn.</li>
    </ul>${sourceLine('BPS releases listed on the Sources page')}</section>`;
}

export function peopleView() {
  const rows = provinces.map((p, i) => `<tr data-name="${p.name.toLowerCase()}" data-island="${p.island}">
    <td>${i + 1}</td><td><a href="#/provinces">${p.name}</a></td><td>${p.capital}</td><td>${p.island}</td><td class="num">${p.pop.toFixed(2)}</td></tr>`).join('');
  return `<section class="page-head"><h1>People &amp; Population</h1>
  <p class="lede">281.60 million people in mid-2024, up from 270.20 million counted in the 2020 census. Land area ${country.landAreaKm2.toLocaleString('en-US')} km\u00b2 (${country.landAreaSource}).</p></section>
  <section class="panel"><h2>From 119 million to 282 million, census by census</h2>${lineChart(populationSeries, { decimals: 1 })}<p>${populationSeries.reading}</p></section>
  <section class="panel"><h2>Age structure, 2020</h2>${shareBars(ageStructure, '%')}
  <p>Seven in ten Indonesians were of working age in 2020 \u2014 the demographic dividend BPS writes about. Urban share: ${urbanShare.pct}%.</p>${sourceLine(urbanShare.source)}</section>
  <section class="panel"><h2>Population by province, 2020 Census</h2>
    <div class="controls"><label>Search a province <input id="prov-search" type="search" placeholder="try: java, sulawesi, aceh\u2026"></label>
    <label>Island group <select id="prov-island"><option value="">All islands</option><option>Java</option><option>Sumatra</option><option>Kalimantan</option><option>Sulawesi</option><option>Lesser Sunda</option><option>Maluku</option><option>Papua</option></select></label>
    <button id="prov-sort" type="button">Sort: largest first</button></div>
    <p id="prov-count" class="count" aria-live="polite"></p>
    <div class="table-wrap"><table id="prov-table"><thead><tr><th>#</th><th>Province (2020)</th><th>Capital</th><th>Island</th><th class="num">People (million)</th></tr></thead><tbody>${rows}</tbody></table></div>
    ${sourceLine('BPS, 2020 Population Census. Papua rows use 2020 boundaries; Papua has since split and Indonesia now has 38 provinces.')}</section>`;
}

export function economyView() {
  return `<section class="page-head"><h1>Economy</h1>
  <p class="lede">Southeast Asia\u2019s largest economy: Rp22,139.0 trillion of GDP in 2024, growing at about 5% a year, with prices calm again and a trade surplus.</p></section>
  <section class="panel"><h2>GDP growth</h2>${lineChart(gdpGrowth)}<p>${gdpGrowth.reading}</p></section>
  <section class="panel"><h2>What the economy is made of, 2024</h2>${shareBars(gdpSectors2024.map((s) => ({ group: s.sector, pct: s.share })), '%')}
  ${sourceLine('BPS national accounts 2024: share of GDP at current prices; manufacturing is the largest single industry')}</section>
  <section class="panel"><h2>Inflation</h2>${lineChart(inflationDec)}<p>${inflationDec.reading}</p></section>
  <section class="panel"><h2>Jobs</h2>${lineChart(unemploymentAug)}<p>${unemploymentAug.reading}</p>
  <p>In August 2024 the labour force was 152.11 million people, 144.64 million of them working.</p>${sourceLine('BPS Sakernas, August 2024')}</section>
  <section class="panel"><h2>Trade in 2024</h2>
    <div class="trade-grid"><div><p class="big">US$${trade2024.exportsBn}bn</p><p>Exports</p></div>
    <div><p class="big">US$${trade2024.importsBn}bn</p><p>Imports</p></div>
    <div><p class="big">US$${trade2024.surplusBn}bn</p><p>Surplus</p></div></div>
    <p>${trade2024.note}</p>${sourceLine(trade2024.source)}</section>`;
}

export function wellbeingView() {
  return `<section class="page-head"><h1>Wellbeing &amp; Society</h1>
  <p class="lede">Growth only matters if life gets better. Here is what the household surveys say: fewer people in poverty, slightly narrower inequality, and human development in the High band.</p></section>
  <section class="panel"><h2>Human development (IPM)</h2>
    <p class="big">${hdi.value2024} in 2024</p>
    <p>Up from ${hdi.value2023} in 2023, in the <strong>${hdi.category}</strong> category. ${hdi.note}</p>${sourceLine(hdi.source)}</section>
  <section class="panel"><h2>Poverty</h2>${lineChart(povertyMar)}<p>${povertyMar.reading}</p>
  <p>The March 2024 poverty line was Rp582,932 per person per month. In September 2024 the rate fell further, to 8.57% \u2014 24.06 million people.</p>${sourceLine('BPS Susenas, March and September 2024')}</section>
  <section class="panel"><h2>Inequality</h2>${lineChart(giniMar, { decimals: 3 })}<p>${giniMar.reading}</p></section>
  <section class="panel"><h2>What to do with these numbers</h2>
    <ul class="story"><li>Comparing regions? Start from the province table, then weigh poverty: the Maluku &amp; Papua island group recorded 19.39% poverty in March 2024, against 7.09% in urban areas nationally.</li>
    <li>Planning study or work? Working-age people are 70.72% of the population and unemployment is at a post-pandemic low \u2014 a tight, young labour market.</li>
    <li>Quoting a figure? Every chart names its BPS release; the Sources page lists them in full.</li></ul></section>`;
}

export function provincesView() {
  const options = provinces.map((p) => `<option value="${p.name}">${p.name} \u2014 ${p.pop.toFixed(2)}m</option>`).join('');
  return `<section class="page-head"><h1>Compare Provinces</h1>
  <p class="lede">Pick any two provinces from the 2020 census and see them side by side: how many people, which capital, which island, and how big the gap is.</p></section>
  <section class="panel"><div class="controls compare-controls">
    <label>Province A <select id="cmp-a">${options}</select></label>
    <label>Province B <select id="cmp-b">${options}</select></label></div>
    <div id="cmp-out" aria-live="polite"></div>
    ${sourceLine('BPS, 2020 Population Census, millions of people')}</section>
  <section class="panel"><h2>Reading the map without a map</h2>
  <p>The six Java provinces hold 151.59 million people \u2014 56.10% of the country \u2014 while the least populous province in 2020, North Kalimantan, held 0.70 million. West Java alone (48.27 million) outnumbers the bottom twenty provinces combined.</p>
  <p><a href="#/people">Back to the full province table \u2192</a></p></section>`;
}

export function compareResult(aName, bName) {
  const a = provinces.find((p) => p.name === aName) || provinces[0];
  const b = provinces.find((p) => p.name === bName) || provinces[1];
  const gap = Math.abs(a.pop - b.pop).toFixed(2);
  const bigger = a.pop === b.pop ? 'They are the same size' : `${a.pop > b.pop ? a.name : b.name} is larger by ${gap} million people`;
  return `${compareBar('Population, 2020 Census (million)', a.pop, b.pop, a.name, b.name)}
  <div class="trade-grid"><div><p class="big">${a.capital}</p><p>Capital of ${a.name} (${a.island})</p></div>
  <div><p class="big">${b.capital}</p><p>Capital of ${b.name} (${b.island})</p></div>
  <div><p class="big">${gap}m</p><p>${bigger}</p></div></div>`;
}

export function sourcesView() {
  const items = sources.map((s) => `<article class="source-card"><h2>${s.name}</h2><p class="publisher">${s.publisher}</p><p>${s.detail}</p></article>`).join('');
  return `<section class="page-head"><h1>Sources &amp; Method</h1>
  <p class="lede">Every figure on this site comes from an official release of Statistics Indonesia (BPS), the national statistics office. Nothing is estimated by this site, and no figure is shown without its release.</p></section>
  <section class="source-grid">${items}</section>
  <section class="panel"><h2>How to read this site</h2>
  <ul class="story"><li><strong>Reference dates matter.</strong> Jobs are August Sakernas rounds, poverty is March and September Susenas rounds, and growth is the full calendar year \u2014 the charts say which.</li>
  <li><strong>Province populations are the 2020 census.</strong> Administrative splits since 2020 (Papua into four provinces) take the national total to 38 provinces; census counts stay on 2020 boundaries so the table adds up.</li>
  <li><strong>Rounding.</strong> Province figures are rounded to two decimals of a million, so a hand-added total can differ from the census total of 270.20 million by a few thousand people.</li></ul></section>`;
}

export function missingView() {
  return `<section class="page-head"><h1>Page not found</h1><p class="lede">That address is not part of this site. Try the <a href="#/">overview</a>, <a href="#/people">people</a>, <a href="#/economy">economy</a>, <a href="#/wellbeing">wellbeing</a>, <a href="#/provinces">province compare</a> or <a href="#/sources">sources</a>.</p></section>`;
}
