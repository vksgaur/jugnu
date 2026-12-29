/* The tree (home), today's four lanterns, grown-ups' page, and routes */
const ACTS = {
  stories: ["Stories", "#a23b5a", shelf], mine: ["My words", "#1a6a78", myWords], words: ["Word power", "#b5521b", words], spelling: ["Spelling", "#2b4f91", spelling], sentences: ["Sentences", "#6b3f8f", sentences], writing: ["My writing", "#a34a5e", writing],
  facts: ["Number facts", "#1d5fa0", facts], line: ["Number line", "#1b7a5a", numline], sums: ["Story sums", "#9a4a12", sums], clock: ["Clock", "#4a4a94", clock], money: ["Shop", "#a03a6a", shop],
  map: ["Map of India", "#1c5c8c", indiaMap], india: ["States of India", "#b4531a", () => atlas("india")], world: ["World capitals", "#1f6f8f", () => atlas("world")],
  jigsaw: ["Jigsaws", "#a8326b", jigsaw],
  code: ["Firefly code", "#38407f", code], sudoku: ["Picture sudoku", "#2c6e63", sudoku], wonder: ["Wonder", "#8a5a00", wonder]
};
const GROUPS = [["Reading and writing", ["stories", "mine", "words", "spelling", "sentences", "writing"]], ["Numbers", ["facts", "line", "sums", "clock", "money"]], ["Our world", ["map", "india", "world"]], ["Puzzles and wonder", ["jigsaw", "code", "sudoku", "wonder"]]];
function todayPlan() {
  const d = dayNo(); if (S.today?.d === d) return S.today;
  const s = nextStory(), of = a => a[d % a.length], w = dueWords().length >= 4 ? "mine" : of(["words", "spelling", "words", "sentences"]), n = of(["facts", "sums", "facts", "line", "facts", "clock", "facts", "money"]), t = of(["wonder", "india", "code", "world", "writing", "map", "sudoku"]);
  S.today = { d, done: [], stops: [{ a: "stories", h: "#/story/" + s.id, t: s.title }, ...[w, n, t].map(a => ({ a, h: "#/" + a, t: ACTS[a][0] }))] }; save(); return S.today;
}
function home() {
  const T = todayPlan(), left = T.stops.filter((_, i) => !T.done.includes(i)).length, flies = Math.min(S.fireflies, 40);
  const spots = Array.from({ length: flies }, (_, i) => `<circle cx="${(i * 197 + 60) % 1160 + 20}" cy="${(i * 83 + 40) % 250 + 30}" r="4.500"/>`).join("");
  app.innerHTML = `<main class="home"><section class="sky"><svg class="scene" viewBox="0 0 1200 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8617a"/><stop offset="1" stop-color="#ffb27d"/></linearGradient><linearGradient id="tr" x1="0" x2="1"><stop offset="0" stop-color="#0a3a40"/><stop offset="1" stop-color="#14606a"/></linearGradient></defs>
    <rect width="1200" height="460" fill="url(#sk)"/><circle cx="905" cy="300" r="74" fill="#ffe0a3"/><path d="M0 330Q160 250 330 310T680 300T1000 310T1200 270V460H0z" fill="#c4577a"/><path d="M0 380Q200 310 420 365T820 350T1200 340V460H0z" fill="#7a3f72"/>
    <path d="M-20 0H1220V52Q1130 100 1040 66Q960 112 860 72Q760 116 650 76Q560 118 450 74Q350 116 250 70Q150 108 70 66Q20 84-20 60z" fill="#0f5a5c"/><path d="M-20 0H1220V24Q1110 66 1000 34Q880 78 760 38Q640 80 520 36Q390 78 270 34Q140 70-20 30z" fill="#1b7a72"/>
    <path d="M1060 460Q1100 330 1072 210Q1060 120 980 60L1040 40Q1090 90 1110 130Q1130 80 1190 40L1220 90Q1160 150 1160 230Q1160 350 1210 460z" fill="url(#tr)"/><path d="M1010 60Q1004 220 1016 330M1040 70Q1050 200 1036 400M985 60Q978 150 984 240" stroke="#0a3a40" stroke-width="5" fill="none"/>
    <path d="M0 430Q300 385 600 420T1200 405V460H0z" fill="#0b4a50"/><g class="flies" fill="#ffe45c">${spots}</g></svg>
    <header class="top"><h1>${S.name ? esc(S.name) + "’s tree" : "Jugnu"}</h1><span class="count">${S.fireflies} ${S.fireflies === 1 ? "firefly" : "fireflies"}</span><button class="round" id="gr" aria-label="Grown-ups">${I.grown}</button></header>
    <nav class="lamps" aria-label="Today’s lanterns">${T.stops.map((s, i) => `<button class="lamp ${T.done.includes(i) ? "lit" : ""}" data-h="${s.h}" style="--l:${[34, 58, 42, 66][i]}px"><span class="glass">${I[s.a]}</span><b>${s.t}</b></button>`).join("")}</nav>
    <p class="today">${left === 4 ? "Light today’s four lanterns" : left ? `${left} more to light` : "All your lanterns are glowing"}</p></section>
    <div class="ground">${GROUPS.map(([t, a]) => `<section><h2>${t}</h2><div class="acts">${a.map(k => `<button class="act" style="--c:${ACTS[k][1]}" data-h="#/${k}">${I[k]}<b>${ACTS[k][0]}</b></button>`).join("")}</div></section>`).join("")}</div></main>`;
  $$("[data-h]").forEach(b => b.onclick = () => go(b.dataset.h)); $("#gr").onclick = () => go("#/grownups");
}

