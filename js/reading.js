/* Stories, word power, spelling, sentences, writing */
const nextStory = () => STORIES.find(s => s.level >= S.level && !S.read[s.id]) || STORIES.find(s => !S.read[s.id]) || STORIES.reduce((a, b) => (S.read[a.id].d <= S.read[b.id].d ? a : b));

function shelf() {
  const names = ["", "Short", "Longer", "Longest"], st = screen("Stories", "#7d2f4f");
  st.innerHTML = [1, 2, 3].map(l => `<section class="shelf"><h2>${names[l]}</h2><div class="books">${STORIES.filter(s => s.level === l).map(s => `<button class="bookc" style="--b:${s.c}" data-id="${s.id}"><span class="emo" aria-hidden="true">${s.pic}</span><b>${s.title}</b><small>${s.kind}${S.read[s.id] ? ", read" : ""}</small></button>`).join("")}</div></section>`).join("");
  $$(".bookc", st).forEach(b => b.onclick = () => go("#/story/" + b.dataset.id));
}

function storyHTML(text, words, ev) {
  let t = esc(text); if (ev) t = t.replace(esc(ev), m => `<mark>${m}</mark>`);
  if (words) words.forEach(w => t = t.replace(new RegExp(`\\b(${w})\\b`, "i"), `<button class="w" data-w="${w}">$1</button>`));
  return t;
}
function story(id) {
  const s = STORIES.find(x => x.id === id); if (!s) return go("#/stories");
  let p = 0, reading = false, rec = null, clip = null, gen = 0;
  const cleanup = () => { gen++; reading = false; if (rec && rec.state !== "inactive") rec.stop(); rec = null; if (clip) { URL.revokeObjectURL(clip); clip = null; } };
  onLeave(cleanup);
  function page() {
    cleanup(); Voice.stop();
    const st = screen(s.title, s.c);
    $("#pips").textContent = `Page ${p + 1} of ${s.pages.length}`;
    st.innerHTML = `<article class="page"><div class="cover emo" aria-hidden="true">${s.pic}</div><p class="txt" id="txt">${storyHTML(s.pages[p], s.words)}</p><div class="mean" id="mean" role="status" hidden></div></article>
      <div class="tools"><button class="chip" id="rd">${I.ear}Read to me</button><button class="chip" id="rc">${I.mic}Record me</button><button class="chip" id="pl" hidden>${I.play}Hear myself</button></div>
      <div class="row">${p ? `<button class="btn plain" id="pv">Page back</button>` : ""}<button class="btn" id="nx">${p + 1 < s.pages.length ? "Turn the page" : "I finished reading"}</button></div>`;
    $$(".w", st).forEach(b => b.onclick = () => { const w = b.dataset.w, m = $("#mean"); m.hidden = false; m.innerHTML = `<b>${w}</b> ${WORDS[w][0]} ${hear(w + ". " + WORDS[w][0], "Hear")}`; });
    $("#rd").onclick = async () => {
      if (reading) { reading = false; gen++; Voice.stop(); return page(); }
      if (!window.speechSynthesis) return; reading = true; const my = ++gen; $("#rd").innerHTML = I.stop + "Stop";
      const parts = s.pages[p].match(/[^.!?]+[.!?]+[”’]?\s*|[^.!?]+$/g);
      for (let k = 0; k < parts.length && my === gen; k++) { $("#txt").innerHTML = parts.map((x, j) => j === k ? `<mark>${esc(x)}</mark>` : esc(x)).join(""); await Voice.say(parts[k]); }
      if (my === gen) page();
    };
    $("#rc").onclick = async () => {
      if (rec) return rec.stop(); if (reading) $("#rd").click();
      const my = gen;
      try {
        const mic = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (my !== gen) return mic.getTracks().forEach(t => t.stop());
        const bits = [], r = rec = new MediaRecorder(mic); r.ondataavailable = e => bits.push(e.data);
        r.onstop = () => { mic.getTracks().forEach(t => t.stop()); if (rec === r) rec = null; if (my !== gen) return; if (clip) URL.revokeObjectURL(clip); clip = URL.createObjectURL(new Blob(bits, { type: r.mimeType })); $("#rc").innerHTML = I.mic + "Record again"; $("#pl").hidden = false; };
        r.start(); $("#rc").innerHTML = I.stop + "Stop recording";
      } catch { if (my === gen) $("#rc").textContent = "The microphone is off"; }
    };
    $("#pl").onclick = () => { const a = new Audio(clip); a.play(); onLeave(() => a.pause()); };
    if ($("#pv")) $("#pv").onclick = () => { p--; page(); };
    $("#nx").onclick = () => { if (s.predict && s.predict.after === p && !s.guessed) return predict(); step(); };
  }
  const step = () => { if (++p < s.pages.length) page(); else { cleanup(); questions(); } };
  function predict() {
    cleanup(); Voice.stop(); const st = screen("Stop and guess", s.c);
    st.innerHTML = `<h2 class="ask">${s.predict.q}</h2><p class="sub">There is no wrong guess. Read on to find out.</p><div class="answers">${shuffle(s.predict.a).map(a => `<button class="ans">${a}</button>`).join("")}</div>`;
    $$(".ans", st).forEach(b => b.onclick = () => { s.guessed = b.textContent; chime(523, 659); step(); });
  }
  function questions() {
    const items = s.qs.map(q => (st, c) => {
      st.innerHTML = `<p class="sub">${{ find: "Find it in the story", think: "Work it out from the clues", word: "What does the word mean?" }[q.t]}</p><h2 class="ask">${q.q}</h2><div class="answers" id="an"></div><button class="chip" id="lk">${I.stories}Look back at the story</button><div id="lb"></div>`;
      const look = ev => $("#lb").innerHTML = `<div class="page small">${s.pages.map(t => `<p class="txt">${storyHTML(t, null, ev)}</p>`).join("")}</div>`;
      $("#lk").onclick = () => $("#lb").innerHTML ? $("#lb").innerHTML = "" : look();
      choices($("#an"), q.a, c, { hint: () => { look(q.ev); setTimeout(() => $("#lb mark")?.scrollIntoView({ block: "center" })); return "Good readers look back. Read the bright part again, then choose."; }, yes: q.t === "find" ? "" : `The clue was: “${q.ev.replace(/[“”]/g, "")}”` });
    });
    if (s.order) items.push((st, c) => {
      let n = 0; st.innerHTML = `<h2 class="ask">What happened first? Tap them in order.</h2><div class="answers one">${mixed(s.order).map(o => `<button class="ans" data-n="${s.order.indexOf(o)}">${o}</button>`).join("")}</div>`;
      $$(".ans", st).forEach(b => b.onclick = () => { if (+b.dataset.n === n) { n++; b.disabled = true; b.classList.add("ok"); b.insertAdjacentHTML("afterbegin", `<i>${n}</i>`); if (n === s.order.length) c.hit("You remembered the whole story."); else chime(523); } else c.miss(n ? "Something else happened before that." : "That came later. How did the story begin?"); });
    });
    items.push((st, c) => {
      st.innerHTML = `<h2 class="ask">Now tell it to someone</h2><div class="tell"><p><b>First</b> say who or what it was about.</p><p><b>Then</b> tell what happened in the middle.</p><p><b>At the end</b> tell how it finished.</p></div>${s.guessed ? `<p class="sub">You guessed: “${esc(s.guessed)}”. Were you right?</p>` : ""}<p class="talk"><b>Talk about it together</b><br>${s.talk}</p><button class="btn" id="told">I told someone</button>`;
      $("#told").onclick = e => { e.target.hidden = true; c.hit("Telling a story back helps you remember it.", false); };
    });
    const fin = finish;
    quiz("stories", s.title, s.c, items, { get text() {
      const last = S.log[S.log.length - 1], good = last.right / last.total >= .7;
      S.read[s.id] = { d: dayNo(), right: last.right, total: last.total };
      if (good && s.level >= S.level && STORIES.filter(x => x.level === S.level && S.read[x.id]).length >= 3) S.level = Math.min(3, S.level + 1);
      s.guessed = null; save(); return `You read “${s.title}”.` + (good ? " You understood it really well." : " Read it again another day. Stories get easier the second time.");
    } });
  }
  s.guessed = null; page();
}

