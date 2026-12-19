// Team Dolores — the ONE data file. Every page renders from this.
//
// Posting an essay:
//   1. save its text, copied exactly, to content/build-N/<member>.html
//   2. add (or flip) its entry under that build's `entries` below to status: "reached"
//   3. set the build's own `status` to "reached" once any entry is posted
//
// Status values: "reached" (posted) · "near" (due soon, show teaser) · "locked" (not yet).
// A member with no entry for a build counts as locked.

export const site = {
  team: "Team Dolores",
  course: "HONORS 241 · What Westworld Teaches us about Being Human",
  term: "Fall 2026",
  professor: "Prof. George Hoffmann",
  gsi: "Israa Khalifa",
  reading: "Plutarch, Socrates’ Daimonion (On the Sign of Socrates), trans. Russell",
  show: "Westworld, Season 1",
  epigraph: {
    // Verbatim from the passage quoted in Mia's Build 1 essay.
    text: "The human soul, with all its countless puppet-strings of impulse, is by far the most sensitive machine of all.",
    cite: "Plutarch, Socrates’ Daimonion, 104",
  },
};

// Six hosts (first names only; see the privacy rule in CLAUDE.md). Each member page is a Delos host profile.
// Any field left null / empty renders as "AWAITING CALIBRATION". Never invent these: fill only what members send.
//   designation  host alias, chosen by the member
//   generation   same for everyone
//   origin       "Point of origin", state level only
//   coreDrive    "Core drive", intended major
//   aberration   "Known aberration": the member's fun fact, verbatim (S1 Delos techs log hosts' "aberrant behavior")
//   attributes   "Attribute matrix", exactly three { name, value 1–20 }, names from the show's attribute tablet:
//                Bulk Apperception, Candor, Vivacity, Curiosity, Humor, Courage, Loyalty, Patience, Imagination
//   reverie      "Reverie", one line: { believed: "…", now: "…" }  ->  "I believed … → Now I think …"
//   quality      the member's quality of consciousness (from Build 6 / `positions`)
//   journal      content/journals/<id> WITHOUT extension, or null: the class journal ("Diagnostic sessions"), one
//                <article data-date="YYYY-MM-DD"> per entry, copied verbatim. Set it and drop in the file; pages render from it.
//   qualityImage images/qualities/<id> WITHOUT extension (.avif + .jpg, 1200×800, grayscale): the member's
//                AI-generated quality-of-consciousness image; qualityAlt = its alt text (checked against the image)
//   photo        images/members/<id> WITHOUT extension (tools/photo.py writes .avif + .jpg) or null;
//                ONE photo per member (team decision, Nov 17); caption "HOST CAPTURE // NAME".
const GEN = "First-year host · Class of 2030";
const blank = { designation: null, generation: GEN, origin: null, coreDrive: null, aberration: null, attributes: [], reverie: null, photo: null, quality: null, qualityImage: null, qualityAlt: null, journal: null };
export const members = [
  { ...blank, id: "kenna",  name: "Kenna", quality: "Deliberation", designation: "Teddy", origin: "Michigan", photo: "images/members/kenna",
    coreDrive: "Biology Health and Society, Pre-Law", aberration: "I have double jointed thumbs",
    qualityImage: "images/qualities/kenna", qualityAlt: "A robed man in a ruined classical courtyard prunes the tangled roots of a bright young tree." },
  { ...blank, id: "max",    name: "Max", quality: "Reflexivity", designation: "Bernard", origin: "Michigan",
    photo: "images/members/max",
    coreDrive: "Neuroscience", aberration: "I can solve a rubiks cube",
    journal: "content/journals/max", qualityImage: "images/qualities/max", qualityAlt: "Socrates stops mid-stride in a stone street while his companions hurry on; a faint face above him is tied to his chest by a thread of light, and a puddle reflects his face." },
  { ...blank, id: "mia",    name: "Mia", quality: "Phenomenality", designation: "Akecheta", origin: "Massachusetts", photo: "images/members/mia",
    coreDrive: "Earth and Environmental Studies; Program in the Environment", aberration: "I’ve been to 28 countries",
    qualityImage: "images/qualities/mia", qualityAlt: "A burst of light, an eye, a lens, a glowing sphere and two crystal shapes lead in sequence toward a robed figure, flanked by temples, shields and scrolls." },
  { ...blank, id: "alexis", name: "Alexis", quality: "Reconsolidation", designation: "Logan", origin: "Michigan", photo: "images/members/alexis",
    coreDrive: "Biology and Psych", aberration: "My whole family (mom, dad, sister) went to U of M.",
    qualityImage: "images/qualities/alexis", qualityAlt: "Branching threads of light form an infinity loop that crosses at a bright geometric star, with scrolls and temples on one side and shattered fragments on the other." },
  { ...blank, id: "meer",   name: "Meer", quality: "Narration", designation: "Maeve", origin: "Michigan", photo: "images/members/meer",
    coreDrive: "Biochemistry", aberration: "I have a scar on my forehead",
    journal: "content/journals/meer", qualityImage: "images/qualities/meer", qualityAlt: "Three panels: a man walks a stepping-stone path beneath a sphere of memories, a winged figure guides him by the shoulder, and he sits meditating beneath a radiant circle." },
  { ...blank, id: "leo",    name: "Leo", designation: "Dolores", quality: "Reconsolidation", origin: "New Jersey", photo: "images/members/leo",
    coreDrive: "Economics", aberration: "I know how to DJ",
    qualityImage: "images/qualities/leo", qualityAlt: "A bearded man raises his hand to refuse an offered bag of coins beneath a translucent head filled with memories, while men rest along a winding stair to a temple and a woman beside a serpent reaches for an apple." },
];

