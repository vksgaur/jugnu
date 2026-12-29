/* Map of India: a map that lights up, a puzzle of the states, a train journey and a firefly hunt.
   The shapes come from indiamap.js; names, capitals and clues come from places.js. */
const MC = "#17456b", MCOL = ["#ff9f7a", "#ffd166", "#8ed6a0", "#7cc8ef", "#c8a8f0", "#f79ac0"];
const PINS = ["Chandigarh", "Puducherry", "Lakshadweep", "Dadra and Nagar Haveli and Daman and Diu"], ISLES = ["Lakshadweep", "Andaman and Nicobar Islands"];
/* the order she meets them: big, easy shapes first */
const MEET = ["Rajasthan", "Gujarat", "Tamil Nadu", "Ladakh", "Maharashtra", "Keralam", "Uttar Pradesh", "West Bengal", "Karnataka", "Madhya Pradesh", "Jammu and Kashmir", "Assam", "Punjab", "Odisha", "Andhra Pradesh", "Goa", "Bihar", "Telangana", "Himachal Pradesh", "Delhi", "Uttarakhand", "Chhattisgarh", "Haryana", "Jharkhand", "Arunachal Pradesh", "Sikkim", "Meghalaya", "Nagaland", "Manipur", "Mizoram", "Tripura", "Andaman and Nicobar Islands", "Lakshadweep", "Puducherry", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu"];
const MPIC = { "Rajasthan": "🐪", "Gujarat": "🦁", "Tamil Nadu": "🛕", "Ladakh": "🏔️", "Maharashtra": "🎬", "Keralam": "🥥", "Uttar Pradesh": "🕌", "West Bengal": "🌉", "Karnataka": "👑", "Madhya Pradesh": "🐅", "Jammu and Kashmir": "🛶", "Assam": "🦏", "Punjab": "🌾", "Odisha": "☀️", "Andhra Pradesh": "💃🏽", "Goa": "🏖️", "Bihar": "🌳", "Telangana": "🏰", "Himachal Pradesh": "🍎", "Delhi": "🚩", "Uttarakhand": "🏞️", "Chhattisgarh": "💦", "Haryana": "💪🏽", "Jharkhand": "🌲", "Arunachal Pradesh": "🌅", "Sikkim": "🗻", "Meghalaya": "🌧️", "Nagaland": "🥁", "Manipur": "🌿", "Mizoram": "🎋", "Tripura": "🏯", "Andaman and Nicobar Islands": "🏝️", "Lakshadweep": "🐠", "Puducherry": "🏡", "Chandigarh": "🪨", "Dadra and Nagar Haveli and Daman and Diu": "⚓" };
const MREG = {
  all: ["All of India", MEET], south: ["South", ["Tamil Nadu", "Keralam", "Karnataka", "Andhra Pradesh", "Telangana", "Puducherry", "Lakshadweep"]],
  north: ["North", ["Rajasthan", "Uttar Pradesh", "Ladakh", "Jammu and Kashmir", "Himachal Pradesh", "Punjab", "Haryana", "Uttarakhand", "Delhi", "Chandigarh"]], west: ["West and Central", ["Gujarat", "Maharashtra", "Madhya Pradesh", "Chhattisgarh", "Goa", "Dadra and Nagar Haveli and Daman and Diu"]],
  east: ["East", ["Bihar", "Jharkhand", "Odisha", "West Bengal"]], ne: ["North-East", ["Assam", "Arunachal Pradesh", "Meghalaya", "Nagaland", "Manipur", "Mizoram", "Tripura", "Sikkim"]]
};
const mapInfo = n => ATLAS.india.all.find(x => x.p === n), mapPt = n => SHAPES[n][2], mapNear = n => SHAPES[n][4];
const mapLit = n => (S.where[n]?.b || 0) >= 1, mapLand = n => !PINS.includes(n) && !ISLES.includes(n);
const mapMid = n => { const [a, b, c, d] = SHAPES[n][1]; return PINS.includes(n) ? mapPt(n) : [(a + c) / 2, (b + d) / 2]; };
function mapView(names, pad = 26) {
  const b = names.map(n => PINS.includes(n) ? [mapPt(n)[0] - 12, mapPt(n)[1] - 12, mapPt(n)[0] + 12, mapPt(n)[1] + 12] : SHAPES[n][1]), x = Math.min(...b.map(q => q[0])) - pad, y = Math.min(...b.map(q => q[1])) - pad;
  return [x, y, Math.max(...b.map(q => q[2])) + pad - x, Math.max(...b.map(q => q[3])) + pad - y];
}
const MALL = [-20, -20, MAPW + 40, MAPH + 40];
/* which way is b from a? */
function mapWay(a, b) { const p = mapMid(a), q = mapMid(b), k = Math.round(Math.atan2(p[1] - q[1], q[0] - p[0]) / (Math.PI / 4)); return ["east", "north-east", "north", "north-west", "west", "south-west", "south", "south-east"][(k + 8) % 8]; }
const scaleOf = (box, v) => Math.min(box.clientWidth / v[2], box.clientHeight / v[3]);

/* Draws the map into a box. o: view, fill(name) -> colour, name(name) -> show it?, pic(name) -> show it?, lines, extra */
function drawMap(box, o = {}) {
  const v = o.view || MALL, k = scaleOf(box, v) || .5, fill = o.fill || (n => MCOL[SHAPES[n][3]]), all = Object.keys(SHAPES), px = n => n / k;
  const lab = n => {
    const pin = PINS.includes(n), isle = ISLES.includes(n); let [x, y, m] = mapPt(n), words = n.split(" "), lines = [];
    if (isle) { const b = SHAPES[n][1], f = px(12); words = n.startsWith("And") ? ["Andaman", "and Nicobar", "Islands"] : [n]; const X = n.startsWith("And") ? b[0] - px(6) : mapPt(n)[0], Y = n.startsWith("And") ? (b[1] + b[3]) / 2 : mapPt(n)[1] + px(24); return `<text class="ml light" x="${X}" y="${Y}" font-size="${f}" text-anchor="${n.startsWith("And") ? "end" : "middle"}">${words.map((w, i) => `<tspan x="${X}" dy="${i ? f : 0}">${w}</tspan>`).join("")}</text>`; }
    if (pin) return "";
    words.forEach(w => { if (lines.length && (lines.at(-1) + " " + w).length <= 9) lines[lines.length - 1] += " " + w; else lines.push(w); });
    const f = Math.min(px(19), 3.3 * m / (Math.max(...lines.map(l => l.length)) * .56), 1.9 * m / lines.length * 1.25); if (f * k < 9) return "";
    y += f * .35 - (lines.length - 1) * f * .5 + (o.pic?.(n) ? f * .9 : 0);
    return `<text class="ml ${o.dark?.(n) ? "pale" : ""}" x="${x}" y="${y}" font-size="${f}">${lines.map((w, i) => `<tspan x="${x}" dy="${i ? f : 0}">${w}</tspan>`).join("")}</text>`;
  };
  const pic = n => { const [x, y, m] = mapPt(n), pin = PINS.includes(n), f = pin ? px(17) : Math.max(px(15), Math.min(px(34), m * 1.1)), up = o.name?.(n) && m * k > 18 ? f * .45 : 0, isle = n.startsWith("Andaman"); return `<text class="emo" x="${isle ? SHAPES[n][1][2] + px(12) : x}" y="${y - up}" font-size="${f}" text-anchor="middle" dominant-baseline="central">${MPIC[n]}</text>`; };
  box.innerHTML = `<svg class="mapsvg" viewBox="${v.join(" ")}" role="img" aria-label="Map of India">${o.sea === false ? "" : `<g class="sea"><text x="40" y="770" font-size="26">Arabian<tspan x="40" dy="30">Sea</tspan></text><text x="650" y="800" font-size="26">Bay of Bengal</text><text x="330" y="1140" font-size="22">Indian Ocean</text></g>`}
    ${ISLES.map(n => { const [a, b, c, d] = SHAPES[n][1]; return `<rect data-s="${n}" x="${a - px(10)}" y="${b - px(10)}" width="${c - a + px(20)}" height="${d - b + px(20)}" fill="transparent"/>`; }).join("")}
    ${all.map(n => { const f = fill(n); return `<path data-s="${n}" d="${SHAPES[n][0]}" fill="${f}" stroke="${o.stroke ? o.stroke(n, f) : "#fff"}" stroke-width="${px(1.3)}" stroke-linejoin="round"/>`; }).join("")}
    ${PINS.map(n => `<circle data-s="${n}" cx="${mapPt(n)[0]}" cy="${mapPt(n)[1]}" r="${px(o.pin || 5.5)}" fill="${fill(n)}" stroke="#17324a" stroke-width="${px(1.6)}"/>`).join("")}
    <g class="top" pointer-events="none">${all.filter(n => o.pic?.(n)).map(pic).join("")}${all.filter(n => o.name?.(n)).map(lab).join("")}${o.extra ? o.extra(px) : ""}</g></svg>`;
  return $("svg", box);
}
/* Which state did the finger mean? Tiny places get a generous circle when they are the one we want. */
function mapTap(svg, e, want = []) {
  const m = svg.getScreenCTM(), x = (e.clientX - m.e) / m.a, y = (e.clientY - m.f) / m.d, k = m.a; let best = null, bd = 26;
  for (const n of want) { const [a, b, c, d] = SHAPES[n][1]; if (!PINS.includes(n) && Math.min(c - a, d - b) * k > 48) continue; const [p, q] = mapMid(n), z = Math.hypot(p - x, q - y) * k; if (z < bd) { bd = z; best = n; } }
  return best || document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-s]")?.dataset.s || null;
}
const mapGlow = (svg, n) => $$(`[data-s="${n}"]`, svg).forEach(p => { p.classList.add("glow"); if (p.tagName === "path") p.parentNode.insertBefore(p, $(".top", svg)); });
/* redraw after the iPad is turned */
function mapResize(box, f) { let t, w = box.clientWidth, h = box.clientHeight; const r = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => { if (box.isConnected && (Math.abs(box.clientWidth - w) > 2 || Math.abs(box.clientHeight - h) > 2)) { w = box.clientWidth; h = box.clientHeight; f(); } }, 150); }); r.observe(box); onLeave(() => { r.disconnect(); clearTimeout(t); }); }
const mapSay = t => { if (S.sound) { Voice.stop(); Voice.say(t); } };

/* ---------- her own map ---------- */
function indiaMap(b) {
  if (b === "puzzle") return mapPuzzles(); if (b === "train") return mapTrain(); if (b === "hunt") return mapHunt();
  const st = screen("Map of India", MC), n = MEET.filter(mapLit).length; st.classList.add("wide");
  st.innerHTML = `<div class="mhome"><div class="mbox" id="mb"></div><div class="mside"><div class="mcardi" id="mi" role="status"><h2>${n ? `${n} of 36 places are lit` : "Your map is dark. Light it up!"}</h2><p>Catch a place in the firefly hunt and it lights up. Tap any place to read about it.</p></div>
    <button class="mgo" data-h="#/map/puzzle"><span class="emo">🧩</span><span><b>India puzzle</b>The states are the pieces</span></button><button class="mgo" data-h="#/map/train"><span class="emo">🚂</span><span><b>Magic train</b>Cross India, state by state</span></button><button class="mgo" data-h="#/map/hunt"><span class="emo">✨</span><span><b>Firefly hunt</b>Find places and light them up</span></button></div></div>`;
  const box = $("#mb"); let sel = null;
  const draw = () => { const s = drawMap(box, { fill: n => mapLit(n) ? MCOL[SHAPES[n][3]] : "#3f6c93", stroke: () => "#12304a", name: () => true, dark: n => !mapLit(n), pic: mapLit }); if (sel) mapGlow(s, sel); };
  draw(); mapResize(box, draw); $$("[data-h]", st).forEach(q => q.onclick = () => go(q.dataset.h));
  box.onclick = e => { const p = mapTap($("svg", box), e, PINS); if (!p) return; sel = p; draw(); const x = mapInfo(p), near = mapNear(p); $("#mi").innerHTML = `<h2><span class="emo">${MPIC[p]}</span> ${p}</h2><p>Capital: <b>${x.c}</b></p><p>${x.clue}.</p>${x.note ? `<p class="nt">${x.note}</p>` : ""}<p>${near.length ? `Next to: ${near.join(", ")}` : "Islands, with the sea all around"}.</p>${hear(`${p}. The capital is ${x.c}. ${x.clue}.`)}`; };
}

/* ---------- the puzzle ---------- */
function mapPuzzles() {
  const st = screen("India puzzle", MC); $("#back").onclick = () => go("#/map"); st.classList.add("wide");
  st.innerHTML = `<p class="sub">Every state is a piece. Drag each one to its place on the map.</p><div class="mregs">${Object.entries(MREG).map(([k, [t, l]]) => { const d = S.map.pz[k]?.length || 0; return `<button class="jcard" data-r="${k}"><span class="jpic mprev" data-p="${k}"></span><b>${t}</b><small>${d ? `Carry on, ${d} of ${l.length} done` : `${l.length} pieces`}</small></button>`; }).join("")}</div>`;
  $$("[data-p]", st).forEach(el => { const l = MREG[el.dataset.p][1]; drawMap(el, { sea: false, view: el.dataset.p === "all" ? MALL : mapView(l), fill: n => l.includes(n) ? MCOL[SHAPES[n][3]] : "#c9d6df", pin: 2.5 }); });
  $$("[data-r]", st).forEach(b => b.onclick = () => mapPuzzle(b.dataset.r));
}
function mapPuzzle(rg) {
  leave(); const [title, list] = MREG[rg], view = rg === "all" ? MALL : mapView(list), done = new Set(S.map.pz[rg] || []); let dead = false, drag = null, wrong = {}, won = false; onLeave(() => dead = true);
  let queue = shuffle(list.filter(n => !done.has(n))), tray = queue.splice(0, 6);
  app.innerHTML = `<main class="jig mplay" style="--c:${MC}"><header class="jbar"><button class="round" id="back" aria-label="Back to the puzzles">${I.back}</button><button class="jthumb mthumb" id="th" aria-label="Look at the whole map"></button><span class="jcount" id="jc"></span><span class="jtools"><button class="chip" id="ln">State lines</button><button class="chip" id="sw">Other pieces</button></span></header>
    <p class="mmsg" id="mm" role="status">Drag a piece to its place. Tap the little map to see all the names.</p><div class="mspace" id="sp"><div class="mboard" id="bd"></div><div class="mtray" id="tr"></div></div><button class="jlook" id="lk" hidden aria-label="Close the map"><div class="mlook"></div><span>Tap to go back to your pieces</span></button></main>`;
  $("#back").onclick = () => { leave(); mapPuzzles(); }; scrollTo(0, 0);
  const sp = $("#sp"), bd = $("#bd"), tr = $("#tr"), IN = n => list.includes(n), say = t => $("#mm").innerHTML = t; let svg;
  const board = () => {
    const L = S.map.lines; svg = drawMap(bd, { view, fill: n => !IN(n) ? "#2b5a80" : done.has(n) ? MCOL[SHAPES[n][3]] : "#dfeaf2", stroke: (n, f) => !IN(n) ? "#214a6c" : done.has(n) ? "#fff" : L ? "#7d9db5" : f, name: n => done.has(n), pin: 7 });
    $$("path[data-s]", svg).filter(p => done.has(p.dataset.s)).forEach(p => svg.insertBefore(p, $("circle", svg))); if (!L) $$("circle", svg).forEach(c => { if (!done.has(c.dataset.s)) c.style.opacity = IN(c.dataset.s) ? .45 : 0; });
  };
  const piece = (n, w, h) => PINS.includes(n) ? `<span class="mpin" style="background:${MCOL[SHAPES[n][3]]}"><i class="emo">${MPIC[n]}</i></span>` : (([a, b, c, d]) => `<svg viewBox="${a - 2} ${b - 2} ${c - a + 4} ${d - b + 4}" style="width:${w}px;height:${h}px"><path d="${SHAPES[n][0]}" fill="${MCOL[SHAPES[n][3]]}" stroke="#fff" stroke-width="1.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>`)(SHAPES[n][1]);
  const size = (n, k) => { const [a, b, c, d] = SHAPES[n][1]; return [(c - a + 4) * k, (d - b + 4) * k]; };
  function cells() {
    tr.innerHTML = tray.map(n => `<div class="mcell" data-n="${n}"><span class="mslot"></span><b>${n}</b></div>`).join("");
    $$(".mcell", tr).forEach(c => { const n = c.dataset.n, s = $(".mslot", c), k = scaleOf(bd, view), [w, h] = size(n, k), f = Math.min(1.6, s.clientWidth / w, s.clientHeight / h); s.innerHTML = piece(n, w * f, h * f); });
    $("#jc").textContent = `${done.size} of ${list.length}`; $("#sw").hidden = !queue.length;
  }
  const draw = () => { board(); cells(); };
  const at = e => { drag.x = e.clientX; drag.y = e.clientY - drag.up; drag.el.style.transform = `translate(${drag.x}px,${drag.y}px) translate(-50%,-50%)`; };
  sp.addEventListener("touchstart", e => e.preventDefault(), { passive: false });
  sp.onpointerdown = e => {
    const c = e.target.closest(".mcell"); if (!c || drag || won || e.button > 0) return; e.preventDefault(); const n = c.dataset.n, [w, h] = size(n, scaleOf(bd, view)), el = document.createElement("div");
    el.className = "mdrag"; el.innerHTML = piece(n, w, h); $(".mplay").append(el); c.classList.add("out"); try { sp.setPointerCapture(e.pointerId); } catch {}
    drag = { id: e.pointerId, n, el, c, up: e.pointerType === "touch" && Math.min(w, h) < 90 ? 44 : 0 }; at(e); say(`<b>${n}</b>`);
  };
  sp.onpointermove = e => { if (drag && e.pointerId === drag.id) at(e); };
  const end = e => {
    if (!drag || e.pointerId !== drag.id) return; const { n, el, c, x, y } = drag; drag = null; const m = svg.getScreenCTM(), [p, q] = mapMid(n), ux = (x - m.e) / m.a, uy = (y - m.f) / m.d, far = Math.hypot(ux - p, uy - q) * m.a, [w, h] = size(n, m.a), r = tr.getBoundingClientRect();
    el.remove(); c.classList.remove("out");
    if (e.type === "pointerup" && far < Math.max(30, Math.min(60, Math.min(w, h) * .4))) {
      done.add(n); S.map.pz[rg] = [...done]; save(); tray = tray.filter(t => t !== n); if (queue.length) tray.push(queue.shift()); const info = mapInfo(n); chime(523, 784); mapSay(n); say(`<b>${n}!</b> ${info.clue}.`); draw(); mapGlow(svg, n); if (done.size === list.length) win(); return;
    }
    if (e.type !== "pointerup" || (x > r.left && x < r.right && y > r.top && y < r.bottom)) return;
    chime(220); wrong[n] = (wrong[n] || 0) + 1; const dx = p - ux, dy = q - uy, ns = Math.abs(dy) > Math.abs(dx) * .41 ? (dy < 0 ? "north" : "south") : "", ew = Math.abs(dx) > Math.abs(dy) * .41 ? (dx > 0 ? "east" : "west") : "";
    say(wrong[n] > 1 ? `<b>${n}</b> goes where the map is glowing.` : `Not quite. <b>${n}</b> is further ${[ns, ew].filter(Boolean).join("-")}.`); if (wrong[n] > 1) { board(); mapGlow(svg, n); }
  };
  sp.onpointerup = sp.onpointercancel = end;
  const lines = () => $("#ln").setAttribute("aria-pressed", S.map.lines); lines(); $("#ln").onclick = () => { S.map.lines = !S.map.lines; save(); lines(); board(); };
  $("#sw").onclick = () => { if (drag || won) return; const back = tray; tray = queue.splice(0, 6); queue.push(...back); while (tray.length < 6 && queue.length) tray.push(queue.shift()); cells(); };
  const full = (box, o) => drawMap(box, { view, fill: n => IN(n) ? MCOL[SHAPES[n][3]] : "#c9d6df", ...o });
  $("#th").innerHTML = `<div></div>`; full($("#th div"), { sea: false, pin: 2 }); $("#th").onclick = () => { $("#lk").hidden = false; full($(".mlook"), { name: IN }); }; $("#lk").onclick = () => $("#lk").hidden = true;
  function win() {
    won = true; delete S.map.pz[rg]; save(); chime(523, 659, 784, 1047);
    setTimeout(() => { if (dead) return; leave(); finish("map", 0, 0, { text: rg === "all" ? "You built the whole map of India!" : `You built this part of India: ${title}.`, html: `<div class="mend" id="me"></div><div class="row"><button class="chip" id="mj">Another map puzzle</button></div>` }); full($("#me"), { name: IN, pic: IN }); $("#mj").onclick = () => go("#/map/puzzle"); }, 2600);
  }
  draw(); mapResize(sp, () => { if (!drag) draw(); });
}

/* ---------- the magic train ---------- */
function mapSteps(from) { const d = { [from]: 0 }, back = {}, q = [from]; while (q.length) { const a = q.shift(); for (const b of mapNear(a)) if (mapLand(b) && !(b in d)) { d[b] = d[a] + 1; back[b] = a; q.push(b); } } return { d, back }; }
function mapTrain() {
  leave(); const far = Math.min(6, 2 + Math.floor(S.map.trips / 2)), land = MEET.filter(mapLand); let from, to, w;
  do { from = pick(land); w = mapSteps(from); to = pick(land); } while (w.d[to] < Math.max(2, far - 1) || w.d[to] > far);
  const best = w.d[to], path = [to]; while (path[0] !== from) path.unshift(w.back[path[0]]);
  let here = from, route = [from], help = false, over = false, view, glide = 0; const look = () => mapView([...path, ...route, here, ...mapNear(here).filter(mapLand)], 30);
  const st = screen("Magic train", MC); $("#back").onclick = () => go("#/map"); st.classList.add("wide", "mfull");
  st.innerHTML = `<h2 class="ask">Take the train from ${from} to ${to}</h2><p class="mmsg" id="mm" role="status">The train can only cross into a state that touches this one. Tap where it should go next.</p><div class="mbox big" id="mb"></div><div class="row"><button class="chip" id="hp">Where can I go?</button><button class="chip" id="nw">A different journey</button></div>`;
  const box = $("#mb"), say = t => $("#mm").innerHTML = t; view = look();
  const draw = () => {
    const s = drawMap(box, { view, fill: n => n === to ? "#ffe45c" : route.includes(n) ? "#8ed6a0" : mapLand(n) ? "#cfe3f0" : "#9fb8c9", stroke: () => "#4c728f", name: () => true, pin: 3,
      extra: px => `<polyline points="${route.map(n => mapPt(n).slice(0, 2).join(",")).join(" ")}" fill="none" stroke="#c2185b" stroke-width="${px(5)}" stroke-dasharray="${px(3)} ${px(9)}" stroke-linecap="round"/><text class="emo" x="${mapPt(to)[0]}" y="${mapPt(to)[1] - px(20)}" font-size="${px(34)}" text-anchor="middle" dominant-baseline="central">🏁</text><text class="emo" x="${mapPt(here)[0]}" y="${mapPt(here)[1] - px(20)}" font-size="${px(38)}" text-anchor="middle" dominant-baseline="central">🚂</text>` });
    if (help) mapNear(here).filter(mapLand).forEach(n => mapGlow(s, n));
  };
  draw(); mapResize(box, draw); $("#nw").onclick = mapTrain; $("#hp").onclick = () => { help = true; draw(); say(`These states touch <b>${here}</b>. Which one takes you closer to ${to}?`); };
  box.onclick = e => {
    if (over) return; const near = mapNear(here).filter(mapLand), n = mapTap($("svg", box), e, near); if (!n || n === here) return;
    if (!near.includes(n)) { chime(220); return say(mapLand(n) ? `<b>${n}</b> does not touch <b>${here}</b>. The train cannot jump.` : `The train does not stop at <b>${n}</b>. Try a bigger state.`); }
    here = n; route.push(n); help = false; chime(392, 523); const a = view, b = look(), t0 = performance.now(), my = ++glide; const x = mapInfo(n); mapSay(n);
    say(`Welcome to <b>${n}</b>! ${x.clue}.`); draw();
    (function step() { if (!box.isConnected || my !== glide) return; const t = Math.min(1, (performance.now() - t0) / 500), z = t * (2 - t); view = a.map((v, i) => v + (b[i] - v) * z); $("svg", box).setAttribute("viewBox", view.join(" ")); if (t < 1) return setTimeout(step, 16); draw(); })();
    if (n === to) {
      over = true; S.map.trips++; save(); const m = route.length - 1; chime(523, 659, 784);
      setTimeout(() => { if (!box.isConnected) return; finish("map", 0, 0, { text: `You reached ${to} in ${m} moves. ${m === best ? "That is the shortest way!" : `Can you find a way with only ${best} moves?`}`, html: `<p class="off"><b>Your journey</b><br>${route.join(" → ")}</p><div class="row"><button class="chip" id="mj">Another journey</button><button class="chip" id="mm2">See my map</button></div>` }); $("#mj").onclick = () => go("#/map/train"); $("#mm2").onclick = () => go("#/map"); }, 2400);
    }
  };
}

/* ---------- the firefly hunt ---------- */
function mapHunt() {
  leave(); const ids = choose("where", MEET, 8, 4), fresh = ids.filter(n => !S.where[n]), ks = ids.filter(n => S.where[n] || fresh.includes(n)).slice(0, Math.max(4, ids.length)), tidy = ks.filter(n => S.where[n] || fresh.indexOf(n) < 4);
  const back = () => $("#back").onclick = () => go("#/map"); if (!fresh.length) return mapHuntPlay(tidy);
  const meet = fresh.slice(0, 4), st = screen("Firefly hunt", MC); back(); st.classList.add("wide", "mfull");
  st.innerHTML = `<h2 class="ask">Look where these ${meet.length} are</h2><p class="sub">${meet.map(n => `<b>${MPIC[n]} ${n}</b>`).join(" &nbsp; ")}</p><div class="mbox big" id="mb"></div><button class="btn" id="rdy">Hide the names. I am ready</button>`;
  const box = $("#mb"), view = mapHuntView(meet), draw = () => { const s = drawMap(box, { view, fill: n => meet.includes(n) ? MCOL[SHAPES[n][3]] : "#3f6c93", stroke: () => "#12304a", name: n => meet.includes(n), pic: n => meet.includes(n) && !(mapPt(n)[2] < 14 && !PINS.includes(n)), pin: 8 }); }; draw(); mapResize(box, draw); $("#rdy").onclick = () => mapHuntPlay(tidy);
}
/* the little north-eastern states need a closer look */
const mapHuntView = l => l.every(n => MREG.ne[1].includes(n)) ? mapView(MREG.ne[1], 40) : MALL;
function mapHuntPlay(list) {
  leave(); const shared = x => ATLAS.india.all.filter(y => y.c === x.c).length > 1;
  const item = n => (st, q) => {
    const x = mapInfo(n), b = S.where[n]?.b || 0, view = mapHuntView([n]), kinds = b < 1 ? ["name"] : b < 2 || shared(x) || givesAway(x) ? ["clue"] : ["clue", "cap"], t = { name: `Where is ${n}?`, clue: `${x.clue}. Where is it?`, cap: `${x.c} is the capital of which place?` }[pick(kinds)];
    $("#back").onclick = () => go("#/map"); st.classList.add("wide", "mfull");
    st.innerHTML = `<h2 class="ask">${t}</h2><div class="row">${hear(t)}<span class="sub">Tap it on the map.</span></div><div class="mbox big" id="mb"></div>${view === MALL ? "" : `<div class="minset" id="ms" aria-hidden="true"></div>`}`;
    const box = $("#mb"), seen = new Set(); let tries = 0, won = false;
    const draw = () => { const s = drawMap(box, { view, fill: k => won && k === n ? "#ffe45c" : MCOL[SHAPES[k][3]], stroke: () => "#fff", name: k => seen.has(k), pic: k => won && k === n, pin: 7 }); if (tries > 1 || won) mapGlow(s, n); };
    draw(); mapResize(box, draw); if ($("#ms")) { drawMap($("#ms"), { sea: false, pin: 1, stroke: () => "none", fill: k => MREG.ne[1].includes(k) ? "#ffe45c" : "#8fb3cc" }); }
    box.onclick = e => {
      if (q.over) return; const k = mapTap($("svg", box), e, [n]); if (!k || seen.has(k)) return; if (!tries) mark("where", n, k === n); 
      if (k === n) { won = true; seen.add(n); draw(); return q.hit(`<b>${n}</b> ${tries ? "" : "is lit on your map. "}${tries ? "is right here." : ""} Its capital is ${x.c}.`); }
      tries++; seen.add(k); draw(); q.miss(`That is <b>${k}</b>. ${tries > 1 ? `Look for the glowing place.` : `Go ${mapWay(k, n)} from there.`}`);
    };
  };
  quiz("map", "Firefly hunt", MC, shuffle(list).map(item), { html: `<div class="mend" id="me"></div><div class="row"><button class="chip" onclick="go('#/map')">See my map</button></div><p class="off"><b>Try this with a grown-up</b><br>Close your eyes, touch a map of India, and say which state your finger is on.</p>` });
  /* the finished page shows her map as it is now */
  const mo = new MutationObserver(() => { const m = $("#me"); if (m && !m.firstChild) drawMap(m, { fill: k => mapLit(k) ? MCOL[SHAPES[k][3]] : "#3f6c93", stroke: () => "#12304a", pic: mapLit, pin: 4 }); }); mo.observe(app, { childList: true }); onLeave(() => mo.disconnect());
}
