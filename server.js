/**
 * ============================================================================
 * PHP // POV — Local Dev Server with Auto-Detecting Gallery
 * Automatically scans assets/gallery/ whenever /js/gallery.js is requested.
 * Run: node server.js
 * ============================================================================
 */
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const GALLERY_DIR = path.join(ROOT, "assets", "gallery");
const GALLERY_FILE = path.join(ROOT, "js", "gallery.js");
const PORT = 4173;
const ALLOWED_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon"
};

function buildGalleryScript() {
  if (!fs.existsSync(GALLERY_DIR)) {
    fs.mkdirSync(GALLERY_DIR, { recursive: true });
  }
  const files = fs
    .readdirSync(GALLERY_DIR, { withFileTypes: true })
    .filter((d) => d.isFile() && ALLOWED_EXT.has(path.extname(d.name).toLowerCase()))
    .map((d) => d.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));

  const items = files.map((filename, index) => {
    const cleanName = path.basename(filename, path.extname(filename)).replace(/[-_]+/g, " ").trim();
    return {
      src: `assets/gallery/${filename}`,
      alt: cleanName || `Photo ${index + 1}`
    };
  });

  const script =
    "/**\n" +
    " * Auto-generated from assets/gallery/\n" +
    " */\n" +
    `window.POV_GALLERY = ${JSON.stringify(items, null, 2)};\n`;

  try {
    fs.writeFileSync(GALLERY_FILE, script, "utf8");
  } catch (_err) {
    // Non-fatal if disk write fails
  }
  return script;
}

const server = http.createServer((req, res) => {
  const cleanUrl = decodeURIComponent((req.url || "/").split("?")[0]);

  if (cleanUrl === "/js/gallery.js") {
    const script = buildGalleryScript();
    res.writeHead(200, {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "no-store"
    });
    return res.end(script);
  }

  const relPath = cleanUrl === "/" ? "index.html" : cleanUrl.replace(/^\/+/, "");
  const filePath = path.join(ROOT, relPath);
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      return res.end("Not found");
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    res.end(data);
  });
});

server.listen(PORT, "127.0.0.1", () => {
  buildGalleryScript();
  console.log(`PHP // POV server running at http://localhost:${PORT} (auto-syncing assets/gallery/)`);
});
