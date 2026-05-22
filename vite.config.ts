import { defineConfig, type Connect, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const projectTimages = path.join(root, 'Timages');
const desktopTimages = path.join(root, '..', 'Timages');

function timagesMiddleware(
  req: Connect.IncomingMessage,
  res: Connect.ServerResponse,
  next: Connect.NextFunction
) {
  const url = req.url?.split('?')[0] ?? '';
  if (!url.startsWith('/Timages/')) return next();

  const fileName = decodeURIComponent(url.slice('/Timages/'.length));
  if (!fileName || fileName.includes('..')) return next();

  const candidates = [
    path.join(projectTimages, fileName),
    path.join(desktopTimages, fileName),
  ];

  const filePath = candidates.find((p) => fs.existsSync(p));
  if (!filePath) return next();

  const stat = fs.statSync(filePath);
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();

  const ext = path.extname(fileName).toLowerCase();
  const mime: Record<string, string> = {
    '.webm': 'video/webm',
    '.webp': 'image/webp',
    '.mp3': 'audio/mpeg',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
  };
  res.setHeader('Content-Type', mime[ext] ?? 'application/octet-stream');
  res.setHeader('Content-Length', stat.size);
  res.setHeader('Accept-Ranges', 'bytes');

  if (req.method === 'HEAD') {
    res.statusCode = 200;
    res.end();
    return;
  }

  fs.createReadStream(filePath).pipe(res);
}

function timagesPlugin(): Plugin {
  return {
    name: 'timages-static',
    configureServer(server) {
      server.middlewares.use(timagesMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(timagesMiddleware);
    },
  };
}

export default defineConfig({
  plugins: [react(), timagesPlugin()],
});
