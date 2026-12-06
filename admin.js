
(() => {
  "use strict";

  const CONFIG = window.ABDOUSTORE_SUPABASE;
  const supabaseLibrary = window.supabase;

  if (!CONFIG || !supabaseLibrary) {
    alert("Supabase configuration or library is missing. Check admin.html.");
    return;
  }

  const db = supabaseLibrary.createClient(
    CONFIG.url,
    CONFIG.publishableKey
  );

  const $ = (id) => document.getElementById(id);

  const loginSection = $("loginSection");
  const dashboardSection = $("dashboardSection");
  const loginForm = $("loginForm");
  const schematicForm = $("schematicForm");
  const schematicsList = $("schematicsList");

  let schematics = [];

  function showMessage(element, message, type = "") {
    element.textContent = message;
    element.className = `message ${type}`;
  }

  function showDashboard(isLoggedIn) {
    loginSection.hidden = isLoggedIn;
    dashboardSection.hidden = !isLoggedIn;
  }

  function safeText(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  async function checkSession() {
    const { data, error } = await db.auth.getSession();

    if (error) {
      showMessage($("loginMessage"), error.message, "error");
      showDashboard(false);
      return;
    }

    showDashboard(Boolean(data.session));

    if (data.session) {
      await loadSchematics();
    }
  }

  // LOGIN
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const button = $("loginButton");
    const email = $("email").value.trim();
    const password = $("password").value;

    button.disabled = true;
    button.textContent = "Signing in...";

    showMessage($("loginMessage"), "");

    const { data, error } = await db.auth.signInWithPassword({
      email,
      password
    });

    button.disabled = false;
    button.textContent = "Sign in";

    if (error) {
      showMessage(
        $("loginMessage"),
        "Login failed: " + error.message,
        "error"
      );
      return;
    }

    if (!data.session) {
      showMessage($("loginMessage"), "No active session found.", "error");
      return;
    }

    showDashboard(true);
    await loadSchematics();
  });

  // LOGOUT
  $("logoutButton").addEventListener("click", async () => {
    const { error } = await db.auth.signOut();

    if (error) {
      alert("Logout failed: " + error.message);
      return;
    }

    showDashboard(false);
    loginForm.reset();
  });

  // PREMIUM PRICE FIELD
  $("schematicPremium").addEventListener("change", () => {
    $("priceGroup").hidden = !$("schematicPremium").checked;
  });

  // UPLOAD FILE
  async function uploadFile(file, folder) {
    if (!file) return null;

    const safeName = file.name
      .replace(/[^a-zA-Z0-9._-]/g, "-")
      .replace(/-+/g, "-");

    const path = `${folder}/${crypto.randomUUID()}-${safeName}`;

    const { error } = await db.storage
      .from("schematics")
      .upload(path, file, {
        cacheControl: "3600",
        upsert: false
      });

    if (error) throw error;

    return path;
  }

  // LOAD SCHEMATICS
  async function loadSchematics() {
    schematicsList.innerHTML = "<p>Loading schematics...</p>";

    const { data, error } = await db
      .from("schematics")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      schematicsList.innerHTML =
        `<p class="message error">${safeText(error.message)}</p>`;
      return;
    }

    schematics = data || [];

    $("schematicCount").textContent =
      `${schematics.length} schematic${schematics.length === 1 ? "" : "s"}`;

    renderSchematics();
  }

  // DISPLAY SCHEMATICS
  function renderSchematics() {
    if (!schematics.length) {
      schematicsList.innerHTML = "<p>No schematics found yet.</p>";
      return;
    }

    schematicsList.innerHTML = schematics.map((item) => `
      <div class="schematic-row">
        <div class="schematic-info">
          <h3>${safeText(item.name)}</h3>
          <p>${safeText(item.category)} · ${
            item.is_premium ? "Premium" : "Free"
          }</p>
          <span class="status-label ${
            item.published ? "" : "unpublished"
          }">
            ${item.published ? "Published" : "Unpublished"}
          </span>
        </div>

        <div class="schematic-actions">
          <button type="button" data-edit="${item.id}">
            Edit
          </button>

          <button type="button" class="secondary-button"
            data-toggle="${item.id}">
            ${item.published ? "Unpublish" : "Publish"}
          </button>

          <button type="button" class="delete-button"
            data-delete="${item.id}">
            Delete
          </button>
        </div>
      </div>
    `).join("");
  }

  // ADD OR UPDATE SCHEMATIC
  schematicForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const button = $("saveSchematicButton");
    const message = $("formMessage");

    button.disabled = true;
    button.textContent = "Saving...";
    showMessage(message, "");

    try {
      const id = $("schematicId").value;
      const existing = schematics.find(
        (item) => String(item.id) === String(id)
      );

      const imageFile = $("schematicImage").files[0];
      const schematicFile = $("schematicFile").files[0];

      if (!existing && !imageFile) {
        throw new Error("Please choose a preview image.");
      }

      if (!existing && !schematicFile) {
        throw new Error("Please choose a .litematic file.");
      }

      if (imageFile && !imageFile.type.startsWith("image/")) {
        throw new Error("The preview must be an image.");
      }

      if (schematicFile &&
          !schematicFile.name.toLowerCase().endsWith(".litematic")) {
        throw new Error("The schematic file must end in .litematic.");
      }

      const imagePath = imageFile
        ? await uploadFile(imageFile, "images")
        : existing?.image_path;

      const filePath = schematicFile
        ? await uploadFile(schematicFile, "files")
        : existing?.file_path;

      const isPremium = $("schematicPremium").checked;
      const price = isPremium
        ? Number($("schematicPrice").value || 0)
        : 0;

      const record = {
        name: $("schematicName").value.trim(),
        description: $("schematicDescription").value.trim(),
        category: $("schematicCategory").value,
        image_path: imagePath,
        file_path: filePath,
        is_premium: isPremium,
        price,
        published: $("schematicPublished").checked
      };

      if (!record.name) {
        throw new Error("Enter a schematic name.");
      }

      if (!record.image_path || !record.file_path) {
        throw new Error("An image and schematic file are required.");
      }

      let result;

      if (existing) {
        result = await db
          .from("schematics")
          .update(record)
          .eq("id", existing.id);
      } else {
        result = await db
          .from("schematics")
          .insert(record);
      }

      if (result.error) throw result.error;

      showMessage(message, "Schematic saved successfully!", "success");

      resetForm();
      await loadSchematics();

    } catch (error) {
      showMessage(message, error.message, "error");
    } finally {
      button.disabled = false;
      button.textContent = "Save schematic";
    }
  });

  // EDIT BUTTON
  function editSchematic(id) {
    const item = schematics.find(
      (schematic) => String(schematic.id) === String(id)
    );

    if (!item) return;

    $("schematicId").value = item.id;
    $("schematicName").value = item.name || "";
    $("schematicDescription").value = item.description || "";
    $("schematicCategory").value = item.category || "";
    $("schematicPremium").checked = Boolean(item.is_premium);
    $("schematicPrice").value = item.price || "";
    $("schematicPublished").checked = Boolean(item.published);

    $("priceGroup").hidden = !item.is_premium;

    $("formTitle").textContent = "Edit schematic";
    $("saveSchematicButton").textContent = "Update schematic";
    $("cancelEditButton").hidden = false;

    $("schematicForm").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  // RESET FORM
  function resetForm() {
    schematicForm.reset();

    $("schematicId").value = "";
    $("priceGroup").hidden = true;
    $("formTitle").textContent = "Add a new schematic";
    $("saveSchematicButton").textContent = "Save schematic";
    $("cancelEditButton").hidden = true;
    showMessage($("formMessage"), "");
  }

  $("cancelEditButton").addEventListener("click", resetForm);

  // PUBLISH / UNPUBLISH
  async function togglePublished(id) {
    const item = schematics.find(
      (schematic) => String(schematic.id) === String(id)
    );

    if (!item) return;

    const { error } = await db
      .from("schematics")
      .update({ published: !item.published })
      .eq("id", item.id);

    if (error) {
      alert("Could not update: " + error.message);
      return;
    }

    await loadSchematics();
  }

  // DELETE
  async function deleteSchematic(id) {
    const item = schematics.find(
      (schematic) => String(schematic.id) === String(id)
    );

    if (!item) return;

    const confirmed = confirm(
      `Delete "${item.name}"? This cannot be undone.`
    );

    if (!confirmed) return;

    const { error } = await db
      .from("schematics")
      .delete()
      .eq("id", item.id);

    if (error) {
      alert("Could not delete: " + error.message);
      return;
    }

    await loadSchematics();
  }

  // BUTTON EVENTS
  schematicsList.addEventListener("click", (event) => {
    const editButton = event.target.closest("[data-edit]");
    const toggleButton = event.target.closest("[data-toggle]");
    const deleteButton = event.target.closest("[data-delete]");

    if (editButton) {
      editSchematic(editButton.dataset.edit);
    }

    if (toggleButton) {
      togglePublished(toggleButton.dataset.toggle);
    }

    if (deleteButton) {
      deleteSchematic(deleteButton.dataset.delete);
    }
  });

  // AUTH STATE
  db.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_OUT") {
      showDashboard(false);
    }
  });

  checkSession();
})();

