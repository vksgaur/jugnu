/* Words she keeps while reading, and memory cards to test them */
const wkey = w => w.toLowerCase().replace(/'/g, "’").trim(), has = (o, k) => Object.hasOwn(o, k);
const baseWord = w => w.replace(/’s$/, "");
const isName = w => NAMES.includes(baseWord(w));
const meaningOf = w => has(S.mine, w) && S.mine[w].m || (has(WORDS, w) ? WORDS[w][0] : has(GLOSS, w) ? GLOSS[w] : isName(w) ? "a name in this story" : has(GLOSS, baseWord(w)) ? GLOSS[baseWord(w)] : "");
/* story text with every word tappable; `hints` are the dotted words, her own words are coloured */
function tapText(text, hints = []) {
  const seen = new Set();
  return text.split(/([A-Za-z]+(?:’[a-z]+)?)/).map((x, i) => {
    if (i % 2 === 0) return esc(x);
    const w = wkey(x), dot = hints.includes(w) && !seen.has(w), kept = has(S.mine, w); if (dot) seen.add(w);
    return `<span class="t${dot ? " w" : ""}${kept ? " kept" : ""}" data-w="${w}"${dot || kept ? ` role="button" tabindex="0"` : ""}>${x}</span>`;
  }).join("");
}
/* the first story sentence that uses the word, starting with the story she met it in */
function sentenceOf(w, id) {
  const list = [...STORIES].sort((a, b) => (b.id === id) - (a.id === id));
  for (const s of list) for (const p of s.pages) for (const x of p.match(/[^.!?]+[.!?]+[”’]?|[^.!?]+$/g)) if (x.split(/[^A-Za-z’]+/).some(y => wkey(y).replace(/^’|’$/g, "") === w)) return { s, x: x.trim() };
  return has(WORDS, w) ? { s: null, x: WORDS[w][1].replace("___", w) } : null;
}
const inSentence = (x, w, put) => x.split(/([A-Za-z]+(?:’[a-z]+)?)/).map((y, i) => i % 2 && wkey(y) === w ? put(y) : esc(y)).join("");
const cap = w => ["i", "nani", "papa"].includes(w) || isName(w) ? w[0].toUpperCase() + w.slice(1) : w;

/* the sheet that opens when she taps a word */
function wordSheet(w, storyId) {
  const f = $("#feed"), kept = has(S.mine, w), m = meaningOf(w);
  f.className = "feed on sheet";
  f.innerHTML = `<div class="shead"><b>${esc(cap(w))}</b>${hear(w, "Hear")}<button class="round shut" id="sx" aria-label="Close">${I.shut}</button></div><p>${m ? esc(m) : "Read around the word for clues, or ask someone what it means."}</p>${kept ? `<p class="inn"><b>Kept in My words</b> <button class="chip" id="kp">Take out</button></p>` : `<button class="btn" id="kp">Keep this word</button>`}`;
  $("#sx").onclick = () => { f.className = "feed"; f.innerHTML = ""; };
  $("#kp").onclick = () => {
    if (kept) { S.gone = { w, r: S.mine[w] }; delete S.mine[w]; } else { S.mine[w] = S.gone?.w === w ? S.gone.r : { b: 0, due: dayNo(), d: dayNo(), s: storyId }; chime(523, 784); }
    save(); $$(`.t[data-w="${w}"]`).forEach(x => x.classList.toggle("kept", !kept)); wordSheet(w, storyId);
  };
}

const kept = () => Object.keys(S.mine), dueWords = () => kept().filter(w => S.mine[w].due <= dayNo()).sort((a, b) => S.mine[a].b - S.mine[b].b || S.mine[a].due - S.mine[b].due);
function myWords() {
  let undo = null;
  function draw(open) {
    const st = screen("My words", "#1a6a78"), all = kept().sort((a, b) => S.mine[b].d - S.mine[a].d || a.localeCompare(b)), due = dueWords();
    const groups = [["New to me", w => S.mine[w].b < 2], ["Getting to know", w => S.mine[w].b >= 2 && S.mine[w].b < 4], ["I remember these", w => S.mine[w].b >= 4]];
    st.innerHTML = `${all.length ? `<h2 class="ask">${due.length ? `${due.length} ${due.length === 1 ? "word is" : "words are"} ready to practise` : "You are up to date"}</h2><button class="btn" id="go">${due.length ? "Play memory cards" : "Play them again"}</button>`
      : `<h2 class="ask">Collect words you meet for the first time</h2><p class="sub">Open a story, tap a new word, then tap “Keep this word”. It will be waiting here.</p><button class="btn" id="rdg">Read a story</button>`}
      ${undo ? `<p class="sub" role="status">“${esc(undo.w)}” is taken out. <button class="chip" id="un">Put it back</button></p>` : ""}
      ${groups.map(([t, f]) => { const l = all.filter(f); return l.length ? `<section class="mybook"><h2>${t}</h2>${l.map(w => { const c = sentenceOf(w, S.mine[w].s), m = meaningOf(w); return `<details data-w="${esc(w)}" ${w === open ? "open" : ""}><summary>${esc(cap(w))}</summary><div class="wd">${m ? `<p>${esc(m)}</p>` : ""}${c ? `<p class="from">${inSentence(c.x, w, y => `<b>${esc(y)}</b>`)}${c.s ? `<br><small>${c.s.title}</small>` : ""}</p>` : ""}<label class="fld">${m ? "Say it in my own words" : "What does it mean? Write it here"}<input class="own" maxlength="140" autocomplete="off"></label><div class="row">${hear(w)}<button class="chip rm">Take out</button></div></div></details>`; }).join("")}</section>` : ""; }).join("")}
      <form class="tell" id="ad"><b>Found a word somewhere else?</b><label class="sr" for="aw">New word</label><div class="addrow"><input id="aw" maxlength="30" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the word"><button class="btn">Add</button></div><p id="am" role="status"></p></form>`;
    $$("details", st).forEach(d => {
      const w = d.dataset.w, o = $(".own", d); o.value = S.mine[w].m || "";
      o.oninput = () => { S.mine[w].m = o.value.trim(); save(); };
      $(".rm", d).onclick = () => { undo = { w, r: S.mine[w] }; delete S.mine[w]; save(); draw(); };
    });
    if ($("#un")) $("#un").onclick = () => { S.mine[undo.w] = undo.r; undo = null; save(); draw(); };
    if ($("#go")) $("#go").onclick = () => cards((due.length ? due : shuffle(all)).slice(0, 10));
    if ($("#rdg")) $("#rdg").onclick = () => go("#/stories");
    $("#ad").onsubmit = e => {
      e.preventDefault(); const w = wkey($("#aw").value).replace(/\s+/g, " ");
      if (!/^[a-z][a-z’ -]*$/.test(w)) return $("#am").textContent = "Use letters only.";
      if (has(S.mine, w)) return $("#am").textContent = "You already have that word.";
      S.mine[w] = { b: 0, due: dayNo(), d: dayNo() }; save(); chime(523, 784); draw(w); $("details[open]")?.scrollIntoView({ block: "center" });
    };
  }
  draw();
}

/* See the word, remember, turn over, say honestly if she knew it. Missed cards come round once more. */
function cards(list) {
  leave(); const total = list.length, queue = list.map(w => ({ w })); let knew = 0, n = 0;
  function next() {
    const c = queue.shift(); if (!c) return finish("mine", knew, total, { text: `You remembered ${knew} of ${total}.` + (knew < total ? " The others will be back soon. Forgetting and trying again is how words stick." : " They will come back in a few days to check you still know them.") });
    const { w } = c, st = screen("Memory cards", "#1a6a78"), m = meaningOf(w), x = sentenceOf(w, S.mine[w].s), flip = S.mine[w].b >= 2 && m && !c.again;
    $("#pips").textContent = c.again ? "Once more" : `${++n} of ${total}`;
    const gap = x ? `<p class="from">${inSentence(x.x, w, () => `<span class="gap dk"></span>`)}</p>` : "", full = x ? `<p class="from">${inSentence(x.x, w, y => `<b>${esc(y)}</b>`)}</p>` : "", pic = x?.s ? `<span class="emo" aria-hidden="true">${x.s.pic}</span>` : "";
    st.innerHTML = `<div class="card">${flip ? `<p class="lead">Which word is this?</p><p class="mng">${esc(m)}</p>${gap}` : `<p class="lead">Read it. What does it mean?</p><h2 class="wd1">${esc(cap(w))}</h2>`}</div><button class="btn" id="tn">Turn it over</button>`;
    $("#tn").onclick = () => {
      st.innerHTML = `<div class="card back">${pic}<h2 class="wd1">${esc(cap(w))}</h2>${hear(w)}<p class="mng">${m ? esc(m) : "Tell someone what you think it means. You can write it in My words."}</p>${full}</div><p class="ask">Did you know it?</p><div class="row"><button class="btn plain" id="no">Not yet</button><button class="btn" id="ys">I knew it</button></div>`;
      const done = ok => { if (!c.again) { mark("mine", w, ok); if (ok) knew++; else queue.push({ w, again: 1 }); } chime(...(ok ? [523, 659] : [392])); next(); };
      $("#ys").onclick = () => done(true); $("#no").onclick = () => done(false); $(".card").scrollIntoView({ block: "nearest" });
    };
  }
  next();
}
