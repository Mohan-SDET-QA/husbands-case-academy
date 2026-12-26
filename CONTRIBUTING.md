# Contributing

Thank you for helping. This project teaches husbands in India to handle their own matrimonial cases. People will act on what it says, so accuracy matters more than anything else.

## Ways to help

- **Report an error in a lesson.** Use "Suggest a correction" at the bottom of any lesson on the site, or open a GitHub issue with the "Content correction" template.
- **Review lessons as a practising advocate.** Apply from the account page on the site. Once your enrolment is verified, you can certify lessons, and your name appears on them.
- **Moderate the community.** Ask the maintainers.
- **Improve the code.** Open an issue first for anything larger than a small fix.

## Content changes

Course content lives in `js/modules/` (one file per module) and `js/course.js` (glossary and checklists). See the README for the format.

Every content change must:

1. **Cite its source.** Give the section of the Act (old and new numbers where the 2024 criminal-law change applies) or the judgment's name, year and citation. Link to the official text on India Code, the Supreme Court website or eCourts where possible.
2. **Keep lesson ids unchanged.** Ids are stored in users' saved progress and reviews. Add new lessons with new ids; never rename one.
3. **Stay neutral and lawful.** Explain the law and the husband's options. Never advise hiding income, disobeying orders, accessing someone's phone or accounts, intimidating witnesses or filing false cases.
4. **Be plain.** Short sentences, everyday words, legal terms explained the first time they appear.
5. **Pass the checks.** Run the content check described below.

A lesson certified by a reviewer should be re-reviewed after a substantive change. Mention this in your pull request.

## Code changes

- No build step. Plain HTML, CSS and JavaScript loaded as `<script>` files in the order in `index.html`.
- Escape every piece of user-written text with `hx()` or `hxText()` before putting it in the page.
- Database changes go in `supabase/schema.sql` and must keep it safe to re-run. Add tests to `supabase/tests/rls.test.mjs` for any new table or policy, and run:

  ```sh
  cd supabase/tests && npm install && npm test
  ```

- Test in guest mode (no Supabase config) and signed in.

## Checking content

Serve the site locally (see the README) and open it in a browser. The app renders every lesson body when it starts, to build the search index, so an error in any lesson appears in the browser console on load.

## Conduct

Be respectful to everyone, including people on the other side of these disputes. Discussions about the project follow the same rules as the community guidelines on the site.
