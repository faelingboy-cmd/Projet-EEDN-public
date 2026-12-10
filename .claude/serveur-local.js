// Petit serveur local pour tester ihm/ dans le navigateur (scripts compris).
// Accessible seulement depuis ce PC (127.0.0.1). Aucune bibliothèque : Node seul.
// Lancement : node .claude/serveur-local.js  →  http://127.0.0.1:8080/styleguide.html

const http = require("http");
const fs = require("fs");
const path = require("path");

const RACINE = path.resolve(__dirname, "..", "ihm");
const PORT = 8080;
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".txt": "text/plain; charset=utf-8",
};

http.createServer((req, res) => {
  const chemin = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
  const fichier = path.join(RACINE, chemin === "/" ? "styleguide.html" : chemin);
  if (!fichier.startsWith(RACINE)) {
    res.writeHead(403).end("Interdit");
    return;
  }
  fs.readFile(fichier, (err, contenu) => {
    if (err) {
      res.writeHead(404).end("Introuvable");
      return;
    }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(fichier)] || "application/octet-stream" });
    res.end(contenu);
  });
}).listen(PORT, "127.0.0.1", () => {
  console.log(`ihm/ servi sur http://127.0.0.1:${PORT}/`);
});
