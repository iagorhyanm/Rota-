import "server-only";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";

// ZIP sem compressão (fotos e vídeos já são comprimidos), gerado em streaming.

const TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc(buf: Uint8Array, prev = 0) {
  let c = prev ^ 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

export type ZipEntry = { name: string; data?: Uint8Array; file?: string };

export function zipStream(entries: ZipEntry[]): ReadableStream<Uint8Array> {
  return new ReadableStream({
    async start(ctrl) {
      const central: Buffer[] = [];
      let offset = 0;
      const push = (b: Uint8Array) => { ctrl.enqueue(b); offset += b.length; };
      try {
        for (const e of entries) {
          let size: number, sum = 0;
          if (e.data) {
            size = e.data.length;
            sum = crc(e.data);
          } else {
            const st = await stat(e.file!).catch(() => null);
            if (!st) continue;
            size = st.size;
            for await (const chunk of createReadStream(e.file!)) sum = crc(chunk as Buffer, sum);
          }
          const name = Buffer.from(e.name, "utf8");
          const local = Buffer.alloc(30);
          local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4); local.writeUInt16LE(0x0800, 6); local.writeUInt16LE(0, 8);
          local.writeUInt32LE(0, 10); local.writeUInt32LE(sum, 14); local.writeUInt32LE(size, 18); local.writeUInt32LE(size, 22);
          local.writeUInt16LE(name.length, 26); local.writeUInt16LE(0, 28);
          const at = offset;
          push(local); push(name);
          if (e.data) push(e.data);
          else for await (const chunk of createReadStream(e.file!)) push(chunk as Buffer);
          const cen = Buffer.alloc(46);
          cen.writeUInt32LE(0x02014b50, 0); cen.writeUInt16LE(20, 4); cen.writeUInt16LE(20, 6); cen.writeUInt16LE(0x0800, 8);
          cen.writeUInt16LE(0, 10); cen.writeUInt32LE(0, 12); cen.writeUInt32LE(sum, 16); cen.writeUInt32LE(size, 20); cen.writeUInt32LE(size, 24);
          cen.writeUInt16LE(name.length, 28); cen.writeUInt32LE(at, 42);
          central.push(cen, name);
        }
        const cd = Buffer.concat(central);
        const cdStart = offset;
        push(cd);
        const end = Buffer.alloc(22);
        end.writeUInt32LE(0x06054b50, 0);
        const count = central.length / 2;
        end.writeUInt16LE(count, 8); end.writeUInt16LE(count, 10); end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(cdStart, 16);
        push(end);
        ctrl.close();
      } catch (err) {
        ctrl.error(err);
      }
    },
  });
}
