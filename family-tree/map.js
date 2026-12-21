// The family map: countries from Natural Earth (world-atlas), pins from places.js, journeys as routes.
{
const FT = window.FT, P = window.PLACES, J = window.JOURNEYS, pl = {};
P.forEach(p => pl[p.id] = p);
const esc = FT.esc, $ = i => document.getElementById(i);
const pt = s => typeof s === 'string' ? [pl[s].lon, pl[s].lat] : [s[1], s[0]];
const whoAt = id => new Set(pl[id].ev.flatMap(e => e[2]));
let refit = () => go('europe', 0), svg, g, proj, path, zoom, W = 0, H = 0, T = d3.zoomIdentity, active = null, gLab, started = false;

const PRESETS = {
  europe: () => P.filter(p => p.lon > -5 && p.lon < 30).map(p => [p.lon, p.lat]),
  world: () => [...P.map(p => [p.lon, p.lat]), ...J.flatMap(j => j.stops.map(pt))],
  america: () => P.filter(p => p.lon < -60 && p.lat > 20).map(p => [p.lon, p.lat])
};

async function start() {
  if (started) return; started = true;
  const box = $('mapwrap'), st = $('mapstatus');
  st.textContent = 'Loading the map…';
  let topo;
  try { topo = await (await fetch('lib/countries-50m.json')).json(); }
  catch (e) { st.textContent = 'The map could not load.'; return; }
  st.textContent = '';
  const land = topojson.feature(topo, topo.objects.countries);
  const borders = topojson.mesh(topo, topo.objects.countries, (a, b) => a !== b);
  svg = d3.select('#map');
  proj = d3.geoNaturalEarth1().rotate([-10, 0]);
  path = d3.geoPath(proj);
  g = svg.append('g');
  g.append('path').attr('class', 'sea').datum({type: 'Sphere'});
  g.append('g').attr('class', 'lands').selectAll('path').data(land.features).join('path').attr('class', 'land');
  g.append('path').attr('class', 'border').datum(borders);
  g.append('g').attr('class', 'routes').selectAll('path').data(J).join('path')
    .attr('class', 'route').attr('stroke', j => j.col)
    .datum(j => ({j, type: 'LineString', coordinates: j.stops.map(pt)}));
  const wps = J.flatMap(j => j.stops.filter(s => typeof s !== 'string').map(s => ({j, s})));
  g.append('g').attr('class', 'wps').selectAll('g').data(wps).join('g').attr('class', 'wp')
    .call(w => { w.append('circle'); w.append('text').text(d => d.s[2]); });
  const pins = g.append('g').attr('class', 'pins').selectAll('g').data(P).join('g').attr('class', 'pin')
    .attr('tabindex', 0).attr('role', 'button').attr('aria-label', d => d.name)
    .on('click', (e, d) => FT.showPlace(d.id))
    .on('keydown', (e, d) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); FT.showPlace(d.id); } });
  pins.append('circle').attr('class', 'halo');
  pins.append('circle').attr('class', 'dot');
  gLab = pins.append('text').text(d => d.name);
  zoom = d3.zoom().scaleExtent([.6, 80]).on('zoom', e => { T = e.transform; g.attr('transform', T); restyle(); });
  svg.call(zoom).on('dblclick.zoom', null);
  new ResizeObserver(size).observe(box);
  size();
}

function size() {
  const r = $('mapwrap').getBoundingClientRect();
  if (!r.width || (r.width === W && r.height === H)) return;
  W = r.width; H = r.height;
  proj.fitExtent([[10, 10], [W - 10, H - 10]], {type: 'Sphere'});
  g.selectAll('path.land,path.border,path.sea,path.route').attr('d', path);
  if (tour) { tour.gen++; show(tour.i, false); }
  g.selectAll('g.pin,g.wp').attr('data-x', d => proj(d.s ? pt(d.s) : [d.lon, d.lat])[0])
    .attr('transform', d => `translate(${proj(d.s ? pt(d.s) : [d.lon, d.lat])})`);
  refit();
}

