// charts.js — tiny inline-SVG charts drawn from the series in data.js.
// No library, no canvas, no network: each function returns an SVG string
// with labelled axes, value labels a reader can check, and a zero line
// whenever a series crosses zero.

function fmt(value, decimals) {
  return value.toFixed(decimals).replace('-', '\u2212');
}

/** A line-and-dot chart for a yearly series. Handles negative values. */
export function lineChart(series, options = {}) {
  const decimals = options.decimals ?? (series.points.some((p) => p.value < 1 && p.value > 0) ? 3 : 2);
  const width = 640; const height = 250;
  const padL = 44; const padR = 14; const padT = 18; const padB = 30;
  const values = series.points.map((p) => p.value);
  let min = Math.min(...values, 0); let max = Math.max(...values);
  const span = (max - min) || 1; min -= span * 0.12; max += span * 0.18;
  const x = (i) => padL + (i * (width - padL - padR)) / (series.points.length - 1);
  const y = (v) => padT + ((max - v) * (height - padT - padB)) / (max - min);
  const zeroY = y(0);
  const path = series.points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const dots = series.points.map((p, i) => {
    const labelY = p.value >= 0 ? y(p.value) - 8 : y(p.value) + 16;
    return `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="3.5" class="dot"/>`
      + `<text x="${x(i).toFixed(1)}" y="${labelY.toFixed(1)}" class="vlabel" text-anchor="middle">${fmt(p.value, decimals)}</text>`
      + `<text x="${x(i).toFixed(1)}" y="${height - 8}" class="xlabel" text-anchor="middle">${p.year}</text>`;
  }).join('');
  const zeroLine = min < 0 ? `<line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${width - padR}" y2="${zeroY.toFixed(1)}" class="zero"/>` : '';
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${series.title}: ${series.unit}" class="chart">`
    + `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${height - padB}" class="axis"/>${zeroLine}`
    + `<path d="${path}" class="line" fill="none"/>${dots}</svg>`
    + `<p class="chart-unit">${series.unit} \u00b7 Source: ${series.source}</p>`;
}

/** Horizontal share bars for age groups or sector shares. */
export function shareBars(rows, unit) {
  const max = Math.max(...rows.map((r) => r.pct ?? r.share));
  const bars = rows.map((r) => {
    const value = r.pct ?? r.share;
    const label = r.group ?? r.sector;
    const pctWidth = Math.max(2, (value / max) * 100);
    return `<div class="bar-row"><span class="bar-label">${label}</span>`
      + `<span class="bar-track"><span class="bar-fill" style="width:${pctWidth.toFixed(1)}%"></span></span>`
      + `<span class="bar-value">${value.toFixed(2)}${unit}</span></div>`;
  }).join('');
  return `<div class="bars">${bars}</div>`;
}

/** A single big comparison bar pair, used on the province compare view. */
export function compareBar(label, aValue, bValue, aName, bName) {
  const max = Math.max(aValue, bValue) || 1;
  const row = (name, value) => `<div class="bar-row"><span class="bar-label">${name}</span>`
    + `<span class="bar-track"><span class="bar-fill alt" style="width:${Math.max(2, (value / max) * 100).toFixed(1)}%"></span></span>`
    + `<span class="bar-value">${value.toFixed(2)}m</span></div>`;
  return `<h3>${label}</h3><div class="bars">${row(aName, aValue)}${row(bName, bValue)}</div>`;
}
