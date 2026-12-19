// Team Dolores — renders every page from data/site.js. No build step.
import { site, members, builds, positions, sources, humor, acts } from "../data/site.js";
import { mountSign } from "./sign.js";
import { mountAnalysis, annotateEssay, placeKeyMarkers, voiceOf, addVoice, voiceLine, voiceMeter } from "./analysis.js";
import { mountSound } from "./sound.js";

const ROOT = new URL("../", import.meta.url);          // site root, works under any sub-path
const href = (p) => new URL(p, ROOT).href;
const $ = (sel) => document.querySelector(sel);
const pad = (n) => String(n).padStart(2, "0");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const STATUS = { reached: "Reached", near: "Near", locked: "Locked", posting: "Being posted" };
// past-due builds with nothing posted read "Being posted", not "Locked" (future builds stay locked)
const TODAY = new Date().toISOString().slice(0, 10);
const pastDue = (b) => Boolean(b.due && b.due < TODAY);
for (const b of builds) if (b.status === "locked" && pastDue(b)) b.status = "posting";

const body = document.body;
const page = body.dataset.page;

/* ---------- shared data helpers ---------- */
const buildName = (b) => b.title || `Build ${b.n}`;
const buildHref = (n, anchor = "") => href(`essays/build-${n}/index.html${anchor ? "#" + anchor : ""}`);
const authorsFor = (b) => (b.team ? [{ id: "team", name: "Team Dolores" }] : members);
// no entry: "Being posted" once the build is past due or already open to others (Build 8: Max and Leo first)
const entryFor = (b, id) => b.entries[id] || { status: pastDue(b) || b.status === "reached" ? "posting" : "locked" };
// teammate quotes in an essay (<a class="team-quote" data-voice="kenna" data-build="7">) link to that build on the
// teammate's member page; analysis.js counts them under the teammate's name in "Whose voice?"
const linkVoices = (prose) => prose.querySelectorAll("a.team-quote[data-voice]").forEach((a) => {
  const who = members.find((m) => m.id === a.dataset.voice);
  if (!who) return;
  a.href = href(`members/${who.id}.html${a.dataset.build ? "#build-" + a.dataset.build : ""}`);
  a.title = `${who.name}${a.dataset.build ? ", Build " + a.dataset.build : ""}`;
});
const memberHref = (id) => href(`members/${id}.html`);
const reachedCount = (id) => builds.filter((b) => entryFor(b, b.team ? "team" : id).status === "reached").length;
const fmtDate = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
const label = (b) => `BUILD ${pad(b.n)}${b.theme ? " // " + b.theme.toUpperCase() : ""}${b.team ? " // TEAM BUILD" : ""}`;
const AWAIT = "AWAITING CALIBRATION";
const aliasLabel = (m) => `HOST // ${m.designation ? esc(m.designation.toUpperCase()) : AWAIT}`;
const fileNo = (m) => String(members.indexOf(m) + 1).padStart(2, "0");
const field = (v) => (v ? esc(v) : `<span class="await">${AWAIT}</span>`);
// attribute matrix: exactly three { name, value 1–20 } -> thin mono sliders with a gold fill
const attrs = (m) => (m.attributes?.length === 3
  ? `<ul class="attr-matrix">${m.attributes.map((a) => {
      const v = Math.max(1, Math.min(20, Number(a.value) || 0));
      return `<li><span class="attr-name">${esc(a.name)}</span><span class="attr-track" role="meter" aria-label="${esc(a.name)}" aria-valuemin="1" aria-valuemax="20" aria-valuenow="${v}"><span class="attr-fill" style="width:${(v / 20) * 100}%"></span></span><span class="attr-val">${String(v).padStart(2, "0")}</span></li>`;
    }).join("")}</ul>`
  : `<p class="await">${AWAIT}</p>`);
const reverieLine = (m) => (m.reverie?.believed && m.reverie?.now
  ? `<p class="reverie-line">I believed ${esc(m.reverie.believed)} <span class="arrow" aria-hidden="true">→</span><span class="visually-hidden">, and</span> Now I think ${esc(m.reverie.now)}</p>`
  : `<p class="await">${AWAIT}</p>`);
// photos render as Delos "host captures": gold corner brackets, mono caption strip, scan line on hover;
// One photo per member. No photo -> the placeholder.
const pic = (src, alt, cls) => `<picture class="${cls}"><source srcset="${href(src)}.avif" type="image/avif">` +
  `<img src="${href(src)}.jpg" width="640" height="800" alt="${alt}" loading="lazy" decoding="async"></picture>`;
// the member's quality-of-consciousness image (AI-generated, prompted by the member): no caption (team decision),
// slate hairline, no gold; Analysis Mode gives it the same scan look as the host captures
const qualityLabel = (m) => `Quality of consciousness // ${esc((m.quality || "").toUpperCase())}`;
const qualityPicture = (m) => `
        <figure class="quality-fig">
          <div class="quality-frame"><picture><source srcset="${href(m.qualityImage)}.avif" type="image/avif"><img src="${href(m.qualityImage)}.jpg" width="1200" height="800" alt="${esc(m.qualityAlt || "")}" loading="lazy" decoding="async"></picture><span class="cap-scan" aria-hidden="true"></span></div>
          <p class="quality-credit">AI-generated image · prompted by ${esc(m.name)}</p>
        </figure>`;
const qualityFigure = (m) => !m.qualityImage ? "" : `
      <section class="host-block quality-block" aria-labelledby="qual-h">
        <h2 id="qual-h" class="label">${qualityLabel(m)}</h2>${qualityPicture(m)}
      </section>`;
