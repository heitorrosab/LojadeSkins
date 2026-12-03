const CLIENT_ID_KEY = "lojaSkinsClientId";
const FAVORITES_KEY = "lojaSkinsFavoritos";

function createClientId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  const bytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = [...bytes].map(value => value.toString(16).padStart(2, "0"));
  return `${hex.slice(0, 4).join("")}-${hex.slice(4, 6).join("")}-${hex.slice(6, 8).join("")}-${hex.slice(8, 10).join("")}-${hex.slice(10).join("")}`;
}

export function getClientId() {
  let clientId = localStorage.getItem(CLIENT_ID_KEY);
  if (!clientId) {
    clientId = createClientId();
    localStorage.setItem(CLIENT_ID_KEY, clientId);
  }
  return clientId;
}

export function getLocalFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function saveLocalFavorites(favorites) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

export async function loadCloudFavorites(clientId) {
  const response = await fetch(`/api/state?clientId=${encodeURIComponent(clientId)}`, {
    method: "GET",
    headers: { Accept: "application/json" }
  });
  if (!response.ok) throw new Error("Não foi possível carregar os favoritos do banco de dados.");
  const result = await response.json();
  return Array.isArray(result.favorites) ? result.favorites : null;
}

export async function saveCloudFavorites(clientId, favorites) {
  const response = await fetch("/api/state", {
    method: "PUT",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ clientId, favorites })
  });
  if (!response.ok) throw new Error("Não foi possível salvar os favoritos no banco de dados.");
  return response.json();
}
