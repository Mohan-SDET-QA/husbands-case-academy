# Husband's case academy

A free, self-paced course for husbands in India who represent themselves in matrimonial cases: divorce, maintenance, domestic violence, 498A / s.85 BNS, custody, transfer and appeals.

It has 13 modules (0–12) with 49 lessons and 11 quizzes. Tools include a deadline calculator, an old-to-new section converter (CrPC/IPC/Evidence Act → BNSS/BNS/BSA), checklists, a glossary and a library of official bare Acts.

> General legal information, not legal advice. Have a practising family-law advocate review the content before you publish it.

## Run it locally

No build step and no dependencies.

- **Quickest:** double-click `index.html` to open it in a browser.
- **In VS Code:** install the recommended **Live Server** extension (VS Code offers it when you open this folder). Then right-click `index.html` → *Open with Live Server*. The page reloads every time you save.

## Project structure

```
index.html        Page shell: sidebar, search bar, script and style links
css/styles.css    All styling, including dark mode and phone layout
js/links.js       Official law links (L), HTML helpers, old→new section map (MAP)
js/course.js      All course content: modules, lessons, quizzes, scenarios, glossary, checklists
js/data.js        Tool data: deadline events, "What just happened?" situations, Bare Acts library
js/app.js         App logic: progress, routing, views, quiz, tools, search
```

The scripts are plain `<script>` files loaded in that order and share top-level names. Keep the order in `index.html`.

## Editing content

Most edits happen in `js/course.js`. Each module looks like this:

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

Progress is stored in the visitor's browser under the `localStorage` key `pip-academy-v1`. Nothing is sent anywhere; there is no tracking.

## Publishing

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
- [ ] Choose a licence for the content and code, and add a `LICENSE` file
- [ ] Add your name or organisation, a contact for corrections, and a "last reviewed" date
- [ ] Add the `og:image` and `og:url` tags above

## Content status

Laws, section numbers and judgments were checked in December 2026. Two recent Supreme Court rulings were confirmed against published reports: *Vibhor Garg v Neha* (2025) and *Dara Lakshmi Narayana v State of Telangana* (2024). Other judgments were written from general knowledge and should be checked before publication.