const portrait = (m, cls = "") => {
  if (!m.photo) return `<div class="portrait is-placeholder ${cls}" role="img" aria-label="Placeholder portrait for ${esc(m.name)}"><span>${esc(m.name[0])}</span><small>PHOTO PENDING</small></div>`;
  const who = esc(m.name.toUpperCase());
  return `<figure class="capture ${cls}">
    <div class="capture-frame">
      ${pic(m.photo, `${esc(m.name)}, host capture`, "cap-main")}
      <span class="cap-scan" aria-hidden="true"></span><span class="cap-corners" aria-hidden="true"></span>
    </div>
    <figcaption class="capture-strip"><span class="cap-main-label">HOST CAPTURE // ${who}</span><span class="cap-analysis"> // UNDER ANALYSIS</span></figcaption>
  </figure>`;
};
const buildDots = (m) => `<ol class="build-dots" aria-label="${esc(m.name)}’s builds">${builds.map((b) => {
  const id = b.team ? "team" : m.id, e = entryFor(b, id), label = `Build ${b.n}${b.team ? " (team)" : ""}`;
  return e.status === "reached"
    ? `<li><a class="bd is-reached" href="${buildHref(b.n, id)}" aria-label="${label}: posted">${pad(b.n)}</a></li>`
    : e.status === "posting"
      ? `<li><span class="bd is-posting" aria-label="${label}: being posted">${pad(b.n)}</span></li>`
      : b.status === "near"
        ? `<li><a class="bd is-locked" href="${buildHref(b.n)}" aria-label="${label}: in progress">${pad(b.n)}</a></li>`
        : `<li><span class="bd is-locked" data-locked aria-label="${label}: locked">${pad(b.n)}</span></li>`;
}).join("")}</ol>`;
const statusChip = (s) => `<span class="status status-${s}">${STATUS[s]}</span>`;

function buildMeta(b) {
  const bits = [b.team ? "Team build" : "Individual"];
  const nb = (t) => t.replace(/ /g, "\u00a0");          // keep "due Oct 9" / "3 of 6 posted" on one line
  if (b.due) bits.push(nb(`due ${fmtDate(b.due)}`));
  if (b.status === "reached") {
    const n = Object.values(b.entries).filter((e) => e.status === "reached").length;
    bits.push(b.team ? "posted" : nb(`${n} of ${members.length} posted`));
  }
  return bits.join(" · ");
}

/* ---------- chrome ---------- */
function renderChrome() {
  const nav = [
    ["home", "Home", "index.html"],
    ["team", "Hosts", "team/index.html"],
    ["essays", "Essays", "essays/index.html"],
    ["sources", "The Chasm", "sources/index.html"],
  ];
  const current = body.dataset.nav || page;
  const header = $("#site-header");
  if (header) header.innerHTML = `
    <div class="wrap">
      <a class="brand" href="${href("index.html")}">
        <span class="brand-name">${esc(site.team)}</span>
        <span class="label">HONORS 241 // Westworld × Plutarch</span>
      </a>
      <nav class="site-nav" aria-label="Main"><ul>
        ${nav.map(([k, t, p]) => `<li><a href="${href(p)}"${k === current ? ' aria-current="page"' : ""}>${t}</a></li>`).join("")}
        <li><button class="sound-toggle" type="button" aria-pressed="false" title="Original ambient piano, off by default">Sound <span class="state">Off</span></button></li>
        <li><button class="analysis-toggle" type="button" aria-pressed="false" title="Analysis: question the host (or type “analysis”). The Key, linked in the Analysis bar, explains the symbols.">Analysis</button></li>
      </ul></nav>
    </div>`;
  const footer = $("#site-footer");
  if (footer) footer.innerHTML = `
    <div class="wrap">
      <p>Thank you to ${esc(site.professor)} and our GSI, ${esc(site.gsi)}.</p>
      <p class="footer-links"><a href="${href("keys/index.html")}">The Key: what the symbols mean</a> <span aria-hidden="true">·</span> <a href="${href("journals/index.html")}">Diagnostics: every host’s journal</a> <span aria-hidden="true">·</span> <a href="${href("sitemap/index.html")}">Sitemap: every page and essay</a></p>
      <p class="label">${esc(site.course)} // ${esc(site.term)}</p>
    </div>`;
}

/* ---------- cross-reading: essays that cite the same Plutarch pages ---------- */
const pageNums = (p) => { const [a, b] = String(p).split(/[–-]/).map(Number); return b ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : [a]; };
const essays = () => builds.flatMap((b) => Object.entries(b.entries).filter(([, e]) => e.status === "reached")
  .map(([id, e]) => ({ b, id, e, name: id === "team" ? "Team" : members.find((m) => m.id === id)?.name, nums: new Set((e.pages || []).flatMap(pageNums)) })));
// "Also reads p.104: Mia (B1), Leo (B3)": other essays citing any page in each of this essay's references
function alsoReads(b, id, e) {
  const all = essays().filter((x) => !(x.b.n === b.n && x.id === id));
  return [...new Set(e.pages || [])].map((page) => {
    const nums = pageNums(page);
    const refs = all.filter((x) => nums.some((n) => x.nums.has(n))).map((x) => ({ label: `${x.name} (B${x.b.n})`, href: buildHref(x.b.n, x.id) }));
    return { page, refs };
  }).filter((a) => a.refs.length);
}
// builds that answer a question = essays citing any of its pages
const answering = (pages) => { const want = new Set(pages.flatMap(pageNums)); return essays().filter((x) => [...x.nums].some((n) => want.has(n))); };

