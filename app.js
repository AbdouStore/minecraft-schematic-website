// AbdouStore starter website
// Add or edit builds in the BUILDS list below. See README.md for instructions.

const BUILDS = [
  {
    id: "compact-iron-farm", name: "Compact Iron Farm", category: "farm",
    description: "A compact iron farm concept for a practical survival world. Check the version and build notes before using.",
    version: "1.20–1.21", difficulty: "Easy", size: "Small", status: "free",
    icon: "⚙", art: ["#34583b","#182d20"], featured: true,
    materials: [["Stone blocks", "180"],["Glass", "48"],["Beds", "3"],["Hoppers", "9"],["Chests", "4"]],
    notes: "Demo entry: replace this description and materials with details for your own tested build.",
    download: ""
  },
  {
    id: "starter-cabin", name: "Forest Starter Cabin", category: "base",
    description: "A cosy starter home with a small footprint, storage space and a simple forest palette.",
    version: "1.20+", difficulty: "Easy", size: "Small", status: "free",
    icon: "⌂", art: ["#526343","#24352a"], featured: true,
    materials: [["Spruce planks", "160"],["Stripped logs", "42"],["Cobblestone", "64"],["Glass panes", "18"],["Lanterns", "6"]],
    notes: "Demo entry: add your own screenshots and exact material counts.",
    download: ""
  },
  {
    id: "automatic-smelter", name: "Automatic Smelter", category: "redstone",
    description: "A useful item-processing setup to help organise large mining and gathering sessions.",
    version: "1.20+", difficulty: "Medium", size: "Medium", status: "free",
    icon: "▦", art: ["#58624a","#26332b"], featured: true,
    materials: [["Furnaces", "16"],["Hoppers", "34"],["Chests", "12"],["Building blocks", "96"],["Redstone dust", "24"]],
    notes: "Demo entry: verify the design and counts before publishing a real download.",
    download: ""
  },
  {
    id: "cliffside-base", name: "Cliffside Survival Base", category: "base",
    description: "A layered base concept built into a rocky landscape, with room for storage and crafting.",
    version: "1.20+", difficulty: "Medium", size: "Large", status: "free",
    icon: "▱", art: ["#405c50","#1c302b"], featured: false,
    materials: [["Stone bricks", "320"],["Spruce logs", "96"],["Glass", "72"],["Lanterns", "20"],["Leaves", "48"]],
    notes: "Demo entry: replace with your own build notes, dimensions and screenshots.",
    download: ""
  },
  {
    id: "gold-farm", name: "Nether Gold Farm", category: "farm",
    description: "A larger farm concept for players who want to collect gold and experience in the Nether.",
    version: "1.20–1.21", difficulty: "Hard", size: "Large", status: "premium",
    icon: "✧", art: ["#78613a","#30271d"], featured: false,
    materials: [["Magma blocks", "450"],["Hoppers", "64"],["Trapdoors", "96"],["Glass", "120"],["Building blocks", "220"]],
    notes: "Demo premium listing. No payment is connected in this starter version.",
    download: ""
  },
  {
    id: "redstone-door", name: "Hidden Redstone Door", category: "redstone",
    description: "A concealed entrance concept for secret rooms, hidden storage and base details.",
    version: "1.20+", difficulty: "Medium", size: "Small", status: "free",
    icon: "▣", art: ["#43594d","#1b2d26"], featured: false,
    materials: [["Sticky pistons", "8"],["Redstone dust", "18"],["Repeaters", "4"],["Observers", "2"],["Building blocks", "64"]],
    notes: "Demo entry: test the mechanism in your target Minecraft version before publishing.",
    download: ""
  }
];

const grid = document.getElementById("buildGrid");
const searchInput = document.getElementById("searchInput");
const filterRow = document.getElementById("filterRow");
const resultsLabel = document.getElementById("resultsLabel");
const emptyState = document.getElementById("emptyState");
const modal = document.getElementById("detailModal");
const modalContent = document.getElementById("modalContent");
let activeFilter = "all";
let searchTerm = "";
let sortMode = "featured";

