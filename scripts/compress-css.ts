import { brotliCompressSync } from "node:zlib";

const PATH = "dist/main.min.css";

const file = await Bun.file(PATH).bytes();

await Bun.write(`${PATH}.gz`, Bun.gzipSync(file, { level: 9 }));
await Bun.write(`${PATH}.br`, brotliCompressSync(file));
