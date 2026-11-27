// Nusantara dalam Angka — charts.js
// Small dependency-free SVG chart builders. Every chart is a string of inline SVG: no canvas, no
// network, no libraries — the site renders identically offline. Numbers are formatted Indonesian-style
// (comma as the decimal mark) to match the printed publication.

export const fmt = (n, dec = 0) =>
  n.toLocaleString('id-ID', { minimumFractionDigits: dec, maximumFractionDigits: dec });

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Smooth path through points (catmull-rom -> bezier), for trend lines.
function smoothPath(pts) {
  if (pts.length < 3) return 'M' + pts.map((p) => `${p[0]},${p[1]}`).join(' L');
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return d;
}

// Line/area trend chart. series: [[label, value], ...]; opts: {w,h,unit,color,minPad}
export function lineChart(series, opts = {}) {
  const w = opts.w ?? 640, h = opts.h ?? 240, padL = 44, padR = 14, padT = 18, padB = 30;
  const vals = series.map((s) => s[1]);
  let min = Math.min(...vals), max = Math.max(...vals);
  const span = (max - min) || 1; min -= span * 0.15; max += span * 0.2;
  const X = (i) => padL + (i * (w - padL - padR)) / (series.length - 1);
  const Y = (v) => padT + ((max - v) * (h - padT - padB)) / (max - min);
  const pts = series.map((s, i) => [X(i), Y(s[1])]);
  const grid = [0, 0.5, 1].map((f) => {
    const v = min + (max - min) * f, y = Y(v);
    return `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" class="grid"/><text x="${padL - 6}" y="${y + 4}" class="axis" text-anchor="end">${fmt(v, opts.dec ?? 0)}</text>`;
  }).join('');
  const dots = series.map((s, i) =>
    `<circle cx="${pts[i][0]}" cy="${pts[i][1]}" r="3.4" class="dot"><title>${esc(s[0])}: ${fmt(s[1], opts.dec ?? 1)}${opts.unit ?? ''}</title></circle>` +
    `<text x="${pts[i][0]}" y="${h - 8}" class="axis" text-anchor="middle">${esc(s[0])}</text>` +
    (i % (opts.labelEvery ?? 1) === 0 || i === series.length - 1
      ? `<text x="${pts[i][0]}" y="${pts[i][1] - 9}" class="val" text-anchor="middle">${fmt(s[1], opts.dec ?? 1)}</text>` : '')
  ).join('');
  const area = `${smoothPath(pts)} L${pts[pts.length - 1][0]},${h - padB} L${pts[0][0]},${h - padB} Z`;
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="${esc(opts.title ?? 'grafik')}">${grid}<path d="${area}" class="area"/><path d="${smoothPath(pts)}" class="line"/>${dots}</svg>`;
}

// Vertical bars, values may be negative (drawn below a zero line). series: [[label, value], ...]
export function barChart(series, opts = {}) {
  const w = opts.w ?? 640, h = opts.h ?? 240, padL = 40, padR = 10, padT = 22, padB = 30;
  const vals = series.map((s) => s[1]);
  const max = Math.max(...vals, 0), min = Math.min(...vals, 0);
  const span = (max - min) || 1;
  const Y = (v) => padT + ((max - v) * (h - padT - padB)) / span;
  const bw = ((w - padL - padR) / series.length) * 0.62;
  const bars = series.map((s, i) => {
    const cx = padL + ((i + 0.5) * (w - padL - padR)) / series.length;
    const y1 = Y(Math.max(s[1], 0)), y2 = Y(Math.min(s[1], 0));
    const neg = s[1] < 0;
    return `<rect x="${(cx - bw / 2).toFixed(1)}" y="${y1.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(2, y2 - y1).toFixed(1)}" rx="3" class="bar${neg ? ' neg' : ''}"><title>${esc(s[0])}: ${fmt(s[1], 2)}%</title></rect>` +
      `<text x="${cx}" y="${(neg ? y2 + 15 : y1 - 6).toFixed(1)}" class="val" text-anchor="middle">${fmt(s[1], opts.dec ?? 1)}</text>` +
      `<text x="${cx}" y="${h - 8}" class="axis" text-anchor="middle">${esc(s[0])}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="${esc(opts.title ?? 'grafik batang')}"><line x1="${padL}" y1="${Y(0)}" x2="${w - padR}" y2="${Y(0)}" class="zero"/>${bars}</svg>`;
}

// Horizontal share bars with labels — for composition data (religion, sectors, ethnic groups).
export function shareBars(rows, opts = {}) {
  const w = opts.w ?? 640, rowH = 27, labelW = opts.labelW ?? 218, valW = 58;
  const h = rows.length * rowH + 6;
  const max = Math.max(...rows.map((r) => r.share));
  const bars = rows.map((r, i) => {
    const y = i * rowH + 4, bw = ((w - labelW - valW) * r.share) / max;
    return `<text x="0" y="${y + 14}" class="bar-label">${esc(r.label)}</text>` +
      `<rect x="${labelW}" y="${y + 2}" width="${Math.max(2, bw).toFixed(1)}" height="15" rx="3" class="bar ${opts.cls ?? ''}"><title>${esc(r.label)}: ${fmt(r.share, 1)}%</title></rect>` +
      `<text x="${labelW + bw + 7}" y="${y + 14}" class="val">${fmt(r.share, 1)}%</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="${esc(opts.title ?? 'grafik komposisi')}">${bars}</svg>`;
}

// Donut of sector shares. rows: [{label, share}]; slices beyond the palette fold into muted tones.
const PALETTE = ['#b91c1c', '#1e3a5f', '#d97706', '#047857', '#6d28d9', '#0e7490', '#be185d', '#4d7c0f', '#9ca3af'];
export function donut(rows, opts = {}) {
  const size = opts.size ?? 250, cx = size / 2, cy = size / 2, r = size / 2 - 6, inner = r * 0.60;
  let a = -Math.PI / 2;
  const slices = rows.map((row, i) => {
    const frac = row.share / 100, a2 = a + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(a), y1 = cy + r * Math.sin(a);
    const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    const xi = cx + inner * Math.cos(a2), yi = cy + inner * Math.sin(a2);
    const xi2 = cx + inner * Math.cos(a), yi2 = cy + inner * Math.sin(a);
    a = a2;
    return `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${large} 1 ${x2.toFixed(1)},${y2.toFixed(1)} L${xi.toFixed(1)},${yi.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${xi2.toFixed(1)},${yi2.toFixed(1)} Z" fill="${PALETTE[i % PALETTE.length]}"><title>${esc(row.label)}: ${fmt(row.share, 1)}%</title></path>`;
  }).join('');
  const legend = rows.map((row, i) =>
    `<li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span>${esc(row.label)} <b>${fmt(row.share, 1)}%</b></li>`).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" class="chart donut" role="img" aria-label="${esc(opts.title ?? 'diagram lingkaran')}">${slices}<text x="${cx}" y="${cy - 2}" class="donut-c" text-anchor="middle">PDB</text><text x="${cx}" y="${cy + 17}" class="donut-s" text-anchor="middle">menurut lapangan usaha</text></svg><ul class="legend">${legend}</ul></div>`;
}

