/**
 * Reads the file list of an ISO disc image without loading it into memory.
 * Supports UDF (Windows installers, DVDs, plain UDF 2.50 metadata partitions) and
 * ISO9660 with Joliet or Rock Ridge names. Every file comes back as a lazy slice of the image.
 */

export interface DiscFile {
  path: string;
  size: number;
  /** Smaller than `size` when the image is cut short (download not finished). */
  blob: Blob;
}

const SECTOR = 2048;
const MAX_FILES = 20_000;
const MAX_DIR_BYTES = 64 * 1024 * 1024;

async function view(blob: Blob, start: number, length: number): Promise<DataView> {
  return new DataView(await blob.slice(start, start + length).arrayBuffer());
}
const ascii = (d: DataView, at: number, n: number) =>
  String.fromCharCode(...new Uint8Array(d.buffer, d.byteOffset + at, n));
const clean = (name: string) => name.replace(/[\\/\0]/g, "_");

/** Returns null when the image is neither UDF nor ISO9660. */
export async function readDisc(image: Blob): Promise<DiscFile[] | null> {
  let udf = false;
  let iso = false;
  for (let s = 16; s < 40; s++) {
    const d = await view(image, s * SECTOR, 6);
    if (d.byteLength < 6) break;
    const id = ascii(d, 1, 5);
    if (id === "NSR02" || id === "NSR03") udf = true;
    else if (id === "CD001") iso = true;
    else if (id !== "BEA01" && id !== "TEA01" && id !== "BOOT2") break;
  }
  if (udf) {
    try {
      const files = await readUdf(image);
      if (files.length > 0 || !iso) return files;
    } catch (err) {
      if (!iso) throw err;
    }
  }
  return iso ? readIso9660(image) : null;
}

// ── UDF (ECMA-167) ───────────────────────────────────────

interface Extent {
  part: number;
  block: number;
  length: number;
  recorded: boolean;
}
interface Node {
  isDir: boolean;
  size: number;
  data: Blob;
}

