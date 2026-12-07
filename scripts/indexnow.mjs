import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const origin = 'https://abuja.ch';
const endpoint = 'https://api.indexnow.org/indexnow';
const pagePath = /^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)*(?:[a-z0-9]+(?:-[a-z0-9]+)*\.html)?$/;

function requireKey() {
  const key = process.env.INDEXNOW_KEY;
  if (!key || !/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
    throw new Error('Set INDEXNOW_KEY to a valid 8–128 character verification key.');
  }
  return key;
}

async function run([command, ...args]) {
  if (command === '--write-key' && args.length === 1) {
    const key = requireKey();
    const filename = resolve(args[0], `${key}.txt`);
    await writeFile(filename, key, { flag: 'wx' });
    console.log('Verification file written. Publish it at the production site root.');
    return;
  }

  if (!['--preview', '--submit'].includes(command) || args.length === 0) {
    throw new Error('Usage: node scripts/indexnow.mjs --write-key <site-root> | --preview <path...> | --submit <path...>');
  }
  if (args.length > 10_000 || args.some(path => !pagePath.test(path))) {
    throw new Error('Supply up to 10,000 lowercase site paths, with a trailing slash for directories and without queries or fragments.');
  }
  const urlList = [...new Set(args)].map(path => origin + path);
  if (command === '--preview') {
    console.log(urlList.join('\n'));
    return;
  }

  const key = requireKey();
  const keyLocation = `${origin}/${key}.txt`;
  const verification = await fetch(keyLocation, {
    redirect: 'error',
    signal: AbortSignal.timeout(10_000),
  });
  if (verification.status !== 200 || (await verification.text()).trim() !== key) {
    throw new Error('The live site root must return the verification key with HTTP 200.');
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(origin).host, key, keyLocation, urlList }),
    redirect: 'error',
    signal: AbortSignal.timeout(15_000),
  });
  if (![200, 202].includes(response.status)) {
    throw new Error(`IndexNow returned HTTP ${response.status}. Review the status before retrying.`);
  }

  const status = response.status === 202 ? 'key verification pending' : 'received';
  console.log(`IndexNow ${status} (HTTP ${response.status}) for ${urlList.length} URL(s).`);
}

try {
  await run(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
