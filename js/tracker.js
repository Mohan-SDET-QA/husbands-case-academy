/* Personal case tracker: cases, dates, payments, visitation log, documents.
   Data goes through `store` (cloud.js): this browser for guests, private Supabase rows when signed in. */

const OPT = {
  case_type: ['Divorce (contested)', 'Mutual consent divorce', 'RCR', 'Maintenance (s.144 BNSS)', 'Maintenance (s.24/25 HMA)', 'DV Act', 'Criminal (s.85 BNS / 498A)', 'Custody / guardianship', 'Transfer petition', 'Quashing petition', 'Appeal / revision', 'Execution', 'Other'],
  my_role: ['Respondent', 'Petitioner', 'Accused', 'Applicant', 'Appellant'],
  stage: ['Notice received', 'Appearance', 'Counselling / mediation', 'Written statement / reply', 'Interim applications', 'Issues', 'Petitioner evidence', 'Respondent evidence', 'Arguments', 'Reserved for judgment', 'Disposed', 'Investigation', 'Charge sheet filed', 'Charge', 'Trial', 'Appeal'],
  status: ['active', 'closed'],
  kind: ['hearing', 'order', 'deadline', 'filing', 'event'],
  mode: ['NEFT / IMPS', 'UPI', 'Cheque', 'Demand draft', 'Paid to school / third party', 'Cash (with receipt)'],
  vstatus: ['happened', 'video call', 'late', 'denied', 'cancelled']
};

// Field definitions drive both the forms and the tables.
const FIELDS = {
  cases: [
    ['title', 'Short name', 'text', {req: 1, ph: 'e.g. Her divorce petition, Pune'}],
    ['case_type', 'Type', 'select', {opts: OPT.case_type}],
    ['my_role', 'Your role', 'select', {opts: OPT.my_role}],
    ['court', 'Court', 'text', {ph: 'e.g. Family Court No. 2, Pune'}],
    ['case_number', 'Case number', 'text', {ph: 'e.g. HMOP 123/2025'}],
    ['cnr', 'CNR number', 'text', {ph: '16 characters, from eCourts'}],
    ['stage', 'Stage', 'select', {opts: OPT.stage}],
    ['status', 'Status', 'select', {opts: OPT.status}],
    ['next_date', 'Next date', 'date'],
    ['next_purpose', 'Next date is for', 'text', {ph: 'e.g. Reply to IA 2'}],
    ['notes', 'Notes', 'textarea', {wide: 1}]
  ],
  case_events: [
    ['date', 'Date', 'date', {req: 1}],
    ['kind', 'Type', 'select', {opts: OPT.kind}],
    ['title', 'What', 'text', {req: 1, ph: 'e.g. Order on interim maintenance'}],
    ['case_id', 'Case', 'case'],
    ['done', 'Done', 'check'],
    ['notes', 'Notes', 'textarea', {wide: 1}]
  ],
  payments: [
    ['date', 'Date', 'date', {req: 1}],
    ['amount', 'Amount (₹)', 'number', {req: 1}],
    ['mode', 'Mode', 'select', {opts: OPT.mode}],
    ['reference', 'Transaction reference', 'text'],
    ['case_id', 'Under which order / case', 'case'],
    ['purpose', 'Purpose', 'text', {ph: 'e.g. Maintenance for June 2026'}]
  ],
  visits: [
    ['date', 'Date', 'date', {req: 1}],
    ['status', 'What happened', 'select', {req: 1, opts: OPT.vstatus}],
    ['notes', 'Notes and proof', 'textarea', {wide: 1, ph: 'Time you arrived, messages sent, who was present'}]
  ]
};

let TR = {cases: [], case_events: [], payments: [], visits: [], documents: []}, trEdit = null;
async function loadTracker() {
  const ts = store.cloud ? TABLES : TABLES.filter(t => t !== 'documents');
  const res = await Promise.all(ts.map(t => store.list(t)));
  TR = {cases: [], case_events: [], payments: [], visits: [], documents: []};
  ts.forEach((t, i) => TR[t] = res[i]);
}
const caseName = id => { const c = TR.cases.find(x => x.id === id); return c ? c.title : ''; };

