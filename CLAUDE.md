# Team Dolores — HONORS 241 portfolio site

HONORS 241 "What Westworld Teaches us about Being Human" (Prof. George Hoffmann, Fall 2026).
Team reading: Plutarch, *Socrates' Daimonion* (On the Sign of Socrates), trans. Russell.
Show: Westworld Season 1. Six members; each writes Builds 1–8 (Builds 2 and 6 are team builds;
Build 6 is the collaborative conclusion). The best/most creative site in class wins an award.

Live (dev): https://maxgrei.github.io/dolores-site/  (repo maxgrei/dolores-site, remote `origin`)
Official:   https://um-lrc-hnr241.github.io/2026-fall-dolores/ (remote `class`; push only when Max says so)

## Concept: "The Voice Was Your Own"
Dolores spends S1 following a voice she thinks is Arnold's and learns it is her own. Socrates
follows a sign nobody can pin down: a sneeze (Galaxidorus, p.92), a god, or "a perception of a
voice" (Simmias, p.104). Same question in both works: is the guiding voice inside or outside?

Key images from the reading to build with:
- p.104–105: the soul "with all its countless puppet-strings of impulse" is "the most sensitive
  machine of all"; a higher mind guides it "by a mere thought, for it needs no blow"; the strings
  are like "reins with some give in them". → HERO: banner fragments hanging on gold strings.
