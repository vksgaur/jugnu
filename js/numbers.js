/* Number facts, number line, story sums, clock, shop */
const ADD = []; for (let s = 5; s <= 18; s++) for (let a = 9; a >= 2; a--) { const b = s - a; if (b >= 2 && b <= a) { ADD.push(`${a}+${b}`); ADD.push(`${s}-${b}`); } }
const tableKeys = ts => ts.flatMap(t => [2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `${t}x${n}`));
const dots = (n, cls = "") => `<span class="dots ${cls}">${"<i></i>".repeat(n)}</span>`;

function facts() {
  const st = screen("Number facts", "#1d5fa0");
  st.innerHTML = `<h2 class="ask">What shall we practise?</h2><div class="answers one"><button class="ans" id="as">Adding and taking away</button><button class="ans" id="tt">Times tables: ${S.tables.join(", ")}</button></div>`;
  $("#as").onclick = () => factQuiz(ADD, "Adding and taking away"); $("#tt").onclick = () => factQuiz(tableKeys(S.tables), "Times tables");
}
function factQuiz(pool, title) {
  leave(); const base = choose("facts", pool, 10, 4), again = base.filter(k => (S.facts[k]?.b || 0) < 2).slice(0, 4), ks = [...base.slice(0, 5), ...again, ...base.slice(5)].slice(0, 12);
  for (let i = 1; i < ks.length; i++) if (ks[i] === ks[i - 1]) { const j = (i + 2) % ks.length;[ks[i], ks[j]] = [ks[j], ks[i]]; }
  quiz("facts", title, "#1d5fa0", ks.map(k => (st, q) => {
    const f = factOf(k); st.innerHTML = `<h2 class="sum">${f.text}</h2><div id="np"></div>`;
    numpad($("#np"), q, f.ans, { onFirst: ok => mark("facts", k, ok), hint: n => f.help + (n > 1 ? `<br>So ${f.text} = <b>${f.ans}</b>. Type it in to help it stick.` : ""), yes: `${f.text} = ${f.ans}` });
  }));
}
function factOf(k) {
  const [, a, op, b] = k.match(/(\d+)(\D)(\d+)/), x = +a, y = +b;
  if (op === "+") { const n = 10 - x, swap = rnd(2); return { text: swap ? `${y} + ${x}` : `${x} + ${y}`, ans: x + y, help: x + y > 10 ? `Make ten. ${x} needs ${n} more to be 10. Take ${n} from the ${y}. Now you have 10 + ${y - n}.<br>${dots(x)}${dots(y, "b")}` : `Start at ${x} and count on ${y} more.<br>${dots(x)}${dots(y, "b")}` }; }
  if (op === "-") return { text: `${x} − ${y}`, ans: x - y, help: `Think of adding. ${y} + what makes ${x}?<br>${dots(y)}${dots(x - y, "b")}` };
  const grid = `<span class="arr" style="--n:${y}">${"<i></i>".repeat(x * y)}</span>`;
  if ((S.facts[k]?.b || 0) >= 3 && rnd(5) < 2) return { text: `${x * y} ÷ ${x}`, ans: y, help: `${x} times what makes ${x * y}?<br>${grid}` };
  const tip = { 2: `Double ${y}.`, 3: `Double ${y}, then add one more ${y}.`, 4: `Double ${y}, then double again.`, 5: `Count in fives. Or take half of 10 × ${y}.`, 6: `5 × ${y} is ${5 * y}. Add one more ${y}.`, 7: `5 × ${y} is ${5 * y} and 2 × ${y} is ${2 * y}. Add them.`, 8: `Double ${y}, double it, and double it again.`, 9: `10 × ${y} is ${10 * y}. Take away one ${y}.`, 10: `Count in tens.` }[x];
  return { text: rnd(2) ? `${x} × ${y}` : `${y} × ${x}`, ans: x * y, help: `${tip}<br>${grid}` };
}

function numline() {
  const good = S.log.filter(l => l.a === "line").slice(-2), big = good.length === 2 && good.every(l => l.right >= 5), max = big ? 1000 : 100;
  quiz("line", "Number line", "#1b7a5a", Array.from({ length: 6 }, (_, i) => (st, q) => {
    const n = Math.round((i + Math.random()) * max / 6) || 1, t = n;
    st.innerHTML = `<h2 class="ask">Where does <b class="numb">${t}</b> live?</h2><p class="sub">Slide the firefly along the line. Is it near the start, the middle or the end?</p>
      <div class="nl"><input type="range" id="rg" min="0" max="${max}" value="0" step="1" aria-label="Place on the number line" aria-valuetext="Somewhere on the line"><div class="ends"><span>0</span>${i < 2 ? `<span>${max / 2}</span>` : ""}<span>${max}</span></div><div class="truth" id="tr" hidden></div></div><button class="btn" id="ck">It lives here</button>`;
    $("#ck").onclick = () => {
      const v = +$("#rg").value, d = Math.abs(v - t) / max, tr = $("#tr");
      if (d <= .06) { $("#ck").hidden = true; $("#rg").disabled = true; tr.hidden = false; tr.style.setProperty("--p", t / max); tr.textContent = t; q.hit(d <= .015 ? "Wow, that is almost exact." : `You were at ${v}. That is very close.`); }
      else q.miss(`You are at ${v}. ${t} is ${t > v ? "bigger, so go to the right" : "smaller, so go to the left"}. ${max / 2} is in the middle.`);
    };
  }).sort(() => Math.random() - .5));
}

