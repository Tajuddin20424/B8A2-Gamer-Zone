// ================= Gamer =================
// Notun game add korte: GAMES array-te ekta object jog korun.
const GAMES = [
  { id: "vortex", name: "Vortex", cat: "Action", rating: 4.8, plays: 2400000, image: "images/games/vortex.jpg", badge: "Hot" },
  { id: "blade", name: "Blade of Embers", cat: "Role Playing", rating: 4.9, plays: 1850000, image: "images/games/blade-of-embers.jpg", badge: "Hot" },
  { id: "frontier", name: "Frontier Rider", cat: "Adventure", rating: 4.7, plays: 1320000, image: "images/games/frontier-rider.jpg" },
  { id: "dragon", name: "Dragon Siege", cat: "Strategy", rating: 4.6, plays: 980000, image: "images/games/dragon-siege.jpg" },
  { id: "mayhem", name: "Mayhem Heroes", cat: "Role Playing", rating: 4.5, plays: 1120000, image: "images/games/mayhem-heroes.jpg" },
  { id: "guardians", name: "Mini Guardians", cat: "Arcade", rating: 4.7, plays: 760000, image: "images/games/mini-guardians.jpg", badge: "New" },
  { id: "dance", name: "Dance Star", cat: "Music", rating: 4.4, plays: 640000, image: "images/games/dance-star.jpg", badge: "New" },
  { id: "lily", name: "Lily & Whiskers", cat: "Puzzle", rating: 4.6, plays: 870000, image: "images/games/lily-and-whiskers.jpg" },
];

const CATEGORIES = [
  { name: "Action", icon: "fa-crosshairs", color: "#ff2e88", total: 214 },
  { name: "Adventure", icon: "fa-compass", color: "#f59e0b", total: 168 },
  { name: "Arcade", icon: "fa-ghost", color: "#22d3ee", total: 190 },
  { name: "Educational", icon: "fa-graduation-cap", color: "#4ade80", total: 72 },
  { name: "Word", icon: "fa-spell-check", color: "#a78bfa", total: 54 },
  { name: "Role Playing", icon: "fa-hat-wizard", color: "#f472b6", total: 96 },
  { name: "Music", icon: "fa-music", color: "#fb7185", total: 48 },
  { name: "Puzzle", icon: "fa-puzzle-piece", color: "#38bdf8", total: 132 },
  { name: "Strategy", icon: "fa-chess-knight", color: "#facc15", total: 88 },
  { name: "Sports", icon: "fa-basketball", color: "#fb923c", total: 110 },
];

const JOBS = [
  { title: "Multimedia Artist", city: "Lisbon", country: "Portugal", type: "Full-time" },
  { title: "Data Engineer", city: "Lisbon", country: "Portugal", type: "Full-time" },
  { title: "Android Engineer", city: "Zoetermeer", country: "Netherlands", type: "Full-time" },
  { title: "Server Developer", city: "Lisbon", country: "Portugal", type: "Hybrid" },
  { title: "Group Financial Accountant", city: "London", country: "United Kingdom", type: "Full-time" },
  { title: "Senior User Acquisition Specialist", city: "Lisbon", country: "Portugal", type: "Remote" },
];

const TIPS = [
  "Tip: heart a game to save it to your favourites.",
  "Tip: use the search bar to find a game by name.",
  "Tip: Gamer works on phones and tablets too.",
  "Tip: click a category to see only those games.",
];

const $ = (s) => document.querySelector(s);
const FAV_KEY = "gamer-favourites";
let favs = new Set((() => { try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch { return []; } })());
let state = { cat: "All", q: "", sort: "popular" };
let jobFilter = "All";
const fmtPlays = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1) + "M" : Math.round(n / 1e3) + "K");
const saveFavs = () => { try { localStorage.setItem(FAV_KEY, JSON.stringify([...favs])); } catch {} };

// ---------- Library ----------
function renderChips() {
  const cats = ["All", "Favourites", ...new Set(GAMES.map((g) => g.cat))];
  $("#chips").innerHTML = cats.map((c) => {
    const icon = c === "Favourites" ? '<i class="fa-solid fa-heart"></i>' : "";
    return `<button class="chip${state.cat === c ? " active" : ""}" data-cat="${c}">${icon}${c}${c === "Favourites" && favs.size ? ` (${favs.size})` : ""}</button>`;
  }).join("");
}