function fitPoints(pts, dur = 700, maxK = 60) {
  const r = $('mapwrap').getBoundingClientRect(); if (r.width) { W = r.width; H = r.height; }
  const xy = pts.map(p => proj(p)), xs = xy.map(p => p[0]), ys = xy.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const side = W > 700 ? 300 : 0, w = W - side, pad = 60, h = W > 700 ? H : H * .58;
  const k = Math.max(.6, Math.min(maxK, Math.min((w - pad * 2) / Math.max(x1 - x0, 1), (h - pad * 2) / Math.max(y1 - y0, 1))));
  const t = d3.zoomIdentity.translate(side + w / 2 - k * (x0 + x1) / 2, h / 2 - k * (y0 + y1) / 2).scale(k);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!dur || reduce) { svg.interrupt().call(zoom.transform, t); return; }
  svg.transition().duration(dur).call(zoom.transform, t);
}
function go(name, dur) { refit = () => fitPoints(PRESETS[name](), 0); fitPoints(PRESETS[name](), dur); }

function restyle() {
  const k = T.k;
  g.selectAll('circle.dot').attr('r', 5.5 / k).attr('stroke-width', 1.6 / k);
  g.selectAll('circle.halo').attr('r', 14 / k);
  g.selectAll('circle.tdot').attr('r', 7 / k).attr('stroke-width', 2.5 / k);
  g.selectAll('g.wp circle').attr('r', 3.5 / k).attr('stroke-width', 1.5 / k);
  g.selectAll('g.pin text,g.wp text').attr('font-size', 12.5 / k).attr('x', 9 / k).attr('y', 4 / k).attr('stroke-width', 3 / k);
  // hide labels that would overlap, keeping the busiest places
  const order = [...P].sort((a, b) => b.ev.length - a.ev.length), show = {};
  const sc = p => { const [x, y] = proj([p.lon, p.lat]); return [T.applyX(x), T.applyY(y)]; };
  const dots = P.map(p => { const [x, y] = sc(p); return {id: p.id, b: [x - 6, y - 6, x + 6, y + 6]}; });
  const ov = (a, o) => a[0] < o[2] && a[2] > o[0] && a[1] < o[3] && a[3] > o[1];
  const labs = [];
  for (const p of order) {
    const [sx, sy] = sc(p), b = [sx + 7, sy - 8, sx + 12 + p.name.length * 7.2, sy + 8];
    const ok = (!active || active.stops.includes(p.id)) && !labs.some(o => ov(b, o)) && !dots.some(d => d.id !== p.id && ov(b, d.b));
    show[p.id] = ok; if (ok) labs.push(b);
  }
  gLab.attr('display', d => show[d.id] ? null : 'none');
  g.selectAll('g.wp text').attr('display', d => !active || d.j === active ? null : 'none');
}

function pick(j) {
  if (tour && tour.j !== j) stopTour();
  active = j;
  g.selectAll('path.route').classed('dim', d => j && d.j !== j).classed('on', d => j && d.j === j);
  g.selectAll('g.pin').classed('dim', d => j && !j.stops.includes(d.id));
  g.selectAll('g.wp').classed('dim', d => j && d.j !== j);
  document.querySelectorAll('#jlist button').forEach(b => b.setAttribute('aria-pressed', b.dataset.j === (j && j.id)));
  const st = $('jstops');
  if (!j) { st.innerHTML = ''; restyle(); return; }
  st.innerHTML = `<button class="jplay" data-play="${j.id}">▶ Play this journey</button>${j.note ? `<p class="hint">${esc(j.note)}</p>` : ''}<ol>${j.stops.map(s => typeof s === 'string'
    ? `<li><button class="lk" data-place="${s}">${esc(pl[s].name)}</button></li>`
    : `<li><span class="hint">${esc(s[2])} (approximate)</span></li>`).join('')}</ol>`;
  refit = () => fitPoints(j.stops.map(pt), 0);
  fitPoints(j.stops.map(pt));
  restyle();
}