/* ---------- story sums ---------- */
const KIDS = ["Anya", "Kabir", "Zoya", "Dev", "Meera", "Noor", "Rohan", "Ira", "Tara", "Arjun"], THINGS = ["stickers", "marbles", "shells", "beads", "stamps", "crayons", "mangoes", "buttons"];
const bar = (parts, whole) => `<div class="bars">${whole !== undefined ? `<div class="whole">${whole}</div>` : ""}<div class="parts">${parts.map(([t, w, c]) => `<span style="flex:${w}" class="${c || ""}">${t}</span>`).join("")}</div></div>`;
const cmp = (n1, a, n2, b, q1, q2, diff) => `<div class="cmp"><b>${n1}</b><div><span style="width:${a / Math.max(a, b) * 100}%">${q1}</span></div><b>${n2}</b><div><span style="width:${b / Math.max(a, b) * 100}%">${q2}</span></div></div>${diff}`;
function sumMakers(big) {
  const m = big ? 90 : 40, r = (a, b) => a + rnd(b - a + 1);
  const two = () => shuffle(KIDS).slice(0, 2), th = () => pick(THINGS);
  return [
    () => { const [k] = two(), t = th(), a = r(12, m), b = r(6, m / 2); return { q: `${k} has ${a} ${t}. Then ${k} finds ${b} more. How many ${t} are there now?`, ans: a + b, pic: bar([[a, a], [b, b, "b"]], "?"), how: `Put the two parts together: ${a} + ${b}.` }; },
    () => { const [k] = two(), t = th(), a = r(20, m), b = r(5, a - 6); return { q: `${k} had ${a} ${t} and gave ${b} to a friend. How many ${t} are left?`, ans: a - b, pic: bar([[b, b], ["?", a - b, "b"]], a), how: `Start with the whole and take away a part: ${a} − ${b}.` }; },
    () => { const [k, j] = two(), t = th(), a = r(20, m), b = r(8, a - 5); return { q: `${k} has ${a} ${t}. ${j} has ${b} ${t}. How many more does ${k} have?`, ans: a - b, pic: cmp(k, a, j, b, a, b, ""), how: `How much longer is the top bar? ${a} − ${b}.` }; },
    () => { const [k] = two(), t = th(), a = r(6, m / 2), c = r(a + 6, m); return { q: `${k} has ${a} ${t} and wants ${c}. How many more does ${k} need?`, ans: c - a, pic: bar([[a, a], ["?", c - a, "b"]], c), how: `${a} and what makes ${c}? Work out ${c} − ${a}.` }; },
    () => { const [k] = two(), t = th(), g = pick([2, 3, 4, 5, 10]), n = r(3, big ? 9 : 6); return { q: `${k} fills ${g} boxes. Each box has ${n} ${t}. How many ${t} altogether?`, ans: g * n, pic: bar(Array.from({ length: g }, () => [n, 1]), "?"), how: `${g} equal groups of ${n}: ${g} × ${n}.` }; },
    () => { const t = th(), g = pick([2, 3, 4, 5]), n = r(3, big ? 9 : 6); return { q: `${g} friends share ${g * n} ${t} fairly. How many does each friend get?`, ans: n, pic: bar(Array.from({ length: g }, () => ["?", 1]), g * n), how: `Split ${g * n} into ${g} equal parts. ${g} times what makes ${g * n}?` }; },
    () => { const [k] = two(), t = th(), a = r(10, 25), b = r(5, 15), c = r(3, 9); return { q: `${k} has ${a} ${t}. ${k} gets ${b} more, then loses ${c}. How many ${t} now?`, ans: a + b - c, pic: bar([["?", a + b - c], [c, c, "b"]], `${a} + ${b}`), how: `Two steps. First ${a} + ${b} = ${a + b}. Then take away ${c}.` }; },
    () => { const [k, j] = two(), t = th(), a = r(8, 20), d = r(3, 9); return { q: `${k} has ${a} ${t}. ${j} has ${d} more than ${k}. How many do they have together?`, ans: 2 * a + d, pic: cmp(k, a, j, a + d, a, `${a} + ${d}`, ""), how: `Two steps. ${j} has ${a} + ${d} = ${a + d}. Now add ${k}’s ${a}.` }; }
  ];
}
function sums() {
  const l = S.log.filter(x => x.a === "sums").slice(-2), big = l.length === 2 && l.every(x => x.right / x.total >= .8), M = sumMakers(big);
  quiz("sums", "Story sums", "#9a4a12", [...shuffle(M.slice(0, 6)).slice(0, 4), ...shuffle(M.slice(6)).slice(0, 1)].map(f => (st, q) => {
    const x = f(); st.innerHTML = `<h2 class="ask left">${x.q}</h2><div class="row">${hear(spoken(x.q))}<button class="chip" id="pc">${I.sums}Show a picture</button></div><div id="pic"></div><div id="np"></div>`;
    const show = () => { $("#pic").innerHTML = x.pic; $("#pc").hidden = true; }; $("#pc").onclick = show;
    numpad($("#np"), q, x.ans, { hint: n => { show(); return n > 1 ? x.how + (n > 2 ? ` The answer is <b>${x.ans}</b>. Type it in.` : "") : "Look at the picture. Which part is missing?"; }, yes: x.how });
  }));
}

