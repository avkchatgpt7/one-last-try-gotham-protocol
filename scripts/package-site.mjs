import { mkdir, readFile, writeFile } from "node:fs/promises";
import { zipSync } from "fflate";

const paths = ["index.html", "manifest.webmanifest", "sw.js", "icons/icon-192.png", "icons/icon-512.png", "icons/gotham-touch-icon-v2.png"];
const files = Object.fromEntries(await Promise.all(paths.map(async path => [path, await readFile(`dist/${path}`)])));
const archive = zipSync(files, { level: 6 });
for (const folder of ["public/downloads", "dist/downloads"]) {
  await mkdir(folder, { recursive: true });
  await writeFile(`${folder}/gotham-protocol.zip`, archive);
}
console.log(`Netlify package ready: dist/downloads/gotham-protocol.zip (${Math.round(archive.length / 1024)} KB)`);