/* ---------- pieces ---------- */
const timeline = () => `<ol class="timeline">${builds.map((b) => `
  <li><a href="${buildHref(b.n)}"${opens(b) ? "" : " data-locked"}>
    <span class="num">BUILD ${pad(b.n)}</span>
    <span class="name">${esc(buildName(b))}</span>
    ${statusChip(b.status)}
    ${b.theme ? `<span class="theme">${esc(b.theme)}</span>` : ""}
    <span class="meta">${esc(buildMeta(b))}</span>
  </a></li>`).join("")}</ol>`;

// "near" builds have a page now (an in-progress placeholder), so links to them go through; locked ones refuse
const opens = (b) => b.status === "reached" || b.status === "near";
const inProgress = (b) => `
  <div class="in-progress">
    <p class="label">In progress${b.due ? ` // due ${fmtDate(b.due)}` : ""}</p>
    <p>${b.team ? "The team is writing this build now." : "This build is being written now."} It will appear here when it is posted.</p>
    ${b.team ? `<p class="ip-back"><a href="${href("team/index.html")}">Meet the hosts writing it</a></p>` : ""}
  </div>`;
const refusal = (extra = "") => `
  <div class="sign-refusal">
    <p class="label">Not yet reached${extra}</p>
    <p>The sign turned you back.</p>
  </div>`;

/* ---------- pages ---------- */
function renderHome() {
  const tl = $("#timeline");
  if (tl) tl.innerHTML = timeline();
  // "What we argue" and "Improvisations" stay hidden until data/site.js has entries
  if (positions.length) {
    // each card: the quality, the claim (verbatim from the build), the build that argues it, the members who developed it
    const nameOf = (id) => members.find((m) => m.id === id)?.name || id;
    $("#positions").innerHTML = `<div class="grid positions">${positions.map((p) => `<article class="card position">
      <p class="label">QUALITY // ${esc(p.quality.toUpperCase())}</p>
      <blockquote><p>“${esc(p.claim)}”</p></blockquote>
      <p class="pos-links"><a href="${buildHref(p.build)}">Argued in Build ${p.build}</a></p>
      ${p.members?.length ? `<p class="pos-who">Developed by ${p.members.map((id) => `<a href="${memberHref(id)}">${esc(nameOf(id))}</a>`).join(" and ")}</p>` : ""}
    </article>`).join("")}</div>`;
    $("#positions-section").hidden = false;
  }
  if (humor.jokes.length || humor.quotes.length) {
    $("#humor").innerHTML = `<div class="grid">${humor.jokes.map((j) => `<article class="card joke"><p class="label">Off-loop</p><p>${esc(j)}</p></article>`).join("")}${humor.quotes.map((q) => `
        <figure class="card quote"><blockquote><p>“${esc(q.text)}”</p></blockquote>
        <figcaption class="label">${esc(q.who)}${q.episode ? " // " + esc(q.episode) : ""}</figcaption></figure>`).join("")}</div>`;
    $("#humor-section").hidden = false;
  }
  // Act III: the hosts, as a compact strip of stars (photos where we have them)
  const teaser = $("#host-teaser");
  if (teaser) teaser.innerHTML = members.map((m) => `
    <li><a class="teaser-host" href="${memberHref(m.id)}">
      <span class="dot" aria-hidden="true"></span>
      ${m.photo ? portrait(m, "is-small") : `<span class="teaser-blank" aria-hidden="true">${esc(m.name[0])}</span>`}
      <span class="who">${esc(m.name)}</span>
      <span class="count">FILE ${fileNo(m)} // ${reachedCount(m.id)} / ${builds.length}</span>
    </a></li>`).join("");
  // Analysis Mode: each act labelled with the question it asks and the builds that answer it
  for (const act of acts) {
    const host = document.querySelector(`[data-act="${act.id}"] .act-label`);
    if (!host) continue;
    const ans = answering(act.pages);
    host.insertAdjacentHTML("afterend", `<div class="act-q"><p class="act-q-text">QUESTION // ${esc(act.question)}</p>
      <p class="act-q-builds">ANSWERED IN // ${ans.length ? ans.map((x) => `<a href="${buildHref(x.b.n, x.id)}">${esc(x.name)} B${x.b.n}</a>`).join(" · ") : "awaiting builds"}</p></div>`);
  }
  maybeLoop();
  mountBoxmakers();
}

/* ---------- Phase 6: the Boxmakers Street test (no data collected) ---------- */
function mountBoxmakers() {
  const box = $("#boxmakers");
  if (!box) return;
  const screens = [...box.querySelectorAll(".bx-screen")];
  const show = (name) => {
    for (const sc of screens) sc.hidden = sc.dataset.screen !== name;
    const now = box.querySelector(`[data-screen="${name}"]`);
    now.classList.remove("bx-enter"); void now.offsetWidth; now.classList.add("bx-enter");
    now.querySelector(".bx-voice")?.focus({ preventScroll: false });
  };
  box.addEventListener("click", (e) => { const go = e.target.closest("[data-go]"); if (go) show(go.dataset.go); });
  // read on: Build 2 and every posted essay that cites pp.91–92
  const reads = answering(["91", "92", "92–93"]);
  const links = [`<a href="${buildHref(2)}">Build 2 (team)</a>`, ...reads.filter((x) => x.b.n !== 2).map((x) => `<a href="${buildHref(x.b.n, x.id)}">${esc(x.name)}, Build ${x.b.n}</a>`)];
  box.querySelector(".bx-links").innerHTML = links.join(" · ");
}

