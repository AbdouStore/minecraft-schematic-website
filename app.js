const SCHEMATICS = [
  {
    id: "quartz-stash",
    name: "Quartz Stash",
    category: "Stashes",
    description: "",
    image: "quartz-stash.png",
    download: "quartz-stash.litematic"
  },
  {
    id: "insane-1000-furnace-glass-farm",
    name: "Insane 1000 Furnace Glass Farm",
    category: "Farms",
    description: "Best glass farm for Donut SMP. Note: Don't forget to add the hopper minecarts!",
    image: "1000furnacefarm.png",
    download: "insane_1000_furnace_glass_farm_(made by AbdouStore).litematic"
  },
  {
    id: "copper-base",
    name: "Copper Base",
    category: "Bases",
    description: "Cool copper base with regear",
    image: "coper base.png",
    download: "copperbase.litematic"
  },
  {
    id: "simple-super-smelter",
    name: "Simple and Easy Super Smelter",
    category: "Farms",
    description: "Simple and easy super smelter has 50 furnaces and cheap to build.",
    image: "simple super smelter.png",
    download: "simplesupersmelter.litematic"
  },
  {
    id: "beginner-bamboo-farm",
    name: "Beginner Bamboo Farm",
    category: "Farms",
    description: "1 module bamboo farm easy and cheap to build.",
    image: "beginerbamboofarm.png",
    download: "beginerbamboofarm.litematic"
  },
  {
    id: "wensstt-boneblock-crafter",
    name: "Wensstt Boneblock Crafter",
    category: "Farms",
    description: "Fastest boneblock crafter by Wensstt",
    image: "bbc.png",
    download: "Wensstt BBC Ultimate v1 fixed.litematic"
  },
  {
    id: "wensstt-bonemeal-tower",
    name: "Wensstt 10 Mod Bonemeal Tower",
    category: "Farms",
    description: "10 mod bonemeal farm by Wensstt",
    image: "bonemealfarm.png",
    download: "wensstt 10 mod tower V.2.litematic"
  },
  {
    id: "sugarcane-farm",
    name: "Sugarcane Farm",
    category: "Farms",
    description: "The best sugarcane farm for Donut SMP by Wensstt.",
    image: "sugarcanefarm.png",
    download: "Wenssttcane 40 mod fullbase v1.litematic"
  },
  {
    id: "100-mod-mossy-cobblestone-farm",
    name: "100 Mod Mossy Cobblestone Farm",
    category: "Farms",
    description: "The best mossy cobblestone farm for Donut SMP by Wensstt.",
    image: "100modmossycobblestonefarm.png",
    download: "Wensstt 100 Mod Mossy Cobblestone v2.1.litematic"
  },
  {
    id: "6-mod-berry-farm",
    name: "6 Mod Berry Farm",
    category: "Farms",
    description: "6 mod berry farm for Donut SMP by Wensstt.",
    image: "sweetberryfarm.png",
    download: "Wensstt Berry 6 mod fullbase v1.litematic"
  }
];

const SITE_BASE = "/minecraft-schematic-website/";

const STORAGE = {
  favorites: "abdoustore_favorites",
  downloads: "abdoustore_downloads"
};

const searchInput = document.getElementById("searchInput");
const grid = document.getElementById("buildGrid");
const emptyState = document.getElementById("emptyState");
const emptyTitle = document.getElementById("emptyTitle");
const emptyMessage = document.getElementById("emptyMessage");
const resultsCount = document.getElementById("resultsCount");
const resultsTitle = document.getElementById("resultsTitle");
const resultsSection = document.querySelector(".results-section");

function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.warn("AbdouStore: Could not save browser data.");
  }
}

let favorites = readStorage(STORAGE.favorites, []);
let downloadCounts = readStorage(STORAGE.downloads, {});

if (!Array.isArray(favorites)) favorites = [];

if (!downloadCounts || typeof downloadCounts !== "object" || Array.isArray(downloadCounts)) {
  downloadCounts = {};
}