function field([k, lab, type, o = {}], v) {
  const id = 'f-' + k, req = o.req ? ' required' : '', val = v == null ? '' : v;
  let input;
  if (type === 'select') input = `<select id="${id}" name="${k}"${req}>${o.req ? '' : '<option value=""></option>'}${o.opts.map(x => `<option ${x === val ? 'selected' : ''}>${hx(x)}</option>`).join('')}</select>`;
  else if (type === 'case') input = `<select id="${id}" name="${k}"><option value="">(none)</option>${TR.cases.map(c => `<option value="${c.id}" ${c.id === val ? 'selected' : ''}>${hx(c.title)}</option>`).join('')}</select>`;
  else if (type === 'textarea') input = `<textarea id="${id}" name="${k}" rows="3" placeholder="${hx(o.ph || '')}">${hx(val)}</textarea>`;
  else if (type === 'check') return `<label class="ckf"><input type="checkbox" name="${k}" ${val ? 'checked' : ''}> ${lab}</label>`;
  else input = `<input id="${id}" name="${k}" type="${type}"${type === 'number' ? ' step="0.01" min="0"' : ''} value="${hx(val)}" placeholder="${hx(o.ph || '')}"${req}>`;
  return `<div class="field${o.wide ? ' wide' : ''}"><label for="${id}">${lab}${o.req ? ' *' : ''}</label>${input}</div>`;
}
function trForm(t, row, preset = {}) {
  const r = row || preset, editing = !!row;
  return `<form class="trf panel" data-table="${t}" ${editing ? `data-id="${row.id}"` : ''}>
    <h3>${editing ? 'Edit' : 'Add'}</h3><div class="grid">${FIELDS[t].map(f => field(f, r[f[0]])).join('')}</div>
    <div class="lnav"><button class="btn pri" type="submit">${editing ? 'Save changes' : 'Add'}</button>${editing ? '<button class="btn" type="button" data-cancel>Cancel</button>' : ''}</div></form>`;
}
function rowFrom(t, f) {
  const d = formData(f), out = {};
  for (const [k, , type] of FIELDS[t]) {
    if (type === 'check') out[k] = !!f.elements[k].checked;
    else if (type === 'number') out[k] = d[k] === '' ? null : Number(d[k]);
    else out[k] = d[k] === '' ? null : d[k];
  }
  return out;
}

const trTabs = cur => `<div class="tabs">${[['case', 'Overview'], ['case/cases', 'Cases'], ['case/dates', 'Dates & orders'], ['case/payments', 'Payments'], ['case/visits', 'Visitation log'], ['case/docs', 'Documents']]
  .map(([h, t]) => `<a href="#${h}" class="${cur === h ? 'on' : ''}">${t}</a>`).join('')}</div>`;
const modeNote = () => store.cloud
  ? `<p class="sub">Saved privately to your account. Only you can see it.</p>`
  : `<div class="note"><b>Saved in this browser only</b><p>${CLOUD_ON ? '<a href="#account">Sign in</a> to keep it safe across devices and to upload documents. ' : ''}Anyone using this browser can see it, and clearing browser data deletes it.</p></div>`;
const head = (cur, title, lead) => `<div class="page"><div class="crumb"><a href="#home">Dashboard</a> / <a href="#case">My case</a></div><h1>${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}${trTabs(cur)}${modeNote()}`;

async function vCase(h) {
  if (CLOUD_ON && !ME.ready) return '<div class="page"><p>Loading…</p></div>';
  await loadTracker();
  const parts = h.split('/');
  if (parts[1] === 'cases') return vCases();
  if (parts[1] === 'c' && parts[2]) return vCaseOne(parts[2]);
  if (parts[1] === 'dates') return vDates();
  if (parts[1] === 'payments') return vPayments();
  if (parts[1] === 'visits') return vVisits();
  if (parts[1] === 'docs') return vDocs();
  return vOverview();
}

