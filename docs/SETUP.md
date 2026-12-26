# Setting up accounts and publishing the site

The site runs in two modes:

- **Guest mode** (default): no accounts. Progress and the case tracker are saved in the visitor's browser. Nothing else is needed.
- **Community mode**: accounts, synced progress, a private case tracker with document uploads, the discussion forum, lesson feedback and reviewer badges. This needs a free [Supabase](https://supabase.com) project.

Allow about 30 minutes.

## 1. Create the Supabase project

1. Sign up at supabase.com and create a new project.
   - **Region:** choose Mumbai (`ap-south-1`) so data about Indian users stays in India.
   - Save the database password somewhere safe. The app never needs it.
2. In **SQL Editor**, open a new query, paste the whole of [`supabase/schema.sql`](../supabase/schema.sql) and run it. It creates the tables, the security rules and the private `case-files` storage bucket. It is safe to run again after updates.
3. In **Storage**, check that the `case-files` bucket exists and is **not** public.

## 2. Configure sign-in

In **Authentication → URL configuration**:

- **Site URL:** your public address, e.g. `https://case-academy.example.org`
- **Redirect URLs:** add the same address, plus `http://127.0.0.1:8080` and `http://localhost:8080` for local testing.

In **Authentication → Providers**:

- **Email** is on by default. Sign-in uses a one-time email link, so no passwords are stored.
- **Google (optional):** enable it and add a Google OAuth client ID and secret. Then set `googleSignIn: true` in `js/config.js`.

In **Authentication → Emails**, edit the "Magic link" template so it names your site. Supabase's built-in email service is heavily rate-limited and meant for testing. Before launch, set up your own SMTP provider under **Authentication → SMTP settings**.

## 3. Connect the site

Open **Project settings → API** and copy:

- the **Project URL**
- the **anon public** key

Paste both into [`js/config.js`](../js/config.js). Fill in `contactEmail` and `repoUrl` too.

The anon key is designed to be public. The row level security rules in the schema protect the data. **Never** put the `service_role` key in the site.

## 4. Make yourself the admin

1. Run the site (see the README), open **Sign in**, and sign in with your email.
2. In the Supabase **SQL Editor**, run this, using your sign-in email:

```sql
update public.profiles set role = 'admin'
where id = (select id from auth.users where email = 'you@example.com');
```

3. Reload the site. **Admin** now appears in the sidebar. From there you can approve reviewer applications, appoint moderators and handle reports.

## 5. Check the security rules

The tests in `supabase/tests` run the schema in a local Postgres and try to read, change and delete other users' data:

```sh
cd supabase/tests
npm install
npm test
```

All checks should pass. Run them again after any change to `schema.sql`.

## 6. Publish

The site is static files, so any static host works.

**Netlify or Cloudflare Pages (recommended):**

1. Push the repository to GitHub.
2. Create a new site from the repository. There is no build command, and the publish directory is the repository root.
3. The [`_headers`](../_headers) file sets a strict Content-Security-Policy and other security headers on both hosts.
4. Add your domain, then update the Site URL and Redirect URLs in Supabase (step 2).

**GitHub Pages:** works, but cannot set the security headers in `_headers`. Prefer Netlify or Cloudflare Pages.

## 7. Before you launch publicly

- [ ] Legal review of the course content by a practising family-law advocate (see the README checklist).
- [ ] Have the **privacy notice** (`#privacy`, in `js/pages.js`) and **community guidelines** reviewed against India's Digital Personal Data Protection Act, 2023 and the IT Rules. Add your name or organisation, address and a grievance officer contact.
- [ ] Choose licences for the code and content, and add `LICENSE` files.
- [ ] Set up custom SMTP for sign-in emails.
- [ ] Recruit at least two moderators before opening the forum. Matrimonial forums attract posts that identify people and make allegations about them; reports need a response within a day or two.
- [ ] Turn on Supabase's daily backups (paid plans), or schedule your own database exports.
- [ ] Decide how long to keep data for inactive accounts, and say so in the privacy notice.

## How the data is protected

| Data | Who can read it | Enforced by |
|---|---|---|
| Cases, dates, payments, visits, documents, progress | Only the owner | RLS policy `user_id = auth.uid()` on every table |
| Uploaded files | Only the owner | Private bucket; storage policies check the first folder of the path equals the user id; links expire after 60 seconds |
| Forum threads and posts | Signed-in members; hidden posts only for the author and moderators | RLS policies, plus `moderate()` for moderators |
| Reports | Moderators and admins | RLS |
| Lesson feedback | The submitter and reviewers | RLS |
| Lesson reviews and reviewer names | Everyone | Public by design |
| Roles and bans | Changed only by admins (bans: moderators too) | Column privileges plus `set_user_role()` and `set_user_banned()` |

Deleting an account (from the account page) deletes the user's files, then every row they own. Their forum posts remain as "deleted member" unless they choose to delete those too.