favorites = favorites.filter(id =>
  SCHEMATICS.some(item => item.id === id)
);

const escapeHTML = value =>
  String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));

const fileURL = path =>
  SITE_BASE + path.split("/")
    .map(part => encodeURIComponent(part))
    .join("/");

function getDownloadCount(id) {
  const count = Number(downloadCounts[id]);
  return Number.isFinite(count) && count > 0 ? count : 0;
}

function getTotalDownloads() {
  return SCHEMATICS.reduce(
    (total, item) => total + getDownloadCount(item.id),
    0
  );
}

function createEnhancements() {
  if (document.getElementById("abdouTools")) return;

  const tools = document.createElement("div");
  tools.id = "abdouTools";
  tools.className = "abdou-tools";

  tools.innerHTML = `
    <div class="abdou-stats">
      <div class="abdou-stat">
        <span class="stat-number" id="statSchematics">0</span>
        <span class="stat-label">Schematics</span>
      </div>
      <div class="abdou-stat">
        <span class="stat-number" id="statCategories">0</span>
        <span class="stat-label">Categories</span>
      </div>
      <div class="abdou-stat">
        <span class="stat-number" id="statDownloads">0</span>
        <span class="stat-label">Download clicks</span>
      </div>
    </div>

    <nav class="category-navigation" id="categoryNavigation"
      aria-label="Filter by category"></nav>

    <div class="abdou-controls">
      <label class="sort-control">
        <span>Sort by</span>
        <select id="sortSelect" aria-label="Sort schematics">
          <option value="default">Default order</option>
          <option value="az">Name A–Z</option>
          <option value="za">Name Z–A</option>
          <option value="downloads">Most downloaded</option>
        </select>
      </label>

      <button type="button" id="favoritesFilter" class="favorites-filter">
        ☆ Favorites
      </button>
    </div>
  `;

  resultsSection.insertBefore(tools, resultsSection.firstChild);
}

