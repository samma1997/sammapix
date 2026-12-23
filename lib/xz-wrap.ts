// A plain .xz holds one compressed file and no file list, so libarchive (which looks for an
// archive inside) finds nothing. XZ streams can be joined end to end, so we put a tar header
// in a tiny stream before the file and the tar padding in one after it: the result is a valid
// .tar.xz with a single entry, and nothing has to be decompressed here.

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(bytes: number[]): number[] {
  let c = 0xffffffff;
  for (const b of bytes) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  c = (c ^ 0xffffffff) >>> 0;
  return [c & 255, (c >>> 8) & 255, (c >>> 16) & 255, c >>> 24];
}

const pad4 = (b: number[]) => { while (b.length % 4) b.push(0); return b; };

function vli(n: number): number[] {
  const out: number[] = [];
  while (n >= 128) { out.push((n % 128) | 128); n = Math.floor(n / 128); }
  return [...out, n];
}

/** An XZ stream holding `data` uncompressed (at most 64 KB), without checksum. */
function storedStream(data: Uint8Array): Uint8Array {
  const flags = [0, 0];
  const header = [0xfd, 0x37, 0x7a, 0x58, 0x5a, 0, ...flags, ...crc32(flags)];
  const blockHead = [2, 0, 0x21, 1, 0x10, 0, 0, 0];
  const n = data.length - 1;
  const block = [...blockHead, ...crc32(blockHead), 1, n >> 8, n & 255, ...Array.from(data), 0];
  const unpadded = block.length;
  pad4(block);
  const index = pad4([0, 1, ...vli(unpadded), ...vli(data.length)]);
  index.push(...crc32(index));
  const back = index.length / 4 - 1;
  const tail = [back & 255, (back >> 8) & 255, 0, 0, ...flags];
  return new Uint8Array([...header, ...block, ...index, ...crc32(tail), ...tail, 0x59, 0x5a]);
}

/** Uncompressed size, read from the index at the end of each XZ stream in the file. */
async function uncompressedSize(file: Blob): Promise<number> {
  const read = async (from: number, to: number) => new Uint8Array(await file.slice(from, to).arrayBuffer());
  let end = file.size;
  let total = 0;
  while (end > 0) {
    if (end < 32) throw new Error("This .xz file is damaged or incomplete.");
    const foot = await read(end - 12, end);
    if (foot.every((b) => b === 0)) { end -= 4; continue; } // stream padding
    if (foot[10] !== 0x59 || foot[11] !== 0x5a) {
      if (foot.slice(8).every((b) => b === 0)) { end -= 4; continue; }
      throw new Error("This .xz file is damaged or incomplete.");
    }
    const indexSize = (new DataView(foot.buffer).getUint32(4, true) + 1) * 4;
    const start = end - 12 - indexSize;
    if (start < 12) throw new Error("This .xz file is damaged or incomplete.");
    const index = await read(start, end - 12);
    let p = 1;
    const next = () => {
      let v = 0, m = 1;
      for (;;) {
        const b = index[p++];
        if (b === undefined) throw new Error("This .xz file is damaged or incomplete.");
        v += (b & 127) * m; m *= 128;
        if (b < 128) return v;
      }
    };
    let blocks = 0;
    for (let count = next(); count > 0; count--) {
      blocks += Math.ceil(next() / 4) * 4;
      total += next();
    }
    end = start - blocks - 12;
  }
  if (end !== 0) throw new Error("This .xz file is damaged or incomplete.");
  return total;
}

function tarHeader(name: string, size: number): Uint8Array {
  const h = new Uint8Array(512);
  const enc = new TextEncoder();
  const put = (s: string, at: number) => h.set(enc.encode(s), at);
  let short = name;
  while (enc.encode(short).length > 99) short = short.slice(1);
  put(short, 0);
  put("0000644\0", 100); put("0000000\0", 108); put("0000000\0", 116);
  put(size.toString(8).padStart(11, "0") + "\0", 124);
  put("00000000000\0", 136);
  put("        ", 148);
  put("0", 156);
  put("ustar\0", 257); put("00", 263);
  put(h.reduce((a, b) => a + b, 0).toString(8).padStart(6, "0") + "\0 ", 148);
  return h;
}

export async function plainXzToTarXz(file: File): Promise<File> {
  const size = await uncompressedSize(file);
  const name = file.name.replace(/\.xz$/i, "") || "file";
  const before = storedStream(tarHeader(name, size)) as BlobPart;
  const after = storedStream(new Uint8Array(((512 - (size % 512)) % 512) + 1024)) as BlobPart;
  return new File([before, file, after], `${name}.tar.xz`);
}
