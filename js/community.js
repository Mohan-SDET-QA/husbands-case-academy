/* Community: forum, lesson feedback, reviewer badges, moderation and admin.
   All user-written text is escaped with hx()/hxText() before it is put into the page. */

const CATS = [
  ['start', 'Just starting out', 'A notice has arrived and you do not know where to begin.'],
  ['maintenance', 'Maintenance and money', 's.144 BNSS, s.24 HMA, income affidavits, arrears.'],
  ['dv', 'Domestic violence cases', 'DV Act notices, protection and residence orders.'],
  ['criminal', 'Police, 498A and bail', 'Complaints, s.35 notices, anticipatory bail, trials.'],
  ['divorce', 'Divorce, RCR and settlement', 'Contested and mutual consent divorce, MoUs, mediation.'],
  ['custody', 'Children and visitation', 'Custody, visitation orders, relocation.'],
  ['procedure', 'Court procedure and drafting', 'Filing, evidence, cross-examination, appeals.'],
  ['wellbeing', 'Staying steady', 'Stress, work, family. Be kind here.'],
  ['course', 'About this course', 'Suggestions, corrections and ideas for the academy.']
];
const catTitle = id => (CATS.find(c => c[0] === id) || [, id])[1];
const author = a => a ? `<span class="who">${hx(a.display_name)}${a.role !== 'member' ? ` <span class="role ${a.role}">${a.role}${a.reviewer_title ? ' · ' + hx(a.reviewer_title) : ''}</span>` : ''}</span>` : '<span class="who gone">deleted member</span>';
const AUTH_SEL = 'author:profiles(display_name, role, reviewer_title)';

const needCloud = (title) => `<div class="page narrow"><div class="crumb"><a href="#home">Dashboard</a></div><h1>${title}</h1>${CLOUD_ON ? `<div class="note"><b>Members only</b><p>The community is open to signed-in members, to protect the privacy of people who post. <a class="btn pri" href="#account">Sign in or join</a></p></div>` : notConfigured()}</div>`;
const forumHead = (crumb) => `<div class="page narrow"><div class="crumb"><a href="#home">Dashboard</a> / <a href="#forum">Community</a>${crumb ? ' / ' + crumb : ''}</div>`;
const rulesBox = () => `<div class="warn"><b>Before you post</b><ul><li>Do not name your wife, her family, judges, lawyers or police officers, and do not give case numbers, courts, addresses or dates that identify anyone.</li><li>Do not make allegations about identifiable people. Describe your situation in general terms.</li><li>Answers here are from other members, not legal advice. Check them against the course and the bare Act.</li></ul><p>Read the <a href="#guidelines">community guidelines</a>.</p></div>`;

async function vForum(h) {
  if (!CLOUD_ON || !ME.user) return needCloud('Community');
  if (ME.profile && ME.profile.banned) return `${forumHead()}<div class="warn"><b>Your posting access is suspended</b><p>Contact the site owner if you think this is a mistake.</p></div></div>`;
  const p = h.split('/');
  if (p[1] === 't' && p[2]) return vThread(p[2]);
  if (p[1] === 'new') return vNewThread(p[2] || 'start');
  const cat = p[1] === 'c' ? p[2] : null;
  let q = sb.from('threads').select(`id, category, title, post_count, last_post_at, created_at, locked, hidden, ${AUTH_SEL}`).order('last_post_at', {ascending: false}).limit(50);
  if (cat) q = q.eq('category', cat);
  const { data, error } = await q;
  if (error) return `${forumHead()}<p>${hx(errMsg(error))}</p></div>`;
  return `${forumHead(cat ? hx(catTitle(cat)) : '')}
  <h1>${cat ? hx(catTitle(cat)) : 'Community'}</h1>
  <p class="lead">${cat ? hx((CATS.find(c => c[0] === cat) || [])[2] || '') : 'Ask questions, share what worked, and help the next person. Members post under a pseudonym; keep it that way.'}</p>
  <div class="filter">${[['', 'All']].concat(CATS.map(c => [c[0], c[1]])).map(([id, t]) => `<a href="#forum${id ? '/c/' + id : ''}" class="${(cat || '') === id ? 'on' : ''}">${hx(t)}</a>`).join('')}</div>
  <p><a class="btn pri" href="#forum/new/${cat || 'start'}">Start a discussion</a></p>
  ${data.length ? `<ul class="threads">${data.map(t => `<li><a href="#forum/t/${t.id}"><b>${hx(t.title)}</b>${t.hidden ? ' <span class="tag">hidden</span>' : ''}${t.locked ? ' <span class="tag">locked</span>' : ''}<small>${hx(catTitle(t.category))} · ${author(t.author)} · ${t.post_count} repl${t.post_count === 1 ? 'y' : 'ies'} · ${fmtWhen(t.last_post_at)}</small></a></li>`).join('')}</ul>`
    : '<p class="sub">No discussions here yet. Start the first one.</p>'}</div>`;
}

