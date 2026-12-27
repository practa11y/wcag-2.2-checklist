#!/usr/bin/env node
/**
 * Tiny static server for Playwright recipe fixtures.
 * Serves files from fixtures/ on http://127.0.0.1:4173
 */

import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL(".", import.meta.url)), "..", "fixtures");
const HOST = "127.0.0.1";
const PORT = Number(process.env.FIXTURE_PORT ?? 4173);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
};

const server = createServer((request, response) => {
  const url = new URL(request.url ?? "/", `http://${HOST}`);
  let pathname = decodeURIComponent(url.pathname);
  if (pathname === "/") pathname = "/index.html";

  const relativePath = normalize(pathname).replace(/^[/\\]+/, "");
  const filePath = resolve(ROOT, relativePath);
  const relativeToRoot = filePath.slice(ROOT.length);

  if (
    !filePath.startsWith(ROOT) ||
    relativeToRoot.includes(`..${sep}`) ||
    !existsSync(filePath) ||
    !statSync(filePath).isFile()
  ) {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  const type = TYPES[extname(filePath)] ?? "application/octet-stream";
  response.writeHead(200, { "content-type": type });
  response.end(readFileSync(filePath));
});

server.listen(PORT, HOST, () => {
  console.log(`Fixture server listening on http://${HOST}:${PORT}`);
});