/* ---------- Act II: the player piano in "keys" mode ---------- */
function maybeLoop() {
  const sec = document.querySelector("[data-loop]");
  if (!sec || !document.documentElement.classList.contains("can-3d")) return;
  const authorsOf = (b) => (b.team ? ["Team Dolores"] : members.filter((m) => entryFor(b, m.id).status === "reached").map((m) => m.name));
  const cardHTML = (b) => {
    const who = authorsOf(b);
    const go = b.status === "reached"
      ? `<a class="player-go" href="${buildHref(b.n)}">Read ${esc(buildName(b))}</a>`
      : b.status === "posting" ? `<span class="player-go is-quiet">Being posted</span>`
      : b.status === "near" ? `<a class="player-go" href="${buildHref(b.n)}">Near: in progress</a>`
      : `<a class="player-go" href="${buildHref(b.n)}" data-locked>Not yet reached</a>`;
    return `<p class="label">${label(b)}</p><h3>${esc(buildName(b))}</h3>
      ${b.theme ? `<p class="loop-theme">${esc(b.theme)}</p>` : ""}
      <p class="player-meta">${statusChip(b.status)} <span>${b.status === "reached" ? `Posted: ${esc(who.join(", "))}` : esc(buildMeta(b))}</span></p>${go}`;
  };
  const watch = () => new IntersectionObserver(([e], io) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    import("./piano.js").then((m) => m.mountPiano(sec, { builds, members, cardHTML, mode: "keys" }))
      .catch(() => sec.classList.add("is-failed"));            // the plain build list below still works
  }, { rootMargin: "400px 0px" }).observe(sec);
  document.readyState === "complete" ? watch() : addEventListener("load", watch, { once: true });
}

/* ---------- the lab opening: once per visit, skippable, static with reduced motion ---------- */
function mountLabOpening() {
  const root = document.documentElement;
  if (!root.classList.contains("lab-opening")) return;
  try { sessionStorage.setItem("dolores:opened", "1"); } catch { /* storage blocked: plays each load */ }
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let done = false;
  const end = () => {
    if (done) return; done = true;
    ["keydown", "pointerdown", "wheel", "touchstart", "scroll"].forEach((ev) => removeEventListener(ev, end, true));
    if (reduce) { root.classList.remove("lab-opening"); return; }
    root.classList.add("lab-closing");
    setTimeout(() => root.classList.remove("lab-opening", "lab-closing"), 800);
  };
  ["keydown", "pointerdown", "wheel", "touchstart", "scroll"].forEach((ev) => addEventListener(ev, end, { capture: true, passive: true }));
  setTimeout(end, reduce ? 2600 : 3600);
}

function renderEssaysIndex() {
  $("#timeline").innerHTML = timeline();
  const sec = document.querySelector("[data-player]");
  if (!sec || !document.documentElement.classList.contains("can-3d")) return;
  const cardHTML = (b) => {
    const read = b.status === "reached"
      ? `<a class="player-go" href="${buildHref(b.n)}">Read ${esc(buildName(b))}</a>`
      : b.status === "near" ? `<a class="player-go" href="${buildHref(b.n)}">Near: in progress</a>`
      : `<a class="player-go" href="${buildHref(b.n)}" data-locked>Not yet reached</a>`;
    return `<p class="label">${label(b)}</p><h2>${esc(buildName(b))}</h2>
      <p class="player-meta">${statusChip(b.status)} <span>${esc(buildMeta(b))}</span></p>${read}`;
  };
  const go = () => import("./piano.js").then((m) => m.mountPiano(sec, { builds, members, cardHTML }))
    .catch(() => document.documentElement.classList.remove("can-3d"));     // fall back to the still
  const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 1200 }) : setTimeout(go, 200));
  document.readyState === "complete" ? idle() : addEventListener("load", idle, { once: true });
}

function renderTeam() {
  const root = $("#starfield");
  root.querySelector("#star-panel").innerHTML = `<p class="panel-prompt">Hover or tap a star to follow its thread down to that host’s builds.</p>`;
  import("./starfield.js").then(({ mountStarfield }) => mountStarfield(root, {
    members, builds, memberHref,
    posted: reachedCount,
    panelHTML: (m) => `
      <div class="panel-inner">
        ${portrait(m, "is-small")}
        <div class="panel-body">
          <p class="label">FILE ${fileNo(m)} // ${aliasLabel(m)}</p>
          <h2 class="panel-name">${esc(m.name)}</h2>
          <p class="panel-spec"><span>${field(m.generation)}</span><span>CORE DRIVE: ${field(m.coreDrive)}</span></p>
          ${m.attributes?.length === 3 ? attrs(m) : ""}
          ${buildDots(m)}
          <a class="panel-link" href="${memberHref(m.id)}">Visit ${esc(m.name)}’s page</a>
        </div>
      </div>`,
  }));
  $("#team-builds").innerHTML = builds.filter((b) => b.team).map((b) => `
    <article class="card">
      <p class="label">${label(b)}</p>
      <h3><a href="${buildHref(b.n)}"${opens(b) ? "" : " data-locked"}>${esc(buildName(b))}</a></h3>
      <p>${statusChip(b.status)}</p>
      ${b.n === 6 ? `<p>The collaborative conclusion.</p>` : ""}
    </article>`).join("");
}

