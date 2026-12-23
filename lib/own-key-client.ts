// Chiave Google AI dell'utente, lato browser: sta solo qui (localStorage) e parte solo con le richieste AI.
const KEY = "sammapix-own-ai-key";
export const OWN_KEY_SHAPE = /^[\w.-]{20,200}$/;

export function getOwnKey(): string | null {
  try { return localStorage.getItem(KEY); } catch { return null; }
}
export function setOwnKey(key: string | null): void {
  try { if (key) localStorage.setItem(KEY, key); else localStorage.removeItem(KEY); } catch { /* browser senza memoria */ }
}

/** fetch per /api/ai/*: aggiunge la chiave dell'utente, se c'è. */
export function aiFetch(url: string, init: RequestInit = {}): Promise<Response> {
  const key = getOwnKey();
  if (!key) return fetch(url, init);
  const headers = new Headers(init.headers);
  headers.set("x-gemini-key", key);
  return fetch(url, { ...init, headers });
}
