import { useSyncExternalStore } from "react";

// Il file scelto segue l'utente da un tool all'altro.
// Resta solo nella memoria di questa scheda: niente rete, niente salvataggio, sparisce ricaricando.
let pending: { files: File[]; slug: string; at: number; ifFits: boolean } | null = null;

export const HANDOFF_EVENT = "sammapix-handoff";

// ── Il file "in mano": resta nella barra di ricerca finché non lo togli ──────
const NONE: File[] = [];
let kept: File[] = NONE;
const listeners = new Set<() => void>();

export function keepFiles(files: File[]) {
  // Un tool che ne prende solo una parte non deve far perdere gli altri.
  if (files.length && files.every((f) => kept.includes(f))) return;
  kept = files.length ? files : NONE;
  listeners.forEach((l) => l());
}
export function useKeptFiles(): File[] {
  return useSyncExternalStore((l) => { listeners.add(l); return () => { listeners.delete(l); }; }, () => kept, () => NONE);
}

/** I file che un <input accept="..."> prende davvero. Senza accept non si può sapere: nessuno. */
export function filesThatFit(files: File[], accept: string): File[] {
  const rules = accept.toLowerCase().split(",").map((r) => r.trim()).filter(Boolean);
  return files.filter((f) => {
    const name = f.name.toLowerCase();
    // Gli HEIC passano da "image/*" ma quasi nessun browser li legge: servono scritti per nome.
    if (/\.hei[cf]$/.test(name)) return rules.some((r) => /hei[cf]/.test(r));
    return rules.some((r) => (r.startsWith(".") ? name.endsWith(r) : r.endsWith("/*") ? f.type.startsWith(r.slice(0, -1)) : f.type === r));
  });
}

/** ifFits: il tool lo carica solo se sa leggere quel tipo di file (scelto cercando a parole). */
export function setHandoff(files: File[], slug: string, ifFits = false) {
  keepFiles(files);
  pending = { files, slug, at: Date.now(), ifFits };
  // Se quel tool è già la pagina aperta, riparte con questo file.
  window.dispatchEvent(new CustomEvent(HANDOFF_EVENT, { detail: slug }));
}

/** Lo prende una volta sola, e solo il tool per cui è stato scelto. */
export function takeHandoff(slug: string, accept = ""): File[] | null {
  const p = pending;
  if (!p || p.slug !== slug) return null;
  pending = null;
  if (Date.now() - p.at >= 60_000) return null;
  const files = p.ifFits ? filesThatFit(p.files, accept) : p.files;
  return files.length ? files : null;
}
