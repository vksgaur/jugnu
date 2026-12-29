/* Shared helpers: saved progress, voice, spaced practice, and the question runner. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mixed = a => { let b; do b = shuffle(a); while (a.length > 1 && b.every((x, i) => x === a[i])); return b; };
const dayNo = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);

const KEY = "jugnu";
const S = Object.assign({ name: "", sound: true, level: 1, tables: [2, 5, 10], fireflies: 0, read: {}, facts: {}, words: {}, mine: {}, places: {}, jig: { now: {}, done: {}, photos: [], size: 36, ghost: false }, map: { pz: {}, trips: 0, lines: true }, where: {}, spell: {}, log: [], writing: [], code: 0, wonder: 0, today: null },
  (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch { return false; } };

/* ---------- voice and sound ---------- */
const Voice = {
  run: 0,
  best() { const v = window.speechSynthesis ? speechSynthesis.getVoices() : []; return v.find(x => x.lang.replace("_", "-") === "en-IN") || v.find(x => x.lang.startsWith("en") && x.localService) || v.find(x => x.lang.startsWith("en")); },
  stop() { this.run++; if (window.speechSynthesis) speechSynthesis.cancel(); },
  say(text, rate = .85) {
    return new Promise(done => {
      if (!window.speechSynthesis) return done();
      const u = this.current = new SpeechSynthesisUtterance(text), v = this.best();
      if (v) u.voice = v; u.lang = v ? v.lang : "en-IN"; u.rate = rate; u.onend = u.onerror = done;
      speechSynthesis.speak(u);
    });
  }
};
if (window.speechSynthesis) speechSynthesis.getVoices();
let audio;
function chime(...notes) {
  if (!S.sound) return;
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume();
    notes.forEach((f, i) => { const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * .1; o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(.14, t); g.gain.exponentialRampToValueAtTime(.001, t + .3); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .32); });
  } catch {}
}

/* ---------- spaced practice: right answers come back later, wrong ones come back soon ---------- */
const GAPS = [0, 0, 1, 3, 7, 16, 30];
function mark(store, key, right) {
  const t = dayNo(), r = S[store][key] || { b: 0, due: t };
  if (!right) { r.b = 0; r.due = t; } else if (r.b < 2 || r.due <= t) { r.b = Math.min(r.b + 1, 6); r.due = t + GAPS[r.b]; }
  S[store][key] = r; save();
}
/* n keys to practise: at most `fresh` unlearned ones at a time, then whatever is due, then old friends */
function choose(store, pool, n, fresh = 4) {
  const t = dayNo(), st = k => S[store][k];
  const learning = pool.filter(k => st(k) && st(k).b < 2), unseen = pool.filter(k => !st(k));
  const now = [...learning, ...unseen].slice(0, fresh), due = shuffle(pool.filter(k => st(k) && st(k).b >= 2 && st(k).due <= t));
  const known = shuffle(pool.filter(k => st(k) && st(k).b >= 2 && st(k).due > t));
  return [...now, ...due, ...known, ...unseen.filter(k => !now.includes(k))].slice(0, n);
}

