/* States of India and world capitals. Checked December 2026.
   Row: [place, capital, clue, note]. The clue must not name the place, because it is also a quiz question. */
const ATLAS = {
  india: { title: "States of India", color: "#b4531a", one: "state", groups: [
    ["North", [
      ["Himachal Pradesh", "Shimla", "Snowy mountains and apple orchards", "In winter, Dharamshala is the second capital."],
      ["Punjab", "Chandigarh", "The Golden Temple is here, in the city of Amritsar", "Punjab and Haryana share one capital."],
      ["Haryana", "Chandigarh", "Many champion wrestlers come from here", "Haryana and Punjab share one capital."],
      ["Uttarakhand", "Dehradun", "The river Ganga begins here, high in the mountains", "In summer, Gairsain is the second capital."],
      ["Uttar Pradesh", "Lucknow", "The Taj Mahal is here, in the city of Agra"],
      ["Rajasthan", "Jaipur", "Camels walk across the sandy Thar Desert", "Jaipur is called the Pink City."]]],
    ["Central", [
      ["Madhya Pradesh", "Bhopal", "It has more wild tigers than any other state"],
      ["Chhattisgarh", "Raipur", "Chitrakote, a very wide waterfall, is here"]]],
    ["East", [
      ["Bihar", "Patna", "The Buddha sat under a tree here, at Bodh Gaya"],
      ["Jharkhand", "Ranchi", "Green forests, with coal and iron under the ground"],
      ["Odisha", "Bhubaneswar", "The Sun Temple here is shaped like a giant chariot"],
      ["West Bengal", "Kolkata", "Famous for Durga Puja and the big Howrah Bridge"]]],
    ["West", [
      ["Gujarat", "Gandhinagar", "Wild lions live here, in the Gir forest"],
      ["Maharashtra", "Mumbai", "Many Hindi films are made here, beside the sea", "In winter, Nagpur is the second capital."],
      ["Goa", "Panaji", "The smallest state, with many sunny beaches"]]],
    ["South", [
      ["Tamil Nadu", "Chennai", "The tall, colourful Meenakshi Temple is here, in Madurai"],
      ["Keralam", "Thiruvananthapuram", "Houseboats float on calm backwaters between coconut trees", "Its name was Kerala until August 2026. Your school book may still say Kerala."],
      ["Karnataka", "Bengaluru", "The bright Mysuru Palace is here"],
      ["Andhra Pradesh", "Amaravati", "The Kuchipudi dance comes from here"],
      ["Telangana", "Hyderabad", "The Charminar, with its four towers, is here"]]],
    ["North-East", [
      ["Assam", "Dispur", "Tea gardens, and rhinos with one horn", "Dispur is a part of the big city of Guwahati."],
      ["Arunachal Pradesh", "Itanagar", "One of the first places in India to see the sun rise"],
      ["Manipur", "Imphal", "Loktak Lake has islands that float"],
      ["Meghalaya", "Shillong", "It rains a lot here, and people grow bridges from living roots"],
      ["Mizoram", "Aizawl", "Dancers step in and out of clapping bamboo sticks"],
      ["Nagaland", "Kohima", "The Hornbill Festival is held here every December"],
      ["Sikkim", "Gangtok", "Kangchenjunga, India’s highest mountain, stands here"],
      ["Tripura", "Agartala", "Neermahal, a palace in the middle of a lake, is here"]]],
    ["Union territories", [
      ["Delhi", "New Delhi", "India Gate and the Red Fort are here", "New Delhi is also the capital of the whole country."],
      ["Jammu and Kashmir", "Srinagar", "Little boats called shikaras float on Dal Lake", "Srinagar is the summer capital. Jammu is the winter capital."],
      ["Ladakh", "Leh", "A high, cold desert with bright blue lakes"],
      ["Chandigarh", "Chandigarh", "The Rock Garden here is made from broken, thrown-away things", "It is the capital of Punjab and of Haryana too."],
      ["Puducherry", "Puducherry", "A town by the sea with yellow French houses"],
      ["Lakshadweep", "Kavaratti", "Tiny coral islands in the Arabian Sea"],
      ["Andaman and Nicobar Islands", "Sri Vijaya Puram", "Far-away islands in the Bay of Bengal", "The capital was called Port Blair until 2024."],
      ["Dadra and Nagar Haveli and Daman and Diu", "Daman", "Small places near Gujarat, with old forts by the sea"]], "These eight places are looked after by the government of India. Some also choose their own local government."]
  ] },
  world: { title: "World capitals", color: "#1f6f8f", one: "country", groups: [
    ["Asia", [
      ["India", "New Delhi", "Our own country. The tiger is its national animal", "", "🇮🇳"],
      ["Nepal", "Kathmandu", "Climbers come here for Mount Everest", "", "🇳🇵"],
      ["Bhutan", "Thimphu", "It is called the Land of the Thunder Dragon", "", "🇧🇹"],
      ["Bangladesh", "Dhaka", "A green land of many big rivers, next to West Bengal", "", "🇧🇩"],
      ["Sri Lanka", "Sri Jayawardenepura Kotte", "An island shaped like a teardrop, just south of India", "Its biggest city is Colombo.", "🇱🇰"],
      ["Pakistan", "Islamabad", "Our neighbour to the west. The river Indus flows through it", "", "🇵🇰"],
      ["China", "Beijing", "The Great Wall and giant pandas are here", "", "🇨🇳"],
      ["Japan", "Tokyo", "Mount Fuji and very fast bullet trains are here", "", "🇯🇵"],
      ["Thailand", "Bangkok", "People sell fruit from boats at floating markets", "", "🇹🇭"],
      ["Indonesia", "Jakarta", "Thousands of islands, and the giant Komodo dragon lizard", "A new capital, called Nusantara, is being built.", "🇮🇩"],
      ["Singapore", "Singapore", "A tiny, busy country that is one big city", "", "🇸🇬"],
      ["United Arab Emirates", "Abu Dhabi", "The tallest building in the world, the Burj Khalifa, is here", "Its biggest city is Dubai.", "🇦🇪"],
      ["Saudi Arabia", "Riyadh", "Millions of people travel here to visit Mecca", "", "🇸🇦"]]],
    ["Europe", [
      ["United Kingdom", "London", "The big clock called Big Ben is here", "", "🇬🇧"],
      ["France", "Paris", "The Eiffel Tower is here", "", "🇫🇷"],
      ["Germany", "Berlin", "The Brothers Grimm collected fairy tales here", "", "🇩🇪"],
      ["Italy", "Rome", "Pizza comes from here, and the country is shaped like a boot", "", "🇮🇹"],
      ["Spain", "Madrid", "Dancers stamp their feet in flamenco", "", "🇪🇸"],
      ["Greece", "Athens", "The first Olympic Games were held here long ago", "", "🇬🇷"],
      ["Russia", "Moscow", "The biggest country in the world", "", "🇷🇺"]]],
    ["Africa", [
      ["Egypt", "Cairo", "The great pyramids and the river Nile are here", "", "🇪🇬"],
      ["Kenya", "Nairobi", "Lions, zebras and giraffes live in the Masai Mara", "", "🇰🇪"],
      ["South Africa", "Pretoria", "Penguins live on a beach here, near Cape Town", "It has three capitals: Pretoria, Cape Town and Bloemfontein.", "🇿🇦"]]],
    ["North America", [
      ["United States of America", "Washington, D.C.", "The Statue of Liberty is here", "Its biggest city is New York.", "🇺🇸"],
      ["Canada", "Ottawa", "It has a red maple leaf on its flag", "", "🇨🇦"],
      ["Mexico", "Mexico City", "Long ago, the Maya built stone pyramids here", "", "🇲🇽"]]],
    ["South America", [
      ["Brazil", "Brasília", "Most of the huge Amazon rainforest is here", "", "🇧🇷"],
      ["Argentina", "Buenos Aires", "The tango dance and the footballer Messi come from here", "", "🇦🇷"],
      ["Peru", "Lima", "Machu Picchu, an old stone city, sits high in its mountains", "", "🇵🇪"]]],
    ["Oceania", [
      ["Australia", "Canberra", "Kangaroos and koalas live here", "Many people guess Sydney, but that is only its biggest city.", "🇦🇺"],
      ["New Zealand", "Wellington", "The kiwi, a bird that cannot fly, lives here", "", "🇳🇿"]]]
  ] }
};
for (const k in ATLAS) ATLAS[k].all = ATLAS[k].groups.flatMap(([g, l]) => l.map(([p, c, clue, note = "", flag = ""]) => ({ p, c, clue, note, flag, g, id: k + ":" + p })));
/* If the place already contains its capital's name, asking would give the answer away. Those are for reading only. */
const givesAway = x => x.c.split(/[ ,]+/).some(w => w.length > 3 && x.p.includes(w));

