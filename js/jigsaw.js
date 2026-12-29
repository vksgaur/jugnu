/* Jigsaw puzzles: pictures from pictures.js, or the family's own photos (kept only on this device) */
const CUTS = { 24: [6, 4], 36: [6, 6], 48: [8, 6], 60: [10, 6], 100: [10, 10] };
const JC = "#37506e";
const jigNow = id => S.jig.now[id], jigDone = id => S.jig.done[id] || 0;
const jigTitle = id => PICTURES[id] ? PICTURES[id][0] : "My photo";

/* ---------- photos, in the browser's own database ---------- */
const Photos = {
  db: null,
  open() { return this.db ||= new Promise((ok, no) => { const r = indexedDB.open("jugnu-photos", 1); r.onupgradeneeded = () => r.result.createObjectStore("p"); r.onsuccess = () => ok(r.result); r.onerror = () => { this.db = null; no(r.error); }; }); },
  async run(mode, f) { const d = await this.open(); return new Promise((ok, no) => { const t = d.transaction("p", mode), q = f(t.objectStore("p")); t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => no(t.error); }); },
  put(k, v) { return this.run("readwrite", s => s.put(v, k)); }, get(k) { return this.run("readonly", s => s.get(k)); }, del(k) { return this.run("readwrite", s => s.delete(k)); }
};
function loadImg(src) { return new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error("picture")); i.src = src; }); }
async function addPhoto(file) {
  const url = URL.createObjectURL(file);
  try {
    const im = await loadImg(url), W = im.naturalWidth, H = im.naturalHeight, tall = H > W, r = tall ? 3 / 4 : 4 / 3, w = Math.min(W, H * r), h = w / r, v = document.createElement("canvas");
    v.width = tall ? 1200 : 1600; v.height = tall ? 1600 : 1200; v.getContext("2d").drawImage(im, (W - w) / 2, (H - h) / (tall ? 3 : 2), w, h, 0, 0, v.width, v.height);
    const id = "p" + Date.now().toString(36); await Photos.put(id, v.toDataURL("image/jpeg", .86)); S.jig.photos.push(id); save(); return id;
  } finally { URL.revokeObjectURL(url); }
}
/* the picture as something drawable, `w` pixels on its long side */
async function jigImage(id, seed, w) { if (PICTURES[id]) return paint(id, seed, w); const d = await Photos.get(id); if (!d) throw new Error("gone"); return loadImg(d); }