const wordPool = () => { const seen = STORIES.filter(s => S.read[s.id]), first = seen.length ? seen : STORIES.slice(0, 2); return [...new Set(first.flatMap(s => s.words))]; };
function words() {
  const all = Object.keys(WORDS), ks = choose("words", wordPool(), 8, 6);
  quiz("words", "Word power", "#8a3b12", ks.map(w => (st, q) => {
    const [m, sen] = WORDS[w], known = (S.words[w]?.b || 0) >= 1, others = shuffle(all.filter(x => x !== w && WORDS[x][0] !== m));
    const cb = ok => mark("words", w, ok);
    if (!known) {
      st.innerHTML = `<p class="sub">What does this word mean?</p><h2 class="ask huge">${w}</h2>${hear(w)}<p class="eg">${sen.replace("___", `<b>${w}</b>`)}</p><div class="answers one" id="an"></div>`;
      choices($("#an"), [m, ...others.slice(0, 2).map(x => WORDS[x][0])], q, { hint: "Read the sentence again. Put each meaning in place of the word. Which one fits?", yes: `<b>${w}</b>: ${m}.`, onFirst: cb });
    } else {
      st.innerHTML = `<p class="sub">Which word fits?</p><h2 class="ask">${sen.replace("___", `<span class="gap"></span>`)}</h2>${hear(spoken(sen))}<div class="answers" id="an"></div>`;
      choices($("#an"), [w, ...others.slice(0, 3)], q, { hint: `Think of a word that means: ${m}.`, yes: `Try using <b>${w}</b> when you talk today.`, onFirst: cb });
    }
  }));
}