function addEnhancementStyles() {
  if (document.getElementById("abdouEnhancementStyles")) return;

  const style = document.createElement("style");
  style.id = "abdouEnhancementStyles";

  style.textContent = `
    .abdou-tools { margin-bottom:25px; }

    .abdou-stats {
      display:grid;
      grid-template-columns:repeat(3,1fr);
      gap:12px;
      margin-bottom:22px;
    }

    .abdou-stat {
      background:linear-gradient(145deg,#17251b,#111a14);
      border:1px solid #29392d;
      border-radius:11px;
      padding:16px;
      display:flex;
      flex-direction:column;
      gap:5px;
      transition:border-color .2s ease,transform .2s ease;
    }

    .abdou-stat:hover {
      border-color:#76d58a;
      transform:translateY(-2px);
    }

    .stat-number {
      font-size:23px;
      font-weight:800;
      color:#76d58a;
    }

    .stat-label {
      font:10px var(--mono);
      color:#91a096;
    }

    .abdou-controls {
      display:flex;
      align-items:center;
      justify-content:space-between;
      flex-wrap:wrap;
      gap:12px;
    }

    .sort-control {
      display:flex;
      align-items:center;
      gap:10px;
      color:#91a096;
      font-size:12px;
    }

    .sort-control select {
      background:#111a14;
      color:#edf5ee;
      border:1px solid #35483a;
      border-radius:8px;
      padding:9px 12px;
      font:12px var(--sans);
      cursor:pointer;
    }

    .favorites-filter {
      background:#17231a;
      color:#edf5ee;
      border:1px solid #35483a;
      border-radius:8px;
      padding:10px 14px;
      font:12px var(--sans);
      font-weight:700;
      cursor:pointer;
      transition:.2s ease;
    }

    .favorites-filter:hover,
    .favorites-filter.active {
      background:#76d58a;
      color:#0b180e;
      border-color:#76d58a;
    }

    .card-image { position:relative; }

    .card-image img {
      opacity:0;
      transition:opacity .35s ease,transform .45s ease;
    }

    .card-image img.loaded { opacity:1; }

    .build-card {
      animation:abdouCardEnter .35s ease both;
      animation-delay:calc(var(--card-index,0) * 35ms);
    }

    @keyframes abdouCardEnter {
      from { opacity:0;transform:translateY(10px); }
      to { opacity:1;transform:translateY(0); }
    }

    .card-favorite {
      position:absolute;
      top:10px;
      right:10px;
      z-index:1;
      width:34px;
      height:34px;
      border:1px solid #ffffff35;
      border-radius:9px;
      background:#0b110dce;
      color:white;
      font-size:20px;
      cursor:pointer;
      display:grid;
      place-items:center;
      transition:.2s ease;
    }

    .card-favorite:hover,
    .card-favorite.active {
      background:#76d58a;
      color:#0b180e;
      border-color:#76d58a;
    }

    .card-downloads {
      display:block;
      margin-top:11px;
      color:#91a096;
      font:10px var(--mono);
    }

    .detail-download-count {
      color:#91a096;
      font:10px var(--mono);
      margin:12px 0 0;
    }

    html { scroll-behavior:smooth; }

    .abdou-hero {
      position:relative;
      overflow:hidden;
      isolation:isolate;
      margin:0 0 34px;
      padding:clamp(34px,7vw,76px);
      border:1px solid #294331;
      border-radius:22px;
      background:radial-gradient(ellipse at 80% 20%,#245a35 0%,transparent 42%),linear-gradient(135deg,#14251a,#0d1510);
    }

    .abdou-hero::before,
    .abdou-hero::after {
      content:"";
      position:absolute;
      z-index:-1;
      border-radius:50%;
      pointer-events:none;
    }

    .abdou-hero::before {
      width:260px;
      height:260px;
      right:5%;
      top:-90px;
      border:1px solid #76d58a45;
      box-shadow:0 0 70px #49b86b22;
      animation:heroFloat 8s ease-in-out infinite alternate;
    }

    .abdou-hero::after {
      width:140px;
      height:140px;
      right:23%;
      bottom:-90px;
      background:#76d58a12;
      animation:heroFloat 6s ease-in-out infinite alternate-reverse;
    }

    @keyframes heroFloat {
      from { transform:translateY(-8px) rotate(0deg); }
      to { transform:translateY(18px) rotate(12deg); }
    }

    .abdou-hero h1 {
      max-width:760px;
      margin:14px 0;
      color:#f1f8f2;
      font-size:clamp(34px,6vw,66px);
      line-height:1.04;
      letter-spacing:-2px;
    }

    .abdou-hero h1 span { color:#76d58a; }

    .abdou-hero p {
      max-width:570px;
      color:#aab9ad;
      line-height:1.7;
    }

    .hero-tag {
      color:#8ed99d;
      font:10px var(--mono);
      letter-spacing:2px;
    }

    .hero-actions {
      display:flex;
      flex-wrap:wrap;
      gap:10px;
      margin-top:24px;
    }

    .hero-button {
      display:inline-flex;
      align-items:center;
      justify-content:center;
      padding:12px 17px;
      border-radius:9px;
      background:#76d58a;
      color:#0b180e;
      text-decoration:none;
      font-weight:800;
      font-size:12px;
      border:1px solid #76d58a;
    }

    .hero-button.secondary {
      background:transparent;
      color:#e7f2e9;
      border-color:#49634f;
    }

    .featured-section { margin:0 0 38px; }

    .featured-heading {
      display:flex;
      align-items:end;
      justify-content:space-between;
      gap:12px;
      margin-bottom:16px;
    }

    .featured-heading h2 {
      margin:0;
      color:#edf5ee;
      font-size:22px;
    }

    .featured-heading span {
      color:#91a096;
      font:10px var(--mono);
    }

    .featured-grid {
      display:grid;
      grid-template-columns:repeat(3,minmax(0,1fr));
      gap:14px;
    }

    .featured-card {
      min-width:0;
      overflow:hidden;
      border:1px solid #2b3c30;
      border-radius:13px;
      background:#121d15;
      cursor:pointer;
      transition:transform .25s,border-color .25s;
    }

    .featured-card:hover {
      transform:translateY(-5px);
      border-color:#76d58a;
    }

    .featured-card img {
      width:100%;
      height:145px;
      object-fit:cover;
      display:block;
    }

    .featured-card-copy { padding:13px; }

    .featured-card small {
      color:#8ed99d;
      font:10px var(--mono);
    }

    .featured-card h3 {
      margin:7px 0 0;
      color:#edf5ee;
      font-size:14px;
    }

    .category-navigation {
      display:flex;
      flex-wrap:wrap;
      gap:8px;
      margin:0 0 20px;
    }

    .category-chip {
      border:1px solid #35483a;
      border-radius:999px;
      padding:9px 15px;
      background:#111a14;
      color:#c4d2c7;
      cursor:pointer;
      font:12px var(--sans);
      transition:.2s ease;
    }

    .category-chip:hover,
    .category-chip.active {
      background:#76d58a;
      color:#0b180e;
      border-color:#76d58a;
    }

    .abdou-cursor-dot,
    .abdou-cursor-ring {
      position:fixed;
      top:0;
      left:0;
      pointer-events:none;
      z-index:99999;
      border-radius:50%;
      transform:translate(-50%,-50%);
    }

    .abdou-cursor-dot {
      width:6px;
      height:6px;
      background:#76d58a;
    }

    .abdou-cursor-ring {
      width:30px;
      height:30px;
      border:1px solid #76d58a99;
      transition:width .2s,height .2s,border-color .2s;
    }

    .abdou-cursor-ring.hovering {
      width:44px;
      height:44px;
      border-color:#76d58a;
    }

    body.abdou-cursor-active,
    body.abdou-cursor-active a,
    body.abdou-cursor-active button {
      cursor:none;
    }

    .abdou-reveal {
      opacity:0;
      transform:translateY(18px);
      transition:opacity .6s ease,transform .6s ease;
    }

    .abdou-reveal.visible {
      opacity:1;
      transform:translateY(0);
    }

    @media (pointer:coarse),(prefers-reduced-motion:reduce) {
      .abdou-cursor-dot,.abdou-cursor-ring { display:none!important; }
      body.abdou-cursor-active,
      body.abdou-cursor-active a,
      body.abdou-cursor-active button { cursor:auto!important; }
      .abdou-reveal { opacity:1;transform:none;transition:none; }
      .abdou-hero::before,.abdou-hero::after { animation:none; }
    }

    @media (max-width:760px) {
      .featured-grid { grid-template-columns:1fr; }
      .featured-card {
        display:grid;
        grid-template-columns:110px 1fr;
        align-items:center;
      }
      .featured-card img { height:100%;min-height:90px; }
      .abdou-hero { padding:30px 22px; }
    }

    @media (max-width:600px) {
      .abdou-stats { gap:7px; }
      .abdou-stat { padding:11px 8px; }
      .stat-number { font-size:19px; }
      .stat-label { font-size:8px; }
      .abdou-controls { align-items:stretch; }
      .sort-control { flex-wrap:wrap; }
      .sort-control select { max-width:100%; }
      .favorites-filter { padding:9px; }
    }
  `;

  document.head.appendChild(style);
}
// --------------------------------------------------
// HOMEPAGE FEATURES
// --------------------------------------------------

