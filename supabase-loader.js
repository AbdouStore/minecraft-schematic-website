(async function () {
  const config = window.ABDOUSTORE_SUPABASE;

  if (!config || !config.url || !config.publishableKey) {
    console.error("AbdouStore: Supabase configuration is missing.");
    return;
  }

  if (!window.supabase) {
    console.error("AbdouStore: Supabase library is not loaded.");
    return;
  }

  const client = window.supabase.createClient(
    config.url,
    config.publishableKey
  );

  window.ABDOUSTORE_DB = client;

  function getPublicFileUrl(path) {
    if (!path) return "";

    if (/^https?:\/\//i.test(path)) return path;

    const { data } = client.storage
      .from("schematics")
      .getPublicUrl(path);

    return data.publicUrl;
  }

  const knownIds = {
    "Quartz Stash": "quartz-stash",
    "Insane 1000 Furnace Glass Farm": "insane-1000-furnace-glass-farm",
    "Copper Base": "copper-base",
    "Simple and Easy Super Smelter": "simple-super-smelter",
    "Beginner Bamboo Farm": "beginner-bamboo-farm",
    "Wensstt Boneblock Crafter": "wensstt-boneblock-crafter",
    "Wensstt 10 Mod Bonemeal Tower": "wensstt-bonemeal-tower",
    "Sugarcane Farm": "sugarcane-farm",
    "100 Mod Mossy Cobblestone Farm": "100-mod-mossy-cobblestone-farm",
    "6 Mod Berry Farm": "6-mod-berry-farm"
  };

  function getSchematicId(item) {
    return knownIds[item.name] ||
      String(item.name)
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
  }

  try {
    const { data, error } = await client
      .from("schematics")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });

    if (error) throw error;

    if (!data || data.length === 0) {
      console.log("AbdouStore: No published schematics found.");
      return;
    }

    const schematics = data.map(item => ({
      id: getSchematicId(item),
      name: item.name,
      category: item.category,
      description: item.description || "",
      image: getPublicFileUrl(item.image_path),
      download: getPublicFileUrl(item.file_path),
      price: item.is_premium ? item.price : 0
    }));

    if (window.ABDOUSTORE?.replaceSchematics) {
      window.ABDOUSTORE.replaceSchematics(schematics);
      console.log("AbdouStore: Schematics loaded successfully.");
    } else {
      console.error("AbdouStore: replaceSchematics() is unavailable.");
    }

  } catch (error) {
    console.error("AbdouStore Supabase error:", error.message);
  }
})();
