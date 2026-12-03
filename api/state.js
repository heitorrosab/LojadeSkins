const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const MAX_FAVORITES = 100;

function send(res, status, payload) {
  return res.status(status).json(payload);
}

function getConfig() {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return { url, serviceKey };
}

async function supabaseRequest(config, path, options = {}) {
  const response = await fetch(`${config.url}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: config.serviceKey,
      Authorization: `Bearer ${config.serviceKey}`,
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(options.headers || {})
    }
  });
  const text = await response.text();
  if (!response.ok) {
    console.error("Supabase request failed:", response.status, text.slice(0, 500));
    throw new Error("Falha ao acessar o banco de dados.");
  }
  return text ? JSON.parse(text) : null;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method !== "GET" && req.method !== "PUT") {
    res.setHeader("Allow", "GET, PUT");
    return send(res, 405, { error: "Método não permitido." });
  }

  const config = getConfig();
  if (!config) return send(res, 503, { error: "Banco de dados ainda não configurado no servidor." });

  try {
    if (req.method === "GET") {
      const clientId = String(req.query?.clientId || "");
      if (!UUID_PATTERN.test(clientId)) return send(res, 400, { error: "Identificador inválido." });
      const rows = await supabaseRequest(
        config,
        `app_states?select=state&client_id=eq.${encodeURIComponent(clientId)}&limit=1`
      );
      const state = rows?.[0]?.state;
      return send(res, 200, { favorites: Array.isArray(state?.favorites) ? state.favorites : null });
    }

    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const clientId = String(body?.clientId || "");
    const favorites = body?.favorites;
    if (!UUID_PATTERN.test(clientId)) return send(res, 400, { error: "Identificador inválido." });
    if (!Array.isArray(favorites) || favorites.length > MAX_FAVORITES || !favorites.every(item => typeof item === "string" && item.length <= 80)) {
      return send(res, 400, { error: "Lista de favoritos inválida." });
    }

    await supabaseRequest(config, "app_states?on_conflict=client_id", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({
        client_id: clientId,
        state: { favorites: [...new Set(favorites)] },
        updated_at: new Date().toISOString()
      })
    });
    return send(res, 200, { ok: true, saved: favorites.length });
  } catch (error) {
    console.error("API state error:", error.message);
    return send(res, 500, { error: "Erro ao comunicar com o banco de dados." });
  }
}
