// Kleiner Server NUR zum lokalen Testen auf deinem Rechner.
// Er macht das Gleiche wie Netlify: Er zeigt die Dateien aus "public" an und
// leitet /api/... an die Functions weiter. Auf Netlify wird er nicht benutzt.
//
// Start:  npm run dev   (liest die Datei .env)

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

import chat from "./netlify/functions/chat.mjs";
import feedback from "./netlify/functions/feedback.mjs";
import login from "./netlify/functions/login.mjs";
import stt from "./netlify/functions/stt.mjs";
import tts from "./netlify/functions/tts.mjs";

const PORT = Number(process.env.PORT) || 8888;
const here = fileURLToPath(new URL(".", import.meta.url));
const publicDir = join(here, "public");

const routes = { "/api/chat": chat, "/api/feedback": feedback, "/api/login": login, "/api/tts": tts, "/api/stt": stt };

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

async function readRequestBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks);
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  // API: an die Function weitergeben
  const handler = routes[url.pathname];
  if (handler) {
    const body = req.method === "GET" || req.method === "HEAD" ? undefined : await readRequestBody(req);
    const request = new Request(url, { method: req.method, headers: req.headers, body });
    const response = await handler(request, {});
    res.writeHead(response.status, Object.fromEntries(response.headers));
    if (response.body) {
      for await (const chunk of response.body) res.write(chunk);
    }
    res.end();
    return;
  }

  // Statische Dateien aus "public"
  let path = normalize(decodeURIComponent(url.pathname));
  if (path.endsWith("/")) path += "index.html";
  const file = join(publicDir, path);
  if (!file.startsWith(publicDir)) {
    res.writeHead(403).end();
    return;
  }
  try {
    const data = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" }).end("Nicht gefunden");
  }
});

server.listen(PORT, () => {
  console.log(`\nAnruf-Trainer läuft: http://localhost:${PORT}\n`);
  if (!process.env.ANTHROPIC_API_KEY) console.warn("Achtung: ANTHROPIC_API_KEY fehlt in .env");
  if (!process.env.APP_PASSWORD) console.warn("Achtung: APP_PASSWORD fehlt in .env");
  if (!process.env.ELEVENLABS_API_KEY) console.warn("Hinweis: kein ELEVENLABS_API_KEY, der Inhaber spricht mit der Browser-Stimme");
});
