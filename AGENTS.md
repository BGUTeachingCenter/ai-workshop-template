# AGENTS.md - instructions for AI coding agents

This repository is a **template** of a Hebrew (RTL) workshop website: "מהצורך לכלי – Vibe Coding בהוראה".
Pedagogical advisers download it and adapt it for their own institution. The person asking you is usually
**not a programmer**: answer in Hebrew (unless asked otherwise), explain briefly what you changed, and keep changes small.

## Stack
- Static site, plain ES modules, **no build step, no npm**. Run locally with `python3 -m http.server 8000`.
- Deployed as-is on GitHub Pages (root of `main`).
- Firebase JS SDK is loaded dynamically from gstatic **only** when `BACKEND = "firebase"`.

## Structure
- `index.html` - shell + the **credit footer** (do not remove or alter the credit; see "Credit" below). It also has a Google Tag Manager snippet that runs **only** on the official template site (`bguteachingcenter.github.io/ai-workshop-template`); in a copy it does nothing and may be deleted or replaced with your own ID.
- `styles.css` - all styling. Brand colors in `:root` (`--primary*`, `--accent*`).
- `app/config.js` - the only place to switch `BACKEND` (`"mock"` | `"firebase"`), `firebaseConfig`, `WORKSHOP_PASSWORD`, `ADMIN_EMAILS`.
- `app/api.js` - picks `backend/mock.js` (localStorage) or `backend/firebase.js`. Both export the **same interface** (`auth`, `data`); keep them in sync if you change one.
- `app/views/` - login, journey (`workshop.js`), unit, admin (facilitator dashboard), layout (top bar).
- `app/render/` - generic renderers: `blocks.js` (one function per block `kind`), `slides.js`, `glossary.js`.
- `app/openmap.js` - which units are open, per group (cohort).
- `app/colors.js` - one hue per meeting (`MEETING_HUES`, by position).
- `content/` - **all workshop content**. `content/index.js` registers meetings (sorted by `order`).
  `meeting-0.js` (intro), `meeting-1.js`, `meeting-2.js`, `meeting-live.js` (= meeting 3). `glossary.js` = terms, each tied to the unit where it first appears.
- `examples/`, `quiz-analysis/` - static pages linked from the content.
- `firestore.rules` - Firestore security rules. The admin list there **must match** `ADMIN_EMAILS` in `app/config.js` (lowercase).

## Content model
A meeting: `{ id, order, title, subtitle, summary, units: [...] }`.
A unit: `{ id, title, lead, slides: [{ title, body }], blocks: [...] }`.
Block kinds (see `app/render/blocks.js`): `text, alert, task, reflection, recall, prompt, code, steps, image, link, selfcheck, more, pause, tabs`.
The README has a table of their fields.

## Rules for safe changes
1. **Never rename or reuse unit `id`s or `reflection` `id`s** of a workshop that already ran: saved answers, check marks and open/closed state are keyed by them. New units get new unique ids.
2. A `recall` block's `answer` must match an existing `reflection` `id`. A glossary term's `unit` must be an existing unit id.
3. When adding a meeting: new file in `content/`, unique `id` and `order`, then import it and add it to the `meetings` array in `content/index.js`.
4. Every local `href`/`src` in content must point to a file that exists in the repo (paths are relative to the site root).
5. HTML inside content strings is trusted and rendered as-is; keep it simple (`<b>`, `<br>`, `<ul><li>`, `<code>`, `<a>`). Use single quotes inside double-quoted JS strings.
6. Keep the UI in Hebrew, RTL, and gender-inclusive phrasing as in the existing text.
7. **No secrets and no personal data** in the repo: GitHub Pages repos are public. The Firebase `apiKey` is not a secret; `WORKSHOP_PASSWORD` is visible to everyone (it is a gate, not security). Never commit student data.
8. Security lives in `firestore.rules`. Do not loosen it (e.g. `allow read, write: if true`). Admin = Google sign-in + verified email + listed email.
9. Do not add a build step, framework or npm dependency.
10. After a change: serve locally, open the site in mock mode, sign in (any email; an email containing `+admin` = facilitator), open a unit and the admin page, and check the browser console for errors.

## Credit (license requirement)
Licensed CC BY 4.0. Keep `LICENSE`, `NOTICE`, `CITATION.cff` and the credit line in the `index.html` footer
("פותח על ידי ד״ר ענבל צרפתי-ברעד · היחידה לקידום איכות ההוראה והלמידה, אוניברסיטת בן-גוריון בנגב · CC BY 4.0").
You may **add** an "adapted by ..." note next to it; do not remove or replace the original credit.