const categoryNames = {farm:"Farm",base:"Base",redstone:"Redstone"};
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function artMarkup(build, extraClass="") {
  return `<div class="placeholder-art ${extraClass}" style="--art1:${build.art[0]};--art2:${build.art[1]}"><span class="placeholder-icon">${escapeHTML(build.icon)}</span></div>`;
}
function cardMarkup(build) {
  const status = build.status === "premium" ? '<span class="tag premium">Premium</span>' : '<span class="tag free">Free</span>';
  return `<article class="build-card" tabindex="0" role="button" aria-label="View ${escapeHTML(build.name)} details" data-id="${escapeHTML(build.id)}">
    <div class="card-image">${artMarkup(build)}<div class="card-badges">${status}<span class="tag">${categoryNames[build.category]}</span></div></div>
    <div class="card-content"><div class="card-meta"><span>${categoryNames[build.category]} / ${escapeHTML(build.size)}</span><span class="difficulty">${escapeHTML(build.difficulty)}</span></div>
    <h3>${escapeHTML(build.name)}</h3><p>${escapeHTML(build.description)}</p>
    <div class="card-footer"><strong>${escapeHTML(build.version)}</strong><span>View build <span class="card-arrow">↗</span></span></div></div></article>`;
}
function getVisibleBuilds() {
  let list = BUILDS.filter(b => {
    const matchesFilter = activeFilter === "all" || (activeFilter === "free" ? b.status === "free" : b.category === activeFilter);
    const haystack = `${b.name} ${b.description} ${b.category} ${b.difficulty} ${b.version}`.toLowerCase();
    return matchesFilter && haystack.includes(searchTerm);
  });
  if (sortMode === "name") list.sort((a,b)=>a.name.localeCompare(b.name));
  if (sortMode === "easy") list.sort((a,b)=>["Easy","Medium","Hard"].indexOf(a.difficulty)-["Easy","Medium","Hard"].indexOf(b.difficulty));
  if (sortMode === "featured") list.sort((a,b)=>Number(b.featured)-Number(a.featured));
  return list;
}
function renderBuilds() {
  const visible = getVisibleBuilds();
  grid.innerHTML = visible.map(cardMarkup).join("");
  emptyState.hidden = visible.length !== 0;
  resultsLabel.textContent = `Showing ${visible.length} of ${BUILDS.length} builds`;
  document.getElementById("totalCount").textContent = String(BUILDS.length).padStart(2,"0");
  document.getElementById("allFilterCount").textContent = BUILDS.length;
  filterRow.querySelectorAll("[data-filter]").forEach(btn => btn.classList.toggle("selected", btn.dataset.filter === activeFilter));
}
function openDetails(id) {
  const b = BUILDS.find(item=>item.id===id);
  if (!b) return;
  const status = b.status === "premium" ? '<span class="tag premium">Premium listing</span>' : '<span class="tag free">Free download</span>';
  const materials = b.materials.map(([name,count])=>`<li><span>${escapeHTML(name)}</span><b>${escapeHTML(count)}</b></li>`).join("");
  const downloadButton = b.status === "premium"
    ? '<button class="button button-quiet" type="button" disabled title="Payments are not set up">Premium download — coming later</button>'
    : b.download
      ? `<a class="button button-primary" href="${escapeHTML(b.download)}" target="_blank" rel="noopener">Download schematic ↓</a>`
      : '<button class="button button-primary" type="button" disabled title="Add a download URL in app.js">Download coming soon ↓</button>';
  modalContent.innerHTML = `<div class="detail-hero">${artMarkup(b)}</div><div class="detail-body">
    <div class="detail-topline">${status}<span class="tag">${categoryNames[b.category]}</span><span class="tag">${escapeHTML(b.size)} build</span></div>
    <h2 id="modalTitle">${escapeHTML(b.name)}</h2><p class="detail-description">${escapeHTML(b.description)}</p>
    <div class="detail-facts"><div class="fact"><small>Minecraft version</small><strong>${escapeHTML(b.version)}</strong></div><div class="fact"><small>Difficulty</small><strong>${escapeHTML(b.difficulty)}</strong></div><div class="fact"><small>Build size</small><strong>${escapeHTML(b.size)}</strong></div></div>
    <div class="detail-columns"><div><h3>Materials list</h3><ul class="materials">${materials}</ul></div><div><h3>Build notes</h3><p class="detail-description">${escapeHTML(b.notes)}</p><p class="detail-note">Material quantities are example data until you replace them with your tested build details.</p></div></div>
    <div class="detail-actions">${downloadButton}<button class="button button-quiet" id="copyBuildLink" type="button">Copy page link ↗</button></div>
    <p class="detail-note">This starter catalogue uses illustrative demo entries. Add your own schematic file, screenshots and verified details before sharing.</p>
  </div>`;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("copyBuildLink").addEventListener("click", async () => {
    const url = `${location.origin}${location.pathname}#${b.id}`;
    try { await navigator.clipboard.writeText(url); showToast("Build link copied"); }
    catch { showToast("Copy is unavailable in this browser"); }
  });
}
function closeDetails(){modal.hidden=true;document.body.style.overflow="";}
function showToast(message){const old=document.querySelector(".toast");if(old)old.remove();const t=document.createElement("div");t.className="toast";t.textContent=message;document.body.appendChild(t);setTimeout(()=>t.remove(),2200);}
grid.addEventListener("click",e=>{const card=e.target.closest("[data-id]");if(card)openDetails(card.dataset.id);});
grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-id]")){e.preventDefault();openDetails(e.target.dataset.id);}});
filterRow.addEventListener("click",e=>{const btn=e.target.closest("[data-filter]");if(!btn)return;activeFilter=btn.dataset.filter;renderBuilds();});
searchInput.addEventListener("input",()=>{searchTerm=searchInput.value.trim().toLowerCase();renderBuilds();});
document.getElementById("sortSelect").addEventListener("change",e=>{sortMode=e.target.value;renderBuilds();});
function clearFilters(){activeFilter="all";searchTerm="";searchInput.value="";document.getElementById("sortSelect").value="featured";sortMode="featured";renderBuilds();}
document.getElementById("clearFilters").addEventListener("click",clearFilters);
document.getElementById("emptyClear").addEventListener("click",clearFilters);
document.getElementById("modalClose").addEventListener("click",closeDetails);
modal.addEventListener("click",e=>{if(e.target===modal)closeDetails();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeDetails();if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();searchInput.focus();}});
document.getElementById("year").textContent=new Date().getFullYear();
const mobileMenu=document.getElementById("mobileMenu");
mobileMenu.addEventListener("click",()=>{const nav=document.querySelector(".desktop-nav");const open=nav.classList.toggle("open");mobileMenu.setAttribute("aria-expanded",String(open));});
document.querySelectorAll(".desktop-nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".desktop-nav").classList.remove("open")));
renderBuilds();
if(location.hash){const target=location.hash.slice(1);if(BUILDS.some(b=>b.id===target))openDetails(target);}