const FEATURED_IDS = [
  "insane-1000-furnace-glass-farm",
  "quartz-stash",
  "copper-base"
];

function createHomepageSections() {
  if (!document.getElementById("abdouHero")) {
    const hero = document.createElement("section");
    hero.id = "abdouHero";
    hero.className = "abdou-hero abdou-reveal";
    hero.innerHTML = `
      <div class="hero-kicker">ABDOUSTORE · MINECRAFT SCHEMATICS</div>
      <h1>Build smarter.<br><span>Build bigger.</span></h1>
      <p>Discover useful farms, bases and stashes. Browse the collection and get your next Minecraft build started.</p>
      <div class="hero-actions">
        <a class="hero-button primary" href="#buildGrid" id="heroBrowseButton">Explore schematics ↓</a>
        <a class="hero-button secondary" href="https://discord.gg/7UTFCAQXg" target="_blank" rel="noopener">Join our Discord</a>
      </div>`;
    resultsSection.parentNode.insertBefore(hero, resultsSection);
  }

  if (!document.getElementById("featuredSection")) {
    const section = document.createElement("section");
    section.id = "featuredSection";
    section.className = "featured-section abdou-reveal";
    section.innerHTML = `<div class="featured-heading"><h2>Featured builds</h2><span>HAND-PICKED FROM ABDOUSTORE</span></div><div class="featured-grid" id="featuredGrid"></div>`;
    resultsSection.parentNode.insertBefore(section, resultsSection);
  }
  renderFeatured();
}