$('jlist').innerHTML = J.map(j => `<button data-j="${j.id}" aria-pressed="false"><i style="background:${j.col}"></i><span>${esc(j.name)}<small>${esc(j.years)}</small></span></button>`).join('');
$('mapside').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.j) { const j = J.find(x => x.id === b.dataset.j); pick(active === j ? null : j); }
  else if (b.dataset.view) { pick(null); go(b.dataset.view); }
  else if (b.dataset.play) playTour(J.find(x => x.id === b.dataset.play));
  else if (b.dataset.place) FT.showPlace(b.dataset.place);
});

// ---- animated journeys ----
let tour = null;
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms, t) => new Promise(r => { t.timer = setTimeout(r, ms); });
const cap = $('jcap');
function stopTour() {
  if (!tour) return;
  clearTimeout(tour.timer); tour.gen++; tour = null;
  g && g.select('g.anim').remove();
  g && g.selectAll('path.route').classed('ghost', false);
  cap.hidden = true; $('mapview').classList.remove('touring');
}
function playTour(j) {
  stopTour(); if (!g) return;
  if (active !== j) pick(j);
  tour = {j, i: 0, playing: true, gen: 0, timer: 0};
  $('mapview').classList.add('touring');
  g.selectAll('path.route').classed('ghost', d => d.j === j);
  const a = g.append('g').attr('class', 'anim');
  tour.legs = a.append('g');
  tour.dot = a.append('circle').attr('class', 'tdot').attr('fill', j.col);
  cap.hidden = false; cap.style.setProperty('--c', j.col);
  show(0, true);
}
function legPath(j, i) { return path({type: 'LineString', coordinates: [pt(j.stops[i - 1]), pt(j.stops[i])]}); }
async function show(i, animate) {
  const t = tour; if (!t) return;
  const gen = ++t.gen, j = t.j, n = j.stops.length;
  clearTimeout(t.timer);
  t.i = i = Math.max(0, Math.min(n - 1, i));
  // legs already travelled, drawn at once
  t.legs.selectAll('path').data(d3.range(1, i)).join('path').attr('class', 'tleg').attr('stroke', j.col).attr('d', k => legPath(j, k));
  const here = pt(j.stops[i]), fitTo = i ? [pt(j.stops[i - 1]), here] : [here, pt(j.stops[Math.min(1, n - 1)])];
  const quick = !animate || reduce();
  caption(j, i, false);
  fitPoints(fitTo, quick ? 0 : 900, 18);
  const dotAt = p => { const k = T.k || 1; t.dot.attr('cx', p[0]).attr('cy', p[1]).attr('r', 7 / k).attr('stroke-width', 2.5 / k); };
  if (i > 0) {
    const leg = t.legs.append('path').attr('class', 'tleg').attr('stroke', j.col).attr('d', legPath(j, i));
    const node = leg.node(), L = node.getTotalLength();
    if (quick) { const e = node.getPointAtLength(L); dotAt([e.x, e.y]); }
    else {
      leg.attr('stroke-dasharray', `${L} ${L}`).attr('stroke-dashoffset', L);
      const s0 = node.getPointAtLength(0); dotAt([s0.x, s0.y]);
      await wait(800, t); if (gen !== t.gen || tour !== t) return;
      const dur = Math.max(1200, Math.min(3200, L * 6));
      await new Promise(res => leg.transition().duration(dur).ease(d3.easeCubicInOut)
        .attrTween('stroke-dashoffset', () => u => { const p = node.getPointAtLength(L * u); dotAt([p.x, p.y]); return L * (1 - u); })
        .on('end', res).on('interrupt', res));
      if (gen !== t.gen || tour !== t) return;
      leg.attr('stroke-dasharray', null).attr('stroke-dashoffset', null);
    }
  } else dotAt(proj(here));
  caption(j, i, true);
  if (t.playing && i < n - 1) {
    const c = j.caps?.[i]; await wait(reduce() ? 6000 : 2000 + Math.min(3500, (c ? c[1].length : 40) * 22), t);
    if (gen === t.gen && tour === t && t.playing) show(i + 1, true);
  } else if (i === n - 1) { t.playing = false; caption(j, i, true); }
}
function caption(j, i, arrived) {
  const n = j.stops.length, s = j.stops[i], c = j.caps?.[i] || [], name = typeof s === 'string' ? pl[s].name : s[2];
  const ev = typeof s === 'string' && !c[1] ? pl[s].ev.find(e => e[2].includes(j.who)) : null;
  const PI = (window.PLACEIMG || {})[typeof s === 'string' ? s : ''], img = c[2] || (PI ? 'pl-' + s : null), cred = !c[2] && PI ? PI : null;
  cap.innerHTML = `<div class="jc-top"><span class="jc-n">${esc(j.name)} · ${i + 1} of ${n}</span><button class="jc-x" data-t="x" aria-label="Close the journey">✕</button></div>
   <div class="jc-body${arrived ? ' in' : ''}">${img ? `<button class="jc-img" data-t="img" aria-label="Enlarge picture"><img src="img/${esc(img)}-t.jpg" alt=""></button>` : ''}
   <div><div class="jc-when">${esc(c[0] || (ev ? ev[0] : ''))}</div><h4>${esc(name)}</h4><p>${esc(c[1] || (ev ? ev[1] : ''))}</p>${cred ? `<span class="jc-cred">Photo: ${esc(cred[0])}. ${esc(cred[1])}</span>` : ''}
   ${typeof s === 'string' ? `<button class="lk" data-t="place" data-p="${s}">What happened here</button>` : ''}</div></div>
   <div class="jc-ctl"><button data-t="prev" aria-label="Previous stop" ${i ? '' : 'disabled'}>‹</button>
   <button data-t="pp" class="jc-pp">${tour && tour.playing ? '❚❚ Pause' : i === n - 1 ? '↺ Replay' : '▶ Play'}</button>
   <button data-t="next" aria-label="Next stop" ${i < n - 1 ? '' : 'disabled'}>›</button>
   <span class="jc-dots">${j.stops.map((_, k) => `<i class="${k < i ? 'd' : k === i ? 'c' : ''}"></i>`).join('')}</span></div>
   ${img ? `<div class="jc-big" hidden><img src="img/${esc(img)}.jpg" alt=""></div>` : ''}`;
}
cap.addEventListener('click', e => {
  const b = e.target.closest('[data-t]'); if (!b || !tour) { if (e.target.closest('.jc-big')) e.target.closest('.jc-big').hidden = true; return; }
  const t = tour, k = b.dataset.t;
  if (k === 'x') { const j = t.j; stopTour(); pick(j); }
  else if (k === 'prev') { t.playing = false; show(t.i - 1, false); }
  else if (k === 'next') { t.playing = false; show(t.i + 1, true); }
  else if (k === 'pp') { if (t.playing) { t.playing = false; clearTimeout(t.timer); t.gen++; caption(t.j, t.i, true); } else { t.playing = true; show(t.i === t.j.stops.length - 1 ? 0 : t.i + (cap.querySelector('.jc-body.in') ? 1 : 0), true); } }
  else if (k === 'img') { const big = cap.querySelector('.jc-big'); big.hidden = !big.hidden; }
  else if (k === 'place') FT.showPlace(b.dataset.p);
});
addEventListener('keydown', e => { if (!tour || $('mapview').hidden || e.target.closest('input')) return;
  if (e.key === 'Escape') { const j = tour.j; stopTour(); pick(j); }
  else if (e.key === 'ArrowRight') { tour.playing = false; show(tour.i + 1, true); }
  else if (e.key === 'ArrowLeft') { tour.playing = false; show(tour.i - 1, false); } });

FT.map = {
  start, stopTour,
  play(id) { start().then(() => setTimeout(() => { const j = J.find(x => x.id === id); if (j && g) playTour(j); }, 400)); },
  focus(id) { start().then(() => { const p = pl[id]; if (!p || !zoom) return; pick(null); const k = Math.max(T.k, 14), [x, y] = proj([p.lon, p.lat]), side = W > 700 ? 300 : 0, pw = W > 700 ? 460 : 0;
    svg.transition().duration(600).call(zoom.transform, d3.zoomIdentity.translate(side + (W - side - pw) / 2 - k * x, (W > 700 ? H / 2 : H * .22) - k * y).scale(k)); }); },
  places: id => P.filter(p => whoAt(p.id).has(id)),
  place: id => pl[id]
};
}
