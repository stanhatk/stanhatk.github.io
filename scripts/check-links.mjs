// Checks that every internal link, image and script in dist/ points to a file that exists.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = "dist";
const pages = readdirSync(root, { recursive: true }).filter((file) => file.endsWith(".html"));
const ids = new Map();
const broken = [];
let checked = 0;

const resolve = (path) => {
  const file = join(root, decodeURIComponent(path));
  if (existsSync(file) && statSync(file).isFile()) return file;
  // Internal page links must end in a slash, or GitHub Pages redirects them.
  return path.endsWith("/") && existsSync(join(file, "index.html")) ? join(file, "index.html") : null;
};
const hasId = (file, id) => {
  if (!ids.has(file)) ids.set(file, new Set([...readFileSync(file, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return ids.get(file).has(id);
};

for (const page of pages) {
  const html = readFileSync(join(root, page), "utf8");
  const urls = [
    ...[...html.matchAll(/\s(?:href|src|poster)="([^"]*)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/\ssrcset="([^"]*)"/g)].flatMap((m) => m[1].split(",").map((entry) => entry.trim().split(" ")[0])),
    ...[...html.matchAll(/property="og:image" content="([^"]*)"/g)].map((m) => new URL(m[1]).pathname),
  ];
  for (const url of new Set(urls)) {
    if (/^([a-z]+:|\/\/)/i.test(url) || !url) continue;
    checked++;
    const [path, hash] = url.split("#");
    const file = path ? resolve(path.split("?")[0]) : join(root, page);
    if (!file || (hash && !hasId(file, hash))) broken.push(`${page}: ${url}`);
  }
}

console.log(`${checked} internal links checked on ${pages.length} pages, ${broken.length} broken`);
if (broken.length) {
  console.error(broken.join("\n"));
  process.exit(1);
}
