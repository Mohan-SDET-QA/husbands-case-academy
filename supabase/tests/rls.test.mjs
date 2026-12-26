// Run with: cd supabase/tests && npm install && npm test
// Runs supabase/schema.sql in PGlite with stubs for Supabase's auth and storage schemas,
// then checks the row level security rules by acting as different users.
import { PGlite } from '@electric-sql/pglite';
import fs from 'fs';

const schema = fs.readFileSync(process.argv[2], 'utf8');
const db = new PGlite();
const A = '11111111-1111-1111-1111-111111111111', B = '22222222-2222-2222-2222-222222222222',
      ADM = '33333333-3333-3333-3333-333333333333', REV = '44444444-4444-4444-4444-444444444444',
      MOD = '55555555-5555-5555-5555-555555555555';

await db.exec(`
  create role anon nologin; create role authenticated nologin;
  create schema auth; create schema storage;
  create table auth.users (id uuid primary key, email text);
  create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
  create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text, name text, owner uuid);
  alter table storage.objects enable row level security;
  create function storage.foldername(name text) returns text[] language sql immutable as $$ select (string_to_array(name, '/'))[1:array_length(string_to_array(name, '/'), 1) - 1] $$;
  grant usage on schema public, auth, storage to anon, authenticated;
  grant execute on function auth.uid() to anon, authenticated;
  grant all on storage.objects to anon, authenticated;
  alter default privileges in schema public grant all on tables to anon, authenticated;
  alter default privileges in schema public grant all on functions to anon, authenticated;
`);
await db.exec(schema);
await db.exec(schema); // must be re-runnable
for (const [id, e] of [[A, 'a@x'], [B, 'b@x'], [ADM, 'adm@x'], [REV, 'rev@x'], [MOD, 'mod@x']]) await db.query('insert into auth.users values ($1, $2)', [id, e]);
await db.query("update profiles set role = 'admin' where id = $1", [ADM]);

let pass = 0, fail = 0;
async function as(uid, sql, params = []) {
  await db.exec('reset role');
  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [uid || '']);
  await db.exec(uid ? 'set role authenticated' : 'set role anon');
  try { return await db.query(sql, params); } finally { await db.exec('reset role'); }
}
async function ok(name, fn) { try { await fn(); pass++; console.log('  ok   ' + name); } catch (e) { fail++; console.log('  FAIL ' + name + ': ' + e.message); } }
async function denied(name, fn, check) {
  try { const r = await fn(); if (check && check(r)) { pass++; console.log('  ok   ' + name); return; } fail++; console.log('  FAIL ' + name + ': was allowed'); }
  catch (e) { pass++; console.log('  ok   ' + name + ' (' + e.message.slice(0, 60) + ')'); }
}
const rows = r => r.rows.length;

console.log('profiles and roles');
await ok('new user gets a pseudonymous profile', async () => { const r = await as(A, 'select display_name, role from profiles where id = $1', [A]); if (!/^member-/.test(r.rows[0].display_name) || r.rows[0].role !== 'member') throw new Error(JSON.stringify(r.rows)); });
await ok('user can change own display name', () => as(A, "update profiles set display_name = 'Calm Father' where id = $1", [A]));
await denied('user cannot make himself admin', () => as(A, "update profiles set role = 'admin' where id = $1", [A]));
await denied('user cannot unban himself', () => as(A, 'update profiles set banned = false where id = $1', [A]));
await denied('member cannot call set_user_role', () => as(A, "select set_user_role($1, 'admin')", [A]));
await ok('admin can appoint reviewer and moderator', async () => { await as(ADM, "select set_user_role($1, 'reviewer', 'Advocate, Delhi High Court', 'R. Sharma')", [REV]); await as(ADM, "select set_user_role($1, 'moderator')", [MOD]); });
await denied('anon cannot list member profiles', () => as(null, 'select * from profiles where role = $1', ['member']), r => rows(r) === 0);
await ok('anon can see reviewer profile for badges', async () => { const r = await as(null, 'select reviewer_name from profiles where id = $1', [REV]); if (rows(r) !== 1 || r.rows[0].reviewer_name !== 'R. Sharma') throw new Error('not visible'); });
await denied('user cannot set his own reviewer name', () => as(A, "update profiles set reviewer_name = 'Fake Advocate' where id = $1", [A]));

