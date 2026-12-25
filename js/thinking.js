/* Firefly code, picture sudoku, wonder */
const DIR = [[0, 1], [1, 0], [0, -1], [-1, 0]];
function codeRun(map, cmds) { /* returns every step, for the animation and for checking levels */
  const R = map.length, C = map[0].length; let r, c, d = 0, stars = map.join("").split("*").length - 1; const got = new Set();
  map.forEach((w, i) => { if (w.includes("S")) { r = i; c = w.indexOf("S"); } });
  const path = [{ r, c, d }]; let why = "";
  for (let i = 0; i < cmds.length; i++) {
    if (cmds[i] === "L") d--; else if (cmds[i] === "R") d++; else { const [y, x] = DIR[(d % 4 + 4) % 4], a = r + y, b = c + x; if (a < 0 || b < 0 || a >= R || b >= C || map[a][b] === "#") { why = "bump"; path.push({ r, c, d, i, bump: 1 }); break; } r = a; c = b; if (map[r][c] === "*") got.add(r + "," + c); }
    path.push({ r, c, d, i });
  }
  const home = map[r][c] === "G"; if (!why) why = home && got.size === stars ? "win" : home ? "flower" : "short";
  return { path, why };
}
function code() {
  const start = Math.min(S.code, CODE.length - 1), lv = [start, start + 1, start + 2].filter(x => x < CODE.length);
  if (lv.length < 3) lv.unshift(...shuffle([...Array(lv[0]).keys()]).slice(0, 3 - lv.length));
  quiz("code", "Firefly code", "#38407f", lv.map(n => (st, q) => {
    const map = CODE[n], C = map[0].length; let cmds = [], busy = false;
    st.innerHTML = `<h2 class="ask">Write the steps to bring the firefly home${map.join("").includes("*") ? ". Visit the flower on the way" : ""}.</h2><div class="gridc" id="gr" style="--n:${C};--m:${map.length}">${map.join("").split("").map(x => `<i class="${{ "#": "wall", G: "goal", "*": "flow" }[x] || ""}">${x === "G" ? "🏡" : x === "*" ? "🌼" : x === "#" ? "🌳" : ""}</i>`).join("")}<b class="bug" id="bug">${firefly()}<u></u></b></div>
      <div class="prog" id="pg"></div><div class="row"><button class="chip" data-c="F">Forward</button><button class="chip" data-c="L">Turn left</button><button class="chip" data-c="R">Turn right</button></div><div class="row"><button class="btn plain" id="un">Undo</button><button class="btn" id="run">Run my code</button></div>`;
    const at = p => { const b = $("#bug"); b.style.setProperty("--x", p.c); b.style.setProperty("--y", p.r); $("u", b).style.transform = `rotate(${p.d * 90}deg)`; };
    const draw = () => $("#pg").innerHTML = cmds.length ? cmds.map((c, i) => `<span data-i="${i}">${{ F: "Forward", L: "Left", R: "Right" }[c]}</span>`).join("") : "Your steps go here";
    at(codeRun(map, []).path[0]); draw();
    $$("[data-c]", st).forEach(b => b.onclick = () => { if (!busy && !q.over && cmds.length < 40) { cmds.push(b.dataset.c); draw(); } });
    $("#un").onclick = () => { if (!busy && !q.over) { cmds.pop(); draw(); } };
    $("#run").onclick = async () => {
      if (busy || q.over) return; if (!cmds.length) return q.miss("Add some steps first. The arrow shows which way the firefly is looking."); busy = true;
      const { path, why } = codeRun(map, cmds);
      for (const p of path) { if (!st.isConnected || !$("#bug")) return; at(p); $$("#pg span").forEach(s => s.classList.toggle("on", +s.dataset.i === p.i)); if (p.bump) $(`#pg span[data-i="${p.i}"]`).classList.add("bad"); await new Promise(r => setTimeout(r, 420)); }
      if (!$("#bug")) return; busy = false;
      if (why === "win") { S.code = Math.max(S.code, Math.min(n + 1, CODE.length)); save(); q.hit(`Your code had ${cmds.length} steps.`); }
      else { q.miss({ bump: "Bump! Look at the red step. What should the firefly do there instead?", flower: "Home, but the firefly missed the flower.", short: "The code stopped before home. Which step comes next?" }[why] + " Fixing code is called debugging."); at(path[0]); }
    };
  }));
}