function spelling() {
  const groups = SPELL.map((g, i) => ({ g, i, n: g.w.reduce((n, [w]) => n + (S.spell[w]?.b || 0), 0) })), g = groups.sort((a, b) => a.n - b.n || a.i - b.i)[0].g;
  const extra = choose("spell", SPELL.flatMap(x => x.w.map(y => y[0])).filter(w => S.spell[w] && !g.w.some(x => x[0] === w)), 2);
  const list = [...shuffle(g.w), ...extra.map(w => SPELL.flatMap(x => x.w).find(y => y[0] === w))];
  quiz("spelling", "Spelling: " + g.p, "#2b4f91", list.map(([w, clue]) => (st, q) => {
    let put = [], first = true; const L = w.split(""), low = w.toLowerCase();
    const spare = shuffle("aeioustrnlch".split("").filter(c => !low.includes(c))).slice(0, 2), tiles = mixed([...L, ...spare]);
    st.innerHTML = `<h2 class="ask">${clue}</h2>${hear(w, "Hear the word")}<div class="slots" id="sl"></div><div class="letters" id="lt">${tiles.map((c, i) => `<button data-i="${i}">${c}</button>`).join("")}</div>`;
    const draw = () => { $("#sl").innerHTML = L.map((_, i) => `<button ${put[i] === undefined ? "disabled" : ""} data-s="${i}" aria-label="${put[i] === undefined ? "empty" : tiles[put[i]]}">${put[i] === undefined ? "" : tiles[put[i]]}</button>`).join(""); $$("#lt button").forEach((b, i) => b.disabled = put.includes(i)); $$("#sl button").forEach(b => b.onclick = () => { if (!q.over) { put.splice(+b.dataset.s, 1); draw(); } }); };
    draw();
    $$("#lt button").forEach((b, i) => b.onclick = () => {
      if (q.over || put.length >= L.length) return; put.push(i); draw();
      if (put.length === L.length) {
        const ok = put.map(k => tiles[k]).join("") === w; if (first) { mark("spell", w, ok); first = false; }
        if (ok) { $("#sl").classList.add("ok"); q.hit(`<b>${w}</b>`); }
        else { let k = 0; while (tiles[put[k]] === L[k]) k++; q.miss(q.clean ? `The first ${k || "sound"}${k ? (k === 1 ? " letter is" : " letters are") + " right. Listen again and check the rest." : " needs another look. Listen again."}` : `Look, say it, then build it: <b>${w}</b>`); put = put.slice(0, k); draw(); }
      }
    });
    setTimeout(() => st.isConnected && Voice.say(w), 300);
  }));
}

