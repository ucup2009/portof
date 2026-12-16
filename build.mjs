import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, 'dist');

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

for (const entry of fs.readdirSync(__dirname, { withFileTypes: true })) {
  if (entry.isFile() && (entry.name.endsWith('.html') || entry.name === 'animations.css')) {
    fs.copyFileSync(path.join(__dirname, entry.name), path.join(distDir, entry.name));
  }
}

const imgSrc = path.join(__dirname, 'img');
if (fs.existsSync(imgSrc)) {
  fs.cpSync(imgSrc, path.join(distDir, 'img'), { recursive: true });
}

console.log('Static build output generated in dist/');
