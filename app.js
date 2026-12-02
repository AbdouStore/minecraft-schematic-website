// Add your schematics inside the SCHEMATICS list.
// See README.md for beginner-friendly instructions.

const SCHEMATICS = [
  // Example (copy this object, remove the // marks, and replace the example details):
  // {
  //   id: "iron-farm",
  //   name: "Iron Farm",
  //   category: "Farm",
  //   description: "A compact iron farm for survival worlds.",
  //   version: "Java 1.21.1",
  //   difficulty: "Easy",
  //   image: "assets/images/iron-farm.jpg",
  //   download: "downloads/iron-farm.litematic"
  // }
];

const searchInput = document.getElementById("searchInput");
const grid = document.getElementById("buildGrid");
const emptyState = document.getElementById("emptyState");
const emptyTitle = document.getElementById("emptyTitle");
const emptyMessage = document.getElementById("emptyMessage");
const resultsCount = document.getElementById("resultsCount");
const resultsTitle = document.getElementById("resultsTitle");
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function cardMarkup(item) {
  const picture = item.image
    ? `<img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)} preview" loading="lazy">`
    : `<div class="card-placeholder">▦</div>`;
  return `<article class="build-card" tabindex="0" role="button" data-id="${escapeHTML(item.id)}">
    <div class="card-image">${picture}</div>
    <div class="card-content"><span class="card-category">${escapeHTML(item.category || "Schematic")}</span>
    <h3>${escapeHTML(item.name)}</h3><p>${escapeHTML(item.description || "")}</p>
    <div class="card-version">${escapeHTML(item.version || "Minecraft version not specified")}</div></div></article>`;
}

function render() {
  const term = searchInput.value.trim().toLowerCase();
  const matches = SCHEMATICS.filter(item => {
    const searchable = [item.name,item.category,item.description,item.version,item.difficulty].join(" ").toLowerCase();
    return searchable.includes(term);
  });
  grid.innerHTML = matches.map(cardMarkup).join("");
  resultsCount.textContent = `${matches.length} ${matches.length === 1 ? "schematic" : "schematics"}`;
  resultsTitle.textContent = term ? "Search results" : "Schematics";
  emptyState.hidden = matches.length > 0;
  if (SCHEMATICS.length === 0) {
    emptyTitle.textContent = "No schematics added yet";
    emptyMessage.textContent = "Your schematic library is empty for now. Follow the README instructions to add your first build.";
  } else {
    emptyTitle.textContent = "No matching schematics";
    emptyMessage.textContent = "Try another search term.";
  }
}

function openDetails(id) {
  const item = SCHEMATICS.find(entry => entry.id === id);
  if (!item) return;
  const image = item.image ? `<img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)} preview">` : "";
  const download = item.download
    ? `<a class="download" href="${escapeHTML(item.download)}" download>Download schematic ↓</a>`
    : `<span class="download disabled">Download not added yet</span>`;
  const backdrop = document.createElement("div");
  backdrop.className = "detail-backdrop";
  backdrop.innerHTML = `<section class="detail" role="dialog" aria-modal="true" aria-label="${escapeHTML(item.name)} details">
    <button class="close" aria-label="Close">×</button>${image}
    <div class="detail-meta"><span class="pill">${escapeHTML(item.category || "Schematic")}</span><span class="pill">${escapeHTML(item.version || "Version not specified")}</span><span class="pill">${escapeHTML(item.difficulty || "Difficulty not specified")}</span></div>
    <h2>${escapeHTML(item.name)}</h2><p>${escapeHTML(item.description || "")}</p>${download}
  </section>`;
  document.body.appendChild(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelector(".close").addEventListener("click", close);
  backdrop.addEventListener("click", event => { if (event.target === backdrop) close(); });
  document.addEventListener("keydown", function esc(event) {
    if (event.key === "Escape") { close(); document.removeEventListener("keydown", esc); }
  });
}

grid.addEventListener("click", event => {
  const card = event.target.closest("[data-id]");
  if (card) openDetails(card.dataset.id);
});
grid.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-id]")) {
    event.preventDefault(); openDetails(event.target.dataset.id);
  }
});
searchInput.addEventListener("input", render);
searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") document.querySelector(".results-section").scrollIntoView({behavior:"smooth"});
});
document.getElementById("year").textContent = new Date().getFullYear();
render();
