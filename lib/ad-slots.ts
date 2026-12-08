/**
 * AdSense ad-unit slot IDs.
 *
 * Create the units in the AdSense dashboard (Ads → By ad unit), then paste the
 * `data-ad-slot` number here. One place to manage every placement.
 *
 * Pub id: ca-pub-4145672488138909
 */
export const AD_SLOTS = {
  /** Existing display unit ("SammaPix Blog") — reused for banner/sidebar/in-content. */
  display: "2928846393",

  /**
   * In-article unit (AdSense → Ads → By ad unit → "In-article").
   * Until you create it, this falls back to the display unit (still works).
   */
  inArticle: "2928846393",

  /**
   * Multiplex / "Related content" unit (AdSense → Ads → By ad unit → "Multiplex").
   * Leave EMPTY until the unit exists — the Multiplex block stays hidden so we
   * never render a broken/empty grid. Paste the slot number to switch it on.
   */
  multiplex: "",
} as const;
