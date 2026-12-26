/* App logic: progress state, views, routing, quiz, tools and search. Loaded last. */
/* ---------- state ---------- */
const KEY = 'pip-academy-v1';
let S = {done:[], quiz:{}, ck:{}, act:'All', last:''};
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} pushProgress(); };

const ALL = MODS.flatMap(m => m.lessons.map(l => m.id + '/' + l.id));
const modDone = m => m.lessons.filter(l => S.done.includes(m.id + '/' + l.id)).length;
const pct = () => Math.round(S.done.filter(x => ALL.includes(x)).length / ALL.length * 100);
const nextLesson = () => ALL.find(x => !S.done.includes(x)) || ALL[0];
const findL = key => { const [mi, li] = key.split('/'); const m = MODS.find(x => x.id === mi); return m && {m, l: m.lessons.find(x => x.id === li)}; };

/* ---------- special bodies ---------- */
const scenItem = (x, i) => `<details class="acc sc"><summary><span class="n">${i + 1}</span>${x.s}</summary><div class="in">
  ${x.why ? `<p class="why"><b>What is going on</b>${x.why}</p>` : ''}
  ${x.do ? `<h4>Do this</h4><ol>${x.do.map(d => `<li>${d}</li>`).join('')}</ol>` : ''}
  ${x.say ? `<h4>What to say</h4><blockquote class="say">${x.say}</blockquote>` : ''}
  ${x.file ? `<h4>What to file</h4><p>${x.file}</p>` : ''}
  ${x.time ? `<p class="time"><b>Time limit</b>${x.time}</p>` : ''}
  ${x.avoid ? `<h4>Avoid</h4><ul class="avoid">${x.avoid.map(d => `<li>${d}</li>`).join('')}</ul>` : ''}
  ${x.see ? `<p class="see">Go deeper: <a href="#m/${x.see}">${label(x.see)}</a></p>` : ''}
</div></details>`;
const scenHTML = g => (SCEN[g] || []).map(scenItem).join('');
const glossHTML = f => GLOSS.filter(g => !f || (g[0] + ' ' + g[1]).toLowerCase().includes(f)).map(g => `<div class="term"><b>${g[0]}</b><span>${g[1]}</span></div>`).join('') || '<p>No term matches.</p>';
const checkHTML = () => CHECKS.map(c => `<h2>${c[0]}</h2><ul class="cl">${c[2].map((x, i) => `<li><label><input type="checkbox" data-ck="${c[1]}-${i}" ${S.ck[c[1] + '-' + i] ? 'checked' : ''}><span>${x}</span></label></li>`).join('')}</ul>`).join('');
const body = l => /^__SCEN:\w+__$/.test(l.b) ? scenHTML(l.b.slice(7, -2))
  : l.b === '__GLOSS__' ? `<div class="field" style="max-width:420px"><label for="gf">Filter terms</label><input id="gf" type="search" placeholder="e.g. bail, decree"></div><div class="gl" id="gl">${glossHTML('')}</div>`
  : l.b === '__CHECK__' ? checkHTML() : l.b;

/* ---------- views ---------- */
const ring = p => { const r = 54, c = 2 * Math.PI * r; return `<svg class="ring" viewBox="0 0 132 132" role="img" aria-label="${p}% complete"><circle cx="66" cy="66" r="${r}" fill="none" stroke="var(--side)" stroke-width="12"/><circle cx="66" cy="66" r="${r}" fill="none" stroke="var(--acc)" stroke-width="12" stroke-linecap="${p > 3 ? 'round' : 'butt'}" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p / 100)}" transform="rotate(-90 66 66)"/><text x="66" y="70" text-anchor="middle">${p}%</text><text class="s" x="66" y="88" text-anchor="middle">complete</text></svg>`; };