function visibleGames() {
  let list = GAMES.filter((g) =>
    (state.cat === "All" || (state.cat === "Favourites" ? favs.has(g.id) : g.cat === state.cat)) &&
    g.name.toLowerCase().includes(state.q));
  const by = { popular: (a, b) => b.plays - a.plays, rating: (a, b) => b.rating - a.rating, name: (a, b) => a.name.localeCompare(b.name) };
  return list.sort(by[state.sort]);
}

function renderGames() {
  const list = visibleGames();
  $("#empty").hidden = list.length > 0;
  $("#gameGrid").innerHTML = list.map((g, i) => `
    <article class="game" style="animation-delay:${i * 60}ms">
      <div class="game-cover"><img src="${g.image}" alt="${g.name} cover"></div>
      ${g.badge ? `<span class="badge${g.badge === "Hot" ? " hot" : ""}">${g.badge === "Hot" ? '<i class="fa-solid fa-fire"></i> ' : ""}${g.badge}</span>` : ""}
      <button class="heart${favs.has(g.id) ? " on" : ""}" data-fav="${g.id}" aria-label="Favourite ${g.name}"><i class="fa-${favs.has(g.id) ? "solid" : "regular"} fa-heart"></i></button>
      <button class="game-play" data-play="${g.id}" aria-label="Play ${g.name}"><span><i class="fa-solid fa-play"></i></span></button>
      <div class="game-info">
        <h3>${g.name}</h3>
        <div class="game-meta"><span>${g.cat}</span><span><i class="fa-solid fa-star star"></i> ${g.rating}<span class="plays"> · ${fmtPlays(g.plays)} plays</span></span></div>
      </div>
    </article>`).join("");
  $("#favCount").textContent = favs.size || "";
}

function setCat(cat, scroll) {
  state.cat = GAMES.some((g) => g.cat === cat) || cat === "All" || cat === "Favourites" ? cat : "All";
  renderChips(); renderGames();
  if (scroll) $("#games").scrollIntoView({ behavior: "smooth" });
  if (cat !== state.cat) toast(`${cat} games are coming soon – showing all games`);
}

// ---------- Categories ----------
function renderCats() {
  $("#catGrid").innerHTML = CATEGORIES.map((c) => `
    <button class="cat reveal" style="--c:${c.color}" data-gocat="${c.name}">
      <i class="fa-solid ${c.icon}"></i><b>${c.name}</b><span>${c.total} games</span>
    </button>`).join("");
}

// ---------- Careers ----------
function renderJobs() {
  const places = ["All", ...new Set(JOBS.map((j) => j.country))];
  $("#jobChips").innerHTML = places.map((p) =>
    `<button class="chip${jobFilter === p ? " active" : ""}" data-job="${p}">${p}</button>`).join("");
  $("#jobList").innerHTML = JOBS.filter((j) => jobFilter === "All" || j.country === jobFilter).map((j, i) => `
    <li class="job" style="animation-delay:${i * 50}ms">
      <div><b>${j.title}</b><small><i class="fa-solid fa-location-dot"></i>${j.city}, ${j.country} · ${j.type}</small></div>
      <a href="mailto:mttajuddin01@gmail.com?subject=${encodeURIComponent("Application: " + j.title)}">Apply</a>
    </li>`).join("");
}

// ---------- Play modal (simulated loading) ----------
let loadTimer;
function openPlay(id) {
  const g = GAMES.find((x) => x.id === id);
  let pct = 0;
  $("#playBox").innerHTML = `
    <button class="close-x" data-close aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
    <div class="screen"><img src="${g.image}" alt="">
      <div class="screen-ui" id="screenUi">
        <div><h3>Loading ${g.name}</h3><p>Preparing your game in the browser…</p>
          <div class="bar"><div id="barFill"></div></div><div class="pct" id="pct">0%</div>
          <div class="tip">${TIPS[Math.floor(Math.random() * TIPS.length)]}</div></div>
      </div>
    </div>
    <div class="modal-foot">
      <div><b>${g.name}</b><small>${g.cat} · <i class="fa-solid fa-star" style="color:#fbbf24"></i> ${g.rating} · ${fmtPlays(g.plays)} plays</small></div>
      <button class="btn btn-ghost" data-fav="${g.id}"><i class="fa-${favs.has(g.id) ? "solid" : "regular"} fa-heart" style="color:var(--pink)"></i> ${favs.has(g.id) ? "Saved" : "Add to favourites"}</button>
    </div>`;
  $("#playModal").classList.add("open");
  document.body.style.overflow = "hidden";
  clearInterval(loadTimer);
  loadTimer = setInterval(() => {
    pct = Math.min(100, pct + Math.ceil(Math.random() * 9));
    $("#barFill").style.width = pct + "%";
    $("#pct").textContent = pct + "%";
    if (pct === 100) {
      clearInterval(loadTimer);
      $("#screenUi").innerHTML = `<div class="ready"><i class="fa-solid fa-circle-check"></i><h3>Ready to play!</h3>
        <p>This is a portfolio demo, so the game itself isn't included.</p>
        <button class="btn btn-primary" data-close><i class="fa-solid fa-arrow-left"></i> Back to games</button></div>`;
    }
  }, 120);
}
function closePlay() {
  clearInterval(loadTimer);
  $("#playModal").classList.remove("open");
  document.body.style.overflow = "";
}