function atlas(k) {
  const A = ATLAS[k], st = screen(A.title, A.color), quizable = A.all.filter(x => !givesAway(x)), knows = x => (S.places[x.id]?.b || 0) >= 2, n = quizable.filter(knows).length;
  st.innerHTML = `<h2 class="ask">${n ? `You know ${n} of ${quizable.length} capitals` : k === "india" ? "28 states, 8 union territories. Learn them a few at a time" : "Meet some famous countries, a few at a time"}</h2><button class="btn" id="go">Learn and play</button>
    ${A.groups.map(([g, l, about], i) => `<section class="mybook"><div class="ghead"><h2>${g}</h2><button class="chip" data-g="${i}" aria-label="Play ${g}">${I.play}Play these</button></div>${about ? `<p class="gab">${about}</p>` : ""}${A.all.filter(x => x.g === g).map(x => `<details><summary><span class="pl">${x.flag ? `<span class="emo" aria-hidden="true">${x.flag}</span>` : ""}<span>${x.p}<small>${x.c}</small></span>${knows(x) ? `<em>I know it</em>` : ""}</span></summary><div class="wd"><p>${x.clue}.</p>${x.note ? `<p class="from">${x.note}</p>` : ""}<div class="row">${hear(`${x.c} is the capital of ${x.p}.`)}</div></div></details>`).join("")}</section>`).join("")}`;
  $("#go").onclick = () => atlasMeet(k, quizable); $$("[data-g]", st).forEach(b => b.onclick = () => atlasMeet(k, quizable.filter(x => x.g === A.groups[b.dataset.g][0])));
}
/* First show up to four new places, then ask about them mixed with older ones */
function atlasMeet(k, pool) {
  leave(); const A = ATLAS[k], ids = choose("places", pool.map(x => x.id), 8, 4), by = id => pool.find(x => x.id === id);
  const fresh = ids.filter(id => !S.places[id]).slice(0, 4), ks = ids.filter(id => S.places[id] || fresh.includes(id));
  const start = () => atlasQuiz(k, ks.map(by)); if (!fresh.length) return start();
  const st = screen(A.title, A.color);
  st.innerHTML = `<h2 class="ask">Meet ${fresh.length === 1 ? "a new one" : fresh.length + " new ones"}</h2><p class="sub">Read each one out loud. Then see what you remember.</p><div class="meet">${fresh.map(by).map(x => `<div class="mcard">${x.flag ? `<span class="emo" aria-hidden="true">${x.flag}</span>` : ""}<h3>${x.p}</h3><p class="capi">Capital: <b>${x.c}</b></p><p>${x.clue}.</p>${x.note ? `<p class="nt">${x.note}</p>` : ""}${hear(`${x.c} is the capital of ${x.p}.`)}</div>`).join("")}</div><button class="btn" id="rdy">I am ready</button>`;
  $("#rdy").onclick = start;
}
function atlasQuiz(k, list) {
  leave(); const A = ATLAS[k], shared = x => A.all.filter(y => y.c === x.c).length > 1;
  const others = (x, f) => { const l = [...shuffle(A.all.filter(y => y.g === x.g)), ...shuffle(A.all.filter(y => y.g !== x.g))].filter(y => y.c !== x.c); return [...new Set(l.map(f))].filter(v => v !== f(x)).slice(0, 3); };
  const ask = (x, type) => (st, q) => {
    const fl = x.flag && type !== "clue" ? `<span class="emo bigf" aria-hidden="true">${x.flag}</span>` : "", cb = ok => mark("places", x.id, ok), yes = `<b>${x.c}</b> is the capital of <b>${x.p}</b>.${x.note ? " " + x.note : ""}`, group = x.g === "Union territories" ? "union territory" : A.one;
    if (type === "cap") { st.innerHTML = `${fl}<h2 class="ask">What is the capital of ${x.p}?</h2>${hear(`What is the capital of ${x.p}?`)}<div class="answers" id="an"></div>`; choices($("#an"), [x.c, ...others(x, y => y.c)], q, { onFirst: cb, yes, hint: `Not that one. It starts with <b>${x.c[0]}</b>.` }); }
    else { const t = type === "rev" ? `${x.c} is the capital of which ${group}?` : `${x.clue}. Which ${group} is it?`; st.innerHTML = `<h2 class="ask">${t}</h2>${hear(t)}<div class="answers" id="an"></div>`; choices($("#an"), [x.p, ...others(x, y => y.p)], q, { onFirst: cb, yes, hint: type === "rev" ? `Here is a clue. ${x.clue}.` : `Its capital is ${x.c}.` }); }
  };
  const known = x => (S.places[x.id]?.b || 0) >= 2, back = x => shared(x) ? "clue" : "rev";
  const items = [...shuffle(list).map(x => ask(x, known(x) ? pick(["cap", back(x), "clue"]) : "cap")), ...shuffle(list.filter(x => !known(x))).map(x => ask(x, back(x)))];
  quiz(k, A.title, A.color, items, { html: `<p class="off"><b>Find them on a real map</b><br>Look for ${shuffle(list).slice(0, 2).map(x => x.p).join(" and ")} on a map or globe. Who are the neighbours?</p>` });
}