function vOverview() {
  const t = today(), soon = [];
  TR.case_events.filter(e => !e.done && e.date >= t).forEach(e => soon.push({date: e.date, what: e.title, kind: e.kind, c: e.case_id}));
  TR.cases.filter(c => c.status !== 'closed' && c.next_date && c.next_date >= t).forEach(c => soon.push({date: c.next_date, what: c.next_purpose || 'Next date', kind: 'hearing', c: c.id}));
  soon.sort((a, b) => a.date.localeCompare(b.date));
  const overdue = TR.case_events.filter(e => !e.done && e.kind === 'deadline' && e.date < t);
  const yr = t.slice(0, 4), paidYr = TR.payments.filter(p => (p.date || '').startsWith(yr)).reduce((a, p) => a + Number(p.amount || 0), 0);
  const since = new Date(); since.setDate(since.getDate() - 90); const s90 = since.toISOString().slice(0, 10);
  const denied = TR.visits.filter(v => v.date >= s90 && v.status === 'denied').length;
  const localCount = store.cloud ? local.count() : 0;
  return `${head('case', 'My case', 'Your cases, dates, payments and visitation in one place. Use it alongside the course: every lesson on record keeping assumes you keep these logs.')}
  ${localCount ? `<div class="note"><b>You have ${localCount} tracker entries saved in this browser from before you signed in.</b><p><button class="btn pri" data-import>Move them into my account</button></p></div>` : ''}
  <div class="stats">
    <div class="panel"><div class="k">Active cases</div><div class="big">${TR.cases.filter(c => c.status !== 'closed').length}</div></div>
    <div class="panel"><div class="k">Next date</div><div class="big">${soon[0] ? fmtDate(soon[0].date) : '—'}</div><small>${soon[0] ? hx(soon[0].what) : ''}</small></div>
    <div class="panel"><div class="k">Paid in ${yr}</div><div class="big">${money(paidYr)}</div></div>
    <div class="panel"><div class="k">Visits denied, last 90 days</div><div class="big">${denied}</div></div>
  </div>
  ${overdue.length ? `<div class="warn"><b>Overdue deadlines</b><ul>${overdue.map(e => `<li>${fmtDate(e.date)}: ${hx(e.title)} ${e.case_id ? '(' + hx(caseName(e.case_id)) + ')' : ''}. Late filing needs a <a href="#m/drafting/condone">condonation application</a>.</li>`).join('')}</ul></div>` : ''}
  <h2>Coming up</h2>
  ${soon.length ? `<ul class="agenda">${soon.slice(0, 12).map(x => { const n = daysFrom(x.date); return `<li><span class="d"><b>${fmtDate(x.date)}</b><small>${n === 0 ? 'today' : n === 1 ? 'tomorrow' : 'in ' + n + ' days'}</small></span><span class="k ${x.kind}">${x.kind}</span><span class="w">${hx(x.what)}${x.c ? `<small><a href="#case/c/${x.c}">${hx(caseName(x.c))}</a></small>` : ''}</span></li>`; }).join('')}</ul>`
    : `<p class="sub">Nothing scheduled. Add each case's next date, and every deadline from an order, so nothing is missed.</p>`}
  <h2>Cases</h2>
  ${TR.cases.length ? caseCards() : `<p class="sub">No cases yet. <a href="#case/cases">Add your first case</a>, starting with the one whose notice you have.</p>`}
  </div>`;
}
const caseCards = () => `<div class="mods">${TR.cases.map(c => `<a class="mod ${c.status === 'closed' ? 'done' : ''}" href="#case/c/${c.id}"><span class="no">${hx(c.case_type || 'Case')}${c.my_role ? ' · ' + hx(c.my_role) : ''}</span><b>${hx(c.title)}</b><p>${hx([c.court, c.case_number].filter(Boolean).join(' · '))}</p><div class="meta"><span>${hx(c.stage || '')}</span><b>${c.next_date ? fmtDate(c.next_date) : c.status}</b></div></a>`).join('')}</div>`;

function vCases() {
  return `${head('case/cases', 'Cases')}${trForm('cases', trEdit && trEdit.t === 'cases' ? trEdit.row : null, {status: 'active'})}
  ${TR.cases.length ? caseCards() : '<p class="sub">No cases yet.</p>'}</div>`;
}

function vCaseOne(id) {
  const c = TR.cases.find(x => x.id === id);
  if (!c) return `${head('case/cases', 'Case not found')}<p><a href="#case/cases">Back to cases</a></p></div>`;
  const ev = TR.case_events.filter(e => e.case_id === id).sort((a, b) => b.date.localeCompare(a.date));
  const pays = TR.payments.filter(p => p.case_id === id), docs = TR.documents.filter(d => d.case_id === id);
  const editing = trEdit && trEdit.t === 'cases' && trEdit.row.id === id;
  return `${head('case/cases', hx(c.title), hx([c.case_type, c.court, c.case_number].filter(Boolean).join(' · ')))}
  ${editing ? trForm('cases', c) : `<div class="panel kv">${FIELDS.cases.filter(f => c[f[0]]).map(f => `<div><span>${f[1]}</span><b>${f[2] === 'date' ? fmtDate(c[f[0]]) : hxText(c[f[0]])}</b></div>`).join('')}
    <div class="lnav"><button class="btn" data-edit="cases" data-id="${c.id}">Edit case</button><button class="btn" data-del="cases" data-id="${c.id}">Delete case</button>${c.cnr ? `<a class="btn" href="https://services.ecourts.gov.in" target="_blank" rel="noopener">Check on eCourts ↗</a>` : ''}</div></div>`}
  <h2>Dates and orders</h2>${trForm('case_events', null, {case_id: id, kind: 'hearing'})}${eventList(ev)}
  <h2>Payments under this case</h2>${pays.length ? payTable(pays) : '<p class="sub">None recorded.</p>'}
  ${store.cloud ? `<h2>Documents</h2>${docList(docs)}<p><a href="#case/docs">Upload a document</a></p>` : ''}</div>`;
}

const eventList = ev => ev.length ? `<ul class="agenda">${ev.map(e => `<li class="${e.done ? 'past' : ''}"><span class="d"><b>${fmtDate(e.date)}</b></span><span class="k ${e.kind}">${e.kind}</span><span class="w">${hx(e.title)}${e.notes ? `<small>${hxText(e.notes)}</small>` : ''}${e.case_id ? `<small><a href="#case/c/${e.case_id}">${hx(caseName(e.case_id))}</a></small>` : ''}</span><span class="act"><button class="lk" data-toggle="${e.id}">${e.done ? 'Undo' : 'Done'}</button><button class="lk" data-edit="case_events" data-id="${e.id}">Edit</button><button class="lk" data-del="case_events" data-id="${e.id}">Delete</button></span></li>`).join('')}</ul>` : '<p class="sub">Nothing recorded yet.</p>';

function vDates() {
  const ev = TR.case_events.slice().sort((a, b) => b.date.localeCompare(a.date));
  return `${head('case/dates', 'Dates and orders', 'Every hearing, order, filing and deadline, newest first. This is your master chronology for the dispute.')}
  ${trForm('case_events', trEdit && trEdit.t === 'case_events' ? trEdit.row : null, {kind: 'hearing'})}${eventList(ev)}</div>`;
}

const payTable = ps => `<div class="scroll"><table class="stack"><thead><tr><th>Date</th><th>Amount</th><th>Mode</th><th>Reference</th><th>Case / purpose</th><th></th></tr></thead><tbody>${ps.map(p => `<tr><td>${fmtDate(p.date)}</td><td><b>${money(p.amount)}</b></td><td>${hx(p.mode)}</td><td>${hx(p.reference)}</td><td>${hx([caseName(p.case_id), p.purpose].filter(Boolean).join(' · '))}</td><td><button class="lk" data-edit="payments" data-id="${p.id}">Edit</button> <button class="lk" data-del="payments" data-id="${p.id}">Delete</button></td></tr>`).join('')}</tbody></table></div>`;
function vPayments() {
  const ps = TR.payments.slice().sort((a, b) => b.date.localeCompare(a.date));
  const byYear = {}; ps.forEach(p => { const y = (p.date || '').slice(0, 4); byYear[y] = (byYear[y] || 0) + Number(p.amount || 0); });
  return `${head('case/payments', 'Payment ledger', 'Every rupee paid under a maintenance order, settlement or for the children. Pay by bank transfer and record the reference: this ledger is what you hand up when she says you have not paid.')}
  ${trForm('payments', trEdit && trEdit.t === 'payments' ? trEdit.row : null, {mode: 'NEFT / IMPS'})}
  ${Object.keys(byYear).length ? `<div class="stats">${Object.entries(byYear).sort().reverse().map(([y, v]) => `<div class="panel"><div class="k">${y}</div><div class="big">${money(v)}</div></div>`).join('')}</div>` : ''}
  ${ps.length ? payTable(ps) + '<p><button class="btn" data-csv="payments">Download as CSV</button></p>' : '<p class="sub">No payments recorded.</p>'}</div>`;
}

function vVisits() {
  const vs = TR.visits.slice().sort((a, b) => b.date.localeCompare(a.date));
  const cnt = s => vs.filter(v => v.status === s).length;
  return `${head('case/visits', 'Visitation log', 'Log every scheduled visit and video call, including the ones that were denied. A consistent log is what makes an enforcement or contempt application succeed.')}
  ${trForm('visits', trEdit && trEdit.t === 'visits' ? trEdit.row : null, {status: 'happened', date: today()})}
  ${vs.length ? `<div class="stats">${OPT.vstatus.map(s => `<div class="panel"><div class="k">${s}</div><div class="big">${cnt(s)}</div></div>`).join('')}</div>
  <ul class="agenda">${vs.map(v => `<li><span class="d"><b>${fmtDate(v.date)}</b></span><span class="k v-${v.status.replace(' ', '')}">${v.status}</span><span class="w">${hxText(v.notes || '')}</span><span class="act"><button class="lk" data-edit="visits" data-id="${v.id}">Edit</button><button class="lk" data-del="visits" data-id="${v.id}">Delete</button></span></li>`).join('')}</ul>
  <p><button class="btn" data-csv="visits">Download as CSV</button></p>` : '<p class="sub">No visits logged.</p>'}</div>`;
}

const docList = ds => ds.length ? `<ul class="agenda">${ds.map(d => `<li><span class="d"><b>${fmtDate(d.doc_date || d.created_at)}</b></span><span class="k">${hx((d.name.split('.').pop() || '').slice(0, 4))}</span><span class="w">${hx(d.name)}<small>${hx([caseName(d.case_id), d.notes, d.size_bytes ? Math.ceil(d.size_bytes / 1024) + ' KB' : ''].filter(Boolean).join(' · '))}</small></span><span class="act"><button class="lk" data-open="${d.id}">Open</button><button class="lk" data-deldoc="${d.id}">Delete</button></span></li>`).join('')}</ul>` : '<p class="sub">No documents uploaded.</p>';
function vDocs() {
  if (!store.cloud) return `${head('case/docs', 'Documents')}<div class="note"><b>Sign in to upload documents</b><p>Files are stored in a private, encrypted storage bucket that only your account can open. ${CLOUD_ON ? '<a href="#account">Sign in</a>.' : ''}</p></div></div>`;
  return `${head('case/docs', 'Documents', 'Petitions, orders, receipts, screenshots and recordings, up to 25 MB each. Keep the originals safe too: this is a backup, not a substitute.')}
  <form class="panel" id="upform"><h3>Upload</h3><div class="grid">
    <div class="field wide"><label for="upf">File *</label><input id="upf" name="file" type="file" required accept=".pdf,.jpg,.jpeg,.png,.webp,.heic,.txt,.doc,.docx,.mp3,.m4a,.aac,.wav,.ogg"></div>
    ${field(['case_id', 'Case', 'case'], '')}${field(['doc_date', 'Date of document', 'date'], '')}${field(['notes', 'Notes', 'text', {ph: 'e.g. Interim maintenance order'}], '')}
  </div><div class="lnav"><button class="btn pri" type="submit">Upload</button><span id="upst" class="sub"></span></div></form>
  ${docList(TR.documents)}
  <p class="disc">Do not upload anything you are not entitled to hold, such as material obtained by accessing her phone or accounts. See the <a href="#privacy">privacy notice</a>.</p></div>`;
}

function toCSV(t) {
  const cols = t === 'payments' ? ['date', 'amount', 'mode', 'reference', 'case', 'purpose'] : ['date', 'status', 'notes'];
  const rows = TR[t].slice().sort((a, b) => a.date.localeCompare(b.date)).map(r => cols.map(c => c === 'case' ? caseName(r.case_id) : r[c] ?? ''));
  const q = v => '"' + String(v).replace(/"/g, '""') + '"';
  return [cols.map(q).join(','), ...rows.map(r => r.map(q).join(','))].join('\n');
}
function download(name, text, type = 'text/csv') {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], {type})); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* ---------- tracker events (delegated; registered by app.js through trackerEvents) ---------- */
async function trackerClick(e) {
  const t = e.target;
  if (t.closest('[data-cancel]')) { trEdit = null; route(); return true; }
  const ed = t.closest('[data-edit]');
  if (ed) { const tb = ed.dataset.edit; trEdit = {t: tb, row: TR[tb].find(x => x.id === ed.dataset.id)}; await route(); document.querySelector('.trf')?.scrollIntoView({behavior: 'smooth'}); return true; }
  const del = t.closest('[data-del]');
  if (del) {
    const tb = del.dataset.del;
    if (!confirm(tb === 'cases' ? 'Delete this case and everything recorded under it? This cannot be undone.' : 'Delete this entry?')) return true;
    try { await store.remove(tb, del.dataset.id); toast('Deleted'); if (tb === 'cases') location.hash = '#case/cases'; else route(); } catch (er) { toast(errMsg(er)); }
    return true;
  }
  const tg = t.closest('[data-toggle]');
  if (tg) { const ev = TR.case_events.find(x => x.id === tg.dataset.toggle); try { await store.update('case_events', ev.id, {done: !ev.done}); route(); } catch (er) { toast(errMsg(er)); } return true; }
  const csv = t.closest('[data-csv]');
  if (csv) { download(csv.dataset.csv + '-' + today() + '.csv', toCSV(csv.dataset.csv)); return true; }
  const op = t.closest('[data-open]');
  if (op) { const d = TR.documents.find(x => x.id === op.dataset.open); const { data, error } = await sb.storage.from('case-files').createSignedUrl(d.storage_path, 60); if (error) toast(errMsg(error)); else window.open(data.signedUrl, '_blank', 'noopener'); return true; }
  const dd = t.closest('[data-deldoc]');
  if (dd) {
    const d = TR.documents.find(x => x.id === dd.dataset.deldoc);
    if (!confirm('Delete ' + d.name + ' permanently?')) return true;
    const r1 = await sb.storage.from('case-files').remove([d.storage_path]);
    if (r1.error) { toast(errMsg(r1.error)); return true; }
    await store.remove('documents', d.id); toast('Deleted'); route(); return true;
  }
  if (t.closest('[data-import]')) { try { await importLocalTracker(); toast('Moved into your account'); route(); } catch (er) { toast(errMsg(er)); } return true; }
  return false;
}
async function trackerSubmit(e) {
  const f = e.target;
  if (f.classList.contains('trf')) {
    e.preventDefault();
    const tb = f.dataset.table, row = rowFrom(tb, f);
    try {
      if (f.dataset.id) await store.update(tb, f.dataset.id, row); else await store.add(tb, row);
      trEdit = null; toast('Saved'); route();
    } catch (er) { toast(errMsg(er)); }
    return true;
  }
  if (f.id === 'upform') {
    e.preventDefault();
    const file = f.elements.file.files[0], st = document.getElementById('upst'), d = formData(f);
    if (!file) return true;
    if (file.size > 25 * 1024 * 1024) { toast('Files must be 25 MB or smaller'); return true; }
    const safe = file.name.replace(/[^\w.\-]+/g, '_').slice(-120), path = `${ME.user.id}/${d.case_id || 'general'}/${Date.now()}-${safe}`;
    st.textContent = 'Uploading…';
    const up = await sb.storage.from('case-files').upload(path, file, {contentType: file.type || 'application/octet-stream', upsert: false});
    if (up.error) { st.textContent = ''; toast(errMsg(up.error)); return true; }
    try { await store.add('documents', {name: file.name, storage_path: path, size_bytes: file.size, mime: file.type, case_id: d.case_id || null, doc_date: d.doc_date || null, notes: d.notes || null}); }
    catch (er) { await sb.storage.from('case-files').remove([path]); toast(errMsg(er)); return true; }
    toast('Uploaded'); route(); return true;
  }
  return false;
}
