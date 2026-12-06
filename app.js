(function () {
  function initializeAbdouStore() {

    // ==========================================
    // ABDOUSTORE SCHEMATICS
    // ==========================================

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

    // ==========================================
    // LOCAL STORAGE
    // ==========================================

    function readStorage(key, fallback) {
      try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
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

    if (
      !downloadCounts ||
      typeof downloadCounts !== "object" ||
      Array.isArray(downloadCounts)
    ) {
      downloadCounts = {};
    }

    let favoritesOnly = false;
    let activeCategory = "All";

    // ==========================================
    // UTILITIES
    // ==========================================

    const escapeHTML = value =>
      String(value ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c]));

    const fileURL = path => {
      if (!path) return "";
      if (/^https?:\/\//i.test(path)) return path;

      return SITE_BASE + String(path).split("/")
        .map(part => encodeURIComponent(part))
        .join("/");
    };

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

    // ==========================================
    // DYNAMIC STYLES
    // ==========================================

    function addStyles() {
      if (document.getElementById("abdouEnhancementStyles")) return;

      const style = document.createElement("style");
      style.id = "abdouEnhancementStyles";

      style.textContent = `
        html { scroll-behavior:smooth; }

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
          transition:.2s;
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
          transition:.2s;
        }

        .favorites-filter:hover,
        .favorites-filter.active {
          background:#76d58a;
          color:#0b180e;
          border-color:#76d58a;
        }

        .category-navigation {
          display:flex;
          flex-wrap:wrap;
          gap:8px;
          margin:0 0 18px;
        }

        .category-chip {
          border:1px solid #35483a;
          border-radius:999px;
          background:#111a14;
          color:#aab9ad;
          padding:9px 14px;
          font:11px var(--sans);
          cursor:pointer;
          transition:.2s;
        }

        .category-chip:hover,
        .category-chip.active {
          background:#76d58a;
          border-color:#76d58a;
          color:#0b180e;
        }

        .card-image { position:relative; }

        .card-image img {
          opacity:0;
          transition:opacity .35s ease,transform .45s ease;
        }

        .card-image img.loaded { opacity:1; }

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
          transition:.2s;
        }

        .card-favorite:hover,
        .card-favorite.active {
          background:#76d58a;
          color:#0b180e;
          border-color:#76d58a;
        }

        .details-button {
          display:inline-flex;
          align-items:center;
          justify-content:center;
          margin-top:14px;
          padding:9px 12px;
          border:1px solid #49634f;
          border-radius:8px;
          background:transparent;
          color:#dce9df;
          font:11px var(--sans);
          font-weight:700;
          cursor:pointer;
          transition:.2s;
        }

        .details-button:hover {
          background:#76d58a;
          color:#0b180e;
        }

        .card-downloads,
        .detail-download-count {
          display:block;
          margin-top:11px;
          color:#91a096;
          font:10px var(--mono);
        }

        .abdou-hero {
          position:relative;
          overflow:hidden;
          isolation:isolate;
          margin:0 0 34px;
          padding:clamp(34px,7vw,76px);
          border:1px solid #294331;
          border-radius:22px;
          background:radial-gradient(ellipse at 80% 20%,#245a35 0%,transparent 42%),linear-gradient(135deg,#101b13,#14251a 58%,#0d1510);
        }

        .abdou-hero::before {
          content:"";
          position:absolute;
          z-index:-1;
          width:260px;
          height:260px;
          right:5%;
          top:-90px;
          border:1px solid #76d58a45;
          border-radius:50%;
          box-shadow:0 0 70px #49b86b22;
          animation:heroFloat 8s ease-in-out infinite alternate;
        }

        .hero-kicker {
          color:#91dba1;
          font:11px var(--mono);
          letter-spacing:2px;
          text-transform:uppercase;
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

        .hero-actions {
          display:flex;
          flex-wrap:wrap;
          gap:12px;
          margin-top:24px;
        }

        .hero-button {
          display:inline-flex;
          align-items:center;
          justify-content:center;
          padding:12px 18px;
          border-radius:9px;
          text-decoration:none;
          font-weight:800;
          font-size:13px;
          transition:transform .2s;
        }

        .hero-button.primary {
          background:#76d58a;
          color:#0b180e;
        }

        .hero-button.secondary {
          border:1px solid #46614c;
          color:#e5f1e7;
        }

        .hero-button:hover { transform:translateY(-3px); }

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

        .abdou-reveal {
          opacity:0;
          transform:translateY(22px);
          transition:opacity .65s ease,transform .65s ease;
        }

        .abdou-reveal.is-visible {
          opacity:1;
          transform:translateY(0);
        }

        .abdou-cursor-dot,
        .abdou-cursor-ring {
          position:fixed;
          left:0;
          top:0;
          z-index:99999;
          pointer-events:none;
          border-radius:50%;
          opacity:0;
          transform:translate(-50%,-50%);
        }

        .abdou-cursor-dot {
          width:5px;
          height:5px;
          background:#9af0aa;
        }

        .abdou-cursor-ring {
          width:30px;
          height:30px;
          border:1px solid #76d58a99;
          transition:width .18s,height .18s;
        }

        .abdou-cursor-ring.hovering {
          width:48px;
          height:48px;
        }

        body.abdou-cursor-active,
        body.abdou-cursor-active a,
        body.abdou-cursor-active button {
          cursor:none !important;
        }

        @keyframes heroFloat {
          from { transform:translate(0,0) rotate(0); }
          to { transform:translate(-18px,18px) rotate(12deg); }
        }

        @media (max-width:760px) {
          .featured-grid { grid-template-columns:1fr; }
          .featured-card {
            display:grid;
            grid-template-columns:110px 1fr;
            align-items:center;
          }
          .featured-card img {
            height:100%;
            min-height:90px;
          }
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

        @media (prefers-reduced-motion:reduce) {
          .abdou-reveal {
            opacity:1;
            transform:none;
            transition:none;
          }
          .abdou-cursor-dot,
          .abdou-cursor-ring { display:none !important; }
        }
      `;

      document.head.appendChild(style);
    }

    // ==========================================
    // DYNAMIC CONTROLS
    // ==========================================

    function createEnhancements() {
      if (!resultsSection || document.getElementById("abdouTools")) return;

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

        <nav class="category-navigation"
          id="categoryNavigation"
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

          <button type="button" id="favoritesFilter"
            class="favorites-filter">☆ Favorites</button>
        </div>
      `;

      resultsSection.insertBefore(tools, resultsSection.firstChild);
    }

    // ==========================================
    // HOMEPAGE / FEATURED BUILDS
    // ==========================================

    const FEATURED_IDS = [
      "insane-1000-furnace-glass-farm",
      "quartz-stash",
      "copper-base"
    ];

    function createHomepageSections() {
      if (!resultsSection || !resultsSection.parentNode) return;

      if (!document.getElementById("abdouHero")) {
        const hero = document.createElement("section");
        hero.id = "abdouHero";
        hero.className = "abdou-hero abdou-reveal";

        hero.innerHTML = `
          <div class="hero-kicker">ABDOUSTORE · MINECRAFT SCHEMATICS</div>
          <h1>Build smarter.<br><span>Build bigger.</span></h1>
          <p>Discover useful farms, bases and stashes. Browse the collection and get your next Minecraft build started.</p>
          <div class="hero-actions">
            <a class="hero-button primary" href="#buildGrid">Explore schematics ↓</a>
            <a class="hero-button secondary"
              href="https://discord.gg/7UTFCAQXg"
              target="_blank" rel="noopener">Join our Discord</a>
          </div>
        `;

        resultsSection.parentNode.insertBefore(hero, resultsSection);
      }

      if (!document.getElementById("featuredSection")) {
        const section = document.createElement("section");
        section.id = "featuredSection";
        section.className = "featured-section abdou-reveal";

        section.innerHTML = `
          <div class="featured-heading">
            <h2>Featured builds</h2>
            <span>HAND-PICKED FROM ABDOUSTORE</span>
          </div>
          <div class="featured-grid" id="featuredGrid"></div>
        `;

        resultsSection.parentNode.insertBefore(section, resultsSection);
      }

      renderFeatured();
    }

    function renderFeatured() {
      const target = document.getElementById("featuredGrid");
      if (!target) return;

      const items = FEATURED_IDS
        .map(id => SCHEMATICS.find(item => item.id === id))
        .filter(Boolean);

      target.innerHTML = items.map(item => `
        <article class="featured-card abdou-reveal"
          tabindex="0" role="button"
          data-featured-id="${escapeHTML(item.id)}"
          aria-label="View ${escapeHTML(item.name)} details">
          <img src="${escapeHTML(fileURL(item.image))}"
            alt="${escapeHTML(item.name)} preview" loading="lazy">
          <div class="featured-card-copy">
            <small>FEATURED · ${escapeHTML(item.category)}</small>
            <h3>${escapeHTML(item.name)}</h3>
          </div>
        </article>
      `).join("");

      target.querySelectorAll("img").forEach(img => {
        img.addEventListener("error", () => {
          img.style.display = "none";
        }, { once: true });
      });

      observeRevealElements(target);
    }

    // ==========================================
    // SCROLL ANIMATIONS
    // ==========================================

    function observeRevealElements(root = document) {
      const elements = root.querySelectorAll
        ? root.querySelectorAll(".abdou-reveal, .build-card")
        : [];

      if (
        !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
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
        }, {
          threshold: 0.08,
          rootMargin: "0px 0px -35px 0px"
        });
      }

      elements.forEach(element => {
        if (!element.classList.contains("is-visible")) {
          window.abdouRevealObserver.observe(element);
        }
      });
    }

    // ==========================================
    // CUSTOM CURSOR
    // ==========================================

    function setupCustomCursor() {
      if (
        !window.matchMedia("(pointer: fine)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) return;

      const dot = document.createElement("span");
      const ring = document.createElement("span");

      dot.className = "abdou-cursor-dot";
      ring.className = "abdou-cursor-ring";

      document.body.append(dot, ring);
      document.body.classList.add("abdou-cursor-active");

      document.addEventListener("mousemove", event => {
        dot.style.left = `${event.clientX}px`;
        dot.style.top = `${event.clientY}px`;
        ring.style.left = `${event.clientX}px`;
        ring.style.top = `${event.clientY}px`;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }, { passive: true });

      document.addEventListener("mouseover", event => {
        if (event.target.closest("a,button,.build-card,.featured-card,select")) {
          ring.classList.add("hovering");
        } else {
          ring.classList.remove("hovering");
        }
      });
    }

    // ==========================================
    // PAGE TRANSITIONS
    // ==========================================

    function setupPageTransitions() {
      requestAnimationFrame(() =>
        document.body.classList.add("abdou-page-ready")
      );

      document.addEventListener("click", event => {
        const link = event.target.closest("a[href]");

        if (
          !link ||
          link.target === "_blank" ||
          link.hasAttribute("download") ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey
        ) return;

        const href = link.getAttribute("href");

        if (
          !href ||
          href.startsWith("#") ||
          href.startsWith("mailto:") ||
          href.startsWith("tel:") ||
          href.startsWith("javascript:")
        ) return;

        const destination = new URL(link.href, location.href);
        if (destination.origin !== location.origin) return;

        event.preventDefault();
        document.body.classList.add("abdou-page-leaving");

        setTimeout(() => {
          location.href = destination.href;
        }, 180);
      });
    }

    // ==========================================
    // SEARCH
    // ==========================================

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

        return Object.values(searchable).some(value =>
          String(value ?? "").toLowerCase().includes(token)
        );
      });
    }

    // ==========================================
    // CATEGORIES
    // ==========================================

    function updateCategoryButtons() {
      const nav = document.getElementById("categoryNavigation");
      if (!nav) return;

      const categories = [
        "All",
        ...new Set(SCHEMATICS.map(item => item.category).filter(Boolean))
      ];

      nav.innerHTML = categories.map(category => `
        <button type="button"
          class="category-chip ${activeCategory === category ? "active" : ""}"
          data-category="${escapeHTML(category)}"
          aria-pressed="${activeCategory === category}">
          ${escapeHTML(category)}
        </button>
      `).join("");
    }

    // ==========================================
    // STATISTICS
    // ==========================================

    function updateStatistics() {
      const categories = new Set(
        SCHEMATICS.map(item => item.category).filter(Boolean)
      );

      const schematicStat = document.getElementById("statSchematics");
      const categoryStat = document.getElementById("statCategories");
      const downloadStat = document.getElementById("statDownloads");

      if (schematicStat) schematicStat.textContent = SCHEMATICS.length;
      if (categoryStat) categoryStat.textContent = categories.size;

      if (downloadStat) {
        downloadStat.textContent = getTotalDownloads().toLocaleString();
      }
    }

    // ==========================================
    // FAVORITES
    // ==========================================

    function updateFavoritesButton() {
      const button = document.getElementById("favoritesFilter");
      if (!button) return;

      button.classList.toggle("active", favoritesOnly);

      button.textContent = favoritesOnly
        ? "★ Showing favorites"
        : "☆ Favorites";
    }

    function toggleFavorite(id) {
      if (favorites.includes(id)) {
        favorites = favorites.filter(itemId => itemId !== id);
      } else {
        favorites.push(id);
      }

      saveStorage(STORAGE.favorites, favorites);
      render();
    }

    // ==========================================
    // SCHEMATIC CARDS
    // ==========================================

    function cardMarkup(item) {
      const isFavorite = favorites.includes(item.id);

      const picture = item.image
        ? `<img src="${escapeHTML(fileURL(item.image))}"
            alt="${escapeHTML(item.name)} preview" loading="lazy">`
        : `<div class="card-placeholder">▦</div>`;

      const description = item.description
        ? `<p>${escapeHTML(item.description)}</p>`
        : "";

      const downloads = getDownloadCount(item.id);

      const downloadInfo = downloads > 0
        ? `<span class="card-downloads">↓ ${downloads} download clicks</span>`
        : "";

      return `
        <article class="build-card abdou-reveal"
          tabindex="0" role="button"
          data-id="${escapeHTML(item.id)}"
          aria-label="View ${escapeHTML(item.name)} details">

          <div class="card-image">
            ${picture}
            <button type="button"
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
            </div>

            <h3>${escapeHTML(item.name)}</h3>
            ${description}
            ${downloadInfo}

            <button type="button" class="details-button"
              data-details-id="${escapeHTML(item.id)}">
              View details →
            </button>
          </div>
        </article>
      `;
    }

    function setupImages(container) {
      if (!container) return;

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
          if (img.naturalWidth > 0) loaded();
          else failed();
        }
      });
    }

    // ==========================================
    // RENDER SCHEMATICS
    // ==========================================

    function render() {
      if (!grid || !searchInput) return;

      const term = searchInput.value.trim().toLowerCase();

      let matches = SCHEMATICS.filter(item => {
        const searchMatches = matchesSearch(item, term);
        const favoriteMatches =
          !favoritesOnly || favorites.includes(item.id);
        const categoryMatches =
          activeCategory === "All" || item.category === activeCategory;

        return searchMatches && favoriteMatches && categoryMatches;
      });

      const sortControl = document.getElementById("sortSelect");
      const sortMode = sortControl ? sortControl.value : "default";

      if (sortMode === "az") {
        matches.sort((a, b) => a.name.localeCompare(b.name));
      }

      if (sortMode === "za") {
        matches.sort((a, b) => b.name.localeCompare(a.name));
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

      if (resultsCount) {
        resultsCount.textContent =
          `${matches.length} ${matches.length === 1 ? "schematic" : "schematics"}`;
      }

      if (resultsTitle) {
        if (favoritesOnly) {
          resultsTitle.textContent = "Your Favorites";
        } else {
          resultsTitle.textContent = term ? "Search Results" : "Schematics";
        }
      }

      if (emptyState) emptyState.hidden = matches.length > 0;

      if (matches.length === 0 && emptyTitle && emptyMessage) {
        if (favoritesOnly && favorites.length === 0) {
          emptyTitle.textContent = "No favorites yet";
          emptyMessage.textContent =
            "Click the star on any schematic to save it here.";
        } else if (favoritesOnly) {
          emptyTitle.textContent = "No matching favorites";
          emptyMessage.textContent = "Try another search term.";
        } else if (SCHEMATICS.length === 0) {
          emptyTitle.textContent = "No schematics added yet";
          emptyMessage.textContent =
            "Your schematic library is empty for now.";
        } else {
          emptyTitle.textContent = "No matching schematics";
          emptyMessage.textContent = "Try another search term.";
        }
      }

      updateStatistics();
      updateFavoritesButton();
      updateCategoryButtons();
      observeRevealElements(grid);
    }

    // ==========================================
    // SCHEMATIC DETAILS POPUP
    // ==========================================

    function openDetails(id) {
      const item = SCHEMATICS.find(entry => entry.id === id);
      if (!item) return;

      document.querySelectorAll(".detail-backdrop")
        .forEach(node => node.remove());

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

          <button type="button" class="close"
            aria-label="Close">×</button>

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
            Download clicks:
            <span>${getDownloadCount(item.id)}</span>
          </p>

          ${download}
        </section>
      `;

      document.body.appendChild(backdrop);

      const close = () => backdrop.remove();

      backdrop.querySelector(".close")
        .addEventListener("click", close);

      backdrop.addEventListener("click", event => {
        if (event.target === backdrop) close();
      });

      backdrop.addEventListener("keydown", event => {
        if (event.key === "Escape") close();
      });

      backdrop.querySelector("img")?.addEventListener("error", event => {
        event.target.style.display = "none";
      });

      backdrop.querySelector(".detail")
        ?.setAttribute("tabindex", "-1");

      backdrop.querySelector(".detail")?.focus();
    }

    // ==========================================
    // CLICK EVENTS
    // ==========================================

    document.addEventListener("click", event => {
      const favoriteButton = event.target.closest("[data-favorite-id]");

      if (favoriteButton) {
        event.preventDefault();
        event.stopPropagation();
        toggleFavorite(favoriteButton.dataset.favoriteId);
        return;
      }

      const categoryButton = event.target.closest("[data-category]");

      if (categoryButton) {
        activeCategory = categoryButton.dataset.category;
        favoritesOnly = false;
        render();
        return;
      }

      // FIX: Favorites filter uses event delegation.
      // This keeps it working even if the button is recreated.
      const favoritesButton = event.target.closest("#favoritesFilter");

      if (favoritesButton) {
        event.preventDefault();
        favoritesOnly = !favoritesOnly;
        render();
        return;
      }

      const detailsButton = event.target.closest("[data-details-id]");

      if (detailsButton) {
        openDetails(detailsButton.dataset.detailsId);
        return;
      }

      const featuredCard = event.target.closest("[data-featured-id]");

      if (featuredCard) {
        openDetails(featuredCard.dataset.featuredId);
        return;
      }

      const card = event.target.closest(".build-card[data-id]");

      if (card) openDetails(card.dataset.id);
    });

    document.addEventListener("keydown", event => {
      if (event.key !== "Enter" && event.key !== " ") return;
      if (event.target.closest("button,a,input,select,textarea")) return;

      const card = event.target.closest(
        ".build-card[data-id], [data-featured-id]"
      );

      if (card) {
        event.preventDefault();
        openDetails(card.dataset.id || card.dataset.featuredId);
      }
    });

    // ==========================================
    // DOWNLOAD COUNTERS
    // ==========================================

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

    // ==========================================
    // SEARCH AND SORT EVENTS
    // ==========================================

    searchInput?.addEventListener("input", render);

    searchInput?.addEventListener("keydown", event => {
      if (event.key === "Enter" && resultsSection) {
        resultsSection.scrollIntoView({ behavior: "smooth" });
      }
    });

    document.getElementById("sortSelect")
      ?.addEventListener("change", render);

    // ==========================================
    // SUPABASE PUBLIC DATA BRIDGE
    // ==========================================

    window.ABDOUSTORE = window.ABDOUSTORE || {};

    window.ABDOUSTORE.replaceSchematics = function (items) {
      if (!Array.isArray(items)) return;

      SCHEMATICS.splice(0, SCHEMATICS.length, ...items);

      favorites = favorites.filter(id =>
        SCHEMATICS.some(item => item.id === id)
      );

      saveStorage(STORAGE.favorites, favorites);

      renderFeatured();
      render();
    };

    // ==========================================
    // START WEBSITE
    // ==========================================

    addStyles();
    createEnhancements();
    createHomepageSections();
    setupCustomCursor();
    setupPageTransitions();

    const yearElement = document.getElementById("year");

    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }

    render();
    observeRevealElements(document);
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initializeAbdouStore,
      { once: true }
    );
  } else {
    initializeAbdouStore();
  }
})();
