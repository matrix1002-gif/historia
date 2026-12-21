(() => {
  "use strict";

  /* ===== Réglages ===== */
  const CONFIG = {
    ads: false,          // le bandeau réel est géré par ads.js (AdMob)
    questionsPerDaily: 5,
    xpPerNewAnswer: 10,
    xpLevelFirst: 15,    // première réussite d'un niveau
    xpSeal: 100,         // sceau d'époque (tous les niveaux réussis)
    xpDailyBonus: 20,
    passMin: 5           // bonnes réponses (sur 10) pour réussir un niveau
  };
  const KEY = "historia.v2";
  const Art = window.HistoriaArt;

  /* ===== Icônes ===== */
  const SVG = (inner, extra = "") =>
    `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${inner}</svg>`;

  const LIS_PETAL = "M21.5 27C21 22 17 17.5 11 17.5c-4 0-6 3-5 6 1 3 4.5 3.8 7 2.6-2 2.4-.5 5.4 2.6 5.4 2.6 0 4.6-1.6 5.9-3.2z";
  const ICONS = {
    helmet: SVG('<path d="M12 31a12 12 0 0 1 24 0z"/><path d="M10 35h28"/><path d="M13 22C8 21 5 17 4 10c5 1 9 4 11 8"/><path d="M35 22c5-1 8-5 9-12-5 1-9 4-11 8"/><path d="M24 19v12"/>'),
    celtic: SVG('<circle cx="24" cy="20" r="9"/><path d="M24 5v38M10 20h28"/><path d="M18 43h12"/>'),
    crown: SVG('<path d="M8 34L6 16l11 9 7-13 7 13 11-9-2 18z"/><path d="M9 40h30"/>'),
    book: SVG('<path d="M24 12c-5-3-12-3-17-1v26c5-2 12-2 17 1 5-3 12-3 17-1V11c-5-2-12-2-17 1z"/><path d="M24 12v26"/>'),
    sword: SVG('<path d="M24 4l3.5 7v19h-7V11z"/><path d="M14 30h20"/><path d="M24 30v10"/><circle cx="24" cy="43" r="2"/>'),
    jerusalem: SVG('<path d="M24 5v38M5 24h38"/><path d="M17 5h14M17 43h14M5 17v14M43 17v14"/><path d="M14 11v6M11 14h6M34 11v6M31 14h6M14 31v6M11 34h6M34 31v6M31 34h6"/>'),
    lis: SVG(`<path fill="currentColor" stroke="none" d="M24 3c-4.5 5.5-5.6 11.5-3.4 18.2 1 2.8 2.2 4.6 3.4 5.8 1.2-1.2 2.4-3 3.4-5.8C29.600 14.500 28.500 8.500 24 3z"/><path fill="currentColor" stroke="none" d="${LIS_PETAL}"/><path fill="currentColor" stroke="none" transform="translate(48 0) scale(-1 1)" d="${LIS_PETAL}"/><path fill="currentColor" stroke="none" d="M13 33h22v3.4H13z"/><path fill="currentColor" stroke="none" d="M24 37.600c-2 2.200-3.200 4.600-3.800 7.400 2-.4 3.200-1.400 3.800-2.600.6 1.200 1.800 2.200 3.800 2.600-.6-2.800-1.800-5.200-3.800-7.400z"/>`),
    scroll: SVG('<path d="M15 7h22a3 3 0 0 1 3 3v26a5 5 0 0 1-5 5H13a5 5 0 0 0 5-5V10a3 3 0 0 0-3-3z"/><path d="M15 7a3 3 0 0 0-3 3v3h6"/><path d="M24 16h10M24 22h10M24 28h6"/>')
  };
  const UI = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    go: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    check: '<svg class="mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
    cross: '<svg class="mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z"/></svg>',
    star: (on, cls = "") => `<svg class="${on ? "star-on" : "star-off"} ${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.500l2.900 6.100 6.600.8-4.900 4.600 1.300 6.600L12 17.300l-5.900 3.300 1.300-6.600L2.500 9.400l6.600-.8z"/></svg>`,
    lisSmall: '<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true"><path d="M24 3c-4.500 5.500-5.600 11.500-3.400 18.200 1 2.800 2.200 4.600 3.400 5.800 1.200-1.200 2.400-3 3.400-5.800C29.600 14.500 28.500 8.500 24 3z"/><path d="M13 33h22v3.400H13z"/></svg>'
  };
  Object.assign(ICONS, Art.ICONS_EXTRA);
  UI.lock = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  UI.book = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6c-2.500-1.500-6-1.500-8.500-.5v13c2.500-1 6-1 8.500.5 2.500-1.500 6-1.500 8.500-.5v-13C18 4.500 14.500 4.500 12 6z"/><path d="M12 6v13"/></svg>';
  UI.seal = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="10" r="7"/><path d="M8 15l-2 7 6-3 6 3-2-7z"/></svg>';
  UI.sound = (on) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/>${on ? '<path d="M16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12"/>' : '<path d="M17 9l5 6M22 9l-5 6"/>'}</svg>`;

  const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

  const shield = (idx) => `
    <svg class="shield" viewBox="0 0 64 72" aria-hidden="true">
      <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#213a82"/><stop offset="1" stop-color="#0b1430"/></linearGradient></defs>
      <path d="M32 3l26 9v24c0 16-12 27-26 33C18 63 6 52 6 36V12z" fill="url(#sg)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M32 9l20 7v20c0 12-9 21-20 26-11-5-20-14-20-26V16z" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="1.2"/>
      <text x="32" y="43" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-weight="700" font-size="${ROMAN[idx].length > 2 ? 17 : 22}" fill="currentColor">${ROMAN[idx]}</text>
    </svg>`;

  /* ===== Époques : métadonnées + contenu chargé ===== */
  const ERAS = ERA_META.map((m) => {
    const c = (window.HISTORIA_CONTENT || {})[m.id];
    return Object.assign({}, m, c ? { intro: c.intro, levels: c.levels, cast: c.cast || [] } : { intro: "Cette époque arrive bientôt.", levels: [] });
  });
  const eraById = (id) => ERAS.find((e) => e.id === id);
  const playable = ERAS.filter((e) => e.levels.length);

  /* ===== Sauvegarde locale ===== */
  const defaults = () => ({ xp: 0, lv: {}, ok: {}, seals: {}, streak: { count: 0, last: "" }, daily: "", last: null, sound: true, music: true, vib: true, medals: {}, stats: {}, rec: {} });
  const load = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && typeof s === "object") { const d = Object.assign(defaults(), s); ["medals", "stats", "rec"].forEach((k) => { if (!d[k] || typeof d[k] !== "object") d[k] = {}; }); return d; }
    } catch (e) { /* stockage indisponible */ }
    return defaults();
  };
  let S = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignoré */ } };

  /* ===== Outils ===== */
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const $app = document.getElementById("app");
  const pad = (n) => String(n).padStart(2, "0");
  const dayStr = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => dayStr(new Date());
  const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayStr(d); };
  const rankIndex = (xp) => RANKS.reduce((acc, r, i) => (xp >= r.xp ? i : acc), 0);
  const plural = (n, one, many) => (n > 1 ? many : one);
  const EN = window.HI && window.HI.lang === "en";
  const HT = (fr) => (window.HI ? window.HI.t(fr) : fr);
  const fmtYear = (y) => (y < 0 ? `${-y} ${EN ? "BC" : "av. J.-C."}` : String(y));
  const buzz = (p) => { try { if (S.vib && navigator.vibrate) navigator.vibrate(p); } catch (e) { /* ignoré */ } };
  const sfx = (n) => Art.play(n, S.sound);
  const paras = (t) => String(t).split("\n\n").map((p) => `<p class="sc-text">${esc(p)}</p>`).join("");

  const shuffle = (arr, rnd = Math.random) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const seeded = (str) => {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    let a = h >>> 0;
    return () => {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  /* ===== Progression par niveaux ===== */
  const TYPE_LABEL = { qcm: "Question", tf: "Vrai ou faux ?", order: "Chronologie", match: "Association", year: "Devine l'année" };
  const starsOf = (id, i) => ((S.lv[id] || [])[i]) || 0;
  const unlocked = (e, i) => i === 0 || starsOf(e.id, i - 1) >= 1;
  const passedCount = (e) => e.levels.filter((_, i) => starsOf(e.id, i) >= 1).length;
  const starsTotal = (e) => e.levels.reduce((n, _, i) => n + starsOf(e.id, i), 0);
  const sealed = (e) => !!S.seals[e.id];
  const scoreStars = (right) => (right >= 9 ? 3 : right >= 7 ? 2 : right >= CONFIG.passMin ? 1 : 0);
  const bankSize = () => playable.reduce((n, e) => n + e.levels.length * 10, 0);
  const masteredTotal = () => Object.keys(S.ok).length;

  // Transforme un défi en objet jouable (ordre des choix mélangé).
  function prep(type, d, key, eraTitle, levelTitle) {
    const base = { key, type, era: eraTitle, lvl: levelTitle, q: d.q, e: d.e || "" };
    switch (type) {
      case "qcm":
        return Object.assign(base, { opts: shuffle([{ t: d.c, ok: true }, ...d.w.map((t) => ({ t, ok: false }))]), ans: d.c });
      case "tf":
        return Object.assign(base, { a: d.a, ans: d.a ? "Vrai" : "Faux" });
      case "order": {
        const sorted = d.items.map((o, rank) => Object.assign({ rank }, o));
        let items = shuffle(sorted);
        if (items.every((o, i) => o.rank === i)) items = sorted.slice().reverse();
        return Object.assign(base, { items, sorted, ans: sorted.map((o) => o.t).join(" → ") });
      }
      case "match": {
        const L = d.pairs.map((p, id) => ({ id, t: p[0] }));
        const R = d.pairs.map((p, id) => ({ id, t: p[1] }));
        return Object.assign(base, { L: shuffle(L), R: shuffle(R), pairs: d.pairs, ans: d.pairs.map((p) => `${p[0]} — ${p[1]}`).join("\n") });
      }
      case "year": {
        let v = Math.round(d.min + (d.max - d.min) * 0.37);
        if (Math.abs(v - d.y) <= Math.max(d.tol * 3, (d.max - d.min) * 0.1)) v = Math.round(d.min + (d.max - d.min) * 0.78);
        return Object.assign(base, { y: d.y, min: d.min, max: d.max, tol: d.tol, start: v, ans: fmtYear(d.y) });
      }
    }
  }
  /* La réponse d'une question facile (et un mot de la question) doivent figurer dans la fiche du chapitre. */
  const LESSON_NORM = new WeakMap();
  const normTxt = (t) => String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, " ").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  const STOPW = new Set("le la les l un une des du de d au aux et en a the of ou an in on to is was".split(" "));
  const keyWords = (t) => normTxt(t).split(" ").filter((w) => w && !STOPW.has(w));
  const inLesson = (x, lv) => {
    let txt = LESSON_NORM.get(lv);
    if (!txt) { txt = " " + normTxt(JSON.stringify(lv.lesson) + " " + JSON.stringify(lv.items)) + " "; LESSON_NORM.set(lv, txt); }
    const a = keyWords(x.d.c);
    if (!a.length || !a.every((w) => txt.includes(w))) return false;
    return keyWords(x.d.q).some((w) => w.length >= 5 && txt.includes(w));
  };
  const TSTOP = new Set("quelle quelles quel quels était étaient entre depuis pendant avant après lorsque comment pourquoi laquelle lequel dans leur leurs cette selon aussi appelé appelée nommé vrai faux année siècle roi reine france français française".split(" "));
  const topicSig = (it) => {
    const ok = ((it.opts || []).find((o) => o.ok) || {}).t || "";
    const txt = (it.sigTxt || (it.q + " " + ok)).toLowerCase();
    const nums = new Set(txt.match(/\d{3,4}/g) || []);
    const words = new Set((txt.match(/[a-zàâçéèêëîïôûùüÿœ'-]{5,}/g) || []).filter((w) => !TSTOP.has(w)));
    const full = String(it.ans || ok).toLowerCase().trim();
    return { nums, words, txt, full: full.length >= 3 && !/^(vrai|faux)$/.test(full) ? full : "" };
  };
  // Doublon certain : même réponse, réponse de l'une citée dans l'autre, même contenu.
  const hardClash = (a, b) => (a.full && a.full === b.full) || a.txt === b.txt || !!(a.full && b.full && b.txt.includes(a.full) && a.txt.includes(b.full));
  const topicClash = (a, b) => {
    let n = 0, w = 0;
    a.nums.forEach((x) => { if (b.nums.has(x)) n++; });
    a.words.forEach((x) => { if (b.words.has(x)) w++; });
    if ((n > 0 && w > 0) || w >= 3) return true;
    // Même réponse, ou réponse de l'une citée dans l'autre, avec un autre point commun : c'est le même sujet.
    if (a.full && a.full === b.full) return true;
    if (a.txt === b.txt) return true;
    if (a.full && b.full && b.txt.includes(a.full) && a.txt.includes(b.full)) return true;
    if (w >= 2 && ((a.full && b.txt.includes(a.full)) || (b.full && a.txt.includes(b.full)))) return true;
    return false;
  };

  /* Questions supplémentaires tirées du contenu du chapitre lui-même (associations, frises, dates). */
  const derivedFromLevel = (e, i) => {
    const lv = e.levels[i], out = [];
    let curK = -1;
    const mk = (q, c, w, ex, sg, tag) => { const ws = Array.from(new Set(w)).filter((x) => x && x !== c); if (ws.length < 3) return; out.push(Object.assign(prep("qcm", { q, c, w: shuffle(ws).slice(0, 3), e: ex }, `${e.id}:${i}:d${tag}${out.length}`, e.title, lv.title), { sigTxt: sg.toLowerCase(), src: curK })); };
    const num = (v) => (/^\d{3,4}$/.test(String(v).trim()) ? +v : null);
    const yearOpts = (y, spread) => { const o = new Set(); [-2.2, -1, 1, 2.4, -3.1, 3.3].forEach((m) => { const v = Math.round(y + m * spread); if (v > 0 && v !== y && v <= 2000) o.add(String(v)); }); return Array.from(o).slice(0, 3); };
    lv.items.forEach((d, kk) => {
      curK = kk;
      if (d.type === "match" && d.pairs && d.pairs.length >= 3) {
        const stem = d.q.replace(/[.\s]+$/, "");
        d.pairs.forEach((pr, k) => {
          const others = d.pairs.filter((_, m) => m !== k);
          mk(`Quelle réponse correspond à « ${pr[0]} » ?`, pr[1], others.map((x) => x[1]), `${pr[0]} : ${pr[1]}.`, `${pr[0]} ${pr[1]}`, "m");
          mk(`Quelle réponse correspond à « ${pr[1]} » ?`, pr[0], others.map((x) => x[0]), `${pr[1]} : ${pr[0]}.`, `${pr[0]} ${pr[1]}`, "n");
        });
      } else if (d.type === "order" && d.items && d.items.length >= 4) {
        const dated = d.items.filter((x) => num(x.y) !== null);
        if (dated.length >= 4) {
          const ys = dated.map((x) => num(x.y));
          if (new Set(ys).size === ys.length) {
            const first = dated.slice().sort((a, b) => num(a.y) - num(b.y))[0], last = dated.slice().sort((a, b) => num(b.y) - num(a.y))[0];
            const chron = dated.slice().sort((a, b) => num(a.y) - num(b.y)).map((x) => `${x.t} (${x.y})`).join(" → ");
            mk(`${d.q.replace(/^Remets /, "Parmi ces événements, ").replace(/ dans l'ordre chronologique\.?$/, "").replace(/\.$/, "")}, lequel est le plus ancien ?`.replace(/^Parmi ces événements, ces /, "Parmi ces "), first.t, dated.filter((x) => x !== first).map((x) => x.t), chron, dated.map((x) => x.t + " " + x.y).join(" "), "o");
            mk(`${d.q.replace(/^Remets /, "Parmi ces événements, ").replace(/ dans l'ordre chronologique\.?$/, "").replace(/\.$/, "")}, lequel est le plus récent ?`.replace(/^Parmi ces événements, ces /, "Parmi ces "), last.t, dated.filter((x) => x !== last).map((x) => x.t), chron, dated.map((x) => x.t + " " + x.y).join(" ") + " récent", "p");
          }
          const srt = dated.slice().sort((a, b) => num(a.y) - num(b.y));
          if (new Set(ys).size === ys.length) for (let q2 = 0; q2 < srt.length - 1; q2++) {
            const prev = srt[q2], nxt = srt[q2 + 1], oth = srt.filter((x) => x !== prev && x !== nxt);
            mk(`${d.q.replace(/^Remets /, "Parmi ces événements, ").replace(/ dans l'ordre chronologique\.?$/, "").replace(/\.$/, "")}, lequel arrive juste après « ${prev.t} » ?`.replace(/^Parmi ces événements, ces /, "Parmi ces "), nxt.t, oth.map((x) => x.t), `${prev.t} (${prev.y}) → ${nxt.t} (${nxt.y}).`, `${prev.t} ${nxt.t} ${prev.y} ${nxt.y}`, "a");
          }
          dated.forEach((x) => { const y = num(x.y); mk(`En quelle année a lieu l'événement suivant : « ${x.t} » ?`, String(y), yearOpts(y, Math.max(4, Math.round((Math.max(...ys) - Math.min(...ys)) / 6))), `${x.t} : ${y}.`, `${x.t} ${y}`, "y"); });
        }
      } else if (d.type === "year" && d.y > 0 && d.max > d.min) {
        const sp = Math.max(3, Math.round((d.max - d.min) / 12));
        mk(d.q, String(d.y), yearOpts(d.y, sp), d.e || "", `${d.q} ${d.y}`, "z");
      }
    });
    // Affirmations vraies / fausses du chapitre regroupées en une seule question.
    curK = -1;
    const tfs = lv.items.filter((d) => d.type === "tf" && typeof d.a === "boolean");
    const T = tfs.filter((d) => d.a), Fz = tfs.filter((d) => !d.a);
    const cut = (d) => d.q.replace(/\s+/g, " ");
    if (T.length >= 1 && Fz.length >= 3) { const t = shuffle(T)[0]; mk("Laquelle de ces affirmations est exacte ?", cut(t), Fz.map(cut), t.e || "", cut(t), "t"); }
    if (Fz.length >= 1 && T.length >= 3) { const f = shuffle(Fz)[0]; mk("Laquelle de ces affirmations est fausse ?", cut(f), T.map(cut), f.e || "", cut(f), "f"); }
    return out;
  };

  /* Questions « Complète la phrase » : phrases du cours du chapitre, avec une date ou un nom masqué. */
  const clozeFromLesson = (e, i) => {
    const lv = e.levels[i], out = [];
    const txt = String((lv.lesson && lv.lesson.p) || "") + "\n" + lv.items.map((d) => d.e || "").join("\n");
    if (!txt) return out;
    const sents = txt.replace(/\n+## [^\n]*\n+/g, "\n").split(/(?<=[.!?»])\s+|\n+/).map((x) => x.trim()).filter((x, k2, arr) => x.length >= 45 && x.length <= 230 && arr.indexOf(x) === k2);
    const NAME = /(?<![’'\p{L}])\p{Lu}[\p{L}’'-]+(?:\s(?:de la|de|du|des|d’|d')?\s?\p{Lu}[\p{L}’'-]+)*/gu;
    const BAD = new Set("Je Tu Il Elle Nous Vous Ils Elles On Le La Les Un Une Des En Dans Mais Puis Or Car Ce Cet Cette Ces Voilà Imagine Pour Avec Sans Sous Sur Quand Comme Si Ainsi Alors Aujourd Après Avant Depuis Pendant Selon Chez Entre Vers Dieu Roi Reine Pape Empereur Seigneur Saint Sainte".split(" "));
    const PLACE = /(?:^|\s)(?:à|en|au|aux|dans|vers|près de|depuis|de)\s$/i, PERS = /(?:roi|reine|duc|duchesse|comte|empereur|impératrice|pape|évêque|abbé|saint|sainte|chef|général|cardinal|marquis|prince|princesse|nommé|nommée|appelé|appelée|dit|surnommé|ministre|moine|maréchal|chevalier|philosophe|écrivain|Mme|Madame|Monsieur)\s$/i;
    const cls = {}; const names = []; const seenAfter = {};
    const tokBefore = (st, idx) => { const m2 = st.slice(0, idx).match(/([\p{L}’']+)\s$/u); return m2 ? m2[1].toLowerCase() : ""; };
    const okS = (st) => /^[A-ZÉÈÀÂÎÔÛ«]/.test(st) && /[.!?»]$/.test(st);
    sents.filter(okS).forEach((st) => { let m; NAME.lastIndex = 0; while ((m = NAME.exec(st))) { const n = m[0].trim(); if (m.index === 0 || BAD.has(n) || n.length < 4) continue; const before = st.slice(0, m.index); const tk = tokBefore(st, m.index); (seenAfter[tk] = seenAfter[tk] || new Set()).add(n); const c = PERS.test(before) ? "p" : /(?:\s|^)(?:à|en|au|dans|vers)\s$/i.test(before) ? "l" : null; if (c && !cls[n]) { cls[n] = c; names.push(n); } } });
    const yearOpts = (y) => { const o = new Set(); [-1, 1, -2.4, 2.2, -3.5, 3.7].forEach((m) => { const sp = y > 1500 ? 4 : 10; const v = Math.round(y + m * sp); if (v > 0 && v !== y) o.add(String(v)); }); return Array.from(o).slice(0, 3); };
    sents.filter(okS).forEach((st, k) => {
      if (/av\. ?J/.test(st)) return;
      const ys = st.match(/(?<![\d ])\b(?:[5-9]\d{2}|1\d{3})\b(?![\d])/g) || [];
      if (ys.length === 1 && !/\d[\d  ]{0,2}\d{3}\b/.test(st.replace(ys[0], ""))) {
        const y = +ys[0], q = st.replace(ys[0], "…");
        out.push(Object.assign(prep("qcm", { q: `Complète la phrase du cours : « ${q} »`, c: ys[0], w: yearOpts(y), e: st }, `${e.id}:${i}:cy${k}`, e.title, lv.title), { sigTxt: (st + " " + ys[0]).toLowerCase(), cloze: true }));
        const wy = yearOpts(y)[0], truth = Math.random() < 0.5;
        if (wy) out.push(Object.assign(prep("tf", { q: `Vrai ou faux ? « ${truth ? st : st.replace(ys[0], wy)} »`, a: truth, e: truth ? `Exact : ${st}` : `Faux. Dans le cours : ${st}` }, `${e.id}:${i}:ty${k}`, e.title, lv.title), { sigTxt: (st + " " + ys[0]).toLowerCase(), cloze: true }));
      }
      const own = (st.slice(1).match(NAME) || []).map((n) => n.trim()).filter((n) => names.includes(n));
      const uniq = Array.from(new Set(own));
      if (uniq.length >= 1 && uniq.length <= 3 && cls[uniq[0]]) {
        const a = uniq[0];
        const tkA = tokBefore(st, st.indexOf(a));
        // Les faux choix doivent s'accorder avec le mot qui précède le trou (la, le, à, en…) : on ne garde que des noms vus après ce même mot dans le cours.
        const pool = names.filter((n) => n !== a && cls[n] === cls[a] && !a.includes(n) && !n.includes(a) && !st.includes(n) && (!tkA || (seenAfter[tkA] && seenAfter[tkA].has(n))));
        if (pool.length >= 3) {
          const q = st.split(a).join("…");
          out.push(Object.assign(prep("qcm", { q: `Complète la phrase du cours : « ${q} »`, c: a, w: shuffle(pool).slice(0, 3), e: st }, `${e.id}:${i}:cn${k}`, e.title, lv.title), { sigTxt: (st + " " + a).toLowerCase(), cloze: true }));
          const wn = shuffle(pool)[0], truth = Math.random() < 0.5;
          out.push(Object.assign(prep("tf", { q: `Vrai ou faux ? « ${truth ? st : st.split(a).join(wn)} »`, a: truth, e: truth ? `Exact : ${st}` : `Faux. Dans le cours : ${st}` }, `${e.id}:${i}:tn${k}`, e.title, lv.title), { sigTxt: (st + " " + a).toLowerCase(), cloze: true }));
        }
      }
    });
    return out;
  };

  const levelItems = (e, i) => {
    const lv = e.levels[i];
    const own = lv.items.map((d, k) => prep(d.type, d, `${e.id}:${i}:${k}`, e.title, lv.title));
    const flex = own.filter((it) => it.type === "qcm" || it.type === "tf");
    const dv = (() => { try { return derivedFromLevel(e, i); } catch (err) { return []; } })();
    const sigs = [];
    const regFixed = (d, it) => {
      if (d.type === "match" && d.pairs) d.pairs.forEach((pr) => sigs.push(topicSig({ sigTxt: (pr[0] + " " + pr[1]).toLowerCase() })));
      else if (d.type === "order" && d.items) d.items.forEach((x) => sigs.push(topicSig({ sigTxt: (x.t + " " + x.y).toLowerCase() })));
      else if (d.type === "year") sigs.push(topicSig({ sigTxt: (d.q + " " + d.y).toLowerCase() }));
      else sigs.push(topicSig(it));
    };
    // Exercices (association, frise, date) : présents une fois sur deux ; sinon leur contenu sert à fabriquer d'autres questions.
    const fixed = [], derivedSrc = new Set();
    lv.items.forEach((d, k) => {
      if (d.type === "qcm" || d.type === "tf") return;
      const has = dv.some((x) => x.src === k);
      if (has && Math.random() < 0.5) derivedSrc.add(k); else { fixed.push(own[k]); regFixed(d, own[k]); }
    });
    let cand = [];
    try {
      // Uniquement la matière du chapitre : questions écrites pour lui, phrases à trous de sa fiche, questions tirées de ses exercices.
      cand = easyList().filter((x) => x.era === e.id && !isGen(x) && x.lv === i).map((x) => prep("qcm", x.d, x.key, e.title, lv.title)).concat(clozeFromLesson(e, i), dv.filter((x) => x.src === -1 || derivedSrc.has(x.src)));
    } catch (err) { /* les questions de la fiche suffisent */ }
    const need = lv.items.length - fixed.length;
    const chosen = [];
    const srcUsed = (it) => it.src >= 0 && chosen.some((c) => c.src === it.src);
    const add = (it) => { if (chosen.some((c) => c.q === it.q) || srcUsed(it)) return false; const sg = topicSig(it); if (sigs.some((c) => topicClash(c, sg))) return false; sigs.push(sg); chosen.push(it); return true; };
    let nCloze = 0;
    shuffle(flex.concat(cand)).forEach((it) => { if (chosen.length >= need || (it.cloze && nCloze >= 2)) return; if (add(it) && it.cloze) nCloze++; });
    // Si le tri a écarté trop de questions, on complète avec celles de la fiche.
    // Si le tri a été trop strict, on complète avec des questions qui ne sont pas des doublons certains (jamais la même réponse deux fois).
    const hs = () => chosen.concat(fixed).map(topicSig);
    shuffle(flex.concat(cand)).forEach((it) => { if (chosen.length >= need || chosen.some((c) => c.q === it.q) || srcUsed(it)) return; const sg = topicSig(it); if (!hs().some((c) => topicClash(c, sg))) chosen.push(it); });
    shuffle(flex.concat(cand)).forEach((it) => { if (chosen.length >= need || chosen.some((c) => c.q === it.q) || srcUsed(it)) return; const sg = topicSig(it); if (!hs().some((c) => hardClash(c, sg))) chosen.push(it); });
    shuffle(fixed.length ? [] : []);
    return shuffle(fixed.concat(chosen));
  };

  const displayStreak = () => (S.streak.last === today() || S.streak.last === yesterday() ? S.streak.count : 0);
  const starsRow = (n, total = 3) => `<span class="stars" role="img" aria-label="${n} étoile${n > 1 ? "s" : ""} sur ${total}">${Array.from({ length: total }, (_, i) => UI.star(i < n)).join("")}</span>`;
  const adSlot = () => (CONFIG.ads ? '<div class="ad-slot" id="ad-slot" aria-label="Publicité">Publicité</div>' : "");

  // Prochain niveau à jouer (reprise).
  function nextTarget() {
    const firstOpen = (e) => e.levels.findIndex((_, i) => starsOf(e.id, i) < 1);
    const tryEra = (e) => { if (!e) return null; const i = firstOpen(e); return i >= 0 ? { e, i } : null; };
    return (S.last && tryEra(eraById(S.last.era))) || playable.map(tryEra).find(Boolean) || null;
  }

  /* ===== Personnages à collectionner ===== */
  // Le personnage k (0 à 4) d'une époque se débloque en réussissant le niveau 2k+2.
  const castOf = (e) => e.cast || [];
  const charUnlocked = (e, k) => starsOf(e.id, 2 * k + 1) >= 1;
  const charsTotal = () => ERAS.reduce((n, e) => n + castOf(e).length, 0);
  const charsOwned = () => ERAS.reduce((n, e) => n + castOf(e).filter((_, k) => charUnlocked(e, k)).length, 0);
  const ownedKeys = () => new Set(ERAS.flatMap((e) => castOf(e).map((_, k) => (charUnlocked(e, k) ? `${e.id}:${k}` : null)).filter(Boolean)));
  const initials = (n) => n.split(/[\s-]+/).filter((w) => /^[A-ZÀ-ÖÉ]/.test(w)).slice(0, 2).map((w) => w[0]).join("") || n[0];
  function cameo(e, k, locked) {
    const c = castOf(e)[k];
    const legend = k === 4;
    const ring = legend ? "#f2d16b" : "#d8b565";
    return `<svg class="cameo ${locked ? "locked" : ""} ${legend ? "legend" : ""}" viewBox="0 0 80 96" aria-hidden="true">
      <defs><radialGradient id="cg${e.id}${k}" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="${locked ? "#2a3566" : e.accent}" stop-opacity="${locked ? 1 : 0.9}"/><stop offset="1" stop-color="#0b1430"/></radialGradient></defs>
      <path d="M40 3l33 11v30c0 22-15 36-33 45C22 80 7 66 7 44V14z" fill="url(#cg${e.id}${k})" stroke="${locked ? "#4a5686" : ring}" stroke-width="${legend ? 4 : 3}" stroke-linejoin="round"/>
      ${locked
        ? '<g transform="translate(26 30)" fill="none" stroke="#7d88b8" stroke-width="3" stroke-linecap="round"><rect x="3" y="14" width="22" height="17" rx="3"/><path d="M8 14v-5a6 6 0 0 1 12 0v5"/></g>'
        : `<g transform="translate(16 16) scale(1.1)" color="#f3ead2" opacity=".22">${ICONS[e.icon]}</g>
           <text x="40" y="58" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-weight="700" font-size="${initials(c.n).length > 1 ? 26 : 30}" fill="#f3ead2" stroke="#0b1430" stroke-width=".6">${esc(initials(c.n))}</text>`}
      ${legend && !locked ? '<path d="M24 12l5 6 6-8 5 8 6-6 5 6" fill="none" stroke="#f2d16b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' : ""}
    </svg>`;
  }

  /* ===== Série de connexion ===== */
  function touchStreak() {
    if (S.streak.last !== today()) {
      S.streak = { count: S.streak.last === yesterday() ? S.streak.count + 1 : 1, last: today() };
    }
    S.stats.bestStreak = Math.max(S.stats.bestStreak || 0, S.streak.count);
  }

  /* ===== Médailles ===== */
  const levelsPassed = () => ERAS.reduce((n, e) => n + passedCount(e), 0);
  const threeStars = () => ERAS.reduce((n, e) => n + e.levels.filter((_, i) => starsOf(e.id, i) >= 3).length, 0);
  const sealsCount = () => ERAS.filter(sealed).length;
  const MEDALS = [
    { id: "p1", name: "Premiers pas", desc: "Réussis ton premier niveau.", icon: "sword", tier: 1, cur: levelsPassed, max: 1 },
    { id: "p10", name: "Apprenti", desc: "Réussis 10 niveaux.", icon: "book", tier: 1, cur: levelsPassed, max: 10 },
    { id: "p30", name: "Compagnon", desc: "Réussis 30 niveaux.", icon: "book", tier: 2, cur: levelsPassed, max: 30 },
    { id: "p60", name: "Maître", desc: "Réussis 60 niveaux.", icon: "crown", tier: 2, cur: levelsPassed, max: 60 },
    { id: "p110", name: "Grand Maître", desc: "Réussis les 120 niveaux.", icon: "crown", tier: 3, cur: levelsPassed, max: 120 },
    { id: "s1", name: "Étoile d'or", desc: "Obtiens 3 étoiles à un niveau.", icon: "star", tier: 1, cur: threeStars, max: 1 },
    { id: "s10", name: "Constellation", desc: "Obtiens 3 étoiles à 10 niveaux.", icon: "star", tier: 2, cur: threeStars, max: 10 },
    { id: "s40", name: "Voûte céleste", desc: "Obtiens 3 étoiles à 40 niveaux.", icon: "star", tier: 3, cur: threeStars, max: 40 },
    { id: "k1", name: "Premier sceau", desc: "Termine une époque entière.", icon: "seal", tier: 1, cur: sealsCount, max: 1 },
    { id: "k5", name: "Chancelier", desc: "Obtiens 5 sceaux d'époque.", icon: "seal", tier: 2, cur: sealsCount, max: 5 },
    { id: "k11", name: "Sceau du royaume", desc: "Obtiens les 12 sceaux.", icon: "seal", tier: 3, cur: sealsCount, max: 12 },
    { id: "c5", name: "Collectionneur", desc: "Débloque 5 personnages.", icon: "helmet", tier: 1, cur: charsOwned, max: 5 },
    { id: "c25", name: "Galerie royale", desc: "Débloque 25 personnages.", icon: "helmet", tier: 2, cur: charsOwned, max: 25 },
    { id: "cAll", name: "Panthéon", desc: "Débloque tous les personnages.", icon: "helmet", tier: 3, cur: charsOwned, max: () => Math.max(charsTotal(), 1) },
    { id: "f3", name: "Veilleur", desc: "Joue 3 jours de suite.", icon: "flame", tier: 1, cur: () => S.stats.bestStreak || 0, max: 3 },
    { id: "f7", name: "Gardien", desc: "Joue 7 jours de suite.", icon: "flame", tier: 1, cur: () => S.stats.bestStreak || 0, max: 7 },
    { id: "f14", name: "Sentinelle", desc: "Joue 14 jours de suite.", icon: "flame", tier: 2, cur: () => S.stats.bestStreak || 0, max: 14 },
    { id: "f30", name: "Mois de feu", desc: "Joue 30 jours de suite.", icon: "flame", tier: 2, cur: () => S.stats.bestStreak || 0, max: 30 },
    { id: "f100", name: "Flamme éternelle", desc: "Joue 100 jours de suite.", icon: "flame", tier: 3, cur: () => S.stats.bestStreak || 0, max: 100 },
    { id: "t1", name: "Entrée à la cour", desc: "Joue au Trésor du Royaume.", icon: "lis", tier: 1, cur: () => S.stats.tGames || 0, max: 1 },
    { id: "t5", name: "Coffre de bronze", desc: "Atteins le palier 1 000 écus.", icon: "lis", tier: 1, cur: () => S.stats.tBest || 0, max: 5 },
    { id: "t10", name: "Coffre d'argent", desc: "Atteins le palier 32 000 écus.", icon: "lis", tier: 2, cur: () => S.stats.tBest || 0, max: 10 },
    { id: "t15", name: "Roi du Trésor", desc: "Gagne 1 000 000 d'écus.", icon: "crown", tier: 3, cur: () => S.stats.tBest || 0, max: 15 },
    { id: "l1", name: "Au-delà du Trésor", desc: "Réponds à une question de la Légende.", icon: "lis", tier: 2, cur: () => S.stats.tBest || 0, max: 16 },
    { id: "l10", name: "Légende", desc: "Réponds à 10 questions de la Légende.", icon: "crown", tier: 3, cur: () => S.stats.tBest || 0, max: 25 },
    { id: "l30", name: "Immortel", desc: "Réponds à 30 questions de la Légende.", icon: "crown", tier: 3, cur: () => S.stats.tBest || 0, max: 45 },
    { id: "tn", name: "Sans filet", desc: "Gagne le Trésor sans aucun joker.", icon: "jerusalem", tier: 3, cur: () => S.stats.tClean || 0, max: 1 },
    { id: "ta", name: "Esprit universel", desc: "Atteins 32 000 écus en « Tous les thèmes ».", icon: "jerusalem", tier: 2, cur: () => S.stats.tAll10 || 0, max: 1 },
    { id: "r2", name: "Chevalier", desc: "Atteins le rang de Chevalier.", icon: "sword", tier: 1, cur: () => rankIndex(S.xp), max: 2 },
    { id: "r5", name: "Comte", desc: "Atteins le rang de Comte.", icon: "turret", tier: 2, cur: () => rankIndex(S.xp), max: 5 },
    { id: "r8", name: "Connétable", desc: "Atteins le rang de Connétable.", icon: "turret", tier: 3, cur: () => rankIndex(S.xp), max: 8 },
    { id: "m200", name: "Bonne mémoire", desc: "Découvre 200 bonnes réponses.", icon: "scroll", tier: 1, cur: masteredTotal, max: 200 },
    { id: "m800", name: "Mémoire d'éléphant", desc: "Découvre 800 bonnes réponses.", icon: "scroll", tier: 3, cur: masteredTotal, max: 800 }
  ];
  const medalMax = (m) => (typeof m.max === "function" ? m.max() : m.max);
  const medalIcon = (m) => (ICONS[m.icon] || (m.icon === "flame" ? UI.flame : m.icon === "star" ? UI.star(true) : m.icon === "seal" ? UI.seal : ""));
  // Débloque les médailles méritées ; renvoie les nouvelles.
  function checkMedals() {
    const fresh = [];
    MEDALS.forEach((m) => {
      if (!S.medals[m.id] && m.cur() >= medalMax(m)) { S.medals[m.id] = today(); fresh.push(m); }
    });
    if (fresh.length) save();
    return fresh;
  }

  /* ===== Le Trésor du Royaume (quiz à paliers) ===== */
  const LADDER = [100, 200, 300, 500, 1000, 2000, 4000, 8000, 16000, 32000, 64000, 125000, 250000, 500000, 1000000];
  const SAFE = [4, 9]; // paliers garantis : après la question 5 et la question 10
  const LEAGUES = [[0, "Manant"], [100, "Artisan"], [1000, "Bourgeois"], [8000, "Chevalier"], [32000, "Baron"], [125000, "Comte"], [500000, "Duc"], [1000000, "Roi"], [3000000, "Empereur"], [10000000, "Légende vivante"]];
  // Au-delà de la 15e question : la Légende. Chaque question vaut 500 000 écus de plus, avec un palier tous les 5 pas.
  const prize = (i) => (i < 15 ? LADDER[i] : LADDER[14] + (i - 14) * 500000);
  const fmtEcus = (n) => `${n.toLocaleString("fr-FR").replace(/ /g, " ")} écu${n > 1 ? "s" : ""}`;
  const leagueOf = (earn) => LEAGUES.reduce((a, l) => (earn >= l[0] ? l : a), LEAGUES[0]);
  const safeEarn = (reached) => {
    if (reached >= 15) { const g = Math.floor((reached - 15) / 5) * 5; return g > 0 ? prize(14 + g) : LADDER[SAFE[1]]; }
    return reached > SAFE[1] ? LADDER[SAFE[1]] : reached > SAFE[0] ? LADDER[SAFE[0]] : 0; // reached = nb de bonnes réponses
  };
  const legendN = (i) => i - 14; // numéro de la question de Légende (1, 2, 3…)

  // Question supplémentaire pour la Légende : parmi les plus difficiles, sans répéter.
  function nextLegendQ(t) {
    const eras = t.scope === "all" ? playable : playable.filter((e) => e.id === t.scope);
    const build = (minLevel) => {
      const pool = [];
      eras.forEach((e) => e.levels.forEach((lv, i) => {
        if (i < minLevel) return;
        lv.items.forEach((d, k) => { if (d.type === "qcm" && !t.seen.has(d.q)) pool.push(prep("qcm", d, `${e.id}:${i}:${k}`, e.title, lv.title)); });
      }));
      return pool;
    };
    let pool = build(5);
    if (!pool.length) pool = build(0);
    if (!pool.length) { t.seen.clear(); pool = build(5); }
    const it = shuffle(pool)[0];
    t.seen.add(it.q);
    return it;
  }
  const TIERS = [[0, 2], [3, 6], [7, 9]]; // niveaux utilisés pour les questions 1-5, 6-10, 11-15

  // Questions de culture générale, faciles : on peut y répondre sans avoir lu les fiches.
  let EASY_LIST = null;
  const easyEra = (y) => (y <= 475 ? "gaule" : y <= 750 ? "evangelisation" : y <= 986 ? "carolingiens" : y <= 1095 ? "moines" : y <= 1291 ? "croisades" : y <= 1328 ? "capetiens" : y <= 1453 ? "chevaliers" : y <= 1588 ? "renaissance" : y <= 1714 ? "grand-siecle" : y <= 1799 ? "revolution" : y <= 1870 ? "empire" : "modernes");
  const centTxt = (c, bc) => (EN ? `${c}${c % 10 === 1 && c !== 11 ? "st" : c % 10 === 2 && c !== 12 ? "nd" : c % 10 === 3 && c !== 13 ? "rd" : "th"} century${bc ? " BC" : ""}` : `${toRoman(c)}${c === 1 ? "er" : "e"} siècle${bc ? " av. J.-C." : ""}`);
  const periodOf = (y) => (y < 477 ? 0 : y < 1492 ? 1 : y < 1789 ? 2 : 3);
  const PERIODS = () => [L2("Antiquité", "Antiquity"), L2("Moyen Âge", "Middle Ages"), L2("Temps modernes", "Early modern era"), L2("Époque contemporaine", "Modern era")];
  /* Questions fabriquées à partir des personnages et événements du jour : plus de 1 800 questions supplémentaires. */
  function genEasy() {
    const maps = dailyMaps();
    // Genre du personnage (pour que les mauvaises réponses soient du même genre que la bonne : sinon le prénom suffit à répondre).
    const FEM_NAMES = /^(Marie|Anne|Catherine|Jeanne|Aliénor|Blanche|Joséphine|Louise|Élisabeth|Claire|Hildegarde|Clotilde|Radegonde|Brunehaut|Frédégonde|Bathilde|Berthe|Olga|Isabelle|Marguerite|Thérèse|Olympe|Charlotte|Simone|Coco|Madame|Cléopâtre|Harriet|Diane|Mathilde|Gabrielle|Henriette|Agnès|Théodora|Mary|Joan|Jane|Eleanor|Elizabeth|Isabella|Margaret|Bridget|Brigitte|Bernadette|Florence|Bertha|Hildegard|Clare|Teresa|Cleopatra|Bathild|Genevieve|Geneviève|Queen|Reine|Sainte|Saint-Marie|Empress|Impératrice|Eugénie|Eugenie|Victoria|Lucie|Lucy|Sophie|Françoise|Jacqueline|Édith|Edith|Pauline|Caroline|Laure|Marthe|Cécile|Agathe)(\s|-|,|$)/;
    const FEM_CUE = EN ? /^(she\b|born a slave|a former slave, she|the last queen|the visionary|the maid|queen\b|daughter of|mother of|spanish carmelite|a spanish carmelite|an italian mystic|mystic and founder|german abbess|abbess|english novelist|british nurse|first woman|archduchess|henry viii's second wife|the last stuart|a clergyman's daughter|the daughter of a dyer)/i : /^(elle\b|née\b|ancienne esclave|la « reine|la reine|la dernière reine|la voyante|la pucelle|la jeune fille|mystique et fondatrice|mystique italienne|carmélite|romancière|archiduchesse|abbesse|prisonnière|première femme|fille d|compagne d|disciple d|la deuxième épouse|mère de|reine d|impératrice|fondatrice)/i;
    const genderOf = (f) => (FEM_NAMES.test(f.name) || (f.t !== "e" && (FEM_CUE.test(f.text.trim()) || FEM_CUE.test(f.more.trim()))) ? "f" : "m");
    const F = Object.keys(maps.f).sort().map((k) => ({ k, t: maps.f[k][0], name: maps.f[k][1], y: Number(maps.f[k][2]), text: maps.f[k][3] || "", more: maps.m[k] || "" })).filter((f) => f.name && !isNaN(f.y)).map((f) => { f.g = genderOf(f); return f; });
    const S2 = Object.keys(maps.s).sort().map((k) => ({ k, name: maps.s[k][0] })).filter((x) => x.name);
    let seed = 7;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
    const pick = (arr, n, bad) => { const pool = arr.filter((x) => !bad(x)); const out = []; const used = new Set(); let g = 0; while (out.length < n && g++ < 400) { const x = pool[Math.floor(rnd() * pool.length)]; const id = typeof x === "string" ? x : x.name; if (!used.has(id)) { used.add(id); out.push(x); } } return out; };
    const leaks = (f, txt) => { const low = txt.toLowerCase(); return f.name.toLowerCase().split(/[\s'’«»,.()-]+/).some((w) => w.length >= 5 && low.includes(w)); };
    const out = [];
    const add = (f, q, c, w, e, tag) => { if (w.length === 3 && new Set([c, ...w]).size === 4) out.push({ era: easyEra(f.y), d: { q, c, w, e }, key: `easy:${tag}:${f.k}` }); };
    const when = (f) => { const y = fmtYear(f.y); return f.t === "n" ? L2(`né en ${y}`, `born in ${y}`) : f.t === "m" ? L2(`mort en ${y}`, `died in ${y}`) : L2(`en ${y}`, `in ${y}`); };
    const info = (f) => `${f.name} (${when(f)}). ${f.text}`;
    const same = (f) => (g) => g.k === f.k || g.name === f.name || (f.t === "e") !== (g.t === "e") || (f.t !== "e" && g.g !== f.g);
    F.forEach((f) => {
      const isEv = f.t === "e";
      const who = isEv ? L2("De quel événement s'agit-il ?", "Which event is this?") : L2("De quel personnage s'agit-il ?", "Which historical figure is this?");
      // A et D : retrouver le nom à partir d'un indice
      [["a", f.text], ["d", f.more]].forEach(([tag, txt]) => {
        if (!txt || leaks(f, txt)) return;
        add(f, `${who} « ${txt} »`, f.name, pick(F, 3, same(f)).map((x) => x.name), info(f), tag);
      });
      // C : la période
      const yy = Math.abs(f.y - 476) <= 6 || Math.abs(f.y - 1492) <= 3 || Math.abs(f.y - 1789) <= 3;
      if (!yy) {
        const P = PERIODS(), pi = periodOf(f.y);
        const qq = f.t === "n" ? L2(`À quelle période appartient la naissance de ${f.name} ?`, `Which period does the birth of ${f.name} belong to?`) : f.t === "m" ? L2(`À quelle période meurt ${f.name} ?`, `In which period did ${f.name} die?`) : L2(`À quelle période appartient « ${f.name} » ?`, `Which period does “${f.name}” belong to?`);
        add(f, qq, P[pi], P.filter((_, i) => i !== pi), info(f), "c");
      }
    });
    return out;
  }
  const easyList = () => {
    if (EASY_LIST) return EASY_LIST;
    EASY_LIST = String(window.HISTORIA_EASY || "").split("\n").map((l) => l.split("|")).filter((p) => p.length === 7 && eraById(p[0]))
      .map((p, i) => ({ era: p[0], d: { q: p[1], c: p[2], w: [p[3], p[4], p[5]], e: p[6] }, key: `easy:${p[0]}:${i}` }));
    const n0 = EASY_LIST.length;
    const lvq = String(window.HISTORIA_LV || "").split("\n").map((l) => l.split("|")).filter((p) => p.length === 8 && eraById(p[0]))
      .map((p, i) => ({ era: p[0], lv: (+p[1]) - 1, d: { q: p[2], c: p[3], w: [p[4], p[5], p[6]], e: p[7] }, key: `easy:${p[0]}:lv${n0 + i}` }));
    EASY_LIST = EASY_LIST.concat(lvq);
    try { EASY_LIST = EASY_LIST.concat(genEasy().filter((x) => eraById(x.era))); } catch (err) { /* les questions faites à la main suffisent */ }
    return EASY_LIST;
  };
  const isGen = (x) => /^easy:[a-g]:/.test(x.key);
  /* Questions faites à la main : toutes ; questions fabriquées : en nombre égal, tirées au hasard. */
  const easyRaw = (scope) => {
    const base = easyList().filter((x) => !scope || scope === "all" || x.era === scope);
    const hand = base.filter((x) => !isGen(x));
    return hand.concat(shuffle(base.filter(isGen)).slice(0, hand.length));
  };
  const easyPool = (scope) => easyRaw(scope).map((x) => prep("qcm", x.d, x.key, eraById(x.era).title, L2("Culture générale", "General knowledge")));

  function tresorQuestions(scope) {
    const eras = scope === "all" ? playable : playable.filter((e) => e.id === scope);
    const used = new Set();
    const out = [];
    const levelPool = (a, b) => {
      const pool = [];
      eras.forEach((e) => e.levels.forEach((lv, i) => {
        if (i < a || i > b) return;
        lv.items.forEach((d, k) => { if (d.type === "qcm") pool.push(prep("qcm", d, `${e.id}:${i}:${k}`, e.title, lv.title)); });
      }));
      return pool;
    };
    const chosen = [];
    const take = (pool, n) => {
      const got = [];
      shuffle(pool).forEach((it) => {
        if (got.length >= n || used.has(it.q)) return;
        const sg = topicSig(it);
        if (chosen.some((c) => topicClash(c, sg))) return;
        used.add(it.q); chosen.push(sg); got.push(it);
      });
      return got;
    };
    const easy = easyPool(scope);
    const hasEasy = easy.length >= 7;
    // Questions 1-5 : culture générale. 6-10 : un peu de tout. 11-15 : niveau fiches.
    const t1 = hasEasy ? take(easy, 5) : take(levelPool(0, 2), 5);
    const t2 = shuffle((hasEasy ? take(easy, 2) : []).concat(take(levelPool(0, 4), hasEasy ? 3 : 5)));
    const t3 = take(levelPool(3, 9), 5);
    t1.concat(t2, t3).forEach((it) => out.push(it));
    return out.length === 15 ? out : null;
  }

  let T = null; // partie du Trésor en cours
  let TR = null; // résultat

  function startTresor(scope) {
    const qs = tresorQuestions(scope);
    if (!qs) return;
    T = { scope, qs, i: 0, sel: null, rev: false, help: null, removed: [], used: {}, seen: new Set(qs.map((q) => q.q)) };
    sfx("tap");
    go("tgame", {}, "push");
  }

  const crowdFor = (it, removed, rung) => {
    const okIdx = it.opts.findIndex((o) => o.ok);
    const live = it.opts.map((_, k) => k).filter((k) => !removed.includes(k));
    const acc = rung < 5 ? 0.8 : rung < 10 ? 0.58 : 0.42;
    let lead = Math.random() < (rung < 5 ? 0.97 : rung < 10 ? 0.88 : 0.72) ? okIdx : live.filter((k) => k !== okIdx)[Math.floor(Math.random() * (live.length - 1))];
    const pct = {};
    let left = 100;
    const mainPct = Math.round((acc + (Math.random() - 0.5) * 0.2) * 100);
    live.forEach((k) => (pct[k] = 0));
    pct[lead] = Math.min(Math.max(mainPct, 30), 92);
    left -= pct[lead];
    const others = live.filter((k) => k !== lead);
    others.forEach((k, n) => { const share = n === others.length - 1 ? left : Math.round(Math.random() * left * 0.6); pct[k] = share; left -= share; });
    return pct;
  };
  const expertSays = (it, rung) => {
    const okIdx = it.opts.findIndex((o) => o.ok);
    const sure = rung < 5 ? 0.92 : rung < 10 ? 0.8 : 0.66;
    const right = Math.random() < sure;
    const live = it.opts.map((_, k) => k).filter((k) => k !== okIdx);
    const pick = right ? okIdx : live[Math.floor(Math.random() * live.length)];
    const L = "ABCD"[pick];
    const txt = rung < 5
      ? [`Voilà un point que je connais bien : c'est la réponse ${L}.`, `Sans hésiter, la ${L}.`]
      : rung < 10
        ? [`Il me semble bien que c'est la ${L}, mais je ne le jurerais pas.`, `Mes manuscrits penchent pour la ${L}.`]
        : [`Honnêtement, je ne suis pas certain… je dirais la ${L}.`, `Question redoutable. Mon instinct d'historien me souffle la ${L}.`];
    return txt[Math.floor(Math.random() * txt.length)];
  };

  function useLifeline(kind) {
    if (!T || T.rev || T.used[kind]) return;
    const it = T.qs[T.i];
    T.used[kind] = true;
    sfx("tap");
    if (kind === "fifty") {
      const wrong = it.opts.map((o, k) => (o.ok ? -1 : k)).filter((k) => k >= 0);
      T.removed = shuffle(wrong).slice(0, 2);
      if (T.sel !== null && T.removed.includes(T.sel)) T.sel = null;
      T.help = { kind: "fifty" };
    } else if (kind === "pub") {
      T.help = { kind: "pub", pct: crowdFor(it, T.removed, T.i) };
    } else {
      T.help = { kind: "expert", say: expertSays(it, T.i) };
    }
    refreshT();
  }

  function endTresor(kind) {
    // kind : "wrong" | "stop" | "win"
    const reached = T.i + (T.rev && T.good ? 1 : 0); // bonnes réponses données
    const earn = kind === "win" ? LADDER[14] : kind === "stop" ? (reached > 0 ? prize(reached - 1) : 0) : safeEarn(reached);
    const scope = T.scope;
    const rec = (S.rec[scope] = S.rec[scope] || { rung: 0, earn: 0 });
    const newRecord = earn > rec.earn;
    rec.rung = Math.max(rec.rung, reached);
    rec.earn = Math.max(rec.earn, earn);
    const noHelp = !T.used.fifty && !T.used.pub && !T.used.expert;
    S.stats.tGames = (S.stats.tGames || 0) + 1;
    S.stats.tBest = Math.max(S.stats.tBest || 0, reached);
    if (reached > 15) rec.legend = Math.max(rec.legend || 0, reached - 15);
    if (kind === "win" && noHelp) S.stats.tClean = 1;
    if (scope === "all" && reached >= 10) S.stats.tAll10 = 1;
    const xp = Math.min(reached, 15) * 5 + (reached >= 15 ? 100 : 0) + Math.max(0, reached - 15) * 10;
    const rankBefore = rankIndex(S.xp);
    S.xp += xp;
    touchStreak();
    const medals = checkMedals();
    save();
    if (scope === "all" && window.HistoriaBoard && window.HistoriaBoard.enabled()) window.HistoriaBoard.submit(rec.earn);
    TR = { kind, reached, earn, newRecord, scope, xp, medals, league: leagueOf(rec.earn), rankUp: rankIndex(S.xp) > rankBefore ? RANKS[rankIndex(S.xp)].name : null, lastQ: T.qs[Math.min(T.i, 14)], celebrated: false };
    T = null;
    go("tresult", {}, "replace");
    if (window.HistoriaAds) window.HistoriaAds.quizFinished();
  }

  /* ===== Navigation ===== */
  let view = { name: "home" };
  let Q = null;   // partie en cours
  let R = null;   // dernier résultat

  const go = (name, params = {}, mode = "push") => {
    view = Object.assign({ name }, params);
    const st = Object.assign({ name }, params);
    if (mode === "push") history.pushState(st, "");
    else if (mode === "replace") history.replaceState(st, "");
    render();
  };
  const back = () => (history.length > 1 && history.state && history.state.name !== "home" ? history.back() : go("home", {}, "replace"));

  window.addEventListener("popstate", (e) => {
    const st = e.state || { name: "home" };
    closeSheet();
    if (st.name === "quiz" || st.name === "result" || st.name === "tgame" || st.name === "tresult" || st.name === "defense" || st.name === "run" || st.name === "memory") {
      T = null;
      view = (st.name === "defense" || st.name === "run" || st.name === "memory") ? { name: "jeux" } : { name: "home" };
      history.replaceState({ name: view.name }, "");
    } else {
      view = st;
    }
    render();
  });

  /* ===== Écrans ===== */
  const TABS = [
    { v: "home", label: "Apprendre", ico: () => ICONS.book },
    { v: "tresor", label: "Quiz", ico: () => ICONS.scroll },
    { v: "jeux", label: "Jeux", ico: () => ICONS.sword },
    { v: "gallery", label: "Personnages", ico: () => ICONS.helmet },
    { v: "medals", label: "Médailles", ico: () => ICONS.crown }
  ];
  const tabBar = (active) => `<nav class="tabbar" aria-label="Navigation">${TABS.map((t) => `<button class="tab ${t.v === active ? "on" : ""}" data-act="tab" data-v="${t.v}" ${t.v === active ? 'aria-current="page"' : ""}><span class="tab-ico">${t.ico()}</span><span>${t.label}</span></button>`).join("")}</nav>`;
  const withTabs = (html, active) => { document.body.classList.add("has-tabs"); document.body.dataset.tab = active; return html + tabBar(active); };

  // Illustration de la situation : retrouve l'époque et le niveau d'une question.
  const sitOfItem = (it) => {
    const e = it && ERAS.find((x) => x.title === it.era);
    if (!e) return "";
    const i = e.levels.findIndex((l) => l.title === it.lvl);
    return Art.situation(e.id, i < 0 ? null : i);
  };
  const picOfItem = (it, cap) => { const h = sitOfItem(it); return h ? `<figure class="pic sm" aria-hidden="true">${h}${cap ? `<figcaption>${esc(cap)}</figcaption>` : ""}</figure>` : ""; };

  // Ambiance : la couleur de l'époque teinte tout l'écran.
  const setTint = () => {
    const eid = view.name === "era" || view.name === "lesson" ? view.id : view.name === "quiz" && Q && Q.eraId ? Q.eraId : view.name === "result" && R && R.eraId ? R.eraId : view.name === "tgame" && T && T.scope !== "all" ? T.scope : null;
    const e = eid ? eraById(eid) : null;
    document.documentElement.style.setProperty("--tint", e ? e.accent : "#3456b2");
    document.documentElement.dataset.era = e ? e.scene : view.name === "tgame" || view.name === "tresor" || view.name === "tresult" ? "tresor" : "";
  };

  let adOn = false;
  const applyMusic = () => { if (Art.music) Art.music.sync(S.music !== false && !adOn && (view.name === "quiz" || view.name === "tgame" || view.name === "defense" || view.name === "run"), view.name === "defense" ? "croisades" : view.name === "run" ? "fuite" : view.name === "quiz" ? (Q && Q.eraId) || "tresor" : T && T.scope !== "all" ? T.scope : "tresor"); };
  window.addEventListener("historia:adshow", () => { adOn = true; applyMusic(); });
  window.addEventListener("historia:adhide", () => { adOn = false; applyMusic(); });

  const render = () => {
    if (view.name !== "defense" && DF) { flushGames(); if (DF.game) DF.game.destroy(); DF = null; }
    if (view.name !== "run" && RN) { flushGames(); if (RN.game) RN.game.destroy(); RN = null; }
    if (view.name !== "memory" && MM) { flushGames(); if (MM.game) MM.game.destroy(); MM = null; }
    window.scrollTo(0, 0);
    document.body.classList.remove("has-tabs");
    setTint();
    applyMusic();
    if (window.HistoriaAds) window.HistoriaAds.screen(view.name);
    if (view.name === "era" && eraById(view.id)) { $app.innerHTML = eraScreen(eraById(view.id)); return animateBars(); }
    if (view.name === "lesson" && eraById(view.id)) return ($app.innerHTML = lessonScreen(eraById(view.id), view.lv || 0));
    if (view.name === "quiz" && Q) return ($app.innerHTML = quizScreen());
    if (view.name === "tresor") { $app.innerHTML = withTabs(tresorMenu(), "tresor"); return animateBars(); }
    if (view.name === "settings") { $app.innerHTML = withTabs(settingsScreen(), "home"); return; }
    if (view.name === "shop") return ($app.innerHTML = shopScreen());
    if (view.name === "today") return ($app.innerHTML = todayScreen());
    if (view.name === "board") { $app.innerHTML = withTabs(boardScreen(), "tresor"); return; }
    if (view.name === "jeux") { $app.innerHTML = withTabs(jeuxMenu(), "jeux"); return; }
    if (view.name === "tgame" && T) return ($app.innerHTML = tgameScreen());
    if (view.name === "defense" && DF) { $app.innerHTML = defenseScreen(); return dfAttach(); }
    if (view.name === "run" && RN) { $app.innerHTML = runScreen(); return rnAttach(); }
    if (view.name === "memory" && MM) { $app.innerHTML = memoryScreen(); return mmAttach(); }
    if (view.name === "tresult" && TR) { $app.innerHTML = tresultScreen(); return celebrateT(); }
    if (view.name === "gallery") return ($app.innerHTML = withTabs(galleryScreen(), "gallery"));
    if (view.name === "medals") return ($app.innerHTML = withTabs(medalsScreen(), "medals"));
    if (view.name === "result" && R) { $app.innerHTML = resultScreen(); return celebrate(); }
    view = { name: "home" };
    setTint();
    $app.innerHTML = withTabs(homeScreen(), "home");
    animateBars();
  };

  const animateBars = () => {
    requestAnimationFrame(() => document.querySelectorAll(".bar > i[data-w]").forEach((el) => (el.style.width = el.dataset.w + "%")));
  };

  /* ===== Sans publicité (achat unique) ===== */
  const IAP = () => window.HistoriaIAP;
  const canSell = () => IAP() && IAP().available;
  function noAdsCard() {
    if (!canSell()) return "";
    if (IAP().adFree()) return `<p class="noads-done">${EN ? "Ad-free ✓" : "Sans publicité ✓"}</p>`;
    const pr = IAP().price();
    return `<section class="noads"><div><b>${EN ? "Ad-free" : "Sans publicité"}</b><span>${EN ? "Remove ads for life with a single purchase." : "Supprime les publicités à vie, en un seul achat."}</span></div>
      <button class="btn btn-gold" data-act="noads">${EN ? "Remove ads" : "Supprimer les pubs"}${pr ? ` · ${esc(pr)}` : ""}</button>
      <button class="linkbtn" data-act="restore">${EN ? "Restore my purchase" : "Rétablir mon achat"}</button></section>`;
  }
  function buyNoAds(btn) {
    if (!canSell()) return;
    btn.disabled = true;
    IAP().buy().then(() => { sfx("fanfare"); refreshAfterPurchase(); }).catch(() => { btn.disabled = false; });
  }
  function restoreNoAds(btn) {
    if (!canSell()) return;
    btn.disabled = true;
    IAP().restore().then(() => { btn.disabled = false; refreshAfterPurchase(); });
  }
  function refreshAfterPurchase() {
    const open = !!document.getElementById("overlay");
    if (open) { closeSheet(); openRanks(); }
    if (view.name === "home") render();
  }
  window.addEventListener("historia:adfree", refreshAfterPurchase);
  window.addEventListener("historia:iap", () => { if (view.name === "home" && !document.getElementById("overlay")) render(); });

  /* ===== Pour aller plus loin (livres, liens affiliés) ===== */
  const BAG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.200a2 2 0 0 1-2-1.800L5 8z"/><path d="M8.500 8V6.500a3.500 3.500 0 0 1 7 0V8"/></svg>';
  const shopOn = () => { const A = window.HistoriaAff; return !!(A && A.enabled()); };
  const shopCard = () => shopOn()
    ? `<button class="shopcard" data-act="shop" aria-label="${EN ? "Open the shop" : "Ouvrir la boutique"}">
        <span class="shop-ico">${BAG}</span>
        <span class="shop-tx"><i class="shop-tag">${EN ? "New" : "Nouveau"}</i><b>${EN ? "The Historia Shop" : "La boutique Historia"}</b><small>${EN ? "Helmets, chess sets, calligraphy… objects inspired by each era" : "Casques, échecs, calligraphie… des objets inspirés de chaque époque"}</small></span>
        <span class="shop-go">${UI.go}</span>
      </button>`
    : "";
  function shopScreen() {
    const A = window.HistoriaAff;
    const blocks = ERAS.map((e) => {
      const list = A && A.enabled() ? A.books(e.id) : [];
      if (!list.length) return "";
      return `<section class="shop-era" style="--accent:${e.accent}"><h2 class="shop-era-h"><span class="medal">${ICONS[e.icon]}</span><span>${esc(e.title)}<small>${esc(e.period)}</small></span></h2>
      <ul>${list.map((b) => `<li><button class="book shop-item" data-act="book" data-href="${esc(b.url)}"><span class="bk-ico">${BAG}</span><span class="bk-text"><b>${esc(b.title)}</b><small>${EN ? "See on Amazon" : "Voir sur Amazon"}</small></span><span class="go">${UI.go}</span></button></li>`).join("")}</ul></section>`;
    }).join("");
    return `<div class="screen"><div class="top"><button class="icon-btn" data-act="back" aria-label="${L2("Retour", "Back")}">${UI.back}</button></div>
      <div class="shop-hero"><span class="shop-ico big">${BAG}</span><h1>${EN ? "The Historia Shop" : "La boutique Historia"}</h1>
      <p>${EN ? "Objects inspired by each era. Links open Amazon." : "Des objets inspirés de chaque époque. Les liens ouvrent Amazon."}</p></div>
      ${blocks}
      <p class="aff-note">${esc(A ? A.disclosure() : "")}</p></div>`;
  }

  /* ===== Personnage et saint du jour ===== */
  const MONTHS = EN
    ? ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    : ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const L2 = (fr, en) => (EN ? en : fr);
  let DAILY_MAP = null;
  const dailyMaps = () => {
    if (DAILY_MAP) return DAILY_MAP;
    const D = window.HISTORIA_DAILY || {};
    const parse = (s) => { const o = {}; String(s || "").split("\n").forEach((l) => { const p = l.split("|"); if (p.length > 1) o[p[0]] = p.slice(1); }); return o; };
    const more = {};
    String(window.HISTORIA_MORE || "").split("\n").forEach((l) => { const i = l.indexOf("|"); if (i > 0) more[l.slice(0, i)] = l.slice(i + 1); });
    const who = {};
    String(window.HISTORIA_WHO || "").split("\n").forEach((l) => { const i = l.indexOf("|"); if (i > 0) who[l.slice(0, i)] = l.slice(i + 1); });
    DAILY_MAP = { f: parse(D.figures), s: parse(D.saints), m: more, w: who };
    return DAILY_MAP;
  };
  const CROSS_ICO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M6 9h12"/></svg>';
  const toRoman = (n) => { const t = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]]; let r = ""; t.forEach(([v, c]) => { while (n >= v) { r += c; n -= v; } }); return r; };
  const yearContext = (y, now) => {
    const ago = now.getFullYear() - y;
    const c = Math.ceil(Math.abs(y) / 100);
    const cent = EN ? `${c}${c % 10 === 1 && c !== 11 ? "st" : c % 10 === 2 && c !== 12 ? "nd" : c % 10 === 3 && c !== 13 ? "rd" : "th"} century${y < 0 ? " BC" : ""}` : `${toRoman(c)}${c === 1 ? "er" : "e"} siècle${y < 0 ? " av. J.-C." : ""}`;
    const per = y < 477 ? L2("Antiquité", "Antiquity") : y < 1492 ? L2("Moyen Âge", "Middle Ages") : y < 1789 ? L2("Temps modernes", "Early modern era") : L2("Époque contemporaine", "Modern era");
    const n = ago.toLocaleString(EN ? "en-US" : "fr-FR");
    return `${L2(`Il y a ${n} ans`, `${n} years ago`)} · ${cent} · ${per}`;
  };
  function todayCard() {
    const now = new Date();
    const key = String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
    const maps = dailyMaps();
    const f = maps.f[key];
    const sn = maps.s[key];
    if (!f && !sn) return "";
    const day = now.getDate();
    const dateTxt = EN ? `${MONTHS[now.getMonth()]} ${day}` : `${day === 1 ? "1er" : day} ${MONTHS[now.getMonth()]}`;
    let fig = "";
    if (f) {
      const y = fmtYear(Number(f[2]));
      const when = f[0] === "n" ? L2(`Né en ${y}`, `Born in ${y}`) : f[0] === "m" ? L2(`Mort en ${y}`, `Died in ${y}`) : L2(`En ${y}`, `In ${y}`);
      fig = `<h2 class="today-name">${esc(f[1])}</h2><p class="today-sub">${esc(when)}</p><p class="today-text">${esc(f[3])}</p>`;
    }
    const saint = sn ? `<p class="today-saint">${CROSS_ICO}<span>${L2("Saint du jour", "Saint of the day")} : <b>${esc(sn[0])}</b></span></p>` : "";
    const more = f ? `<button type="button" class="today-go" data-act="today-more">${L2("En savoir plus", "Learn more")} ›</button>` : "";
    return `<section class="today" aria-label="${L2("Aujourd'hui", "Today")}"><p class="today-date">${L2("Aujourd'hui", "Today")}, ${esc(dateTxt)}</p>${fig}${saint}${more}</section>`;
  }
  function todayScreen() {
    const now = new Date();
    const key = String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
    const maps = dailyMaps();
    const f = maps.f[key];
    if (!f) return `<div class="screen"><div class="top"><button class="icon-btn" data-act="back" aria-label="${L2("Retour", "Back")}">${UI.back}</button></div></div>`;
    const y = fmtYear(Number(f[2]));
    const when = f[0] === "n" ? L2(`Né en ${y}`, `Born in ${y}`) : f[0] === "m" ? L2(`Mort en ${y}`, `Died in ${y}`) : L2(`En ${y}`, `In ${y}`);
    const sn = maps.s[key];
    return `<div class="screen today-page">
      <div class="top"><button class="icon-btn" data-act="back" aria-label="${L2("Retour", "Back")}">${UI.back}</button></div>
      <h2 class="today-pname">${esc(f[1])}</h2><p class="today-sub">${esc(when)}</p>
      ${maps.w[key] ? `<p class="who-h">${L2("Qui est-ce ?", "Who is it?")}</p><p class="who-t">${esc(maps.w[key])}</p>` : ""}
      <p class="who-h">${L2("Ce jour-là", "On this day")}</p>
      <p class="who-t">${esc(f[3])}</p>${maps.m[key] ? `<p class="who-t">${esc(maps.m[key])}</p>` : ""}
      <p class="today-ctx">${esc(yearContext(Number(f[2]), now))}</p>
      ${sn ? `<p class="today-saint">${CROSS_ICO}<span>${L2("Saint du jour", "Saint of the day")} : <b>${esc(sn[0])}</b></span></p>` : ""}
      <div class="stack"><button class="btn btn-line" data-act="back">${L2("Retour", "Back")}</button></div></div>`;
  }

  /* ===== Conquête (jeu du chevalier) ===== */
  const DF_XP = 30;
  let DF = null;
  const dfStats = () => (S.stats.defense = Object.assign({ plays: 0, wins: 0, best: 0 }, S.stats.defense));
  function dfRec(r) {
    const st = dfStats(), g = DF && DF.game;
    if (g && g._c) return;
    if (g) g._c = 1;
    st.plays++;
    if (r.score > st.best) { st.best = r.score; if (g) g._rec = 1; }
    if (r.win) st.wins++;
    save();
    if (window.HistoriaBoard && window.HistoriaBoard.enabled()) window.HistoriaBoard.submit(st.best, "defense");
  }
  function startDefense() {
    if (!window.HistoriaDefense) return;
    sfx("tap");
    DF = { game: null, phase: "intro", res: null };
    go("defense", {}, view.name === "defense" ? "replace" : "push");
  }
  function dfIntro() {
    const st = dfStats();
    return `<div class="df-card"><h2>${L2("Conquête !", "Conquest!")}</h2>
      <p>${L2("Chevalier d'Orient, ouvre-toi un royaume : franchis les obstacles, chaque porte te donne un territoire. Et ça ne s'arrête jamais !", "Knight of the East, carve out a kingdom: clear the obstacles, every gate wins you a territory. And it never ends!")}</p>
      <ul class="df-how"><li><b>${L2("Touche l'écran", "Tap the screen")}</b> ${L2("pour faire bondir ton cheval.", "to make your horse leap.")}</li><li>${L2("Ça s'accélère, puis les obstacles se mettent à bouger. Après 200, la course continue vers la Perse, la Chine et le Japon…", "It speeds up, then the obstacles start to move. After 200, the ride goes on…")}</li><li>${L2("Le paysage change : campagne, hameau, village, ville, château, empire.", "The scenery changes: countryside, hamlet, village, city, castle, empire.")}</li><li>${L2("Ton chevalier gagne en prestance à chaque palier.", "Your knight grows more splendid at every stage.")}</li></ul>
      <button class="btn btn-gold" data-act="dfgo">${L2("En selle !", "Ride!")}</button>
      <button class="btn btn-line" data-act="dfquit">${L2("Retour", "Back")}</button>
      ${st.plays ? `<small class="df-rec">${L2(`Record : ${st.best} territoires`, `Best: ${st.best} territories`)}</small>` : ""}</div>`;
  }
  function dfEnd(r) {
    const st = dfStats();
    dfRec(r);
    const rec = !!(DF && DF.game && DF.game._rec);
    const xp = Math.min(40, Math.floor(r.score / 5)) + (r.score > 200 ? Math.min(60, Math.floor((r.score - 200) / 4)) : 0);
    S.xp += xp;
    save();
    if (window.HistoriaAds) window.HistoriaAds.quizFinished();
    if (r.win) Art.confetti();
    const SG = window.HistoriaDefense.STAGES[r.stage];
    const over = document.getElementById("df-over");
    if (!over) return;
    over.innerHTML = `<div class="df-card df-end ${r.win ? "win" : "lose"}"><h2>${r.win ? L2("Un empire est né, et la faim demeure !", "An empire is born, and the hunger remains!") : L2("Ton cheval s'effondre…", "Your horse has fallen…")}</h2>
      <p class="df-big">${r.score} <small>${L2("territoires", "territories")}</small>${rec ? ` <em>${L2("Nouveau record !", "New record!")}</em>` : ""}</p>
      <p>${L2("Tu t'es arrêté en :", "You stopped in:")} <b>${EN ? SG.en : SG.fr}</b>${xp ? ` · <b>+${xp} XP</b>` : ""}</p>
      <p class="df-fact">${L2("Les seigneurs du Moyen Âge s'agrandissaient par la guerre, mais aussi par le mariage et l'héritage.", "Medieval lords grew their lands by war, but also by marriage and inheritance.")}</p>
      <div class="stack"><button class="btn btn-gold" data-act="dfgo">${L2("Rejouer", "Play again")}</button><button class="btn btn-line" data-act="dfquit">${L2("Retour au menu Jeux", "Back to the Games menu")}</button></div></div>`;
    over.hidden = false;
  }
  function dfAttach() {
    const canvas = document.getElementById("df-canvas");
    if (!canvas || !DF) return;
    DF.game = window.HistoriaDefense.create(canvas, { lang: EN ? "en" : "fr", sfx, buzz, onOver: (r) => { if (DF) dfRec(r); }, onEnd: (r) => { if (DF) { DF.phase = "end"; dfEnd(r); } } });
    const over = document.getElementById("df-over");
    if (over) { over.innerHTML = dfIntro(); over.hidden = false; }
  }
  function dfGo() {
    if (!DF || !DF.game) return;
    const over = document.getElementById("df-over");
    if (over) over.hidden = true;
    DF.phase = "play";
    DF.game.destroy();
    const canvas = document.getElementById("df-canvas");
    DF.game = window.HistoriaDefense.create(canvas, { lang: EN ? "en" : "fr", sfx, buzz, onOver: (r) => { if (DF) dfRec(r); }, onEnd: (r) => { if (DF) { DF.phase = "end"; dfEnd(r); } } });
    DF.game.start();
  }
  const defenseScreen = () => `<div class="screen dfscreen" id="defense"><button class="df-back" data-act="dfquit" aria-label="${L2("Retour", "Back")}">${UI.back}<span>${L2("Retour", "Back")}</span></button>
    <div class="df-wrap"><canvas id="df-canvas" aria-label="${L2("Jeu : conquête de territoires", "Game: conquer territories")}"></canvas><div class="df-over" id="df-over"></div></div></div>`;
  function defenseCard() {
    const st = (S.stats && S.stats.defense) || { plays: 0, wins: 0, best: 0 };
    const rec = st.plays ? `<small class="mz-rec">${L2(`Record : ${st.best} territoires`, `Best: ${st.best} territories`)}</small>` : "";
    return `<section class="df-menu"><div class="df-menu-art" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M14 52 L46 14" stroke="#e8edf5" stroke-width="5" stroke-linecap="round"/><path d="M10 44 L22 56" stroke="#b8892b" stroke-width="5" stroke-linecap="round"/><path d="M50 52 L18 14" stroke="#e8edf5" stroke-width="5" stroke-linecap="round"/><path d="M54 44 L42 56" stroke="#b8892b" stroke-width="5" stroke-linecap="round"/><path d="M22 10 l6 8 4-10 4 10 6-8 -2 14 h-16z" fill="#f0c64b" stroke="#7a5818" stroke-width="2"/></svg></div>
      <div><h2>${L2("Conquête !", "Conquest!")}</h2>
      <p>${L2("Un chevalier, un cheval qui bondit, des territoires à l'infini : de la Terre sainte jusqu'au Japon. Le paysage et ton armure changent à chaque étape. Touche pour sauter !", "A knight, a leaping horse, endless territories: from the Holy Land all the way to Japan. The scenery and your armour change at every stage. Tap to jump!")}</p>
      <button class="btn btn-gold" data-act="dfstart">${L2("Jouer", "Play")}</button>${rec}</div></section>`;
  }

  /* ===== La Fuite (course du révolutionnaire) ===== */
  let RN = null;
  const rnStats = () => (S.stats.run = Object.assign({ plays: 0, best: 0, far: 0 }, S.stats.run));
  function rnRec(r) {
    const st = rnStats(), g = RN && RN.game;
    if (g && g._c) return;
    if (g) g._c = 1;
    st.plays++;
    if (r.score > st.best) { st.best = r.score; if (g) g._rec = 1; }
    if (r.meters > st.far) st.far = r.meters;
    save();
    if (window.HistoriaBoard && window.HistoriaBoard.enabled()) window.HistoriaBoard.submit(st.best, "run");
  }
  function flushGames() {
    try {
      if (DF && DF.game && DF.game._state) { const s0 = DF.game._state(); if (s0.over) dfRec({ score: s0.score, win: s0.score >= 200 }); }
      if (MM && MM.game && MM.game._state) { const s2 = MM.game._state(); if (s2.over) mmRec({ rounds: s2.rounds }); }
      if (RN && RN.game && RN.game._state) { const s1 = RN.game._state(); if (s1.over) rnRec({ score: s1.finalScore, meters: Math.floor(s1.dist) }); }
    } catch (e) { /* ignoré */ }
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden) flushGames(); });
  window.addEventListener("pagehide", flushGames);
  function startRun() {
    if (!window.HistoriaRun) return;
    sfx("tap");
    RN = { game: null, phase: "intro" };
    go("run", {}, view.name === "run" ? "replace" : "push");
  }
  function rnIntro() {
    const st = rnStats();
    return `<div class="df-card"><h2>${L2("La Fuite !", "The Escape!")}</h2>
      <p>${L2("Paris, 1789. Tu as osé crier « Vive la Nation ! » : la garde royale est à tes trousses. Cours, esquive, ne te laisse pas rattraper !", "Paris, 1789. You dared to shout “Long live the Nation!”: the royal guard is on your heels. Run, dodge, don't get caught!")}</p>
      <ul class="df-how"><li><b>${L2("Glisse à gauche / à droite", "Swipe left / right")}</b> ${L2("pour changer de voie.", "to change lane.")}</li><li><b>${L2("Vers le haut", "Swipe up")}</b> ${L2("pour sauter les caisses, ", "to jump crates, ")}<b>${L2("vers le bas", "down")}</b> ${L2("pour passer sous les poutres.", "to slide under beams.")}</li><li>${L2("Un obstacle heurté rapproche la garde : un deuxième faux pas dans les 8 secondes et tu es arrêté. Paris, villages, forêts, campagne : la course ne s'arrête jamais et ne fait que s'accélérer…", "Hitting an obstacle lets the guards close in: a second slip within 8 seconds and you are arrested. Paris, villages, forests, countryside: the chase never ends and only gets faster…")}</li></ul>
      <button class="btn btn-gold" data-act="rngo">${L2("Courir !", "Run!")}</button>
      <button class="btn btn-line" data-act="rnquit">${L2("Retour", "Back")}</button>
      ${st.plays ? `<small class="df-rec">${L2(`Record : ${st.best} points`, `Best: ${st.best} points`)}</small>` : ""}</div>`;
  }
  function rnEnd(r) {
    const st = rnStats();
    rnRec(r);
    const rec = !!(RN && RN.game && RN.game._rec);
    const xp = Math.min(40, Math.floor(r.score / 25));
    S.xp += xp;
    save();
    if (window.HistoriaAds) window.HistoriaAds.quizFinished();
    if (rec && r.score > 0) Art.confetti();
    const over = document.getElementById("df-over");
    if (!over) return;
    over.innerHTML = `<div class="df-card df-end lose"><h2>${L2("Arrêté au nom du Roi !", "Arrested in the King's name!")}</h2>
      <p class="df-big">${r.score} <small>${L2("points", "points")}</small>${rec ? ` <em>${L2("Nouveau record !", "New record!")}</em>` : ""}</p>
      <p>${r.meters} m · ${r.coins} ${L2("cocardes", "cockades")}${xp ? ` · <b>+${xp} XP</b>` : ""}</p>
      <p class="df-fact">${L2("En 1789, la cocarde bleu-blanc-rouge naît à Paris : elle mêle le bleu et le rouge de la ville au blanc de la monarchie.", "In 1789 the blue-white-red cockade was born in Paris: it joined the blue and red of the city to the white of the monarchy.")}</p>
      <div class="stack"><button class="btn btn-gold" data-act="rngo">${L2("Rejouer", "Play again")}</button><button class="btn btn-line" data-act="rnquit">${L2("Retour au menu Jeux", "Back to the Games menu")}</button></div></div>`;
    over.hidden = false;
  }
  function rnMake() {
    return window.HistoriaRun.create(document.getElementById("df-canvas"), { lang: EN ? "en" : "fr", sfx, buzz, best: rnStats().best, onOver: (r) => { if (RN) rnRec(r); }, onEnd: (r) => { if (RN) { RN.phase = "end"; rnEnd(r); } } });
  }
  function rnAttach() {
    if (!document.getElementById("df-canvas") || !RN) return;
    RN.game = rnMake();
    const over = document.getElementById("df-over");
    if (over) { over.innerHTML = rnIntro(); over.hidden = false; }
  }
  function rnGo() {
    if (!RN || !RN.game) return;
    const over = document.getElementById("df-over");
    if (over) over.hidden = true;
    RN.phase = "play";
    RN.game.destroy();
    RN.game = rnMake();
    RN.game.start();
  }
  const runScreen = () => `<div class="screen dfscreen" id="run"><button class="df-back" data-act="rnquit" aria-label="${L2("Retour", "Back")}">${UI.back}<span>${L2("Retour", "Back")}</span></button>
    <div class="df-wrap"><canvas id="df-canvas" aria-label="${L2("Jeu : fuir la garde royale", "Game: escape the royal guard")}"></canvas><div class="df-over" id="df-over"></div></div></div>`;
  function runCard() {
    const st = (S.stats && S.stats.run) || { plays: 0, best: 0 };
    const rec = st.plays ? `<small class="mz-rec">${L2(`Record : ${st.best} points`, `Best: ${st.best} points`)}</small>` : "";
    return `<section class="df-menu rn-menu"><div class="df-menu-art" aria-hidden="true"><svg viewBox="0 0 64 64"><circle cx="32" cy="22" r="10" fill="#e8b890"/><path d="M20 20 Q24 4 38 8 Q50 6 46 20 Z" fill="#c8323c"/><circle cx="43" cy="16" r="3" fill="#fff"/><path d="M18 58 L22 34 H42 L46 58 Z" fill="#2f4fa8"/><path d="M22 36 L42 56" stroke="#f2efe6" stroke-width="4"/></svg></div>
      <div><h2>${L2("La Fuite !", "The Escape!")}</h2>
      <p>${L2("Révolutionnaire poursuivi par la garde royale, cours dans les rues de Paris : esquive, saute, glisse… Une course sans fin, de plus en plus rapide !", "A revolutionary hunted by the royal guard, run through the streets of Paris: dodge, jump, slide… An endless chase that keeps getting faster!")}</p>
      <button class="btn btn-gold" data-act="rnstart">${L2("Jouer", "Play")}</button>${rec}</div></section>`;
  }

  /* ===== Mémoire du Royaume (paires de cartes) ===== */
  let MM = null;
  const mmStats = () => (S.stats.memory = Object.assign({ plays: 0, best: 0 }, S.stats.memory));
  function mmRec(r) {
    const st = mmStats(), g = MM && MM.game;
    if (g && g._c) return;
    if (g) g._c = 1;
    st.plays++;
    if (r.rounds > st.best) { st.best = r.rounds; if (g) g._rec = 1; }
    save();
    if (window.HistoriaBoard && window.HistoriaBoard.enabled()) window.HistoriaBoard.submit(st.best, "memory");
  }
  function startMemory() {
    if (!window.HistoriaMemory) return;
    sfx("tap");
    MM = { game: null, phase: "intro" };
    go("memory", {}, view.name === "memory" ? "replace" : "push");
  }
  function mmIntro() {
    const st = mmStats();
    return `<div class="df-card"><h2>${L2("Mémoire du Royaume", "Memory of the Kingdom")}</h2>
      <p>${L2("Retrouve les paires de cartes à thème de l'Histoire de France. Manche 1 : 2 cartes, manche 2 : 4 cartes, puis 6, 8, 10… sans limite ! Tu n'as qu'une minute par manche, et rien n'est montré avant !", "Find the pairs of French-history cards. Round 1: 2 cards, round 2: 4 cards, then 6, 8, 10… without limit! You only get one minute per round, and nothing is shown beforehand!")}</p>
      <button class="btn btn-gold" data-act="mmgo">${L2("Jouer", "Play")}</button>
      <button class="btn btn-line" data-act="bdopen" data-k="memory">${L2("Classement", "Leaderboard")}</button>
      <button class="btn btn-line" data-act="mmquit">${L2("Retour", "Back")}</button>
      ${st.plays ? `<small class="df-rec">${L2(`Record : ${st.best} manche${st.best > 1 ? "s" : ""}`, `Best: ${st.best} round${st.best > 1 ? "s" : ""}`)}</small>` : ""}</div>`;
  }
  function mmEnd(r) {
    mmRec(r);
    const rec = !!(MM && MM.game && MM.game._rec);
    const xp = Math.min(30, r.rounds * 3);
    if (xp) { S.xp += xp; save(); }
    if (window.HistoriaAds) window.HistoriaAds.quizFinished();
    if (rec && r.rounds > 0) Art.confetti();
    const over = document.getElementById("df-over");
    if (!over) return;
    over.innerHTML = `<div class="df-card df-end lose"><h2>${L2("Le temps est écoulé !", "Time's up!")}</h2>
      <p class="df-big">${r.rounds} <small>${L2(r.rounds > 1 ? "manches réussies" : "manche réussie", r.rounds > 1 ? "rounds cleared" : "round cleared")}</small>${rec ? ` <em>${L2("Nouveau record !", "New record!")}</em>` : ""}</p>
      <p>${xp ? `<b>+${xp} XP</b>` : L2("Réessaie : la mémoire se travaille !", "Try again: memory can be trained!")}</p>
      <div class="stack"><button class="btn btn-gold" data-act="mmgo">${L2("Rejouer", "Play again")}</button><button class="btn btn-line" data-act="bdopen" data-k="memory">${L2("Classement", "Leaderboard")}</button><button class="btn btn-line" data-act="mmquit">${L2("Retour au menu Jeux", "Back to the Games menu")}</button></div></div>`;
    over.hidden = false;
  }
  function mmMake() {
    return window.HistoriaMemory.create(document.getElementById("mm-root"), { lang: EN ? "en" : "fr", sfx, buzz, onEnd: (r) => { if (MM) { MM.phase = "end"; mmEnd(r); } } });
  }
  function mmAttach() {
    if (!document.getElementById("mm-root") || !MM) return;
    MM.game = mmMake();
    const over = document.getElementById("df-over");
    if (over) { over.innerHTML = mmIntro(); over.hidden = false; }
  }
  function mmGo() {
    if (!MM || !MM.game) return;
    const over = document.getElementById("df-over");
    if (over) over.hidden = true;
    MM.phase = "play";
    MM.game.destroy();
    MM.game = mmMake();
    MM.game.start();
  }
  const memoryScreen = () => `<div class="screen dfscreen mmscreen" id="memory"><button class="df-back" data-act="mmquit" aria-label="${L2("Retour", "Back")}">${UI.back}<span>${L2("Retour", "Back")}</span></button>
    <div class="df-wrap"><div class="mm-root" id="mm-root"></div><div class="df-over" id="df-over"></div></div></div>`;
  function memCard() {
    const st = (S.stats && S.stats.memory) || { plays: 0, best: 0 };
    const rec = st.plays ? `<small class="mz-rec">${L2(`Record : ${st.best} manche${st.best > 1 ? "s" : ""}`, `Best: ${st.best} round${st.best > 1 ? "s" : ""}`)}</small>` : "";
    return `<section class="df-menu mm-menu"><div class="df-menu-art" aria-hidden="true"><svg viewBox="0 0 64 64"><rect x="6" y="14" width="24" height="32" rx="4" fill="#3d2f7a" stroke="#d5ab4a" stroke-width="2.500"/><rect x="34" y="18" width="24" height="32" rx="4" fill="#fff3d2" stroke="#b0862a" stroke-width="2.500" transform="rotate(8 46 34)"/><path d="M46 26l3 6 6 1-4.500 4 1.500 7-6-3.500L40 44l1.500-7L37 33l6-1z" fill="#2f4fa8"/><path d="M18 24c-2 3-2.600 6-1.500 9l-3-2.300c-1.300 2.300-.4 4.700 2.400 5.200L15 39h6l-1.900-3.100c2.800-.5 3.700-2.900 2.400-5.200L18.500 33c1.100-3 .5-6-1.500-9z" fill="#f3dc92" transform="translate(1 1)"/></svg></div>
      <div><h2>${L2("Mémoire du Royaume", "Memory of the Kingdom")}</h2>
      <p>${L2("Retrouve les paires cachées : 2 cartes, puis 4, 6, 8… Tu n'as qu'une minute par manche !", "Find the hidden pairs: 2 cards, then 4, 6, 8… You only have one minute per round!")}</p>
      <button class="btn btn-gold" data-act="mmstart">${L2("Jouer", "Play")}</button> <button class="btn btn-line" data-act="bdopen" data-k="memory">${L2("Classement", "Leaderboard")}</button>${rec}</div></section>`;
  }

  function homeScreen() {
    const idx = rankIndex(S.xp);
    const next = RANKS[idx + 1];
    const base = RANKS[idx].xp;
    const pct = next ? Math.round(((S.xp - base) / (next.xp - base)) * 100) : 100;
    const streak = displayStreak();
    const doneToday = S.daily === today();
    const tgt = nextTarget();

    const eraCards = ERAS.map((e) => {
      const n = e.levels.length;
      const p = passedCount(e);
      const soon = !n;
      return `
      <li>
        <button class="era ${soon ? "soon" : ""}" style="--accent:${e.accent}" data-act="era" data-id="${e.id}" ${soon ? "disabled" : ""} aria-label="${esc(e.title)}, ${p} niveaux réussis sur ${n}">
          <span class="era-art">${Art.situation(e.id)}</span>
          <span class="era-body">
            <span class="medal">${ICONS[e.icon]}</span>
            <span class="era-text">
              <span class="numeral">Époque ${e.num}${sealed(e) ? ` <span class="sealed" title="Sceau obtenu">${UI.seal}</span>` : ""}</span>
              <span class="era-title">${esc(e.title)}</span>
              <span class="era-period">${esc(e.period)}</span>
              <span class="era-prog"><span class="bar"><i data-w="${n ? Math.round((p / n) * 100) : 0}"></i></span>${soon ? "Bientôt" : `${p}/${n}`}</span>
            </span>
            <span class="era-go">${UI.go}</span>
          </span>
        </button>
      </li>`;
    }).join("");

    const resume = tgt
      ? `<button class="resume" data-act="start" data-id="${tgt.e.id}" data-lv="${tgt.i}" style="--accent:${tgt.e.accent}">
          <span class="resume-medal">${ICONS[tgt.e.icon]}</span>
          <span class="resume-text"><b>${S.last ? "Reprendre" : "Commencer"}</b><span>${esc(tgt.e.title)} · Niveau ${tgt.i + 1} — ${esc(tgt.e.levels[tgt.i].title)}</span></span>
          <span class="go">${UI.go}</span>
        </button>`
      : "";

    return `
    <div class="screen">
      <header class="brand">
        <button class="set-pill" data-act="settings" aria-label="${L2("Paramètres", "Settings")}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></button>
        <button class="lang-pill" data-act="lang" aria-label="Langue / Language">${EN ? "FR" : "EN"}</button>
        <h1 class="wordmark">HISTORIA</h1>
        <p class="tagline">L'histoire de France et de la chrétienté</p>
        <div class="rule">${UI.lisSmall}</div>
      </header>

      <button class="rank" data-act="ranks" aria-label="Voir les rangs. Rang actuel : ${RANKS[idx].name}">
        ${shield(idx)}
        <span>
          <span class="rank-name" style="display:block">${RANKS[idx].name}</span>
          <span class="bar"><i data-w="${pct}"></i></span>
          <span class="rank-meta">
            <span>${next ? `${S.xp} / ${next.xp} XP` : `${S.xp} XP`}</span>
            <span class="streak">${UI.flame}${streak > 0 ? `${streak} ${plural(streak, "jour", "jours")} de suite` : "Lancez votre série"}</span>
          </span>
        </span>
      </button>

      ${shopCard()}
      ${todayCard()}
      <header class="learn-head">
        <p class="learn-orn" aria-hidden="true"><span></span>✦<span></span></p>
        <h2 class="learn-title">Voyage à travers les siècles</h2>
        <p class="learn-sub">Choisis ton époque, découvre ses grandes histoires, puis relève le défi du quiz : chaque étoile gagnée te fait grimper de rang !</p>
        <ol class="learn-steps"><li><b>1</b> Lis la fiche</li><li><b>2</b> Joue au quiz</li><li><b>3</b> Gagne des étoiles</li></ol>
      </header>
      <ul class="eras">${eraCards}</ul>

      ${noAdsCard()}
      ${adSlot()}
      <p class="foot"><button class="linkbtn" data-act="privacy">Confidentialité</button></p>
    </div>`;
  }

  function eraScreen(e) {
    const p = passedCount(e);
    const st = starsTotal(e);
    const rows = e.levels.map((lv, i) => {
      const open = unlocked(e, i);
      const s = starsOf(e.id, i);
      const cls = !open ? "locked" : s >= 1 ? "done" : "now";
      const qz = open ? `data-act="start" data-id="${e.id}" data-lv="${i}"` : "disabled";
      return `
      <li class="lv ${cls}">
        <button class="lv-main" data-act="lesson" data-id="${e.id}" data-lv="${i}" aria-label="Apprendre : niveau ${i + 1}, ${esc(lv.title)}">
          <span class="lv-pic"><span class="lv-thumb">${Art.situation(e.id, i)}</span><span class="lv-num">${i + 1}</span></span>
          <span class="lv-text"><b>${esc(lv.title)}</b><small>${esc(lv.lesson.d)}</small></span>
          ${open ? starsRow(s) : ""}
        </button>
        <button class="lv-read lv-quiz" ${qz} aria-label="${open ? `Quiz du niveau ${i + 1}` : `Quiz du niveau ${i + 1}, verrouillé : réussis le quiz précédent`}"><span class="qi">${open ? UI.go : UI.lock}</span><span class="qt">Quiz</span></button>
      </li>`;
    }).join("");

    return `
    <div class="screen" style="--accent:${e.accent}">
      <div class="art-hero">
        ${Art.situation(e.id)}
        <button class="icon-btn back-float" data-act="back" aria-label="Retour">${UI.back}</button>
        <div class="art-title">
          <span class="medal">${ICONS[e.icon]}</span>
          <div>
            <p class="numeral-big">Époque ${e.num}</p>
            <h1>${esc(e.title)}</h1>
            <p class="era-period">${esc(e.period)}</p>
          </div>
        </div>
      </div>
      <p class="intro-line">${esc(e.intro)}</p>
      <div class="facts">
        <div class="fact"><b>${p}/${e.levels.length}</b><span>niveaux réussis</span></div>
        <div class="fact"><b>${st}/${e.levels.length * 3}</b><span>étoiles</span></div>
        <div class="fact"><b class="${sealed(e) ? "gold" : ""}">${sealed(e) ? "Obtenu" : "—"}</b><span>sceau</span></div>
      </div>
      <p class="mix-note">Touche un niveau pour lire sa fiche, puis passe au quiz (<span class="inline-ico">${UI.go}</span>). Réussir un quiz débloque le niveau suivant.</p>
      <ol class="levels">${rows}</ol>
      ${adSlot()}
    </div>`;
  }

  /* ===== Fiche (facultative) ===== */
  function lessonScreen(e, i) {
    const lv = e.levels[i];
    const L = lv.lesson;
    const body = String(L.p).split("\n\n").map((b) => (b.startsWith("## ") ? `<h2 class="sc-h">${esc(b.slice(3))}</h2>` : `<p class="sc-text">${esc(b)}</p>`)).join("");
    const fun = (L.fun || []).length
      ? `<aside class="fun"><h3>Le saviez-vous ?</h3>${L.fun.map((f) => `<p>${esc(f)}</p>`).join("")}</aside>`
      : "";
    return `
    <div class="screen lesson" style="--accent:${e.accent}">
      <div class="top">
        <button class="icon-btn" data-act="back" aria-label="Fermer la fiche">${UI.close}</button>
        <p class="lesson-crumb">Niveau ${i + 1} · ${esc(lv.title)}</p>
      </div>
      <figure class="illum" aria-hidden="true">${Art.situation(e.id, i)}<figcaption>${esc(Art.situationName(e.id, i) || lv.title)} · ${esc(L.d)}</figcaption></figure>
      <article class="scroll-card">
        <div class="sc-head">
          <span class="sc-medal">${ICONS[e.icon]}</span>
          <span class="sc-meta"><span class="sc-era">${esc(e.title)}</span><span class="sc-date">${esc(L.d)}</span></span>
        </div>
        <h1 class="sc-title">${esc(L.t)}</h1>
        ${L.hook ? `<p class="sc-hook">${esc(L.hook)}</p>` : ""}
        <div class="sc-rule">${UI.lisSmall}</div>
        <div class="sc-body">${body}</div>
        ${fun}
      </article>
      <div class="stack">
        <button class="btn btn-gold" data-act="start" data-id="${e.id}" data-lv="${i}" ${unlocked(e, i) ? "" : "disabled"}>${unlocked(e, i) ? "Passer au quiz du niveau" : "Réussis le quiz précédent pour débloquer le quiz"}</button>
      </div>
    </div>`;
  }

  /* ===== Parties ===== */
  const freshState = (it) => ({ done: false, good: null, pick: null, picked: [], sel: null, pairs: {}, col: {}, v: it.type === "year" ? it.start : 0 });

  function startQuiz(items, meta) {
    Q = Object.assign({ items, i: 0, right: 0, xp: 0, missed: [], rankStart: rankIndex(S.xp), st: freshState(items[0]) }, meta);
    go("quiz", {}, meta.replace ? "replace" : "push");
  }

  function quizScreen() {
    const it = Q.items[Q.i];
    const e = Q.eraId ? eraById(Q.eraId) : null;
    const segs = Q.items.map((_, k) => `<i class="${k < Q.i ? "done" : k === Q.i ? "now" : ""}"></i>`).join("");
    return `
    <div class="screen" ${e ? `style="--accent:${e.accent}"` : ""}>
      <div class="top">
        <button class="icon-btn" data-act="quit" aria-label="Quitter la partie">${UI.close}</button>
        <div class="progress" aria-hidden="true">${segs}</div>
        <span class="count" aria-label="Défi ${Q.i + 1} sur ${Q.items.length}">${Q.i + 1}/${Q.items.length}</span>
      </div>
      ${picOfItem(it, Q.mode === "level" ? (Art.situationName(Q.eraId, Q.lvl) || it.lvl) : "")}
      <section class="q-card">
        <p class="q-era">${esc(Q.mode === "level" ? `Niveau ${Q.lvl + 1} · ${it.lvl}` : it.era)} <span class="q-type">${TYPE_LABEL[it.type]}</span></p>
        <h1 class="q-text" style="font-weight:400">${esc(it.q)}</h1>
      </section>
      <div id="play">${playHTML(it)}</div>
    </div>`;
  }

  const refreshPlay = () => {
    const el = document.getElementById("play");
    if (el) el.innerHTML = playHTML(Q.items[Q.i]);
  };

  function playHTML(it) {
    const st = Q.st;
    const fb = st.done ? feedbackHTML(it) : "";
    switch (it.type) {
      case "qcm": {
        const L = ["A", "B", "C", "D"];
        return `<ul class="options">${it.opts.map((o, k) => {
          let cls = "", mark = UI.check;
          if (st.done) {
            if (o.ok) cls = "correct";
            else if (k === st.pick) { cls = "wrong"; mark = UI.cross; }
            else cls = "dim";
          }
          return `<li><button class="opt ${cls}" data-act="answer" data-i="${k}" ${st.done ? "disabled" : ""}><span class="letter">${L[k]}</span><span>${esc(o.t)}</span>${mark}</button></li>`;
        }).join("")}</ul>${fb}`;
      }
      case "tf": {
        const cls = (v) => {
          if (!st.done) return "";
          if (it.a === v) return "correct";
          return st.pick === v ? "wrong" : "dim";
        };
        return `<div class="tf">
          <button class="tf-btn ${cls(true)}" data-act="tf" data-v="1" ${st.done ? "disabled" : ""}>Vrai</button>
          <button class="tf-btn ${cls(false)}" data-act="tf" data-v="0" ${st.done ? "disabled" : ""}>Faux</button>
        </div>${fb}`;
      }
      case "order": {
        const n = it.items.length;
        const rows = it.items.map((o, k) => {
          const pos = st.picked.indexOf(k);
          let cls = pos >= 0 ? "on" : "";
          if (st.done) cls = o.rank === pos ? "ok" : "ko";
          return `<li><button class="ord ${cls}" data-act="ord" data-i="${k}" ${st.done ? "disabled" : ""}>
            <span class="ord-n">${pos >= 0 ? pos + 1 : ""}</span>
            <span class="ord-t">${esc(o.t)}${st.done ? `<small>${esc(o.y)}</small>` : ""}</span>
          </button></li>`;
        }).join("");
        return `<ul class="ord-list">${rows}</ul>
          ${st.done ? "" : `<p class="hint">Touche les cartes dans l'ordre, de la plus ancienne à la plus récente.</p>
          <button class="btn btn-gold" data-act="validate" ${st.picked.length < n ? "disabled" : ""}>Valider</button>`}${fb}`;
      }
      case "match": {
        const colorOfLeft = (l) => st.col[l];
        const leftOf = (r) => Object.keys(st.pairs).find((l) => st.pairs[l] === r);
        const left = it.L.map((o, k) => {
          const c = colorOfLeft(k);
          let cls = c ? `p p${c}` : "";
          if (st.sel && st.sel.side === "L" && st.sel.i === k) cls += " sel";
          if (st.done) cls = it.R[st.pairs[k]].id === o.id ? "ok" : "ko";
          return `<li><button class="mt ${cls}" data-act="mt" data-side="L" data-i="${k}" ${st.done ? "disabled" : ""}>${c && !st.done ? `<span class="pn">${c}</span>` : ""}<span>${esc(o.t)}</span></button></li>`;
        }).join("");
        const right = it.R.map((o, k) => {
          const l = leftOf(k);
          let cls = l !== undefined ? `p p${st.col[l]}` : "";
          if (st.sel && st.sel.side === "R" && st.sel.i === k) cls += " sel";
          if (st.done) cls = l !== undefined && it.L[l].id === o.id ? "ok" : "ko";
          return `<li><button class="mt ${cls}" data-act="mt" data-side="R" data-i="${k}" ${st.done ? "disabled" : ""}>${l !== undefined && !st.done ? `<span class="pn">${st.col[l]}</span>` : ""}<span>${esc(o.t)}</span></button></li>`;
        }).join("");
        const all = Object.keys(st.pairs).length === it.L.length;
        return `<div class="match"><ul>${left}</ul><ul>${right}</ul></div>
          ${st.done ? "" : `<p class="hint">Touche un élément, puis celui qui lui correspond. Touche à nouveau pour défaire.</p>
          <button class="btn btn-gold" data-act="validate" ${all ? "" : "disabled"}>Valider</button>`}${fb}`;
      }
      case "year": {
        return `<div class="year">
          <output class="yr-out" id="yr-out" aria-live="polite">${fmtYear(st.v)}</output>
          <input type="range" class="slider" id="yr-range" min="${it.min}" max="${it.max}" step="1" value="${st.v}" aria-label="Année" ${st.done ? "disabled" : ""}>
          <div class="yr-scale"><span>${fmtYear(it.min)}</span><span>${fmtYear(it.max)}</span></div>
          ${st.done ? "" : `<div class="yr-steps">
            <button data-act="ystep" data-d="-10">−10</button><button data-act="ystep" data-d="-1">−1</button>
            <button data-act="ystep" data-d="1">+1</button><button data-act="ystep" data-d="10">+10</button></div>
          <button class="btn btn-gold" data-act="validate">Valider</button>`}
        </div>${fb}`;
      }
    }
    return "";
  }

  function feedbackHTML(it) {
    const st = Q.st;
    const last = Q.i === Q.items.length - 1;
    let title = st.good ? "Exact !" : "Pas tout à fait";
    let extra = "";
    if (it.type === "year") {
      const d = Math.abs(st.v - it.y);
      title = d === 0 ? "Pile dans le mille !" : st.good ? "Très proche !" : "Un peu à côté";
      extra = `<p class="detail">Ta réponse : <b>${fmtYear(st.v)}</b> · Réponse : <b>${esc(it.ans)}</b>${d ? ` · écart de ${d} ${plural(d, "an", "ans")}` : ""}</p>`;
    } else if (it.type === "order") {
      extra = `<ol class="good-order">${it.sorted.map((o) => `<li><span>${esc(o.t)}</span><small>${esc(o.y)}</small></li>`).join("")}</ol>`;
    } else if (it.type === "match") {
      extra = `<ul class="good-pairs">${it.pairs.map((p) => `<li><b>${esc(p[0])}</b> <span>${esc(p[1])}</span></li>`).join("")}</ul>`;
    }
    return `
      <div class="feedback ${st.good ? "good" : "bad"}" id="fb">
        <h3>${title}</h3>
        ${extra}
        ${it.e ? `<p>${esc(it.e)}</p>` : ""}
        <button class="btn btn-gold" data-act="next">${last ? "Voir mon résultat" : "Suite"}</button>
      </div>`;
  }

  function onValidate() {
    const it = Q.items[Q.i];
    const st = Q.st;
    if (st.done) return;
    if (it.type === "order") {
      if (st.picked.length < it.items.length) return;
      settle(st.picked.every((k, pos) => it.items[k].rank === pos));
    } else if (it.type === "match") {
      if (Object.keys(st.pairs).length < it.L.length) return;
      settle(it.L.every((o, k) => it.R[st.pairs[k]].id === o.id));
    } else if (it.type === "year") {
      settle(Math.abs(st.v - it.y) <= it.tol);
    }
  }

  function onMatchTap(side, i) {
    const st = Q.st;
    if (st.done) return;
    const it = Q.items[Q.i];
    const owner = (r) => Object.keys(st.pairs).find((l) => st.pairs[l] === r);
    const unlink = (l) => { delete st.pairs[l]; delete st.col[l]; };

    // Un élément déjà associé : on défait l'association.
    if (side === "L" && st.pairs[i] !== undefined) { unlink(i); st.sel = null; return refreshPlay(); }
    if (side === "R" && owner(i) !== undefined) { unlink(owner(i)); st.sel = null; return refreshPlay(); }

    if (!st.sel || st.sel.side === side) {
      st.sel = st.sel && st.sel.side === side && st.sel.i === i ? null : { side, i };
      return refreshPlay();
    }
    const l = side === "L" ? i : st.sel.i;
    const r = side === "R" ? i : st.sel.i;
    const used = Object.values(st.col);
    let c = 1;
    while (used.includes(c)) c++;
    st.pairs[l] = r;
    st.col[l] = c;
    st.sel = null;
    refreshPlay();
  }

  // Enregistre le résultat d'un défi, puis affiche la correction.
  function settle(good) {
    const it = Q.items[Q.i];
    const st = Q.st;
    st.done = true;
    st.good = good;
    if (good) {
      Q.right++;
      if (!S.ok[it.key]) { S.ok[it.key] = 1; S.xp += CONFIG.xpPerNewAnswer; Q.xp += CONFIG.xpPerNewAnswer; }
      buzz(14);
      sfx("good");
    } else {
      Q.missed.push(it);
      buzz([30, 50, 30]);
      sfx("bad");
    }
    save();
    refreshPlay();
    const fb = document.getElementById("fb");
    if (fb) {
      const btn = fb.querySelector('[data-act="next"]');
      btn.focus({ preventScroll: true });
      btn.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function onNext() {
    if (Q.i < Q.items.length - 1) {
      Q.i++;
      Q.st = freshState(Q.items[Q.i]);
      render();
    } else {
      finishQuiz();
    }
  }

  function finishQuiz() {
    const n = Q.items.length;
    const stars = Q.mode === "level" ? scoreStars(Q.right) : (Q.right / n >= 0.9 ? 3 : Q.right / n >= 0.7 ? 2 : Q.right / n >= 0.5 ? 1 : 0);
    let bonus = 0, seal = null, firstClear = false, newStars = 0;
    const ownedBefore = ownedKeys();

    if (Q.mode === "level") {
      const e = eraById(Q.eraId);
      const arr = (S.lv[e.id] = (S.lv[e.id] || []).slice());
      for (let k = 0; k < e.levels.length; k++) arr[k] = arr[k] || 0;
      const before = arr[Q.lvl];
      if (stars > before) { arr[Q.lvl] = stars; newStars = stars - before; }
      if (before < 1 && stars >= 1) { firstClear = true; bonus += CONFIG.xpLevelFirst; }
      if (!S.seals[e.id] && e.levels.every((_, k) => arr[k] >= 1)) {
        S.seals[e.id] = 1;
        bonus += CONFIG.xpSeal;
        seal = e;
      }
      S.last = { era: e.id, lvl: Q.lvl };
    }
    if (Q.mode === "daily" && S.daily !== today()) {
      S.daily = today();
      S.stats.daily = (S.stats.daily || 0) + 1;
      bonus += CONFIG.xpDailyBonus;
    }
    S.xp += bonus;
    Q.xp += bonus;
    touchStreak();
    const newChars = [...ownedKeys()].filter((k) => !ownedBefore.has(k)).map((k) => { const [id, i] = k.split(":"); return { e: eraById(id), k: Number(i) }; });
    const newMedals = checkMedals();
    save();

    const e = Q.eraId ? eraById(Q.eraId) : null;
    const nextOpen = Q.mode === "level" && Q.lvl + 1 < e.levels.length && unlocked(e, Q.lvl + 1);
    R = {
      mode: Q.mode, eraId: Q.eraId, lvl: Q.lvl, n, right: Q.right, stars, xp: Q.xp, missed: Q.missed, firstClear, newStars, seal, newChars, newMedals,
      pass: Q.mode === "level" ? stars >= 1 : true, nextOpen,
      lastLevel: Q.mode === "level" && Q.lvl + 1 >= e.levels.length,
      rankUp: rankIndex(S.xp) > Q.rankStart ? RANKS[rankIndex(S.xp)].name : null
    };
    Q = null;
    go("result", {}, "replace");
    if (window.HistoriaAds) window.HistoriaAds.quizFinished();
  }

  // Sons, vibrations et confettis à l'arrivée sur l'écran de résultat.
  function celebrate() {
    if (!R || R.celebrated) return;
    R.celebrated = true;
    if (R.seal || R.rankUp || (R.newChars && R.newChars.length)) { sfx("fanfare"); buzz([60, 40, 60, 40, 120]); Art.confetti(); }
    else if (R.stars === 3) { sfx("fanfare"); buzz([40, 30, 80]); Art.confetti(); }
    else if (R.pass) { sfx("star"); buzz(30); if (R.stars === 2) Art.confetti(["#e9cf8e", "#d8b565", "#f3ead2"]); }
    else sfx("lose");
  }

  function celebrateT() {
    if (!TR || TR.celebrated) return;
    TR.celebrated = true;
    if (TR.kind === "win") { sfx("fanfare"); buzz([60, 40, 60, 40, 120]); Art.confetti(); }
    else if (TR.medals.length || TR.rankUp || TR.newRecord) { sfx("star"); buzz(40); Art.confetti(["#e9cf8e", "#d8b565", "#f3ead2"]); }
    else sfx(TR.kind === "stop" ? "star" : "lose");
  }

  function resultScreen() {
    const e = R.eraId ? eraById(R.eraId) : null;
    const verdicts = ["Courage, la fiche t'aidera à réussir.", "C'est réussi, continue !", "Bien joué, chevalier !", "Magnifique, digne d'un chroniqueur !"];
    const failed = R.mode === "level" && !R.pass;
    const review = R.missed.length
      ? `<section class="review"><h2>À retenir</h2><ul>${R.missed.map((it) => `<li><span>${esc(it.q)}</span><b>${esc(it.ans)}</b></li>`).join("")}</ul></section>`
      : "";
    let buttons = "";
    if (R.mode === "level") {
      if (failed) {
        buttons = `<button class="btn btn-gold" data-act="replay">Recommencer le quiz</button>
          <button class="btn btn-line with-icon" data-act="lesson" data-id="${e.id}" data-lv="${R.lvl}"><span class="bi">${UI.book}</span>Lire la fiche</button>`;
      } else {
        buttons = (R.nextOpen ? `<button class="btn btn-gold" data-act="next-level">Étape suivante : la fiche</button>` : "")
          + `<button class="btn ${R.nextOpen ? "btn-line" : "btn-gold"}" data-act="replay">${R.stars < 3 ? "Recommencer le quiz (viser 3 étoiles)" : "Recommencer le quiz"}</button>`;
      }
      buttons += `<button class="btn btn-line" data-act="home">Menu principal</button>`;
    } else {
      buttons = '<button class="btn btn-gold" data-act="home">Menu principal</button>';
    }
    return `
    <div class="screen result" ${e ? `style="--accent:${e.accent}"` : ""}>
      ${e && R.mode === "level" ? `<figure class="pic sm" aria-hidden="true">${Art.situation(e.id, R.lvl)}</figure>` : ""}
      ${e ? `<p class="res-era">${esc(e.title)}${R.mode === "level" ? ` · Niveau ${R.lvl + 1}` : ""}</p>` : ""}
      <div class="big-stars" role="img" aria-label="${R.stars} étoile${R.stars > 1 ? "s" : ""} sur 3">${[0, 1, 2].map((i) => UI.star(i < R.stars)).join("")}</div>
      <p class="score">${R.right}<small>/${R.n}</small></p>
      <p class="verdict">${failed ? verdicts[0] : verdicts[Math.max(1, R.stars)]}</p>
      ${failed ? `<p class="need">Il faut ${CONFIG.passMin} bonnes réponses pour ouvrir le niveau suivant.</p>` : ""}
      <div class="gains">
        ${R.xp ? `<span class="chip">+${R.xp} XP</span>` : ""}
        ${R.firstClear ? '<span class="chip">Niveau réussi</span>' : ""}
        ${R.mode === "daily" ? '<span class="chip">Défi du jour</span>' : ""}
        ${displayStreak() > 0 ? `<span class="chip">${displayStreak()} ${plural(displayStreak(), "jour", "jours")} de suite</span>` : ""}
      </div>
      ${R.seal ? `<div class="seal-card"><span class="seal-ico">${UI.seal}</span><div><small>Sceau obtenu</small><b>${esc(R.seal.title)}</b><span>Tous les niveaux sont réussis · +${CONFIG.xpSeal} XP</span></div></div>` : ""}
      ${R.rankUp ? `<div class="rankup">Nouveau rang<b>${R.rankUp}</b></div>` : ""}
      ${(R.newChars || []).map((n) => `<button class="char-card" data-act="gallery"><span class="cc-art">${cameo(n.e, n.k, false)}</span><span><small>Nouveau personnage${n.k === 4 ? " légendaire" : ""}</small><b>${esc(castOf(n.e)[n.k].n)}</b><span>${esc(castOf(n.e)[n.k].r)}</span></span></button>`).join("")}
      ${(R.newMedals || []).length ? `<section class="newmedals"><h2>Médaille${R.newMedals.length > 1 ? "s" : ""} obtenue${R.newMedals.length > 1 ? "s" : ""}</h2>${R.newMedals.map((m) => `<div class="mrow t${m.tier}"><span class="mico">${medalIcon(m)}</span><span><b>${esc(m.name)}</b><small>${esc(m.desc)}</small></span></div>`).join("")}</section>` : ""}
      ${review}
      <div class="stack">${buttons}</div>
      ${adSlot()}
    </div>`;
  }

  /* ===== Écrans : Trésor, personnages, médailles ===== */
  const topBar = (title) => `<div class="top"><h1 class="page-title">${esc(title)}</h1></div>`;
  const allMuted = () => S.music === false && !S.sound;

  function jeuxMenu() {
    return `<div class="screen">
      ${topBar(L2("Jeux", "Games"))}
      <p class="intro-line quiz-intro">${L2("Des mini-jeux pour te détendre en traversant l'Histoire. Les quiz, eux, sont dans l'onglet « Quiz ».", "Mini-games to unwind while travelling through history. Quizzes are in the “Quiz” tab.")}</p>
      ${defenseCard()}
      ${runCard()}
      ${memCard()}
      <button class="btn btn-line" data-act="bdopen" data-k="defense">${L2("Classement des jeux", "Games leaderboard")}</button>
    </div>`;
  }

  function tresorMenu() {
    const all = S.rec.all || { rung: 0, earn: 0 };
    const lg = leagueOf(all.earn);
    const nextLg = LEAGUES[LEAGUES.findIndex((l) => l[1] === lg[1]) + 1];
    const pct = nextLg ? Math.round(((all.earn - lg[0]) / (nextLg[0] - lg[0])) * 100) : 100;
    const rows = playable.map((e) => {
      const r = S.rec[e.id] || { rung: 0, earn: 0 };
      return `<li><button class="tt" style="--accent:${e.accent}" data-act="tstart" data-scope="${e.id}">
        <span class="medal">${ICONS[e.icon]}</span>
        <span class="tt-text"><b>${esc(e.title)}</b><small>${r.earn ? `Record : ${fmtEcus(r.earn)} · ${leagueOf(r.earn)[1]}${r.legend ? ` · Légende n°${r.legend}` : ""}` : "Pas encore joué"}</small></span>
        <span class="go">${UI.go}</span></button></li>`;
    }).join("");
    const ladder = LADDER.map((v, i) => `<li class="${SAFE.includes(i) ? "safe" : ""} ${i === 14 ? "top" : ""}"><span>${i + 1}</span><b>${fmtEcus(v)}</b>${SAFE.includes(i) ? "<em>palier</em>" : ""}</li>`).reverse().join("");
    return `
    <div class="screen">
      ${topBar("Quiz")}
      <p class="intro-line quiz-intro">Teste-toi sur toutes les époques ou sur un seul thème. Pour apprendre d'abord, va dans « Apprendre ».</p>
      <section class="tresor-hero">
        <div class="coin">${UI.seal}</div>
        <h1>Le Trésor du Royaume</h1>
        <p>15 questions, de plus en plus ardues. Gagne jusqu'à <b>1 000 000 d'écus</b>. Deux paliers te protègent : 1 000 et 32 000 écus. Trois jokers : le 50/50, l'appel au public et l'appel à un historien. Après le million, la <b>Légende</b> continue sans limite.</p>
      </section>
      <section class="league">
        <div class="league-head"><span class="league-badge">${esc(lg[1])}</span><span>Record : <b>${fmtEcus(all.earn)}</b>${all.legend ? ` · Légende n°${all.legend}` : ""}</span></div>
        <div class="bar"><i data-w="${pct}"></i></div>
        <p class="league-next">${nextLg ? `Prochain titre : <b>${nextLg[1]}</b> à ${fmtEcus(nextLg[0])}` : "Tu es au sommet du royaume."}</p>
      </section>
      <button class="btn btn-gold" data-act="tstart" data-scope="all">Tous les thèmes</button>
      <h2 class="section">Ou un seul thème</h2>
      <ul class="tlist">${rows}</ul>
      <h2 class="section">Les paliers</h2>
      <ol class="ladder">${ladder}</ol>
      <button class="btn btn-line" data-act="bdopen">${L2("Classement des joueurs", "Player leaderboard")}</button>
    </div>`;
  }


  /* ---- Classement en ligne (top 10, quiz « Tous les thèmes ») ---- */
  let BD = { mode: "in", kind: "all", list: null, msg: "", busy: false, me: undefined };
  const KINDS = ["all", "defense", "run", "memory"];
  const kindLabel = (k) => (k === "defense" ? L2("Conquête", "Conquest") : k === "run" ? L2("La Fuite", "The Escape") : k === "memory" ? L2("Mémoire", "Memory") : "Quiz");
  const kindBest = (k) => (k === "defense" ? ((S.stats.defense || {}).best || 0) : k === "run" ? ((S.stats.run || {}).best || 0) : k === "memory" ? ((S.stats.memory || {}).best || 0) : ((S.rec.all || {}).earn || 0));
  const kindFmt = (k, n) => (k === "defense" ? `${n} ${EN ? "territories" : "territoires"}` : k === "run" ? `${n} ${EN ? "points" : "points"}` : k === "memory" ? `${n} ${EN ? (n > 1 ? "rounds" : "round") : (n > 1 ? "manches" : "manche")}` : fmtEcus(n));
  const submitAll = () => { const B = window.HistoriaBoard; return B && B.enabled() ? Promise.all(KINDS.map((k) => B.submit(kindBest(k), k))) : Promise.resolve(); };
  const fbErr = (e) => {
    const c = (e && (e.code || e.message)) || "";
    if (/name/.test(c)) return L2("Choisis un pseudo de 3 à 16 caractères.", "Choose a nickname of 3 to 16 characters.");
    if (/email-already/.test(c)) return L2("Cet e-mail a déjà un compte.", "This e-mail already has an account.");
    if (/weak-password/.test(c)) return L2("Mot de passe trop court (6 caractères minimum).", "Password too short (6 characters minimum).");
    if (/invalid-email/.test(c)) return L2("Adresse e-mail invalide.", "Invalid e-mail address.");
    if (/credential|password|user-not-found/.test(c)) return L2("E-mail ou mot de passe incorrect.", "Wrong e-mail or password.");
    if (/network|net/.test(c)) return L2("Connexion impossible : vérifie ta connexion internet.", "Cannot connect: check your internet connection.");
    return L2("Une erreur est survenue. Réessaie.", "Something went wrong. Try again.");
  };
  function boardScreen() {
    const B = window.HistoriaBoard, u = B && B.enabled() ? B.user() : null;
        let body;
    if (!B || !B.enabled()) {
      body = `<p class="mix-note">${L2("Le classement en ligne n'est pas encore disponible.", "The online leaderboard is not available yet.")}</p>`;
    } else {
      const list = BD.list ? (BD.list.length ? `<ol class="bd-list">${BD.list.map((r, i) => `<li class="${u && u.uid === r.uid ? "me" : ""}"><b>${i + 1}</b><span>${esc(r.name)}</span><em>${kindFmt(BD.kind, r.score)}</em></li>`).join("")}</ol>` : `<p class="mix-note">${L2("Personne n'est encore classé. Sois le premier !", "Nobody is ranked yet. Be the first!")}</p>`) : `<p class="mix-note">${L2("Chargement…", "Loading…")}</p>`;
      const mine = !u ? "" : BD.me === undefined ? `<p class="bd-me">${L2("Calcul de ton rang…", "Working out your rank…")}</p>` : BD.me && BD.me.rank ? `<p class="bd-me"><b>${L2("Ton rang", "Your rank")} : ${BD.me.rank}${EN ? "" : BD.me.rank === 1 ? "er" : "e"}</b> · ${kindFmt(BD.kind, BD.me.score)}</p>` : `<p class="bd-me">${L2("Tu n'es pas encore classé : termine le quiz « Tous les thèmes » (ou envoie ton record) pour entrer au classement.", "You are not ranked yet: finish the “All themes” quiz (or submit your record) to enter the ranking.")}</p>`;
      const acct = u ? `${mine}<p class="mix-note">${L2("Connecté :", "Signed in:")} <b>${esc(u.name)}</b> · ${L2("ton record", "your record")} ${kindFmt(BD.kind, kindBest(BD.kind))}</p>
        <div class="bd-row"><button class="btn btn-gold" data-act="bdsend">${L2("Envoyer mes records", "Submit my records")}</button></div>
        <div class="bd-row"><button class="btn btn-line" data-act="bdout">${L2("Se déconnecter", "Sign out")}</button><button class="btn btn-line" data-act="bddel">${L2("Supprimer mon compte", "Delete my account")}</button></div>`
        : `<div class="bd-form"><input id="bd-mail" type="email" autocomplete="email" placeholder="${L2("E-mail", "E-mail")}" aria-label="E-mail">
          ${BD.mode === "up" ? `<input id="bd-name" type="text" maxlength="16" autocomplete="nickname" placeholder="${L2("Pseudo (visible dans le classement)", "Nickname (shown in the ranking)")}" aria-label="${L2("Pseudo", "Nickname")}">` : ""}
          <input id="bd-pass" type="password" autocomplete="${BD.mode === "up" ? "new-password" : "current-password"}" placeholder="${L2("Mot de passe", "Password")}" aria-label="${L2("Mot de passe", "Password")}">
          <button class="btn btn-gold" data-act="bdgo">${BD.mode === "up" ? L2("Créer mon compte", "Create my account") : L2("Me connecter", "Sign in")}</button>
          <button class="btn btn-line" data-act="bdmode">${BD.mode === "up" ? L2("J'ai déjà un compte", "I already have an account") : L2("Créer un compte", "Create an account")}</button>
          ${BD.mode === "in" ? `<button class="btn btn-line" data-act="bdreset">${L2("Mot de passe oublié", "Forgot password")}</button>` : ""}</div>`;
      const tabs = `<div class="langrow bd-tabs" role="group" aria-label="${L2("Classements", "Leaderboards")}">${KINDS.map((k) => `<button class="seg ${BD.kind === k ? "on" : ""}" data-act="bdkind" data-k="${k}">${kindLabel(k)}</button>`).join("")}</div>`;
      body = `${tabs}<h2 class="section">${L2("Les 10 meilleurs", "Top 10")} — ${BD.kind === "all" ? L2("Quiz « Tous les thèmes »", "“All themes” quiz") : kindLabel(BD.kind)}</h2>${list}${BD.msg ? `<p class="mix-note bd-msg">${esc(BD.msg)}</p>` : ""}${acct}
        <p class="mix-note">${L2("Un compte (e-mail + pseudo) est nécessaire, et une connexion internet. Seuls ton pseudo et ton record sont publics.", "An account (e-mail + nickname) and an internet connection are required. Only your nickname and record are public.")}</p>`;
    }
    return `<div class="screen">${topBar(L2("Classement", "Leaderboard"))}${body}<button class="btn btn-line" data-act="back">${L2("Retour", "Back")}</button></div>`;
  }
  const afterTog = () => { if (view.name === "settings") render(); else { closeSheet(); openRanks(); } };
  function settingsScreen() {
    const VIB = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="3" width="8" height="18" rx="2"/><path d="M4 8v8M20 8v8M2 10v4M22 10v4"/></svg>';
    const tg = (act, on, label, hint) => `<button class="set-row ${on ? "on" : ""}" data-act="${act}" role="switch" aria-checked="${on}"><span class="set-ic">${act === "tvib" ? VIB : UI.sound(on)}</span><span class="set-tx"><b>${label}</b><small>${hint}</small></span><span class="set-sw" aria-hidden="true"><i></i></span></button>`;
    return `<div class="screen">${topBar(L2("Paramètres", "Settings"))}
      <h2 class="section">${L2("Son et vibrations", "Sound and vibration")}</h2>
      ${tg("tmusic", S.music !== false, L2("Musique", "Music"), L2("Musique des jeux et des quiz", "Music in games and quizzes"))}
      ${tg("tsound", !!S.sound, L2("Effets sonores", "Sound effects"), L2("Bruitages, sauts, réponses", "Sound effects, jumps, answers"))}
      ${tg("tvib", !!S.vib, L2("Vibrations", "Vibration"), L2("Retour tactile dans les jeux", "Haptic feedback in games"))}
      <h2 class="section">${L2("Langue", "Language")}</h2>
      <div class="langrow" role="group" aria-label="Langue / Language"><button class="seg ${EN ? "" : "on"}" data-act="setlang" data-l="fr">Français</button><button class="seg ${EN ? "on" : ""}" data-act="setlang" data-l="en">English</button></div>
      ${canSell() ? `<h2 class="section">${L2("Publicités", "Ads")}</h2>${noAdsCard()}` : ""}
      <h2 class="section">${L2("Compte", "Account")}</h2>
      <button class="btn btn-line" data-act="bdopen">${L2("Classement des joueurs et mon compte", "Player leaderboard and my account")}</button>
      <h2 class="section">${L2("Informations", "Information")}</h2>
      <button class="btn btn-line" data-act="privacy">${L2("Confidentialité", "Privacy policy")}</button>
      <button class="btn btn-line" data-act="reset">${L2("Effacer ma progression", "Erase my progress")}</button>
      <button class="btn btn-line" data-act="back">${L2("Retour", "Back")}</button></div>`;
  }
  function boardRefresh(msg) { if (msg !== undefined) BD.msg = msg; if (view.name === "board") render(); }
  function boardLoad() {
    const B = window.HistoriaBoard; if (!B || !B.enabled()) return;
    if (B.user()) B.myRank(BD.kind).then((m) => { BD.me = m; boardRefresh(); }).catch(() => { BD.me = null; boardRefresh(); });
    B.top(BD.kind).then((l) => { BD.list = l; boardRefresh(); }).catch((e) => { BD.list = BD.list || []; boardRefresh(fbErr(e)); });
  }
  function boardAct(act) {
    const B = window.HistoriaBoard, v = (id) => ((document.getElementById(id) || {}).value || "").trim();
    const run = (p, ok) => { BD.busy = true; p.then(() => { BD.busy = false; ok && ok(); }).catch((e) => { BD.busy = false; boardRefresh(fbErr(e)); }); };
    if (act === "bdmode") { BD.mode = BD.mode === "up" ? "in" : "up"; BD.msg = ""; return render(); }
    if (BD.busy) return;
    if (act === "bdgo") {
      const m = v("bd-mail"), p = (document.getElementById("bd-pass") || {}).value || "";
      run(BD.mode === "up" ? B.signUp(m, p, v("bd-name")) : B.signIn(m, p), () => { BD.msg = ""; submitAll().then(() => { boardRefresh(); boardLoad(); }); });
    } else if (act === "bdreset") {
      const m = v("bd-mail"); if (!m) return boardRefresh(L2("Entre ton e-mail puis appuie à nouveau.", "Enter your e-mail then press again."));
      run(B.reset(m), () => boardRefresh(L2("E-mail de réinitialisation envoyé.", "Reset e-mail sent.")));
    } else if (act === "bdsend") {
      run(submitAll(), () => { boardRefresh(L2("Records envoyés.", "Records submitted.")); boardLoad(); });
    } else if (act === "bdout") {
      run(B.signOut(), () => boardRefresh(""));
    } else if (act === "bddel") {
      if (!confirm(L2("Supprimer définitivement ton compte et ton score du classement ?", "Permanently delete your account and your leaderboard score?"))) return;
      run(B.deleteAccount(), () => { BD.list = null; boardRefresh(L2("Compte supprimé.", "Account deleted.")); boardLoad(); });
    }
  }

  const refreshT = () => { const el = document.getElementById("tgame-body"); if (el) el.innerHTML = tgameInner(); };

  function tgameScreen() { return `<div class="screen tscreen" id="tgame"><div id="tgame-body">${tgameInner()}</div></div>`; }

  function tgameInner() {
    const t = T;
    const it = t.qs[t.i];
    const e = t.scope === "all" ? null : eraById(t.scope);
    const safe = safeEarn(t.i);
    const inLegend = t.i >= 15;
    const life = (k, label, ico) => `<button class="life ${t.used[k] ? "used" : ""}" data-act="life" data-k="${k}" ${t.used[k] || t.rev ? "disabled" : ""} aria-label="${label}${t.used[k] ? " (utilisé)" : ""}">${ico}<span>${label}</span></button>`;
    const L = "ABCD";
    const opts = it.opts.map((o, k) => {
      const gone = t.removed.includes(k);
      let cls = "";
      if (t.rev) cls = o.ok ? "correct" : k === t.sel ? "wrong" : "dim";
      else if (k === t.sel) cls = "chosen";
      return `<li><button class="opt ${cls} ${gone ? "gone" : ""}" data-act="tpick" data-i="${k}" ${t.rev || gone ? "disabled" : ""}><span class="letter">${L[k]}</span><span>${gone ? "" : esc(o.t)}</span>${t.rev ? (o.ok ? UI.check : k === t.sel ? UI.cross : UI.check) : UI.check}</button></li>`;
    }).join("");
    let help = "";
    if (t.help && t.help.kind === "pub") {
      help = `<div class="help"><b>Le peuple de la cité a voté</b><div class="crowd">${it.opts.map((o, k) => (t.removed.includes(k) ? "" : `<div class="cb"><i style="height:${t.help.pct[k] || 0}%"></i><span>${t.help.pct[k] || 0}%</span><em>${L[k]}</em></div>`)).join("")}</div></div>`;
    } else if (t.help && t.help.kind === "expert") {
      help = `<div class="help"><b>Frère Aubry, chroniqueur</b><p>« ${esc(t.help.say)} »</p></div>`;
    } else if (t.help && t.help.kind === "fifty") {
      help = `<div class="help"><b>Deux mauvaises réponses ont disparu.</b></div>`;
    }
    let foot = "";
    if (t.rev) {
      const last = t.i === 14;
      const buttons = !t.good
        ? '<button class="btn btn-gold" data-act="tnext">Voir mon bilan</button>'
        : last
          ? `<button class="btn btn-gold" data-act="tnext">Récupérer 1 000 000 d'écus</button><button class="btn btn-line" data-act="tlegend">Continuer vers la Légende · risque de tout perdre sauf ${fmtEcus(LADDER[SAFE[1]])}</button>`
          : '<button class="btn btn-gold" data-act="tnext">Question suivante</button>';
      foot = `<div class="feedback ${t.good ? "good" : "bad"}" id="fb"><h3>${t.good ? (last ? "Le Trésor est à toi !" : "Bonne réponse !") : "Mauvaise réponse"}</h3>${t.good ? "" : `<p>La bonne réponse : <b>${esc(it.ans)}</b></p>`}${it.e ? `<p>${esc(it.e)}</p>` : ""}${buttons}</div>`;
    } else {
      foot = `<button class="btn btn-gold" data-act="tvalid" ${t.sel === null ? "disabled" : ""}>Valider ma réponse</button>
        ${t.i > 0 ? `<button class="btn btn-line" data-act="tstop">Je m'arrête · garder ${fmtEcus(prize(t.i - 1))}</button>` : ""}`;
    }
    return `
      <div class="top">
        <button class="icon-btn" data-act="tquit" aria-label="Abandonner">${UI.close}</button>
        <div class="prize"><small>${inLegend ? `Légende n°${legendN(t.i)}` : `Question ${t.i + 1} sur 15`}</small><b>${fmtEcus(prize(t.i))}</b></div>
        <span class="safe-chip" title="Palier garanti">${UI.lock}${safe ? fmtEcus(safe) : "Aucun palier"}</span>
      </div>
      ${picOfItem(it)}
      <div class="lives">${life("fifty", "50/50", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 6h6M5 18h6M14 6h5M14 18h5"/><path d="M12 3v18" stroke-dasharray="2 3"/></svg>')}
        ${life("pub", "Public", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 20v-6M10 20V8M15 20v-9M20 20V4"/></svg>')}
        ${life("expert", "Historien", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7"/></svg>')}</div>
      <section class="q-card" ${e ? `style="--accent:${e.accent}"` : ""}>
        <p class="q-era">${inLegend ? "La Légende · " : ""}${e ? esc(e.title) : "Tous les thèmes"}</p>
        <h1 class="q-text" style="font-weight:400">${esc(it.q)}</h1>
      </section>
      ${help}
      <ul class="options">${opts}</ul>
      <div class="tfoot">${foot}</div>`;
  }

  function tresultScreen() {
    const r = TR;
    const e = r.scope === "all" ? null : eraById(r.scope);
    const head = r.reached > 15 ? (r.kind === "stop" ? `Légende n°${r.reached - 15} : tu repars couvert de gloire !` : `Tombé à la Légende n°${r.reached - 14}… mais ton palier te protège.`) : r.kind === "win" ? "Le Trésor du Royaume est à toi !" : r.kind === "stop" ? "Sage décision, tu repars avec ton or." : "Raté… mais ton palier te protège.";
    const medals = r.medals.length ? `<section class="newmedals"><h2>Nouvelle${r.medals.length > 1 ? "s" : ""} médaille${r.medals.length > 1 ? "s" : ""}</h2>${r.medals.map((m) => `<div class="mrow t${m.tier}"><span class="mico">${medalIcon(m)}</span><span><b>${esc(m.name)}</b><small>${esc(m.desc)}</small></span></div>`).join("")}</section>` : "";
    return `
    <div class="screen result">
      <p class="res-era">${e ? esc(e.title) : "Tous les thèmes"}</p>
      <div class="coin big">${UI.seal}</div>
      <p class="score tscore">${fmtEcus(r.earn)}</p>
      <p class="verdict">${head}</p>
      <div class="gains">
        <span class="chip">${r.reached > 15 ? `Légende n°${r.reached - 15}` : `${r.reached}/15 bonnes réponses`}</span>
        <span class="chip">${esc(r.league[1])}</span>
        ${r.xp ? `<span class="chip">+${r.xp} XP</span>` : ""}
        ${r.newRecord ? '<span class="chip gold">Nouveau record !</span>' : ""}
      </div>
      ${r.rankUp ? `<div class="rankup">Nouveau rang<b>${r.rankUp}</b></div>` : ""}
      ${medals}
      <div class="stack">
        <button class="btn btn-gold" data-act="tstart" data-scope="${r.scope}">Rejouer</button>
        <button class="btn btn-line" data-act="tresor">Menu du Trésor</button>
        <button class="btn btn-line" data-act="home">Menu principal</button>
      </div>
      ${adSlot()}
    </div>`;
  }

  function galleryScreen() {
    const sections = playable.map((e) => {
      const cast = castOf(e);
      if (!cast.length) return "";
      const n = cast.filter((_, k) => charUnlocked(e, k)).length;
      return `<section class="gal-era" style="--accent:${e.accent}">
        <h2><span>${esc(e.title)}</span><small>${n}/${cast.length}</small></h2>
        <ul class="gal">${cast.map((c, k) => {
          const open = charUnlocked(e, k);
          return `<li><button class="gal-card ${open ? "" : "locked"}" data-act="char" data-id="${e.id}" data-k="${k}" aria-label="${open ? esc(c.n) : "Personnage verrouillé"}">${cameo(e, k, !open)}<b>${open ? esc(c.n) : "???"}</b></button></li>`;
        }).join("")}</ul></section>`;
    }).join("");
    return `<div class="screen">${topBar("Personnages")}
      <p class="gal-intro">${charsOwned()} sur ${charsTotal()} personnages. Réussis les niveaux pairs (2, 4, 6, 8 et 10) de chaque époque pour les rencontrer.</p>
      ${sections || '<p class="mix-note">Les personnages arrivent bientôt.</p>'}</div>`;
  }

  function openChar(id, k) {
    const e = eraById(id);
    const c = castOf(e)[k];
    if (!c) return;
    const open = charUnlocked(e, k);
    const o = document.createElement("div");
    o.id = "overlay";
    o.className = "overlay";
    o.innerHTML = `<div class="sheet charsheet" style="--accent:${e.accent}" role="dialog" aria-modal="true" aria-label="${open ? esc(c.n) : "Personnage verrouillé"}">
      <div class="cs-head">${cameo(e, k, !open)}
        <div><small>${esc(e.title)}${k === 4 ? " · légendaire" : ""}</small><h2>${open ? esc(c.n) : "Personnage mystère"}</h2><p>${open ? `${esc(c.r)} · ${esc(c.d)}` : `Réussis le niveau ${2 * k + 2} de l'époque « ${esc(e.title)} » pour le rencontrer.`}</p></div></div>
      ${open ? `<p class="cs-bio">${esc(c.b)}</p>` : ""}
      <div class="stack"><button class="btn btn-line" data-act="close-sheet">Fermer</button></div></div>`;
    document.body.appendChild(o);
    o.addEventListener("click", (ev) => { if (ev.target === o) closeSheet(); });
  }

  function medalsScreen() {
    const got = MEDALS.filter((m) => S.medals[m.id]).length;
    const rows = MEDALS.map((m) => {
      const has = !!S.medals[m.id];
      const mx = medalMax(m);
      const cur = Math.min(m.cur(), mx);
      return `<li class="mrow t${m.tier} ${has ? "" : "off"}"><span class="mico">${has ? medalIcon(m) : UI.lock}</span>
        <span class="mtext"><b>${esc(m.name)}</b><small>${esc(m.desc)}</small>${has ? "" : `<span class="bar"><i style="width:${Math.round((cur / mx) * 100)}%"></i></span>`}</span>
        <span class="mprog">${has ? "✓" : `${cur}/${mx}`}</span></li>`;
    }).join("");
    return `<div class="screen">${topBar("Médailles")}
      <p class="gal-intro">${got} médailles sur ${MEDALS.length}. Joue chaque jour, termine des époques, tente le Trésor du Royaume.</p>
      <ul class="medals">${rows}</ul></div>`;
  }

  /* ===== Fenêtres ===== */
  function closeSheet() {
    const o = document.getElementById("overlay");
    if (o) o.remove();
  }
  function openRanks() {
    const idx = rankIndex(S.xp);
    const m = masteredTotal();
    const o = document.createElement("div");
    o.id = "overlay";
    o.className = "overlay";
    o.innerHTML = `
      <div class="sheet" role="dialog" aria-modal="true" aria-label="Rangs et réglages">
        <h2>Les rangs</h2>
        <ul class="ranks">
          ${RANKS.map((r, i) => `<li class="${i <= idx ? "reached" : ""} ${i === idx ? "current" : ""}"><b>${r.name}</b><span>${r.xp} XP</span></li>`).join("")}
        </ul>
        <p class="note">${m} bonne${m > 1 ? "s" : ""} réponse${m > 1 ? "s" : ""} découverte${m > 1 ? "s" : ""} sur ${bankSize()}. Chaque réponse nouvelle rapporte ${CONFIG.xpPerNewAnswer} XP, un niveau réussi ${CONFIG.xpLevelFirst} XP, un sceau d'époque ${CONFIG.xpSeal} XP.</p>
        <div class="toggles">
          <button class="toggle ${S.music !== false ? "on" : ""}" data-act="tmusic" aria-pressed="${S.music !== false}">${UI.sound(S.music !== false)}<span>Musique</span></button>
          <button class="toggle ${S.sound ? "on" : ""}" data-act="tsound" aria-pressed="${S.sound}">${UI.sound(S.sound)}<span>Sons</span></button>
          <button class="toggle ${S.vib ? "on" : ""}" data-act="tvib" aria-pressed="${S.vib}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="3" width="8" height="18" rx="2"/><path d="M4 8v8M20 8v8"/></svg><span>Vibrations</span></button>
        </div>
        <div class="langrow" role="group" aria-label="Langue / Language">
          <button class="seg ${EN ? "" : "on"}" data-act="setlang" data-l="fr">Français</button>
          <button class="seg ${EN ? "on" : ""}" data-act="setlang" data-l="en">English</button>
        </div>
        ${canSell() ? noAdsCard() : ""}
        <div class="stack"><button class="btn btn-line" data-act="close-sheet">Fermer</button></div>
        <div class="links"><button class="linkbtn" data-act="reset">Réinitialiser ma progression</button></div>
      </div>`;
    document.body.appendChild(o);
    o.addEventListener("click", (ev) => { if (ev.target === o) closeSheet(); });
    o.querySelector("[data-act='close-sheet']").focus();
  }

  /* ===== Événements ===== */
  const launch = (e, i, replace) => {
    if (!e || !e.levels[i] || !unlocked(e, i)) return;
    sfx("tap");
    startQuiz(levelItems(e, i), { mode: "level", eraId: e.id, lvl: i, replace });
  };

  document.addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-act]");
    if (!el || el.disabled) return;
    const act = el.dataset.act;
    switch (act) {
      case "era": go("era", { id: el.dataset.id }, view.name === "result" ? "replace" : "push"); sfx("tap"); break;
      case "back": back(); break;
      case "home": go("home", {}, "replace"); break;
      case "lesson": go("lesson", { id: el.dataset.id, lv: Number(el.dataset.lv) }, view.name === "result" ? "replace" : "push"); break;
      case "start": launch(eraById(el.dataset.id), Number(el.dataset.lv), view.name === "lesson"); break;
      case "replay": launch(eraById(R.eraId), R.lvl, true); break;
      case "next-level": go("lesson", { id: R.eraId, lv: R.lvl + 1 }, "replace"); sfx("tap"); break;
      case "tab": { const v = el.dataset.v; if (v !== view.name) go(v, {}, "replace"); sfx("tap"); break; }
      case "tresor": go("tresor", {}, view.name === "tresult" ? "replace" : "push"); break;
      case "dfstart": startDefense(); break;
      case "tmuteall": { const m = allMuted(); S.music = m; S.sound = m; save(); applyMusic(); document.querySelectorAll(".snd-btn").forEach((b) => { b.innerHTML = UI.sound(!allMuted()); }); if (!m) {} else sfx("tap"); break; }
      case "dfgo": dfGo(); break;
      case "rnstart": startRun(); break;
      case "mmstart": startMemory(); break;
      case "mmgo": mmGo(); break;
      case "mmquit": if (!MM || MM.phase !== "play" || confirm(L2("Quitter la partie ?", "Leave the game?"))) { flushGames(); if (MM && MM.game) MM.game.destroy(); MM = null; back(); } break;
      case "rngo": rnGo(); break;
      case "rnquit": if (!RN || RN.phase !== "play" || confirm(L2("Quitter la partie ?", "Leave the game?"))) { flushGames(); if (RN && RN.game) RN.game.destroy(); RN = null; back(); } break;
      case "dfquit": if (!DF || DF.phase !== "play" || confirm(L2("Quitter la partie ?", "Leave the game?"))) { flushGames(); if (DF && DF.game) DF.game.destroy(); DF = null; back(); } break;
      case "bdkind": BD.kind = el.dataset.k || "all"; BD.list = null; BD.me = undefined; BD.msg = ""; render(); boardLoad(); sfx("tap"); break;
      case "bdopen": BD.kind = el.dataset.k || "all"; BD.msg = ""; BD.list = null; BD.me = undefined; go("board"); if (window.HistoriaBoard && window.HistoriaBoard.enabled()) window.HistoriaBoard.init().then(() => { render(); boardLoad(); }).catch((e) => boardRefresh(fbErr(e))); break;
      case "bdmode": case "bdgo": case "bdreset": case "bdsend": case "bdout": case "bddel": boardAct(act); break;
      case "tstart": startTresor(el.dataset.scope); break;
      case "shop": go("shop"); sfx("tap"); break;
      case "gallery": go("gallery", {}, view.name === "result" ? "replace" : "push"); break;
      case "medals": go("medals"); break;
      case "char": openChar(el.dataset.id, Number(el.dataset.k)); break;
      case "life": useLifeline(el.dataset.k); break;
      case "tpick": if (T && !T.rev) { T.sel = Number(el.dataset.i); sfx("tap"); refreshT(); } break;
      case "tvalid": {
        if (!T || T.rev || T.sel === null) break;
        T.rev = true;
        T.good = T.qs[T.i].opts[T.sel].ok;
        sfx(T.good ? "good" : "bad");
        buzz(T.good ? 14 : [30, 50, 30]);
        refreshT();
        const fb = document.getElementById("fb");
        if (fb) fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
        break;
      }
      case "tnext": {
        if (!T || !T.rev) break;
        if (!T.good) return endTresor("wrong");
        if (T.i === 14) return endTresor("win");
        T.i++; T.sel = null; T.rev = false; T.help = null; T.removed = [];
        if (T.i >= T.qs.length) T.qs.push(nextLegendQ(T));
        refreshT();
        window.scrollTo(0, 0);
        break;
      }
      case "tlegend": {
        if (!T || !T.rev || !T.good || T.i !== 14) break;
        T.i++; T.sel = null; T.rev = false; T.help = null; T.removed = []; T.used = {};
        T.qs.push(nextLegendQ(T));
        sfx("fanfare"); buzz([40, 30, 80]); Art.confetti();
        refreshT();
        window.scrollTo(0, 0);
        break;
      }
      case "tstop": if (T && !T.rev && T.i > 0 && confirm(HT(`Partir avec ${fmtEcus(prize(T.i - 1))} ?`))) endTresor("stop"); break;
      case "tquit": if (confirm(HT("Abandonner la partie ? Tu garderas ton dernier palier."))) { if (T && T.i > 0) endTresor("wrong"); else { T = null; back(); } } break;
      case "daily": {
        if (S.daily === today()) break;
        const pool = [];
        playable.forEach((e) => e.levels.forEach((lv, i) => lv.items.forEach((d, k) => pool.push(prep(d.type, d, `${e.id}:${i}:${k}`, e.title, lv.title)))));
        const rnd = seeded("historia-" + today());
        const picks = shuffle(shuffle(easyPool("all"), rnd).slice(0, 3).concat(shuffle(pool, rnd).slice(0, CONFIG.questionsPerDaily - 3)), rnd);
        startQuiz(picks, { mode: "daily" });
        break;
      }
      case "answer": {
        if (!Q || Q.st.done) break;
        const k = Number(el.dataset.i);
        Q.st.pick = k;
        settle(Q.items[Q.i].opts[k].ok);
        break;
      }
      case "tf": {
        if (!Q || Q.st.done) break;
        const v = el.dataset.v === "1";
        Q.st.pick = v;
        settle(Q.items[Q.i].a === v);
        break;
      }
      case "ord": {
        if (!Q || Q.st.done) break;
        const k = Number(el.dataset.i);
        const at = Q.st.picked.indexOf(k);
        if (at >= 0) Q.st.picked.splice(at, 1);
        else Q.st.picked.push(k);
        sfx("tap");
        refreshPlay();
        break;
      }
      case "mt": sfx("tap"); onMatchTap(el.dataset.side, Number(el.dataset.i)); break;
      case "ystep": {
        if (!Q || Q.st.done) break;
        const it = Q.items[Q.i];
        Q.st.v = Math.min(it.max, Math.max(it.min, Q.st.v + Number(el.dataset.d)));
        refreshPlay();
        break;
      }
      case "validate": if (Q) onValidate(); break;
      case "next": if (Q) onNext(); break;
      case "quit": Q = null; back(); break;
      case "ranks": openRanks(); break;
      case "close-sheet": closeSheet(); break;
      case "today-more": go("today"); break;
      case "tmusic": S.music = S.music === false; save(); afterTog(); sfx("tap"); break;
      case "tsound": S.sound = !S.sound; save(); afterTog(); sfx("tap"); break;
      case "tvib": S.vib = !S.vib; save(); afterTog(); buzz(30); break;
      case "settings": go("settings"); break;
      case "reset":
        if (confirm(HT("Effacer toute votre progression (XP, rangs, niveaux, sceaux, série) ?"))) {
          S = defaults(); save(); closeSheet(); render();
        }
        break;
      case "privacy": location.href = EN ? "privacy.html?lang=en" : "privacy.html"; break;
      case "lang": window.HI.set(EN ? "fr" : "en"); break;
      case "setlang": if (el.dataset.l !== (EN ? "en" : "fr")) window.HI.set(el.dataset.l); break;
      case "noads": buyNoAds(el); break;
      case "restore": restoreNoAds(el); break;
      case "book": ev.preventDefault && ev.preventDefault(); if (window.HistoriaAff) window.HistoriaAff.open(el.dataset.href); break;
    }
  });

  // Curseur de l'année.
  document.addEventListener("input", (ev) => {
    const el = ev.target;
    if (el.id !== "yr-range" || !Q || Q.st.done) return;
    Q.st.v = Number(el.value);
    const out = document.getElementById("yr-out");
    if (out) out.textContent = fmtYear(Q.st.v);
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") closeSheet();
  });

  /* ===== Démarrage ===== */
  history.replaceState({ name: "home" }, "");
  render();

  const isNative = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  if (!isNative && "serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
