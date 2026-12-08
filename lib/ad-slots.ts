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

  /** In-article native unit "SammaPix In-Article" (created 8 Dec 2026). */
  inArticle: "7221585597",

  /** Multiplex "related content" unit "SammaPix Multiplex" (created 8 Dec 2026). */
  multiplex: "7740073305",
} as const;
