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

    const schematics = data.map((item) => ({
      id: item.id,
      name: item.name,
      category: item.category,
      description: item.description || "",
      image: item.image_path,
      download: item.file_path,
      price: item.is_premium ? item.price : 0
    }));

    if (window.ABDOUSTORE?.replaceSchematics) {
      window.ABDOUSTORE.replaceSchematics(schematics);
    } else {
      console.error(
        "AbdouStore: replaceSchematics() is not available. Check app.js."
      );
    }

    console.log("AbdouStore: Schematics loaded from Supabase.");
  } catch (error) {
    console.error("AbdouStore Supabase error:", error.message);
  }
})();