async function vThread(id) {
  const [{ data: t, error }, { data: posts }] = await Promise.all([
    sb.from('threads').select(`*, ${AUTH_SEL}`).eq('id', id).maybeSingle(),
    sb.from('posts').select(`*, ${AUTH_SEL}`).eq('thread_id', id).order('created_at')
  ]);
  if (error || !t) return `${forumHead()}<h1>Discussion not found</h1><p>It may have been removed.</p></div>`;
  const mod = isStaff('moderator', 'admin'), mine = x => x.author_id === ME.user.id;
  const tools = (kind, x) => `<span class="act">${mine(x) || mod ? `<button class="lk" data-fdel="${kind}" data-id="${x.id}">Delete</button>` : ''}${!mine(x) ? `<button class="lk" data-report="${kind}" data-id="${x.id}">Report</button>` : ''}${mod ? `<button class="lk" data-mod="${kind}" data-id="${x.id}" data-hide="${x.hidden ? 0 : 1}">${x.hidden ? 'Unhide' : 'Hide'}</button>` : ''}${mod && kind === 'thread' ? `<button class="lk" data-lock="${x.id}" data-v="${x.locked ? 0 : 1}">${x.locked ? 'Unlock' : 'Lock'}</button>` : ''}</span>`;
  return `${forumHead(`<a href="#forum/c/${t.category}">${hx(catTitle(t.category))}</a>`)}
  <h1>${hx(t.title)}</h1>
  ${t.hidden ? '<div class="warn"><b>Hidden by a moderator</b><p>Only you and moderators can see this.</p></div>' : ''}
  <article class="post op"><header>${author(t.author)} · ${fmtWhen(t.created_at)}${tools('thread', t)}</header><div class="txt">${hxText(t.body)}</div></article>
  ${(posts || []).map(p => `<article class="post ${p.hidden ? 'hid' : ''}"><header>${author(p.author)} · ${fmtWhen(p.created_at)}${p.hidden ? ' · <span class="tag">hidden</span>' : ''}${tools('post', p)}</header><div class="txt">${hxText(p.body)}</div></article>`).join('')}
  ${t.locked ? '<p class="sub">This discussion is locked.</p>' : `<form id="replyf" class="panel" data-thread="${t.id}"><h3>Reply</h3>
    <div class="field wide"><label for="rb">Your reply</label><textarea id="rb" name="body" rows="5" required minlength="2" maxlength="10000"></textarea></div>
    <label class="ckf"><input type="checkbox" required> My reply does not identify anyone or make allegations about identifiable people.</label>
    <div class="lnav"><button class="btn pri" type="submit">Post reply</button></div></form>`}
  <p class="disc">Members' posts are their own views, not legal advice and not checked by the academy.</p></div>`;
}

function vNewThread(cat) {
  return `${forumHead('New discussion')}<h1>Start a discussion</h1>${rulesBox()}
  <form id="threadf" class="panel"><div class="grid">
    <div class="field"><label for="tc">Topic</label><select id="tc" name="category">${CATS.map(c => `<option value="${c[0]}" ${c[0] === cat ? 'selected' : ''}>${hx(c[1])}</option>`).join('')}</select></div>
    <div class="field wide"><label for="tt">Title</label><input id="tt" name="title" required minlength="5" maxlength="160" placeholder="e.g. How do I prove she is working when she says she is not?"></div>
    <div class="field wide"><label for="tb">Details</label><textarea id="tb" name="body" rows="8" required minlength="10" maxlength="10000" placeholder="Describe the situation in general terms: the stage of the case and what you have tried."></textarea></div>
  </div><label class="ckf"><input type="checkbox" required> I have not included names, case numbers or other details that identify anyone.</label>
  <div class="lnav"><button class="btn pri" type="submit">Post</button></div></form></div>`;
}

