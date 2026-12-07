import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = join(root, 'dist-local');
const archive = join(root, '.local-checks', 'marknate-all-inkl.zip');
const siteOnly = process.argv.includes('--site-only');

execFileSync('npm', ['run', 'build'], { cwd: root, stdio: 'inherit' });

// Deploy only generated public files and the PHP handler. Preserve the stable
// image URLs referenced by the site's social and structured metadata.
for (const relative of [
  'php/contact.php',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'assets/imgs/logo.png',
  'assets/imgs/work/rail-screen.webp',
]) {
  const destination = join(output, relative);
  mkdirSync(dirname(destination), { recursive: true });
  copyFileSync(join(root, relative), destination);
}

if (siteOnly) process.exit(0);

mkdirSync(dirname(archive), { recursive: true });
rmSync(archive, { force: true });
execFileSync('zip', ['-q', '-r', archive, '.'], { cwd: output, stdio: 'inherit' });
console.log(`Hosting ZIP: ${archive}`);