console.log('case tracker isolation');
const caseA = (await as(A, "insert into cases (title, court) values ('Divorce petition', 'Family Court Pune') returning id")).rows[0].id;
await ok('owner sees own case', async () => { if (rows(await as(A, 'select * from cases')) !== 1) throw new Error(); });
await denied('other user cannot see it', () => as(B, 'select * from cases'), r => rows(r) === 0);
await denied('other user cannot update it', () => as(B, "update cases set title = 'x' where id = $1 returning id", [caseA]), r => rows(r) === 0);
await denied('other user cannot delete it', () => as(B, 'delete from cases where id = $1 returning id', [caseA]), r => rows(r) === 0);
await denied('cannot insert a row owned by someone else', () => as(B, 'insert into cases (user_id, title) values ($1, $2)', [A, 'spoof']));
await denied('cannot attach own event to another user\'s case', () => as(B, "insert into case_events (case_id, date, title) values ($1, '2026-01-01', 'x')", [caseA]));
await ok('owner can add hearing, payment, visit, document row', async () => {
  await as(A, "insert into case_events (case_id, kind, date, title) values ($1, 'hearing', '2027-01-10', 'Evidence')", [caseA]);
  await as(A, "insert into payments (case_id, date, amount, mode) values ($1, '2026-12-01', 15000, 'NEFT')", [caseA]);
  await as(A, "insert into visits (date, status) values ('2026-12-06', 'denied')");
  await as(A, "insert into documents (case_id, name, storage_path) values ($1, 'order.pdf', $2)", [caseA, A + '/x/order.pdf']);
});
await denied('other user sees none of them', async () => {
  const n = rows(await as(B, 'select id from case_events')) + rows(await as(B, 'select id from payments')) + rows(await as(B, 'select id from visits')) + rows(await as(B, 'select id from documents'));
  return { n };
}, r => r.n === 0);
await denied('anon sees no case data', () => as(null, 'select * from cases'), r => rows(r) === 0);
await ok('progress is private', async () => {
  await as(A, `insert into progress (data) values ('{"done":["start/how"]}')`);
  if (rows(await as(B, 'select * from progress')) !== 0) throw new Error('leak');
});

console.log('file storage');
await ok('owner can upload into own folder', () => as(A, "insert into storage.objects (bucket_id, name) values ('case-files', $1)", [A + '/c1/order.pdf']));
await denied('cannot upload into someone else\'s folder', () => as(B, "insert into storage.objects (bucket_id, name) values ('case-files', $1)", [A + '/c1/evil.pdf']));
await denied('cannot read someone else\'s files', () => as(B, "select * from storage.objects where bucket_id = 'case-files'"), r => rows(r) === 0);
await denied('cannot delete someone else\'s files', () => as(B, "delete from storage.objects where name = $1 returning id", [A + '/c1/order.pdf']), r => rows(r) === 0);
await ok('bucket is private', async () => { const r = await db.query("select public from storage.buckets where id = 'case-files'"); if (r.rows[0].public) throw new Error('public'); });

