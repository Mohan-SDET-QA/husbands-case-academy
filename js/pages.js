/* Account page and public pages: privacy notice, community guidelines, about / contribute. */

async function vAccount() {
  const crumb = `<div class="crumb"><a href="#home">Dashboard</a> / Account</div>`;
  if (!CLOUD_ON) return `<div class="page narrow">${crumb}<h1>Account</h1>${notConfigured()}</div>`;
  if (!ME.ready) return `<div class="page narrow">${crumb}<p>Loading…</p></div>`;
  if (!ME.user) return `<div class="page narrow">${crumb}<h1>Sign in or join</h1>
  <p class="lead">An account saves your course progress and your case tracker privately, so you can use them on any device, upload documents, and join the community. It is free.</p>
  <form id="signinf" class="panel"><div class="field wide"><label for="em">Email address</label><input id="em" name="email" type="email" required autocomplete="email" placeholder="you@example.com"></div>
  <p class="sub">We email you a sign-in link. No password to remember. Use an email address your wife and her family cannot access.</p>
  <div class="lnav"><button class="btn pri" type="submit">Email me a sign-in link</button>${CFG.googleSignIn ? '<button class="btn" type="button" data-google>Continue with Google</button>' : ''}</div></form>
  <div class="note"><b>Your privacy</b><p>Your case data and files are visible only to you. In the community you appear under a pseudonym that you choose. Read the <a href="#privacy">privacy notice</a>.</p></div></div>`;
  await loadProfile(); drawAccountChip(); // pick up role changes made by an admin since sign-in
  const p = ME.profile || {}, [{ data: fb }, { data: app }] = await Promise.all([
    sb.from('feedback').select('*').eq('user_id', ME.user.id).order('created_at', {ascending: false}),
    sb.from('reviewer_applications').select('*').eq('user_id', ME.user.id).maybeSingle()
  ]);
  return `<div class="page narrow">${crumb}<h1>Your account</h1>
  <div class="panel kv"><div><span>Signed in as</span><b>${hx(ME.user.email || '')}</b></div><div><span>Role</span><b>${hx(p.role || 'member')}</b></div><div><span>Course progress</span><b>${pct()}% · ${syncState === 'synced' ? 'synced' : syncState === 'error' ? 'sync failed, will retry' : 'saving'}</b></div>
  <div class="lnav"><button class="btn" data-signout>Sign out</button></div></div>
  <form id="namef" class="panel"><h3>Community name</h3><p class="sub">Shown on your posts. Do not use your real name.</p>
  <div class="field"><label for="dn">Display name</label><input id="dn" name="display_name" value="${hx(p.display_name || '')}" required minlength="3" maxlength="40"></div>
  <button class="btn pri" type="submit">Save</button></form>
  <h2>Your suggestions</h2>${fb && fb.length ? `<ul class="fbl">${fb.map(x => `<li class="panel"><b><a href="#m/${hx(x.lesson_key)}">${hx((findL(x.lesson_key) || {}).l?.t || x.lesson_key)}</a></b> <span class="tag">${x.status}</span><p>${hxText(x.message)}</p>${x.reviewer_note ? `<p class="sub"><b>Reviewer:</b> ${hx(x.reviewer_note)}</p>` : ''}</li>`).join('')}</ul>` : '<p class="sub">None yet. Use "Suggest a correction" at the bottom of any lesson.</p>'}
  <h2>Are you a practising advocate?</h2>
  ${app ? `<p>Your application to become a reviewer is <b>${hx(app.status)}</b>.</p>` : p.role === 'reviewer' ? '<p>You are a reviewer. Thank you.</p>' : `<form id="applyf" class="panel"><p class="sub">Reviewers check lessons against the current law. <b>Your full name and Bar Council will be shown publicly on every lesson you certify.</b> Your community posts stay under your display name. The site owner verifies your enrolment before approving.</p><div class="grid">
    <div class="field"><label>Full name</label><input name="full_name" required minlength="3" maxlength="120"></div>
    <div class="field"><label>Enrolment number</label><input name="enrolment_no" required minlength="3" maxlength="60"></div>
    <div class="field"><label>State Bar Council</label><input name="bar_council" required minlength="3" maxlength="120"></div>
    <div class="field"><label>Years of practice</label><input name="practice_years" type="number" min="0" max="70"></div>
    <div class="field wide"><label>Areas of practice and anything else</label><textarea name="message" rows="3" maxlength="3000"></textarea></div></div>
    <button class="btn pri" type="submit">Apply</button></form>`}
  <h2>Your data</h2>
  <div class="panel"><p>Download everything you have stored: profile, progress, cases, dates, payments, visits and the list of documents.</p><button class="btn" data-export>Download my data (JSON)</button></div>
  <div class="panel danger"><h3>Delete my account</h3><p>Permanently deletes your account, progress, case tracker and every uploaded file. Your forum posts stay, shown as "deleted member", unless you tick the box below.</p>
  <label class="ckf"><input type="checkbox" id="delposts"> Also delete everything I posted in the community</label>
  <div class="field"><label for="delc">Type DELETE to confirm</label><input id="delc" autocomplete="off"></div><button class="btn" data-delacct>Delete my account permanently</button></div></div>`;
}