/* ---------- lesson feedback ---------- */
function vFeedback(key) {
  const f = findL(key), title = f && f.l ? f.l.t : key;
  if (!CLOUD_ON || !ME.user) return needCloud('Suggest a correction');
  return `<div class="page narrow"><div class="crumb"><a href="#home">Dashboard</a> / <a href="#m/${hx(key)}">${hx(title)}</a></div>
  <h1>Suggest a correction</h1><p class="lead">Spotted something wrong, outdated or unclear in <b>${hx(title)}</b>? Volunteer reviewers, including practising advocates, check every suggestion before the course changes.</p>
  <form id="fbf" class="panel" data-key="${hx(key)}"><div class="grid">
    <div class="field"><label for="fk">What kind of problem?</label><select id="fk" name="kind"><option value="error">Legal error</option><option value="outdated">Out of date</option><option value="unclear">Unclear or confusing</option><option value="suggestion">Suggestion</option></select></div>
    <div class="field wide"><label for="fm">What is the problem? *</label><textarea id="fm" name="message" rows="4" required minlength="5" maxlength="5000" placeholder="Quote the sentence and explain what is wrong."></textarea></div>
    <div class="field wide"><label for="fs">Suggested wording (optional)</label><textarea id="fs" name="suggested_text" rows="4" maxlength="10000"></textarea></div>
    <div class="field wide"><label for="fsrc">Source (optional)</label><input id="fsrc" name="source" maxlength="1000" placeholder="Section of the Act, judgment name and citation, or a link"></div>
  </div><div class="lnav"><button class="btn pri" type="submit">Send</button></div></form></div>`;
}