function gate() {
  const a = 12 + rnd(8), b = 6 + rnd(4), st = screen("Grown-ups", "#33424a", `<h2 class="ask">What is ${a} × ${b}?</h2><form id="gf" class="row"><label class="sr" for="ga">Answer</label><input id="ga" inputmode="numeric" autocomplete="off"><button class="btn">Open</button></form><p class="sub" id="gm" role="status"></p>`);
  $("#gf", st).onsubmit = e => { e.preventDefault(); if (+$("#ga").value === a * b) grownups(); else { $("#gm").textContent = "That is not it. Try again."; $("#ga").value = ""; } };
}
function grownups() {
  const st = screen("Grown-ups", "#33424a"), t = dayNo(), week = Array.from({ length: 7 }, (_, i) => t - 6 + i), cnt = d => S.log.filter(l => l.d === d).length, mx = Math.max(4, ...week.map(cnt));
  const row = k => { const l = S.log.filter(x => x.a === k), r = l.filter(x => x.total).slice(-5), p = r.length ? Math.round(100 * r.reduce((a, x) => a + x.right, 0) / r.reduce((a, x) => a + x.total, 0)) : null; return `<tr><td>${ACTS[k][0]}</td><td>${l.length}</td><td>${p === null ? "–" : p + "%"}</td></tr>`; };
  const weak = (s, f) => Object.entries(S[s]).filter(([, v]) => v.b === 0).map(([k]) => f(k)).slice(0, 14).join(", "), W = weak("words", x => x), P = weak("spell", x => x), G = weak("places", x => x.split(":")[1]), F = weak("facts", x => x.replace("x", " × ").replace("+", " + ").replace("-", " − "));
  const lastS = STORIES.filter(s => S.read[s.id]).sort((a, b) => S.read[b.id].d - S.read[a.id].d).slice(0, 3);
  st.innerHTML = `<div class="gu"><section><h2>This week</h2><div class="week">${week.map(d => `<div><span style="height:${cnt(d) / mx * 80}px"></span><b>${cnt(d)}</b><small>${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][(d + 4) % 7]}</small></div>`).join("")}</div><p>Activities finished each day. Four short ones are plenty, about 20 minutes.</p></section>
    <section><h2>How it is going</h2><table><thead><tr><th>Activity</th><th>Times</th><th>Right first try</th></tr></thead><tbody>${Object.keys(ACTS).map(row).join("")}</tbody></table><p>The last column covers the latest five rounds. Around 80% is a good place for learning. Always 100% means it is time for something harder.</p></section>
    <section><h2>To practise</h2><p><b>New words kept from reading:</b> ${kept().slice(-20).map(w => esc(cap(w))).join(", ") || "none yet"}</p><p><b>Number facts:</b> ${F || "nothing right now"}</p><p><b>Word meanings:</b> ${W || "nothing right now"}</p><p><b>Spellings:</b> ${P || "nothing right now"}</p><p><b>Capitals of:</b> ${G || "nothing right now"}</p><p><b>Finding on the map:</b> ${weak("where", x => x) || "nothing right now"}</p></section>
    <section><h2>Talk about it</h2>${lastS.length ? lastS.map(s => `<p><b>${s.title}:</b> ${s.talk}</p>`).join("") : "<p>After the first story, questions to ask at dinner will appear here.</p>"}</section>
    <section><h2>Settings</h2><label class="fld">Name on the tree<input id="nm" maxlength="20" autocomplete="off"></label><label class="fld">Story length to suggest<select id="lv">${["Short", "Longer", "Longest"].map((x, i) => `<option value="${i + 1}" ${S.level === i + 1 ? "selected" : ""}>${x}</option>`).join("")}</select></label>
      <fieldset><legend>Times tables to practise</legend>${[2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<label class="tick"><input type="checkbox" class="tb" id="tb${n}" value="${n}" ${S.tables.includes(n) ? "checked" : ""}>${n}</label>`).join("")}</fieldset><label class="tick"><input type="checkbox" id="snd" ${S.sound ? "checked" : ""}>Sound effects</label><p id="gmsg" role="status"></p></section>
    <section><h2>Good to know</h2><p>Everything is saved only in this browser. Add the page to the Home Screen so that the phone or iPad keeps it.</p><p>Map of India: made from the <a href="https://github.com/datameet/maps/tree/master/States">States map</a> by the DataMeet India community (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>), simplified and recoloured.</p><p>Voice recordings are never saved. They disappear when the page is turned.</p></section></div>`;
  $("#nm").value = S.name; $("#nm").oninput = e => { S.name = e.target.value.trim(); save(); };
  $("#lv").onchange = e => { S.level = +e.target.value; if (S.today && !S.today.done.includes(0)) { const s = nextStory(); S.today.stops[0] = { a: "stories", h: "#/story/" + s.id, t: s.title }; } save(); };
  $$(".tb").forEach(c => c.onchange = () => { const v = $$(".tb").filter(x => x.checked).map(x => +x.value); if (!v.length) { c.checked = true; $("#gmsg").textContent = "Keep at least one table."; } else { S.tables = v; save(); $("#gmsg").textContent = ""; } });
  $("#snd").onchange = e => { S.sound = e.target.checked; save(); };
}

function route() {
  leave(); const [, a, b] = location.hash.split("/");
  if (a === "story") story(b); else if (a === "grownups") gate(); else if (Object.hasOwn(ACTS, a || "")) ACTS[a][2](b); else home();
}
addEventListener("hashchange", route); route();
if ("serviceWorker" in navigator && !["localhost", "127.0.0.1"].includes(location.hostname)) navigator.serviceWorker.register("sw.js").catch(() => {});