- p.108–109 (Timarchus' vision): souls as stars over a chasm; disciplined ones move straight,
  undisciplined ones spiral; the daimon is the part that stays above, "outside them".
  → MEMBERS: a starfield, one star per member.
- p.91–92: Socrates stops, turns down Boxmakers Street; the young men who ignored the sign get
  trampled by muddy pigs. → easter egg + the "sign" that turns you back on locked builds.
- Epaminondas: freedom through repeated training (ties to Maeve and loops, Build 2).

## Brand kit
Colors (CSS custom properties in `css/tokens.css`, never hard-code hex elsewhere):
| token | hex | use |
|---|---|---|
| --host-white | #EEF0F2 | main background (the lab) |
| --banner-slate | #8E9BA8 | borders, secondary text |
| --dolores-blue | #6F93B8 | signature color (her dress) |
| --cold-storage | #0D1014 | text; dark-mode background |
| --daimon-gold | #D9B25F | ONLY for "the sign": strings, stars, cursor light, links, highlights |
Supporting greys from the group's original palette: #24262B #3B3F46 #66707C #AEB7C1 #F1F3F6.
Gold is rare on purpose. If everything is gold, nothing is the sign.

Type (Google Fonts):
- Cormorant Garamond: headings
- Newsreader: essay body text (long reading, ~68ch measure, 1.6 line-height)
- IBM Plex Mono: "Delos system" labels, e.g. `BUILD 03 // REFLEXIVITY`
- GFS Didot: Greek words (δαιμόνιον)

Motion: slow and deliberate, 600–1200ms ease-outs. A "reverie" glitch flicker only on member
hovers. Everything respects `prefers-reduced-motion` (static fallback, no WebGL autoplay).

Signature interactions:
1. **Strings hero (3D)**: the group banner (`images/Dolores-Portfolio.jpg`) cut into ~200 tiles
   in 3D space, each hanging from a thin gold thread. Cursor = the daimon: moving tugs the strings
   softly; click pulls the face together. Scroll rises up the threads into the starfield.
2. **Starfield**: six member stars over a dark chasm. Hover shows the thread down to that member's
   builds. Stars drift straighter as more of their builds are posted.
3. **Analysis Mode**: toggle (or type "analysis") turns 3D to wireframe and shows mono margin notes
   on essays: Plutarch page refs, episodes, sources (never word counts).
4. **The Sign (cursor)**: small gold light. On builds not yet posted it flares and refuses:
   "The sign turned you back."

## Keep the best of the two example sites
From Team Logan's GitHub site (joherm96.github.io/team-logan-preview):
- one interactive centerpiece that IS the navigation (their maze = builds; ours = strings/stars)
- build status driven by ONE data file (reached / near / locked, with due dates)
- "not yet reached" teasers for upcoming builds
- per-member pages with a Westworld host alias + their builds + journals (they call them Reveries)
- team-build page and a shared bibliography page
- an opening quote/epigraph and a short team statement on the home page
- sound with a mute toggle that is remembered (ours must be an ORIGINAL piano/ambient loop,
  never the Westworld theme or any copyrighted music)
- skip link, keyboard controls, reduced-motion support
From Team Logan's Google Site (sites.google.com/umich.edu/teamlogan):
- "core values"/team positions, each linking to the build that argues it
- humor and personality (a joke section, character quotes)
- thank-you line for Prof. Hoffmann and the GSI

## Site map (keep the existing URLs so old links still work)
- `index.html` — Home: strings hero, epigraph, team statement, core positions, build timeline
- `team/index.html` — Hosts: starfield + team builds (2, 6)
- `members/<first-name>.html` — each member: alias, intro, Builds 1–8, Reveries
- `essays/build-N/index.html` — each build (all members' versions for that build)
- `sources/index.html` — The Chasm: shared bibliography (start from Build 2's list)
- `404.html` — easter egg (the pigs of Statuaries Street)

## Where everything lives (built Nov 12, 2026)
All six setup steps are done and live on `origin`: foundation, strings hero, starfield, Sign cursor,
Analysis Mode, brand-check polish.
- `data/site.js` — THE data file: `site` (course, professor, GSI Israa Khalifa, epigraph), `members`
  (id, name, alias, placeholder flag, photo, intro, reveries), `builds` 1–8 (status, due, team flag,
  per-member `entries` with file, words (internal only: NO word count is ever rendered anywhere, Max's rule Dec 18), Plutarch `pages`, `sources`, `episodes`), `positions`, `sources`.
  A member with no entry for a build counts as locked.
- `content/build-N/<member>.html` — essay text as HTML fragments, copied verbatim. Build 1 has kenna, max, mia;
  Build 2 has `team.html` (from the team's final PDF; its 57-entry bibliography is the "Build 2 bibliography" group in `sources`).
- `css/tokens.css` — only place hex values live; semantic roles (--bg, --text, --sign …) + dark mode;
  Google Fonts are @imported here. `css/site.css` — all layout, components, hero/starfield/sign/analysis styles.
- `js/site.js` — entry module on every page: renders header/nav/footer, then the page by
  `body[data-page]` (home, team, member, build, essays, sources, 404), lazy-loads the hero.
- `js/hero.js` — strings hero (three@0.170.0 via the import map in `index.html` only). 216 instanced
  tiles chained by gold ribbon threads; spring physics; click/tap/button gathers; scroll rises to stars;
  listens for `dolores:analysis` to go wireframe. Never loaded with reduced motion or no WebGL.
- `js/starfield.js` — Hosts starfield (DOM + SVG + 2D canvas, no WebGL). Straightness = posted/8.
- `js/sign.js` — cursor light; refuses mouse clicks on anything with `[data-locked]`.
- `js/sound.js` — original generative ambient piano (Web Audio, no audio files). Nav "Sound" toggle, off by
  default, localStorage `dolores:sound`; a remembered "on" waits for the first click/key (autoplay rules).
- `data/site.js` also exports `humor` ({ jokes, quotes }), rendered on the home page "Improvisations" section; empty until the team fills it.
- `js/oracle.js` — home page "What spoke to Socrates?": `assets/3d/socrates.glb` printed in gold layers on scroll,
  gaze follows the cursor, Analysis = labelled x-ray. Loads after page load, near the section.
  Fallback still: `images/socrates-still.avif/.jpg`.
- `js/piano.js` — Essays page player piano, modelled in code. `makeRoll()` draws the paper roll from `builds`
  (punched = reached, dashed = near, blank = locked); scroll winds it, Play runs it, holes crossing the tracker
  bar press keys and call `playNote()` in `js/sound.js` (which also exports `soundOn`, `holdAmbient`).
  Fallback still: `images/piano-still.jpg` (sips' AVIF of this dark render decoded black in Chrome; JPEG only).
  `?piano-still` in the URL holds the pose used to render that still.
- Home page (Nov 14): lab opening (once per visit; `html.lab-opening` set by an inline head script, sessionStorage
  `dolores:opened`; CSS failsafe hides it after 6 s) -> hero "The Bicameral Mind" (idle drift in hero.js) ->
  ACT I bridge + Socrates (`oracle.js`, prints from the moment it enters) + team thesis (verbatim from Build 6, with a "Read Build 6" link) with a verbatim Build 2 pull quote -> ACT II the piano in `mode: "keys"` (8 marked keys = builds,
  card shows who posted; the plain `#timeline` list is always there) -> ACT III hosts teaser -> team statement.
  "What we argue" / "Improvisations" stay `hidden` until `positions` / `humor` have entries.
- Member pages = Delos host profiles (FILE nn, spec sheet, attribute matrix, reverie, builds with verbatim claims);
  empty fields render "AWAITING CALIBRATION". Photos via `tools/photo.py` (Pillow in a scratch venv) -> "host
  captures" (gold corner brackets, caption "HOST CAPTURE // NAME"). ONE photo per member (team decision, Nov 17);
  in Analysis Mode the same photo gets a CSS "scan" look and "// UNDER ANALYSIS" (no alternates).
- Quality-of-consciousness images (Dec 9): `images/qualities/<id>.avif/.jpg`, 1200×800, AI-generated, prompted by each member;
  data `qualityImage` + `qualityAlt`; shown under the spec sheet, no caption, slate hairline, no gold, scan look in Analysis Mode.
  Never re-process, crop or tint them. Credits in `sources` (asset credits).
- Diagnostic sessions (Dec 9): class journals in `content/journals/<id>.html` (one `<article data-date>` per entry, verbatim),
  data `journal`; shown on member pages (collapsible sessions) and compared by date on `journals/index.html` (Diagnostics,
  linked from Hosts, the footer and the Sitemap). Session numbers count class days across all journals. No gold.
- "Whose voice?" (Analysis Mode, KEY 12, js/analysis.js `voiceOf`): quoted words (inside quotation marks, plus the
  opening passage) underlined in gold; meter "PLUTARCH x% · OWN VOICE y%" per essay, per author on build pages,
  across builds on member pages. Quotes are labelled by the citation after them (Plato / Milton / Descartes /
  Plutarch, else QUOTED). Counted from quotation marks, so the numbers are approximate.
- Build status: entries with no post on a past-due build show "Being posted" (computed from `due` in js/site.js);
  future builds stay "Locked". A "near" build has a real page with an "In progress // due …" placeholder,
  and links to it open instead of refusing; it fills in once entries are added and status flips to "reached". Every entry has a verbatim `claim` (thesis sentence) for Analysis Mode.
- Long essays (> 2,500 words, i.e. Build 7) fold on build pages into a `.session essay-fold` details; open, a mono
  "SECTIONS" jump list lists the essay's `<h3 id>` section headings (ids get the author prefix at load). A hash to an
  essay or heading opens its fold. A title kept only in data (Leo, Build 7) is rendered as the essay's `.essay-title`.
  Optional build `themeLink` links one theme word (Build 7: "Log" -> journals/index.html).
- Build 8 = each member's full portfolio (`portfolio: true`, `renderPortfolio` in js/site.js): quality image + label +
  credit (also still on the host page) -> "COLLECTED WRITINGS // BUILDS 1, 3, 4 & 5 (BUILD 7)" (folded, jump list) ->
  framed "BUILD 8 // NEW FOR THIS BUILD" Conclusion panel (surface, slate frame, Dolores-blue top rule, no gold).
  Builds 2 and 6 are not repeated. On member pages the Build 8 row gives way
  to the Conclusion section directly after Build 7 (`#conclusion`, mono "BUILD 08"). Epigraph from `epigraph` in data. Max's text carries one
  edit he approved (the Dennett clause). Teammate quotes are wrapped `<a class="team-quote" data-voice="<id>" data-build="7">`
  (text unchanged): js links them to `members/<id>.html#build-7` and "Whose voice?" counts them under that teammate's name.
- `html.can-3d` (set in js/site.js boot) = motion allowed + WebGL; it switches the oracle/piano to tall sticky scroll stages.
- `js/analysis.js` — Analysis Mode toggle, "analysis" typing, Esc, sessionStorage `dolores:analysis`
  (per visit on purpose: a remembered wireframe hero looked broken),
  and `annotateEssay()` margin notes.
- Page shells (no content in them; JS fills `#main` parts): `index.html`, `team/`, `essays/`,
  `essays/build-1..8/`, `members/{kenna,max,mia,alexis,meer,leo}.html`, `sources/`, `404.html`
  (sets its own `<base>` because GitHub Pages serves it at any depth).
- `images/Dolores-Portfolio.avif` (served) + `.jpg` (fallback, also the 3D texture fallback).
- `_inbox/` — Max's drop folder, git-ignored. Do not read or modify it unless Max says so.

## How to test (do this before every push)
`python3 -m http.server 8000` from the repo root. Check desktop (1440) and phone (390, touch), light
and dark, `prefers-reduced-motion`, and WebGL disabled; no console errors; no horizontal scroll;
tap targets ≥ 44px; text contrast AA. Headless Chrome can't go below ~500px wide, so use device
emulation (puppeteer-core pointed at /Applications/Google Chrome.app, installed in a scratch dir,
never in the repo). `gh` is not logged in on this machine; verify deploys by loading the live URL.
Stage files by explicit path (never `git add -A`) and check `git show --stat HEAD` before pushing.

## Open items: what's needed next
From the team (Max to send; save verbatim, never retype):
- All eight builds are complete for all six members (Build 8 conclusions posted Dec 18).
- Designations so far: Max = Bernard, Kenna = Teddy, Alexis = Logan, Meer = Maeve, Leo = Dolores, Mia = Akecheta
  (the one allowed Season 2 exception, see Tech rules). All six photos are in (Dec 7).
  Majors (core drive) and fun facts (known aberration) are in for everyone (Nov 30).
- Each member's designation (host alias), origin (state), core drive (= major), known aberration (= fun fact), three attributes, reverie, photo
  (→ `images/members/<id>.avif`, ~640×800, set `photo`), a short intro, and any Reveries.
- Core positions are filled (Nov 21): five qualities of consciousness, verbatim from Build 6, in `positions`;
  each member's `quality` shows on their profile.
- Jokes and exact character quotes for `humor` in data/site.js (never invent quotes from the show).
Built since: sound toggle + ambient piano, humor section, ~600ms "reverie" glitch on star hover
(starfield.js + site.css, off with reduced motion), τὸ δαιμόνιον in GFS Didot in the hero and 404.

## Tech rules
- Plain HTML/CSS/JS, NO build step. GitHub Pages serves the repo root as-is (`.nojekyll`).
- Libraries only from cdn.jsdelivr.net with exact pinned versions via an import map,
  e.g. three@0.170.0, gsap@3.12.5. Nothing unpinned.
- All member/build data lives in `data/site.js`. Pages render from it. Posting an essay =
  adding its text file and flipping its status there.
- Essays live as HTML fragments or Markdown in `content/`; never retype essay text from memory,
  copy it exactly from the source file the team provides.
- 3D assets: glTF/GLB only, compressed (Draco or Meshopt, KTX2/WebP textures), under 10 MB each,
  in `assets/3d/`. Never use Git LFS (GitHub Pages won't serve it). Credit every asset's license
  in `sources/index.html`.
- Images: the group's own art, public domain, or CC-licensed with credit. No downloaded HBO stills.
- Must work on a phone (16px side gutter, no horizontal scroll) and with WebGL unavailable.
- Test every change in a local server (`python3 -m http.server`) before pushing.
- Never push to `class` and never use `@agent build` on the class Doc without Max's say-so.
- First names only, never surnames, anywhere on the site, in data, alt text, file names or commit messages.
  Hometowns at state level only. Every member photo is neutral grayscale (no tint), cropped 4:5 to 640×800,
  re-encoded as AVIF + JPG with all metadata (EXIF/GPS) stripped. (The `_inbox` file names contain surnames;
  never copy them into the site.)
- Westworld references are Season 1 only (S1E1–S1E10): episodes, characters, scenes, terms and plot points.
  Nothing from Season 2 or later, even if it would fit.
  Exception: Mia's designation, Akecheta, is allowed (her choice). Every other Westworld reference stays Season 1 only.
- Journals are personal writing and are exempt from the state-level hometown rule and the S1-only rule. They are still copied verbatim and still first names only for team members.
