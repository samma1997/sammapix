// Chiave Google AI dell'utente, lato server. Arriva nell'header della richiesta, si usa e si butta:
// non va mai salvata, scritta nei log o rimandata indietro.
import { AsyncLocalStorage } from "async_hooks";
import { NextResponse } from "next/server";

export const OWN_KEY_HEADER = "x-gemini-key";

/** Chi può usare la propria chiave. È l'unico punto da cambiare se cambia il piano. */
export const canUseOwnKey = (isPro: boolean) => isPro;

export function ownAiKey(headers: Headers, isPro: boolean): string | null {
  const key = headers.get(OWN_KEY_HEADER)?.trim();
  return key && canUseOwnKey(isPro) ? key : null;
}

/** Con la chiave propria non si toccano i crediti. Infinity diventa null nel JSON: nessun contatore. */
export const OWN_QUOTA = { allowed: true, used: 0, remaining: Infinity };

/** Messaggio chiaro quando è la chiave dell'utente a non andare. null = il problema è un altro. */
export function ownKeyProblem(error: unknown): string | null {
  const m = error instanceof Error ? error.message : String(error);
  if (/^(Your Google AI key|Google did not accept)/.test(m)) return m; // già tradotto da lib/server-ops/ai.ts
  if (/\b429\b|quota|RESOURCE_EXHAUSTED/i.test(m)) return "Your Google AI key has reached its limit. Try again later, or remove it to use your SammaPix credits.";
  if (/API[_ ]key|\b401\b|\b403\b|PERMISSION_DENIED|UNAUTHENTICATED/i.test(m)) return "Google did not accept your AI key. Check it in Dashboard, Credits.";
  return null;
}

export function ownKeyResponse(key: string | null, error: unknown): NextResponse | null {
  const problem = key ? ownKeyProblem(error) : null;
  return problem ? NextResponse.json({ error: problem, code: "OWN_KEY" }, { status: 400 }) : null;
}

// Per lib/server-ops/ai.ts, usato da API, MCP e sito: la chiave segue la richiesta senza passare di mano in mano.
const store = new AsyncLocalStorage<string | null>();
export const withAiKey = <T,>(key: string | null, run: () => Promise<T>): Promise<T> => store.run(key, run);
export const currentOwnKey = () => store.getStore() ?? null;
