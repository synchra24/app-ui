import { build } from "esbuild";
import { mkdir, copyFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
await mkdir(resolve(root, "dist"), { recursive: true });
for (const [entry, outfile, format, minify, globalName] of [
  ["index.js", "index.js", "esm", false, undefined],
  ["auto.js", "auto.js", "esm", false, undefined],
  ["auto.js", "synchra-app-ui.js", "iife", true, "SynchraAppUI"],
])
  await build({
    entryPoints: [resolve(root, "src", entry)],
    outfile: resolve(root, "dist", outfile),
    bundle: true,
    format,
    target: "es2022",
    minify,
    globalName,
  });
await copyFile(
  resolve(root, "src/index.d.ts"),
  resolve(root, "dist/index.d.ts"),
);
await copyFile(
  resolve(root, "src/react.d.ts"),
  resolve(root, "dist/react.d.ts"),
);
await writeFile(
  resolve(root, "dist/react.js"),
  "// Optional React JSX type augmentation.\nexport {};\n",
);
console.log("Synchra App UI: ESM, browser and TypeScript distributions built");
