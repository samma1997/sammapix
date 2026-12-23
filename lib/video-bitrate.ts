// Limite al bitrate dei video: ricodificare un file già leggero a un bitrate fisso
// lo faceva diventare più grande dell'originale.

/** Bitrate medio del file sorgente (video + audio), in bit/s. */
export function sourceBitrate(bytes: number, durationSec: number): number {
  return durationSec > 0 ? (bytes * 8) / durationSec : Infinity;
}

/**
 * Abbassa `wanted` a `factor` volte il bitrate della sorgente. HEVC, VP9 e AV1 rendono
 * di più di H.264 a parità di bit: per quelle sorgenti il limite è più largo.
 */
export function capBitrate(
  wanted: number,
  source: { bytes: number; durationSec: number; codec?: string | null },
  factor: number
): number {
  const efficient = source.codec != null && source.codec !== "avc";
  const cap = sourceBitrate(source.bytes, source.durationSec) * factor * (efficient ? 1.3 : 1);
  return Math.round(Math.max(120_000, Math.min(wanted, cap)));
}