/* ---------- icons ---------- */
const svg = (d, vb = "0 0 24 24") => `<svg viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  back: svg('<path d="M15 5l-7 7 7 7"/>'), ear: svg('<path d="M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 010 6M19.5 6a8 8 0 010 12"/>'), stop: svg('<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>'),
  shut: svg('<path d="M6 6l12 12M18 6L6 18"/>'), mine: svg('<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M8 7V5a2 2 0 012-2h9a2 2 0 012 2v10a2 2 0 01-2 2h-3M9.5 11.5l1 2 2 .3-1.500 1.400.4 2.100-1.900-1-1.900 1 .4-2.100L6.500 13.800l2-.3z"/>'),
  india: svg('<path d="M12 21c-5-6-7-9-7-12a7 7 0 0114 0c0 3-2 6-7 12z"/><circle cx="12" cy="9" r="2.5" fill="currentColor"/>'), world: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18"/>'),
  map: svg('<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>'),
  jigsaw: svg('<path d="M4 8h4.5c-1.5-4 5-4 3.5 0H17v4.5c4-1.5 4 5 0 3.5V21H4v-4.5c3.5 1.5 3.5-5 0-3.5z"/>'), plus: svg('<path d="M12 5v14M5 12h14"/>'),
  mic: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>'), play: svg('<path d="M8 5l11 7-11 7z" fill="currentColor"/>'), del: svg('<path d="M9 5h11v14H9l-6-7zM12 9l5 6M17 9l-5 6"/>'), grown: svg('<circle cx="9" cy="7" r="3.500"/><path d="M3 20c0-5 3-7 6-7s6 2 6 7M18 11a2.500 2.500 0 100-5M18 14c2 0 3.500 2 3.500 6"/>'),
  stories: svg('<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>'), words: svg('<path d="M4 5h16v11h-9l-5 4v-4H4zM8 9h8M8 12h5"/>'), spelling: svg('<rect x="2.500" y="8" width="8" height="9" rx="1.500"/><rect x="13.500" y="6" width="8" height="9" rx="1.500"/><path d="M5 14l1.500-4L8 14M16.500 8.500v4h2"/>'),
  sentences: svg('<path d="M3 7h6M12 7h9M3 12h10M16 12h5M3 17h5M11 17h6"/><circle cx="20.500" cy="17" r=".8" fill="currentColor"/>'), writing: svg('<path d="M4 20l1-5L16 4l4 4L9 19zM13 7l4 4"/>'),
  facts: svg('<path d="M4 8h7M7.500 4.500v7M14 8h6M5 15l5 5M10 15l-5 5M14 17.500h6"/><circle cx="17" cy="14.500" r=".8" fill="currentColor"/><circle cx="17" cy="20.500" r=".8" fill="currentColor"/>'), line: svg('<path d="M2 15h20M5 12v6M12 12v6M19 12v6"/><circle cx="9" cy="8" r="2.500" fill="currentColor"/>'), sums: svg('<rect x="3" y="5" width="18" height="6" rx="1"/><path d="M3 15h10v5H3zM16 15h5v5h-5z"/>'),
  clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>'), money: svg('<circle cx="12" cy="12" r="9"/><path d="M9 7h6M9 10h6M9 7c5 0 5 6 0 6l5 5"/>'),
  code: svg('<path d="M5 20v-6a3 3 0 013-3h8a3 3 0 003-3V4M16 7l3-3 3 3"/><circle cx="5" cy="20" r="1.500" fill="currentColor"/>'), sudoku: svg('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18M3 12h18"/><circle cx="7.500" cy="7.500" r="1.500" fill="currentColor"/><circle cx="16.500" cy="16.500" r="1.500" fill="currentColor"/>'), wonder: svg('<path d="M9 18h6M10 21h4M8 15c-6-5-2-12 4-12s10 7 4 12z"/>')
};

/* ---------- screens ---------- */
const app = $("#app");
let leaveFns = [];
const onLeave = f => leaveFns.push(f);
function leave() { Voice.stop(); leaveFns.forEach(f => f()); leaveFns = []; }
const go = h => { if (location.hash === h) route(); else location.hash = h; };
function screen(title, color, body = "") {
  app.innerHTML = `<main class="screen" style="--c:${color}"><header class="bar"><button class="round" id="back" aria-label="Back to the tree">${I.back}</button><h1>${esc(title)}</h1><span class="pips" id="pips"></span></header><div class="stage" id="stage">${body}</div><div class="feed" id="feed" role="status"></div></main>`;
  $("#back").onclick = () => go("#/"); scrollTo(0, 0);
  return $("#stage");
}
/* wire up any <button data-say="..."> */
document.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (b) { Voice.stop(); Voice.say(b.dataset.say); } });
const hear = (t, label = "Hear it") => `<button class="chip" data-say="${esc(t)}">${I.ear}${label}</button>`;
const spoken = s => s.replace(/_+/g, " blank ").replace(/−/g, " minus ");

/* Runs a list of questions. Each item is a function (stage, q) that calls q.miss(hint) or q.hit(praise). */
function quiz(id, title, color, items, end = {}) {
  let i = 0, right = 0, skip = 0; const alive = { on: true }; onLeave(() => alive.on = false);
  function show() {
    if (!alive.on) return;
    const st = screen(title, color); let clean = true, over = false;
    $("#pips").innerHTML = `${i + 1} of ${items.length}`;
    const feed = $("#feed");
    items[i](st, {
      get over() { return over; },
      miss(hint) { clean = false; chime(220); feed.className = "feed on"; feed.innerHTML = `<p>${hint}</p>`; },
      hit(msg = "", counts = true) {
        if (over) return; over = true; if (!counts) skip++; else if (clean) right++;
        chime(523, 659, 784); feed.className = "feed on yes";
        feed.innerHTML = `<p><b>${clean ? pick(["Yes!", "That’s it!", "You worked it out!", "Right!"]) : pick(["You got there!", "You kept going. Yes!"])}</b> ${msg}</p><button class="btn" id="next">${i + 1 < items.length ? "Next" : "Finish"}</button>`;
        $("#next").onclick = () => { Voice.stop(); if (++i < items.length) show(); else finish(id, right, items.length - skip, end); };
        $("#next").focus({ preventScroll: true }); feed.scrollIntoView({ block: "end" });
      },
      get clean() { return clean; }
    });
  }
  show();
}
function finish(id, right, total, end = {}) {
  S.fireflies++; S.log.push({ t: Date.now(), d: dayNo(), a: id, right, total }); if (S.log.length > 1500) S.log.shift();
  const T = todayPlan(), n = T.stops.findIndex((s, k) => s.a === id && !T.done.includes(k)); if (n >= 0) T.done.push(n);
  save(); const next = T.stops.findIndex((s, k) => !T.done.includes(k)), just = n >= 0;
  chime(523, 659, 784, 1047);
  const st = screen("Well done", "#0f5a5c", `<div class="done"><div class="jar">${firefly()}</div><h2>You caught a firefly!</h2>
    <p>${end.text || (total ? `You got ${right} of ${total} on the first try.` + (right < total ? " The tricky ones will come back so you can practise." : "") : "")}</p>
    ${end.html || ""}${next < 0 && just ? `<p class="off"><b>Your tree is glowing. That is plenty for today.</b><br>${OFFSCREEN[dayNo() % OFFSCREEN.length]}</p>` : ""}
    <div class="row">${next >= 0 && just ? `<button class="btn" id="nx">Next lantern</button><button class="btn plain" id="hm">Back to the tree</button>` : `<button class="btn" id="hm">Back to the tree</button>`}</div></div>`);
  if ($("#nx")) $("#nx").onclick = () => go(T.stops[next].h); $("#hm").onclick = () => go("#/");
}
const firefly = () => `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="62" r="34" fill="#ffe45c" opacity=".25"/><circle cx="50" cy="62" r="23" fill="#ffe45c" opacity=".45"/><path d="M46 40C20 10 8 34 40 50M54 40C80 10 92 34 60 50" fill="#d8f3ee"/><ellipse cx="50" cy="64" rx="13" ry="18" fill="#ffe45c"/><path d="M37 56a13 13 0 0126 0z" fill="#0a3a40"/><circle cx="50" cy="38" r="11" fill="#0a3a40"/><circle cx="46" cy="37" r="2.500" fill="#fff"/><circle cx="54" cy="37" r="2.500" fill="#fff"/><path d="M45 28q-2-9-8-10M55 28q2-9 8-10" stroke="#0a3a40" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;