// ---------- Toast ----------
let tTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(tTimer);
  tTimer = setTimeout(() => t.classList.remove("show"), 2300);
}

// ---------- Events ----------
document.addEventListener("click", (e) => {
  const el = e.target.closest("button, a");
  if (!el) return;
  const d = el.dataset;
  if (d.cat) setCat(d.cat);
  else if (d.gocat) setCat(d.gocat, true);
  else if (d.fav) {
    const g = GAMES.find((x) => x.id === d.fav);
    favs.has(d.fav) ? favs.delete(d.fav) : favs.add(d.fav);
    saveFavs(); renderChips(); renderGames();
    toast(favs.has(d.fav) ? `❤ ${g.name} added to favourites` : `${g.name} removed from favourites`);
    if (el.closest("#playBox")) el.innerHTML = `<i class="fa-${favs.has(d.fav) ? "solid" : "regular"} fa-heart" style="color:var(--pink)"></i> ${favs.has(d.fav) ? "Saved" : "Add to favourites"}`;
  }
  else if (d.play) openPlay(d.play);
  else if ("close" in d) closePlay();
  else if (d.job) { jobFilter = d.job; renderJobs(); }
  else if (el.id === "favNav") {
    setCat("Favourites", true);
    if (!favs.size) toast("No favourites yet – tap ♡ on a game");
  }
  else if (el.id === "menuBtn") $("#navLinks").classList.toggle("open");
  if (el.closest("#navLinks")) $("#navLinks").classList.remove("open");
});
$("#search").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); renderGames(); });
$("#sort").addEventListener("change", (e) => { state.sort = e.target.value; renderGames(); });
$("#playModal").addEventListener("click", (e) => e.target.id === "playModal" && closePlay());
document.addEventListener("keydown", (e) => e.key === "Escape" && closePlay());

// ---------- Newsletter ----------
$("#newsletter").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.currentTarget, msg = $("#formMsg"), email = $("#email").value.trim();
  f.classList.remove("error");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    void f.offsetWidth; f.classList.add("error");
    msg.className = "form-msg err";
    msg.textContent = email ? "Please enter a valid email address." : "Email is required.";
    return;
  }
  msg.className = "form-msg ok";
  msg.innerHTML = '<i class="fa-solid fa-circle-check"></i> Subscribed! New games are on the way.';
  f.reset();
});

// ---------- Navbar ----------
const links = [...document.querySelectorAll("#navLinks a")];
const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
function onScroll() {
  $("#nav").classList.toggle("scrolled", scrollY > 10);
  let cur = "home";
  sections.forEach((s) => { if (s && s.getBoundingClientRect().top <= 140) cur = s.id; });
  links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${cur}`));
}
addEventListener("scroll", onScroll, { passive: true });

// ---------- Count-up + reveal ----------
function countUp(el) {
  const end = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / 1500);
    el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))).toLocaleString("en-US") + suf;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ---------- Init ----------
renderChips();
renderGames();
renderCats();
renderJobs();
onScroll();
const io = "IntersectionObserver" in window
  ? new IntersectionObserver((en) => en.forEach((x) => {
      if (!x.isIntersecting) return;
      x.target.classList.add("visible");
      if (x.target.dataset.count) countUp(x.target);
      io.unobserve(x.target);
    }), { threshold: 0.12 })
  : null;
document.querySelectorAll(".reveal, [data-count]").forEach((el) => {
  if (io) io.observe(el);
  else { el.classList.add("visible"); if (el.dataset.count) el.textContent = (+el.dataset.count).toLocaleString("en-US") + (el.dataset.suffix || ""); }
});
