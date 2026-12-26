# Husband's case academy

A free, self-paced course for husbands in India who represent themselves in matrimonial cases: divorce, maintenance, domestic violence, 498A / s.85 BNS, custody, transfer and appeals.

It has 16 modules (0–15) with 110 lessons, 14 quizzes, 104 courtroom scenarios, five worked case files, a 110-term glossary and 13 checklists. Tools include a deadline calculator, an old-to-new section converter (CrPC/IPC/Evidence Act → BNSS/BNS/BSA), checklists, a glossary and a library of official bare Acts.

> General legal information, not legal advice. Have a practising family-law advocate review the content before you publish it.

## Features

- **Course:** 16 modules, lessons, quizzes, scenarios, glossary, checklists and tools.
- **Accounts (optional):** email-link or Google sign-in. Course progress syncs across devices.
- **Case tracker:** cases, hearing dates and deadlines, orders, a payment ledger, a visitation log and private document uploads. Works in the browser for guests; signed-in users' data is private to them.
- **Community:** members-only discussion forum under pseudonyms, with reporting and moderation.
- **Corrections and reviews:** "Suggest a correction" on every lesson; verified advocates can certify lessons, and their name appears on them.

Without Supabase configured, the site runs in guest mode with everything except accounts, uploads and the community. See [docs/SETUP.md](docs/SETUP.md) to switch them on.

## Run it locally

No build step and no dependencies.

- **Quickest:** double-click `index.html` to open it in a browser.
- **In VS Code:** install the recommended **Live Server** extension (VS Code offers it when you open this folder). Then right-click `index.html` → *Open with Live Server*. The page reloads every time you save.

## Project structure

```
index.html        Page shell: sidebar, search bar, script and style links
css/styles.css    All styling, including dark mode and phone layout
js/links.js       Official law links (L), HTML helpers, old→new section map (MAP)
js/course.js      Shared data: the empty MODS list, glossary (GLOSS) and checklists (CHECKS)
js/modules/       One file per module (00-start.js … 15-checklists.js); each calls MODS.push({...})
                  08-scenarios.js also defines the scenarios (SCEN), grouped by topic
js/data.js        Tool data: deadline events, "What just happened?" situations, Bare Acts library
js/config.js      Supabase URL and anon key (blank = guest mode), contact email, repo URL
js/vendor/        Supabase JS client, pinned (2.120.1), with its licence
js/cloud.js       Sign-in, profile, data store (browser or Supabase), progress sync, reviewer badges
js/tracker.js     Case tracker views
js/community.js   Forum, lesson feedback, review queue, moderation and admin
js/pages.js       Account page, privacy notice, community guidelines, about
js/stack.js       Labels table cells so tables stack on phones
js/app.js         App logic: progress, routing, views, quiz, tools, search
supabase/         schema.sql (tables, security rules, storage) and tests/ for the security rules
docs/SETUP.md     Connecting Supabase and publishing
_headers          Security headers for Netlify / Cloudflare Pages
```

The scripts are plain `<script>` files loaded in that order and share top-level names. Keep the order in `index.html`.

## Editing content

Most edits happen in `js/modules/`. Each module file looks like this:

```js
{id:'interim', title:'Interim applications', sum:'One-line summary shown on the card.', lessons:[
  {id:'inj', t:'Injunctions (Order XXXIX)', m:5, b:`<p>Lesson HTML…</p>`, k:['Key takeaway 1', 'Key takeaway 2']}
], quiz:[
  {q:'Question?', o:['Option A', 'Option B', 'Option C'], a:1, w:'Explanation shown after checking.'}
]}
```

- `id` values appear in URLs (`#m/interim/inj`) and in saved progress. **Don't rename an existing id**, or people lose their ticks for that lesson.
- `m` is the reading time in minutes. `a` is the zero-based index of the correct option.
- Helpers available inside lesson bodies (defined in `js/links.js`):
  - `A('hma', 's.13 HMA')`: a link to an Act in `L`
  - `flow([[title, text], …])`: numbered steps
  - `tbl(headers, rows)`: a table that stacks on phones
  - `note(title, html)`, `warn(title, html)`: callout boxes
  - `tpl(id, text)`: a template block with a Copy button
- To add a law, add its URL to `L` in `js/links.js` and an entry to `ACTS` in `js/data.js`.
- Module files load in the order listed in `index.html`, which is the order modules appear. To add a module, create the file and add its `<script>` tag in that position.

### Scenarios

Scenarios live in `js/modules/08-scenarios.js` as `SCEN.<group>`, an array of objects. Each scenario lesson has `b:'__SCEN:<group>__'`. Fields (all optional except `s`):