function sudokuMake(holes) {
  const base = [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2], [3, 2, 1, 0]], m = shuffle([0, 1, 2, 3]), ro = [...shuffle([0, 1]), ...shuffle([2, 3])];
  const sol = ro.flatMap(r => base[r].map(x => m[x])), g = [...sol];
  const can = (g, i, v) => g.every((x, j) => x !== v || j === i || !((i >> 2) === (j >> 2) || i % 4 === j % 4 || ((i >> 3) === (j >> 3) && (i % 4 >> 1) === (j % 4 >> 1))));
  const count = g => { const i = g.indexOf(null); if (i < 0) return 1; let n = 0; for (let v = 0; v < 4 && n < 2; v++) if (can(g, i, v)) { g[i] = v; n += count(g); g[i] = null; } return n; };
  for (const i of shuffle([...sol.keys()])) { if (!holes) break; g[i] = null; if (count([...g]) !== 1) g[i] = sol[i]; else holes--; }
  return { sol, g };
}
function sudoku() {
  const n = S.log.filter(l => l.a === "sudoku").length, sets = [["🍎", "🍌", "🍇", "🥕"], ["🐘", "🦚", "🐢", "🦋"], ["🚗", "⛵", "🚀", "🚲"]];
  quiz("sudoku", "Picture sudoku", "#2c6e63", [6, 7, 8].map((h, k) => (st, q) => {
    const { sol, g } = sudokuMake(Math.min(11, h + Math.min(3, n))), given = g.map(x => x !== null), pics = sets[(k + n) % 3]; let sel = g.indexOf(null);
    st.innerHTML = `<h2 class="ask">Every row, every column and every small box needs all four pictures.</h2><div class="sudo" id="su"></div><div class="row" id="pk">${pics.map((p, i) => `<button class="picb" data-p="${i}">${p}</button>`).join("")}</div>`;
    const draw = bad => { $("#su").innerHTML = g.map((x, i) => `<button data-i="${i}" ${given[i] ? "disabled" : ""} class="${i === sel ? "sel" : ""} ${bad?.includes(i) ? "bad" : ""}" aria-label="Row ${(i >> 2) + 1}, column ${i % 4 + 1}, ${x === null ? "empty" : pics[x]}">${x === null ? "" : pics[x]}</button>`).join(""); $$("#su button").forEach(b => b.onclick = () => { if (!q.over) { sel = +b.dataset.i; draw(); } }); };
    draw();
    $$("#pk button").forEach(b => b.onclick = () => {
      if (q.over) return; g[sel] = +b.dataset.p; const nx = g.indexOf(null); if (nx >= 0) { sel = nx; chime(440); return draw(); }
      const bad = g.flatMap((x, i) => x !== sol[i] ? [i] : []); sel = bad[0] ?? -1; draw(bad); if (bad.length) q.miss("Some boxes have a repeat. They are marked. Tap one and choose again."); else q.hit("All four pictures, everywhere.");
    });
  }));
}

function wonder() {
  const n = S.wonder, items = [0, 1].map(k => WONDER[(n + k) % WONDER.length]);
  quiz("wonder", "Wonder", "#8a5a00", items.map(([t, a, why, tryit]) => (st, q) => {
    st.innerHTML = `<p class="sub">What do you think?</p><h2 class="ask">${t}</h2>${hear(t)}<div class="answers one" id="an"></div><div id="more"></div>`;
    choices($("#an"), a, { get over() { return q.over; }, miss: q.miss, hit: () => { $("#more").innerHTML = `<div class="tell"><p>${why}</p>${hear(why)}</div><p class="talk"><b>Try it</b><br>${tryit}</p>`; q.hit("Now read why, and try it at home."); } }, { hint: "Good guess, but no. What else could it be?" });
  }), { get text() { S.wonder = n + 2; save(); return "Pick one of the two things to try with a grown-up."; }, html: `<ul class="tryl">${items.map(x => `<li>${x[3]}</li>`).join("")}</ul>` });
}