async function readUdf(image: Blob): Promise<DiscFile[]> {
  // Anchor: sector 256, or near the end of the image.
  const last = Math.floor(image.size / SECTOR) - 1;
  let anchor: DataView | null = null;
  for (const s of [256, last, last - 256]) {
    if (s < 0) continue;
    const d = await view(image, s * SECTOR, 512);
    if (d.byteLength === 512 && d.getUint16(0, true) === 2) {
      anchor = d;
      break;
    }
  }
  if (!anchor) throw new Error("UDF anchor not found");

  const starts = new Map<number, number>();
  let lvd: DataView | null = null;
  const vdsSectors = Math.min(64, Math.ceil(anchor.getUint32(16, true) / SECTOR));
  const vdsStart = anchor.getUint32(20, true);
  for (let i = 0; i < vdsSectors; i++) {
    const d = await view(image, (vdsStart + i) * SECTOR, SECTOR);
    if (d.byteLength < SECTOR) break;
    const tag = d.getUint16(0, true);
    if (tag === 5) starts.set(d.getUint16(22, true), d.getUint32(188, true));
    else if (tag === 6) lvd = d;
    else if (tag === 8) break;
  }
  if (!lvd || starts.size === 0) throw new Error("UDF volume not found");
  const block = lvd.getUint32(212, true);
  if (block !== SECTOR) throw new Error("UDF block size not supported");

  // Each partition maps a run of blocks to a slice of the image.
  type Partition = (at: number, length: number) => Blob;
  const parts: Partition[] = [];
  const metadata: { index: number; base: number; fileBlock: number }[] = [];
  let at = 440;
  for (let i = 0; i < lvd.getUint32(268, true); i++) {
    const type = lvd.getUint8(at);
    const len = lvd.getUint8(at + 1);
    const ident = type === 2 ? ascii(lvd, at + 5, 23) : "";
    if (ident.startsWith("*UDF Virtual")) throw new Error("UDF virtual partition not supported");
    const number = lvd.getUint16(at + (type === 1 ? 4 : 38), true);
    const start = starts.get(number);
    if (start === undefined) throw new Error("UDF partition not found");
    parts.push((b, n) => image.slice((start + b) * SECTOR, (start + b) * SECTOR + n));
    if (ident.startsWith("*UDF Metadata")) {
      metadata.push({ index: i, base: i, fileBlock: lvd.getUint32(at + 40, true) });
    }
    if (len === 0) break;
    at += len;
  }

  const readNode = async (part: number, b: number): Promise<Node> => {
    const d = new DataView(await parts[part](b, SECTOR).arrayBuffer());
    const tag = d.getUint16(0, true);
    if (tag !== 261 && tag !== 266) throw new Error("UDF file entry not found");
    const size = Number(d.getBigUint64(56, true));
    const head = tag === 261 ? 176 : 216;
    const adStart = head + d.getUint32(head - 8, true);
    const adLength = d.getUint32(head - 4, true);
    const kind = d.getUint16(34, true) & 7;
    const isDir = d.getUint8(27) === 4;
    if (kind === 3) {
      return { isDir, size, data: parts[part](b, SECTOR).slice(adStart, adStart + size) };
    }

    const pieces: Blob[] = [];
    let left = size;
    let ads = new DataView(d.buffer, adStart, Math.min(adLength, SECTOR - adStart));
    for (let hops = 0; hops < 10_000; hops++) {
      const step = kind === 0 ? 8 : 16;
      let next: Extent | null = null;
      for (let o = 0; o + step <= ads.byteLength; o += step) {
        const raw = ads.getUint32(o, true);
        const length = raw & 0x3fffffff;
        const type = raw >>> 30;
        if (length === 0) break;
        const e: Extent = {
          part: kind === 0 ? part : ads.getUint16(o + 8, true),
          block: ads.getUint32(o + 4, true),
          length,
          recorded: type === 0,
        };
        if (type === 3) {
          next = e;
          break;
        }
        const take = Math.min(left, length);
        if (take <= 0) break;
        if (!e.recorded) throw new Error("UDF sparse file not supported");
        pieces.push(parts[e.part](e.block, take));
        left -= take;
      }
      if (!next || left <= 0) break;
      const c = new DataView(await parts[next.part](next.block, SECTOR).arrayBuffer());
      if (c.getUint16(0, true) !== 258) break;
      ads = new DataView(c.buffer, 24, Math.min(c.getUint32(20, true), SECTOR - 24));
    }
    if (left > 0) throw new Error("UDF file is incomplete");
    return { isDir, size, data: new Blob(pieces) };
  };

  // UDF 2.50: the directory tree lives inside a "metadata file".
  for (const m of metadata) {
    const node = await readNode(m.base, m.fileBlock);
    parts[m.index] = (b, n) => node.data.slice(b * SECTOR, b * SECTOR + n);
  }

  const fsd = new DataView(
    await parts[lvd.getUint16(256, true)](lvd.getUint32(252, true), SECTOR).arrayBuffer()
  );
  if (fsd.getUint16(0, true) !== 256) throw new Error("UDF file set not found");

  const out: DiscFile[] = [];
  const seen = new Set<string>();
  const queue = [{ path: "", part: fsd.getUint16(408, true), block: fsd.getUint32(404, true) }];
  while (queue.length > 0 && out.length < MAX_FILES) {
    const here = queue.shift()!;
    const key = `${here.part}:${here.block}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const dir = await readNode(here.part, here.block);
    if (dir.size > MAX_DIR_BYTES) throw new Error("UDF folder too large");
    const d = new DataView(await dir.data.arrayBuffer());
    let o = 0;
    while (o + 38 <= d.byteLength && out.length < MAX_FILES) {
      if (d.getUint16(o, true) !== 257) break;
      const flags = d.getUint8(o + 18);
      const nameLength = d.getUint8(o + 19);
      const nameAt = o + 38 + d.getUint16(o + 36, true);
      const child = { part: d.getUint16(o + 28, true), block: d.getUint32(o + 24, true) };
      if ((flags & 0x0c) === 0 && nameLength > 1) {
        const path = here.path + clean(udfName(d, nameAt, nameLength));
        if (flags & 2) {
          queue.push({ path: `${path}/`, ...child });
        } else {
          const node = await readNode(child.part, child.block);
          out.push({ path, size: node.size, blob: node.data });
        }
      }
      o = (nameAt + nameLength + 3) & ~3;
    }
  }
  return out;
}

function udfName(d: DataView, at: number, length: number): string {
  const wide = d.getUint8(at) === 16;
  let s = "";
  for (let i = 1; i + (wide ? 1 : 0) < length; i += wide ? 2 : 1) {
    s += String.fromCharCode(wide ? d.getUint16(at + i) : d.getUint8(at + i));
  }
  return s;
}

// ── ISO9660 ────────────────────────────────────────

async function readIso9660(image: Blob): Promise<DiscFile[]> {
  let root: DataView | null = null;
  let joliet = false;
  let rockRidge = false;
  for (let s = 16; s < 40; s++) {
    const d = await view(image, s * SECTOR, SECTOR);
    if (d.byteLength < SECTOR || ascii(d, 1, 5) !== "CD001") break;
    const type = d.getUint8(0);
    if (type === 255) break;
    if (type === 1 && !root) {
      root = d;
      // Rock Ridge (Linux discs) keeps full names, Joliet cuts them at 64 characters.
      const dot = await view(image, d.getUint32(158, true) * SECTOR, 41);
      rockRidge = dot.byteLength === 41 && ascii(dot, 34, 2) === "SP";
    }
    if (type === 2 && !rockRidge && /^%\/[@CE]/.test(ascii(d, 88, 3))) {
      root = d;
      joliet = true;
    }
  }
  if (!root) throw new Error("ISO9660 volume not found");

  const out: DiscFile[] = [];
  const seen = new Set<number>();
  const queue = [{ path: "", block: root.getUint32(158, true), size: root.getUint32(166, true) }];
  while (queue.length > 0 && out.length < MAX_FILES) {
    const here = queue.shift()!;
    if (seen.has(here.block)) continue;
    seen.add(here.block);
    if (here.size > MAX_DIR_BYTES) throw new Error("ISO9660 folder too large");
    const d = await view(image, here.block * SECTOR, here.size);
    let pieces: Blob[] = [];
    let total = 0;
    let o = 0;
    while (o < d.byteLength && out.length < MAX_FILES) {
      const len = d.getUint8(o);
      if (len === 0) {
        o = (Math.floor(o / SECTOR) + 1) * SECTOR; // records never cross a sector
        continue;
      }
      if (o + len > d.byteLength || len < 34) break;
      const block = d.getUint32(o + 2, true);
      const size = d.getUint32(o + 10, true);
      const flags = d.getUint8(o + 25);
      const n = d.getUint8(o + 32);
      const first = d.getUint8(o + 33);
      if (!(n === 1 && first < 2)) {
        let name = "";
        if (joliet) for (let i = 0; i + 1 < n; i += 2) name += String.fromCharCode(d.getUint16(o + 33 + i));
        else name = rockRidgeName(d, o + 33 + n + (n % 2 ? 0 : 1), o + len) || ascii(d, o + 33, n);
        const path = here.path + clean(name.replace(/;\d+$/, "").replace(/\.$/, ""));
        if (flags & 2) {
          queue.push({ path: `${path}/`, block, size });
        } else {
          pieces.push(image.slice(block * SECTOR, block * SECTOR + size));
          total += size;
          if (!(flags & 0x80)) {
            out.push({ path, size: total, blob: new Blob(pieces) });
            pieces = [];
            total = 0;
          }
        }
      }
      o += len;
    }
  }
  return out;
}

function rockRidgeName(d: DataView, from: number, to: number): string {
  let bytes: number[] = [];
  for (let o = from; o + 4 <= to; ) {
    const len = d.getUint8(o + 2);
    if (len < 4 || o + len > to) break;
    if (d.getUint8(o) === 0x4e && d.getUint8(o + 1) === 0x4d) {
      bytes = bytes.concat(Array.from(new Uint8Array(d.buffer, d.byteOffset + o + 5, len - 5)));
    }
    o += len;
  }
  return bytes.length ? new TextDecoder().decode(new Uint8Array(bytes)) : "";
}
