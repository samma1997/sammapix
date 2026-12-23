// Dal link pubblico (/tools/x) alla stessa pagina dentro la dashboard.
// Tutti i tool ci sono: quelli singoli e i "combo" di lib/combos.
export function dashHref(publicHref: string): string {
  return publicHref === "/tools" || publicHref.startsWith("/tools/") ? `/dashboard${publicHref}` : publicHref;
}