/* Answer buttons. `answers[0]` is right. */
function choices(box, answers, q, { hint = "Not that one. Have another think.", yes = "", onFirst } = {}) {
  let first = true;
  box.innerHTML = shuffle(answers.map((a, i) => ({ a, i }))).map(o => `<button class="ans" data-i="${o.i}">${esc(o.a)}</button>`).join("");
  $$(".ans", box).forEach(b => b.onclick = () => {
    if (q.over) return; const ok = b.dataset.i === "0";
    if (first) { onFirst && onFirst(ok); first = false; }
    if (ok) { b.classList.add("ok"); $$(".ans", box).forEach(x => x.disabled = true); q.hit(yes); }
    else { b.disabled = true; b.classList.add("no"); q.miss(typeof hint === "function" ? hint() : hint); }
  });
}
/* Number pad. Also listens to the keyboard. */
function numpad(box, q, answer, { hint, yes = "", onFirst, unit = "" }) {
  let v = "", tries = 0;
  box.innerHTML = `<div class="padwrap"><output class="show" id="val">${unit}?</output><div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-k="${n}">${n}</button>`).join("")}<button data-k="del" aria-label="Rub out">${I.del}</button><button data-k="0">0</button><button data-k="ok" class="okk">OK</button></div></div>`;
  const draw = () => $("#val").textContent = unit + (v || "?");
  const key = k => {
    if (q.over) return;
    if (k === "del") v = v.slice(0, -1); else if (k === "ok") {
      if (!v) return; const ok = +v === answer; if (!tries++) onFirst && onFirst(ok);
      if (ok) { $("#val").classList.add("ok"); return q.hit(yes); }
      q.miss(hint(tries, +v)); v = "";
    } else if (v.length < 4) v += k;
    draw();
  };
  $$("[data-k]", box).forEach(b => b.onclick = () => key(b.dataset.k));
  const kd = e => { if (/^\d$/.test(e.key)) key(e.key); else if (e.key === "Backspace") key("del"); else if (e.key === "Enter" && !q.over) { e.preventDefault(); key("ok"); } };
  document.addEventListener("keydown", kd); const off = () => document.removeEventListener("keydown", kd); onLeave(off);
  const mo = new MutationObserver(() => { if (!box.isConnected) { off(); mo.disconnect(); } }); mo.observe(app, { childList: true });
}