function renderFeatured() {
  const target = document.getElementById("featuredGrid");
  if (!target) return;
  const items = FEATURED_IDS.map(id => SCHEMATICS.find(item => item.id === id)).filter(Boolean);
  target.innerHTML = items.map(item => `
    <article class="featured-card" tabindex="0" role="button" data-featured-id="${escapeHTML(item.id)}">
      <img src="${escapeHTML(fileURL(item.image))}" alt="${escapeHTML(item.name)} preview" loading="lazy">
      <div class="featured-card-copy"><small>FEATURED · ${escapeHTML(item.category)}</small><h3>${escapeHTML(item.name)}</h3></div>
    </article>`).join("");
}

function updateCategoryButtons() {
  const nav = document.getElementById("categoryNavigation");
  if (!nav) return;
  const categories = ["All", ...new Set(SCHEMATICS.map(item => item.category).filter(Boolean))];
  nav.innerHTML = categories.map(category => `
    <button type="button" class="category-chip ${activeCategory === category ? "active" : ""}" data-category="${escapeHTML(category)}" aria-pressed="${activeCategory === category}">${escapeHTML(category)}</button>
  `).join("");
}

function observeRevealElements(root = document) {
  const elements = root.querySelectorAll ? root.querySelectorAll(".abdou-reveal, .build-card") : [];
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach(element => element.classList.add("is-visible"));
    return;
  }
  if (!window.abdouRevealObserver) {
    window.abdouRevealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          window.abdouRevealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -35px 0px" });
  }
  elements.forEach(element => {
    if (!element.classList.contains("is-visible")) window.abdouRevealObserver.observe(element);
  });
}

function setupCustomCursor() {
  if (window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const dot = document.createElement("span");
    const ring = document.createElement("span");
    dot.className = "abdou-cursor-dot";
    ring.className = "abdou-cursor-ring";
    document.body.append(dot, ring);
    document.body.classList.add("abdou-cursor-active");
    let x = -100, y = -100;
    document.addEventListener("mousemove", event => {
      x = event.clientX; y = event.clientY;
      dot.style.left = `${x}px`; dot.style.top = `${y}px`;
      ring.style.left = `${x}px`; ring.style.top = `${y}px`;
      dot.style.opacity = "1"; ring.style.opacity = "1";
    }, { passive: true });
    document.addEventListener("mouseover", event => {
      if (event.target.closest("a,button,.build-card,.featured-card,select")) ring.classList.add("hovering");
      else ring.classList.remove("hovering");
    });
  }
}

function setupPageTransitions() {
  requestAnimationFrame(() => document.body.classList.add("abdou-page-ready"));
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (!link || link.target === "_blank" || link.hasAttribute("download") || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:")) return;
    const destination = new URL(link.href, location.href);
    if (destination.origin !== location.origin) return;
    event.preventDefault();
    document.body.classList.add("abdou-page-leaving");
    setTimeout(() => { location.href = destination.href; }, 180);
  });
}