console.log('forum');
const th = (await as(A, "insert into threads (category, title, body) values ('maintenance', 'How do I prove her income?', 'She says she is unemployed but...') returning id")).rows[0].id;
await denied('anon cannot read the forum', () => as(null, 'select * from threads'), r => rows(r) === 0);
await ok('members can read and reply', async () => { if (rows(await as(B, 'select * from threads')) !== 1) throw new Error(); await as(B, "insert into posts (thread_id, body) values ($1, 'Summon her employer under Order XVI.')", [th]); });
await ok('reply bumps the post count', async () => { const r = await as(A, 'select post_count from threads where id = $1', [th]); if (r.rows[0].post_count !== 1) throw new Error(r.rows[0].post_count); });
await denied('author cannot unhide or lock own thread directly', () => as(A, 'update threads set locked = true where id = $1', [th]));
await denied('cannot post as someone else', () => as(B, "insert into posts (thread_id, author_id, body) values ($1, $2, 'fake')", [th, A]));
await denied('member cannot moderate', () => as(B, "select moderate('thread', $1, true)", [th]));
await ok('moderator hides thread', () => as(MOD, "select moderate('thread', $1, true)", [th]));
await denied('hidden thread invisible to others', () => as(B, 'select * from threads'), r => rows(r) === 0);
await ok('author still sees own hidden thread', async () => { if (rows(await as(A, 'select * from threads')) !== 1) throw new Error(); });
await denied('cannot reply to hidden thread', () => as(B, "insert into posts (thread_id, body) values ($1, 'still here?')", [th]));
await ok('moderator unhides and locks', () => as(MOD, "select moderate('thread', $1, false, true)", [th]));
await denied('cannot reply to locked thread', () => as(B, "insert into posts (thread_id, body) values ($1, 'locked?')", [th]));
await ok('members can report; only moderators read reports', async () => {
  await as(B, "insert into reports (thread_id, reason) values ($1, 'Names the other side')", [th]);
  if (rows(await as(B, 'select * from reports')) !== 0) throw new Error('member sees reports');
  if (rows(await as(MOD, 'select * from reports')) !== 1) throw new Error('mod cannot see');
});
await ok('banned member cannot post', async () => {
  await as(MOD, 'select set_user_banned($1, true)', [B]);
  let blocked = false; try { await as(B, "insert into threads (category, title, body) values ('start', 'Banned post', 'should fail here')"); } catch { blocked = true; }
  await as(MOD, 'select set_user_banned($1, false)', [B]);
  if (!blocked) throw new Error('banned user posted');
});
await denied('moderator cannot ban admin', () => as(MOD, 'select set_user_banned($1, true)', [ADM]));
await ok('flood control stops the 6th post in 10 minutes', async () => {
  const t2 = (await as(B, "insert into threads (category, title, body) values ('start', 'First thread', 'hello everyone here') returning id")).rows[0].id;
  let stopped = false;
  for (let i = 0; i < 8; i++) { try { await as(B, "insert into posts (thread_id, body) values ($1, 'reply text')", [t2]); } catch (e) { stopped = /too quickly/.test(e.message); break; } }
  const r = await db.query("select (select count(*) from threads where author_id=$1) + (select count(*) from posts where author_id=$1) n", [B]);
  if (!stopped || +r.rows[0].n !== 5) throw new Error('total in window ' + r.rows[0].n);
});

console.log('feedback and reviews');
const fb = (await as(A, "insert into feedback (lesson_key, kind, message) values ('roadmaps/maint', 'error', 'The arrears limit is wrong') returning id")).rows[0].id;
await denied('another member cannot read it', () => as(B, 'select * from feedback'), r => rows(r) === 0);
await denied('submitter cannot mark own feedback accepted', () => as(A, "update feedback set status = 'accepted' where id = $1 returning id", [fb]), r => rows(r) === 0);
await ok('reviewer can read and triage', async () => { if (rows(await as(REV, 'select * from feedback')) !== 1) throw new Error(); await as(REV, "update feedback set status = 'accepted', reviewer_note = 'Fixed in next release' where id = $1", [fb]); });
await denied('member cannot add a lesson review', () => as(A, "insert into lesson_reviews (lesson_key) values ('roadmaps/maint')"));
await ok('reviewer can add a review; anyone can read it', async () => {
  await as(REV, "insert into lesson_reviews (lesson_key, note) values ('roadmaps/maint', 'Checked against Rajnesh v Neha')");
  if (rows(await as(null, 'select * from lesson_reviews')) !== 1) throw new Error();
});
await ok('reviewer application: own and admin only', async () => {
  await as(B, "insert into reviewer_applications (full_name, enrolment_no, bar_council) values ('B Kumar', 'D/123/2010', 'Bar Council of Delhi')");
  if (rows(await as(A, 'select * from reviewer_applications')) !== 0) throw new Error('A sees B application');
  if (rows(await as(ADM, 'select * from reviewer_applications')) !== 1) throw new Error('admin cannot see');
});

console.log('account deletion');
await ok('delete_my_account removes all private data and keeps replies', async () => {
  await as(A, 'select delete_my_account()');
  const left = await db.query('select (select count(*) from cases where user_id=$1) c, (select count(*) from payments where user_id=$1) p, (select count(*) from progress where user_id=$1) g, (select count(*) from profiles where id=$1) f', [A]);
  const v = left.rows[0]; if (+v.c + +v.p + +v.g + +v.f !== 0) throw new Error(JSON.stringify(v));
  const t = await db.query('select author_id from threads where id = $1', [th]); if (t.rows[0].author_id !== null) throw new Error('thread author not cleared');
  const p = await db.query('select count(*) n from posts where thread_id = $1', [th]); if (+p.rows[0].n !== 1) throw new Error('replies lost');
});
await denied('anon cannot call delete_my_account', () => as(null, 'select delete_my_account()'));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