// Population pyramid: rows top = oldest. m/f are percent of total population.
export function pyramid(rows) {
  const w = 640, rowH = 19, top = 8, mid = w / 2, scale = (mid - 78) / 5;
  const h = rows.length * rowH + top + 18;
  const bars = rows.map((r, i) => {
    const y = top + i * rowH;
    const mw = r.m * scale, fw = r.f * scale;
    return `<rect x="${(mid - mw).toFixed(1)}" y="${y}" width="${mw.toFixed(1)}" height="14" rx="2" class="pyr-m"><title>Laki-laki ${esc(r.age)}: ${fmt(r.m, 2)}%</title></rect>` +
      `<rect x="${mid}" y="${y}" width="${fw.toFixed(1)}" height="14" rx="2" class="pyr-f"><title>Perempuan ${esc(r.age)}: ${fmt(r.f, 2)}%</title></rect>` +
      `<text x="${mid - mw - 6}" y="${y + 11}" class="axis" text-anchor="end">${fmt(r.m, 1)}</text>` +
      `<text x="${mid + fw + 6}" y="${y + 11}" class="axis">${fmt(r.f, 1)}</text>`;
  }).join('');
  // Age labels sit on a clean centre band laid over the bars, so they stay legible at every width.
  const band = `<rect x="${mid - 25}" y="0" width="50" height="${h - 16}" fill="#ffffff"/>`;
  const ages = rows.map((r, i) => `<text x="${mid}" y="${top + i * rowH + 11}" class="pyr-age" text-anchor="middle">${esc(r.age)}</text>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="piramida penduduk">${bars}${band}${ages}<text x="${mid - 120}" y="${h - 2}" class="pyr-cap">← Laki-laki (%)</text><text x="${mid + 40}" y="${h - 2}" class="pyr-cap">Perempuan (%) →</text></svg>`;
}
