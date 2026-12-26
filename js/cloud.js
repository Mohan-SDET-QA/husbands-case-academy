/* Accounts, data store and progress sync. Loaded before app.js.
   Works in two modes:
   - guest: no Supabase config, or not signed in. Progress and the case tracker live in this browser.
   - cloud: signed in to Supabase. Progress syncs; tracker data and files live in the user's private rows. */

const CFG = window.APP_CONFIG || {};
const CLOUD_ON = !!(CFG.supabaseUrl && CFG.supabaseAnonKey && window.supabase);
const sb = CLOUD_ON ? window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, {
  auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
}) : null;

const ME = { user: null, profile: null, ready: !CLOUD_ON };
const REVIEWS = {};               // lesson_key -> latest review with reviewer profile
const isStaff = (...roles) => !!ME.profile && !ME.profile.banned && roles.includes(ME.profile.role);

/* ---------- small helpers shared by tracker.js and community.js ---------- */
const hx = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hxText = s => hx(s).replace(/\n/g, '<br>');
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const fmtDate = s => s ? new Date(s.length === 10 ? s + 'T00:00:00' : s).toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'}) : '';
const fmtWhen = s => { const d = new Date(s), m = Math.round((Date.now() - d) / 6e4); return m < 1 ? 'just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' h ago' : fmtDate(s); };
const money = n => '₹' + Number(n || 0).toLocaleString('en-IN', {maximumFractionDigits: 2});
const daysFrom = s => Math.round((new Date(s + 'T00:00:00') - new Date(today() + 'T00:00:00')) / 864e5);
const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));
const errMsg = e => (e && (e.message || e.error_description)) || String(e);
const formData = f => Object.fromEntries([...new FormData(f).entries()].map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v]));
const notConfigured = () => `<div class="note"><b>Accounts are not switched on for this copy of the site</b><p>The site owner needs to connect a Supabase project (see <code>docs/SETUP.md</code>). Until then, your progress and case tracker are saved only in this browser.</p></div>`;

/* ---------- data store: same API for guest (localStorage) and cloud (Supabase) ---------- */
const TKEY = 'pip-tracker-v1';
const TABLES = ['cases', 'case_events', 'payments', 'visits', 'documents'];
const local = {
  read() { try { return JSON.parse(localStorage.getItem(TKEY) || '{}'); } catch (e) { return {}; } },
  write(d) { localStorage.setItem(TKEY, JSON.stringify(d)); },
  count() { const d = this.read(); return TABLES.reduce((a, t) => a + (d[t] || []).length, 0); }
};
const store = {
  get cloud() { return !!ME.user; },
  async list(t) {
    if (this.cloud) { const { data, error } = await sb.from(t).select('*').order('created_at', {ascending: false}); if (error) throw error; return data; }
    return (local.read()[t] || []).slice().sort((a, b) => (b.created_at || '').localeCompare(a.created_at || ''));
  },
  async add(t, row) {
    if (this.cloud) { const { data, error } = await sb.from(t).insert(row).select().single(); if (error) throw error; return data; }
    const d = local.read(), r = {id: uuid(), created_at: new Date().toISOString(), ...row};
    (d[t] = d[t] || []).push(r); local.write(d); return r;
  },
  async update(t, id, row) {
    if (this.cloud) { const { data, error } = await sb.from(t).update(row).eq('id', id).select().single(); if (error) throw error; return data; }
    const d = local.read(), r = (d[t] || []).find(x => x.id === id); if (r) Object.assign(r, row); local.write(d); return r;
  },
  async remove(t, id) {
    if (this.cloud) {
      if (t === 'cases') { // deleting a case deletes its files too
        const { data } = await sb.from('documents').select('storage_path').eq('case_id', id);
        if (data && data.length) await sb.storage.from('case-files').remove(data.map(x => x.storage_path));
      }
      const { error } = await sb.from(t).delete().eq('id', id); if (error) throw error; return;
    }
    const d = local.read(); d[t] = (d[t] || []).filter(x => x.id !== id);
    if (t === 'cases') ['case_events'].forEach(k => d[k] = (d[k] || []).filter(x => x.case_id !== id));
    local.write(d);
  }
};

/* Move guest tracker data on this device into the signed-in account. */
async function importLocalTracker() {
  const d = local.read(), clean = r => { const x = {...r}; delete x.user_id; return x; };
  for (const t of ['cases', 'case_events', 'payments', 'visits']) {
    const rows = (d[t] || []).map(clean);
    if (rows.length) { const { error } = await sb.from(t).insert(rows); if (error) throw error; }
  }
  localStorage.removeItem(TKEY);
}