/* ---------- choosing ---------- */
function jigsaw(id) {
  if (id) return PICTURES[id] || S.jig.photos.includes(id) ? jigSetup(id) : go("#/jigsaw");
  const st = screen("Jigsaws", JC), card = k => { const n = jigNow(k), d = jigDone(k); return `<button class="jcard" data-id="${k}"><span class="jpic" data-pic="${k}"></span><b>${jigTitle(k)}</b><small>${n ? `${n.lock.length} of ${n.n} pieces done` : d ? `Finished ${d} ${d === 1 ? "time" : "times"}` : "New"}</small></button>`; };
  st.classList.add("wide");
  st.innerHTML = `<p class="sub">When you finish a picture, it changes into a new one for next time.</p><div class="jgrid">${Object.keys(PICTURES).map(card).join("")}</div>
    <div class="ghead full"><h2>Our own photos</h2><label class="chip" for="jf">${I.plus}Add a photo</label><input type="file" accept="image/*" id="jf" class="sr"></div><p class="sub" id="jm" role="status">${S.jig.photos.length ? "" : "Turn a family photo into a puzzle. Photos stay on this device."}</p><div class="jgrid">${S.jig.photos.map(card).join("")}</div>`;
  $$(".jcard", st).forEach(b => b.onclick = () => go("#/jigsaw/" + b.dataset.id));
  $("#jf").onchange = async e => { const f = e.target.files[0]; if (!f) return; $("#jm").textContent = "Getting the photo ready…"; try { const k = await addPhoto(f); if (st.isConnected) go("#/jigsaw/" + k); } catch { if ($("#jm")) $("#jm").textContent = "That photo could not be opened. Try another one."; } };
  /* paint the small pictures one by one so the page opens at once */
  const todo = $$("[data-pic]", st); (async () => { for (const el of todo) { await new Promise(r => setTimeout(r)); if (!el.isConnected) return; const k = el.dataset.pic; try { el.append(await jigImage(k, jigNow(k)?.seed ?? jigDone(k), 440)); } catch { el.textContent = "Photo not found"; } } })();
}
function jigSetup(id) {
  const st = screen(jigTitle(id), JC), now = jigNow(id), big = Math.min(innerWidth, innerHeight) >= 700, sizes = Object.keys(CUTS).map(Number).filter(n => n < 100 || big); let n = sizes.includes(S.jig.size) ? S.jig.size : 36;
  $("#back").onclick = () => go("#/jigsaw"); st.classList.add("wide");
  st.innerHTML = `<div class="jbig" id="jb"></div>${now ? `<button class="btn" id="on">Carry on, ${now.lock.length} of ${now.n} done</button><p class="sub">Or start again with</p>` : `<p class="ask">How many pieces?</p>`}
    <div class="row" role="group" aria-label="Pieces">${sizes.map(k => `<button class="szb" data-n="${k}">${k}</button>`).join("")}</div><button class="btn ${now ? "plain" : ""}" id="st">${now ? "Start again" : "Start the puzzle"}</button>${PICTURES[id] ? "" : `<button class="chip" id="rm">Remove this photo</button>`}<p class="sub" id="jm" role="status"></p>`;
  const mark = () => $$(".szb", st).forEach(b => b.setAttribute("aria-pressed", +b.dataset.n === n)); mark();
  $$(".szb", st).forEach(b => b.onclick = () => { n = +b.dataset.n; S.jig.size = n; save(); mark(); });
  if (now) $("#on").onclick = () => jigPlay(id);
  $("#st").onclick = () => { S.jig.size = n; S.jig.now[id] = { n, seed: jigDone(id), cut: rnd(1e6), lock: [], groups: null }; save(); jigPlay(id); };
  if ($("#rm")) $("#rm").onclick = async e => { const b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Tap again to remove it"; return; } try { await Photos.del(id); } catch {} S.jig.photos = S.jig.photos.filter(x => x !== id); delete S.jig.now[id]; delete S.jig.done[id]; save(); go("#/jigsaw"); };
  jigImage(id, now?.seed ?? jigDone(id), 1200).then(v => $("#jb")?.append(v), () => { if ($("#jm")) $("#jm").textContent = "This photo is no longer on this device."; $("#st")?.remove(); $("#on")?.remove(); });
}

/* ---------- cutting ---------- */
/* one side of a piece, from (0,0) to (1,0), with a knob pointing up when s = 1 */
function jigSide(ax, ay, bx, by, s, shift, m) {
  const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, k = m / L, c = .5 + shift;
  const p = (t, o) => [ax + (bx - ax) * t + uy * o * s * m, ay + (by - ay) * t - ux * o * s * m], q = t => c + (t - .5) * k;
  return [[ax, ay], [p(c * .55, .0), p(q(.45), -.05), p(q(.42), .04)], [p(q(.4), .1), p(q(.34), .25), p(q(.5), .25)], [p(q(.66), .25), p(q(.6), .1), p(q(.58), .04)], [p(q(.55), -.05), p(1 - (1 - c) * .55, 0), [bx, by]]];
}
const jigRev = e => { const pts = [e[0], ...e.slice(1).flat()].reverse(), o = [pts[0]]; for (let i = 1; i < pts.length; i += 3) o.push(pts.slice(i, i + 3)); return o; };
function jigCut(cols, rows, w, h, seed) {
  const R = painter(null, seed), m = Math.min(w, h), H = [], V = [];
  for (let r = 0; r <= rows; r++) for (let c = 0; c < cols; c++) { const s = R.r() < .5 ? 1 : -1, d = R.a(-.05, .05); H[r * cols + c] = r % rows ? jigSide(c * w, r * h, c * w + w, r * h, s, d, m) : null; }
  for (let r = 0; r < rows; r++) for (let c = 0; c <= cols; c++) { const s = R.r() < .5 ? 1 : -1, d = R.a(-.05, .05); V[r * (cols + 1) + c] = c % cols ? jigSide(c * w, r * h, c * w, r * h + h, s, d, m) : null; }
  return (r, c, ox, oy) => {
    const p = new Path2D(), x = c * w, y = r * h, go = (e, X, Y) => { if (!e) return p.lineTo(X - ox, Y - oy); e.slice(1).forEach(([a, b, d]) => p.bezierCurveTo(a[0] - ox, a[1] - oy, b[0] - ox, b[1] - oy, d[0] - ox, d[1] - oy)); }, rev = e => e && jigRev(e);
    p.moveTo(x - ox, y - oy); go(H[r * cols + c], x + w, y); go(V[r * (cols + 1) + c + 1], x + w, y + h); go(rev(H[(r + 1) * cols + c]), x, y + h); go(rev(V[r * (cols + 1) + c]), x, y); p.closePath(); return p;
  };
}

/* ---------- playing ---------- */
async function jigPlay(id) {
  leave(); const J = jigNow(id); let img, dead = false; onLeave(() => dead = true);
  app.innerHTML = `<main class="jig" style="--c:${JC}"><header class="jbar"><button class="round" id="back" aria-label="Back to jigsaws">${I.back}</button><button class="jthumb" id="th" aria-label="Look at the whole picture"></button><span class="jcount" id="jc" role="status"></span><span class="jtools"><button class="chip" id="eg" aria-pressed="false">Edges first</button><button class="chip" id="gh" aria-pressed="false">Faint picture</button><button class="chip" id="ty">Tidy up</button></span></header><div class="jspace" id="sp"><div class="jboard" id="bd"></div></div><button class="jlook" id="lk" hidden aria-label="Close the picture"></button></main>`;
  $("#back").onclick = () => go("#/jigsaw"); scrollTo(0, 0);
  try { img = await jigImage(id, J.seed, 1600); } catch { return dead || go("#/jigsaw"); } if (dead) return;
  const tall = (img.naturalHeight || img.height) > (img.naturalWidth || img.width), [cols, rows] = tall ? [...CUTS[J.n]].reverse() : CUTS[J.n], N = cols * rows, iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
  const small = z => { const v = document.createElement("canvas"); v.width = tall ? z * .75 : z; v.height = tall ? z : z * .75; v.getContext("2d").drawImage(img, 0, 0, v.width, v.height); return v; };
  $("#th").append(small(480)); $("#lk").append(small(1600)); $("#lk").insertAdjacentHTML("beforeend", "<span>Tap to go back to your pieces</span>"); $("#th").onclick = () => $("#lk").hidden = false; $("#lk").onclick = () => $("#lk").hidden = true;

  const sp = $("#sp"), bd = $("#bd"), locked = new Set(J.lock), edge = i => { const r = Math.floor(i / cols), c = i % cols; return !r || !c || r === rows - 1 || c === cols - 1; }, hit = document.createElement("canvas").getContext("2d");
  let W, H, bw, bh, bx, by, w, h, pad, P = [], groups = [], drag = null, edges = false, top = N + 10, won = false;
  const place = i => { const p = P[i]; p.el.style.transform = `translate3d(${p.x - pad}px,${p.y - pad}px,0)`; };
  const hid = g => edges && !g.some(edge);
  const status = () => { $("#jc").textContent = `${locked.size} of ${N}`; };
  function store() { J.shape = +(W / H).toFixed(2); J.lock = [...locked]; J.groups = groups.map(g => [g, +(P[g[0]].x / W).toFixed(4), +(P[g[0]].y / H).toFixed(4)]); save(); }

  function layout() {
    W = sp.clientWidth; H = sp.clientHeight; const dpr = Math.min(2, devicePixelRatio || 1), r = iw / ih, wide = W > H;
    bw = Math.min(W * (wide ? .62 : .96), Math.sqrt(W * H * .37 * r)); bh = bw / r; const mh = H * (wide ? .84 : .6); if (bh > mh) { bh = mh; bw = bh * r; }
    w = bw / cols; h = bh / rows; pad = Math.ceil(Math.min(w, h) * .3); bx = wide ? 14 : (W - bw) / 2; by = 10;
    bd.style.cssText = `left:${bx}px;top:${by}px;width:${bw}px;height:${bh}px`; $$(".jp", sp).forEach(e => e.remove());
    const shape = jigCut(cols, rows, w, h, J.cut), sx = iw / bw, sy = ih / bh; P = [];
    for (let i = 0; i < N; i++) {
      const rr = Math.floor(i / cols), c = i % cols, el = document.createElement("canvas"), k = el.getContext("2d"), ox = c * w - pad, oy = rr * h - pad, cw = w + pad * 2, ch = h + pad * 2, path = shape(rr, c, ox, oy);
      el.className = "jp"; el.width = Math.ceil(cw * dpr); el.height = Math.ceil(ch * dpr); el.style.width = cw + "px"; el.style.height = ch + "px"; k.scale(dpr, dpr);
      k.save(); k.shadowColor = "#0008"; k.shadowBlur = 5 * dpr; k.shadowOffsetY = 2 * dpr; k.fillStyle = "#888"; k.fill(path); k.restore();
      k.save(); k.clip(path); const x0 = Math.max(0, ox), y0 = Math.max(0, oy), x1 = Math.min(bw, ox + cw), y1 = Math.min(bh, oy + ch); k.drawImage(img, x0 * sx, y0 * sy, (x1 - x0) * sx, (y1 - y0) * sy, x0 - ox, y0 - oy, x1 - x0, y1 - y0);
      k.lineWidth = 2.4; k.strokeStyle = "#ffffff70"; k.translate(1, 1); k.stroke(path); k.translate(-2, -2); k.strokeStyle = "#0000004d"; k.stroke(path); k.restore(); k.lineWidth = .8; k.strokeStyle = "#0006"; k.stroke(path);
      sp.append(el); P.push({ el, path, x: 0, y: 0, z: 0 });
    }
    locked.forEach(i => settle(i));
    if (J.groups) { groups = J.groups.map(g => [...g[0]]); J.groups.forEach(([g, fx, fy]) => { const a = g[0], X = Math.min(W - w * .5, Math.max(-w * .5, fx * W)), Y = Math.min(H - h * .5, Math.max(-h * .3, fy * H)); g.forEach(i => { P[i].x = X + (i % cols - a % cols) * w; P[i].y = Y + (Math.floor(i / cols) - Math.floor(a / cols)) * h; P[i].z = ++top; P[i].el.style.zIndex = P[i].z; place(i); }); }); if (Math.abs((J.shape || 0) - W / H) > .25) scatter(); }
    else { groups = [...Array(N).keys()].filter(i => !locked.has(i)).map(i => [i]); scatter(); }
    show(); status();
  }
  const settle = i => { const p = P[i]; p.x = bx + (i % cols) * w; p.y = by + Math.floor(i / cols) * h; p.z = 1; p.el.style.zIndex = 1; place(i); };
  const show = () => groups.forEach(g => g.forEach(i => P[i].el.classList.toggle("dim", hid(g))));
  /* put single loose pieces in the free space, spread as evenly as the space allows */
  function scatter() {
    const one = groups.filter(g => g.length === 1 && !hid(g)).map(g => g[0]), big = groups.filter(g => g.length > 1).flat(); let slots = [], t = 1.24;
    const free = (x, y) => (x + w * .9 < bx || x + w * .1 > bx + bw || y + h * .9 < by || y + h * .1 > by + bh) && !big.some(i => Math.abs(P[i].x - x) < w * .8 && Math.abs(P[i].y - y) < h * .8);
    for (; t > .3; t *= .95) { slots = []; const a = w * t, b = h * t, nx = Math.max(1, Math.floor((W - w - pad) / a)), ny = Math.max(1, Math.floor((H - h - pad) / b)); for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const x = pad / 2 + i * (W - w - pad) / nx, y = pad / 2 + j * (H - h - pad) / ny; if (free(x, y)) slots.push([x, y]); } if (slots.length >= one.length) break; }
    slots = shuffle(slots); shuffle(one).forEach((i, k) => { const [x, y] = slots[k % slots.length] || [W / 2, H - h]; P[i].x = x + (Math.random() - .5) * w * .08; P[i].y = y + (Math.random() - .5) * h * .08; P[i].z = ++top; P[i].el.style.zIndex = P[i].z; place(i); }); store();
  }
  const move = (g, dx, dy) => g.forEach(i => { P[i].x += dx; P[i].y += dy; place(i); });
  function lockIn(g) { g.forEach(i => { locked.add(i); settle(i); P[i].el.classList.add("snap"); }); groups = groups.filter(x => x !== g); if (edges && [...Array(N).keys()].every(i => !edge(i) || locked.has(i))) setEdges(false); }
  function drop(g) {
    const m = Math.min(w, h), ox = i => bx + (i % cols) * w - P[i].x, oy = i => by + Math.floor(i / cols) * h - P[i].y; let joined = false, again = true;
    if (Math.hypot(ox(g[0]), oy(g[0])) < m * .3) { lockIn(g); joined = true; } else while (again) {
      again = false;
      for (const o of groups) { if (o === g || hid(o)) continue; const near = g.some(i => o.some(j => { const dc = j % cols - i % cols, dr = Math.floor(j / cols) - Math.floor(i / cols); return Math.abs(dc) + Math.abs(dr) === 1 && Math.hypot(P[j].x - P[i].x - dc * w, P[j].y - P[i].y - dr * h) < m * .22; }));
        if (near) { move(g, ox(g[0]) - ox(o[0]), oy(g[0]) - oy(o[0])); g.push(...o); groups = groups.filter(x => x !== o); joined = again = true; g.forEach(i => P[i].el.classList.add("snap")); break; } }
    }
    if (joined && groups.includes(g) && Math.hypot(ox(g[0]), oy(g[0])) < m * .3) lockIn(g);
    if (joined) chime(523, 784); setTimeout(() => $$(".snap", sp).forEach(e => e.classList.remove("snap")), 260); store(); show(); status(); if (locked.size === N && !won) win();
  }
  function find(x, y) {
    let best = null, bz = -1, near = null, nd = Math.max(30, Math.min(w, h) * .6);
    for (const g of groups) { if (hid(g)) continue; for (const i of g) { const p = P[i], lx = x - p.x + pad, ly = y - p.y + pad; if (hit.isPointInPath(p.path, lx, ly)) { if (p.z > bz) { bz = p.z; best = g; } } else { const d = Math.hypot(x - p.x - w / 2, y - p.y - h / 2); if (d < nd) { nd = d; near = g; } } } } return best || near;
  }
  sp.addEventListener("touchstart", e => e.preventDefault(), { passive: false }); /* no page swipes while she drags */
  const pos = e => { const r = sp.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  sp.onpointerdown = e => { if (drag || won || e.button > 0) return; const [x, y] = pos(e), g = find(x, y); if (!g) return; e.preventDefault(); try { sp.setPointerCapture(e.pointerId); } catch {} drag = { id: e.pointerId, g, x, y }; g.forEach(i => { P[i].z = ++top; P[i].el.style.zIndex = P[i].z; P[i].el.classList.add("up"); }); };
  sp.onpointermove = e => { if (!drag || e.pointerId !== drag.id) return; let [x, y] = pos(e); x = Math.min(W - 8, Math.max(8, x)); y = Math.min(H - 8, Math.max(8, y)); move(drag.g, x - drag.x, y - drag.y); drag.x = x; drag.y = y; };
  const end = e => { if (!drag || e.pointerId !== drag.id) return; const g = drag.g; drag = null; g.forEach(i => P[i].el.classList.remove("up")); drop(g); }; sp.onpointerup = sp.onpointercancel = end;
  function setEdges(v) { edges = v; $("#eg").setAttribute("aria-pressed", v); show(); }
  $("#eg").onclick = () => setEdges(!edges); $("#ty").onclick = () => { if (!won && !drag) scatter(); };
  const ghost = () => { bd.classList.toggle("ghost", !!S.jig.ghost); $("#gh").setAttribute("aria-pressed", !!S.jig.ghost); }; bd.append(small(1200)); $("#gh").onclick = () => { S.jig.ghost = !S.jig.ghost; save(); ghost(); }; ghost();
  function win() {
    won = true; bd.classList.add("whole"); chime(523, 659, 784, 1047); delete S.jig.now[id]; S.jig.done[id] = jigDone(id) + 1; save();
    setTimeout(() => { if (dead) return; leave(); finish("jigsaw", 0, 0, { text: `You put all ${N} pieces together. ${PICTURES[id] ? "Next time, this picture will be different." : "Next time, it will be cut in a new way."}`, html: `<div class="jbig" id="jb"></div><button class="chip" id="mj">Another jigsaw</button>` }); $("#jb").append(small(1200)); $("#mj").onclick = () => go("#/jigsaw"); }, 2600);
  }
  let rz; const size = new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(function again() { if (dead || won) return; if (drag) return rz = setTimeout(again, 300); if (sp.clientWidth !== W || sp.clientHeight !== H) { store(); layout(); } }, 200); });
  layout(); size.observe(sp); onLeave(() => { size.disconnect(); clearTimeout(rz); });
}