document.addEventListener("click", event => {
  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) {
    activeCategory = categoryButton.dataset.category;
    favoritesOnly = false;
    render();
    return;
  }
  const featuredCard = event.target.closest("[data-featured-id]");
  if (featuredCard) openDetails(featuredCard.dataset.featuredId);
});

document.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-featured-id]")) {
    event.preventDefault();
    openDetails(event.target.dataset.featuredId);
  }
});

// --------------------------------------------------
// STATISTICS
// --------------------------------------------------

function updateStatistics() {
  const categories = new Set(
    SCHEMATICS.map(item => item.category).filter(Boolean)
  );

  document.getElementById("statSchematics").textContent =
    SCHEMATICS.length;

  document.getElementById("statCategories").textContent =
    categories.size;

  document.getElementById("statDownloads").textContent =
    getTotalDownloads().toLocaleString();
}

// Build dynamic controls before attaching their event listeners.
createEnhancements();
addEnhancementStyles();

// --------------------------------------------------
// FAVORITES
// --------------------------------------------------

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(itemId => itemId !== id);
  } else {
    favorites.push(id);
  }

  saveStorage(STORAGE.favorites, favorites);

  render();
}

function updateFavoritesButton() {
  const button = document.getElementById("favoritesFilter");

  button.classList.toggle("active", favoritesOnly);

  button.textContent = favoritesOnly
    ? "★ Showing favorites"
    : "☆ Favorites";
}

let favoritesOnly = false;
let activeCategory = "All";

document.addEventListener("click", event => {
  const favoriteButton = event.target.closest("[data-favorite-id]");

  if (favoriteButton) {
    event.preventDefault();
    event.stopPropagation();

    toggleFavorite(favoriteButton.dataset.favoriteId);
    return;
  }
});

document.getElementById("favoritesFilter")?.addEventListener("click", () => {
  favoritesOnly = !favoritesOnly;
  updateFavoritesButton();
  render();
});

// --------------------------------------------------
// SEARCH
// --------------------------------------------------