```js
{s:'Situation title', why:'What is really going on', do:['Step 1','Step 2'], say:'Words to use in court',
 file:'What to file and the law', time:'Time limit', avoid:['Mistake 1'], see:'module/lesson'}
```

In guest mode, progress is stored in the visitor's browser under the `localStorage` key `pip-academy-v1` and the case tracker under `pip-tracker-v1`. Nothing is sent anywhere. When a user signs in, progress syncs to their private row in Supabase. There is no tracking or analytics.

## Publishing

For accounts and the community, follow [docs/SETUP.md](docs/SETUP.md). Contributors: see [CONTRIBUTING.md](CONTRIBUTING.md).

Any static host works. Two free options:

- **GitHub Pages:** push this folder to a GitHub repository, then go to *Settings → Pages → Deploy from a branch → main / root*. The site appears at `https://<username>.github.io/<repo>/`.
- **Netlify Drop:** drag the folder onto https://app.netlify.com/drop.

To get a link preview when you share it on LinkedIn, add a 1200×630 image (for example `og-image.png`). Reference it with an absolute URL in `index.html`:

```html
<meta property="og:image" content="https://<your-site>/og-image.png">
<meta property="og:url" content="https://<your-site>/">
```

## Before you publish

- [ ] Legal review of every module by a practising family-law advocate
- [ ] Read each cited judgment in full (Supreme Court or eCourts website) and confirm citations
- [ ] Click every link in the Bare Acts library and confirm it opens the right Act
- [ ] Re-check time limits, especially the family-court appeal period (s.19 FCA 30 days vs s.28 HMA 90 days)
- [x] Licences: MIT for code (`LICENSE`), CC BY-SA 4.0 for course content (`LICENSE-CONTENT`)
- [ ] Add your name or organisation, a contact for corrections, and a "last reviewed" date
- [ ] Add the `og:image` and `og:url` tags above

## Content status

Laws, section numbers and judgments were checked in December 2026. Two recent Supreme Court rulings were confirmed against published reports: *Vibhor Garg v Neha* (2025) and *Dara Lakshmi Narayana v State of Telangana* (2024). Other judgments were written from general knowledge and should be checked before publication.

The December 2026 expansion added many more judgments and section numbers (for example *Dastane*, *Anvar*, *Arjun Panditrao*, *Bipin Shantilal Panchal*, *Muddasani*, *Kalyan Dey Chowdhury*, *Satish Chander Ahuja*, *Kamatchi*, *Prabha Tyagi*, *S. Vanitha*, *Sushila Aggarwal*, *Narasimha Rao*, *Mohd. Abdul Samad*, *Saleem Bhai*, *Dahiben*, *Revajeetu*, *Parbatbhai Aahir*). BSA ss.146 and 148 were confirmed against published sources; the rest were written from general knowledge and need the same check.

Module 10 (Speed and leverage) adds points that need a lawyer's check before relying on them: the BNSS equivalents (s.346 for adjournments, s.379 for false-evidence complaints, s.94 for document summons, ss.446 to 448 for criminal transfers), the BNS sections for false evidence (s.229) and false charges (s.248), whether family courts in each State allow a contested divorce to be converted to mutual consent, whether any High Court transfers DV cases to the family court, and the citations *Salem Advocate Bar Association* (2005), *Kahkashan Kausar* (2022), *Preeti Gupta* (2010), *B.S. Joshi* (2003), *Gian Singh* (2012), *K. Srinivas Rao* (2013) and *Shamima Farooqui* (2015).

Module 11 (Fathers and children) relies on *Vivek Singh v Romani Singh* (2017), *Yashita Sahu v State of Rajasthan* (2020), *Gaurav Nagpal v Sumedha Nagpal* (2009) and Law Commission Report No. 257 (2015); confirm how each is described, and check local practice on grandparents' access, school information and minors' passports. Module 12's case files are illustrative composites, not real cases, and say so on every page.

## Licence

Code: MIT (see `LICENSE`). Course content: CC BY-SA 4.0 (see `LICENSE-CONTENT`). The vendored Supabase client keeps its own MIT licence.

## Deploying on Vercel

The site is static, so there is no build step. Import the repository in Vercel with the framework preset "Other", leave the build command empty, and set the output directory to the project root. `vercel.json` sets the same security headers as `_headers`. Every push to `main` deploys to production. To turn on accounts and the community features, fill in `js/config.js` as described in `docs/SETUP.md`, and add the Vercel domain to Supabase Auth's redirect URLs.
