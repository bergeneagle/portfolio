// "Ask about the family": answers questions from the tree's own data, entirely in the page.
// No AI service is called; it matches names, places, years and keywords against data.js,
// places.js and the testimony transcript.
(() => {
const FT = window.FT; if (!FT) return;
const {P, by, esc, rels, fd, yr} = FT;
const PL = window.PLACES || [], J = window.JOURNEYS || [], TR = window.TRANS || {rec: {}, docs: []};
const DEF_ME = null;
let ME = (() => { try { const v = localStorage.getItem('ft-me'); return v && by[v] && !by[v].placeholder ? v : DEF_ME; } catch (e) { return DEF_ME; } })();
const setMe = id => { ME = id; try { localStorage.setItem('ft-me', id); } catch (e) {} const sel = $('akme'); if (sel) sel.value = id; };
const $ = i => document.getElementById(i);
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`]/g, '').replace(/[^a-z0-9\u0590-\u05ff ]+/g, ' ').replace(/\s+/g, ' ').trim();
const STOP = new Set('the a an of and or to in on at for was were is are be been did does do what who whom whose when where why how which tell me about my his her their its from with by as that this there they he she it any all many much some more most also into had has have i you your we our us please can could would know show give find list'.split(' '));
const words = s => norm(s).split(' ').filter(w => w.length > 1 && !STOP.has(w));
const first = p => p.name.replace(/^(Rabbi|Rav|Baron|Rebbetzin|Dr\.?) /, '').split(/[\s(]/)[0];
const pro = p => p.sex === 'F' ? ['she', 'her', 'her'] : ['he', 'his', 'him'];
const link = id => `<button class="ak-p" data-prof="${id}">${esc(by[id].name)}</button>`;
const plink = q => `<button class="ak-p" data-place="${q.id}">${esc(q.name)}</button>`;
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
const born = p => p.ev.BIRT, died = p => p.ev.DEAT, bur = p => p.ev.BURI;
const when = e => e && e.date ? fd(e.date).replace(/^(\d{4})$/, 'in $1').replace(/^(\d{1,2} \w{3} \d{4})$/, 'on $1').replace(/^(\w{3} \d{4})$/, 'in $1') : '';
const where = e => e && e.place ? 'in ' + e.place : '';

// ---- name index ----
const NAMES = [];
P.forEach(p => {
  const full = [p.name, ...p.names, ...p.alt.filter(n => !/[\u0590-\u05ff]/.test(n)), ...p.nick];
  full.forEach(n => { const k = norm(n.replace(/\(.*?\)/g, ' ').replace(/^(rabbi|rav|baron|rebbetzin) /i, '')); if (k.length > 2) NAMES.push({k, id: p.id, w: 3}); });
  const inner = (p.name.match(/\(([^)]+)\)/) || [])[1]; if (inner) NAMES.push({k: norm(inner), id: p.id, w: 2});
  if (!p.placeholder && !/’s /.test(p.name)) NAMES.push({k: norm(first(p)), id: p.id, w: 1});
});
const PLN = PL.flatMap(q => [q.name, q.name.split(/[-\s]/)[0].length > 5 ? q.name.split(/[-\s]/)[0] : '', ...String(q.alt || '').split(/[,;]| now | or /)].map(n => ({k: norm(n.replace(/[“”"]/g, '').replace(/^(calls it|ethel calls it)/i, '')), q})).filter(x => x.k.length > 3 && !/^(germany|austria|hungary|poland|ukraine|usa|belgium|france|japan|texas|illinois|maryland|florida|pennsylvania|washington|netherlands|england|slovakia|czech republic|south carolina|romania|uruguay|new jersey|israel|budapest|china|russia)$/.test(x.k) || x.k === norm(q.name)));

function findPeople(qn) {
  const hits = new Map(), pad = ' ' + qn + ' ';
  for (const {k, id, w} of NAMES) if (pad.includes(' ' + k + ' ') || (k.length > 4 && pad.includes(' ' + k + 's '))) {
    const cur = hits.get(k) || []; cur.push({id, w, len: k.length}); hits.set(k, cur);
  }
  // keep the longest, most specific matches; drop a short key contained in a longer matched key
  const keys = [...hits.keys()].sort((a, b) => b.length - a.length), used = [], groups = [];
  for (const k of keys) {
    if (used.some(u => (' ' + u + ' ').includes(' ' + k + ' '))) continue;
    used.push(k);
    const ids = [...new Set(hits.get(k).sort((a, b) => b.w - a.w).map(h => h.id))];
    groups.push({k, ids, pos: qn.indexOf(k)});
  }
  return groups.sort((a, b) => a.pos - b.pos);
}
const findPlaces = qn => { const pad = ' ' + qn + ' ', out = []; for (const x of PLN) if (pad.includes(' ' + x.k + ' ') && !out.includes(x.q)) out.push(x.q); return out; };

// ---- relationships ----
const parentsOf = id => (by[id]?.parents || []).filter(x => by[x]);
function ancestors(id) { const d = new Map([[id, 0]]), q = [id]; while (q.length) { const c = q.shift(); for (const p of parentsOf(c)) if (!d.has(p)) { d.set(p, d.get(c) + 1); q.push(p); } } return d; }
const great = n => n <= 0 ? '' : n === 1 ? 'great-' : n === 2 ? 'great-great-' : `${n}× great-`;
const ord = n => ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh'][n] || n + 'th';
function kin(a, b) { // what b is to a, by blood
  const A = ancestors(a), B = ancestors(b); let best = null;
  for (const [x, da] of A) if (B.has(x)) { const db = B.get(x); if (!best || da + db < best.da + best.db) best = {x, da, db}; }
  if (!best) return null;
  const {da, db} = best, f = by[b].sex === 'F', m = by[b].sex === 'M';
  const g3 = (fw, mw, nw) => f ? fw : m ? mw : nw;
  let t;
  if (da === 0) t = db === 1 ? g3('daughter', 'son', 'child') : great(db - 2) + 'grand' + g3('daughter', 'son', 'child');
  else if (db === 0) t = da === 1 ? g3('mother', 'father', 'parent') : great(da - 2) + 'grand' + g3('mother', 'father', 'parent');
  else if (da === 1 && db === 1) t = g3('sister', 'brother', 'sibling');
  else if (da === 1) t = great(db - 2) + g3('niece', 'nephew', 'niece or nephew');
  else if (db === 1) t = great(da - 2) + g3('aunt', 'uncle', 'aunt or uncle');
  else { const c = Math.min(da, db) - 1, r = Math.abs(da - db); t = `${ord(c)} cousin${r ? (r === 1 ? ' once' : r === 2 ? ' twice' : ` ${r} times`) + ' removed' : ''}`; }
  return {t, via: best.x, da, db};
}
const spousesOf = id => rels(id).sp;
function relation(a, b) {
  if (a === b) return {t: 'the same person'};
  const k = kin(a, b); if (k) return k;
  if (spousesOf(a).includes(b)) return {t: by[b].sex === 'F' ? 'wife' : by[b].sex === 'M' ? 'husband' : 'spouse'};
  for (const s of spousesOf(b)) { const k2 = kin(a, s); if (k2) return {t: `${by[b].sex === 'F' ? 'wife' : 'husband'} of ${a === ME ? 'your' : by[a].name + '’s'} ${k2.t}`, plain: true, via2: s}; }
  for (const s of spousesOf(a)) { const k2 = kin(s, b); if (k2) return {t: `${k2.t} of ${a === ME ? 'your' : by[a].name + '’s'} ${by[s].sex === 'F' ? 'wife' : 'husband'}`, plain: true, via2: s}; }
  return null;
}
function pathDown(from, to) { // chain of ids from ancestor `from` down to `to`
  const prev = new Map([[to, null]]), q = [to];
  while (q.length) { const c = q.shift(); if (c === from) break; for (const p of parentsOf(c)) if (!prev.has(p)) { prev.set(p, c); q.push(p); } }
  if (!prev.has(from)) return []; const out = []; let c = from; while (c) { out.push(c); c = prev.get(c); } return out;
}

// ---- search corpus for free questions ----
const DOCS = [];
P.forEach(p => {
  (p.bio || []).forEach(t => DOCS.push({t, who: p.id, src: `${p.name}’s life story`}));
  p.facts.forEach(t => DOCS.push({t, who: p.id, src: `${p.name}, from the records`}));
  p.stories?.forEach(st => (st.paras || []).forEach(t => DOCS.push({t, who: p.id, src: st.title || `${p.name}, a story`})));
  p.recs.forEach(r => DOCS.push({t: r.title + (r.sum ? '. ' + r.sum : ''), who: p.id, src: 'Record', rec: r}));
  if (p.testimony) p.testimony.sum.forEach(([h, t]) => DOCS.push({t, who: p.id, src: `Ethel’s testimony: ${h}`}));
});
PL.forEach(q => q.ev.forEach(([y, t, w]) => DOCS.push({t: `${y}: ${t}`, pl: q, who: w[0], src: q.name})));
J.forEach(j => (j.caps || []).forEach(([y, t], i) => DOCS.push({t: `${y}: ${t}`, who: j.who, src: `Journey: ${j.name}`, j})));
const TX = []; // testimony transcript paragraphs
Object.entries(TR.rec || {}).forEach(([img, md]) => { if (!(TR.lab || {})[img]) return; md.split(/\n\n+/).forEach(par => { const m = par.match(/^\*\*(\d+:\d+)\*\*\s*(.*)$/s); if (m) TX.push({ts: m[1], t: m[2], img}); }); });
const DF = new Map(); const idx = d => { d.w = new Set(words(d.t)); d.w.forEach(w => DF.set(w, (DF.get(w) || 0) + 1)); };
DOCS.forEach(idx); TX.forEach(idx);
const N = DOCS.length + TX.length;
const stem = w => w.replace(/(ing|ed|es|s)$/, '');
function score(d, qw) { let s = 0; for (const w of qw) { if (d.w.has(w)) s += Math.log(1 + N / (DF.get(w) || 1)); else { const st = stem(w); if (st.length > 3) for (const x of d.w) if (x.startsWith(st)) { s += .6 * Math.log(1 + N / (DF.get(x) || 1)); break; } } } return s; }
const snip = (t, qw, n = 320) => { if (t.length <= n) return t; const lw = t.toLowerCase(); let at = 0; for (const w of qw) { const i = lw.indexOf(w); if (i >= 0) { at = i; break; } } const s = Math.max(0, at - 120); return (s ? '…' : '') + t.slice(s, s + n).replace(/\s\S*$/, '') + '…'; };
const hl = (t, qw) => { let h = esc(t); for (const w of qw.filter(w => w.length > 3)) h = h.replace(new RegExp(`\\b(${w.replace(/[^a-z0-9]/g, '')}\\w*)`, 'gi'), '<mark>$1</mark>'); return h; };

// ---- answers ----
const ctx = {last: null};
function aboutPerson(id) {
  const p = by[id], [he, his] = pro(p), r = rels(id), out = [];
  out.push(`<p>${esc((p.bio && p.bio[0]) || p.facts[0] || p.name)}</p>`);
  const fam = [];
  if (r.par.length) fam.push(`Parents: ${r.par.map(link).join(', ')}`);
  if (r.sp.length) fam.push(`Spouse: ${r.sp.map(link).join(', ')}`);
  if (r.kids.length) fam.push(`Children: ${r.kids.map(link).join(', ')}`);
  if (fam.length) out.push(`<p class="ak-fam">${fam.join('<br>')}</p>`);
  const k = ME && id !== ME && relation(ME, id); if (k) out.push(`<p class="ak-rel">${esc(p.name)} is your ${esc(k.t)}.</p>`);
  out.push(more(id));
  return out.join('');
}
const more = id => `<p class="ak-more">${link(id).replace('class="ak-p"', 'class="ak-btn"').replace(esc(by[id].name), 'Open ' + esc(first(by[id])) + '’s full profile →')}</p>`;
const lifeLine = (id, kind) => {
  const p = by[id], [he] = pro(p), nmx = esc(p.name);
  if (kind === 'born') { const e = born(p); return e && (e.date || e.place) ? `${nmx} was born ${[when(e), where(e)].filter(Boolean).join(' ')}.` : `The tree doesn’t have a birth date or place for ${nmx}.`; }
  if (kind === 'died') { const e = died(p), b = bur(p), x = [];
    const murdered = DOCS.find(d => d.who === id && /murdered|killed|perished/i.test(d.t));
    if (e && (e.date || e.place)) x.push(`${nmx} died ${[when(e), where(e)].filter(Boolean).join(' ')}.`);
    else if (murdered) x.push(esc(snip(murdered.t, ['murder'], 260)));
    else x.push(`The tree doesn’t record when or where ${nmx} died${(+yr(born(p)?.date) > 1925) ? ' (or may not have a death to record)' : ''}.`);
    if (b && b.place) x.push(`${he[0].toUpperCase() + he.slice(1)} is buried at ${esc(b.place)}${b.date ? ', ' + fd(b.date) : ''}.`);
    return x.join(' '); }
};
function relList(id, kind) {
  const p = by[id], r = rels(id), nmx = esc(p.name);
  const m = {parents: [r.par, 'parents'], children: [r.kids, 'children'], siblings: [r.sib, 'siblings'], spouse: [r.sp, 'spouse'], grandparents: [r.gp, 'grandparents']}[kind];
  const pos = id === ME ? 'Your' : nmx + '’s';
  if (kind === 'grandchildren') { const g = r.kids.flatMap(k => rels(k).kids); return g.length ? `${pos} grandchildren in the tree: ${list(g.map(link))}.` : `The tree has no grandchildren for ${nmx}.`; }
  const [ids, word] = m;
  if (!ids.length) return `The tree doesn’t name ${word === 'spouse' ? 'a spouse' : 'any ' + word} for ${nmx}${kind === 'parents' && p.parents.length === 0 ? ' yet' : ''}.`;
  const w = kind === 'spouse' ? (p.sex === 'M' ? 'wife' : p.sex === 'F' ? 'husband' : 'spouse') : ids.length === 1 && kind === 'children' ? (by[ids[0]].sex === 'F' ? 'daughter' : 'son') : ids.length === 1 && kind === 'siblings' ? (by[ids[0]].sex === 'F' ? 'sister' : 'brother') : word;
  return `${pos} ${w}: ${list(ids.map(link))}.`;
}
function relAnswer(a, b) {
  const k = relation(a, b);
  if (!k) return `<p>I can’t find a link between ${link(a)} and ${link(b)} in the tree.</p>`;
  let h = `<p>${link(b)} is ${a === ME ? 'your' : esc(by[a].name) + '’s'} <b>${esc(k.t)}</b>.</p>`;
  if (k.via && k.da != null && (k.da + k.db) > 1) {
    const up = pathDown(k.via, a).reverse(), down = pathDown(k.via, b);
    const chain = [...up, ...down.slice(1)];
    h += `<p class="ak-chain">${chain.map(link).join(' <span>→</span> ')}</p>`;
    if (k.da && k.db) h += `<p class="hint">Their closest shared ancestor in the tree is ${link(k.via)}.</p>`;
  }
  return h;
}
function placeAnswer(q) {
  const ev = q.ev.slice().sort((x, y) => (+String(x[0]).match(/\d{4}/)?.[0] || 0) - (+String(y[0]).match(/\d{4}/)?.[0] || 0));
  return `<p><b>${esc(q.name)}</b>${q.alt ? ` <span class="hint">(${esc(q.alt)})</span>` : ''}</p><ul class="ak-ev">${ev.map(([y, t, w]) => `<li><b>${esc(y)}</b> ${esc(t)}</li>`).join('')}</ul><p class="ak-more">${plink(q).replace('class="ak-p"', 'class="ak-btn"').replace(esc(q.name), 'Show ' + esc(q.name) + ' on the map →')}</p>`;
}
function yearAnswer(y, who) {
  const all = FT.allEvents().filter(e => String(e.y).includes(y) && !e.world && (!who || e.who?.includes(who)));
  const w = FT.allEvents().filter(e => String(e.y).includes(y) && e.world);
  if (!all.length) return `<p>The tree has nothing dated ${y}${who ? ' for ' + link(who) : ''}.</p>`;
  return `<p>In <b>${y}</b>${who ? ' for ' + link(who) : ''}:</p><ul class="ak-ev">${all.slice(0, 14).map(e => `<li>${esc(e.t)}${e.pl ? ' · ' + plink(e.pl) : ''}</li>`).join('')}</ul>${all.length > 14 ? `<p class="hint">…and ${all.length - 14} more on the Timeline.</p>` : ''}${w.length && !who ? `<p class="hint">In the wider world: ${esc(w.map(e => e.t).join('; '))}</p>` : ''}`;
}
function journeyAnswer(j) {
  return `<p><b>${esc(j.name)}</b> <span class="hint">${esc(j.years)}</span></p><ol class="ak-ev">${(j.caps || []).map(([y, t], i) => { const s = j.stops[i]; return `<li><b>${esc(y)}</b> ${esc(t)}${typeof s === 'string' ? ' · ' + plink(PL.find(q => q.id === s)) : ''}</li>`; }).join('')}</ol><p class="ak-more"><button class="ak-btn" data-play="${j.id}">▶ Play this journey on the map</button></p>`;
}
function recordsAnswer(id) {
  const p = by[id]; if (!p.recs.length && !(p.photos || []).length) return `<p>There are no records or photos on ${link(id)}’s profile yet.</p>`;
  return `<p>${link(id)} has ${p.recs.length} record${p.recs.length === 1 ? '' : 's'}${p.photos?.length ? ` and ${p.photos.length} photo${p.photos.length === 1 ? '' : 's'}` : ''}:</p><ul class="ak-ev">${p.recs.map(r => `<li>${esc(r.title)}</li>`).join('')}</ul>${more(id)}`;
}
function searchAnswer(qn, who, opts = {}) {
  const qw = words(qn).filter(w => !NAMES.some(n => n.k === w && n.w === 1) || opts.keepNames);
  if (!qw.length) return null;
  let res = DOCS.map(d => ({d, s: score(d, qw) * (who && d.who === who ? 1.6 : 1)})).filter(x => x.s > 0);
  let tx = TX.map(d => ({d, s: score(d, qw) * (opts.tx ? 1.5 : .8)})).filter(x => x.s > 0);
  const all = [...res, ...tx].sort((a, b) => b.s - a.s);
  if (!all.length || all[0].s < 2) return null;
  const top = all.filter(x => x.s >= all[0].s * .45).slice(0, opts.tx ? 5 : 4);
  const seenT = new Set();
  return top.map(({d}) => {
    const t = snip(d.t, qw, d.ts ? 420 : 320); if (seenT.has(t)) return ''; seenT.add(t);
    const src = d.ts ? `Ethel’s testimony at ${d.ts} (automatic transcript)` : d.src;
    const go = d.ts ? `<button class="ak-p" data-prof="ethel-farkas">open her profile</button>` : d.pl ? plink(d.pl) : d.j ? `<button class="ak-p" data-play="${d.j.id}">play the journey</button>` : d.who && by[d.who] ? link(d.who) : '';
    return `<blockquote>${hl(t, qw)}<cite>${esc(src)}${go ? ' · ' + go : ''}</cite></blockquote>`;
  }).join('');
}

function answer(q) {
  const qn = norm(q), raw = q;
  if (!qn) return '<p>Ask me something about the family.</p>';
  const iam = qn.match(/^(?:i am|im|i m|this is|my name is|it s|its)\s+(.+)$/);
  if (iam) { const g = findPeople(iam[1]).filter(g => g.ids.some(x => !by[x].placeholder)); const c = g.length ? g[0].ids.filter(x => !by[x].placeholder) : [];
    if (c.length === 1) { setMe(c[0]); return `<p>Hi, ${esc(first(by[c[0]]))}! I’ll answer “my” and “me” questions from your place in the tree now. Try “Who are my great-grandparents?” or “How am I related to Akiva?”</p>`; }
    if (c.length > 1) return `<p>Which one are you?</p><p class="ak-opts">${c.slice(0, 8).map(id => `<button class="ak-btn" data-me="${esc(id)}">${esc(by[id].name)} <span class="hint">${esc(FT.years(by[id]))}</span></button>`).join('')}</p>`; }
  if (/^(hi|hello|hey|shalom)\b/.test(qn)) return `<p>Hi! Ask me about anyone in the tree, a place, a year, or what Ethel said in her testimony.</p>`;
  if (/\b(how many|number of)\b.*\b(people|persons|members)\b/.test(qn)) return `<p>The tree has <b>${P.length}</b> people, ${PL.length} places on the map and ${J.length} journeys.</p>`;
  // people mentioned
  let groups = findPeople(qn);
  let meRef = /\b(me|my|i am|im|i|am i|myself)\b/.test(qn) && !groups.some(g => g.ids.includes(ME));
  const pronoun = /\b(he|she|him|her|his|hers|they|them|their)\b/.test(qn);
  // resolve ambiguity: prefer exact multiword, else ask
  const pick = g => g.ids.length === 1 ? g.ids[0] : (ctx.last && g.ids.includes(ctx.last) ? ctx.last : null);
  const sure = groups.filter(g => g.ids.length === 1).map(g => g.ids[0]);
  groups.forEach(g => { if (g.ids.length > 1) { const c = g.ids.filter(x => sure.some(y => spousesOf(x).includes(y) || rels(x).sib.includes(y) || rels(x).par.includes(y) || rels(x).kids.includes(y))); if (c.length === 1) g.ids = c; } });
  for (const g1 of groups) for (const g2 of groups) if (g1 !== g2 && g1.ids.length > 1) { const pr = []; g1.ids.forEach(x => g2.ids.forEach(y => { if (spousesOf(x).includes(y)) pr.push([x, y]); })); if (pr.length === 1) { g1.ids = [pr[0][0]]; g2.ids = [pr[0][1]]; } }
  const amb = groups.find(g => !pick(g));
  if (amb && !/\b(related|relation|relationship)\b/.test(qn)) {
    return `<p>Which ${esc(amb.k.replace(/\b\w/g, c => c.toUpperCase()))} do you mean?</p><p class="ak-opts">${amb.ids.slice(0, 8).map(id => `<button class="ak-btn" data-reask="${esc(raw.replace(new RegExp(amb.k, 'i'), by[id].name))}">${esc(by[id].name)} <span class="hint">${esc(FT.years(by[id]))}</span></button>`).join('')}</p>`;
  }
  let ids = groups.map(g => pick(g) || g.ids[0]);
  ids = [...new Set(ids)];
  if (meRef && !ME) { if (/\b(me|my|i|am i|myself)\b/.test(qn.replace(/\b(tell|show|give) me\b/g, ''))) return '<p>First choose who you are in the “I am” box above, and I’ll answer from your place in the tree. You can also ask how two people are related, like “How was Akiva related to Rabbi Hillel Lichtenstein?”</p>'; meRef = false; }
  if (meRef) ids.unshift(ME);
  if (!ids.length && pronoun && ctx.last) ids = [ctx.last];
  const nameKeys = groups.map(g => g.k).concat(meRef ? [norm(first(by[ME]))] : []);
  const rest = words(nameKeys.reduce((t, k) => t.replace(new RegExp('\\b' + k + 's?\\b', 'g'), ' '), qn)).filter(w => !/^(who|tell|life|story|biography|bio|about|were|was|is|me|my|i|im|person|anything|everything|know|am|happened|happen|fate|life|lives)$/.test(w));
  const places = findPlaces(qn), year = (qn.match(/\b(1[6-9]\d\d|20[0-2]\d)\b/) || [])[0];
  const id = ids[ids.length - 1] || null;
  if (id) ctx.last = id;

  // my <relation> e.g. "who is my great-grandfather"
  const relWord = qn.match(/\b(great great grand(?:father|mother|parents?)|great grand(?:father|mother|parents?)|grand(?:father|mother|parents?|sons?|daughters?|children)|father|mother|parents?|dad|mom|sons?|daughters?|children|kids|brothers?|sisters?|siblings?|wife|husband|spouse|uncles?|aunts?|cousins?)\b/);

  // relationship between two people
  if (ids.length >= 2 && /\b(related|relation|relationship|connected|connection|to me)\b/.test(qn)) return relAnswer(ids[0], ids[1]);
  if (ids.length === 1 && /\b(related|relation|relationship|connected)\b/.test(qn)) return ME ? relAnswer(ME, ids[0]) : '<p>First choose who you are in the “I am” box above, and I’ll answer from your place in the tree. You can also ask how two people are related, like “How was Akiva related to Rabbi Hillel Lichtenstein?”</p>';
  if (ids.length === 2 && /\bwho (is|was)\b/.test(qn) && meRef) return relAnswer(ids[0], ids[1]);

  if (id && /\b(journey|travel|escape|escaped|fled|emigrat|came to america|get to america|arrive|arrived|route)\b/.test(qn)) {
    const j = J.find(j => j.who === id) || J.find(j => (j.caps || []).some(c => c[1].includes(first(by[id]))));
    if (j) return journeyAnswer(j);
  }
  const relOnly = relWord && rest.filter(w => !relWord[1].split(' ').some(x => x.startsWith(w) || w.startsWith(x.replace(/s$/, '')))).length === 0;
  if (id && relWord && relOnly) {
    const r = relWord[1].replace(/\b(dad)\b/, 'father').replace(/\bmom\b/, 'mother');
    const map = [[/^(father|mother|parents?)$/, 'parents'], [/^(sons?|daughters?|children|kids)$/, 'children'], [/^(brothers?|sisters?|siblings?)$/, 'siblings'], [/^(wife|husband|spouse)$/, 'spouse'], [/^grand(father|mother|parents?)$/, 'grandparents'], [/^grand(sons?|daughters?|children)$/, 'grandchildren']];
    for (const [re, kind] of map) if (re.test(r)) {
      let out = relList(id, kind);
      if (/father|mother/.test(r) && !/grand/.test(r)) { const ps = rels(id).par.filter(x => by[x].sex === (/father/.test(r) ? 'M' : 'F')); if (ps.length) out = `${esc(by[id].name)}’s ${r}: ${list(ps.map(link))}.`; }
      return `<p>${out}</p>`;
    }
    // other relation words: search everyone with that relation to the person
    const want = r.replace(/s$/, '').replace(/parent$/, '');
    const W = want.replace(/-/g, ' ').trim(), T = t => t.replace(/-/g, ' ').replace(/^\d+× /, ''), found = P.filter(p => p.id !== id).map(p => ({p, k: relation(id, p.id)})).filter(x => x.k && !x.k.plain && (W === 'cousin' ? /cousin/.test(x.k.t) : W === 'grand' || W === 'great grand' || W === 'great great grand' ? x.k.t.replace(/-/g, ' ').startsWith(W) && /(mother|father)$/.test(x.k.t) && x.k.t.replace(/-/g, ' ').replace(/(mother|father)$/, '') === W : x.k.t.replace(/-/g, ' ') === W));
    if (found.length) return `<p>${esc(by[id].name)}’s ${esc(r)}${found.length > 1 ? 's' : ''} in the tree: ${list(found.map(x => link(x.p.id) + ` <span class="hint">(${esc(x.k.t)})</span>`))}.</p>`;
    return `<p>I can’t find ${esc(by[id].name)}’s ${esc(r)} in the tree.</p>`;
  }
  if (id && /\b(born|birth|birthday)\b/.test(qn)) return `<p>${lifeLine(id, 'born')}</p>${/where|when/.test(qn) ? '' : ''}`;
  if (id && /\b(die|died|death|dead|murdered|killed|perish|perished|buried|grave|burial|pass away|passed away)\b/.test(qn)) return `<p>${lifeLine(id, 'died')}</p>`;
  if (id && /\b(records?|documents?|papers|photos?|pictures?|images?)\b/.test(qn)) return recordsAnswer(id);
  if (year && !/\b(born|died)\b/.test(qn)) return yearAnswer(year, id);
  if (places.length && !id && !/\bsay|said|testimony\b/.test(qn)) return placeAnswer(places[0]);
  if (/\b(testimony|say|said|tell|told|describe|transcript|interview)\b/.test(qn) && (/ethel|esther|testimony|transcript|interview/.test(qn) || id === 'ethel-farkas')) {
    const s = searchAnswer(qn.replace(/\b(ethel|esther|farkas|testimony|transcript|interview|say|said|tell|told|describe)\b/g, ' '), 'ethel-farkas', {tx: true});
    if (s) return `<p>From Ethel’s 1995 testimony and her profile:</p>${s}`;
  }
  if (ids.length > 1 && !rest.length && !places.length) return ids.slice(0, 3).map(x => `<h4 class="ak-h">${esc(by[x].name)}</h4>` + aboutPerson(x)).join('');
  if (id && !rest.length) return aboutPerson(id);
  if (id && !rest.length && !places.length) return aboutPerson(id);
  const s = searchAnswer(qn, id, {});
  if (s) return s;
  if (id) return aboutPerson(id);
  return `<p>I couldn’t find that in the tree. Try a name (“Akiva”), a place (“Auschwitz”), a year (“1944”), a relationship (“How am I related to Hillel Lichtenstein?”), or a question about Ethel’s testimony.</p>`;
}

// ---- UI ----
const EX = ['Who were Ethel’s children?', 'How was Akiva related to Rabbi Hillel Lichtenstein?', 'Where was Akiva liberated?', 'What happened in 1940?', 'Tell me about Leopold Bruckner', 'What did Ethel say about Wallenberg?', 'Who were Ethel’s parents?', 'How did Sara get to America?', 'Auschwitz', 'When did Moses come home?'];
let built = false;
// people who can be "me": the living generations and anyone with a known person name, closest relatives of the default first
const MEOPTS = () => { const near = () => 0;
  const ps = P.filter(p => !p.placeholder && !/’s /.test(p.name)).sort((a, b) => near(a.id) - near(b.id) || a.name.localeCompare(b.name));
  return `<option value=""${ME ? '' : ' selected'}>Choose a person…</option>` + ps.map(p => `<option value="${esc(p.id)}"${p.id === ME ? ' selected' : ''}>${esc(p.name)}</option>`).join(''); };
function build() {
  if (built) return; built = true;
  const el = $('ask');
  el.innerHTML = `<div class="wrap ak"><div class="pptop"><div><h2>Ask about the family</h2><p>Ask a question in plain words. The answers come straight from the tree: its people, records, places, journeys and Ethel’s testimony. It runs in this page and uses no AI service, so it can only answer from what the tree holds.</p></div></div>
  <label class="ak-me">I am <select id="akme" aria-label="Who is asking">${MEOPTS()}</select><span class="hint">so “my grandmother” and “How am I related to…” answer from your place in the tree</span></label>
  <div class="ak-log" id="aklog" aria-live="polite"></div>
  <form class="ak-form" id="akf"><input id="akq" autocomplete="off" placeholder="e.g. How was Akiva related to Rabbi Hillel Lichtenstein?" aria-label="Your question"><button type="submit">Ask</button></form>
  <div class="ak-ex" id="akex">${EX.map(x => `<button class="chip" data-reask="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>`;
  $('akme').addEventListener('change', e => setMe(e.target.value));
  $('akf').addEventListener('submit', e => { e.preventDefault(); ask($('akq').value); });
  el.addEventListener('click', e => {
    const t = e.target, mb = t.closest('[data-me]'); if (mb) { setMe(mb.dataset.me); ask('I am ' + by[mb.dataset.me].name); return; }
    const r = t.closest('[data-reask]'); if (r) { ask(r.dataset.reask); return; }
    const pr = t.closest('[data-prof]'); if (pr) { location.hash = 'profile-' + pr.dataset.prof; return; }
    const pl = t.closest('[data-place]'); if (pl) { e.stopPropagation(); FT.goPlace(pl.dataset.place); return; }
    const pj = t.closest('[data-play]'); if (pj) { FT.view('map').then(() => { history.replaceState(null, '', '#map'); FT.map.play(pj.dataset.play); }); }
  });
}
function ask(q) {
  q = String(q || '').trim(); if (!q) return;
  const log = $('aklog'), a = document.createElement('div');
  a.className = 'ak-turn';
  let html; try { html = answer(q); } catch (err) { console.error(err); html = '<p>Sorry, something went wrong with that question.</p>'; }
  a.innerHTML = `<div class="ak-q">${esc(q)}</div><div class="ak-a">${html}</div>`;
  log.append(a); $('akq').value = ''; $('akex').hidden = true;
  a.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'});
  if (innerWidth > 700) $('akq').focus();
}
FT.ask = {show() { build(); if (innerWidth > 700) setTimeout(() => $('akq')?.focus(), 50); }, answer};
if (location.hash === '#ask') FT.view('ask');
})();
