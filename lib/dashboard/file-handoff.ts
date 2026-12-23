// Il file scelto nella Home della dashboard segue l'utente fino al tool.
// Resta solo nella memoria di questa scheda: niente rete, niente salvataggio.
export const HANDOFF_EVENT = "sammapix-handoff";
let pending: { files: File[]; slug: string; at: number } | null = null;

export function setHandoff(files: File[], slug: string) {
  pending = { files, slug, at: Date.now() };
  // Se quel tool è già la pagina aperta, riparte con questo file.
  window.dispatchEvent(new CustomEvent(HANDOFF_EVENT, { detail: slug }));
}

/** Lo prende una volta sola, e solo il tool per cui è stato scelto. */
export function takeHandoff(slug: string): File[] | null {
  const p = pending;
  if (!p || p.slug !== slug) return null;
  pending = null;
  return Date.now() - p.at < 60_000 ? p.files : null;
}