/* ---------- clock ---------- */
const hm = t => { t = (t % 720 + 720) % 720; return `${Math.floor(t / 60) || 12}:${String(t % 60).padStart(2, "0")}`; };
const say12 = t => { t = (t % 720 + 720) % 720; const h = Math.floor(t / 60) || 12, m = t % 60, n = h % 12 + 1; return m === 0 ? `${h} o’clock` : m === 30 ? `half past ${h}` : m === 15 ? `quarter past ${h}` : m === 45 ? `quarter to ${n}` : m < 30 ? `${m} minutes past ${h}` : `${60 - m} minutes to ${n}`; };
function face(t) {
  const num = Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * Math.PI / 6; return `<text x="${100 + 70 * Math.sin(a)}" y="${106 + -70 * Math.cos(a)}">${i + 1}</text>`; }).join(""), tick = Array.from({ length: 60 }, (_, i) => `<path d="M100 ${i % 5 ? 11 : 9}V${i % 5 ? 14 : 17}" transform="rotate(${i * 6} 100 100)"/>`).join("");
  return `<svg class="clock" id="cl" viewBox="0 0 200 200" role="img" aria-label="Clock face"><circle cx="100" cy="100" r="95" fill="#fff" stroke="#0a3a40" stroke-width="7"/><g stroke="#0a3a40" stroke-width="2">${tick}</g><g class="nums">${num}</g><path id="hh" d="M100 108V58" stroke="#c0392b" stroke-width="9" stroke-linecap="round" transform="rotate(${t / 2} 100 100)"/><path id="mh" d="M100 112V28" stroke="#1d5fa0" stroke-width="6" stroke-linecap="round" transform="rotate(${t * 6} 100 100)"/><circle cx="100" cy="100" r="6" fill="#0a3a40"/></svg>`;
}
function clock() {
  const n = S.log.filter(l => l.a === "clock").length, step = n < 2 ? 30 : n < 5 ? 15 : 5, time = () => 60 * (1 + rnd(12)) + step * rnd(60 / step);
  const read = (st, q) => { const t = time(), bad = new Set([hm(t + 60), hm(t - 60), hm(Math.floor(t / 5) % 12 * 60 + Math.floor(t / 60) % 12 * 5), hm(t + 30)]); bad.delete(hm(t)); st.innerHTML = `<h2 class="ask">What time is it?</h2>${face(t)}<div class="answers" id="an"></div>`; choices($("#an"), [hm(t), ...[...bad].slice(0, 3)], q, { hint: "The short red hand tells the hour. Which number has it passed? Then count in fives for the long blue hand.", yes: `It is ${say12(t)}.` }); };
  const set = (st, q) => {
    const t = time(); let v = 720;
    st.innerHTML = `<h2 class="ask">Make the clock say ${say12(t)}.</h2>${hear("Make the clock say " + say12(t))}${face(v)}<p class="sub">Drag the long blue hand around, or use the buttons.</p><div class="row">${[["−1 hour", -60], ["+1 hour", 60], ["−5 min", -5], ["+5 min", 5]].map(([l, d]) => `<button class="chip" data-d="${d}">${l}</button>`).join("")}</div><button class="btn" id="ck">Check</button>`;
    const draw = () => { $("#hh").setAttribute("transform", `rotate(${v / 2} 100 100)`); $("#mh").setAttribute("transform", `rotate(${v * 6} 100 100)`); };
    $$("[data-d]", st).forEach(b => b.onclick = () => { if (!q.over) { v += +b.dataset.d; draw(); } });
    const c = $("#cl"); c.classList.add("drag"); let on = false;
    const mv = e => { if (!on || q.over) return; const r = c.getBoundingClientRect(), a = Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY) * 180 / Math.PI, m = Math.round((a + 360) % 360 / 30) * 5 % 60; let d = m - ((v % 60) + 60) % 60; if (d > 30) d -= 60; if (d < -30) d += 60; if (d) { v += d; draw(); } };
    c.onpointerdown = e => { on = true; c.setPointerCapture(e.pointerId); mv(e); }; c.onpointermove = mv; c.onpointerup = c.onpointercancel = () => on = false;
    $("#ck").onclick = () => { if (hm(v) === hm(t)) { $("#ck").hidden = true; q.hit(`${say12(t)} is ${hm(t)}.`); } else q.miss(`Your clock says ${say12(v)}. ` + ((v % 60 + 60) % 60 === t % 60 ? "The minutes are right. Now fix the hour." : `The long hand should point to ${t % 60 / 5 || 12}.`)); };
  };
  const later = (st, q) => { const t = time(), [d, w] = pick([[60, "one hour"], [30, "half an hour"], [120, "two hours"]]); st.innerHTML = `<h2 class="ask">A film starts now. It lasts ${w}. When does it end?</h2>${face(t)}<div class="answers" id="an"></div>`; choices($("#an"), [hm(t + d), ...[hm(t), hm(t + d + 60), hm(t + d + 30)].filter(x => x !== hm(t + d))], q, { hint: `It is ${say12(t)} now. Move the hands forward ${w} in your head.`, yes: `It ends at ${say12(t + d)}.` }); };
  quiz("clock", "Clock", "#4a4a94", [read, read, set, set, read, set, later]);
}