async function memberVoice(m) {
  const own = builds.filter((b) => !b.team && b.entries[m.id]?.status === "reached");
  if (!own.length) return;
  const per = await Promise.all(own.map(async (b) => {
    const e = b.entries[m.id], div = document.createElement("div");
    try { div.innerHTML = await (await fetch(href(e.file))).text(); } catch { return null; }
    return [b.n, voiceOf(div, e.sources || [])];
  }));
  const ok = per.filter(Boolean);
  if (!ok.length) return;
  const total = ok.reduce((acc, [, v]) => addVoice(acc, v), { total: 0, by: {} });
  const block = $(".voice-block");
  block.querySelector(".voice-total").innerHTML = voiceMeter(total, { title: `${ok.length} BUILD${ok.length > 1 ? "S" : ""}` }) +
    `<ul class="voice-per">${ok.map(([n, v]) => `<li><a href="${buildHref(n, m.id)}">Build ${n}</a> <span class="voice-line">${voiceLine(v)}</span></li>`).join("")}</ul>`;
  block.hidden = false;
  placeKeyMarkers(block);
}

function renderMember() {
  const m = members.find((x) => x.id === body.dataset.member);
  if (!m) return;
  document.title = `${m.name} · ${site.team}`;
  const spec = [["Designation", m.designation], ["Generation", m.generation], ["Point of origin", m.origin],
    ["Core drive", m.coreDrive], ["Quality of consciousness", m.quality], ["Known aberration", m.aberration]];
  $("#member").innerHTML = `
    <div class="host-file">
      <div class="host-head">
        ${portrait(m)}
        <div class="host-id">
          <p class="label">DELOS // HOST PROFILE // FILE ${fileNo(m)}</p>
          <h1>${esc(m.name)}</h1>
          <p class="label">${aliasLabel(m)}</p>
        </div>
      </div>
      <dl class="spec-sheet">${spec.map(([k, v]) => `<div><dt>${k}</dt><dd>${field(v)}</dd></div>`).join("")}</dl>
      ${qualityFigure(m)}
      ${m.journal ? `<section class="host-block journal-block" aria-labelledby="journal-h" hidden>
        <h2 id="journal-h" class="label">Diagnostic sessions // <span class="journal-n">0</span> logged</h2>
        <p class="journal-epigraph">“Bring yourself back online.” <span class="journal-cite">Bernard, S1E1</span></p>
        <div class="journal-voice"></div>
        <div class="sessions"></div>
        <p class="journal-more"><a href="${href("journals/index.html")}">Compare every host’s sessions</a></p>
      </section>` : ""}

      <section class="host-block" aria-labelledby="attr-h">
        <h2 id="attr-h" class="label" data-key="11">Attribute matrix</h2>
        ${attrs(m)}
      </section>
      <section class="host-block" aria-labelledby="rev-h">
        <h2 id="rev-h" class="label">Reverie</h2>
        ${reverieLine(m)}
      </section>

      <section class="host-block voice-block" aria-labelledby="voice-h" hidden>
        <h2 id="voice-h" class="label">Whose voice? // across their builds</h2>
        <div class="voice-total"></div>
      </section>
      <section class="host-block" aria-labelledby="builds-h">
        <h2 id="builds-h" class="label">Builds // ${reachedCount(m.id)} of ${builds.length} reached</h2>
        <ol class="host-builds">${builds.filter((b) => !(b.n === 8 && entryFor(b, m.id).status === "reached")).map((b) => {
          const id = b.team ? "team" : m.id, e = entryFor(b, id);
          const name = `${esc(buildName(b))}${b.theme ? ` <span class="theme">${esc(b.theme)}</span>` : ""}`;
          const head = e.status === "reached"
            ? `<a href="${buildHref(b.n, id)}">${name}</a>`
            : b.status === "near" ? `<a href="${buildHref(b.n)}">${name}</a>`
            : `<span${e.status === "locked" || e.status === "near" ? " data-locked" : ""}>${name}</span>`;
          return `<li id="build-${b.n}">
            <div class="hb-row"><span class="num">BUILD ${pad(b.n)}${b.team ? " // TEAM" : ""}</span><span class="what">${head}</span>${statusChip(e.status)}</div>
            ${e.claim ? `<blockquote class="hb-claim">“${esc(e.claim)}”</blockquote>` : ""}
          </li>`;
        }).join("")}</ol>
      </section>
      <section class="host-block conclusion-block" id="conclusion" aria-labelledby="conclusion-h" hidden>
        <p class="label">BUILD 08</p>
        <h2 id="conclusion-h">Conclusion</h2>
        <div class="prose"></div>
      </section>
    </div>`;
  // async parts load above the builds list, so jump to #build-N / #conclusion once they have settled
  Promise.allSettled([memberConclusion(m), memberVoice(m), memberJournal(m)]).then(() => {
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  });
}

// the assignment puts each person's conclusion (Build 8) at the end of their writing, headed "Conclusion";
// hidden until that member's Build 8 is posted
async function memberConclusion(m) {
  const e = builds.find((b) => b.n === 8)?.entries[m.id];
  if (e?.status !== "reached") return;
  const block = $(".conclusion-block"), prose = block.querySelector(".prose");
  try {
    const res = await fetch(href(e.file));
    if (!res.ok) throw new Error(res.status);
    prose.innerHTML = await res.text();
  } catch { return; }
  linkVoices(prose);
  voiceOf(prose, e.sources || [], true);                                 // quotes underlined in Analysis Mode
  block.hidden = false;
}

/* ---------- diagnostic sessions (class journals) ----------
   content/journals/<id>.html holds one <article data-date="YYYY-MM-DD"> per entry, copied verbatim; data/site.js
   points each member's `journal` at it (null = none yet). Session numbers count class days across every journal,
   so "SESSION 05" is the same day on every page. */
const journalCache = {};
const loadJournal = (m) => (journalCache[m.id] ||= fetch(href(`${m.journal}.html`))
  .then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); })
  .then((t) => {
    const box = document.createElement("div"); box.innerHTML = t;
    return [...box.querySelectorAll("article[data-date]")].map((a) => ({ date: a.dataset.date, html: a.innerHTML }))
      .sort((x, y) => x.date.localeCompare(y.date));
  })
  .catch(() => null));
