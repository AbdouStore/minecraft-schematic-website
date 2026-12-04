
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
  recent: "abdoustore_recent",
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

// --------------------------------------------------
// STORAGE
// --------------------------------------------------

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
let recentlyViewed = readStorage(STORAGE.recent, []);
let downloadCounts = readStorage(STORAGE.downloads, {});

if (!Array.isArray(favorites)) favorites = [];
if (!Array.isArray(recentlyViewed)) recentlyViewed = [];

if (
  !downloadCounts ||
  typeof downloadCounts !== "object" ||
  Array.isArray(downloadCounts)
) {
  downloadCounts = {};
}

favorites = favorites.filter(id =>
  SCHEMATICS.some(item => item.id === id)
);

recentlyViewed = recentlyViewed.filter(id =>
  SCHEMATICS.some(item => item.id === id)
).slice(0, 5);

// --------------------------------------------------
// UTILITIES
// --------------------------------------------------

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

// --------------------------------------------------
// ADD NEW CONTROLS WITHOUT CHANGING HTML
// --------------------------------------------------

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

  const recent = document.createElement("section");
  recent.id = "recentSection";
  recent.className = "recent-section";
  recent.hidden = true;

  recent.innerHTML = `
    <div class="results-heading">
      <h2>Recently viewed</h2>
      <span>Last 5 schematics</span>
    </div>
    <div class="build-grid" id="recentGrid"></div>
  `;

  resultsSection.parentNode.insertBefore(recent, resultsSection);
}

// --------------------------------------------------
// DYNAMIC STYLES AND ANIMATIONS
// --------------------------------------------------

function addEnhancementStyles() {
  if (document.getElementById("abdouEnhancementStyles")) return;

  const style = document.createElement("style");
  style.id = "abdouEnhancementStyles";

  style.textContent = `
    .abdou-tools {
      margin-bottom: 25px;
    }

    .abdou-stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-bottom: 22px;
    }

    .abdou-stat {
      background: linear-gradient(145deg, #17251b, #111a14);
      border: 1px solid #29392d;
      border-radius: 11px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 5px;
      transition: border-color .2s ease, transform .2s ease;
    }

    .abdou-stat:hover {
      border-color: #76d58a;
      transform: translateY(-2px);
    }

    .stat-number {
      font-size: 23px;
      font-weight: 800;
      color: #76d58a;
    }

    .stat-label {
      font: 10px var(--mono);
      color: #91a096;
    }

    .abdou-controls {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
    }

    .sort-control {
      display: flex;
      align-items: center;
      gap: 10px;
      color: #91a096;
      font-size: 12px;
    }

    .sort-control select {
      background: #111a14;
      color: #edf5ee;
      border: 1px solid #35483a;
      border-radius: 8px;
      padding: 9px 12px;
      font: 12px var(--sans);
      cursor: pointer;
    }

    .favorites-filter {
      background: #17231a;
      color: #edf5ee;
      border: 1px solid #35483a;
      border-radius: 8px;
      padding: 10px 14px;
      font: 12px var(--sans);
      font-weight: 700;
      cursor: pointer;
      transition: .2s ease;
    }

    .favorites-filter:hover,
    .favorites-filter.active {
      background: #76d58a;
      color: #0b180e;
      border-color: #76d58a;
    }

    .card-image {
      position: relative;
    }

    .card-image img {
      opacity: 0;
      transition: opacity .35s ease, transform .45s ease;
    }

    .card-image img.loaded {
      opacity: 1;
    }

    .build-card {
      animation: abdouCardEnter .35s ease both;
      animation-delay: calc(var(--card-index, 0) * 35ms);
    }

    @keyframes abdouCardEnter {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .card-favorite {
      position: absolute;
      top: 10px;
      right: 10px;
      z-index: 1;
      width: 34px;
      height: 34px;
      border: 1px solid #ffffff35;
      border-radius: 9px;
      background: #0b110dce;
      color: white;
      font-size: 20px;
      cursor: pointer;
      display: grid;
      place-items: center;
      transition: .2s ease;
    }

    .card-favorite:hover,
    .card-favorite.active {
      background: #76d58a;
      color: #0b180e;
      border-color: #76d58a;
    }

    .card-downloads {
      display: block;
      margin-top: 11px;
      color: #91a096;
      font: 10px var(--mono);
    }

    .recent-section {
      padding: 15px 0 25px;
    }

    .recent-section[hidden] {
      display: none;
    }

    .detail-download-count {
      color: #91a096;
      font: 10px var(--mono);
      margin: 12px 0 0;
    }

    @media (max-width: 600px) {
      .abdou-stats {
        gap: 7px;
      }

      .abdou-stat {
        padding: 11px 8px;
      }

      .stat-number {
        font-size: 19px;
      }

      .stat-label {
        font-size: 8px;
      }

      .abdou-controls {
        align-items: stretch;
      }

      .sort-control {
        flex-wrap: wrap;
      }

      .sort-control select {
        max-width: 100%;
      }

      .favorites-filter {
        padding: 9px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .build-card {
        animation: none !important;
      }
    }
  `;

  document.head.appendChild(style);
}