async function exportData() {
  const out = {exported_at: new Date().toISOString(), email: ME.user.email, profile: ME.profile};
  for (const t of ['progress', ...TABLES, 'feedback']) { const { data } = await sb.from(t).select('*'); out[t] = t === 'feedback' ? (data || []).filter(x => x.user_id === ME.user.id) : data; }
  const [{ data: th }, { data: po }] = await Promise.all([sb.from('threads').select('*').eq('author_id', ME.user.id), sb.from('posts').select('*').eq('author_id', ME.user.id)]);
  out.threads = th; out.posts = po;
  download('my-case-academy-data-' + today() + '.json', JSON.stringify(out, null, 2), 'application/json');
}
async function deleteAccount() {
  if (document.getElementById('delc').value !== 'DELETE') { toast('Type DELETE to confirm'); return; }
  if (!confirm('This permanently deletes your account and all your data. Continue?')) return;
  const uid = ME.user.id;
  const { data: docs } = await sb.from('documents').select('storage_path');
  if (docs && docs.length) for (let i = 0; i < docs.length; i += 100) { const r = await sb.storage.from('case-files').remove(docs.slice(i, i + 100).map(d => d.storage_path)); if (r.error) { toast('Could not delete files: ' + errMsg(r.error)); return; } }
  if (document.getElementById('delposts').checked) { await sb.from('posts').delete().eq('author_id', uid); await sb.from('threads').delete().eq('author_id', uid); }
  const { error } = await sb.rpc('delete_my_account');
  if (error) { toast(errMsg(error)); return; }
  localStorage.removeItem(TKEY);
  await signOut();
}

async function accountClick(e) {
  const t = e.target;
  if (t.closest('[data-signout]')) { await signOut(); return true; }
  if (t.closest('[data-google]')) { try { await signInGoogle(); } catch (er) { toast(errMsg(er)); } return true; }
  if (t.closest('[data-export]')) { await exportData(); return true; }
  if (t.closest('[data-delacct]')) { await deleteAccount(); return true; }
  return false;
}
async function accountSubmit(e) {
  const f = e.target;
  if (f.id === 'signinf') {
    try { await signInEmail(formData(f).email); f.innerHTML = '<h3>Check your email</h3><p>We have sent you a sign-in link. Open it on this device. It expires in an hour.</p>'; } catch (er) { toast(errMsg(er)); }
    return true;
  }
  if (f.id === 'namef') { const { error } = await sb.from('profiles').update({display_name: formData(f).display_name}).eq('id', ME.user.id); if (error) toast(/check/.test(error.message) ? 'Name must be 3 to 40 characters' : errMsg(error)); else { await loadProfile(); drawAccountChip(); toast('Saved'); route(); } return true; }
  if (f.id === 'applyf') { const v = formData(f); v.practice_years = v.practice_years ? Number(v.practice_years) : null; const { error } = await sb.from('reviewer_applications').insert(v); if (error) toast(errMsg(error)); else { toast('Application sent'); route(); } return true; }
  return false;
}

