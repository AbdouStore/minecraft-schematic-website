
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

const searchInput = document.getElementById("searchInput");
const grid = document.getElementById("buildGrid");
const emptyState = document.getElementById("emptyState");
const emptyTitle = document.getElementById("emptyTitle");
const emptyMessage = document.getElementById("emptyMessage");
const resultsCount = document.getElementById("resultsCount");
const resultsTitle = document.getElementById("resultsTitle");

const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, c => ({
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

function cardMarkup(item) {
  const picture = item.image
    ? `<img src="${escapeHTML(fileURL(item.image))}" alt="${escapeHTML(item.name)} preview" loading="lazy">`
    : `<div class="card-placeholder">▦</div>`;

  const description = item.description
    ? `<p>${escapeHTML(item.description)}</p>`
    : "";

  const price = item.price
    ? `<span class="card-price">${escapeHTML(item.price)}</span>`
    : "";

  return `<article class="build-card" tabindex="0" role="button" data-id="${escapeHTML(item.id)}">
    <div class="card-image">${picture}</div>
    <div class="card-content">
      <div class="card-labels">
        <span class="card-category">${escapeHTML(item.category || "Schematic")}</span>
        ${price}
      </div>
      <h3>${escapeHTML(item.name)}</h3>
      ${description}
    </div>
  </article>`;
}

function render() {
  const term = searchInput.value.trim().toLowerCase();

  const matches = SCHEMATICS.filter(item => {
    const searchable = [
      item.name,
      item.category,
      item.description
    ].join(" ").toLowerCase();

    return searchable.includes(term);
  });

  grid.innerHTML = matches.map(cardMarkup).join("");

  resultsCount.textContent =
    `${matches.length} ${matches.length === 1 ? "schematic" : "schematics"}`;

  resultsTitle.textContent = term ? "Search results" : "Schematics";

  emptyState.hidden = matches.length > 0;

  if (SCHEMATICS.length === 0) {
    emptyTitle.textContent = "No schematics added yet";
    emptyMessage.textContent =
      "Your schematic library is empty for now. Add your first build to app.js.";
  } else {
    emptyTitle.textContent = "No matching schematics";
    emptyMessage.textContent = "Try another search term.";
  }
}

function openDetails(id) {
  const item = SCHEMATICS.find(entry => entry.id === id);
  if (!item) return;

  const image = item.image
    ? `<img src="${escapeHTML(fileURL(item.image))}" alt="${escapeHTML(item.name)} preview">`
    : "";

  const description = item.description
    ? `<p>${escapeHTML(item.description)}</p>`
    : "";

  const price = item.price
    ? `<span class="pill price-pill">${escapeHTML(item.price)}</span>`
    : "";

  const download = item.download
    ? `<a class="download" href="${escapeHTML(fileURL(item.download))}" download>Download schematic ↓</a>`
    : `<span class="download disabled">Download not added yet</span>`;

  const backdrop = document.createElement("div");
  backdrop.className = "detail-backdrop";

  backdrop.innerHTML = `<section class="detail" role="dialog" aria-modal="true" aria-label="${escapeHTML(item.name)} details">
    <button class="close" aria-label="Close">×</button>
    ${image}
    <div class="detail-meta">
      <span class="pill">${escapeHTML(item.category || "Schematic")}</span>
      ${price}
    </div>
    <h2>${escapeHTML(item.name)}</h2>
    ${description}
    ${download}
  </section>`;

  document.body.appendChild(backdrop);

  const close = () => backdrop.remove();

  backdrop.querySelector(".close").addEventListener("click", close);

  backdrop.addEventListener("click", event => {
    if (event.target === backdrop) close();
  });

  document.addEventListener("keydown", function esc(event) {
    if (event.key === "Escape") {
      close();
      document.removeEventListener("keydown", esc);
    }
  });
}

grid.addEventListener("click", event => {
  const card = event.target.closest("[data-id]");
  if (card) openDetails(card.dataset.id);
});

grid.addEventListener("keydown", event => {
  if (
    (event.key === "Enter" || event.key === " ") &&
    event.target.matches("[data-id]")
  ) {
    event.preventDefault();
    openDetails(event.target.dataset.id);
  }
});

searchInput.addEventListener("input", render);

searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    document.querySelector(".results-section")
      .scrollIntoView({ behavior: "smooth" });
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

render();
