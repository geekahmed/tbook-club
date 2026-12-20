// Serves the exported site (./out) on 127.0.0.1 so you can check it before publishing.
// If you built with NEXT_PUBLIC_BASE_PATH=/my-repo, open http://127.0.0.1:3000/my-repo/
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("out");
const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");
const port = Number(process.env.PORT ?? 3000);
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon",
  ".txt": "text/plain", ".xml": "application/xml", ".woff2": "font/woff2",
};

async function resolveFile(urlPath) {
  const clean = path.normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, "");
  const full = path.join(root, clean);
  if (!full.startsWith(root)) return null;
  for (const candidate of [full, path.join(full, "index.html"), `${full}.html`]) {
    try {
      if ((await stat(candidate)).isFile()) return candidate;
    } catch {
      // try the next one
    }
  }
  return null;
}

createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://127.0.0.1");
  let pathname = url.pathname;
  if (base) {
    if (!pathname.startsWith(`${base}/`) && pathname !== base) {
      res.writeHead(404).end("Not found (this build lives under " + base + "/)");
      return;
    }
    pathname = pathname.slice(base.length) || "/";
  }
  const file = await resolveFile(pathname);
  if (!file) {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" }).end(await readFile(path.join(root, "404.html")).catch(() => "Not found"));
    return;
  }
  res.writeHead(200, { "Content-Type": types[path.extname(file)] ?? "application/octet-stream" }).end(await readFile(file));
}).listen(port, "127.0.0.1", () => console.log(`Preview: http://127.0.0.1:${port}${base}/`));