/* ---------- auth ---------- */
async function signInEmail(email) {
  const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } });
  if (error) throw error;
}
async function signInGoogle() {
  const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } });
  if (error) throw error;
}
async function signOut() {
  await sb.auth.signOut();
  // Progress is safe in the account; clear this device so the next person on it starts clean.
  try { localStorage.removeItem('pip-academy-v1'); } catch (e) {}
  location.hash = '#home'; location.reload();
}
async function loadProfile() {
  if (!ME.user) { ME.profile = null; return; }
  const { data } = await sb.from('profiles').select('*').eq('id', ME.user.id).single();
  ME.profile = data || null;
}

/* ---------- progress sync ---------- */
function mergeProgress(a, b) {
  const out = {...a, ...b};
  out.done = [...new Set([...(a.done || []), ...(b.done || [])])];
  out.quiz = {...(b.quiz || {})}; for (const [k, v] of Object.entries(a.quiz || {})) out.quiz[k] = Math.max(v, out.quiz[k] ?? -1);
  out.ck = {...(b.ck || {})}; for (const [k, v] of Object.entries(a.ck || {})) out.ck[k] = v || !!out.ck[k];
  out.act = a.act || b.act || 'All'; out.last = a.last || b.last || '';
  return out;
}
let syncTimer = null, syncState = 'local';
function pushProgress() {
  if (!ME.user || typeof S === 'undefined') return;
  clearTimeout(syncTimer);
  syncState = 'saving';
  syncTimer = setTimeout(async () => {
    const { error } = await sb.from('progress').upsert({ user_id: ME.user.id, data: S, updated_at: new Date().toISOString() });
    syncState = error ? 'error' : 'synced';
    drawAccountChip();
  }, 1200);
}
async function pullProgress() {
  const { data, error } = await sb.from('progress').select('data').eq('user_id', ME.user.id).maybeSingle();
  if (error) { syncState = 'error'; return; }
  Object.assign(S, mergeProgress(S, (data && data.data) || {}));
  try { localStorage.setItem('pip-academy-v1', JSON.stringify(S)); } catch (e) {}
  pushProgress();
}

/* ---------- lesson reviews (public) ---------- */
async function loadReviews() {
  if (!CLOUD_ON) return;
  const { data } = await sb.from('lesson_reviews').select('lesson_key, verdict, note, reviewed_at, reviewer:profiles(display_name, reviewer_name, reviewer_title)').order('reviewed_at', {ascending: false});
  for (const k in REVIEWS) delete REVIEWS[k];
  (data || []).forEach(r => { if (!REVIEWS[r.lesson_key]) REVIEWS[r.lesson_key] = r; });
}
function reviewBadge(key) {
  const r = REVIEWS[key];
  if (!r || r.verdict !== 'approved') return '';
  const who = r.reviewer ? hx(r.reviewer.reviewer_name || r.reviewer.display_name) + (r.reviewer.reviewer_title ? ', ' + hx(r.reviewer.reviewer_title) : '') : 'a volunteer reviewer';
  return `<div class="rev"><span class="tick">✓</span><span>Reviewed by <b>${who}</b> on ${fmtDate(r.reviewed_at)}${r.note ? ' · ' + hx(r.note) : ''}</span></div>`;
}

/* ---------- account chip in the top bar ---------- */
function drawAccountChip() {
  const el = document.getElementById('acct'); if (!el) return;
  if (!CLOUD_ON) { el.textContent = 'Guest mode'; el.title = 'Accounts are not configured; data stays in this browser'; return; }
  if (!ME.user) { el.textContent = 'Sign in'; el.title = 'Sign in to save your progress and case tracker'; return; }
  const name = ME.profile ? ME.profile.display_name : 'Account';
  el.innerHTML = `<span class="av">${hx(name[0] || '?').toUpperCase()}</span><span class="nm">${hx(name)}</span>` +
    `<span class="sy ${syncState}" title="Progress ${syncState}"></span>`;
}

/* ---------- start-up ---------- */
async function bootCloud(onChange) {
  if (!CLOUD_ON) { drawAccountChip(); return; }
  loadReviews().then(onChange);
  sb.auth.onAuthStateChange((event, session) => {
    const had = ME.user && ME.user.id, now = session ? session.user : null;
    ME.user = now;
    // Supabase calls this synchronously during start-up; do the async work outside the callback.
    setTimeout(async () => {
      if (now && had !== now.id) { await loadProfile(); await pullProgress(); }
      if (!now) ME.profile = null;
      ME.ready = true;
      if (/[?&]code=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
      drawAccountChip(); onChange();
    }, 0);
  });
}