/* ---------- review queue (reviewers, moderators, admins) ---------- */
async function vReview() {
  if (!isStaff('reviewer', 'moderator', 'admin')) return needCloud('Review queue');
  const { data: fb } = await sb.from('feedback').select('*').order('created_at', {ascending: false}).limit(200);
  const open = (fb || []).filter(x => x.status === 'open'), rest = (fb || []).filter(x => x.status !== 'open');
  const item = x => { const f = findL(x.lesson_key); return `<li class="panel fb"><div><b><a href="#m/${hx(x.lesson_key)}">${hx(f && f.l ? f.l.t : x.lesson_key)}</a></b> <span class="tag">${hx(x.kind)}</span> <span class="tag">${hx(x.status)}</span> <small>${fmtWhen(x.created_at)}</small></div>
    <p>${hxText(x.message)}</p>${x.suggested_text ? `<p class="sub"><b>Suggested:</b> ${hxText(x.suggested_text)}</p>` : ''}${x.source ? `<p class="sub"><b>Source:</b> ${hx(x.source)}</p>` : ''}
    <form class="fbtri" data-id="${x.id}"><div class="grid"><div class="field"><label>Status</label><select name="status">${['open', 'accepted', 'rejected', 'done'].map(s => `<option ${s === x.status ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
    <div class="field wide"><label>Note to the member</label><input name="reviewer_note" value="${hx(x.reviewer_note || '')}" maxlength="2000"></div></div><button class="btn" type="submit">Update</button></form></li>`; };
  return `<div class="page narrow"><div class="crumb"><a href="#home">Dashboard</a> / Review queue</div><h1>Review queue</h1>
  <p class="lead">Corrections suggested by members. Accept, reject, or mark done once the course text is changed in the repository.${isStaff('reviewer') ? ' To certify a lesson, open it and use the reviewer panel at the bottom.' : ''}</p>
  <h2>Open (${open.length})</h2>${open.length ? `<ul class="fbl">${open.map(item).join('')}</ul>` : '<p class="sub">Nothing waiting.</p>'}
  <h2>Handled</h2>${rest.length ? `<ul class="fbl">${rest.map(item).join('')}</ul>` : '<p class="sub">None yet.</p>'}</div>`;
}
const reviewerPanel = key => isStaff('reviewer') ? `<form id="revf" class="panel" data-key="${key}"><h3>Reviewer: certify this lesson</h3>
  <p class="sub">Your name and title will appear on this lesson. Certify only what you have checked against the current law.</p>
  <div class="grid"><div class="field"><label>Verdict</label><select name="verdict"><option value="approved">Approved</option><option value="changes needed">Changes needed</option></select></div>
  <div class="field wide"><label>Note (shown publicly if approved)</label><input name="note" maxlength="2000" placeholder="e.g. Checked against BNSS and HMA as of this date"></div></div>
  <button class="btn pri" type="submit">Save review</button></form>` : '';

/* ---------- admin ---------- */
async function vAdmin() {
  if (!isStaff('admin', 'moderator')) return needCloud('Admin');
  const admin = isStaff('admin');
  const [{ data: apps }, { data: reps }, { data: staff }] = await Promise.all([
    admin ? sb.from('reviewer_applications').select('*').order('created_at', {ascending: false}) : {data: []},
    sb.from('reports').select('*, thread:threads(id, title), post:posts(id, thread_id, body)').eq('resolved', false).order('created_at', {ascending: false}),
    sb.from('profiles').select('id, display_name, role, reviewer_title, banned').neq('role', 'member').order('role')
  ]);
  return `<div class="page narrow"><div class="crumb"><a href="#home">Dashboard</a> / Admin</div><h1>${admin ? 'Admin' : 'Moderation'}</h1>
  <h2>Reports (${(reps || []).length})</h2>
  ${(reps || []).length ? `<ul class="fbl">${reps.map(r => { const tid = r.thread ? r.thread.id : r.post && r.post.thread_id; return `<li class="panel"><p><b>${r.thread ? 'Thread: ' + hx(r.thread.title) : 'Reply: ' + hx((r.post && r.post.body || '').slice(0, 140))}</b></p><p>${hxText(r.reason)}</p><p><a class="btn" href="#forum/t/${tid}">Open</a> <button class="btn" data-resolve="${r.id}">Mark resolved</button></p></li>`; }).join('')}</ul>` : '<p class="sub">No open reports.</p>'}
  ${admin ? `<h2>Reviewer applications</h2>
  ${(apps || []).length ? `<ul class="fbl">${apps.map(a => `<li class="panel"><p><b>${hx(a.full_name)}</b> <span class="tag">${a.status}</span></p><p class="sub">Enrolment ${hx(a.enrolment_no)}, ${hx(a.bar_council)}${a.practice_years != null ? ' · ' + a.practice_years + ' years' : ''}</p>${a.message ? `<p>${hxText(a.message)}</p>` : ''}
    <p class="sub">Verify the enrolment with the State Bar Council before approving.</p>${a.status === 'pending' ? `<p><button class="btn pri" data-approve="${a.user_id}" data-title="${hx('Advocate, ' + a.bar_council)}" data-name="${hx(a.full_name)}">Approve as reviewer</button> <button class="btn" data-reject="${a.user_id}">Reject</button></p>` : ''}</li>`).join('')}</ul>` : '<p class="sub">None.</p>'}
  <h2>Team</h2><ul class="fbl">${(staff || []).map(p => `<li class="panel"><b>${hx(p.display_name)}</b> <span class="role ${p.role}">${p.role}</span> ${p.reviewer_title ? '<small>' + hx(p.reviewer_title) + '</small>' : ''}
    <form class="rolef" data-id="${p.id}"><select name="role">${['member', 'reviewer', 'moderator', 'admin'].map(r => `<option ${r === p.role ? 'selected' : ''}>${r}</option>`).join('')}</select> <button class="btn" type="submit">Change role</button></form></li>`).join('')}</ul>
  <form class="panel" id="findf"><h3>Give a member a role</h3><div class="grid"><div class="field"><label>Display name</label><input name="name" required></div><div class="field"><label>Role</label><select name="role"><option>moderator</option><option>reviewer</option><option>admin</option></select></div></div><button class="btn" type="submit">Assign</button></form>` : ''}
  </div>`;
}

/* ---------- events ---------- */
async function communityClick(e) {
  const t = e.target, run = async (p, ok) => { const { error } = await p; if (error) toast(errMsg(error)); else { if (ok) toast(ok); route(); } };
  const fd = t.closest('[data-fdel]');
  if (fd) { if (!confirm('Delete this permanently?')) return true; const kind = fd.dataset.fdel; const { error } = await sb.from(kind === 'thread' ? 'threads' : 'posts').delete().eq('id', fd.dataset.id); if (error) toast(errMsg(error)); else if (kind === 'thread') location.hash = '#forum'; else route(); return true; }
  const rp = t.closest('[data-report]');
  if (rp) { const reason = prompt('What is the problem with this? (for example: identifies someone, abusive, spam, dangerous advice)'); if (!reason || reason.trim().length < 3) return true; const row = {reason: reason.trim()}; row[rp.dataset.report === 'thread' ? 'thread_id' : 'post_id'] = rp.dataset.id; await run(sb.from('reports').insert(row), 'Reported to moderators. Thank you.'); return true; }
  const md = t.closest('[data-mod]');
  if (md) { await run(sb.rpc('moderate', {kind: md.dataset.mod, target: md.dataset.id, set_hidden: md.dataset.hide === '1'}), 'Updated'); return true; }
  const lk = t.closest('[data-lock]');
  if (lk) { await run(sb.rpc('moderate', {kind: 'thread', target: lk.dataset.lock, set_locked: lk.dataset.v === '1'}), 'Updated'); return true; }
  const rs = t.closest('[data-resolve]');
  if (rs) { await run(sb.from('reports').update({resolved: true}).eq('id', rs.dataset.resolve), 'Resolved'); return true; }
  const ap = t.closest('[data-approve]');
  if (ap) { const r1 = await sb.rpc('set_user_role', {target: ap.dataset.approve, new_role: 'reviewer', title: ap.dataset.title, real_name: ap.dataset.name}); if (r1.error) { toast(errMsg(r1.error)); return true; } await run(sb.from('reviewer_applications').update({status: 'approved'}).eq('user_id', ap.dataset.approve), 'Approved'); return true; }
  const rj = t.closest('[data-reject]');
  if (rj) { await run(sb.from('reviewer_applications').update({status: 'rejected'}).eq('user_id', rj.dataset.reject), 'Rejected'); return true; }
  return false;
}
async function communitySubmit(e) {
  const f = e.target, d = () => formData(f), go = async (p, ok, after) => { e.preventDefault(); const { data, error } = await p; if (error) { toast(errMsg(error)); return true; } toast(ok); after ? after(data) : route(); return true; };
  if (f.id === 'threadf') return go(sb.from('threads').insert(d()).select('id').single(), 'Posted', x => location.hash = '#forum/t/' + x.id);
  if (f.id === 'replyf') return go(sb.from('posts').insert({thread_id: f.dataset.thread, body: d().body}), 'Reply posted');
  if (f.id === 'fbf') { const v = d(); return go(sb.from('feedback').insert({lesson_key: f.dataset.key, kind: v.kind, message: v.message, suggested_text: v.suggested_text || null, source: v.source || null}), 'Thank you. A reviewer will look at it.', () => location.hash = '#m/' + f.dataset.key); }
  if (f.classList.contains('fbtri')) { const v = d(); return go(sb.from('feedback').update({status: v.status, reviewer_note: v.reviewer_note || null}).eq('id', f.dataset.id), 'Updated'); }
  if (f.id === 'revf') { const v = d(); return go(sb.from('lesson_reviews').insert({lesson_key: f.dataset.key, verdict: v.verdict, note: v.note || null}), 'Review saved', async () => { await loadReviews(); route(); }); }
  if (f.classList.contains('rolef')) return go(sb.rpc('set_user_role', {target: f.dataset.id, new_role: d().role}), 'Role changed');
  if (f.id === 'findf') {
    e.preventDefault(); const v = d();
    const { data } = await sb.from('profiles').select('id').eq('display_name', v.name);
    if (!data || data.length !== 1) { toast(data && data.length ? 'More than one member has that name' : 'No member with that display name'); return true; }
    return go(sb.rpc('set_user_role', {target: data[0].id, new_role: v.role}), 'Role assigned');
  }
  return false;
}