/* ---------- shop ---------- */
const GOODS = [["Pencil", "✏️", 7], ["Banana", "🍌", 6], ["Balloon", "🎈", 12], ["Ice cream", "🍦", 35], ["Book", "📕", 85], ["Ball", "⚽", 64], ["Kite", "🪁", 48], ["Juice", "🧃", 25], ["Toy car", "🚗", 93], ["Crayons", "🖍️", 57], ["Cap", "🧢", 76], ["Biscuits", "🍪", 18]];
function shop() {
  const g = shuffle(GOODS), pay = ([n, e, c]) => (st, q) => {
    let tray = [];
    st.innerHTML = `<div class="good"><span class="emo" aria-hidden="true">${e}</span><h2>${n}: ₹${c}</h2></div><p class="sub">Tap money to pay the exact price. Tap it in the tray to take it back.</p><div class="tray" id="ty"></div><div class="purse">${[1, 2, 5, 10, 20, 50].map(m => `<button class="cash ${m < 10 ? "coin" : "n" + m}" data-m="${m}">₹${m}</button>`).join("")}</div><button class="btn" id="ck">Pay</button>`;
    const draw = () => { $("#ty").innerHTML = tray.length ? tray.map((m, i) => `<button class="cash ${m < 10 ? "coin" : "n" + m}" data-i="${i}">₹${m}</button>`).join("") : "Your tray is empty"; $$("#ty button").forEach(b => b.onclick = () => { if (!q.over) { tray.splice(+b.dataset.i, 1); draw(); } }); };
    draw(); $$(".purse button", st).forEach(b => b.onclick = () => { if (!q.over && tray.length < 14) { tray.push(+b.dataset.m); tray.sort((a, b) => b - a); draw(); } });
    $("#ck").onclick = () => { const s = tray.reduce((a, b) => a + b, 0); if (s === c) { $("#ck").hidden = true; q.hit(`${tray.join(" + ")} = ₹${c}`); } else q.miss(s ? `That makes ₹${s}. You need ₹${Math.abs(c - s)} ${s < c ? "more" : "less"}.` : "Put some money in the tray first."); };
  }, back = ([n, e, c]) => (st, q) => {
    const p = [10, 20, 50, 100].find(x => x > c);
    st.innerHTML = `<div class="good"><span class="emo" aria-hidden="true">${e}</span><h2>${n}: ₹${c}</h2></div><h2 class="ask">You give ₹${p}. How much comes back?</h2><div id="np"></div>`;
    numpad($("#np"), q, p - c, { unit: "₹", hint: k => { const t = Math.ceil(c / 10) * 10; return `Count up from ${c}. ` + (t > c && t < p ? `${c} to ${t} is ${t - c}. Then ${t} to ${p} is ${p - t}.` : `${c} and what makes ${p}?`) + (k > 1 ? ` That is <b>₹${p - c}</b>.` : ""); }, yes: `₹${c} + ₹${p - c} = ₹${p}` });
  };
  quiz("money", "Shop", "#a03a6a", [pay(g[0]), pay(g[1]), back(g[2]), pay(g[3]), back(g[4]), back(g[5])]);
}