/* ---------- public pages ---------- */
const contact = () => CFG.contactEmail ? `<a href="mailto:${hx(CFG.contactEmail)}">${hx(CFG.contactEmail)}</a>` : 'the contact address published by the site owner';
function vPrivacy() {
  return `<div class="page narrow"><div class="crumb"><a href="#home">Dashboard</a> / Privacy</div><h1>Privacy notice</h1>
  <p class="lead">This site handles information about family disputes, which can be deeply sensitive. Here is exactly what is stored, who can see it, and how to remove it.</p>
  <h2>Without an account</h2><p>Your course progress and any case tracker entries are stored only in your browser's local storage on this device. Nothing is sent to us. Clearing your browser data deletes them. Anyone using this browser can see them.</p>
  <h2>With an account</h2>
  ${tbl(['What','Who can see it'],[
   ['Your email address','You, and the site administrators through the hosting provider\'s console. Used only to sign you in.'],
   ['Course progress','Only you.'],
   ['Case tracker: cases, dates, payments, visitation log, notes','Only you. The database refuses any other account\'s request.'],
   ['Uploaded documents','Only you. Files are kept in a private storage bucket in a folder only your account can open, and links you open expire after 60 seconds.'],
   ['Display name and community posts','Other signed-in members. Not visible to visitors who are not signed in.'],
   ['Suggestions you send about lessons','You and the volunteer reviewers.'],
   ['Reviewer applications','You and the site administrators.']])}
  <h2>Where it is stored</h2><p>Accounts, data and files are stored with Supabase, a hosting provider, in the region chosen by the site owner. Data is encrypted in transit and at rest by the provider. Site administrators can technically access stored data through the provider; they must not do so except to keep the service running or when required by law.</p>
  <h2>What we do not do</h2><ul><li>No advertising, tracking pixels or analytics cookies.</li><li>No sale or sharing of your data.</li><li>No access to your data by other members, reviewers or moderators.</li></ul>
  <h2>Your rights</h2><p>You can download all your data and delete your account at any time from the <a href="#account">account page</a>. Deletion removes your account, progress, tracker entries and files permanently. For any other request, write to ${contact()}.</p>
  <h2>Keep yourself safe</h2><ul><li>Use an email address your spouse and her family cannot access, and sign out on shared devices.</li><li>Upload only material you are lawfully entitled to hold.</li><li>Court papers may contain other people's personal data; store them only for your own case.</li></ul>
  <p class="disc">Site owners: have this notice reviewed against India's Digital Personal Data Protection Act, 2023 and its rules before launch, and add your name, address and grievance officer details.</p></div>`;
}
function vGuidelines() {
  return `<div class="page narrow"><div class="crumb"><a href="#home">Dashboard</a> / Community guidelines</div><h1>Community guidelines</h1>
  <p class="lead">The community exists so husbands going through these cases can learn from each other. These rules protect you, the people in your dispute, and the community.</p>
  <h2>1. Never identify anyone</h2><p>No names of your wife, her family, children, judges, lawyers or police officers. No case numbers, court names with dates, addresses, photos, screenshots of messages, or anything else that lets someone work out who is involved. This protects you too: posts can be found and used against you in court.</p>
  <h2>2. No allegations about identifiable people</h2><p>Describe your situation in general terms ("my wife has filed a DV case and claims I am unemployed"), not accusations about named or identifiable people. Defamatory posts will be removed and accounts suspended.</p>
  <h2>3. Respect</h2><p>No abuse, hate, misogyny, threats or encouragement of harassment. Disagree with ideas, not people. Many members are going through the worst period of their lives.</p>
  <h2>4. Lawful conduct only</h2><p>No advice to hide income, disobey court orders, hack phones or accounts, intimidate witnesses, file false cases or evade the police. Posts encouraging this are removed.</p>
  <h2>5. Not legal advice</h2><p>Members share experience. Check anything decisive against the course, the bare Act, your court's rules, or free legal aid. Reviewer badges on lessons apply to the lesson, not to forum posts.</p>
  <h2>6. Help moderators</h2><p>Use <b>Report</b> on any post that breaks these rules. Moderators can hide posts, lock discussions and suspend accounts.</p>
  <div class="note"><b>If you are in crisis</b><p>Call Tele-MANAS on <strong>14416</strong> (free, 24×7) or <strong>112</strong> in an emergency. The forum is not monitored in real time.</p></div></div>`;
}
function vAbout() {
  const repo = CFG.repoUrl ? `<a href="${hx(CFG.repoUrl)}" target="_blank" rel="noopener">${hx(CFG.repoUrl)}</a>` : 'the project repository';
  return `<div class="page narrow"><div class="crumb"><a href="#home">Dashboard</a> / About</div><h1>About and contribute</h1>
  <p class="lead">${hx(CFG.siteName || "Husband's case academy")} is a free, open-source community project. Its content is written in plain language and checked by volunteers, including practising advocates.</p>
  <h2>How you can help</h2><ul>
   <li><b>Spot an error?</b> Use "Suggest a correction" at the bottom of any lesson.</li>
   <li><b>Practising advocate?</b> <a href="#account">Apply to become a reviewer</a>. Reviewers certify lessons and their names appear on them.</li>
   <li><b>Developer or writer?</b> The code and content are on ${repo}. Read CONTRIBUTING.md, open an issue, or send a pull request.</li>
   <li><b>Been through it?</b> Answer questions in the <a href="#forum">community</a>.</li></ul>
  <h2>Principles</h2><ul><li>Accurate, sourced, and honest about uncertainty.</li><li>Lawful conduct only: comply with orders, challenge them properly.</li><li>Privacy first: no tracking, private case data, pseudonymous community.</li><li>Respect for everyone in the dispute, including the other side.</li></ul>
  <p class="disc">General legal information, not legal advice.</p></div>`;
}
