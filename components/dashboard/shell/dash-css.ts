// Classi comuni della dashboard. File senza "use client": così funziona anche nelle pagine server.
export const EASE = "ease-[cubic-bezier(.32,.72,0,1)]";
export const MONO = "font-mono text-[11px] font-bold uppercase tracking-[0.06em]";
export const LINK = "text-sm font-bold text-ink underline decoration-lime decoration-2 underline-offset-4 hover:decoration-ink";
const BTN = `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-[22px] text-[15px] font-bold transition-[transform,background-color,color] duration-200 ${EASE} active:scale-[.97] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink`;
/** Lime con filo nero: sul bianco. */
export const BTN_LIME = `${BTN} bg-lime text-ink shadow-[inset_0_0_0_2px_#0A0A0A] hover:bg-ink hover:text-lime`;
/** Lime pieno: sul nero. */
export const BTN_ON_INK = `${BTN} bg-lime text-ink hover:bg-white`;
export const CARD = "rounded-2xl bg-white shadow-[inset_0_0_0_1.5px_#0A0A0A]";
export const H2 = "m-0 font-display text-[22px] font-bold leading-tight tracking-[-0.03em] md:text-[26px]";
