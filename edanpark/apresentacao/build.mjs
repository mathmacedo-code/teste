// Gera apresentacao/dist/apresentacao-edan-park.html (um arquivo só, imagens e vídeo embutidos).
//   node apresentacao/build.mjs
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const { logoWord, logoIcon } = await import(pathToFileURL(join(here, "../src/lib/logo.mjs")).href);
const b64 = async (f) => (await readFile(join(here, "assets", f))).toString("base64");
let html = await readFile(join(here, "deck.html"), "utf8");
const icon = logoIcon("");
const paths = icon.slice(icon.indexOf(">") + 1, icon.lastIndexOf("</svg>"));
html = html.replaceAll("{{iconPaths}}", paths).replaceAll("{{logoWord}}", logoWord("logo-word"));
html = html.replace("{{font}}", `data:font/woff2;base64,${await b64("montserrat.woff2")}`);
html = html.replace("{{video}}", `data:video/mp4;base64,${await b64("percurso.mp4")}`);
const names = [...new Set([...html.matchAll(/\{\{img:([\w-]+)\}\}/g)].map((m) => m[1]))];
for (const n of names) html = html.replaceAll(`{{img:${n}}}`, `data:image/webp;base64,${await b64(n + ".webp")}`);
await mkdir(join(here, "dist"), { recursive: true });
const out = join(here, "dist/apresentacao-edan-park.html");
await writeFile(out, html);
console.log("✔", out, (html.length / 1048576).toFixed(2) + " MB,", names.length, "imagens");