function vHome() {
  const nx = findL(nextLesson()), p = pct(), started = S.done.length > 0;
  const mi = MODS.indexOf(nx.m);
  return `<div class="page">
  <div class="crumb">Dashboard</div>
  <h1>${started ? 'Welcome back. Keep going.' : 'Learn to run your own case, one lesson at a time'}</h1>
  <p class="lead">A course for husbands facing divorce, maintenance, DV, 498A/BNS 85 or custody cases in India — what each case is, what to file, what to say, and which law says so.</p>
  <div class="hero">
    <div class="panel">
      <div class="cont">${ring(p)}<div>
        <div class="k">${started ? 'Continue with' : 'Start with'} · Module ${mi} · ${nx.m.title}</div>
        <div class="t">${nx.l.t}</div>
        <div class="m">${nx.l.m} min read · ${S.done.length} of ${ALL.length} lessons done</div>
        <a class="btn acc" href="#m/${nx.m.id}/${nx.l.id}">${started ? 'Continue lesson' : 'Start the course'}</a>
      </div></div>
      <ol class="path">${MODS.map((m, i) => `<li class="${modDone(m) === m.lessons.length ? 'done' : m === nx.m ? 'cur' : ''}"><a href="#m/${m.id}" title="${m.title}">${i}</a></li>`).join('')}</ol>
    </div>
    <div class="panel">
      <h2>Quick tools</h2><div class="sub">For when a notice has just arrived.</div>
      <div class="quick">
        <a href="#tools-situation"><span class="ico">?</span><span><b>What just happened?</b>Find the lesson for the notice in your hand</span></a>
        <a href="#tools-deadline"><span class="ico">⏱</span><span><b>Deadline calculator</b>Turn an order date into your last day to act</span></a>
        <a href="#tools-convert"><span class="ico">⇄</span><span><b>Section converter</b>Old CrPC/IPC number to new BNSS/BNS</span></a>
        <a href="#checklists"><span class="ico">✓</span><span><b>Hearing-day checklist</b>Everything to carry and prepare</span></a>
      </div>
    </div>
  </div>
  <h2>All modules</h2>
  <div class="mods">${MODS.map((m, i) => { const d = modDone(m), n = m.lessons.length, sc = S.quiz[m.id];
    return `<a class="mod ${d === n ? 'done' : ''}" href="#m/${m.id}"><span class="no">Module ${i}</span><b>${m.title}</b><p>${m.sum}</p><div class="meta"><span>${n} lesson${n > 1 ? 's' : ''}${m.quiz.length ? ' · quiz' + (sc != null ? ' ' + sc + '/' + m.quiz.length : '') : ''}</span><b>${d === n ? 'Done' : d + '/' + n}</b></div><div class="track"><i style="width:${d / n * 100}%"></i></div></a>`; }).join('')}</div>
  <p class="disc">General legal information, not legal advice. Laws, section numbers and judgments checked December 2026; confirm against the bare Act, your court's rules or free legal aid before acting.</p>
  </div>`;
}

function vModule(m) {
  const i = MODS.indexOf(m), d = modDone(m);
  return `<div class="page narrow">
  <div class="crumb"><a href="#home">Dashboard</a> / Module ${i}</div>
  <div class="mhead"><div><h1>${m.title}</h1><p class="lead">${m.sum}</p></div></div>
  <div class="prog" style="display:flex;gap:12px;align-items:center;max-width:420px"><div class="track" style="flex:1;height:8px"><i style="width:${d / m.lessons.length * 100}%"></i></div><b style="font-size:14px;color:var(--ink)">${d} of ${m.lessons.length}</b></div>
  <ul class="lessons">${m.lessons.map(l => { const y = S.done.includes(m.id + '/' + l.id);
    return `<li><a href="#m/${m.id}/${l.id}"><span class="chk ${y ? 'y' : ''}"></span><span class="tt">${l.t}</span><span class="tm">${l.m} min</span></a></li>`; }).join('')}
  ${m.quiz.length ? `<li><a href="#m/${m.id}/quiz"><span class="chk ${S.quiz[m.id] != null ? 'y' : ''}"></span><span class="tt">Module quiz</span><span class="tm">${S.quiz[m.id] != null ? 'Score ' + S.quiz[m.id] + '/' + m.quiz.length : m.quiz.length + ' questions'}</span></a></li>` : ''}</ul>
  <a class="btn pri" href="#m/${m.id}/${(m.lessons.find(l => !S.done.includes(m.id + '/' + l.id)) || m.lessons[0]).id}">${d ? 'Continue' : 'Start module'}</a>
  </div>`;
}

function seq(m) { return m.lessons.map(l => m.id + '/' + l.id).concat(m.quiz.length ? [m.id + '/quiz'] : []); }
function neighbour(key, dir) {
  const all = MODS.flatMap(seq), i = all.indexOf(key);
  return all[i + dir];
}
const label = key => { if (!key) return ''; const [mi, li] = key.split('/'); const m = MODS.find(x => x.id === mi); return li === 'quiz' ? m.title + ' quiz' : m.lessons.find(x => x.id === li).t; };