function sentences() {
  const build = shuffle(BUILD).slice(0, 4).map(s => (st, q) => {
    const L = s.split(" "), tiles = mixed(L); let put = [];
    st.innerHTML = `<h2 class="ask">Put the words in order.</h2><p class="sub">Look for the capital letter and the end mark.</p><div class="line" id="ln"></div><div class="letters wide" id="lt">${tiles.map(w => `<button>${w}</button>`).join("")}</div>`;
    const draw = () => { $("#ln").innerHTML = put.map((k, i) => `<button data-s="${i}">${tiles[k]}</button>`).join(""); $$("#lt button").forEach((b, i) => b.disabled = put.includes(i)); $$("#ln button").forEach(b => b.onclick = () => { if (!q.over) { put.splice(+b.dataset.s, 1); draw(); } }); };
    $$("#lt button").forEach((b, i) => b.onclick = () => { if (q.over) return; put.push(i); draw(); if (put.length === L.length) { const t = put.map(k => tiles[k]).join(" "); if (t === s) q.hit(hear(s)); else { let k = 0; while (tiles[put[k]] === L[k]) k++; q.miss(q.clean ? "Read it out loud. Does it sound right? I kept the part that works." : `It should say: “${s}”`); put = put.slice(0, k); draw(); } } });
  });
  const fix = shuffle(FIX).slice(0, 4).map(([t, a, why]) => (st, q) => { st.innerHTML = `<h2 class="ask">${t.replace("___", `<span class="gap"></span>`)}</h2><div class="answers one" id="an"></div>`; choices($("#an"), a, q, { hint: "Say each one out loud. Which sounds right?", yes: why }); });
  quiz("sentences", "Sentences", "#6b3f8f", build.flatMap((b, i) => [b, fix[i]]));
}

function writing() {
  const st = screen("My writing", "#a34a5e"); let n = S.writing.length % PROMPTS.length;
  function draw(text = "") {
    const [p, starts] = PROMPTS[n];
    st.innerHTML = `<h2 class="ask">${p}</h2><div class="row"><button class="chip" id="other">Another idea</button></div><p class="sub">Stuck? Tap a beginning.</p><div class="row">${starts.map(s => `<button class="chip st">${s}</button>`).join("")}</div>
      <label class="sr" for="wr">Your writing</label><textarea id="wr" rows="8" autocapitalize="off" spellcheck="false" placeholder="Write here"></textarea>
      <div class="tell"><p><b>Before you save, check:</b></p>${["Capital letters at the start", "A full stop, ? or ! at the end", "I read it out loud"].map((c, i) => `<label class="tick"><input type="checkbox" id="ck${i}">${c}</label>`).join("")}</div>
      <div class="row"><button class="chip" id="rb">${I.ear}Read it back to me</button><button class="btn" id="sv">Save in my book</button></div><p class="sub" id="msg" role="status"></p>
      ${S.writing.length ? `<section class="mybook"><h2>My book</h2>${S.writing.slice().reverse().map(w => `<details><summary>${esc(w.p)}</summary><p>${esc(w.x)}</p></details>`).join("")}</section>` : ""}`;
    const ta = $("#wr"); ta.value = text || S.draft || "";
    ta.oninput = () => { S.draft = ta.value; save(); };
    $("#other").onclick = () => { n = (n + 1) % PROMPTS.length; draw(ta.value); };
    $$(".st", st).forEach(b => b.onclick = () => { ta.value += (ta.value && !/\s$/.test(ta.value) ? " " : "") + b.textContent + " "; ta.oninput(); ta.focus(); });
    $("#rb").onclick = () => { Voice.stop(); Voice.say(ta.value); };
    $("#sv").onclick = () => {
      if (ta.value.trim().split(/\s+/).length < 5) return $("#msg").textContent = "Write a little more first. Five words or more.";
      S.writing.push({ p, x: ta.value.trim(), d: dayNo() }); S.draft = "";
      if (!save()) { S.writing.pop(); S.draft = ta.value; return $("#msg").textContent = "This could not be saved. Ask a grown-up to check the browser’s storage."; }
      finish("writing", 0, 0, { text: "Your writing is in your book. Read it to someone you love." });
    };
  }
  draw();
}