const journaled = () => members.filter((m) => m.journal);
const mmdd = (iso) => iso.slice(5).replace("-", ".");
const sessionLabel = (n, iso) => `SESSION ${pad(n)} // ${mmdd(iso)}`;
async function journalDates() {
  const all = await Promise.all(journaled().map(loadJournal));
  return [...new Set(all.filter(Boolean).flat().map((e) => e.date))].sort();
}
// count quotes in each entry for "Whose voice?" (marks them; underlined only in Analysis Mode)
function voiceEach(scope, bodySel, lineSel) {
  let total = { total: 0, by: {} };
  scope.querySelectorAll(bodySel).forEach((b) => {
    const v = voiceOf(b, [], true);
    total = addVoice(total, v);
    const line = b.closest("details, article")?.querySelector(lineSel);
    if (line) line.textContent = voiceLine(v);
  });
  return total;
}

async function memberJournal(m) {
  const block = $(".journal-block");
  if (!block) return;
  const [entries, dates] = await Promise.all([loadJournal(m), journalDates()]);
  if (!entries?.length) return;                                         // no journal yet: the section stays hidden
  block.querySelector(".journal-n").textContent = entries.length;
  const list = block.querySelector(".sessions");
  list.innerHTML = entries.map((e) => `
    <details class="session">
      <summary><span class="session-label">${sessionLabel(dates.indexOf(e.date) + 1, e.date)}</span><span class="session-voice voice-line"></span></summary>
      <div class="session-body prose">${e.html}</div>
    </details>`).join("");
  const total = voiceEach(list, ".session-body", ".session-voice");
  block.querySelector(".journal-voice").innerHTML = voiceMeter(total, { title: `WHOSE VOICE? // ${entries.length} SESSIONS` });
  block.hidden = false;
  placeKeyMarkers(block);
}

async function renderJournals() {
  const root = $("#journals");
  const have = (await Promise.all(journaled().map(async (m) => [m, await loadJournal(m)]))).filter(([, e]) => e?.length);
  if (!have.length) { root.innerHTML = `<p class="empty">No sessions logged yet.</p>`; return; }
  const dates = [...new Set(have.flatMap(([, e]) => e.map((x) => x.date)))].sort();
  root.innerHTML = `
    <nav class="session-index" aria-label="Sessions"><ol>${dates.map((d, i) => `<li><a href="#s-${d}">${pad(i + 1)} · ${mmdd(d)}</a></li>`).join("")}</ol></nav>
    ${dates.map((d, i) => {
      const cols = have.filter(([, e]) => e.some((x) => x.date === d));
      return `<section class="diag-row" id="s-${d}" aria-labelledby="s-${d}-h">
        <h2 class="label" id="s-${d}-h">${sessionLabel(i + 1, d)}</h2>
        <div class="diag-cols">${cols.map(([m, e]) => `
          <article class="diag-col" aria-label="${esc(m.name)}, ${mmdd(d)}">
            <h3 class="diag-who"><a href="${memberHref(m.id)}">${esc(m.name)}</a>${m.designation ? ` <span class="diag-alias">// ${esc(m.designation)}</span>` : ""}</h3>
            <p class="diag-voice voice-line"></p>
            <div class="diag-body prose">${e.find((x) => x.date === d).html}</div>
          </article>`).join("")}
        </div>
      </section>`;
    }).join("")}`;
  voiceEach(root, ".diag-body", ".diag-voice");
  placeKeyMarkers(root);
  if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
}

async function renderBuild() {
  const b = builds.find((x) => x.n === Number(body.dataset.build));
  if (!b) return;
  document.title = `${buildName(b)} · ${site.team}`;
  // a build with a `subtitle` (Build 6: "Conclusion" / "Build 6 · Team Dolores") names its one author there,
  // so the author list and the per-essay author heading are left out (no duplicate "Team Dolores")
  const solo = Boolean(b.subtitle);
  // optional themeLink: one word of the theme becomes a link (Build 7: "Log" -> Diagnostics)
  const lab = b.themeLink
    ? esc(label(b)).replace(new RegExp(`\\b${b.themeLink.word.toUpperCase()}\\b`), (w) => `<a href="${href(b.themeLink.href)}">${w}</a>`)
    : esc(label(b));
  const head = `
    <p class="label">${lab}</p>
    <h1 id="build-h">${esc(buildName(b))}</h1>${b.epigraph ? `
    <p class="build-epigraph">“${esc(b.epigraph.text)}” <span class="build-epigraph-cite">${esc(b.epigraph.cite)}</span></p>` : ""}${solo ? `
    <p class="build-sub">${esc(b.subtitle)}</p>` : ""}`;
  const main = $("#build");

  if (b.status === "near") { main.innerHTML = head + inProgress(b); return; }
  if (b.status !== "reached") {
    main.innerHTML = head + refusal(b.due ? ` // due ${fmtDate(b.due)}` : "");
    return;
  }

  if (b.portfolio) return renderPortfolio(b, head, main);
  const authors = authorsFor(b);
  main.innerHTML = head + (solo ? "" : `
    <nav aria-label="Essays in this build"><ul class="toc">${authors.map((a) => entryFor(b, a.id).status === "reached"
      ? `<li><a href="#${a.id}">${esc(a.name)}</a></li>`
      : entryFor(b, a.id).status === "posting"
        ? `<li class="locked">${esc(a.name)} <span class="label">· being posted</span></li>`
        : `<li class="locked" data-locked>${esc(a.name)} <span class="label">· locked</span></li>`).join("")}</ul></nav>`) + `
    ${authors.map((a) => {
      const e = entryFor(b, a.id);
      return `<article class="essay" id="${a.id}" aria-labelledby="${solo ? "build-h" : a.id + "-h"}">${solo ? "" : `
        <h2 id="${a.id}-h"><a href="${a.id === "team" ? href("team/index.html") : memberHref(a.id)}">${esc(a.name)}</a></h2>`}
        ${e.status === "reached"
          ? `<p class="essay-meta">${e.words ? e.words + " words" : ""}${e.pages?.length ? " · Plutarch pp. " + e.pages.join(", ") : ""}</p>${e.words > FOLD_WORDS
            ? `<details class="session essay-fold"><summary>Read the essay</summary><nav class="essay-jump" aria-label="Sections of ${esc(a.name)}’s essay" hidden></nav><div class="prose" data-src="${esc(e.file)}"><p class="empty">Loading…</p></div></details>`
            : `<div class="prose" data-src="${esc(e.file)}"><p class="empty">Loading…</p></div>`}`
          : e.status === "posting" ? `<div class="sign-refusal"><p class="label">Being posted</p><p>This essay is on its way.</p></div>` : refusal()}
      </article>`;
    }).join("")}`;

  const voices = [];
  await Promise.all([...main.querySelectorAll("[data-src]")].map(async (el) => {
    try {
      const res = await fetch(href(el.dataset.src));
      if (!res.ok) throw new Error(res.status);
      el.innerHTML = await res.text();
      const id = el.closest(".essay").id, a = authors.find((x) => x.id === id);
      const ent = entryFor(b, id);                                         // a title kept only in data (Leo, Build 7) heads the essay
      if (ent.title && !el.querySelector(".essay-title")) el.insertAdjacentHTML("afterbegin", `<h3 class="essay-title">${esc(ent.title)}</h3>`);
      sectionJump(el, id);
      linkVoices(el);
      voices.push([a.name, annotateEssay(el, entryFor(b, id), { author: a.name, build: b.n, alsoReads: alsoReads(b, id, entryFor(b, id)) })]);
    } catch {
      el.innerHTML = `<p class="empty">This essay could not be loaded.</p>`;
    }
  }));
  // Whose voice?, per author (Analysis Mode only)
  if (voices.length) {
    const order = authors.map((x) => x.name);
    voices.sort((x, y) => order.indexOf(x[0]) - order.indexOf(y[0]));
    (main.querySelector(".toc")?.closest("nav") || main.querySelector(".build-sub")).insertAdjacentHTML("afterend", `<section class="voice-summary" aria-label="Whose voice? by author" data-key="12">
      <p class="label">WHOSE VOICE? // BY AUTHOR</p>
      <ul>${voices.map(([n, v]) => `<li><span class="vs-name">${esc(n)}</span> <span class="voice-line">${voiceLine(v)}</span></li>`).join("")}</ul>
      <p class="voice-note">counted from quotation marks</p></section>`);
    placeKeyMarkers(main);
  }
  afterBuild(main);
}
function afterBuild(main) {
  openTo(location.hash);
  main.addEventListener("click", (ev) => {                                // in-page links into a folded essay open it first
    const a = ev.target.closest('a[href*="#"]');
    if (a && a.pathname === location.pathname) openTo(a.hash);
  });
}

