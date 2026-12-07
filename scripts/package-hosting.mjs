import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeAgentContent } from './package-agent-content.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = join(root, 'dist-local');
const archive = join(root, '.local-checks', 'abuja-all-inkl.zip');

execFileSync('npm', ['run', 'build'], { cwd: root, stdio: 'inherit' });

cpSync(join(root, 'hosting'), output, { recursive: true });
mkdirSync(join(output, 'php'), { recursive: true });
cpSync(join(root, 'php', 'contact.php'), join(output, 'php', 'contact.php'));
cpSync(join(root, 'php', 'contact-email.html'), join(output, 'php', 'contact-email.html'));

writeAgentContent(output);
// Email clients request these images from their permanent URLs.
const emailImages = 'assets/imgs/email';
cpSync(join(root, emailImages), join(output, emailImages), { recursive: true });
execFileSync(process.execPath, ["scripts/check-seo.mjs", output], { cwd: root, stdio: "inherit" });

mkdirSync(dirname(archive), { recursive: true });
rmSync(archive, { force: true });
execFileSync('zip', ['-q', '-r', archive, '.'], { cwd: output, stdio: 'inherit' });
console.log(`Hosting ZIP: ${archive}`);
