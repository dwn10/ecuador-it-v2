import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execSync } from 'node:child_process';

const apiDir = path.resolve('src/pages/api');
const backupDir = path.join(os.tmpdir(), `ecuador-it-api-backup-${Date.now()}`);
const distDir = path.resolve('dist');

function removeSourceMaps(dir) {
  let removed = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      removed += removeSourceMaps(full);
    } else if (entry.name.endsWith('.map')) {
      fs.unlinkSync(full);
      removed += 1;
    }
  }
  return removed;
}

const hadApi = fs.existsSync(apiDir);

try {
  if (hadApi) {
    fs.renameSync(apiDir, backupDir);
  }

  const npxCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  execSync(`${npxCmd} astro build`, {
    stdio: 'inherit',
    env: {
      ...process.env,
      HOSTINGER_BUILD: 'true',
      ASTRO_TELEMETRY_DISABLED: '1',
      GITHUB_PAGES: 'false',
    },
  });
} finally {
  if (hadApi && fs.existsSync(backupDir)) {
    fs.renameSync(backupDir, apiDir);
  }
}

const mapsRemoved = removeSourceMaps(distDir);

const requiredArtifacts = [
  '.htaccess',
  'index.html',
  'sitemap-index.xml',
  'robots.txt',
  'llms.txt',
  'og-preview.jpg',
  'api/contact.php',
  'api/chat.php',
  'docs/ecuador-it-brand-book.pdf',
];

const missing = requiredArtifacts.filter((rel) => !fs.existsSync(path.join(distDir, rel)));

console.log('\n=== HOSTINGER PRODUCTION PACKAGE CHECK ===');
console.log(`Source maps stripped: ${mapsRemoved}`);
console.log(`Missing required files: ${missing.length}`);
if (missing.length > 0) {
  console.error('MISSING:', missing);
  process.exit(1);
}
console.log('READY: Upload the contents of dist/ into Hostinger public_html/ and place .ecuador-it-secrets.php one level above public_html/.');
