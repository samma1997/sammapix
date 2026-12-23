// Consigli costruiti solo su quello che l'utente fa in questo browser (lib/dashboard/tool-history).
// Una catena si propone solo se quei tool sono stati usati di seguito almeno 2 volte.
import type { NodeKind } from "@/lib/studio/nodes";
import type { Persona } from "@/types/persona";
import { getPairs, getUses } from "./tool-history";

export type ChainStep = { kind: NodeKind; config?: Record<string, unknown> };
const MIN = 2; // sotto due volte non è un'abitudine
const MAX_STEPS = 3; // i blocchi compresi nel piano Free

// Tool che esistono anche come blocco di Node Studio.
const NODES: Record<string, ChainStep & { name: string }> = {
  resizepack: { kind: "resize", name: "Resize" },
  compress: { kind: "compress", name: "Compress" },
  webp: { kind: "webp", name: "WebP" },
  "rotate-image": { kind: "rotate", name: "Rotate" },
  "flip-image": { kind: "flip", name: "Flip" },
  croproatio: { kind: "crop", name: "Crop" },
  "add-border": { kind: "border", name: "Border" },
  "round-image": { kind: "round", name: "Round" },
  stampit: { kind: "watermark", name: "Watermark" },
  exif: { kind: "exif-strip", name: "Remove EXIF" },
  "ai-rename": { kind: "ai-rename", name: "AI Rename" },
  "png-to-jpg": { kind: "convert", config: { format: "jpg" }, name: "To JPG" },
  "webp-to-jpg": { kind: "convert", config: { format: "jpg" }, name: "To JPG" },
  "webp-to-png": { kind: "convert", config: { format: "png" }, name: "To PNG" },
};
export const stepName = (slug: string) => NODES[slug]?.name ?? slug;
export const chainHref = (slugs: string[]) => `/dashboard/studio?chain=${slugs.join(",")}`;

/** Dall'indirizzo ai blocchi. Quello che non conosce lo salta. */
export function chainSteps(param: string | undefined): ChainStep[] {
  return (param ?? "").split(",").filter((s) => Object.hasOwn(NODES, s)).slice(0, MAX_STEPS).map((s) => ({ kind: NODES[s].kind, config: NODES[s].config }));
}

/** Tool usati davvero almeno due volte, dal più usato. */
export function mostUsed(): { slug: string; times: number }[] {
  return Object.entries(getUses()).filter(([, n]) => n >= MIN).sort((a, b) => b[1] - a[1]).map(([slug, times]) => ({ slug, times }));
}

type Pair = { a: string; b: string; n: number };
const pairs = (): Pair[] =>
  Object.entries(getPairs()).filter(([, n]) => n >= MIN).map(([k, n]) => ({ a: k.split(">")[0], b: k.split(">")[1], n })).sort((x, y) => y.n - x.n);

/** Il tool che di solito viene subito dopo questo. */
export const usualNext = (slug: string): string | null => pairs().find((p) => p.a === slug)?.b ?? null;

/** La catena che l'utente fa a mano, se tutti i suoi tool esistono come blocchi. */
export function usualChain(using?: string): string[] | null {
  const all = pairs().filter((p) => NODES[p.a] && NODES[p.b] && NODES[p.a].kind !== NODES[p.b].kind);
  const first = all.find((p) => !using || p.a === using || p.b === using);
  if (!first) return null;
  const chain = [first.a, first.b];
  const isNew = (s: string) => chain.every((x) => NODES[x].kind !== NODES[s].kind);
  const after = all.find((p) => p.a === first.b && isNew(p.b));
  const before = all.find((p) => p.b === first.a && isNew(p.a));
  if (after && (!before || after.n >= before.n)) chain.push(after.b);
  else if (before) chain.unshift(before.a);
  return chain;
}

/** Prima che ci sia un'abitudine: una catena pronta per il lavoro scelto. */
export const PERSONA_CHAIN: Record<Persona, string[]> = {
  photographer: ["resizepack", "stampit", "compress"],
  blogger: ["resizepack", "compress", "webp"],
  ecommerce: ["croproatio", "resizepack", "compress"],
  developer: ["resizepack", "webp"],
  social: ["croproatio", "resizepack", "compress"],
};