// --------------------------------------------------
// IMPORTANT: CREATE CONTROLS BEFORE EVENT LISTENERS
// --------------------------------------------------

createEnhancements();
addEnhancementStyles();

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
// RECENTLY VIEWED
// --------------------------------------------------

function recordRecentlyViewed(id) {
  recentlyViewed = [
    id,
    ...recentlyViewed.filter(itemId => itemId !== id)
  ].slice(0, 5);

  saveStorage(STORAGE.recent, recentlyViewed);

  renderRecentlyViewed();
}

function renderRecentlyViewed() {
  const section = document.getElementById("recentSection");
  const recentGrid = document.getElementById("recentGrid");

  const items = recentlyViewed
    .map(id => SCHEMATICS.find(item => item.id === id))
    .filter(Boolean);

  section.hidden = items.length === 0;
  recentGrid.innerHTML = items.map(cardMarkup).join("");

  setupImages(recentGrid);
}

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
      class="build-card"
      tabindex="0"
      role="button"
      data-id="${escapeHTML(item.id)}"
      style="--card-index: 0"
      aria-label="View ${escapeHTML(item.name)}">

      <div class="card-image">
        ${picture}

        <button
          type="button"
          class="card-favorite ${isFavorite ? "active" : ""}"
          data-favorite-id="${escapeHTML(item.id)}"
          aria-label="${isFavorite ? "Remove from" : "Add to"} favorites"
          aria-pressed="${isFavorite}">
          ${isFavorite ? "★" : "☆"}
        </button>
      </div>

      <div class="card-content">
        <div class="card-labels">
          <span class="card-category">
            ${escapeHTML(item.category || "Schematic")}
          </span>
          ${price}
        </div>

        <h3>${escapeHTML(item.name)}</h3>
        ${description}
        ${downloadInfo}
      </div>
    </article>
  `;
}

// --------------------------------------------------
// IMAGE LOADING
// --------------------------------------------------

function setupImages(container) {
  container.querySelectorAll(".card-image img").forEach(img => {
    const loaded = () => img.classList.add("loaded");

    const failed = () => {
      const placeholder = document.createElement("div");
      placeholder.className = "card-placeholder";
      placeholder.textContent = "▦";
      img.replaceWith(placeholder);
    };

    img.addEventListener("load", loaded, { once: true });
    img.addEventListener("error", failed, { once: true });

    if (img.complete) {
      if (img.naturalWidth > 0) {
        loaded();
      } else {
        failed();
      }
    }
  });
}

// --------------------------------------------------
// SORTING AND RENDERING
// --------------------------------------------------

function render() {
  const term = searchInput.value.trim().toLowerCase();

  let matches = SCHEMATICS.filter(item => {
    const searchMatches = matchesSearch(item, term);

    const favoriteMatches =
      !favoritesOnly || favorites.includes(item.id);

    return searchMatches && favoriteMatches;
  });

  const sortMode = document.getElementById("sortSelect").value;

  if (sortMode === "az") {
    matches.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  if (sortMode === "za") {
    matches.sort((a, b) =>
      b.name.localeCompare(a.name)
    );
  }

  if (sortMode === "downloads") {
    matches.sort((a, b) =>
      getDownloadCount(b.id) - getDownloadCount(a.id)
    );
  }

  grid.innerHTML = matches.map(cardMarkup).join("");

  setupImages(grid);

  grid.querySelectorAll(".build-card").forEach((card, index) => {
    card.style.setProperty("--card-index", Math.min(index, 12));
  });

  resultsCount.textContent =
    `${matches.length} ${matches.length === 1 ? "schematic" : "schematics"}`;

  if (favoritesOnly) {
    resultsTitle.textContent = "Your Favorites";
  } else {
    resultsTitle.textContent = term ? "Search Results" : "Schematics";
  }

  emptyState.hidden = matches.length > 0;

  if (matches.length === 0) {
    if (favoritesOnly && favorites.length === 0) {
      emptyTitle.textContent = "No favorites yet";
      emptyMessage.textContent =
        "Click the star on any schematic to save it here.";
    } else if (favoritesOnly) {
      emptyTitle.textContent = "No matching favorites";
      emptyMessage.textContent =
        "Try another search term.";
    } else if (SCHEMATICS.length === 0) {
      emptyTitle.textContent = "No schematics added yet";
      emptyMessage.textContent =
        "Your schematic library is empty for now.";
    } else {
      emptyTitle.textContent = "No matching schematics";
      emptyMessage.textContent =
        "Try another search term.";
    }
  }

  updateStatistics();
  updateFavoritesButton();
}

// --------------------------------------------------
// OPEN SCHEMATIC DETAILS
// --------------------------------------------------

function openDetails(id) {
  const item = SCHEMATICS.find(entry => entry.id === id);
  if (!item) return;

  recordRecentlyViewed(id);

  const image = item.image
    ? `<img src="${escapeHTML(fileURL(item.image))}"
        alt="${escapeHTML(item.name)} preview">`
    : "";

  const description = item.description
    ? `<p>${escapeHTML(item.description)}</p>`
    : "";

  const price = item.price
    ? `<span class="pill price-pill">${escapeHTML(item.price)}</span>`
    : "";

  const download = item.download
    ? `<a class="download"
        href="${escapeHTML(fileURL(item.download))}"
        data-download-id="${escapeHTML(item.id)}"
        download>Download schematic ↓</a>`
    : `<span class="download disabled">Download not added yet</span>`;

  const backdrop = document.createElement("div");
  backdrop.className = "detail-backdrop";

  backdrop.innerHTML = `
    <section class="detail"
      role="dialog"
      aria-modal="true"
      aria-label="${escapeHTML(item.name)} details">

      <button class="close" aria-label="Close">×</button>

      ${image}

      <div class="detail-meta">
        <span class="pill">
          ${escapeHTML(item.category || "Schematic")}
        </span>
        ${price}
      </div>

      <h2>${escapeHTML(item.name)}</h2>

      ${description}

      <p class="detail-download-count">
        Download clicks: <span>${getDownloadCount(item.id)}</span>
      </p>

      ${download}
    </section>
  `;

  document.body.appendChild(backdrop);

  const close = () => backdrop.remove();

  backdrop.querySelector(".close").addEventListener("click", close);

  backdrop.addEventListener("click", event => {
    if (event.target === backdrop) close();
  });

  backdrop.querySelector(".detail").addEventListener("keydown", event => {
    if (event.key === "Escape") close();
  });

  backdrop.querySelector("img")?.addEventListener("error", event => {
    event.target.style.display = "none";
  });
}

// --------------------------------------------------
// DOWNLOAD COUNTER
// --------------------------------------------------

document.addEventListener("click", event => {
  const downloadLink = event.target.closest("[data-download-id]");
  if (!downloadLink) return;

  const id = downloadLink.dataset.downloadId;

  downloadCounts[id] = getDownloadCount(id) + 1;

  saveStorage(STORAGE.downloads, downloadCounts);

  updateStatistics();
  render();

  const countElement = document.querySelector(
    ".detail-download-count span"
  );

  if (countElement) {
    countElement.textContent = getDownloadCount(id);
  }
}, true);

// --------------------------------------------------
// CARD CLICK AND KEYBOARD
// --------------------------------------------------

document.addEventListener("click", event => {
  if (event.target.closest("[data-favorite-id]")) return;

  const card = event.target.closest("[data-id]");

  if (card && card.dataset.id) {
    openDetails(card.dataset.id);
  }
});

document.addEventListener("keydown", event => {
  if (
    event.key !== "Enter" &&
    event.key !== " "
  ) return;

  if (event.target.closest("[data-favorite-id]")) return;

  if (event.target.matches("[data-id]")) {
    event.preventDefault();
    openDetails(event.target.dataset.id);
  }
});

// --------------------------------------------------
// SEARCH AND SORT EVENTS
// --------------------------------------------------

searchInput.addEventListener("input", render);

searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    resultsSection.scrollIntoView({
      behavior: "smooth"
    });
  }
});

document.getElementById("sortSelect")
  .addEventListener("change", render);

// --------------------------------------------------
// START WEBSITE
// --------------------------------------------------

document.getElementById("year").textContent =
  new Date().getFullYear();

render();
renderRecentlyViewed();