function vLesson(m, l) {
  const key = m.id + '/' + l.id, y = S.done.includes(key), i = MODS.indexOf(m);
  const pv = neighbour(key, -1), nx = neighbour(key, 1);
  return `<div class="page"><div class="lesson"><article>
  <div class="crumb"><a href="#home">Dashboard</a> / <a href="#m/${m.id}">Module ${i} · ${m.title}</a></div>
  <h1>${l.t}</h1><p style="color:var(--muted);font-size:14px">${l.m} min read</p>
  ${reviewBadge(key)}
  ${body(l)}
  ${l.k && l.k.length ? `<div class="takes"><h3>Key takeaways</h3><ul>${l.k.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}
  <div class="lnav">${pv ? `<a class="btn" href="#m/${pv}">← ${label(pv)}</a>` : '<span></span>'}
  <div class="r"><button class="btn ${y ? '' : 'pri'}" data-done="${key}">${y ? 'Completed ✓' : 'Mark complete'}</button>${nx ? `<a class="btn acc" href="#m/${nx}" data-next="${key}">Next →</a>` : ''}</div></div>
  <p class="fbk">Found an error or something out of date? <a href="#feedback/${key}">Suggest a correction</a></p>
  ${reviewerPanel(key)}
  </article>
  <div class="toc"><h4>Module ${i} · ${m.title}</h4>${m.lessons.map(x => `<a href="#m/${m.id}/${x.id}" class="${x === l ? 'on' : ''}"><span class="c">${S.done.includes(m.id + '/' + x.id) ? '✓' : ''}</span>${x.t}</a>`).join('')}${m.quiz.length ? `<a href="#m/${m.id}/quiz"><span class="c">${S.quiz[m.id] != null ? '✓' : ''}</span>Module quiz</a>` : ''}</div>
  </div></div>`;
}

function vQuiz(m) {
  const i = MODS.indexOf(m), nx = neighbour(m.id + '/quiz', 1);
  return `<div class="page narrow">
  <div class="crumb"><a href="#home">Dashboard</a> / <a href="#m/${m.id}">Module ${i} · ${m.title}</a></div>
  <h1>Module ${i} quiz</h1><p class="lead">Check what you have learned. Pick an answer for each, then check.</p>
  <form id="quiz" data-mod="${m.id}">${m.quiz.map((q, n) => `<div class="q" id="q${n}"><b>${n + 1}. ${q.q}</b>${q.o.map((o, j) => `<label><input type="radio" name="q${n}" value="${j}"><span>${o}</span></label>`).join('')}<div class="why">${q.w}</div></div>`).join('')}
  <div class="score" id="score">${S.quiz[m.id] != null ? 'Last score: ' + S.quiz[m.id] + ' of ' + m.quiz.length : ''}</div>
  <div class="lnav"><button class="btn pri" type="submit">Check answers</button>${nx ? `<a class="btn acc" href="#m/${nx}">Next module →</a>` : '<a class="btn" href="#home">Back to dashboard</a>'}</div></form>
  </div>`;
}


function vTools(focus) {
  return `<div class="page">
  <div class="crumb"><a href="#home">Dashboard</a> / Tools</div>
  <h1>Tools</h1><p class="lead">Quick help for the moments when a notice arrives or a deadline is close.</p>
  <div class="tools">
   <div class="panel" id="tools-situation"><h2>What just happened?</h2><div class="sub">Pick the situation; go straight to the lesson.</div>
    <div class="sit">${SIT.map(s => `<a href="#m/${s[1]}"><b>${s[0]}</b><span>${label(s[1])}</span></a>`).join('')}</div></div>
   <div class="panel" id="tools-deadline"><h2>Deadline calculator</h2><div class="sub">Counts from the date of the order or event. Time for certified copies is excluded by law, so your real deadline may be later — never rely on that margin.</div>
    <div class="field"><label for="dev">Event</label><select id="dev">${EVENTS.map((e, i) => `<option value="${i}">${e[0]}</option>`).join('')}</select></div>
    <div class="field"><label for="ddt">Date of order or event</label><input id="ddt" type="date"></div>
    <div class="out"><div class="k" style="font-size:13px;color:var(--muted)">Last day</div><div class="big" id="dout">—</div><small id="dnote"></small></div></div>
   <div class="panel" id="tools-convert"><h2>Section converter</h2><div class="sub">Type an old or new section, or a topic.</div>
    <div class="field"><label for="lk">Section or topic</label><input id="lk" type="text" placeholder="e.g. 498A, 125, bail" autocomplete="off"></div>
    <div class="chips">${['125','498A','406','438','482','41A','65B'].map(c => `<button class="chip" data-chip="${c}">${c}</button>`).join('')}</div>
    <div id="lkout">${mapRows(findMap(''))}</div></div>
  </div></div>`;
}
function mapRows(list) {
  return list.length ? list.map(r => `<div class="cv"><span class="t">${r[0]}</span><span class="o">s.${r[1]} ${r[2]}</span><span class="ar">→</span><span class="w">s.${r[4]} ${r[5]}</span><span>${A(r[3], 'Old text')}</span><span></span><span>${A(r[6], 'New text')}</span></div>`).join('')
    : '<p style="font-size:14px;color:var(--muted)">No match. Try 125, 498A, bail, quashing or transfer.</p>';
}
function findMap(q) {
  q = q.trim().toLowerCase().replace(/^s(ec(tion)?)?\.?\s*/, '');
  if (!q) return MAP.slice(0, 3);
  return MAP.filter(r => [r[0], r[1] + ' ' + r[2], r[4] + ' ' + r[5]].join(' | ').toLowerCase().includes(q));
}

const actsHTML = () => ACTS.filter(x => S.act === 'All' || x[3] === S.act).map(x => `<div class="act"><b>${x[0]}<span class="tag">${x[4]}</span></b><span class="u">${x[1]}</span><a class="btn" href="${L[x[2]]}" target="_blank" rel="noopener">Official text ↗</a></div>`).join('');
function vLibrary() {
  return `<div class="page narrow">
  <div class="crumb"><a href="#home">Dashboard</a> / Library</div>
  <h1>Bare Acts library</h1><p class="lead">Every Act cited in the course, linked to its official text on ${A('ic','India Code')} or another government site.</p>
  <div class="filter" id="flt">${['All','Family','Procedure','Criminal','Evidence'].map(f => `<button data-f="${f}" class="${S.act === f ? 'on' : ''}">${f}</button>`).join('')}</div>
  <div id="actlist">${actsHTML()}</div>
  <p>Free legal aid: ${A('nalsa','NALSA')}. Case status: ${A('ecourts','eCourts Services')}. Supreme Court: ${A('sci','sci.gov.in')}. Mental-health support: ${A('tele','Tele-MANAS')} (14416).</p>
  <p class="disc">Links open the whole Act; use its contents list to reach a section. Read judgments in full on the Supreme Court or eCourts sites before quoting them in court.</p></div>`;
}

/* ---------- nav & routing ---------- */
const nav = document.getElementById('nav'), view = document.getElementById('view');
function drawSide(cur) {
  const p = pct();
  document.getElementById('me').innerHTML = `<div class="row"><span>Your progress</span><b>${p}%</b></div><div class="track"><i style="width:${p}%"></i></div>`;
  const it = (h, n, t, extra) => `<a href="#${h}" class="${cur === h ? 'on' : ''}"><span class="n">${n}</span>${t}${extra || ''}</a>`;
  nav.innerHTML = `<h4>Learn</h4>${it('home', '', 'Dashboard')}` +
    MODS.map((m, i) => { const d = modDone(m), n = m.lessons.length; return it('m/' + m.id, i, m.title, `<span class="dot ${d === n ? 'full' : d ? 'half' : ''}"></span>`); }).join('') +
    `<h4>My case</h4>${it('case', '', 'Case tracker')}${it('account', '', ME.user ? 'Account' : CLOUD_ON ? 'Sign in' : 'Account')}` +
    `<h4>Community</h4>${it('forum', '', 'Discussions')}${isStaff('reviewer', 'moderator', 'admin') ? it('review', '', 'Review queue') : ''}${isStaff('moderator', 'admin') ? it('admin', '', isStaff('admin') ? 'Admin' : 'Moderation') : ''}${it('about', '', 'About and contribute')}` +
    `<h4>Toolkit</h4>${it('tools', '', 'Tools')}${it('library', '', 'Bare Acts library')}${it('checklists', '', 'Checklists')}${it('glossary', '', 'Glossary')}` +
    `<div class="legal"><a href="#privacy">Privacy</a> · <a href="#guidelines">Community guidelines</a></div>`;
}
let routeSeq = 0, lastHash = '';
async function route() {
  let h = location.hash.slice(1) || 'home', cur = h, html;
  const seq = ++routeSeq;
  if (h !== lastHash) { trEdit = null; lastHash = h; }
  if (h === 'case' || h.startsWith('case/')) { html = vCase(h); cur = 'case'; }
  else if (h === 'forum' || h.startsWith('forum/')) { html = vForum(h); cur = 'forum'; }
  else if (h.startsWith('feedback/')) { html = vFeedback(h.slice(9)); cur = 'm/' + h.split('/')[1]; }
  else if (h === 'review') html = vReview();
  else if (h === 'admin') html = vAdmin();
  else if (h === 'account') html = vAccount();
  else if (h === 'privacy') html = vPrivacy();
  else if (h === 'guidelines') html = vGuidelines();
  else if (h === 'about') html = vAbout();
  else if (h.startsWith('tools')) { html = vTools(); cur = 'tools'; }
  else if (h === 'library') html = vLibrary();
  else if (h === 'checklists') { html = vLesson(MODS.find(m => m.id === 'checklists'), MODS.find(m => m.id === 'checklists').lessons[0]); cur = 'm/checklists'; }
  else if (h === 'glossary') { html = vLesson(MODS.find(m => m.id === 'glossary'), MODS.find(m => m.id === 'glossary').lessons[0]); cur = 'm/glossary'; }
  else if (h.startsWith('m/')) {
    const [, mi, li] = h.split('/'); const m = MODS.find(x => x.id === mi);
    cur = 'm/' + mi;
    if (!m) html = vHome();
    else if (li === 'quiz' && m.quiz.length) html = vQuiz(m);
    else if (li && m.lessons.find(x => x.id === li)) { html = vLesson(m, m.lessons.find(x => x.id === li)); S.last = mi + '/' + li; save(); }
    else html = vModule(m);
  } else { html = vHome(); cur = 'home'; }
  if (html && typeof html.then === 'function') {
    view.innerHTML = '<div class="page"><p class="sub">Loading…</p></div>';
    try { html = await html; } catch (er) { html = `<div class="page narrow"><h1>Something went wrong</h1><p>${hx(errMsg(er))}</p><p><a class="btn" href="#home">Back to the dashboard</a></p></div>`; }
    if (seq !== routeSeq) return;
  }
  view.innerHTML = html;
  view.querySelectorAll('[data-ck]').forEach(c => { c.checked = !!S.ck[c.dataset.ck]; });
  drawSide(cur);
  document.body.classList.remove('nav-open');
  const t = h.startsWith('tools-') && document.getElementById(h);
  if (t) t.scrollIntoView(); else view.scrollTop = 0;
  if (document.getElementById('ddt')) { const d = new Date(); document.getElementById('ddt').value = ymd(d); calc(); }
}
const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
function calc() {
  const e = EVENTS[+document.getElementById('dev').value], v = document.getElementById('ddt').value;
  if (!v) return;
  const [y, mo, da] = v.split('-').map(Number), d = new Date(y, mo - 1, da);
  if (e[2] === 'd') d.setDate(d.getDate() + e[1]); else d.setMonth(d.getMonth() + e[1]);
  document.getElementById('dout').textContent = d.toLocaleDateString('en-IN', {weekday:'short', day:'numeric', month:'long', year:'numeric'});
  const left = Math.round((d - new Date(new Date().toDateString())) / 864e5);
  document.getElementById('dnote').textContent = (left >= 0 ? left + ' days from today. ' : 'This date has passed — see condonation of delay (Module 5). ') + 'If it falls on a court holiday, the next working day usually counts. Confirm against the rules.';
}

/* ---------- events ---------- */
const toast = t => { const el = document.getElementById('toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove('show'), 1800); };
view.addEventListener('click', async e => {
  const d = e.target.closest('[data-done]');
  if (d) { const k = d.dataset.done; S.done = S.done.includes(k) ? S.done.filter(x => x !== k) : [...S.done, k]; save(); route(); toast(S.done.includes(k) ? 'Lesson marked complete' : 'Marked as not complete'); return; }
  const nx = e.target.closest('[data-next]');
  if (nx && !S.done.includes(nx.dataset.next)) { S.done.push(nx.dataset.next); save(); }
  const c = e.target.closest('[data-chip]');
  if (c) { const i = document.getElementById('lk'); i.value = c.dataset.chip; document.getElementById('lkout').innerHTML = mapRows(findMap(i.value)); }
  const f = e.target.closest('[data-f]');
  if (f) { S.act = f.dataset.f; save(); document.getElementById('actlist').innerHTML = actsHTML(); document.querySelectorAll('#flt button').forEach(b => b.classList.toggle('on', b === f)); }
  const cp = e.target.closest('[data-copy]');
  if (cp) { const txt = document.getElementById(cp.dataset.copy).textContent; navigator.clipboard?.writeText(txt).then(() => toast('Copied'), () => toast('Copy blocked — select the text instead')); }
  if (e.target.closest('button')) await trackerClick(e) || await communityClick(e) || await accountClick(e);
});
view.addEventListener('input', e => {
  if (e.target.id === 'lk') document.getElementById('lkout').innerHTML = mapRows(findMap(e.target.value));
  if (e.target.id === 'gf') document.getElementById('gl').innerHTML = glossHTML(e.target.value.trim().toLowerCase());
});
view.addEventListener('change', e => {
  if (e.target.id === 'dev' || e.target.id === 'ddt') calc();
  const k = e.target.dataset.ck;
  if (k) { S.ck[k] = e.target.checked; save(); }
});
view.addEventListener('submit', async e => {
  e.preventDefault(); // every form in the app is handled in script
  if (e.target.id !== 'quiz') { await trackerSubmit(e) || await communitySubmit(e) || await accountSubmit(e); return; }
  const m = MODS.find(x => x.id === e.target.dataset.mod); let sc = 0;
  m.quiz.forEach((q, n) => {
    const box = document.getElementById('q' + n), pick = box.querySelector('input:checked');
    box.classList.add('shown');
    box.querySelectorAll('label').forEach((lb, j) => { lb.classList.toggle('right', j === q.a); lb.classList.toggle('wrong', !!pick && +pick.value === j && j !== q.a); });
    if (pick && +pick.value === q.a) sc++;
  });
  S.quiz[m.id] = sc; save(); drawSide('m/' + m.id);
  document.getElementById('score').textContent = `You scored ${sc} of ${m.quiz.length}. ${sc === m.quiz.length ? 'Excellent.' : 'Read the explanations and revisit the lessons.'}`;
});
document.getElementById('menu').addEventListener('click', () => document.body.classList.toggle('nav-open'));
window.addEventListener('hashchange', route);

/* ---------- search ---------- */
const strip = s => s.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();
const IDX = [];
MODS.forEach(m => m.lessons.forEach(l => {
  const d = document.createElement('div'); d.innerHTML = body(l);
  d.querySelectorAll('p,li,tr,summary,.term,h3,pre').forEach(el => { const t = strip(el.innerHTML); if (t.length > 10) IDX.push({h:'m/' + m.id + '/' + l.id, p:m.title + ' · ' + l.t, t}); });
  IDX.push({h:'m/' + m.id + '/' + l.id, p:m.title, t:l.t});
}));
ACTS.forEach(x => IDX.push({h:'library', p:'Bare Acts library', t:x[0] + ' — ' + x[1]}));
const q = document.getElementById('q'), res = document.getElementById('res');
const esc = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let sel = -1;
function search() {
  const t = q.value.trim().toLowerCase();
  if (t.length < 2) { res.classList.remove('open'); return; }
  const seen = new Set(), hits = IDX.filter(x => x.t.toLowerCase().includes(t) && !seen.has(x.t) && seen.add(x.t)).slice(0, 14);
  sel = -1;
  res.innerHTML = hits.length ? hits.map(x => { const i = x.t.toLowerCase().indexOf(t), st = Math.max(0, i - 50);
    return `<a href="#${x.h}"><b>${esc(x.p)}</b>${st ? '…' : ''}${esc(x.t.slice(st, i))}<mark>${esc(x.t.slice(i, i + t.length))}</mark>${esc(x.t.slice(i + t.length, i + t.length + 90))}…</a>`; }).join('')
    : '<div class="empty">Nothing found. Try another word, such as "bail", "custody" or "appeal".</div>';
  res.classList.add('open');
}
const closeRes = () => { res.classList.remove('open'); q.blur(); };
q.addEventListener('input', search);
q.addEventListener('keydown', e => {
  const items = [...res.querySelectorAll('a')];
  if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && items.length) { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; items.forEach((x, i) => x.classList.toggle('sel', i === sel)); }
  if (e.key === 'Enter' && items.length) { location.hash = items[Math.max(sel, 0)].getAttribute('href'); closeRes(); }
  if (e.key === 'Escape') closeRes();
});
res.addEventListener('click', () => res.classList.remove('open'));
document.addEventListener('click', e => { if (!e.target.closest('.search')) res.classList.remove('open'); });
document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); } });

route();
bootCloud(() => route());