/* Build 8 = each member's full portfolio (`portfolio: true`): quality image, then Build 7 (the collected revision
   of Builds 1, 3, 4 & 5, folded with its jump list), then the Conclusion in a framed panel marked as the new work,
   then a word total. Builds 2 and 6 (team) are not repeated. */
async function renderPortfolio(b, head, main) {
  const prev = builds.find((x) => x.n === 7);
  const meta = (e) => `<p class="essay-meta">${e.words ? e.words + " words" : ""}${e.pages?.length ? " · Plutarch pp. " + e.pages.join(", ") : ""}</p>`;
  main.innerHTML = head + `
    <nav aria-label="Portfolios in this build"><ul class="toc">${members.map((m) => entryFor(b, m.id).status === "reached"
      ? `<li><a href="#${m.id}">${esc(m.name)}</a></li>`
      : `<li class="locked">${esc(m.name)} <span class="label">· being posted</span></li>`).join("")}</ul></nav>
    ${members.map((m) => {
      const e = entryFor(b, m.id), p = entryFor(prev, m.id);
      const name = `<h2 id="${m.id}-h"><a href="${memberHref(m.id)}">${esc(m.name)}</a></h2>`;
      if (e.status !== "reached") return `<article class="essay" id="${m.id}" aria-labelledby="${m.id}-h">${name}
        <div class="sign-refusal"><p class="label">Being posted</p><p>This portfolio is on its way.</p></div></article>`;
      return `<article class="essay portfolio" id="${m.id}" aria-labelledby="${m.id}-h">${name}
        ${m.qualityImage ? `<div class="pf-quality"><p class="label">${qualityLabel(m)}</p>${qualityPicture(m)}</div>` : ""}
        ${p.status === "reached" ? `<section class="pf-collected" aria-labelledby="${m.id}-b7">
          <p class="pf-divider label" id="${m.id}-b7">COLLECTED WRITINGS // BUILDS 1, 3, 4 &amp; 5 (BUILD 7)</p>
          ${meta(p)}
          <details class="session essay-fold"><summary>Read the collected writings</summary><nav class="essay-jump" aria-label="Sections of ${esc(m.name)}’s collected writings" hidden></nav><div class="prose" data-src="${esc(p.file)}" data-build="7"><p class="empty">Loading…</p></div></details>
        </section>` : ""}
        <section class="pf-conclusion" aria-labelledby="${m.id}-concl-h">
          <p class="pf-new label">BUILD 8 // NEW FOR THIS BUILD</p>
          <h2 id="${m.id}-concl-h">Conclusion</h2>
          ${meta(e)}
          <div class="prose" data-src="${esc(e.file)}" data-build="8"><p class="empty">Loading…</p></div>
        </section>
        <p class="pf-total">BUILD 7 ${(p.words || 0).toLocaleString("en-US")} + CONCLUSION ${e.words.toLocaleString("en-US")} = TOTAL ${((p.words || 0) + e.words).toLocaleString("en-US")} WORDS</p>
      </article>`;
    }).join("")}`;

  const voices = [];
  await Promise.all([...main.querySelectorAll("[data-src]")].map(async (el) => {
    const id = el.closest(".essay").id, m = members.find((x) => x.id === id);
    const bb = el.dataset.build === "7" ? prev : b, ent = entryFor(bb, id);
    try {
      const res = await fetch(href(el.dataset.src));
      if (!res.ok) throw new Error(res.status);
      el.innerHTML = await res.text();
    } catch { el.innerHTML = `<p class="empty">This essay could not be loaded.</p>`; return; }
    if (ent.title && !el.querySelector(".essay-title")) el.insertAdjacentHTML("afterbegin", `<h3 class="essay-title">${esc(ent.title)}</h3>`);
    sectionJump(el, id);
    linkVoices(el);
    const v = annotateEssay(el, ent, { author: m.name, build: bb.n, alsoReads: alsoReads(bb, id, ent) });
    if (bb === b) voices.push([m.name, v]);
  }));
  if (voices.length) {
    const order = members.map((x) => x.name);
    voices.sort((x, y) => order.indexOf(x[0]) - order.indexOf(y[0]));
    main.querySelector(".toc").closest("nav").insertAdjacentHTML("afterend", `<section class="voice-summary" aria-label="Whose voice? conclusions by author" data-key="12">
      <p class="label">WHOSE VOICE? // CONCLUSIONS BY AUTHOR</p>
      <ul>${voices.map(([n, v]) => `<li><span class="vs-name">${esc(n)}</span> <span class="voice-line">${voiceLine(v)}</span></li>`).join("")}</ul>
      <p class="voice-note">counted from quotation marks</p></section>`);
    placeKeyMarkers(main);
  }
  afterBuild(main);
}