// Builds 1–8. Builds 2 and 6 are team builds (one entry, id "team").
// `due` is an ISO date string ("2026-12-04") or null.
// `pages` are the Plutarch page refs cited in the essay (for Analysis Mode).
// `words` counts the essay body, not the opening quotation.
// `sources` and `episodes` (Westworld S1 episodes cited, e.g. "S1E10 The Bicameral Mind") feed Analysis Mode.
// `themeLink` (optional) links one word of the theme on the build page (Build 7: "Log" -> Diagnostics).
// `claim` is the essay's own thesis sentence, copied verbatim. A past-due build with no post for a member
// shows "Being posted" (computed in js/site.js from `due`); future ones stay "Locked".
export const builds = [
  {
    n: 1, title: null, theme: "Engagement with a short passage", team: false, due: "2026-09-11", status: "reached",
    entries: {
      kenna: { status: "reached", title: null, file: "content/build-1/kenna.html", words: 730,
             pages: ["83", "99", "108", "109", "111"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell"], episodes: [],
             claim: "Yet underlying this framework is a subtle psychological tactic: Plutarch preys on the reader's conscious dreams of greatness to motivate the common man to transcend his ordinary nature." },
      max: { status: "reached", title: null, file: "content/build-1/max.html", words: 686,
             pages: ["92", "92–93", "104"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell"], episodes: [],
             claim: "Did Socrates actually have reliable access to his own mind, or did he do something far more ordinary: settle on a story he could live with because the real reason was never something he could see in the first place?" },
      mia: { status: "reached", title: null, file: "content/build-1/mia.html", words: 737,
             pages: ["104", "104–105", "105"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell"], episodes: [],
             claim: "According to Plutarch then, self-awareness is one’s ability to recognize when one’s emotions are shaping thought and action." },
      leo: { status: "reached", title: null, file: "content/build-1/leo.html", words: 742,
             pages: ["98", "98–99", "99"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell"], episodes: [],
             claim: "Epaminondas argues that, in this way, one can train the mind to have more control over impulses and desires, though whether this “training” is a causal process or simply how he explains virtues he already had remains an open question." },
      meer: { status: "reached", title: null, file: "content/build-1/meer.html", words: 764,
             pages: ["108", "108–109", "109"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell"], episodes: [],
             claim: "In the story of Socrates' Daimonion, Plutarch encourages people to suppress emotions to cultivate intelligence, using Timcharus' vision to portray emotion as harmful through contrasting imagery and language between destructive emotions and secure intellect." },
      alexis: { status: "reached", title: null, file: "content/build-1/alexis.html", words: 707,
             pages: ["91", "97"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "Jaynes, The Origin of Consciousness in the Breakdown of the Bicameral Mind (course reading; cited as “Jayne's idea of consciousness”)"], episodes: [],
             claim: "Instead, Socrates’ Daimonion suggests that freedom may not require complete control over the forces that shape us." },
    },
  },
  {
    n: 2, title: null, theme: "Applying the team reading to Westworld", team: true, due: "2026-09-25", status: "reached",
    entries: {
      // Copied verbatim from the team's final Build 2 PDF (bibliography moved to `sources` below).
      // The essay quotes no page numbers; `pages` are the Plutarch passages it discusses.
      team: { status: "reached", title: null, file: "content/build-2/team.html", words: 933,
              pages: ["91", "98–99", "104–105", "111"],
              sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "Westworld, Season 1"],
              episodes: ["S1E7 Trompe L’Oeil", "S1E10 The Bicameral Mind"],
              claim: "Plutarch therefore leaves open whether Socrates’s intellect truly directs his actions, or whether the sense of consciously choosing is just the mind’s interpretation of a decision already made by other forces." },
    },
  },
  {
    n: 3, title: null, theme: "Thematic analysis", team: false, due: "2026-10-09", status: "reached",
    entries: {
      leo: { status: "reached", title: null, file: "content/build-3/leo.html", words: 722,
             pages: ["98", "98–99", "104", "108"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell"], episodes: [],
             claim: "If experiences shape desires without conscious choice, perhaps consciousness does not initiate change but rather recognizes and influences a process already underway." },
      mia: { status: "reached", title: "A Phenomenological Experience of Socrates’ Daimonion", file: "content/build-3/mia.html", words: 774,
             pages: ["91", "104", "105"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell"], episodes: [],
             claim: "Phenomenality thus demonstrates that consciousness is not limited to bodily sensation or internally generated thought, but includes what it is like to encounter and respond to experiences that appear to come from beyond the self." },
      max: { status: "reached", title: null, file: "content/build-3/max.html", words: 721,
             pages: ["91", "92", "98", "99", "100", "105", "106", "109"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell"], episodes: [],
             claim: "He uses reflexivity to mark where they run out: a mind disturbed in the middle of acting has to attend to its own state before it can act." },
      meer: { status: "reached", title: null, file: "content/build-3/meer.html", words: 768,
             pages: ["85", "92–93", "97", "101", "112", "119"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell"], episodes: [],
             claim: "Through the lens of narration, Plutarch argues that consciousness requires active decision-making aimed at a larger long-term goal." },
      kenna: { status: "reached", title: "Deliberation in On Socrates' Personal Deity", file: "content/build-3/kenna.html", words: 728,
             pages: ["92", "112–113"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell"], episodes: [],
             claim: "Their disagreement exposes several different models of consciousness: one in which intellect directs action, another in which logic merely rationalizes non‑conscious processes, and a third combination of the two." },
      alexis: { status: "reached", title: null, file: "content/build-3/alexis.html", words: 849,
             pages: ["91", "99"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell"], episodes: [],
             claim: "Their freedom to create their own fate therefore lies not necessarily in controlling what happens to them, but in determining how those experiences assimilate into who they are." },
    },
  },
  {
    n: 4, title: null, theme: "Objection & modification", team: false, due: "2026-10-23", status: "reached",
    entries: {
      leo: { status: "reached", title: null, file: "content/build-4/leo.html", words: 658,
             pages: ["98", "98–99", "99", "108"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell"], episodes: [],
             claim: "However, I now think consciousness may influence his character less by controlling individual decisions and more by helping him develop habits that shape his future behavior." },
      mia: { status: "reached", title: null, file: "content/build-4/mia.html", words: 757,
             pages: ["97", "99", "103", "104–105", "113"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell"], episodes: [],
             claim: "Phenomenality does not guarantee correct understanding, but discipline shapes the relationship between felt experience and response." },
      max: { status: "reached", title: null, file: "content/build-4/max.html", words: 756,
             pages: ["91", "104", "105", "108–109", "109", "111", "112"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell"], episodes: [],
             claim: "However, if one considers how Plutarch uses reflexivity in order to show a soul consulting its own intellect at the moment trained habit stops acting for it, one can begin to see how reflexivity might allow consciousness to intervene in the stream of physical causality to influence its course." },
      meer: { status: "reached", title: null, file: "content/build-4/meer.html", words: 769,
             pages: ["83", "92", "93", "108", "110", "112"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell"], episodes: [],
             claim: "From consciousness, not being impulse, to a person requiring their own intellect separate from a daimon, and finally needing to use their intellect to a large extent, consciousness can still allow one to make their own decisions to reach their goal." },
      kenna: { status: "reached", title: "Objections to Deliberation in On Socrates' Personal Deity", file: "content/build-4/kenna.html", words: 727,
             pages: ["92", "93", "99", "112–113"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell"], episodes: [],
             claim: "Freedom, therefore, is not merely a momentary choice made in response to an impulse; it is the cumulative product of long-term mental discipline that transforms the nature of impulse itself." },
      alexis: { status: "reached", title: null, file: "content/build-4/alexis.html", words: 732,
             pages: ["92", "93", "96", "99", "104"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell"], episodes: [],
             claim: "However, if one considers how Plutarch uses reconsolidation in order to consciously re-evaluate a past memory or unconscious urge, one can begin to see how reconsolidation could modify their unconscious response to those experiences." },
    },
  },
  {
    n: 5, title: null, theme: "Compare & contrast", team: false, due: "2026-11-06", status: "reached",
    entries: {
      leo: { status: "reached", title: null, file: "content/build-5/leo.html", words: 747,
             pages: ["98–99", "99", "108"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "John Milton, Paradise Lost, Book IX (cited IX.708–709)"], episodes: [],
             claim: "However, while Plutarch presents consciousness as a possible way to develop control over these influences, Milton shows how conscious reasoning can itself become influenced by temptation." },
      mia: { status: "reached", title: null, file: "content/build-5/mia.html", words: 740,
             pages: ["92", "104", "109"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "Scarry, “The Interior Structure of the Artifact” (pp. 290, 307)"], episodes: [],
             claim: "Read together, their arguments reveal that consciousness is not simply the relationship between internal experience and external influences, but a cycle in which each continually shapes and reshapes the other." },
      max: { status: "reached", title: null, file: "content/build-5/max.html", words: 769,
             pages: ["92", "93"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "Descartes, Meditations, Second Meditation (pp. 20–22)"], episodes: [],
             claim: "In both cases the object settles nothing by itself, and what turns it into knowledge or action is the subject looking back at its own state, which is what I call reflexivity." },
      meer: { status: "reached", title: null, file: "content/build-5/meer.html", words: 779,
             pages: ["96", "98", "100", "112"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "Plato, Phaedo (cited 65e-d, 80d-81t, 107c-d, 114c)"], episodes: [],
             claim: "Both Plutarch and Plato believe narrative consciousness (the ability to choose actions that lead to a virtuous soul in the long term) is necessary in becoming virtuous." },
      kenna: { status: "reached", title: "Deliberation in On Socrates' Personal Deity and Paradise Lost", file: "content/build-5/kenna.html", words: 724,
             pages: ["84", "99"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "John Milton, Paradise Lost, Book IX (cited IX.767)"], episodes: [],
             claim: "Their combined perspectives imply all people are capable of choosing their paths in life; however, the capability to do so exists on a spectrum." },
      alexis: { status: "reached", title: null, file: "content/build-5/alexis.html", words: 858,
             pages: ["99"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "John Milton, Paradise Lost (cited 581-585)"], episodes: [],
             claim: "While these stories are very different, Plutarch and Milton both show that instantaneous choices do not decide whether you have conscious agency." },
    },
  },
  {
    // labelled "Conclusion" (assignment requirement) so the professor can find it; `subtitle` names the author
    n: 6, title: "Conclusion", subtitle: "Build 6 · Team Dolores", theme: "Team conclusion", team: true, due: "2026-11-20", status: "reached",
    entries: {
      // Copied verbatim from content the team sent Nov 21 (header lines skipped). The essay quotes nothing and cites
      // no page numbers; `pages` are the Plutarch passages it discusses: Socrates stopping in the street (91–92),
      // with the sneeze (92), Epaminondas refusing wealth (98–99), the soul yielding to its guide (104–105).
      team: { status: "reached", title: null, file: "content/build-6/team.html", words: 765,
              pages: ["91–92", "98–99", "104–105"],
              sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "John Milton, Paradise Lost", "Descartes, Meditations (the wax, Second Meditation)",
                        "Scarry, “The Interior Structure of the Artifact”", "Plato, Phaedo"],
              episodes: [],
              claim: "Through Epaminondas and Socrates, Plutarch seems to show deliberation and reconsolidation retraining impulses over time, reflexivity taking over when that training fails, phenomenality turning something felt as outside the self into inner experience, and narration taking those changes to create a life of virtue, which together point toward a nonreductive theory of consciousness." },
    },
  },
  { n: 7, title: null, theme: "Personal reflections: transitions from the Log", team: false, due: "2026-12-11", status: "reached",
    themeLink: { word: "Log", href: "journals/index.html" }, entries: {
      kenna: { status: "reached", title: null, file: "content/build-7/kenna.html", words: 3712,
             pages: ["83", "84", "92", "93", "99", "108", "109", "111", "112–113"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "John Milton, Paradise Lost, Book IX (cited IX.767)", "Scarry, The Body in Pain", "Larmore, The Practices of the Self"], episodes: [],
             claim: "Together, Plutarch and Milton lead me to see deliberation as a tool for all people to use and become more consciously free through the practice of restraint." },
      max: { status: "reached", title: null, file: "content/build-7/max.html", words: 3764,
             pages: ["91", "92–93", "98", "99", "100", "104", "105", "106", "108–109", "111", "112"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "Descartes, Meditations, Second Meditation (pp. 20–22)", "Scarry, The Body in Pain", "Larmore, The Practices of the Self", "Westworld, Season 1"], episodes: [],
             claim: "Consciousness takes hold of physical causes at a specific point: the pause between a bodily input and the body's response, where the mind, by reading its own state, finds somewhere to stand outside the stream of causes and decides which way the input will push." },
      mia: { status: "reached", title: null, file: "content/build-7/mia.html", words: 3763,
             pages: ["91", "92", "97", "99", "103", "104–105", "109", "113"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "Scarry, “The Interior Structure of the Artifact” (pp. 290, 307)", "Westworld, Season 1"], episodes: [],
             claim: "Consciousness is therefore an ongoing cycle in which individuals are shaped by the world while simultaneously reshaping it through their experiences." },
      alexis: { status: "reached", title: null, file: "content/build-7/alexis.html", words: 3688,
             pages: ["91", "92", "93", "96", "99", "104"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "John Milton, Paradise Lost (cited 581-585)", "Westworld, Season 1"], episodes: [],
             claim: "Ultimately, reconsolidation takes unconscious drives, external influences, and even catastrophic mistakes and subjects them to conscious evaluation, creating an elastic and ever-changing unconscious over time." },
      meer: { status: "reached", title: null, file: "content/build-7/meer.html", words: 3986,
             pages: ["83", "85", "92–93", "96", "97", "98", "100", "101", "108–109", "110", "112", "119"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "Plato, Phaedo (cited 65e-d, 80d-81t, 107c-d, 114c)", "John Milton, Paradise Lost"], episodes: [],
             claim: "Both believe that after attaining virtue, narrative consciousness is less necessary." },
      leo: { status: "reached", title: "Learning to Shape Who I Am", file: "content/build-7/leo.html", words: 3548,
             pages: ["98–99", "104", "108"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "John Milton, Paradise Lost, Book IX (cited IX.708–709, IX.758–759)", "Hegel, The Phenomenology of Spirit (master-slave dialectic)"], episodes: [],
             claim: "I now think consciousness may also give me the ability to reconsider and gradually reshape who I am." },
    } },
  { n: 8, title: null, theme: "Overall conclusion", team: false, due: "2026-12-18", status: "reached",
    // portfolio: the Build 8 page shows each member's quality image, Build 7 (collected Builds 1, 3, 4 & 5) and the
    // Conclusion (marked as the new work); the assignment's epigraph is shown small and italic at the top
    portfolio: true,
    epigraph: { text: "This whole world is a story. I've read every page except the last one. I need to find out how it ends.", cite: "The Man in Black, S1E4 “Dissonance Theory”" },
    entries: {
      kenna: { status: "reached", title: null, file: "content/build-8/kenna.html", words: 435,
             pages: ["99"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "John Milton, Paradise Lost", "Dennett (named)"], episodes: [],
             claim: "However, Plutarch’s work implies a relational consciousness capable of stemming into multiple different versions of self." },
      max: { status: "reached", title: null, file: "content/build-8/max.html", words: 747,
             pages: ["91", "92", "99"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "Dennett, Consciousness Explained (multiple-drafts model, named)", "Kenna, Build 7", "Meer, Build 7", "Leo, Build 7", "Alexis, Build 7", "Mia, Build 7 (paraphrased)"], episodes: [],
             claim: "Notwithstanding that reservation, to the extent that reflexivity holds up, consciousness may escape purely physical causation by adding a level at which meaning, goals, and self-understanding do real work." },
      leo: { status: "reached", title: null, file: "content/build-8/leo.html", words: 833,
             pages: ["99"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "John Milton, Paradise Lost", "Dennett, Consciousness Explained (multiple-drafts model, named)"], episodes: [],
             claim: "Perhaps freedom lies not in our ability to control the experiences that shape us, but in our ability to reconsider their significance and use our understanding of who we want to become to influence our future behavior." },
      mia: { status: "reached", title: null, file: "content/build-8/mia.html", words: 613,
             pages: [], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "Scarry, “The Interior Structure of the Artifact”"], episodes: [],
             claim: "Together, these ideas offer a non-reductive account of consciousness." },
      alexis: { status: "reached", title: null, file: "content/build-8/alexis.html", words: 335,
             pages: [], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "John Milton, Paradise Lost", "Dennett, Consciousness Explained (multiple-drafts model, named)", "Libet et al., “Time of Conscious Intention To Act” (named)"], episodes: [],
             claim: "Instead, Plutarch’s reconsolidation points to how consciousness, through looking back and reworking the meaning of our experiences, can shape the brain and our actions." },
      meer: { status: "reached", title: null, file: "content/build-8/meer.html", words: 400,
             pages: ["85", "97"], sources: ["Plutarch, Socrates’ Daimonion, trans. Russell", "Plato, Phaedo"], episodes: [],
             claim: "Through the mind having a specific goal of virtue, it guides the brain to actions that will lead to that result, which goes against the reductionist idea that the brain completely controls the mind." },
    } },
];

// Humor: the team's jokes and favorite character lines for the home page. Left empty on purpose:
// the team fills these in. Quote lines exactly; no invented quotes.
// jokes:  ["…"]
// quotes: [{ text: "…", who: "Dr. Ford", episode: "S1E1 The Original" }]
export const humor = { jokes: [], quotes: [] };

// The three acts of the home page, as Analysis Mode labels them. Questions are SITE FRAMING drawn from CLAUDE.md
// (the concept and the draft thesis), pending team approval. `pages` = the Plutarch passages each act stages;
// the builds that "answer" an act are computed: every posted essay citing one of those pages.
export const acts = [
  { id: "I",   question: "Is the guiding voice inside or outside?",          pages: ["91", "92", "104", "104–105"] },
  { id: "II",  question: "Can repetition train a mind into freedom?",       pages: ["98", "98–99", "99"] },
  { id: "III", question: "When does a host start to notice the strings?",  pages: ["108", "108–109", "109"] },
];

// THE KEY: a reference log of every symbol on the site (keys/index.html, and KEY nn markers in Analysis Mode).
//   onSite     where it appears, with a link to that spot (paths from the site root)
//   westworld  Season 1 reference only; no show quotes unless copied from our essays
//   plutarch   page refs
//   builds     builds + first names whose essays discuss it (found by searching content/ for the symbol's
//              terms and cited pages, Nov 14, 2026; Kenna's and Alexis's Builds 1–5 added Nov 19; Build 6 Nov 21)
//   note       optional hint for the team (may be null)
//   meaning    TEAM-WRITTEN paragraph; null until the team writes it ("AWAITING ANNOTATION // TEAM DOLORES")
export const symbols = [
  { id: "key-01", number: "01", name: "The player piano",
    onSite: [{ label: "Home, Act II // The Loop", href: "index.html#act2-heading" }, { label: "Essays page", href: "essays/index.html" }],
    westworld: "The saloon player piano (S1)", plutarch: [],
    builds: [],
    note: "The punched roll as an outside voice (bicameral) versus a player who owns the music (unicameral).",
    meaning: null },
  { id: "key-02", number: "02", name: "The gold strings",
    onSite: [{ label: "Home hero", href: "index.html#welcome-heading" }],
    westworld: null, plutarch: ["104–105"],
    builds: [{ n: 1, members: ["Kenna", "Max", "Mia"] }, { n: 2, members: ["Team"] }, { n: 3, members: ["Leo", "Mia", "Max", "Kenna"] }, { n: 4, members: ["Mia", "Max", "Alexis"] }, { n: 5, members: ["Mia", "Alexis"] }, { n: 6, members: ["Team"] }],
    note: null,
    meaning: null },
  { id: "key-03", number: "03", name: "Socrates printed in layers (DELOS // FABRICATION)",
    onSite: [{ label: "Home, Act I", href: "index.html#oracle-heading" }],
    westworld: "Host fabrication (S1)", plutarch: ["92", "104", "108–109"],
    builds: [{ n: 1, members: ["Kenna", "Max", "Mia", "Meer"] }, { n: 2, members: ["Team"] }, { n: 3, members: ["Leo", "Mia", "Max", "Meer", "Kenna"] }, { n: 4, members: ["Leo", "Mia", "Max", "Meer", "Kenna", "Alexis"] }, { n: 5, members: ["Leo", "Mia", "Max"] }, { n: 6, members: ["Team"] }],
    note: null,
    meaning: null },
  { id: "key-04", number: "04", name: "The Sign: the gold cursor that refuses locked builds",
    onSite: [{ label: "Every page, with a mouse; try a locked build", href: "essays/index.html" }],
    westworld: null, plutarch: ["91–92"],
    builds: [{ n: 1, members: ["Max", "Alexis"] }, { n: 2, members: ["Team"] }, { n: 3, members: ["Mia", "Max", "Meer", "Kenna", "Alexis"] }, { n: 4, members: ["Leo", "Mia", "Max", "Meer", "Kenna", "Alexis"] }, { n: 5, members: ["Mia", "Max"] }, { n: 6, members: ["Team"] }],
    note: null,
    meaning: null },
  { id: "key-05", number: "05", name: "Analysis Mode",
    onSite: [{ label: "The ANALYSIS button in every page header (or type “analysis”)", href: "index.html" }],
    westworld: "The “analysis” command used on hosts (S1)", plutarch: [],
    builds: [],
    note: null,
    meaning: null },
  { id: "key-06", number: "06", name: "The lab opening question",
    onSite: [{ label: "Home, the opening (once per visit)", href: "index.html" }],
    westworld: "S1E1", plutarch: [],
    builds: [],
    note: null,
    meaning: null },
  { id: "key-07", number: "07", name: "The starfield of hosts",
    onSite: [{ label: "Hosts", href: "team/index.html" }, { label: "Home, Act III // Awakening", href: "index.html#act3-heading" }],
    westworld: null, plutarch: ["108–109"],
    builds: [{ n: 1, members: ["Kenna", "Mia", "Leo", "Meer"] }, { n: 3, members: ["Leo", "Max"] }, { n: 4, members: ["Leo", "Max", "Meer"] }, { n: 5, members: ["Leo", "Mia"] }],
    note: null,
    meaning: null },
  { id: "key-08", number: "08", name: "The pigs on the 404 page",
    onSite: [{ label: "The 404 page", href: "404.html" }, { label: "Home, the Boxmakers Street test", href: "index.html#boxmakers" }],
    westworld: null, plutarch: ["91–92"],
    builds: [{ n: 1, members: ["Alexis"] }],
    note: null,
    meaning: null },
  { id: "key-09", number: "09", name: "“The Bicameral Mind” title",
    onSite: [{ label: "Home hero", href: "index.html#welcome-heading" }],
    westworld: "S1E10", plutarch: [],
    builds: [],
    note: null,
    meaning: null },
  { id: "key-10", number: "10", name: "The reverie glitch on star hovers",
    onSite: [{ label: "Hosts: hover a star", href: "team/index.html" }],
    westworld: "Reveries (S1E1)", plutarch: [],
    builds: [],
    note: null,
    meaning: null },
  { id: "key-11", number: "11", name: "The attribute matrix on host profiles",
    onSite: [{ label: "Host profiles", href: "members/max.html" }],
    westworld: "Maeve’s attribute tablet (S1E6)", plutarch: [],
    builds: [],
    note: null,
    meaning: null },
  { id: "key-12", number: "12", name: "Whose voice?",
    onSite: [{ label: "Analysis Mode on any essay (e.g. Build 1)", href: "essays/build-1/index.html" }],
    westworld: "The analysis mode hosts are questioned in (S1)", plutarch: ["104 (Simmias: “a perception of a voice”)"],
    builds: [{ n: 1, members: ["Max", "Mia", "Leo", "Alexis"] }, { n: 3, members: ["Mia", "Max", "Meer"] }, { n: 4, members: ["Max", "Meer"] }],
    note: "Quoted words vs. the writer’s own: the bicameral voice and the self.",
    meaning: null },
  { id: "key-13", number: "13", name: "τὸ δαιμόνιον in Greek",
    onSite: [{ label: "Home hero", href: "index.html#welcome-heading" }, { label: "The 404 page", href: "404.html" }],
    westworld: null, plutarch: [],
    builds: [{ n: 1, members: ["Max", "Leo", "Meer", "Alexis"] }, { n: 2, members: ["Team"] }, { n: 3, members: ["Mia", "Kenna", "Alexis"] }, { n: 4, members: ["Max", "Kenna", "Alexis"] }, { n: 5, members: ["Mia", "Max"] }, { n: 6, members: ["Team"] }],
    note: null,
    meaning: null },
  { id: "key-14", number: "14", name: "Gold as the only color",
    onSite: [{ label: "Site-wide: links, strings, stars, the Sign", href: "index.html" }],
    westworld: null, plutarch: [],
    builds: [],
    note: null,
    meaning: null },
  { id: "key-15", number: "15", name: "The Boxmakers Street test",
    onSite: [{ label: "Home, Act II", href: "index.html#boxmakers" }],
    westworld: null, plutarch: ["91–92"],
    builds: [{ n: 1, members: ["Alexis"] }, { n: 2, members: ["Team"] }, { n: 3, members: ["Mia", "Max", "Kenna", "Alexis"] }, { n: 4, members: ["Max", "Kenna"] }, { n: 6, members: ["Team"] }],
    note: null,
    meaning: null },
];

// Core positions: each claim is copied verbatim from Build 6 (the team conclusion), labelled with its quality of
// consciousness, and linked to the members whose Builds 3–5 developed it (checked in content/, Nov 21, 2026).
export const positions = [
  { quality: "Reconsolidation", build: 6, members: ["leo", "alexis"],
    claim: "Ultimately, reconsolidation suggests that consciousness can influence how our unconscious impulses develop over time, even if it does not fully determine where those impulses come from." },
  { quality: "Deliberation", build: 6, members: ["kenna"],
    claim: "Freedom, therefore, exists on a spectrum and is the product of long-term mental discipline that causes impulses to match deeper second-order desires." },
  { quality: "Reflexivity", build: 6, members: ["max"],
    claim: "If training shapes most of what we do, reflexivity may take over in the pause where training runs out." },
  { quality: "Phenomenality", build: 6, members: ["mia"],
    claim: "These ideas suggest that consciousness is not strictly internal or self-generated, but emerges as individuals experience and transform their surroundings." },
  { quality: "Narration", build: 6, members: ["meer"],
    claim: "Both suggest that consciousness can help shape who we become over time, even if repeated practice eventually makes virtuous actions feel more natural." },
];

// The Chasm: shared bibliography + asset credits. The Build 2 group is copied verbatim from the team PDF;
// its Plutarch entry (Russell, Selected Essays and Dialogues, Oxford UP, 1993) matches "Primary texts".
export const sources = [
  {
    group: "Primary texts",
    items: [
      "Plutarch. <i>Socrates’ Daimonion</i> (<i>On the Sign of Socrates</i>). Translated by D. A. Russell. In <i>Plutarch: Selected Essays and Dialogues</i>. Oxford: Oxford University Press, 1993.",
      "<i>Westworld</i>, Season 1. Created by Jonathan Nolan and Lisa Joy. HBO, 2016.",
    ],
  },
  // Season 1 only (CLAUDE.md): the Westworld entry's "Season two, “The Door.” April 22-June 24, 2018." clause was
  // removed from the team's citation on Nov 14, 2026. Everything else is copied verbatim from the Build 2 PDF.
  {
    group: "Build 2 bibliography (team)",
    items: [
      "Aristotle. <i>Topics</i>. C. 330 BCE. <i>Metaphysics</i>. C. 350 BCE. <i>The Basic Works of Aristotle</i>. Ed. Richard McKeon. New York: Random House, 1941.",
      "Augustine of Hippo, Saint. <i>Confessiones</i>. 398. Trans. F. J. Sheed. <i>The Confessions of St. Augustine.</i> New York: Sheed &amp; Ward, 1943.",
      "Baars, Bernard J. “The Global Workspace Theory of Consciousness Predictions and Results.” <i>The Blackwell Companion to Consciousness.</i> Eds. Susan Schneider and Max Velmans. 2nd edn. Oxford: B. Blackwell, 2017. 229-42",
      "<i>The Bhagavad Gita: Krishna’s Counsel in Time of War.</i> Trans. Barbara Stoler Miller. New York: Bantam, 1986.",
      "<i>The Bhagavad Gita.</i> Trans. Shri Purohit Swami. New York: Vintage 1977.",
      "Bloom, Paul. “Being in Time: How Much Should We Value the Past, Present, and Future.” <i>New Yorker,</i> 9 July 2021.",
      "Chomsky, Noam. Interview in <i>Is the Man Who Is Tall Happy?</i> Michel Gondry. 2013.",
      "Dennett, Daniel. <i>Consciousness Explained.</i> Boston: Little, Brown &amp; Co, 1991.",
      "Descartes, René. <i>Meditations</i>. 1641. <i>The Philosophical Writings.</i> 3 vols. Trans. John Cottingham, Robert Stoothoff, and Dugald Murdoch. Cambridge: Cambridge University Press, 1985.",
      "Elias, Norbert. <i>Die höfische Gesellschaft.</i> 1933. Frankfurt: Suhrkamp, 1983. <i>The Court Society.</i> Trans. Edmund Jephcott. New York: Pantheon, 1969; Dublin: University College Dublin Press, 2006.",
      "-----------. <i>Die Gesellschaft des Individuen.</i> 1939. Frankfurt: Suhrkamp, 1987. <i>The Society of Individuals.</i> Trans. Edmund Jephcott. Oxford: B. Blackwell, 1991.",
      "-----------, with Dunning, Eric. <i>The Quest for Excitement: Sport and Leisure in the Civilizing Process.</i> Oxford: Blackwell, 1986.",
      "Fanon, Frantz. <i>Peau noire, masques blancs.</i> Paris: Seuil, 1952. Trans. Charles Lam Markmann. <i>Black Skin, White Masks.</i> New York: Grove, 1967.",
      "-----------. <i>Les Damnés de la terre.</i> Paris: F. Maspero, 1961. Trans. Constance Farrington. The <i>Wretched of The Earth.</i> Preface by Jean-Paul Sartre. New York: Grove, 1963.",
      "Gell, Alfred. <i>Art and Agency: An Anthropological Theory.</i> Oxford: Clarendon Press; New York: Oxford University Press, 1989.",
      "Halligan, Peter &amp; Oakley, David A. \"What If Consciousness Is Just a Product of Our Non-Conscious brain?” <i>The Conversation</i>, 20 December 2018.",
      "Hegel, Georg Wilhelm Friedrich. <i>Phänomenologie des Geistes.</i> Bamberg and Würzburg: J. A. Goebhardt, 1807. Trans. Terry Pinkard. <i>The Phenomenology of Spirit.</i> Cambridge: Cambridge University Press, 2019. Trans. A.V. Miller. <i>Hegel’s Phenomenology of Spirit.</i> Oxford: Oxford University Press, 1976.",
      "Horn, Tina. “What the Rape Scenes in Westworld Say about Rape Culture.” <i>Refinery</i> 29, 4 December 2016.",
      "Huxley, Thomas H. “On the Hypothesis That Animals Are Automata, and Its History.” <i>Fortnightly Review</i> 16 (1874): 555-80.",
      "Iacoboni, Marco. <i>Mirroring People: The New Science of How We Connect with Others.</i> New York: Farrar, Strauss, and Giroux, 2008.",
      "Jackson, Frank. “Epiphenomenal Qualia.” <i>Philosophical Quarterly</i> 32 (1982): 127–36.",
      "Jaynes, Julian. <i>The Origin of Consciousness in the Breakdown of the Bicameral Mind.</i> Boston: Houghton Mifflin, 1976.",
      "Kalfrin, Valerie. “Westworld and the Power of Repetition.” <i>Final Draft,</i> 2 December 2016.",
      "Kant, Immanuel. “Conjectural Beginning of Human History.” 1786. <i>Toward Perpetual Peace and Other Writings.</i> Ed. Pauline Kleingeld. New Haven: Yale University Press, 2006.",
      "Larmore, Charles. <i>Les Pratiques du moi.</i> Paris: PUF, 2004. Trans. Sharon Bowman. <i>The Practices of the Self.</i> Chicago: University of Chicago Press, 2010.",
      "Lemoine, Blake. “Is LaMDA Sentient? An Interview,” <i>The Medium,</i> 11 June 2022.",
      "Libet, B., Gleason, C. A.. Wright, E. W., &amp; Pearl, D. K. “Time of Conscious Intention To Act in Relation to Onset of Cerebral Activities (Readiness-Potential); The Unconscious Initiation of a Freely Voluntary Act.” <i>Brain</i> 106 (1983): 623-42.",
      "Lucretius, Titus Carus. <i>De rerum matura</i>. 54 BCE. Trans. William Henry Denham Rouse. <i>On the Nature of Things.</i> Cambridge, MA: Harvard University Press, 1924.",
      "Manassi, Mauro, and Whitney, David. “Illusion of visual stability through active perceptual serial dependence.” <i>Science Advances</i> 8: 2, 12 January 2022.",
      "Milton, John. <i>Paradise Lost</i>. 1667. Ed. Gordon Teskey. New York, W. W. Norton, 2005.",
      "Montaigne, Michel de. <i>Essays</i>. 1580/1588/1592. Trans. Donald Frame. <i>The Complete Works of Montaigne.</i> 1943. Stanford: Stanford University Press, 1958.",
      "Nagel, Thomas, “What Is It Like To Be a Bat?” <i>The Philosophical Review</i> 83: 4 (1974), 435-50.",
      "Niedenthal, P.M., Brauer, M., Halberstadt, J.B., &amp; Innes-Ker, A.H. “When Did Her Smile Drop? Facial Mimicry and the Influences of Emotional State on the Detection of Change in Emotional Expression.” <i>Cognition and Emotion</i> 15 (2001): 853-64.",
      "Nietzsche, Friedrich. <i>Beyond Good and Evil.</i> New York: Vintage, 1984.",
      "Nolan, Christopher, dir., and Nolan, Jonathan, screenplay. <i>Memento</i>. Produced by Suzanne Todd and Jennifer Todd. Summit entertainment, 2000.",
      "Parfit, Derek. <i>Reasons and Persons.</i> Oxford: Oxford University Press, 1986.",
      "Plato. <i>Republic</i>. C. 380 BCE. Trans. C. D. C. Reeve. Indianapolis, IN: Hackett, 2004.",
      "-----------. <i>Phaedo</i>. C. 347 BCE. Tran. G. M. A. Grube. 2nd edn. Indianapolis, IN: Hackett, 1977.",
      "Plutarchus, Lucius Mestrius. <i>Moralia</i>. 95. Trans. Donald Russell. <i>Selected Essays and Dialogues.</i> Oxford: Oxford University Press, 1993.",
      "Porter, Jon. “Google suspends engineer who claims its AI is sentient.” <i>The Verge</i>, 13 June 2022.",
      "Ramachandran, V.S. <i>The Tell-Tale Brain: A Neuroscientist’s Quest for What Makes Us Human.</i> New York: W.W. Norton, 2011.",
      "Reid, Thomas. <i>The Works of Thomas Reid, D.D.: Now Fully Collected, with Selections from His Unpublished Letters.</i> Ed. T. Reid, W. Hamilton, and D. Stewart. Edinburgh: Maclachlan and Stewart, 1846.",
      "Riesman, Abraham. \"Westworld Creators Reveal Whether Maeve Is in Control When She Gets Off the Train.\" <i>Vulture</i>, 6 December 2016.",
      "Rothman, Joshua. “Are We Already Living in Virtual Reality?” <i>The New Yorker</i>. April 2, 2018.",
      "Scarry, Elaine. <i>The Body in Pain: the Making and Unmaking of the World.</i> Oxford: Oxford University Press, 1985.",
      "Schopenhauer, Arthur. “Preisschrift über die Freiheit des Willens.” 1839. Trans. Eric F. J. Payne. <i>Prize Essay on the Freedom of the Will.</i> Cambridge: Cambridge University Press, 1999.",
      "Schurger, Aaron. “The Neuropsychology of Conscious Volition.” <i>The Blackwell Companion to Consciousness.</i> Eds. Susan Schneider and Max Velmans. 2nd edn. Oxford: B. Blackwell, 2017. 695-710.",
      "Screech, M[ichael] A., ed. <i>Montaigne's Annotated Copy of Lucretius: A Transcription and Study of the Manuscript, Notes and Pen-Marks.</i> Geneva: Droz, 1998.",
      "Seligman, Adam et al. <i>Ritual and Its Consequences: An Essay on the Limits of Sincerity.</i> New York: Oxford University Press, 2008.",
      "Seth, Anil. “Your Brain Hallucinates Your Conscious Reality.” <i>TED Talks.</i> April 2017.",
      "South, James B. &amp; Engels, Kimberly S., eds. <i>Westworld and Philosophy.</i> Oxford: Wiley, 2018.",
      "Specter, Michael. “Partial Recall: Can Neuroscience Help Us Rewrite Our Most Traumatic Memories?” <i>The New Yorker.</i> May 19, 2014.",
      "Spinoza, Baruch. <i>Ethica Ordine Geometrico Demonstrata.</i> 1665. <i>Opera Posthuma.</i> Amsterdam: Jan Rieuwertsz, 1677. Trans. Samuel Shirley. <i>Ethics, Treatise on the Emendation of the Intellect.</i> Indianapolis, IN: Hackett, 1992.",
      "Velmans, Max. “Is Human Information Processing Conscious?” <i>Behavioral and Brain Sciences</i> 14: 4 (1991): 651–68.",
      "-----------. “How Could Conscious Experiences Affect Brains?” <i>Journal of Consciousness Studies</i> 9: 11 (2002): 3-29.",
      "<i>Westworld</i>. Season one, “The Maze.” October 2-December 4, 2016. Created by Jonathan Nolan and Lisa Joy. Produced by Jonathan Nolan, Lisa Joy, J. J. Abrams, Jerry Weintraub, and Bryan Burk. HBO.",
      "Wittgenstein, Ludwig. <i>Philosophical Investigations.</i> 1953. Trans. G. E. M. Anscombe. Oxford: Blackwell, 1958.",
    ],
  },
  {
    group: "Site assets",
    items: [
      "Banner artwork (<code>images/Dolores-Portfolio.jpg</code>): Team Dolores.",
      "Typefaces via Google Fonts, SIL Open Font License: Cormorant Garamond, Newsreader, IBM Plex Mono, GFS Didot.",
      "3D rendering: three.js r170 (MIT License), loaded from jsDelivr. The strings hero, threads, stars and film grain are original code.",
      "Player piano (Essays page): original three.js model built in code, no downloaded assets; proportions from Smithsonian and Ingenium records of early-1900s upright player pianos. The roll is generated from our build data.",
      "Quality of consciousness image, Kenna: AI-generated, prompted by Kenna. Converted to grayscale by the team.",
      "Quality of consciousness image, Max: AI-generated, prompted by Max. Converted to grayscale by the team.",
      "Quality of consciousness image, Mia: AI-generated, prompted by Mia. Converted to grayscale by the team.",
      "Quality of consciousness image, Alexis: AI-generated, prompted by Alexis. Converted to grayscale by the team.",
      "Quality of consciousness image, Meer: AI-generated, prompted by Meer. Converted to grayscale by the team.",
      "Quality of consciousness image, Leo: AI-generated, prompted by Leo. Converted to grayscale by the team.",
      "Member photos: the members’ own, processed with tools/photo.py (grayscale, metadata removed). Pig drawings (404 page, Boxmakers test) and the Socrates and piano stills: original to this site.",
      "Portrait of Socrates, plaster cast after the Villa Albani portrait (inv. 1040), 3D scan by SMK – Statens Museum for Kunst with Scan the World, Public Domain Mark: <a href=\"https://www.myminifactory.com/object/3d-print-portrait-of-socrates-50341\">https://www.myminifactory.com/object/3d-print-portrait-of-socrates-50341</a>",
    ],
  },
];
