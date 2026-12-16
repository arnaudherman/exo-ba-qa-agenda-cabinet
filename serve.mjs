// Serveur statique minimal pour l'application, sans dépendance.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';

const racine = join(import.meta.dirname, 'app');
const port = Number(process.env.PORT ?? 4173);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
};

createServer(async (req, res) => {
  const chemin = new URL(req.url, 'http://localhost').pathname;
  const fichier = normalize(join(racine, chemin === '/' ? 'index.html' : chemin));
  if (fichier !== racine && !fichier.startsWith(racine + sep)) {
    res.writeHead(403).end();
    return;
  }
  try {
    const contenu = await readFile(fichier);
    res.writeHead(200, { 'Content-Type': types[extname(fichier)] ?? 'application/octet-stream' }).end(contenu);
  } catch {
    res.writeHead(404).end('Introuvable');
  }
}).listen(port, () => console.log(`Agenda du cabinet : http://localhost:${port}`));