// Long essays (Build 7 runs ~3,700 words) are folded; once open, a mono jump list
// lists their section headings. Heading ids get the author prefix so six essays can share a page.
const FOLD_WORDS = 2500;
function sectionJump(prose, id) {
  const hs = [...prose.querySelectorAll(":scope > h3[id]")];
  hs.forEach((h) => { h.id = `${id}-${h.id}`; });
  const nav = prose.closest(".essay-fold")?.querySelector(".essay-jump");
  if (!nav || !hs.length) return;
  nav.innerHTML = `<p class="label">SECTIONS</p><ol>${hs.map((h) => `<li><a href="#${h.id}">${esc(h.textContent)}</a></li>`).join("")}</ol>`;
  nav.hidden = false;
}
function openTo(hash) {
  const t = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!t) return;
  const fold = t.closest(".essay-fold") || t.querySelector(":scope > .essay-fold");
  if (fold) fold.open = true;
  t.scrollIntoView();
}

function renderSources() {
  $("#sources").innerHTML = sources.map((g) => `
    <section class="section" aria-label="${esc(g.group)}">
      <h2>${esc(g.group)}</h2>
      <ul class="biblio">${g.items.map((i) => `<li>${i}</li>`).join("")}</ul>
    </section>`).join("");
}

/* ---------- strings hero (lazy, progressive) ---------- */
function maybeStringsHero() {
  const hero = document.querySelector(".hero[data-strings]");
  if (!hero || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const probe = document.createElement("canvas");
  if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) return;   // static banner stays
  const go = () => import("./hero.js").then((m) => m.mountHero(hero)).catch(() => hero.classList.remove("is-3d"));
  const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 1200 }) : setTimeout(go, 200));
  document.readyState === "complete" ? idle() : addEventListener("load", idle, { once: true });
}

/* ---------- the oracle (Socrates' head), loaded only as it nears the viewport ---------- */
function maybeOracle() {
  const sec = document.querySelector("[data-oracle]");
  if (!sec || !document.documentElement.classList.contains("can-3d")) return;
  const watch = () => new IntersectionObserver(([e], io) => {            // never competes with first paint
    if (!e.isIntersecting) return;
    io.disconnect();
    import("./oracle.js").then((m) => m.mountOracle(sec, href("assets/3d/socrates.glb")))
      .catch(() => document.documentElement.classList.remove("can-3d"));   // fall back to the still
  }, { rootMargin: "400px 0px" }).observe(sec);
  document.readyState === "complete" ? watch() : addEventListener("load", watch, { once: true });
}

/* ---------- boot ---------- */
(() => {                                       // 3D allowed? (motion on + WebGL) -> tall scroll stages
  const c = document.createElement("canvas");
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && (c.getContext("webgl2") || c.getContext("webgl")))
    document.documentElement.classList.add("can-3d");
})();
mountLabOpening();
renderChrome();
mountAnalysis();
mountSound();
mountSign();
maybeStringsHero();
maybeOracle();
({ home: renderHome, essays: renderEssaysIndex, team: renderTeam, member: renderMember, build: renderBuild, sources: renderSources, journals: renderJournals }[page] || (() => {}))();
placeKeyMarkers();                               // after the page has rendered (markers show only in Analysis Mode)

