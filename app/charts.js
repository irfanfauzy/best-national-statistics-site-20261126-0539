// Small SVG chart builders: bar chart and line chart. No library, no
// network — plain SVG strings drawn from the data in data.js.
import { fmtId } from './data.js';

export function barChart(bars, { width = 640, height = 260, color = '#b91c1c', showValues = true } = {}) {
  const min = Math.min(0, ...bars.map((b) => b.value));
  const max = Math.max(...bars.map((b) => b.value), 1);
  const padL = 10, padB = 28, padT = showValues ? 24 : 10;
  const span = max - min || 1;
  const bw = (width - padL * 2) / bars.length;
  let out = '';
  bars.forEach((b, i) => {
    const h = Math.max(2, ((height - padB - padT) * (b.value - min)) / span);
    const x = padL + i * bw + bw * 0.16;
    const y = height - padB - h;
    out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw * 0.68).toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${b.color || color}"><title>${b.label}: ${fmtId(b.value)}</title></rect>`;
    if (showValues) out += `<text x="${(x + bw * 0.34).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" class="bar-value">${fmtId(b.value)}</text>`;
    out += `<text x="${(x + bw * 0.34).toFixed(1)}" y="${(height - 9).toFixed(1)}" text-anchor="middle" class="bar-label">${b.label}</text>`;
  });
  if (min < 0) {
    const y0 = height - padB - ((0 - min) / span) * (height - padB - padT);
    out += `<line x1="${padL}" y1="${y0.toFixed(1)}" x2="${width - padL}" y2="${y0.toFixed(1)}" stroke="#94a3b8" stroke-width="1"/>`;
  }
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang">${out}</svg>`;
}

export function lineChart(points, { width = 640, height = 260, color = '#1d4ed8' } = {}) {
  const vals = points.map((p) => p.value);
  const min = Math.min(...vals), max = Math.max(...vals);
  const padL = 44, padR = 14, padB = 28, padT = 18;
  const span = max - min || 1;
  const x = (i) => padL + (i * (width - padL - padR)) / (points.length - 1);
  const y = (v) => padT + ((max - v) / span) * (height - padT - padB);
  let grid = '';
  for (let g = 0; g <= 4; g += 1) {
    const v = min + (span * g) / 4;
    const gy = y(v);
    grid += `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${width - padR}" y2="${gy.toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/><text x="${padL - 6}" y="${(gy + 4).toFixed(1)}" text-anchor="end" class="bar-label">${fmtId(v, 1)}</text>`;
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`).join(' ');
  const dots = points.map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4.5" fill="${color}"><title>${p.label}: ${fmtId(p.value)}</title></circle><text x="${x(i).toFixed(1)}" y="${(y(p.value) - 10).toFixed(1)}" text-anchor="middle" class="bar-value">${fmtId(p.value, 1)}</text>`).join('');
  const labels = points.map((p, i) => `<text x="${x(i).toFixed(1)}" y="${height - 9}" text-anchor="middle" class="bar-label">${p.label}</text>`).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik garis">${grid}<path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>${dots}${labels}</svg>`;
}

export function hbarRows(rows, maxValue) {
  return rows.map((r) => {
    const pct = Math.max(1, (r.value / maxValue) * 100);
    return `<div class="hbar"><span class="hbar-name">${r.label}</span><div class="hbar-track"><span style="width:${pct.toFixed(1)}%;background:${r.color || '#1d4ed8'}"></span></div><b>${r.text}</b></div>`;
  }).join('');
}
