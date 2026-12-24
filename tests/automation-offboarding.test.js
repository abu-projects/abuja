// Offline contract rehearsal for the service description, never bundled with the site.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const csv = value => {
  const text = /^[\s]*[=+@-]/.test(value) ? "'" + value : value;
  return '"' + text.replaceAll('"', '""') + '"';
};

test('synthetic handover example isolates client data and preserves the original attachment', t => {
  const folder = mkdtempSync(join(tmpdir(), 'workflow-example-'));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  const original = Buffer.from([0, 255, 65, 13, 10, 128]);
  const fixture = [
    { client:'one', id:'1', kind:'record', value:'Vélo, Zürich', eligible:true, secret:'EXCLUDED' },
    { client:'two', id:'1', kind:'record', value:'EXCLUDED', eligible:true },
    { client:'one', id:'2', kind:'note', record:'1', value:'=Test "Grüezi"', eligible:true },
    { client:'one', id:'3', kind:'communication', record:'1', value:'2026-01-15 · Danke', eligible:true },
    { client:'one', id:'4', kind:'communication', record:'1', value:'EXCLUDED', eligible:false },
    { client:'one', id:'5', kind:'report', record:'1', value:'EXCLUDED', eligible:true },
    { client:'one', id:'6', kind:'attachment', record:'1', value:'original.bin', bytes:original, eligible:true },
  ];
  const rows = fixture.filter(row => row.client === 'one' && row.eligible &&
    ['record','note','communication','attachment'].includes(row.kind))
    .map(({ id, kind, record = '', value, bytes }) => {
      if (bytes) {
        assert.match(value, /^[a-z0-9_-]+\.[a-z0-9]+$/i);
        writeFileSync(join(folder, value), bytes, { flag: 'wx' });
      }
      return { id, kind, record, value, sha256: bytes ? digest(bytes) : '' };
    });
  writeFileSync(join(folder,'data.json'), JSON.stringify(rows));
  writeFileSync(join(folder,'data.csv'), ['id,kind,record,value,sha256',
    ...rows.map(row => Object.values(row).map(csv).join(','))].join('\r\n'));
  const json = readFileSync(join(folder,'data.json'),'utf8');
  const lines = readFileSync(join(folder,'data.csv'),'utf8');
  assert.doesNotMatch(json + lines, /EXCLUDED/);
  const imported = JSON.parse(json);
  assert.deepEqual(imported.map(row => row.kind), ['record','note','communication','attachment']);
  assert.ok(imported.slice(1).every(row => row.record === imported[0].id));
  assert.equal(imported[3].sha256, digest(readFileSync(join(folder, imported[3].value))));
  assert.equal(lines.split('\r\n').length, 5);
  assert.ok(lines.includes('"Vélo, Zürich"'));
  assert.ok(lines.includes(`"'=Test ""Grüezi"""`));
});