function matchesSearch(item, term) {
  if (!term) return true;

  const tokens = term.match(/(?:[^\s"]+|"[^"]*")+/g) || [];

  const searchable = {
    name: item.name,
    category: item.category,
    description: item.description,
    file: item.download,
    id: item.id,
    price: item.price
  };

  return tokens.every(rawToken => {
    const token = rawToken.replace(/^"|"$/g, "").toLowerCase();

    const separator = token.indexOf(":");

    if (separator > 0) {
      const field = token.slice(0, separator);
      const value = token.slice(separator + 1);

      if (searchable[field] !== undefined) {
        return String(searchable[field] ?? "")
          .toLowerCase()
          .includes(value);
      }
    }

    return Object.values(searchable)
      .some(value =>
        String(value ?? "").toLowerCase().includes(token)
      );
  });
}

// Examples:
// glass
// category:farms
// name:bamboo
// file:litematic
// description:Donut

// --------------------------------------------------
// SCHEMATIC CARDS
// --------------------------------------------------

function cardMarkup(item) {
  const isFavorite = favorites.includes(item.id);

  const picture = item.image
    ? `<img src="${escapeHTML(fileURL(item.image))}"
        alt="${escapeHTML(item.name)} preview"
        loading="lazy">`
    : `<div class="card-placeholder">▦</div>`;

  const description = item.description
    ? `<p>${escapeHTML(item.description)}</p>`
    : "";

  const price = item.price
    ? `<span class="card-price">${escapeHTML(item.price)}</span>`
    : "";

  const downloads = getDownloadCount(item.id);

  const downloadInfo = downloads > 0
    ? `<span class="card-downloads">↓ ${downloads} download clicks</span>`
    : "";

  return `
    <article
      class="build-card abdou-reveal"
        <article
    class="build-card abdou-reveal"
    data-id="${escapeHTML(item.id)}"
    tabindex="0"
  >
    <div class="card-image">
      ${picture}
      <button
        type="button"
        class="favorite-button ${isFavorite ? "active" : ""}"
        data-favorite-id="${escapeHTML(item.id)}"
        aria-label="${isFavorite ? "Remove from" : "Add to"} favorites"
      >${isFavorite ? "★" : "☆"}</button>
      ${price}
    </div>

    <div class="card-content">
      <span class="card-category">${escapeHTML(item.category || "Other")}</span>
      <h3>${escapeHTML(item.name)}</h3>
      ${description}

      <div class="card-footer">
        ${downloadInfo}
        <button
          type="button"
          class="details-button"
          data-details-id="${escapeHTML(item.id)}"
        >View details →</button>
      </div>
    </div>
  </article>
  `;
}

// --------------------------------------------------
// RENDER SCHEMATICS
// --------------------------------------------------

function render() {
  const grid = document.getElementById("buildGrid");
  if (!grid) return;

  const searchInput = document.getElementById("searchInput");
  const searchTerm = searchInput ? searchInput.value.trim().toLowerCase() : "";

  let filtered = SCHEMATICS.filter(item => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;

    const matchesFavorite =
      !favoritesOnly || favorites.includes(item.id);

    return matchesCategory &&
      matchesFavorite &&
      matchesSearch(item, searchTerm);
  });

  const sortSelect = document.getElementById("sortSelect");

  if (sortSelect) {
    switch (sortSelect.value) {
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case "downloads":
        filtered.sort((a, b) => getDownloadCount(b.id) - getDownloadCount(a.id));
        break;

      case "newest":
        filtered.sort((a, b) =>
          new Date(b.date || 0) - new Date(a.date || 0)
        );
        break;
    }
  }

  grid.innerHTML = filtered.length
    ? filtered.map(cardMarkup).join("")
    : `<div class="empty-state">
         <h3>No schematics found</h3>
         <p>Try changing your search or filters.</p>
         <button type="button" id="clearFilters">Clear filters</button>
       </div>`;

  const count = document.getElementById("resultsCount");
  if (count) {
    count.textContent = `${filtered.length} schematic${filtered.length === 1 ? "" : "s"} found`;
  }

  updateCategoryButtons();
  updateFavoritesButton();
  observeRevealElements(grid);
  updateStatistics();
}

// --------------------------------------------------
// DETAILS BUTTONS
// --------------------------------------------------

document.addEventListener("click", event => {
  const button = event.target.closest("[data-details-id]");

  if (button) {
    openDetails(button.dataset.detailsId);
    return;
  }

  if (event.target.closest("#clearFilters")) {
    const search = document.getElementById("searchInput");
    if (search) search.value = "";

    activeCategory = "All";
    favoritesOnly = false;

    const sort = document.getElementById("sortSelect");
    if (sort) sort.value = "newest";

    render();
  }
});

// --------------------------------------------------
// SEARCH EVENTS
// --------------------------------------------------

document.getElementById("searchInput")?.addEventListener("input", () => {
  render();
});

document.getElementById("sortSelect")?.addEventListener("change", () => {
  render();
});

// --------------------------------------------------
// KEYBOARD ACCESSIBILITY
// --------------------------------------------------

document.addEventListener("keydown", event => {
  if (
    (event.key === "Enter" || event.key === " ") &&
    event.target.matches(".build-card")
  ) {
    if (event.target.closest("button")) return;

    event.preventDefault();

    const id = event.target.dataset.id;
    if (id) openDetails(id);
  }
});

// --------------------------------------------------
// HOMEPAGE INITIALIZATION
// --------------------------------------------------

function initializeAbdouStore() {
  createHomepageSections();
  setupCustomCursor();
  setupPageTransitions();

  updateCategoryButtons();
  renderFeatured();
  render();
  updateStatistics();

  observeRevealElements();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeAbdouStore, {
    once: true
  });
} else {
  initializeAbdouStore();
}

// --------------------------------------------------
// END OF ABDOUSTORE ENHANCEMENTS
// --------------------------------------------------
