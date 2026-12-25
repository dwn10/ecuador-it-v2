import fs from 'node:fs';
import path from 'node:path';

const BASE = '/ecuador-it-v2';
const DIST_DIR = path.resolve('dist');
const TARGET_EXTS = new Set(['.html', '.js', '.css', '.webmanifest']);

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else if (TARGET_EXTS.has(path.extname(entry.name))) {
      files.push(full);
    }
  }
  return files;
}

function rewriteContent(content, ext) {
  let out = content;

  if (ext === '.html' || ext === '.webmanifest') {
    // Prefix HTML attributes href="/...", src="/...", poster="/...", data="/..." (skip // and already-prefixed)
    out = out.replace(
      /(href|src|poster|data)="\/(?!\/|ecuador-it-v2(?:\/|"|\?))/g,
      `$1="${BASE}/`,
    );
    // Prefix JSON-serialized props inside Astro island attributes (images, video, docs, internal routes)
    out = out.replace(
      /&quot;\/(images|video|docs|servicios|productos|tecnologia|nosotros|portafolio|contacto|privacidad|terminos-condiciones|favicon|icon-|apple-touch-icon|site\.webmanifest|og-preview)/g,
      `&quot;${BASE}/$1`,
    );
    out = out.replace(/"\/(icon-192\.png|icon-512\.png)"/g, `"${BASE}/$1"`);
    out = out.replace(/"start_url":\s*"\/"/g, `"start_url": "${BASE}/"`);
  }

  if (ext === '.js') {
    // Prefix internal routes & static asset strings inside React islands
    out = out.replace(
      /(["'`])\/(images|video|docs|servicios|productos|tecnologia|nosotros|portafolio|contacto|privacidad|terminos-condiciones)(\/|["'`])/g,
      `$1${BASE}/$2$3`,
    );
    out = out.replace(/href:"\/"/g, `href:"${BASE}/"`);
  }

  return out;
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('dist/ directory not found.');
  process.exit(1);
}

const files = walk(DIST_DIR);
let updated = 0;

for (const file of files) {
  const ext = path.extname(file);
  const before = fs.readFileSync(file, 'utf8');
  const after = rewriteContent(before, ext);
  if (after !== before) {
    fs.writeFileSync(file, after, 'utf8');
    updated += 1;
  }
}

// Add .nojekyll so GitHub Pages serves _astro/ assets without Jekyll filtering
fs.writeFileSync(path.join(DIST_DIR, '.nojekyll'), '');
console.log(`GitHub Pages post-build complete: ${updated} files updated, .nojekyll created.`);
