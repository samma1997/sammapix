// Il file scelto nella Home della dashboard segue l'utente fino al tool.
// Resta solo nella memoria di questa scheda: niente rete, niente salvataggio.
let pending: { files: File[]; slug: string; at: number } | null = null;

export function setHandoff(files: File[], slug: string) {
  pending = { files, slug, at: Date.now() };
}

/** Lo prende una volta sola, e solo il tool per cui è stato scelto. */
export function takeHandoff(slug: string): File[] | null {
  const p = pending;
  if (!p || p.slug !== slug) return null;
  pending = null;
  return Date.now() - p.at < 60_000 ? p.files : null;
}
